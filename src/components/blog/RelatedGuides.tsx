// Links to published buyer guides from hub pages (new condos, an area, tallest, construction).
// Server component: picks posts by exact slug or by a slug fragment (an area's slug), newest first.
import Link from 'next/link';
import { freshGuides } from '@/lib/guide-projects';
import { supabase } from '@/lib/supabase';

type Props = { slugs?: string[]; match?: string; title?: string; limit?: number };

export default async function RelatedGuides({ slugs, match, title = 'Buyer guides', limit = 6 }: Props) {
  let q = supabase.from('blog_posts').select('title, slug').not('publishedAt', 'is', null).order('publishedAt', { ascending: false }).limit(limit);
  if (slugs?.length) q = q.in('slug', slugs);
  else if (match) q = q.ilike('slug', `%${match}%`);
  else return null;
  const { data } = await q;
  if (!data?.length) return null;
  const guides = await freshGuides(data as any[]);
  return (
    <section className="gblock" id="guides">
      <div className="sectitle"><div><h2>{title}</h2></div></div>
      <div className="chips">
        {guides.map((p: any) => <Link key={p.slug} href={`/blog/${p.slug}`}>{p.title}</Link>)}
      </div>
    </section>
  );
}
