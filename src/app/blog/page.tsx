// Cached and refreshed in the background every 5 minutes.
export const revalidate = 21600;

import Link from 'next/link';
import { thumbUrl } from '@/lib/utils';
import type { Metadata } from 'next';
import { freshGuides } from '@/lib/guide-projects';
import { isLiveGuide } from '@/lib/live-guides';
import { supabase } from '@/lib/supabase';
import { generateBreadcrumbSchema, DEFAULT_OG } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Miami Pre-Construction Blog: Market Reports & Guides' },
  description: 'Expert insights on Miami pre-construction condos. Buyer guides, market reports, neighborhood comparisons, investment analysis, and more.',
  alternates: {
    canonical: 'https://preconstructionmiami.net/blog',
  },
  openGraph: {
      images: DEFAULT_OG,
    title: 'Miami Pre-Construction Blog | Market Reports & Guides',
    description: 'Expert insights on Miami pre-construction condos. Buyer guides, market reports, neighborhood comparisons, and investment analysis.',
    url: 'https://preconstructionmiami.net/blog',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Miami Pre-Construction Blog | Market Reports & Guides',
    description: 'Expert insights on Miami pre-construction condos. Buyer guides, market reports, and investment analysis.',
  },
};

// List guides are rewritten from the listings, so their card shows when those last changed, as the post itself does
const cardDate = (p: any, year = false) => {
  const live = isLiveGuide(p.slug), d = live ? p.updatedAt : p.publishedAt;
  return d ? `${live ? 'Updated ' : ''}${new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(year ? { year: 'numeric' } : {}) })} · ` : '';
};

function getReadingTime(content: string | null) {
  if (!content) return '5 min read';
  const words = content.split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 250))} min read`;
}

function getExcerpt(post: any) {
  // If excerpt is just "---" or empty, extract from content
  if (!post.excerpt || post.excerpt === '---' || post.excerpt.length < 10) {
    if (!post.content) return '';
    // Strip markdown frontmatter-like lines and get first real paragraph
    const lines = post.content.split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      if (
        trimmed &&
        !trimmed.startsWith('#') &&
        !trimmed.startsWith('**Meta') &&
        !trimmed.startsWith('**Target') &&
        !trimmed.startsWith('**Slug') &&
        !trimmed.startsWith('>') &&
        !trimmed.startsWith('---') &&
        !trimmed.startsWith('|') &&
        trimmed.length > 60
      ) {
        return trimmed.replace(/\*\*/g, '').slice(0, 200) + '...';
      }
    }
    return '';
  }
  return post.excerpt;
}

export default async function BlogPage() {
  const { data: posts } = await supabase
    .from('blog_posts')
    .select('*')
    .not('publishedAt', 'is', null)
    .order('publishedAt', { ascending: false });

  const allPosts: any[] = await freshGuides(posts as any[]);
  const featured = allPosts[0];
  const rest = allPosts.slice(1);

  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://preconstructionmiami.net' },
    { name: 'Blog', url: 'https://preconstructionmiami.net/blog' },
  ]);

  // Blog + list of posts, so search and AI engines see the whole archive from the index page
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'PreConstructionMiami.net blog',
    url: 'https://preconstructionmiami.net/blog',
    publisher: { '@type': 'Organization', name: 'PreConstructionMiami.net', url: 'https://preconstructionmiami.net' },
    blogPost: allPosts.slice(0, 50).map((p: any) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: `https://preconstructionmiami.net/blog/${p.slug}`,
      ...(p.publishedAt ? { datePublished: p.publishedAt } : {}),
      ...(p.updatedAt ? { dateModified: p.updatedAt } : {}),
      ...(p.featuredImage ? { image: p.featuredImage } : {}),
      ...(p.author ? { author: { '@type': 'Person', name: p.author } } : {}),
    })),
  };

  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
    {/* Biscayne redesign (handoff page 21): crumb / intro / feature blogcard / posts grid */}
    <div className="g page p21 pt-14 min-[1140px]:pt-[70px]">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / Blog index</nav>
        <header className="intro">
          <div>
            <div className="eyebrow">Insights &amp; Guides</div>
            <h1>Miami Pre-Construction Blog</h1>
            <p>Expert market analysis, buyer guides, neighborhood deep-dives, and investment strategies for South Florida pre-construction condos.</p>
          </div>
        </header>

        {featured && (
          <article className="blogcard feature">
            {featured.featuredImage && (
              <figure className="art">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={featured.featuredImage} alt={featured.title} fetchPriority="high" />
              </figure>
            )}
            <div>
              <span className="eyebrow">Featured · {featured.author || 'PreConstructionMiami.net'}{featured.publishedAt ? ` · ${new Date(featured.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}` : ''} · {getReadingTime(featured.content)}</span>
              <h2><Link href={`/blog/${featured.slug}`}>{featured.title}</Link></h2>
              <p>{getExcerpt(featured)}</p>
              <Link href={`/blog/${featured.slug}`} className="textlink">Read article<svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg></Link>
            </div>
          </article>
        )}

        <div className="posts">
          {rest.map((post: any) => (
            <article className="blogcard" key={post.id}>
              {post.featuredImage && (
                <figure className="art">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumbUrl(post.featuredImage) || post.featuredImage} alt={post.title} loading="lazy" decoding="async" />
                </figure>
              )}
              <div>
                <span className="eyebrow">{cardDate(post, true)}{getReadingTime(post.content)}</span>
                <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
                <p>{getExcerpt(post)}</p>
                <Link href={`/blog/${post.slug}`} className="textlink">Read article<svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg></Link>
              </div>
            </article>
          ))}
        </div>

        {allPosts.length === 0 && <div className="empty"><h3>No posts yet</h3><p>Guides are on the way.</p></div>}

        <section className="gblock" id="next">
          <div className="sectitle"><div><h2>Looking for a specific project?</h2></div></div>
          <p>Browse every pre-construction condo, or ask us about one.</p>
          <div className="chips"><Link href="/new-condos">Browse projects</Link><Link href="/contact-us">Get in touch</Link></div>
        </section>
      </div>
    </div>
    </>
  );
}
