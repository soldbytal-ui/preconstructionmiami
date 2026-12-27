import { supabase } from '@/lib/supabase';
import { isOutage } from '@/lib/dataFetch';
import { withYear } from '@/lib/building-years';

/** Finished towers that are not new projects: profiles for the buildings already standing. */
export type Building = {
  id: string; name: string; slug: string; address: string | null; architect: string | null;
  floors: number | null; totalUnits: number | null; yearBuilt: number | null; heightM: number | null;
  latitude: number | null; longitude: number | null; tenure: string; note: string | null; sources: string[];
  /** Set when yearBuilt came from the county's records (lib/building-years.ts): the page to look it up on */ countyYear?: string;
  mainImageUrl?: string | null; images?: { credit?: { author?: string; license?: string; source?: string } } | null;
  developer?: { name: string; slug: string } | null; neighborhood?: { name: string; slug: string } | null;
};

export const BUILDING_COLUMNS =
  'id, name, slug, address, zip, architect, floors, totalUnits, yearBuilt, heightM, latitude, longitude, tenure, note, sources, mainImageUrl, images, developerId, neighborhoodId, developer:developers(name, slug), neighborhood:neighborhoods(name, slug)';

/** Source marker for profiles built from the state condominium register alone (name, address, residences, position). */
export const REGISTER_SOURCE = 'https://geocoding.geo.census.gov/geocoder/';

/** A profile with nothing beyond the register's facts. Such pages stay out of search results and the sitemap until
 *  they carry live listings or a confirmed fact (storeys, height, year built, photo or developer). */
export function isRegisterOnly(b: { sources?: unknown; floors?: number | null; heightM?: number | null; yearBuilt?: number | null; mainImageUrl?: string | null; developerId?: string | null; countyYear?: string }): boolean {
  const src = Array.isArray(b.sources) ? (b.sources as string[]) : [];
  return src.includes(REGISTER_SOURCE) && !b.floors && !b.heightM && (!b.yearBuilt || !!b.countyYear) && !b.mainImageUrl && !b.developerId;
}

/** The town in a profile address ("123 Main St, Hollywood, FL" gives "Hollywood"). */
export { cityOf, feet } from '@/lib/buildingFormat';

/** Every row of a query, read 1,000 at a time (the database returns at most 1,000 per request). */
export async function allRows<T>(page: (from: number, to: number) => PromiseLike<{ data: unknown; error: unknown }>, max = 50000): Promise<T[]> {
  const out: T[] = [];
  for (let from = 0; from < max; from += 1000) {
    const { data, error } = await page(from, from + 999);
    // A half-read list must never be saved as if it were complete
    if (isOutage(error as any)) throw new Error('Database unavailable while reading a list');
    if (error || !Array.isArray(data)) break;
    out.push(...(data as T[]));
    if (data.length < 1000) break;
  }
  return out;
}


export async function buildingsByDeveloper(ids: string[]): Promise<Building[]> {
  if (!ids.length) return [];
  const { data } = await supabase.from('buildings').select(BUILDING_COLUMNS).in('developerId', ids).order('yearBuilt', { ascending: false });
  return (data || []) as unknown as Building[];
}

/** Finished buildings within walking distance of a point, nearest first. For "what else stands here" on a new project's page. */
export async function buildingsNear(lat: number | null | undefined, lng: number | null | undefined, opts: { withinM?: number; limit?: number } = {}): Promise<(Building & { distanceM: number })[]> {
  if (!lat || !lng) return [];
  const within = opts.withinM ?? 800;
  const dLat = within / 110540, dLng = within / (111320 * Math.cos((lat * Math.PI) / 180));
  const { data } = await supabase.from('buildings').select(BUILDING_COLUMNS)
    .gte('latitude', lat - dLat).lte('latitude', lat + dLat).gte('longitude', lng - dLng).lte('longitude', lng + dLng).limit(80);
  return ((data || []) as unknown as Building[]).map(withYear)
    .map((b) => ({ ...b, distanceM: Math.hypot(((b.longitude as number) - lng) * 111320 * Math.cos((lat * Math.PI) / 180), ((b.latitude as number) - lat) * 110540) }))
    .filter((b) => b.distanceM <= within && b.distanceM > 25)
    .sort((a, b) => a.distanceM - b.distanceM)
    .slice(0, opts.limit ?? 6);
}
