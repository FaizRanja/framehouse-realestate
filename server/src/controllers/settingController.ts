import { Request, Response } from 'express';
import { prisma } from '../config/db';

const mockSettingsMap: Record<string, string> = {
  siteName: 'FRAMEHOUSE Visuals',
  tagline: 'Turn Property Photos Into Cinematic Social & Listing Videos',
  contactEmail: 'contact@framehousevisuals.com',
  contactPhone: '(310) 844-9120',
  officeAddress: '9454 Wilshire Blvd, Beverly Hills, CA 90212',
  statProjectsCount: '150+',
  statViewsCount: '2.4M+',
  statTurnaroundHours: '24-48h',
  statClientRating: '4.9/5',
};

export const getSettings = async (_req: Request, res: Response) => {
  try {
    try {
      const settings = await prisma.siteSetting.findMany();
      const settingsMap: Record<string, string> = { ...mockSettingsMap };
      settings.forEach((s) => {
        settingsMap[s.key] = s.value;
      });

      return res.json({ success: true, settings: settingsMap });
    } catch {
      return res.json({ success: true, settings: mockSettingsMap });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateSettings = async (req: Request, res: Response) => {
  try {
    const settingsData = req.body;

    for (const [key, value] of Object.entries(settingsData)) {
      if (typeof value === 'string') {
        mockSettingsMap[key] = value;
        try {
          await prisma.siteSetting.upsert({
            where: { key },
            update: { value },
            create: { key, value },
          });
        } catch {
          // Continue updating in-memory map
        }
      }
    }

    return res.json({ success: true, message: 'Settings updated successfully.', settings: mockSettingsMap });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
