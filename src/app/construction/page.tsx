import RelatedGuides from '@/components/blog/RelatedGuides';
import Link from 'next/link';
import type { Metadata } from 'next';
import { DEFAULT_OG, generateBreadcrumbSchema } from '@/lib/seo';
import RENDERS from '@/lib/construction-renders.json';
import { constructionProjects, constructionChecked, USE_LABEL, STATUS_LABEL, STATUS_ORDER, sizeLine, REGIONS, regionOf, type ConstructionProject } from '@/lib/construction';

export const revalidate = 21600;
const URL = 'https://preconstructionmiami.net/construction';

export const metadata: Metadata = {
  title: 'All Construction in South Florida',
  description: 'Towers going up or planned in Miami-Dade, Broward and Palm Beach beyond our listings: condos just announced, rentals, offices and hotels, with sources.',
  alternates: { canonical: URL },
  openGraph: { title: 'All construction in South Florida', description: 'Offices, rental towers, hotels and mixed-use towers under way or planned, with sources.', url: URL, images: DEFAULT_OG },
};

export default function Page() {
  const list = [...constructionProjects].sort((a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) || b.floors - a.floors);
  const itemList = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'South Florida towers under construction, approved or proposed',
    dateModified: constructionChecked, numberOfItems: list.length,
    itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `https://preconstructionmiami.net/construction/${p.slug}` })),
  };
  const crumbs = generateBreadcrumbSchema([{ name: 'Home', url: 'https://preconstructionmiami.net' }, { name: 'All construction', url: URL }]);
  const groups = REGIONS.map((r) => [r, list.filter((p) => regionOf(p) === r)] as const).filter(([, items]) => items.length);
  const Out = () => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13" /></svg>;
  const dims = (slug: string) => (RENDERS as Record<string, number[]>)[slug];
  const row = (p: ConstructionProject) => {
    const r = dims(p.slug);
    return (
      <div className="conrow" key={p.slug}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <div className="thumb">{r && <img src={`/construction/${p.slug}.webp`} width={r[0]} height={r[1]} alt={`${p.name} · illustration`} loading="lazy" />}</div>
        <div><strong><Link href={`/construction/${p.slug}`}>{p.name}</Link></strong><p>{p.area} · {sizeLine(p)}</p></div>
        <div><span>{STATUS_LABEL[p.status]} · {USE_LABEL[p.use]}</span>{p.sources[0] && <> <a href={p.sources[0].url} target="_blank" rel="noopener nofollow" className="src">Source ↗︎</a></>}</div>
        <Out />
      </div>
    );
  };
  const condos = list.filter((p) => p.use === 'condo' && p.status !== 'completed').sort((a, b) => Number(!!b.priceNote) - Number(!!a.priceNote) || (b.heightFt || b.floors * 11) - (a.heightFt || a.floors * 11));
  const counts = STATUS_ORDER.map((s) => [s, list.filter((p) => p.status === s).length] as const).filter(([, n]) => n);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      {/* Biscayne redesign (page 9): markup and classes from GPT's handoff, styles in gpt.css + biscayne.css */}
      <div className="g page p9 pt-14 min-[1140px]:pt-[70px]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / All construction</nav>
          <header className="intro withart">
            <div>
              <div className="eyebrow">Construction tracker</div>
              <h1>All construction in South Florida</h1>
              <p>
                The rest of the skyline from Homestead to Riviera Beach: new condos, office towers, rental apartments and hotels
                going up or planned beside the condos we list. They shape the views, the streets and the neighbourhoods around them.
                {' '}{list.length} towers: {counts.map(([s, n]) => `${n} ${STATUS_LABEL[s].toLowerCase()}`).join(', ')}.
              </p>
              <div className="chips"><Link href="/miami-3d?construction=all">Show them on Miami 3D</Link><Link href="/miami-condo-pipeline">The condo pipeline</Link></div>
            </div>
            <figure className="elevation">
              <div>
                {list.filter((p) => dims(p.slug)).slice(0, 2).map((p, i) => {
                  const r = dims(p.slug);
                  return (
                    <Link key={p.slug} href={`/construction/${p.slug}`} style={{ height: i ? '72%' : '90%' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/construction/${p.slug}.webp`} width={r[0]} height={r[1]} alt={`${p.name} · illustration`} fetchPriority="high" />
                    </Link>
                  );
                })}
              </div>
              <figcaption>3D illustrations · PreConstructionMiami.net</figcaption>
            </figure>
          </header>

          <div className="chips">
            <a href="#new-condos">New condos ({condos.length})</a>
            {groups.map(([r, items]) => <a key={r} href={`#${r.toLowerCase().replace(/\s+/g, '-')}`}>{r} ({items.length})</a>)}
          </div>
          <section className="gblock" id="new-condos">
            <div className="sectitle"><div><h2>Condos just announced or new to the market</h2></div></div>
            <p>{condos.length} condo projects that do not have a full listing here yet. Prices and dates are as last reported and can change.</p>
            <div className="overflow" tabIndex={0} role="region" aria-label="New condo projects">
              <table className="datatable">
                <caption>Condo projects announced, approved or starting sales, with last reported price and completion</caption>
                <thead><tr><th scope="col">Project</th><th scope="col">Area</th><th scope="col">Size</th><th scope="col">Starting price</th><th scope="col">Due</th></tr></thead>
                <tbody>
                  {condos.map((p) => (
                    <tr key={p.slug}>
                      <th scope="row"><Link href={`/construction/${p.slug}`}>{p.name}</Link></th>
                      <td>{p.area}</td>
                      <td>{sizeLine(p)}</td>
                      <td>{p.priceNote || 'Not published'}</td>
                      <td>{p.completion || 'Not yet known'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          {groups.map(([r, items]) => (
            <section key={r} className="gblock" id={r.toLowerCase().replace(/\s+/g, '-')}>
              <div className="sectitle"><div><h2>{r} ({items.length})</h2></div></div>
              <div className="conrows"><small>3D illustrations · PreConstructionMiami.net</small>{items.map(row)}</div>
            </section>
          ))}
          <p style={{ marginTop: 32, fontSize: 13, color: "var(--muted)" }}>
            Every fact comes from the sources named on each tower&rsquo;s page, checked {new Date(constructionChecked + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}.
            The 3D pictures are generic illustrations at the published height, or the height the storeys suggest.
          </p>
          <RelatedGuides title="Further reading" slugs={['new-miami-condos-completing-2026', 'tallest-new-towers-miami-2027']} />
        </div>
      </div>
    </>
  );
}
