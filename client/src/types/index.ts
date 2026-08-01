export interface Project {
  id: string;
  title: string;
  slug: string;
  category: 'Luxury' | 'Modern' | 'Residential' | 'Commercial' | 'Social Reels';
  propertyType: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  duration: string;
  location: string;
  deliverables: string | string[]; // JSON string or parsed array
  featured: boolean;
  published: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export type LeadStatus = 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'PROPOSAL_SENT' | 'WON' | 'LOST';

export interface LeadNote {
  id: string;
  leadId: string;
  authorId: string;
  author?: {
    name: string;
    email: string;
  };
  content: string;
  createdAt: string;
}

export interface Lead {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  propertyAddress: string;
  propertyType: string;
  listingPrice?: string;
  photoCount?: string;
  desiredVideoType: string;
  desiredDeliveryDate?: string;
  message?: string;
  hasMediaRight: boolean;
  status: LeadStatus;
  createdAt: string;
  updatedAt: string;
  notes?: LeadNote[];
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientRole: string;
  brokerage: string;
  avatarUrl?: string;
  rating: number;
  content: string;
  published: boolean;
  order: number;
  createdAt: string;
}

export interface Service {
  id: string;
  title: string;
  icon: string;
  shortDesc: string;
  fullDesc: string;
  features: string | string[];
  published: boolean;
  order: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  billingCycle: 'one-time' | 'monthly';
  subtitle: string;
  badge?: string;
  features: string | string[];
  isPopular: boolean;
  published: boolean;
  order: number;
}

export interface MediaItem {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  storageKey?: string;
  projectId?: string;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'SUPERADMIN';
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  contactEmail: string;
  contactPhone: string;
  statsVideos: string;
  statsAgents: string;
  statsTurnaround: string;
  statsRating: string;
  instagramUrl: string;
  youtubeUrl: string;
  facebookUrl: string;
  linkedinUrl: string;
  copyrightNotice: string;
  assetDisclaimer: string;
  [key: string]: string;
}

export interface DashboardStats {
  totalLeads: number;
  newLeads: number;
  wonLeads: number;
  totalProjects: number;
  publishedProjects: number;
  estimatedRevenue: string;
  conversionRate: string;
}

export interface DashboardCharts {
  leadsOverTime: Array<{ month: string; leads: number; won: number }>;
  statusDistribution: Array<{ status: string; count: number }>;
  categoryDistribution: Array<{ category: string; count: number }>;
}
