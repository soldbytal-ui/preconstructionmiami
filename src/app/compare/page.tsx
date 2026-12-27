import Link from 'next/link';
import type { Metadata } from 'next';
import CompareTool from '@/components/next/CompareTool';
import { getCompareRows, pairs, pairSlug } from '@/lib/compare';
import { throwIfOutage } from '@/lib/supabase';
import { DEFAULT_OG, generateBreadcrumbSchema, generateItemListSchema } from '@/lib/seo';
import { CHECKED } from '@/lib/sourced';

export const revalidate = 21600;
const URL = 'https://preconstructionmiami.net/compare';
const TITLE = 'Compare Miami Pre-Construction Condos Side by Side';
const DESC = 'Put two or three new South Florida condos side by side: starting price, completion date, homes, height, deposits, developer and distance to rail.';
export const metadata: Metadata = { title: { absolute: TITLE }, description: DESC, alternates: { canonical: URL }, openGraph: { title: TITLE, description: DESC, url: URL, type: 'website', images: DEFAULT_OG }, twitter: { card: 'summary_large_image', title: TITLE, description: DESC } };

export default async function ComparePage() {
  const { rows, error } = await getCompareRows();
  throwIfOutage(error);
  const by = new Map(rows.map((r) => [r.slug, r]));
  const list = pairs.map((p) => ({ slug: pairSlug(p), a: by.get(p[0]), b: by.get(p[1]) })).filter((p) => p.a && p.b);
  const areas = [...new Set(list.map((p) => p.a!.area))].sort((x, y) => list.filter((p) => p.a!.area === y).length - list.filter((p) => p.a!.area === x).length);
  return (
    <div className="n compare pt-14 min-[1140px]:pt-[70px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([{ name: 'Home', url: 'https://preconstructionmiami.net' }, { name: 'Compare condos', url: URL }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateItemListSchema(list.map((p, i) => ({ name: `${p.a!.name} vs ${p.b!.name}`, url: `${URL}/${p.slug}`, position: i + 1 })))) }} />
      <section className="vhead"><nav aria-label="Breadcrumb"><Link href="/">Home</Link> / Compare condos</nav>
        <h1>Compare new condos side by side</h1>
        <p className="lead">Choose any two or three of the {rows.length} condo projects now planned or being built in South Florida.</p></section>
      <section className="vbody"><CompareTool rows={rows} start={['cipriani-residences-miami', 'baccarat-residences-miami']} />
        <p className="fine">Prices are published starting prices, checked {CHECKED}. They change as homes sell. “About” marks a height we worked out from the number of floors. Towers are our own 3D illustrations, drawn to one scale; they are not accurate and should not be relied on.</p>
        <div className="row"><Link className="btn" href="/contact-us">Ask for current prices</Link></div></section>
      <section className="vbody vlist"><h2>Popular comparisons</h2>
        <div>{areas.map((a) => <div key={a}><h3>{a}</h3><ul>{list.filter((p) => p.a!.area === a).map((p) => <li key={p.slug}><Link href={`/compare/${p.slug}`}>{p.a!.name} vs {p.b!.name}</Link></li>)}</ul></div>)}</div></section>
    </div>
  );
}
