import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const NODE_MODULES_DIR = path.join(ROOT_DIR, 'node_modules');
const NOTICE_FILES_DIR = path.join(ROOT_DIR, 'notice-files');
const ANDROID_DEPENDENCY_CACHE = path.join(
  ROOT_DIR,
  'android/app/build/generated/aboutLibraries/dependency_cache.json'
);
const OUTPUT_FILE = path.join(ROOT_DIR, 'src/assets/oss-licenses.json');

const LICENSE_FILE_NAMES = [
  'LICENSE',
  'LICENSE.md',
  'LICENSE.txt',
  'LICENCE',
  'LICENCE.md',
  'LICENCE.txt',
  'UNLICENSE',
  'UNLICENSE.txt',
];

const entriesMap = new Map();

function cleanLicenseText(text = '') {
  return String(text)
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function addEntry({ name, version, author, license, licenseText }) {
  if (!name) return;
  const cleanName = String(name).trim();
  const cleanVersion = String(version || '').trim();
  const key = `${cleanName}@${cleanVersion}`;

  if (!entriesMap.has(key)) {
    entriesMap.set(key, {
      name: cleanName,
      version: cleanVersion,
      author: String(author || '').trim(),
      license: String(license || 'Unknown').trim(),
      licenseText: cleanLicenseText(String(licenseText || '')),
    });
  }
}

function formatAuthor(author) {
  if (!author) {
    return '';
  }
    
  if (typeof author === 'string') {
    return author;
  }
    
  const parts = [author.name];

  if (author.email) {
    parts.push(`<${author.email}>`);
  }
    
  if (author.url) {
    parts.push(`(${author.url})`);
  }
    
  return parts.filter(Boolean).join(' ');
}

function normalizeLicense(pkg) {
  if (typeof pkg.license === 'string') return pkg.license;
  if (pkg.license?.type) return pkg.license.type;
  if (Array.isArray(pkg.licenses) && pkg.licenses.length > 0) {
    return pkg.licenses
      .map((l) => (typeof l === 'string' ? l : l?.type))
      .filter(Boolean)
      .join(', ');
  }
  return 'Unknown';
}

function findLicenseText(pkgDir) {
  try {
    const entries = fs.readdirSync(pkgDir, { withFileTypes: true });
    for (const candidate of LICENSE_FILE_NAMES) {
      const match = entries.find(
        (entry) => entry.isFile() && entry.name.toLowerCase() === candidate.toLowerCase()
      );
      if (match) {
        return fs.readFileSync(path.join(pkgDir, match.name), 'utf8').trim();
      }
    }
  } catch {
    // Ignore unreadable directories
  }
  return '';
}

function addFromPackageDir(pkgDir, fallbackName = '') {
  const pkgJsonPath = path.join(pkgDir, 'package.json');
  if (!fs.existsSync(pkgJsonPath)) return;

  try {
    const pkg = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf8'));
    const entryName = pkg.name || fallbackName;
    if (!entryName || pkg.private) return;

    addEntry({
      name: entryName,
      version: pkg.version || '',
      author: formatAuthor(pkg.author),
      license: normalizeLicense(pkg),
      licenseText: findLicenseText(pkgDir),
    });
  } catch {
    // Skip malformed package.json files
  }
}

// 1. JS / NPM Dependencies (direct + transitive + nested node_modules)
function walkNodeModules(dir) {
  if (!fs.existsSync(dir)) return;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue;

    if (entry.name.startsWith('@')) {
      walkNodeModules(path.join(dir, entry.name));
      continue;
    }

    const pkgDir = path.join(dir, entry.name);
    addFromPackageDir(pkgDir);

    const nestedNodeModules = path.join(pkgDir, 'node_modules');
    if (fs.existsSync(nestedNodeModules)) {
      walkNodeModules(nestedNodeModules);
    }
  }
}

// 2. Custom Notice Entries (/notice-files), each containing package.json + LICENSE
function walkNoticeFiles(dir) {
  if (!fs.existsSync(dir)) return;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
    const noticeDir = path.join(dir, entry.name);
    addFromPackageDir(noticeDir, entry.name);
  }
}

// 3. Android Native Dependencies (AboutLibraries dependency_cache.json)
function loadAndroidDependencies() {
  if (!fs.existsSync(ANDROID_DEPENDENCY_CACHE)) {
    throw new Error(`Missing ${ANDROID_DEPENDENCY_CACHE}`);
  }

  const androidData = JSON.parse(fs.readFileSync(ANDROID_DEPENDENCY_CACHE, 'utf8'));
  const licenseLookup = androidData.licenses || {};
  const libs = Array.isArray(androidData.libraries)
    ? androidData.libraries
    : Object.values(androidData.libraries || {});

  for (const lib of libs) {
    const rawLicenseIds = Array.isArray(lib.licenses)
      ? lib.licenses
      : lib.licenses && typeof lib.licenses === 'object'
        ? Object.keys(lib.licenses)
        : [];

    const libLicenses = rawLicenseIds
      .map((id) => (typeof id === 'object' && id !== null ? id : licenseLookup[id]))
      .filter(Boolean);

    const developers = Array.isArray(lib.developers)
      ? lib.developers.map((d) => (typeof d === 'string' ? d : d?.name)).filter(Boolean).join(', ')
      : '';

    addEntry({
      name: lib.name || lib.artifactId || lib.uniqueId,
      version: lib.artifactVersion || lib.version || '',
      author: developers,
      license: libLicenses.map((l) => l.name || l.spdxId).filter(Boolean).join(', ') || 'Unknown',
      licenseText: libLicenses
        .map((l) => l.content || l.licenseContent)
        .filter(Boolean)
        .join('\n\n---\n\n'),
    });
  }
}

walkNodeModules(NODE_MODULES_DIR);
walkNoticeFiles(NOTICE_FILES_DIR);
loadAndroidDependencies();

const sorted = Array.from(entriesMap.values()).sort((a, b) =>
  a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
);

fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
fs.writeFileSync(OUTPUT_FILE, JSON.stringify(sorted) + '\n', 'utf8');
console.log(`Wrote ${sorted.length} OSS entries -> ${OUTPUT_FILE}`);