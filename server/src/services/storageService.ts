import { config } from '../config/env';
import fs from 'fs';
import path from 'path';
import { CloudinaryService } from './cloudinaryService';

export interface UploadResult {
  url: string;
  filename: string;
  storageKey?: string;
}

export class StorageService {
  /**
   * Process uploaded file: If Cloudinary is configured, uploads to Cloudinary and returns direct CDN URL.
   */
  static async processUpload(filename: string): Promise<{ url: string; filename: string }> {
    if (filename.startsWith('http://') || filename.startsWith('https://')) {
      return { url: filename, filename };
    }

    const localFilePath = path.join(config.uploadDir, filename);

    if (
      config.uploadProvider === 'cloudinary' ||
      (config.cloudinary.cloudName && config.cloudinary.apiKey) ||
      config.cloudinary.url
    ) {
      if (fs.existsSync(localFilePath)) {
        try {
          const res = await CloudinaryService.uploadFile(localFilePath);
          fs.unlinkSync(localFilePath);
          return { url: res.url, filename: res.publicId };
        } catch (err) {
          console.error('Cloudinary upload error, falling back to local URL:', err);
        }
      }
    }

    return {
      url: `${config.clientUrl.replace(':5173', ':5000')}/uploads/${filename}`,
      filename,
    };
  }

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
