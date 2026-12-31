import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CompareTable, { late } from '@/components/next/CompareTable';
import { differences, findPair, low, getCompareRows, milesApart, pairs, pairSlug, pairsWith } from '@/lib/compare';
import { throwIfOutage } from '@/lib/supabase';
import { DEFAULT_OG, fitDesc, generateBreadcrumbSchema, generateFAQSchema, pickTitle } from '@/lib/seo';
import { CHECKED } from '@/lib/sourced';

export const revalidate = 21600;
// Pages are generated on first visit, then cached.
// Made at publish time from the saved copy of the data, so no visitor waits for a page's first load
export async function generateStaticParams() { return pairs.map((p) => ({ pair: pairSlug(p) })); }
type Props = { params: Promise<{ pair: string }> };
const BASE = 'https://preconstructionmiami.net';
const short = (s: string) => s.replace(/,? (West Palm Beach|Fort Lauderdale Beach|Pompano Beach|Fort Lauderdale|Miami Beach|Hillsboro Beach)$/, '').replace(/^The (Residences at )?/, '').replace(/ (Resort|Hotel) & Residences/, '').replace(/ (Private )?Residences\b/, '').replace(/ (by|at) .+$/, '').replace(/ Miami$/, '');

async function load(params: Props['params']) {
  const { pair } = await params, found = findPair(pair);
  if (!found) return null;
  const { rows, error } = await getCompareRows();
  throwIfOutage(error);
  const a = rows.find((r) => r.slug === found[0]), b = rows.find((r) => r.slug === found[1]);
  return a && b ? { a, b, pair, rows } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = await load(params);
  if (!d) return { title: 'Comparison not found' };
  const { a, b, pair } = d, t = `${a.name} vs ${b.name}`, s = `${short(a.name)} vs ${short(b.name)}`;
  const title = pickTitle([`${t}: Price, Height, Dates`, `${t}, Compared`, t, `${s}: Price, Height, Dates`, `${s}, Compared`, s]);
  const say = (r: typeof a) => [r.price && low(r.price), r.homes && `${r.homes} homes`, r.floors && `${r.floors} floors`, r.due && `${late(r) ? 'was due' : 'due'} ${r.due}`].filter(Boolean).join(', ');
  const description = fitDesc(`${short(a.name)} (${say(a)}) against ${short(b.name)} (${say(b)}). Side by side, with sources.`);
  const url = `${BASE}/compare/${pair}`;
  return { title: { absolute: title }, description, alternates: { canonical: url }, openGraph: { title, description, url, type: 'article', images: DEFAULT_OG }, twitter: { card: 'summary_large_image', title, description } };
}

export default async function PairPage({ params }: Props) {
  const d = await load(params);
  if (!d) notFound();
  const { a, b, pair, rows } = d, diff = differences(a, b), get = (t: string) => diff.find((x) => x.title === t)?.text;
  const faqs = [
    get('Price') && { question: `Which costs less, ${a.name} or ${b.name}?`, answer: get('Price')! },
    get('Completion') && { question: `Which will be finished first, ${a.name} or ${b.name}?`, answer: get('Completion')! },
    get('Height') && { question: `Which is taller, ${a.name} or ${b.name}?`, answer: get('Height')! },
  ].filter(Boolean) as { question: string; answer: string }[];
  const by = new Map(rows.map((r) => [r.slug, r]));
  const more = [...pairsWith(a.slug), ...pairsWith(b.slug)].filter((p) => pairSlug(p) !== pair && by.has(p[0]) && by.has(p[1])).filter((p, i, l) => l.indexOf(p) === i).slice(0, 8);
  const mi = milesApart(a, b), where = a.area === b.area ? `Both are new condo projects in ${a.area}` : `${a.name} is in ${a.area} and ${b.name} is in ${b.area}`;
  const near = rows.filter((r) => r.area === a.area && r.slug !== a.slug && r.slug !== b.slug && r.from && a.from).sort((x, y) => Math.abs(x.from! - a.from!) - Math.abs(y.from! - a.from!)).slice(0, 4);
  return (
    <div className="n compare pt-14 min-[1140px]:pt-[70px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([{ name: 'Home', url: BASE }, { name: 'Compare condos', url: `${BASE}/compare` }, { name: `${a.name} vs ${b.name}`, url: `${BASE}/compare/${pair}` }])) }} />
      {faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(faqs)) }} />}
      <section className="vhead"><nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/compare">Compare condos</Link></nav>
        <h1>{a.name} <span>vs</span> {b.name}</h1>
        <p className="lead">{where}{mi !== null && mi >= 0.1 ? `, ${mi.toFixed(1)} miles apart` : ''}. Here are the published facts for each, and what separates them.</p></section>
      <section className="vbody"><CompareTable rows={[a, b]} />
        <p className="fine">Prices are published starting prices, checked {CHECKED}. They change as homes sell. Towers are our own 3D illustrations, drawn to one scale; they are not accurate and should not be relied on.</p>
        <div className="row"><Link className="btn" href="/contact-us">Ask for current prices</Link><Link className="btn soft" href={`/compare?p=${a.slug},${b.slug}`}>Add a third condo</Link></div></section>
      <section className="vbody"><h2>What separates them</h2>
        <div className="vdiff">{diff.map((x) => <div key={x.title}><h3>{x.title}</h3><p>{x.text}</p></div>)}</div></section>
      <section className="vbody vlist"><h2>Keep comparing</h2><div>
        <div><h3>These two in full</h3><ul>{[a, b].map((r) => <li key={r.slug}><Link href={`/properties/${r.slug}`}>{r.name}</Link></li>)}{a.at && <li><Link href={`/miami-3d?project=${a.slug}`}>{a.name} on the 3D map</Link></li>}{b.at && <li><Link href={`/miami-3d?project=${b.slug}`}>{b.name} on the 3D map</Link></li>}</ul></div>
        {more.length > 0 && <div><h3>Other comparisons</h3><ul>{more.map((p) => <li key={pairSlug(p)}><Link href={`/compare/${pairSlug(p)}`}>{by.get(p[0])!.name} vs {by.get(p[1])!.name}</Link></li>)}</ul></div>}
        {near.length > 0 && <div><h3>Closest in price in {a.area}</h3><ul>{near.map((r) => <li key={r.slug}><Link href={`/properties/${r.slug}`}>{r.name}</Link>, {low(r.price!)}</li>)}</ul></div>}
      </div></section>
    </div>
  );
}
