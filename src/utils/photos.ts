import { Directory, File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';

// The app's own folder: files in Paths.document stay until the app is uninstalled.
const PHOTOS_DIR = Platform.OS === 'web' ? null : new Directory(Paths.document, 'photos');

/**
 * The camera gives a temporary file that the phone may delete later.
 * This copies it into the app's own folder and returns the address of the copy.
 */
export function keepPhoto(tempUri: string): string {
  if (!PHOTOS_DIR) return tempUri;
  try {
    PHOTOS_DIR.create({ idempotent: true });
    const source = new File(tempUri);
    const copy = new File(PHOTOS_DIR, `${Date.now()}${source.extension || '.jpg'}`);
    source.copySync(copy);
    return copy.uri;
  } catch (error) {
    console.warn('Could not copy the photo, keeping the temporary file.', error);
    return tempUri;
  }
}

/** Deletes a photo saved by keepPhoto() when its plant is removed. */
export function deletePhoto(uri: string | undefined) {
  if (!PHOTOS_DIR || !uri || !uri.startsWith(PHOTOS_DIR.uri)) return;
  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch (error) {
    console.warn('Could not delete the photo.', error);
  }
}
