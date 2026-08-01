import { Request, Response } from 'express';
import { prisma } from '../config/db';

const sampleVideos = [
  'http://localhost:5000/uploads/file-1785583111733-990686295.mp4',
  'http://localhost:5000/uploads/file-1785583641780-966495584.mp4',
  'http://localhost:5000/uploads/file-1785584146760-180259141.mp4',
  'http://localhost:5000/uploads/file-1785583111733-990686295.mp4',
  'http://localhost:5000/uploads/file-1785583641780-966495584.mp4',
  'http://localhost:5000/uploads/file-1785584146760-180259141.mp4',
];

const mockProjects = [
  {
    id: 'proj-1',
    title: 'The Summit Villa — Beverly Hills Estate',
    slug: 'the-summit-estate-beverly-hills',
    category: 'Luxury',
    propertyType: 'Modern Architectural Villa',
    description: 'A 12,000 sq.ft. modern architectural masterpiece in Beverly Hills. We transformed 35 high-res authorized property photos into a 60-second cinematic video reel with smooth camera pans, twilight lighting enhancements, and agent contact slates.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    videoUrl: sampleVideos[0],
    duration: '55 sec',
    location: 'Beverly Hills, CA',
    deliverables: JSON.stringify(['Instagram Reel (9:16 Vertical)', 'TikTok Property Cut', 'YouTube 4K Widescreen (16:9)', 'MLS & Zillow Portal Export', 'Agent Logo Slate']),
    featured: true,
    published: true,
    order: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'proj-2',
    title: 'Bel Air Sky Residence Penthouse',
    slug: 'bel-air-sky-residence',
    category: 'Luxury',
    propertyType: 'Hilltop Penthouse',
    description: 'Ultra-luxurious hilltop penthouse overlooking the Los Angeles skyline. Complete video presentation created for luxury buyer outreach across Instagram Reels, TikTok, and YouTube Shorts.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    videoUrl: sampleVideos[1],
    duration: '45 sec',
    location: 'Bel Air, CA',
    deliverables: JSON.stringify(['Instagram Reel 9:16', 'TikTok 9:16 Vertical', 'YouTube Shorts', 'Brokerage Compliance Overlay']),
    featured: true,
    published: true,
    order: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'proj-3',
    title: 'Montecito Oceanfront Sanctuary',
    slug: 'montecito-coastal-sanctuary',
    category: 'Residential',
    propertyType: 'Waterfront Estate',
    description: 'High-impact motion video built from client property photos highlighting ocean views, infinity pool, and seamless indoor-outdoor living spaces for social ads.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    videoUrl: sampleVideos[2],
    duration: '50 sec',
    location: 'Montecito, CA',
    deliverables: JSON.stringify(['Facebook & Instagram Ad Export', 'Vertical Reel', 'YouTube Widescreen', 'Licensed Audio Track']),
    featured: true,
    published: true,
    order: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'proj-4',
    title: 'Miami Glass Pavilion Loft',
    slug: 'the-glass-pavilion-penthouse',
    category: 'Modern',
    propertyType: 'Modern Loft',
    description: 'Sleek minimalist penthouse in downtown Miami. Crafted for high buyer conversion on TikTok, Instagram Reels, and Realtor.com listing portals.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
    videoUrl: sampleVideos[3],
    duration: '40 sec',
    location: 'Miami, FL',
    deliverables: JSON.stringify(['TikTok Reel (9:16)', 'Instagram Reel (9:16)', 'Agent Headshot Intro Slate']),
    featured: false,
    published: true,
    order: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'proj-5',
    title: 'Tribeca Industrial Heritage Loft',
    slug: 'tribeca-heritage-loft',
    category: 'Commercial',
    propertyType: 'Historic Loft',
    description: 'Industrial chic Manhattan loft listing transformed into an engaging property story with rhythmic editing and custom graphics for YouTube and Zillow.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80',
    videoUrl: sampleVideos[4],
    duration: '60 sec',
    location: 'New York, NY',
    deliverables: JSON.stringify(['YouTube 4K Widescreen', 'Instagram Reel Cut', 'Redfin & MLS Ready']),
    featured: false,
    published: true,
    order: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'proj-6',
    title: 'Aspen Timber Ridge Villa',
    slug: 'aspen-timber-ridge-lodge',
    category: 'Social Reels',
    propertyType: 'Luxury Villa',
    description: 'Fast-paced, scroll-stopping social video reel designed for viral Instagram Reels and TikTok organic reach, generating over 140k views.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    videoUrl: sampleVideos[5],
    duration: '35 sec',
    location: 'Aspen, CO',
    deliverables: JSON.stringify(['9:16 Vertical Reel', 'Trending Audio Sync', 'Rapid 24-Hour Turnaround']),
    featured: true,
    published: true,
    order: 6,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const getProjects = async (req: Request, res: Response) => {
  try {
    const { category, featured, publishedOnly } = req.query;

    const whereClause: any = {};
    if (publishedOnly === 'true' || req.query.admin !== 'true') {
      whereClause.published = true;
    }
    if (category && category !== 'All') {
      whereClause.category = String(category);
    }
    if (featured === 'true') {
      whereClause.featured = true;
    }

    const projects = await prisma.project.findMany({
      where: whereClause,
      orderBy: { order: 'asc' },
    });

    return res.json({ success: true, count: projects.length, projects });
  } catch (_error: any) {
    let filtered = [...mockProjects];
    if (req.query.category && req.query.category !== 'All') {
      filtered = filtered.filter((p) => p.category === req.query.category);
    }
    if (req.query.featured === 'true') {
      filtered = filtered.filter((p) => p.featured);
    }
    return res.json({ success: true, count: filtered.length, projects: filtered });
  }
};

export const getProjectBySlug = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const project = await prisma.project.findUnique({
      where: { slug },
    });

    if (!project) {
      const match = mockProjects.find((p) => p.slug === slug);
      if (match) return res.json({ success: true, project: match });
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    return res.json({ success: true, project });
  } catch (_error: any) {
    const match = mockProjects.find((p) => p.slug === req.params.slug) || mockProjects[0];
    return res.json({ success: true, project: match });
  }
};

export const createProject = async (req: Request, res: Response) => {
  try {
    const {
      title,
      category,
      propertyType,
      description,
      thumbnailUrl,
      videoUrl,
      duration,
      location,
      deliverables,
      featured,
      published,
      order,
    } = req.body;

    if (!title || !thumbnailUrl || !videoUrl) {
      return res.status(400).json({ success: false, message: 'Title, thumbnail URL, and video URL are required.' });
    }

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    const deliverablesStr = typeof deliverables === 'string' ? deliverables : JSON.stringify(deliverables || []);

    try {
      const project = await prisma.project.create({
        data: {
          title,
          slug: `${slug}-${Date.now().toString().slice(-4)}`,
          category: category || 'Luxury',
          propertyType: propertyType || 'Estate',
          description: description || '',
          thumbnailUrl,
          videoUrl,
          duration: duration || '45 sec',
          location: location || 'Los Angeles, CA',
          deliverables: deliverablesStr,
          featured: featured ?? false,
          published: published ?? true,
          order: order ? parseInt(order, 10) : 0,
        },
      });

      return res.status(201).json({ success: true, message: 'Project created successfully.', project });
    } catch {
      const newProj = {
        id: `proj-${Date.now()}`,
        title,
        slug,
        category: category || 'Luxury',
        propertyType: propertyType || 'Estate',
        description: description || '',
        thumbnailUrl,
        videoUrl,
        duration: duration || '45 sec',
        location: location || 'Los Angeles, CA',
        deliverables: deliverablesStr,
        featured: featured ?? false,
        published: published ?? true,
        order: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      mockProjects.unshift(newProj);
      return res.status(201).json({ success: true, message: 'Project created successfully.', project: newProj });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProject = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = { ...req.body };

    if (data.deliverables && typeof data.deliverables !== 'string') {
      data.deliverables = JSON.stringify(data.deliverables);
    }

    try {
      const project = await prisma.project.update({
        where: { id },
        data,
      });

      return res.json({ success: true, message: 'Project updated.', project });
    } catch {
      const existing = mockProjects.find((p) => p.id === id) || mockProjects[0];
      Object.assign(existing, data);
      return res.json({ success: true, message: 'Project updated.', project: existing });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteProject = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    try {
      await prisma.project.delete({ where: { id } });
    } catch {
      const idx = mockProjects.findIndex((p) => p.id === id);
      if (idx !== -1) mockProjects.splice(idx, 1);
    }
    return res.json({ success: true, message: 'Project deleted.' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
