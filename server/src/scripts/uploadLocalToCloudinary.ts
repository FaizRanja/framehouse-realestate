import { CloudinaryService } from '../services/cloudinaryService';
import { prisma } from '../config/db';
import fs from 'fs';
import path from 'path';

async function run() {
  console.log('🚀 Starting Cloudinary Video Upload & DB URL Sync...');

  const uploadsDir = path.join(__dirname, '../../uploads');

  if (!fs.existsSync(uploadsDir)) {
    console.error('❌ Uploads directory does not exist.');
    return;
  }

  const files = fs.readdirSync(uploadsDir).filter((f) => f.endsWith('.mp4') || f.endsWith('.mov') || f.endsWith('.jpg') || f.endsWith('.png'));

  if (files.length === 0) {
    console.log('⚠️ No local video files found in server/uploads directory.');
    return;
  }

  console.log(`📹 Found ${files.length} media files to upload to Cloudinary.`);

  const uploadedUrls: Record<string, string> = {};

  for (const filename of files) {
    const fullPath = path.join(uploadsDir, filename);
    console.log(`⏳ Uploading ${filename} to Cloudinary...`);
    try {
      const res = await CloudinaryService.uploadFile(fullPath, 'framehouse_reals');
      console.log(`✅ Uploaded ${filename} -> ${res.url}`);
      uploadedUrls[filename] = res.url;
    } catch (err: any) {
      console.error(`❌ Failed to upload ${filename}:`, err.message);
    }
  }

  console.log('🔄 Updating DB project & media records with Cloudinary URLs...');

  try {
    const projects = await prisma.project.findMany();
    for (const project of projects) {
      for (const [filename, cUrl] of Object.entries(uploadedUrls)) {
        if (project.videoUrl.includes(filename)) {
          await prisma.project.update({
            where: { id: project.id },
            data: { videoUrl: cUrl },
          });
          console.log(`Updated Project "${project.title}" videoUrl -> ${cUrl}`);
        }
      }
    }

    const mediaItems = await prisma.media.findMany();
    for (const item of mediaItems) {
      if (uploadedUrls[item.filename]) {
        const cUrl = uploadedUrls[item.filename];
        await prisma.media.update({
          where: { id: item.id },
          data: { url: cUrl },
        });
        console.log(`Updated Media "${item.originalName}" url -> ${cUrl}`);
      }
    }
  } catch (err: any) {
    console.warn('DB update note:', err.message);
  }

  console.log('🎉 Cloudinary upload and DB URL update script completed!');
}

run()
  .catch((e) => console.error('Error running script:', e))
  .finally(async () => {
    await prisma.$disconnect();
  });
