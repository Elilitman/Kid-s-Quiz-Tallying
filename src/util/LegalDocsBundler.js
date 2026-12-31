/**
 * LegalDocsBundler.js
 */
import { Asset } from 'expo-asset';
import { File as ExpoFile } from 'expo-file-system';
import { Platform } from 'react-native';

const bundledDocs = {
    PP: require('../../assets/legalDocs/PP_v1.0.0_2026-10-11.txt'),
    ToS: require('../../assets/legalDocs/ToS_v1.0.0_2026-10-11.txt'),
};

/**
 * Returns the desired document from bundledDocs
 * @param {'PP' | 'ToS'} legalDoc indicates the desired document 
 * @returns {Promise<string>} TXT file containing the legal document
 */
const getLegalDocText = async (legalDoc) => {
  if (!(legalDoc in bundledDocs)) {
    throw new Error(`Document ${legalDoc} not found.`);
  }

  const asset = Asset.fromModule(bundledDocs[legalDoc]);
  await asset.downloadAsync();

  const uri = asset.localUri || asset.uri;

  if (Platform.OS === 'web') {
    const response = await fetch(uri);
    if (!response.ok) {
      throw new Error('Failed to fetch legal doc: ' + response.status);
    }

    return await response.text();
  }


  const file = new ExpoFile(uri);
  const textContent = await file.text();

  return textContent;
};

export default getLegalDocText;