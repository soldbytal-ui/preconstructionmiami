import { supabase } from '@/lib/supabase';
import { GUIDE_FIELDS, fillTables, hasLiveTables, isLiveGuide, liveGuide, type GuideProject } from '@/lib/live-guides';

/** Posts as readers should see them: list guides are rewritten from the live listings, and tables inside other guides filled in. Listings are only read when needed. */
export async function freshGuides<T extends { slug: string; title: string }>(posts: T[] | null | undefined): Promise<T[]> {
  if (!posts?.some((p) => isLiveGuide(p.slug) || hasLiveTables((p as any).content))) return posts || [];
  const { data } = await supabase.from('projects').select(GUIDE_FIELDS).order('slug');
  const rows = data as unknown as GuideProject[];
  return posts.map((p) => (hasLiveTables((p as any).content) ? { ...p, content: fillTables((p as any).content, rows) } : liveGuide(p, rows)));
}
