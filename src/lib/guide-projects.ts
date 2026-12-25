import { supabase } from '@/lib/supabase';
import { GUIDE_FIELDS, isLiveGuide, liveGuide, type GuideProject } from '@/lib/live-guides';

/** Posts as readers should see them: list guides are rewritten from the live listings. Listings are only read when one is present. */
export async function freshGuides<T extends { slug: string; title: string }>(posts: T[] | null | undefined): Promise<T[]> {
  if (!posts?.some((p) => isLiveGuide(p.slug))) return posts || [];
  const { data } = await supabase.from('projects').select(GUIDE_FIELDS).order('slug');
  return posts.map((p) => liveGuide(p, data as unknown as GuideProject[]));
}
