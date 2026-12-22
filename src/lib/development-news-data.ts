export const NEWS_CATEGORIES = [
  'Acquisitions', 'Financing', 'Development', 'Zoning & policy', 'Land assembly', 'Construction', 'Business & tech', 'Market'
] as const;
export type NewsCategory = typeof NEWS_CATEGORIES[number];

export type NewsArticle = {
  slug: string;
  title: string;
  summary: string;
  category: NewsCategory;
  area: string;
  address?: string;
  eventDate: string;
  eventDateLabel: string;
  publishedAt: string;
  updatedAt: string;
  status: string;
  facts: { label: string; value: string }[];
  sections: { heading: string; paragraphs: string[] }[];
  sources: { name: string; url: string }[];
  /** Optional photo. Must be a file in public/news/ (our own storage) from an official or freely licensed source. */
  image: NewsImage;
  /** Optional links to pages on this site (listings, areas, developers): href must start with '/'. */
  related?: { name: string; href: string }[];
};
export type NewsImage = { src: string; width: number; height: number; alt: string; credit: string; license: string; licenseUrl?: string; sourceUrl: string; modified?: string };
export type NewsCard = Omit<NewsArticle, 'sections' | 'sources'>;

const isText = (x: unknown): x is string => typeof x === 'string' && x.trim().length > 0;
const isDate = (x: unknown): x is string => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x) && Number.isFinite(Date.parse(x)) && new Date(x + 'T00:00:00Z').toISOString().slice(0, 10) === x;
const isHttps = (x: unknown) => {
  if (!isText(x)) return false;
  try { const u = new URL(x); return u.protocol === 'https:' && !!u.hostname && !u.username && !u.password; }
  catch { return false; }
};
const record = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);

// Fail closed at build time: malformed content never silently creates broken public pages.
export function validateNews(input: unknown): NewsArticle[] {
  if (!Array.isArray(input)) throw new Error('News archive must be an array');
  const seen = new Set<string>();
  for (const x of input) {
    if (!record(x)) throw new Error('Invalid article');
    const slug = x.slug;
    if (!isText(slug) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || seen.has(slug)) throw new Error('Invalid or duplicate news slug');
    seen.add(slug);
    const fail = () => { throw new Error('Invalid article: ' + slug); };
    for (const key of ['title','summary','area','eventDateLabel','status']) if (!isText(x[key])) fail();
    if (!NEWS_CATEGORIES.includes(x.category as NewsCategory)) fail();
    if (x.address !== undefined && !isText(x.address)) fail();
    if (!isDate(x.publishedAt) || !isDate(x.updatedAt) || !isDate(x.eventDate)) fail();
    if (String(x.updatedAt) < String(x.publishedAt) || String(x.eventDate) > String(x.publishedAt)) fail();
    if (!Array.isArray(x.facts) || !x.facts.every(f => record(f) && isText(f.label) && isText(f.value))) fail();
    if (!Array.isArray(x.sections) || x.sections.length === 0 || !x.sections.every(s => record(s) && isText(s.heading) && Array.isArray(s.paragraphs) && s.paragraphs.length > 0 && s.paragraphs.every(isText))) fail();
    if (x.image === undefined) fail();
    {
      const im = x.image;
      if (!record(im) || !isText(im.src) || !/^\/news\/[a-z0-9-]+\.(webp|jpg|png)$/.test(im.src) || !isText(im.alt) || !isText(im.credit) || !isText(im.license) || !isHttps(im.sourceUrl)) fail();
      const img = im as Record<string, unknown>;
      if (!Number.isInteger(img.width) || !Number.isInteger(img.height) || (img.width as number) < 600) fail();
      if (img.licenseUrl !== undefined && !isHttps(img.licenseUrl)) fail();
      if (img.modified !== undefined && !isText(img.modified)) fail();
    }
    if (x.related !== undefined && (!Array.isArray(x.related) || !x.related.every((r) => record(r) && isText(r.name) && isText(r.href) && /^\/[a-z0-9/-]*$/.test(r.href as string)))) fail();
    if (!Array.isArray(x.sources) || x.sources.length === 0 || !x.sources.every(s => record(s) && isText(s.name) && isHttps(s.url))) fail();
  }
  return [...input].sort((a: NewsArticle,b: NewsArticle) => b.publishedAt.localeCompare(a.publishedAt) || b.eventDate.localeCompare(a.eventDate) || a.slug.localeCompare(b.slug)) as NewsArticle[];
}

export function newsDate(date: string) {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(date + 'T12:00:00Z'));
}

/** Phones get the 800px copy saved beside each news photo (tests check that it exists). */
export const newsSmall = (src: string) => src.replace(/\.(\w+)$/, '-800.$1');
export const newsSrcSet = (im: { src: string; width: number }) => `${newsSmall(im.src)} 800w, ${im.src} ${im.width}w`;
