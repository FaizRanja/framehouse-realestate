import { config } from '../config/env';
import fs from 'fs';
import path from 'path';

export interface UploadResult {
  url: string;
  filename: string;
  storageKey?: string;
}

export class StorageService {
  /**
   * Generates publicly accessible URL for uploaded file
   */
  static getPublicUrl(filename: string): string {
    if (filename.startsWith('http://') || filename.startsWith('https://')) {
      return filename;
    }
    return `${config.clientUrl.replace(':5173', ':5000')}/uploads/${filename}`;
  }

  /**
   * Removes file from disk/cloud storage
   */
  static async deleteFile(filename: string): Promise<boolean> {
    try {
      if (filename.startsWith('http://') || filename.startsWith('https://')) {
        // Remote URL, ignore filesystem deletion
        return true;
      }
      const filePath = path.join(config.uploadDir, filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error deleting file:', error);
      return false;
    }
  }
}
