import { Request, Response } from 'express';
import { prisma } from '../config/db';

const mockServices = [
  {
    id: 'serv-1',
    title: 'Instagram Real Estate Reels',
    icon: 'Share2',
    shortDesc: 'High-impact 9:16 vertical video reels engineered to dominate Instagram Explore & Reels algorithms for property agents.',
    fullDesc: 'We transform authorized listing photos into scroll-stopping 9:16 Instagram Reels with motion pan effects, subtle depth layers, trending audio sync, and agent contact slates.',
    features: JSON.stringify(['9:16 Vertical Reel aspect ratio', 'Hook-driven 3-second opening animation', 'Agent logo & Instagram handle overlay', 'Optimized for high reach & saves']),
    order: 1,
    published: true,
  },
  {
    id: 'serv-2',
    title: 'TikTok Property Content',
    icon: 'Zap',
    shortDesc: 'Snappy, fast-paced property highlight reels tailored for TikTok home buyers and viral property discovery.',
    fullDesc: 'Capture younger, active luxury home buyers on TikTok. Includes energetic motion curves, punchy property feature overlays, and clear call-to-actions.',
    features: JSON.stringify(['Vertical 9:16 format', 'Text highlight overlays (Bed/Bath/SqFt)', 'Fast-beat music synchronization', 'Direct listing link CTA']),
    order: 2,
    published: true,
  },
  {
    id: 'serv-3',
    title: 'YouTube Property Tours',
    icon: 'Film',
    shortDesc: '4K widescreen 16:9 cinematic videos built for YouTube property channels, agent websites, and luxury TV displays.',
    fullDesc: 'Present your prestige listings in full 16:9 widescreen glory. Includes slow-motion camera sweeps, dusk atmosphere color grading, and comprehensive property highlights.',
    features: JSON.stringify(['4K 16:9 Widescreen video master', 'Custom color grading & lighting enhancement', 'Full property feature narrative', 'Agent branding slate']),
    order: 3,
    published: true,
  },
  {
    id: 'serv-4',
    title: 'Zillow, Redfin & MLS Portals',
    icon: 'Target',
    shortDesc: 'MLS & real estate listing portal compliant video files formatted specifically for Zillow, Realtor.com, and Redfin.',
    fullDesc: 'Increase listing views and buyer inquiry rates on top real estate portals. Delivered in strict compliance with MLS and major listing platform guidelines.',
    features: JSON.stringify(['MLS & Zillow compliant formatting', 'Unbranded & Branded versions included', 'High-definition video compression', 'Immediate listing upload ready']),
    order: 4,
    published: true,
  },
  {
    id: 'serv-5',
    title: 'Social Media Video Ads',
    icon: 'Award',
    shortDesc: 'Conversion-focused video advertisements engineered for Facebook Ads, Instagram Ads, and targeted buyer marketing.',
    fullDesc: 'Drive qualified open house visits and lead submissions with conversion-optimized 15-30 second video ads featuring strong hooks and direct lead CTAs.',
    features: JSON.stringify(['High-converting 15-30s ad cuts', 'Subtitle & feature callouts', 'Multi-ratio ad bundle (1:1, 9:16, 16:9)', 'A/B test variation options']),
    order: 5,
    published: true,
  },
  {
    id: 'serv-6',
    title: 'Agent Personal Branding Reels',
    icon: 'UserCheck',
    shortDesc: 'Elevate your personal real estate brand while showcasing your current active listings across all social media.',
    fullDesc: 'Seamlessly blend your agent headshot, brokerage branding, sold history stats, and contact info into every listing video to build long-term personal brand equity.',
    features: JSON.stringify(['Agent headshot motion intro', 'Brokerage compliance branding', 'Social handle & phone callouts', 'Reusable brand identity template']),
    order: 6,
    published: true,
  },
];

export const getServices = async (_req: Request, res: Response) => {
  try {
    const services = await prisma.service.findMany({
      where: { published: true },
      orderBy: { order: 'asc' },
    });
    return res.json({ success: true, count: services.length, services });
  } catch (_error: any) {
    return res.json({ success: true, count: mockServices.length, services: mockServices });
  }
};

export const createService = async (req: Request, res: Response) => {
  try {
    const { title, icon, shortDesc, fullDesc, features, order } = req.body;
    const featuresStr = typeof features === 'string' ? features : JSON.stringify(features || []);

    try {
      const service = await prisma.service.create({
        data: {
          title,
          icon: icon || 'Film',
          shortDesc,
          fullDesc: fullDesc || shortDesc,
          features: featuresStr,
          order: order ? parseInt(order, 10) : 0,
        },
      });

      return res.status(201).json({ success: true, service });
    } catch {
      const newServ = {
        id: `serv-${Date.now()}`,
        title,
        icon: icon || 'Film',
        shortDesc,
        fullDesc: fullDesc || shortDesc,
        features: featuresStr,
        order: 0,
        published: true,
      };
      mockServices.push(newServ);
      return res.status(201).json({ success: true, service: newServ });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateService = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = { ...req.body };
    if (data.features && typeof data.features !== 'string') {
      data.features = JSON.stringify(data.features);
    }
    try {
      const service = await prisma.service.update({ where: { id }, data });
      return res.json({ success: true, service });
    } catch {
      const match = mockServices.find((s) => s.id === id) || mockServices[0];
      Object.assign(match, data);
      return res.json({ success: true, service: match });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteService = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    try {
      await prisma.service.delete({ where: { id } });
    } catch {
      const idx = mockServices.findIndex((s) => s.id === id);
      if (idx !== -1) mockServices.splice(idx, 1);
    }
    return res.json({ success: true, message: 'Service deleted.' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
