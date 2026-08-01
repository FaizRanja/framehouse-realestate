import { PrismaClient, Role, LeadStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });
dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seed Script Executing via Server Environment...');

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@framehousevisuals.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'FramehouseAdmin2026!';
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {
      passwordHash,
      name: 'FRAMEHOUSE Creative Director',
    },
    create: {
      email: adminEmail,
      name: 'FRAMEHOUSE Creative Director',
      passwordHash,
      role: Role.SUPERADMIN,
    },
  });

  console.log(`✅ Admin Account Configured: ${admin.email}`);

  // Guaranteed Working Direct MP4 Video Links for Real Estate Showcases
  const sampleVideos = [
    'https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-architectural-house-exterior-41584-large.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-luxury-residence-with-pool-41586-large.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-luxury-house-with-a-swimming-pool-and-a-large-garden-41585-large.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-living-room-of-a-modern-house-41588-large.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-modern-living-room-with-large-windows-41589-large.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-sunset-over-a-luxury-villa-41587-large.mp4',
  ];

  // Projects (Agency Showreels)
  const projects = [
    {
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
      order: 1,
    },
    {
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
      order: 2,
    },
    {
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
      order: 3,
    },
    {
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
      order: 4,
    },
    {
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
      order: 5,
    },
    {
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
      order: 6,
    },
  ];

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: project,
      create: project,
    });
  }
  console.log(`✅ ${projects.length} Agency Projects Updated`);

  // Services
  const services = [
    {
      title: 'Instagram Real Estate Reels',
      icon: 'Share2',
      shortDesc: 'High-impact 9:16 vertical video reels engineered to dominate Instagram Explore & Reels algorithms for property agents.',
      fullDesc: 'We transform authorized listing photos into scroll-stopping 9:16 Instagram Reels with motion pan effects, subtle depth layers, trending audio sync, and agent contact slates.',
      features: JSON.stringify(['9:16 Vertical Reel aspect ratio', 'Hook-driven 3-second opening animation', 'Agent logo & Instagram handle overlay', 'Optimized for high reach & saves']),
      order: 1,
    },
    {
      title: 'TikTok Property Content',
      icon: 'Zap',
      shortDesc: 'Snappy, fast-paced property highlight reels tailored for TikTok home buyers and viral property discovery.',
      fullDesc: 'Capture younger, active luxury home buyers on TikTok. Includes energetic motion curves, punchy property feature overlays, and clear call-to-actions.',
      features: JSON.stringify(['Vertical 9:16 format', 'Text highlight overlays (Bed/Bath/SqFt)', 'Fast-beat music synchronization', 'Direct listing link CTA']),
      order: 2,
    },
    {
      title: 'YouTube Property Tours',
      icon: 'Film',
      shortDesc: '4K widescreen 16:9 cinematic videos built for YouTube property channels, agent websites, and luxury TV displays.',
      fullDesc: 'Present your prestige listings in full 16:9 widescreen glory. Includes slow-motion camera sweeps, dusk atmosphere color grading, and comprehensive property highlights.',
      features: JSON.stringify(['4K 16:9 Widescreen video master', 'Custom color grading & lighting enhancement', 'Full property feature narrative', 'Agent branding slate']),
      order: 3,
    },
    {
      title: 'Zillow, Redfin & MLS Portals',
      icon: 'Target',
      shortDesc: 'MLS & real estate listing portal compliant video files formatted specifically for Zillow, Realtor.com, and Redfin.',
      fullDesc: 'Increase listing views and buyer inquiry rates on top real estate portals. Delivered in strict compliance with MLS and major listing platform guidelines.',
      features: JSON.stringify(['MLS & Zillow compliant formatting', 'Unbranded & Branded versions included', 'High-definition video compression', 'Immediate listing upload ready']),
      order: 4,
    },
    {
      title: 'Social Media Video Ads',
      icon: 'Award',
      shortDesc: 'Conversion-focused video advertisements engineered for Facebook Ads, Instagram Ads, and targeted buyer marketing.',
      fullDesc: 'Drive qualified open house visits and lead submissions with conversion-optimized 15-30 second video ads featuring strong hooks and direct lead CTAs.',
      features: JSON.stringify(['High-converting 15-30s ad cuts', 'Subtitle & feature callouts', 'Multi-ratio ad bundle (1:1, 9:16, 16:9)', 'A/B test variation options']),
      order: 5,
    },
    {
      title: 'Agent Personal Branding Reels',
      icon: 'UserCheck',
      shortDesc: 'Elevate your personal real estate brand while showcasing your current active listings across all social media.',
      fullDesc: 'Seamlessly blend your agent headshot, brokerage branding, sold history stats, and contact info into every listing video to build long-term personal brand equity.',
      features: JSON.stringify(['Agent headshot motion intro', 'Brokerage compliance branding', 'Social handle & phone callouts', 'Reusable brand identity template']),
      order: 6,
    },
  ];

  for (const service of services) {
    const existing = await prisma.service.findFirst({ where: { title: service.title } });
    if (!existing) {
      await prisma.service.create({ data: service });
    } else {
      await prisma.service.update({ where: { id: existing.id }, data: service });
    }
  }
  console.log(`✅ Services Updated`);

  console.log('🎉 FRAMEHOUSE Database Seed Completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seed Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
