// Cached and refreshed in the background every 5 minutes.
export const revalidate = 21600;
// Made at publish time from the saved copy of the data, so no visitor waits for a page's first load
export async function generateStaticParams() {
  const { data } = await supabase.from('blog_posts').select('slug');
  return (data || []).map((r: any) => ({ slug: r.slug }));
}

import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import blogRedirects from '@/lib/blog-redirects.json';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { isLiveGuide } from '@/lib/live-guides';
import { freshGuides } from '@/lib/guide-projects';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { thumbUrl } from '@/lib/utils';
import { generateArticleSchema, generateBreadcrumbSchema, fitTitle, fitDesc, DEFAULT_OG } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

/** Heading text -> anchor id, shared by the "On this page" list and the rendered headings. */
function slugify(t: string) {
  return t.toLowerCase().replace(/[*_`]/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
}
function textOf(node: any): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  return textOf(node.props?.children);
}
/** Top-level headings (markdown # and ##, both rendered as h2) for the reading list. */
function tocOf(md: string) {
  const out: { id: string; label: string }[] = [];
  let fence = false;
  for (const line of md.split('\n')) {
    if (line.trim().startsWith('```')) fence = !fence;
    const m = !fence && line.match(/^#{1,2}\s+(.+?)\s*#*\s*$/);
    if (m) {
      const label = m[1].replace(/\*\*/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim();
      out.push({ id: slugify(label), label });
    }
  }
  return out;
}
/** Projects the article links to, for the chips under it. */
function projectsOf(md: string) {
  const seen = new Map<string, string>();
  for (const m of Array.from(md.matchAll(/\[([^\]]+)\]\((?:https:\/\/preconstructionmiami\.net)?\/properties\/([a-z0-9-]+)\)/g))) {
    if (!seen.has(m[2])) seen.set(m[2], m[1].replace(/\*\*/g, ''));
  }
  return Array.from(seen, ([slug, name]) => ({ slug, name }));
}

function getReadingTime(content: string | null) {
  if (!content) return '5 min read';
  const words = content.split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 250))} min read`;
}

/** Point links in older posts at the canonical URLs, so readers and crawlers skip a redirect or duplicate.
 *  /areas/<slug> pages canonicalise to /new-condos-<slug>; retired post slugs redirect (next.config.js). */
const RETIRED_LINKS: Record<string, string> = { '/blog/top-pre-construction-condos-sunny-isles-beach-2026': '/new-condos-sunny-isles-beach' };
function canonicalLinks(md: string) {
  return md
    .replace(/\]\((?:https:\/\/preconstructionmiami\.net)?\/areas\/([a-z0-9-]+)\)/g, '](/new-condos-$1)')
    .replace(/\]\((?:https:\/\/preconstructionmiami\.net)?(\/blog\/[a-z0-9-]+)\)/g, (m, path) => (RETIRED_LINKS[path] ? `](${RETIRED_LINKS[path]})` : m));
}

/** Strip embedded frontmatter lines from markdown content */
function cleanContent(content: string) {
  return content
    .split('\n')
    .filter((line) => {
      const t = line.trim();
      return (
        !t.startsWith('**Meta Title:') &&
        !t.startsWith('**Meta Description:') &&
        !t.startsWith('**Target Keyword:') &&
        !t.startsWith('**Slug:')
      );
    })
    .join('\n');
}

function getExcerpt(post: any) {
  if (!post.excerpt || post.excerpt === '---' || post.excerpt.length < 10) {
    if (!post.content) return '';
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
        return trimmed.replace(/\*\*/g, '').slice(0, 200);
      }
    }
  }
  return post.excerpt;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { data: stored } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .single();
  if (!stored) return { title: 'Post Not Found' };
  const [post] = await freshGuides([stored as any]);
  const title = post.metaTitle || post.title;
  const description = fitDesc(post.metaDescription || getExcerpt(post) || post.title);
  return {
    title: { absolute: fitTitle(title) },
    description,
    alternates: {
      canonical: `https://preconstructionmiami.net/blog/${slug}`,
    },
    openGraph: {
      images: DEFAULT_OG,
      title,
      description,
      url: `https://preconstructionmiami.net/blog/${slug}`,
      type: 'article',
      ...(post.publishedAt && { publishedTime: new Date(post.publishedAt).toISOString() }),
      ...(post.featuredImage && { images: [{ url: post.featuredImage, alt: title }] }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(post.featuredImage && { images: [post.featuredImage] }),
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const { data: stored, error: loadError } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .single();
  throwIfOutage(loadError);
  if (!stored) notFound();
  const [post] = await freshGuides([stored as any]);

  const { data: related } = await supabase
    .from('blog_posts')
    .select('*')
    .neq('id', post.id)
    .not('publishedAt', 'is', null)
    .order('publishedAt', { ascending: false })
    .limit(3);

  const relatedPosts = await freshGuides(related as any[]);
  const articleSchema = generateArticleSchema(post);
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://preconstructionmiami.net' },
    { name: 'Blog', url: 'https://preconstructionmiami.net/blog' },
    { name: post.title, url: `https://preconstructionmiami.net/blog/${post.slug}` },
  ]);

  const readTime = getReadingTime(post.content);
  const md = canonicalLinks(cleanContent(post.content || ''));
  const toc = tocOf(md);
  const mentioned = projectsOf(md);
  // Comparison posts ("All 8 compared") get an ItemList of the projects they cover, in article order.
  const itemList = mentioned.length >= 3 ? {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: post.title,
    numberOfItems: mentioned.length,
    itemListOrder: 'https://schema.org/ItemListUnordered',
    itemListElement: mentioned.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.name, url: `https://preconstructionmiami.net/properties/${m.slug}` })),
  } : null;
  // List guides are rewritten from the listings, so they show when those last changed
  const live = isLiveGuide(post.slug), shown = live ? post.updatedAt : post.publishedAt;
  const date = shown ? `${live ? 'Updated ' : ''}${new Date(shown).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}` : null;
  const H2 = ({ children }: { children?: React.ReactNode }) => <h2 id={slugify(textOf(children))}>{children}</h2>;
  const arrow = <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg>;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      {itemList && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />}
      {/* Biscayne redesign (handoff page 22): crumb / intro / cover / reading grid / continue reading */}
      <div className="g page p22 pt-14 min-[1140px]:pt-[70px]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / {post.title}</nav>
          <header className="intro">
            <div>
              <div className="eyebrow">{readTime}</div>
              <h1>{post.title}</h1>
              <p>{post.author || 'PreConstructionMiami.net'}{date ? ` · ${date}` : ''}</p>
            </div>
          </header>

          {post.featuredImage && (
            <figure className="art cover">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.featuredImage}
                // Phones get the 720 px copy where one exists
                {...(thumbUrl(post.featuredImage) !== post.featuredImage ? { srcSet: `${thumbUrl(post.featuredImage)} 720w, ${post.featuredImage} 1600w`, sizes: '100vw' } : {})}
                alt={post.title}
                fetchPriority="high"
              />
            </figure>
          )}

          <div className="readgrid">
            <aside aria-label="On this page">
              <b>On this page</b>
              {toc.length > 0 ? toc.map((t) => <a key={t.id} href={`#${t.id}`}>{t.label}</a>) : <Link href="/new-condos">Browse all condos</Link>}
            </aside>
            <article className="story">
              <div>
                <div>
                  <Markdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      // The page already has its H1; a heading-1 inside the article becomes an H2
                      h1: H2,
                      h2: H2,
                      a: ({ href, children }) => {
                        if (href?.startsWith('/')) {
                          // Older articles link to short addresses; point straight at the real page
                          const short = href.match(/^\/blog\/([^/?#]+)/)?.[1];
                          const fixed = short && (blogRedirects as Record<string, string>)[short] ? `/blog/${(blogRedirects as Record<string, string>)[short]}` : href === '/contact' ? '/contact-us' : href;
                          return <Link href={fixed}>{children}</Link>;
                        }
                        if (href?.startsWith('#')) return <a href={href}>{children}</a>;
                        return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
                      },
                      img: ({ src, alt }) => {
                        const full = typeof src === 'string' ? src : '';
                        const small = thumbUrl(full);
                        // Same picture as the cover: same choice of copies, so the browser reuses the one it already has
                        const sizes = full === post.featuredImage ? '100vw' : '(min-width: 900px) 720px, 100vw';
                        return (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={small || full}
                            {...(small && small !== full ? { srcSet: `${small} 720w, ${full} 1600w`, sizes } : {})}
                            alt={alt || ''}
                            loading="lazy"
                            decoding="async"
                          />
                        );
                      },
                      table: ({ children }) => (
                        <div className="overflow" role="region" aria-label="Table" tabIndex={0}>
                          <table className="datatable">{children}</table>
                        </div>
                      ),
                    }}
                  >
                    {md}
                  </Markdown>
                </div>
                <div className="callout">
                  <div>
                    <div>
                      <h3>Ready to explore pre-construction?</h3>
                      <p>Browse every new development across South Florida, with stage, height and completion for each.</p>
                    </div>
                    <div><Link href="/new-condos">Browse projects</Link><Link href="/contact-us">Contact us</Link></div>
                  </div>
                </div>
                <aside>
                  <div>
                    <div>
                      <h4>Quick links</h4>
                      <div>
                        <Link href="/new-condos">Browse all condos</Link>
                        <Link href="/new-condos-brickell">Brickell condos</Link>
                        <Link href="/new-condos-miami-beach">Miami Beach condos</Link>
                        <Link href="/new-condos-downtown-miami">Downtown Miami</Link>
                        <Link href="/florida-condo-buyer-rights">Florida buyer rights</Link>
                        <Link href="/closing-cost-calculator">Closing cost calculator</Link>
                        <Link href="/monthly-cost-calculator">Monthly cost calculator</Link>
                      </div>
                    </div>
                    <div>
                      <h4>Need expert guidance?</h4>
                      <p>Our partner agents specialize in Miami pre-construction. Get personalized recommendations.</p>
                      <Link href="/contact-us">Talk to an expert</Link>
                    </div>
                  </div>
                </aside>
                {mentioned.length > 0 && (
                  <div className="chips" aria-label="Projects in this article">
                    {mentioned.slice(0, 12).map((m) => <Link key={m.slug} href={`/properties/${m.slug}`}>{m.name}</Link>)}
                  </div>
                )}
              </div>
            </article>
          </div>

          {(relatedPosts || []).length > 0 && (
            <section className="block" id="continue">
              <div className="sectitle"><div><h2>Continue reading</h2></div></div>
              <div className="posts">
                {(relatedPosts || []).map((rp: any) => (
                  <article className="blogcard" key={rp.id}>
                    {rp.featuredImage && (
                      <figure className="art">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={thumbUrl(rp.featuredImage) || rp.featuredImage} alt={rp.title} loading="lazy" decoding="async" />
                      </figure>
                    )}
                    <div>
                      <span className="eyebrow">{rp.publishedAt ? new Date(rp.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + ' · ' : ''}{getReadingTime(rp.content)}</span>
                      <h3><Link href={`/blog/${rp.slug}`}>{rp.title}</Link></h3>
                      <p>{getExcerpt(rp)}</p>
                      <Link href={`/blog/${rp.slug}`} className="textlink">Read article{arrow}</Link>
                    </div>
                  </article>
                ))}
              </div>
              <div><Link href="/blog">← Back to all articles</Link></div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
