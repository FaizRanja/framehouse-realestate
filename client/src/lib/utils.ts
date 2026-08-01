import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function parseJsonArray(input: string | string[] | undefined | null): string[] {
  if (!input) return [];
  if (Array.isArray(input)) return input;
  try {
    const parsed = JSON.parse(input);
    return Array.isArray(parsed) ? parsed : [input];
  } catch (e) {
    return [input];
  }
}

export function formatDate(dateString: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

/**
 * Resolves local backend /uploads/... relative URLs to full public URLs
 */
export function getMediaUrl(url: string | undefined | null): string {
  if (!url) return '';
  if (url.startsWith('blob:')) return url;
  
  // Clean localhost:5000 URLs to relative path so it loads directly from static hosting
  let cleanUrl = url.replace(/^http:\/\/localhost:5000/i, '');
  if (cleanUrl.startsWith('http://') || cleanUrl.startsWith('https://')) {
    return cleanUrl;
  }
  
  return cleanUrl.startsWith('/') ? cleanUrl : `/${cleanUrl}`;
}
