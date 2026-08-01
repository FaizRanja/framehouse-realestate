import { Request, Response } from 'express';
import { prisma } from '../config/db';
import { StorageService } from '../services/storageService';

const mockMediaList: any[] = [
  {
    id: 'media-1',
    filename: 'beverly-hills-exterior.mp4',
    originalName: 'Beverly Hills Luxury Property Reel 4K.mp4',
    mimeType: 'video/mp4',
    size: 24500000,
    url: 'http://localhost:5000/uploads/file-1785583111733-990686295.mp4',
    projectId: 'proj-1',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'media-2',
    filename: 'bel-air-penthouse-thumb.jpg',
    originalName: 'Bel Air Skyline Penthouse Poster.jpg',
    mimeType: 'image/jpeg',
    size: 1850000,
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    projectId: 'proj-2',
    createdAt: new Date().toISOString(),
  },
];

export const uploadMedia = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded.' });
    }

    const { projectId } = req.body;
    const file = req.file;
    const { url: publicUrl, filename: savedFilename } = await StorageService.processUpload(file.filename);

    try {
      const media = await prisma.media.create({
        data: {
          filename: savedFilename,
          originalName: file.originalname,
          mimeType: file.mimetype,
          size: file.size,
          url: publicUrl,
          projectId: projectId || null,
        },
      });

      return res.status(201).json({
        success: true,
        message: 'File uploaded successfully.',
        media,
      });
    } catch {
      const newMedia = {
        id: `media-${Date.now()}`,
        filename: savedFilename,
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        url: publicUrl,
        projectId: projectId || null,
        createdAt: new Date().toISOString(),
      };
      mockMediaList.unshift(newMedia);

      return res.status(201).json({
        success: true,
        message: 'File uploaded successfully.',
        media: newMedia,
      });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getMediaList = async (_req: Request, res: Response) => {
  try {
    try {
      const media = await prisma.media.findMany({
        orderBy: { createdAt: 'desc' },
      });
      return res.json({ success: true, count: media.length, media });
    } catch {
      return res.json({ success: true, count: mockMediaList.length, media: mockMediaList });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteMedia = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    try {
      const item = await prisma.media.findUnique({ where: { id } });
      if (item) {
        await StorageService.deleteFile(item.filename);
        await prisma.media.delete({ where: { id } });
      } else {
        const idx = mockMediaList.findIndex((m) => m.id === id);
        if (idx !== -1) mockMediaList.splice(idx, 1);
      }
    } catch {
      const idx = mockMediaList.findIndex((m) => m.id === id);
      if (idx !== -1) mockMediaList.splice(idx, 1);
    }

    return res.json({ success: true, message: 'Media deleted successfully.' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
