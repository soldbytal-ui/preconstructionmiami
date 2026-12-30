/**
 * Big towers under way or approved in Miami that are not condos for sale: offices, rental apartments, hotels and
 * mixed-use. Facts and sources live in data/construction.json (checked by hand, each with its source); the 3D
 * models for the map are built from it by scripts/construction/models.py into public/construction-models.json.
 */
import raw from '../../data/construction.json';

export type ConstructionUse = 'office' | 'condo' | 'rental' | 'residential' | 'mixed' | 'hotel';
export type ConstructionStatus = 'construction' | 'topped-out' | 'approved' | 'proposed' | 'completed';
export type ConstructionSource = { label: string; url: string; date?: string };
export type ConstructionProject = {
  slug: string; name: string; use: ConstructionUse; status: ConstructionStatus; statusNote?: string;
  address: string; area: string; latitude: number; longitude: number;
  /** 0 when the developers have not published a count */
  floors: number; floorsNote?: string; heightFt?: number; heightNote?: string;
  units?: number; unitsNote?: string; developer?: string; architect?: string; completion?: string; priceNote?: string;
  summary: string;
  /** Slug of our own listing when the project has since been named and listed: the maps then draw that one */
  listedAs?: string;
  /** Set when the 3D shape follows a published rendering rather than the generic block */
  modelNote?: string;
  modelSource?: { label: string; url: string }; sources: ConstructionSource[];
};

export const constructionChecked = raw.checked as string;
export const constructionProjects = raw.projects as ConstructionProject[];

export const USE_LABEL: Record<ConstructionUse, string> = {
  office: 'Office tower',
  condo: 'Condominium',
  rental: 'Rental apartments',
  residential: 'Residential (tenure not stated)',
  mixed: 'Mixed-use',
  hotel: 'Hotel',
};
export const USE_COLOR: Record<ConstructionUse, string> = {
  office: '#5d7d93', condo: '#a39a86', mixed: '#6a7f8c', rental: '#a39a86', residential: '#a39a86', hotel: '#7d6f8a',
};
export const STATUS_LABEL: Record<ConstructionStatus, string> = {
  construction: 'Under construction',
  'topped-out': 'Topped out',
  approved: 'Approved',
  proposed: 'Proposed',
  completed: 'Open',
};
export const STATUS_ORDER: ConstructionStatus[] = ['construction', 'topped-out', 'approved', 'proposed', 'completed'];

export function constructionBySlug(slug: string) {
  return constructionProjects.find((p) => p.slug === slug) || null;
}

/** One plain line: storeys, published height if any, and homes. */
export function sizeLine(p: ConstructionProject): string {
  const parts = !p.floors && p.heightFt ? [] : [p.floorsNote ? p.floorsNote : `${p.floors} storeys`];
  if (p.heightFt) parts.push(`${p.heightFt.toLocaleString('en-US')} ft`);
  if (p.units) parts.push(`${p.units.toLocaleString('en-US')} ${p.use === 'rental' ? 'rental apartments' : p.use === 'condo' ? 'condos' : 'homes'}`);
  return parts.join(' · ');
}

/** Straight-line distance in miles, for "nearby" lists. */
export function milesBetween(a: { latitude: number; longitude: number }, b: { latitude: number; longitude: number }) {
  const dx = (a.longitude - b.longitude) * 100200, dy = (a.latitude - b.latitude) * 110900;
  return Math.hypot(dx, dy) / 1609.34;
}

export type Region = 'Miami-Dade' | 'Broward' | 'Palm Beach';
export const REGIONS: Region[] = ['Miami-Dade', 'Broward', 'Palm Beach'];
const BROWARD = new Set(['Fort Lauderdale', 'Coral Springs', 'Hollywood', 'Hallandale Beach', 'Pompano Beach', 'Dania Beach']);
const PALM_BEACH = new Set(['West Palm Beach', 'Riviera Beach', 'Boca Raton', 'Delray Beach', 'Palm Beach Gardens', 'Palm Beach']);
/** County for grouping; everything not listed as Broward or Palm Beach is in Miami-Dade. */
export function regionOf(p: { area: string }): Region {
  return BROWARD.has(p.area) ? 'Broward' : PALM_BEACH.has(p.area) ? 'Palm Beach' : 'Miami-Dade';
}
