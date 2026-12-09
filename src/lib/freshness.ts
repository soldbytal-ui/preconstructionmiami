import { supabase } from '@/lib/supabase';

/**
 * The real "last updated" date of a page: the newest updatedAt among the rows it shows.
 * Pages used to print today's date, which tells readers and search engines nothing.
 */
export async function lastProjectUpdate(filter?: { neighborhoodId?: string }): Promise<Date> {
  let q = supabase.from('projects').select('updatedAt').order('updatedAt', { ascending: false }).limit(1);
  if (filter?.neighborhoodId) q = q.eq('neighborhoodId', filter.neighborhoodId);
  const { data } = await q;
  return toDate((data as any)?.[0]?.updatedAt);
}

/** Newest updatedAt among already-loaded rows (falls back to the newest project update). */
export async function newestOf(rows: { updatedAt?: string | null }[] | null | undefined): Promise<Date> {
  let best = '';
  for (const r of rows || []) if (r?.updatedAt && r.updatedAt > best) best = r.updatedAt;
  return best ? toDate(best) : lastProjectUpdate();
}

function toDate(s?: string | null): Date {
  if (!s) return new Date();
  let t = s.trim().replace(' ', 'T').replace(/([+-]\d\d)$/, '$1:00');
  if (!/(Z|[+-]\d\d:\d\d)$/.test(t)) t += 'Z';
  const d = new Date(t);
  return isNaN(+d) ? new Date() : d;
}

export const isoDay = (d: Date) => d.toISOString().slice(0, 10);
export const longDay = (d: Date) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' });
