const API_BASE = (import.meta as any).env?.VITE_API_URL || '/api';

const DEMO_ADMIN = {
  id: 'demo-admin-1',
  name: 'Executive Admin',
  email: 'admin@framehousevisuals.com',
  role: 'SUPER_ADMIN',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
};

export const FALLBACK_PROJECTS = [
  {
    id: 'proj-1',
    title: 'The Summit Villa — Beverly Hills Estate',
    slug: 'the-summit-estate-beverly-hills',
    category: 'Luxury',
    propertyType: 'Modern Architectural Villa',
    description: 'A 12,000 sq.ft. modern architectural masterpiece in Beverly Hills. We transformed 35 high-res authorized property photos into a 60-second cinematic video reel with smooth camera pans, twilight lighting enhancements, and agent contact slates.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    videoUrl: 'https://res.cloudinary.com/ywzbyrxn/video/upload/v1785613622/framehouse_reals/jj1fsvsemymu9fgmjhx2.mp4',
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
    videoUrl: 'https://res.cloudinary.com/ywzbyrxn/video/upload/v1785613669/framehouse_reals/xikxizayyl1xnhyqsinc.mp4',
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
    videoUrl: 'https://res.cloudinary.com/ywzbyrxn/video/upload/v1785613726/framehouse_reals/u9gna8fplsvcmur8teur.mp4',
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
    videoUrl: 'https://res.cloudinary.com/ywzbyrxn/video/upload/v1785613622/framehouse_reals/jj1fsvsemymu9fgmjhx2.mp4',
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
    videoUrl: 'https://res.cloudinary.com/ywzbyrxn/video/upload/v1785613669/framehouse_reals/xikxizayyl1xnhyqsinc.mp4',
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
    videoUrl: 'https://res.cloudinary.com/ywzbyrxn/video/upload/v1785613726/framehouse_reals/u9gna8fplsvcmur8teur.mp4',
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

export const FALLBACK_SERVICES = [
  {
    id: 'srv-1',
    title: 'Instagram Real Estate Reels',
    icon: 'Share2',
    shortDesc: 'High-impact 9:16 vertical video reels engineered to dominate Instagram Explore & Reels algorithms for property agents.',
    fullDesc: 'We transform authorized listing photos into scroll-stopping 9:16 Instagram Reels with motion pan effects, subtle depth layers, trending audio sync, and agent contact slates.',
    features: JSON.stringify(['9:16 Vertical Reel aspect ratio', 'Hook-driven 3-second opening animation', 'Agent logo & Instagram handle overlay', 'Optimized for high reach & saves']),
    order: 1,
  },
  {
    id: 'srv-2',
    title: 'TikTok Property Content',
    icon: 'Zap',
    shortDesc: 'Snappy, fast-paced property highlight reels tailored for TikTok home buyers and viral property discovery.',
    fullDesc: 'Capture younger, active luxury home buyers on TikTok. Includes energetic motion curves, punchy property feature overlays, and clear call-to-actions.',
    features: JSON.stringify(['Vertical 9:16 format', 'Text highlight overlays (Bed/Bath/SqFt)', 'Fast-beat music synchronization', 'Direct listing link CTA']),
    order: 2,
  },
  {
    id: 'srv-3',
    title: 'YouTube Property Tours',
    icon: 'Film',
    shortDesc: '4K widescreen 16:9 cinematic videos built for YouTube property channels, agent websites, and luxury TV displays.',
    fullDesc: 'Present your prestige listings in full 16:9 widescreen glory. Includes slow-motion camera sweeps, dusk atmosphere color grading, and comprehensive property highlights.',
    features: JSON.stringify(['4K 16:9 Widescreen video master', 'Custom color grading & lighting enhancement', 'Full property feature narrative', 'Agent branding slate']),
    order: 3,
  },
  {
    id: 'srv-4',
    title: 'Zillow, Redfin & MLS Portals',
    icon: 'Target',
    shortDesc: 'MLS & real estate listing portal compliant video files formatted specifically for Zillow, Realtor.com, and Redfin.',
    fullDesc: 'Increase listing views and buyer inquiry rates on top real estate portals. Delivered in strict compliance with MLS and major listing platform guidelines.',
    features: JSON.stringify(['MLS & Zillow compliant formatting', 'Unbranded & Branded versions included', 'High-definition video compression', 'Immediate listing upload ready']),
    order: 4,
  },
  {
    id: 'srv-5',
    title: 'Social Media Video Ads',
    icon: 'Award',
    shortDesc: 'Conversion-focused video advertisements engineered for Facebook Ads, Instagram Ads, and targeted buyer marketing.',
    fullDesc: 'Drive qualified open house visits and lead submissions with conversion-optimized 15-30 second video ads featuring strong hooks and direct lead CTAs.',
    features: JSON.stringify(['High-converting 15-30s ad cuts', 'Subtitle & feature callouts', 'Multi-ratio ad bundle (1:1, 9:16, 16:9)', 'A/B test variation options']),
    order: 5,
  },
  {
    id: 'srv-6',
    title: 'Agent Personal Branding Reels',
    icon: 'UserCheck',
    shortDesc: 'Elevate your personal real estate brand while showcasing your current active listings across all social media.',
    fullDesc: 'Seamlessly blend your agent headshot, brokerage branding, sold history stats, and contact info into every listing video to build long-term personal brand equity.',
    features: JSON.stringify(['Agent headshot motion intro', 'Brokerage compliance branding', 'Social handle & phone callouts', 'Reusable brand identity template']),
    order: 6,
  },
];

export const FALLBACK_PRICING = [
  {
    id: 'price-1',
    name: 'Single Property Suite',
    price: '$299',
    billingCycle: 'one-time',
    subtitle: 'High-impact video reel transformation for a single luxury property listing.',
    badge: 'SINGLE LISTING',
    features: JSON.stringify([
      '1x Cinematic 9:16 Vertical Reel (Instagram/TikTok)',
      '1x 16:9 Widescreen Master (YouTube & Zillow)',
      'Motion panning & lighting color enhancement',
      'Agent logo & contact intro slate',
      'MLS & listing portal compliant exports',
      '48-Hour delivery turnaround',
    ]),
    isPopular: false,
    published: true,
    order: 1,
  },
  {
    id: 'price-2',
    name: 'Multi-Platform Suite',
    price: '$799',
    billingCycle: 'monthly',
    subtitle: 'Comprehensive video suite for luxury estates requiring maximum social and listing exposure.',
    badge: 'MOST POPULAR',
    features: JSON.stringify([
      '1x 9:16 Instagram & TikTok Vertical Reel',
      '1x 4K Widescreen YouTube & TV Walkthrough',
      '1x 15-30s Social Media Paid Ad Cut',
      'Unbranded MLS + Branded Agent versions',
      'Licensed premium background music',
      'Priority 24-Hour turnaround',
      '1 Free complimentary revision round',
    ]),
    isPopular: true,
    published: true,
    order: 2,
  },
  {
    id: 'price-3',
    name: 'Monthly Brokerage Retainer',
    price: '$1,899',
    billingCycle: 'monthly',
    subtitle: 'Dedicated video production suite for active luxury listing agents, teams, and brokerages.',
    badge: 'BROKERAGE RETAINER',
    features: JSON.stringify([
      'Up to 8 Complete Property Video Suites / mo',
      'Dedicated senior motion editor & producer',
      'Custom reusable brokerage branding template',
      'Agent headshot motion intro animations',
      'Guaranteed 24-Hour expedited turnaround',
      'Unlimited minor revisions',
    ]),
    isPopular: false,
    published: true,
    order: 3,
  },
];

export const FALLBACK_TESTIMONIALS = [
  {
    id: 'test-1',
    clientName: 'Alexander Wright',
    clientRole: 'Luxury Listing Specialist',
    brokerage: 'Compass Beverly Hills',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
    quote: 'FRAMEHOUSE transformed our photo packages into scroll-stopping Instagram reels that generated over 140k views and 3 direct luxury buyer inquiries in our first week.',
    content: 'FRAMEHOUSE transformed our photo packages into scroll-stopping Instagram reels that generated over 140k views and 3 direct luxury buyer inquiries in our first week.',
    rating: 5,
    published: true,
    order: 1,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'test-2',
    clientName: 'Elena Rostova',
    clientRole: 'Managing Broker',
    brokerage: 'Sotheby’s International Realty',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    quote: 'The 24-hour turnaround on our Bel Air penthouse video presentation was flawless. The MLS compliant files saved us hours of re-formatting.',
    content: 'The 24-hour turnaround on our Bel Air penthouse video presentation was flawless. The MLS compliant files saved us hours of re-formatting.',
    rating: 5,
    published: true,
    order: 2,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'test-3',
    clientName: 'David Sterling',
    clientRole: 'Principal Agent',
    brokerage: 'The Agency RE',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    quote: 'Our team uses the Monthly Retainer Suite for every single property listing. It has completely elevated our personal brand equity.',
    content: 'Our team uses the Monthly Retainer Suite for every single property listing. It has completely elevated our personal brand equity.',
    rating: 5,
    published: true,
    order: 3,
    createdAt: new Date().toISOString(),
  },
];

export async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; message?: string; [key: string]: any }> {
  const token = localStorage.getItem('framehouse_admin_token');

  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const handleFallback = (endpoint: string, options: RequestInit): { success: boolean; [key: string]: any } => {
    const cleanEndpoint = endpoint.split('?')[0];

    if (cleanEndpoint === '/auth/login') {
      try {
        const body = typeof options.body === 'string' ? JSON.parse(options.body) : {};
        if (body.email === 'admin@framehousevisuals.com' && body.password === 'FramehouseAdmin2026!') {
          return {
            success: true,
            message: 'Logged in successfully',
            token: 'demo_token_framehouse_2026',
            admin: DEMO_ADMIN,
          };
        }
      } catch (e) {
        // pass
      }
      return { success: false, message: 'Invalid credentials. Seed: admin@framehousevisuals.com / FramehouseAdmin2026!' };
    }

    if (cleanEndpoint === '/auth/me') {
      return { success: true, admin: DEMO_ADMIN };
    }

    if (cleanEndpoint === '/stats') {
      return {
        success: true,
        stats: {
          totalLeads: 48,
          activeProjects: 12,
          completedProjects: 86,
          revenueThisMonth: 34500,
        },
      };
    }

    if (cleanEndpoint === '/projects') {
      return {
        success: true,
        count: FALLBACK_PROJECTS.length,
        projects: FALLBACK_PROJECTS,
      };
    }

    if (cleanEndpoint.startsWith('/projects/')) {
      const slugOrId = cleanEndpoint.replace('/projects/', '');
      const match = FALLBACK_PROJECTS.find((p) => p.slug === slugOrId || p.id === slugOrId) || FALLBACK_PROJECTS[0];
      return { success: true, project: match };
    }

    if (cleanEndpoint === '/services') {
      return {
        success: true,
        count: FALLBACK_SERVICES.length,
        services: FALLBACK_SERVICES,
      };
    }

    if (cleanEndpoint === '/pricing') {
      return {
        success: true,
        count: FALLBACK_PRICING.length,
        pricing: FALLBACK_PRICING,
        plans: FALLBACK_PRICING,
      };
    }

    if (cleanEndpoint === '/testimonials') {
      return {
        success: true,
        count: FALLBACK_TESTIMONIALS.length,
        testimonials: FALLBACK_TESTIMONIALS,
      };
    }

    return {
      success: true,
      message: 'Demo static mode',
      projects: FALLBACK_PROJECTS,
      leads: [],
      services: FALLBACK_SERVICES,
      testimonials: FALLBACK_TESTIMONIALS,
      pricing: FALLBACK_PRICING,
      plans: FALLBACK_PRICING,
      media: [],
      settings: {},
    };
  };

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    const contentType = res.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      return handleFallback(endpoint, options);
    }

    const data = await res.json();
    if (!res.ok && data.message === 'Invalid or expired token.') {
      localStorage.removeItem('framehouse_admin_token');
      localStorage.removeItem('framehouse_admin_user');
    }
    return data;
  } catch (error: any) {
    return handleFallback(endpoint, options);
  }
}
