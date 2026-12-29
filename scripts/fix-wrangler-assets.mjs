import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
const oldAssetsDir = path.join(distDir, "assets", "node_modules");
const newAssetsDir = path.join(distDir, "assets", "_nm");

const oldUrlPrefix = "/assets/node_modules/";
const newUrlPrefix = "/assets/_nm/";

if (!fs.existsSync(oldAssetsDir)) {
  console.log("No dist/assets/node_modules directory found; skipping rename.");
  process.exit(0);
}

// Move/rename dist/assets/node_modules -> dist/assets/_nm
fs.mkdirSync(path.dirname(newAssetsDir), { recursive: true });
fs.cpSync(oldAssetsDir, newAssetsDir, { recursive: true });
fs.rmSync(oldAssetsDir, { recursive: true, force: true });
console.log(`Renamed ${oldAssetsDir} -> ${newAssetsDir}`);

const textExtensions = new Set([".js", ".mjs", ".cjs", ".css", ".html", ".json", ".map"]);
let updatedFiles = 0;
let totalReplacements = 0;

function rewriteInDirectory(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      rewriteInDirectory(fullPath);
      continue;
    }

    const ext = path.extname(entry.name).toLowerCase();
    if (!textExtensions.has(ext)) continue;

    const original = fs.readFileSync(fullPath, "utf8");
    if (!original.includes(oldUrlPrefix)) continue;

    const parts = original.split(oldUrlPrefix);
    const count = parts.length - 1;
    const updated = parts.join(newUrlPrefix);

    fs.writeFileSync(fullPath, updated, "utf8");
    updatedFiles += 1;
    totalReplacements += count;
    console.log(`Updated ${count} reference(s) in ${path.relative(distDir, fullPath)}`);
  }
}

rewriteInDirectory(distDir);
console.log(`Done: ${totalReplacements} replacement(s) across ${updatedFiles} file(s).`);