import { v2 as cloudinary } from 'cloudinary';
import { config } from '../config/env';

if (config.cloudinary.cloudName && config.cloudinary.apiKey && config.cloudinary.apiSecret) {
  cloudinary.config({
    cloud_name: config.cloudinary.cloudName,
    api_key: config.cloudinary.apiKey,
    api_secret: config.cloudinary.apiSecret,
    secure: true,
  });
} else if (config.cloudinary.url) {
  cloudinary.config({
    cloudinary_url: config.cloudinary.url,
    secure: true,
  });
}

export class CloudinaryService {
  /**
   * Uploads a file (video or image) directly to Cloudinary and returns secure URL
   */
  static async uploadFile(filePath: string, folder: string = 'framehouse_media'): Promise<{ url: string; publicId: string }> {
    return new Promise((resolve, reject) => {
      cloudinary.uploader.upload(
        filePath,
        {
          folder,
          resource_type: 'auto',
        },
        (error, result) => {
          if (error || !result) {
            return reject(error || new Error('Cloudinary upload failed'));
          }
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
          });
        }
      );
    });
  }

  /**
   * Deletes a file from Cloudinary by publicId
   */
  static async deleteFile(publicId: string, resourceType: 'image' | 'video' | 'raw' = 'video'): Promise<boolean> {
    try {
      const res = await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
      return res.result === 'ok';
    } catch (err) {
      console.error('Cloudinary deletion error:', err);
      return false;
    }
  }
}
