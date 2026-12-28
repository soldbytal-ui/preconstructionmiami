import GALLERY_SMALL from './gallery-small.json';
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number | null | undefined): string {
  if (!price) return 'Contact for pricing';
  if (price >= 1_000_000) {
    const m = price / 1_000_000;
    return `$${m % 1 === 0 ? m.toFixed(0) : m.toFixed(1)}M`;
  }
  return `$${price.toLocaleString()}`;
}

export function formatPriceRange(min: number | null | undefined, max: number | null | undefined): string {
  if (!min && !max) return 'Contact for pricing';
  if (min && !max) return `From ${formatPrice(min)}`;
  if (!min && max) return `Up to ${formatPrice(max)}`;
  return `${formatPrice(min)} - ${formatPrice(max)}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  PRE_LAUNCH: { bg: 'bg-accent-green/20', text: 'text-accent-green' },
  PRE_CONSTRUCTION: { bg: 'bg-accent-green/20', text: 'text-accent-green' },
  UNDER_CONSTRUCTION: { bg: 'bg-accent-blue/20', text: 'text-accent-blue' },
  NEAR_COMPLETION: { bg: 'bg-accent-orange/20', text: 'text-accent-orange' },
  COMPLETED: { bg: 'bg-accent-gray/20', text: 'text-accent-gray' },
};

export const STATUS_LABELS: Record<string, string> = {
  PRE_LAUNCH: 'Pre-Launch',
  PRE_CONSTRUCTION: 'Pre-Construction',
  UNDER_CONSTRUCTION: 'Under Construction',
  NEAR_COMPLETION: 'Near Completion',
  COMPLETED: 'Completed',
};

export const CATEGORY_LABELS: Record<string, string> = {
  ULTRA_LUXURY: 'Ultra-Luxury',
  LUXURY_BRANDED: 'Luxury Branded',
  LUXURY: 'Luxury',
  PREMIUM: 'Premium',
  AFFORDABLE_LUXURY: 'Affordable Luxury',
};

// Photos added without a small copy (checked 21 Dec 2026); the full-size file is used for these.
const NO_SMALL_COPY = new Set(['600-miami-worldcenter', 'hyde-resort-and-residences', 'oasis-hallandale-east-tower', '38-west-eleventh-residences']);
/**
 * Listing photos stored on our own storage have a 720px-wide copy next to the
 * full-size one. Cards use it; anything else (hotlinked photos) is returned as is.
 */
export function thumbUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  if (NO_SMALL_COPY.has(url.match(/\/projects\/([^/]+)\/main/)?.[1] || '')) return url;
  // Gallery photos: the small copies ship with the site (scripts/gallery-small.py)
  const g = url.match(/\/listing-media\/projects\/([^/]+)\/(g-[^/]+)\.webp$/);
  if (g) return (GALLERY_SMALL as Record<string, string>)[g[1]]?.split(',').includes(g[2]) ? `/gallery/${g[1]}/${g[2]}.webp` : url;
  return /(\/listing-media\/projects\/[^/]+\/main(-b)?|preconstructionmiami\.net\/projects\/[^/]+\/main)\.webp$/.test(url) ? url.replace(/\.webp$/, '-720.webp') : url;
}

/** How to word a project's completion date. A finished project says so, and a
 *  date that has already passed on an unfinished project is never shown as an estimate. */
export function completionInfo(est: string | null | undefined, status: string | null | undefined) {
  const e = (est || '').trim().replace(/^tbd$/i, '');
  if (status === 'COMPLETED') return { label: 'Completion', value: 'Completed', short: 'Completed', sentence: '', overdue: false };
  const overdue = /^\d{4}$/.test(e) && Number(e) < new Date().getFullYear();
  if (overdue) return { label: 'Originally due', value: e, short: `Was due ${e}`, sentence: `Originally due ${e}.`, overdue };
  return { label: 'Est. Completion', value: e || 'Not yet published', short: e ? `Est. ${e}` : '', sentence: e ? `Completion expected ${e}.` : '', overdue };
}

/** Stored listing text carries the completion year it was written with. Bring that sentence in line with the project's present date and stage. */
export function currentCompletion(text: string, est: string | null | undefined, status: string | null | undefined): string {
  const c = completionInfo(est, status), e = (est || '').trim(), y = /^\d{4}$/.test(e);
  const now = status === 'COMPLETED' ? (y ? `It was completed in ${e}.` : 'It has been completed.') : c.overdue ? `It was originally due in ${e} and is not listed as finished yet.` : y ? '' : 'No completion date is published at the moment.';
  return text.replace(/Completion is (currently )?expected in (?:\d{4}|TBD)\./g, (_m, w) => now || `Completion is ${w || ''}expected in ${e}.`);
}
