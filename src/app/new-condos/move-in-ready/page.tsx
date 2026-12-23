import Link from 'next/link';
import type { Metadata } from 'next';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { CARD_COLUMNS } from '@/lib/queries';
import { formatPrice, thumbUrl } from '@/lib/utils';
import { DEFAULT_OG, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo';

export const revalidate = 21600;

const BASE = 'https://preconstructionmiami.net', URL = `${BASE}/new-condos/move-in-ready`;
/** Buildings finished in this year or later count as new. */
const SINCE = 2022;
const yearOf = (s: string | null | undefined) => Number(String(s || '').match(/\b(20\d\d)\b/)?.[1] || 0);

async function load() {
  const { data, error } = await supabase.from('projects').select(CARD_COLUMNS);
  throwIfOutage(error);
  return ((data as any[]) || []).filter((p) => p.status === 'COMPLETED' && yearOf(p.estCompletion) >= SINCE)
    .sort((a, b) => yearOf(b.estCompletion) - yearOf(a.estCompletion) || (b.floors || 0) - (a.floors || 0) || a.name.localeCompare(b.name));
}

export async function generateMetadata(): Promise<Metadata> {
  const rows = await load();
  const title = `Move-In Ready New Condos in Miami (${rows.length} Buildings)`;
  const description = `${rows.length} new condo buildings in Miami and South Florida that are already finished: year completed, area, developer, storeys and published starting price.`;
  return { title: { absolute: title }, description, alternates: { canonical: URL }, openGraph: { title, description, url: URL, images: DEFAULT_OG, type: 'website' }, twitter: { card: 'summary_large_image', title, description } };
}

export default async function MoveInReadyPage() {
  const rows = await load();
  const years = [...new Set(rows.map((p) => yearOf(p.estCompletion)))], newest = years[0], latest = rows.filter((p) => yearOf(p.estCompletion) === newest);
  const areas = new Map<string, { name: string; slug: string; n: number }>();
  for (const p of rows) if (p.neighborhood?.slug) { const a = areas.get(p.neighborhood.slug) || { name: p.neighborhood.name, slug: p.neighborhood.slug, n: 0 }; a.n++; areas.set(a.slug, a); }
  const topAreas = [...areas.values()].sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));
  const priced = rows.filter((p) => p.priceMin && !p.soldOut).sort((a, b) => a.priceMin - b.priceMin), tallest = [...rows].sort((a, b) => (b.floors || 0) - (a.floors || 0))[0];
  const list = (ps: any[]) => ps.map((p) => p.name).join(', ').replace(/, ([^,]*)$/, ' and $1');
  const faqs = [
    { question: 'Are there new condos in Miami you can move into now?', answer: `Yes. We track ${rows.length} condo buildings across Miami and South Florida that were finished in ${SINCE} or later. ${latest.length} of them were completed in ${newest}: ${list(latest)}.` },
    ...(priced.length ? [{ question: 'Which finished new condo building has the lowest starting price?', answer: `The lowest starting price published for a finished building on this list is ${formatPrice(priced[0].priceMin)}, at ${list(priced.filter((p) => p.priceMin === priced[0].priceMin))}. That was the developer's published starting price; what is for sale today may cost more or less.` }] : []),
    { question: 'Does the developer still have homes for sale in a finished building?', answer: 'Sometimes. Developers may keep selling after a building opens, and in others every home for sale now comes from an owner. Developers rarely publish what is left, so ask for the current list before you visit.' },
    { question: 'How is buying a finished condo different from buying pre-construction?', answer: 'You can walk through the actual home, see the view and the amenities, and check the association\'s documents before you sign, and there is no construction to wait for. With pre-construction you choose from plans, pay deposits while the tower is built, and close when it is finished.' },
  ];
  const itemList = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Move-in ready new condos in Miami and South Florida', numberOfItems: rows.length, itemListElement: rows.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${BASE}/properties/${p.slug}` })) };

  return (
    <>
      {[generateBreadcrumbSchema([{ name: 'Home', url: BASE }, { name: 'New condos', url: `${BASE}/new-condos` }, { name: 'Move-in ready', url: URL }]), itemList, generateFAQSchema(faqs)].map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <div className="g page pt-14 min-[1140px]:pt-[70px]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / <Link href="/new-condos">New condos</Link> / Move-in ready</nav>
          <header className="intro">
            <div>
              <h1>Move-in ready new condos in Miami</h1>
              <p>These {rows.length} new condo buildings in Miami and South Florida are already finished, so there is no construction to wait for. {latest.length} were completed in {newest}.{topAreas[0] ? ` ${topAreas[0].name} has the most, with ${topAreas[0].n}.` : ''}</p>
              <p>A finished building does not always have homes left from the developer. Ask us what is for sale in one now, from the developer or from an owner.</p>
            </div>
          </header>

          <dl className="stats">
            <div><dt>Finished since {SINCE}</dt><dd>{rows.length}</dd></div>
            <div><dt>Completed in {newest}</dt><dd>{latest.length}</dd></div>
            {priced[0] ? <div><dt>Lowest published starting price</dt><dd>{formatPrice(priced[0].priceMin)}</dd></div> : null}
            {tallest?.floors ? <div><dt>Tallest</dt><dd>{tallest.floors} storeys</dd></div> : null}
          </dl>

          {years.map((y) => {
            const ps = rows.filter((p) => yearOf(p.estCompletion) === y);
            return (
              <section className="gblock" id={`completed-${y}`} key={y}>
                <div className="sectitle"><div><h2>Completed in {y}</h2></div></div>
                <div className="overflow" tabIndex={0} role="region" aria-label={`Condos completed in ${y}`}>
                  <table className="datatable">
                    <thead><tr><th scope="col">Building</th><th scope="col">Area</th><th scope="col">Developer</th><th scope="col">Storeys</th><th scope="col">Residences</th><th scope="col">Developer price from</th></tr></thead>
                    <tbody>
                      {ps.map((p) => {
                        const photo = thumbUrl(p.mainImageUrl);
                        return (
                          <tr key={p.id}>
                            <th scope="row"><Link href={`/properties/${p.slug}`} className="flex items-center gap-3">{photo ? <img src={photo} alt="" width={64} height={48} loading="lazy" className="h-12 w-16 shrink-0 rounded-md object-cover" /> : <span aria-hidden="true" className="h-12 w-16 shrink-0 rounded-md bg-surface2" />}{p.name}</Link></th>
                            <td>{p.neighborhood ? <Link href={`/new-condos-${p.neighborhood.slug}`}>{p.neighborhood.name}</Link> : ''}</td>
                            <td>{p.developer ? <Link href={`/developers/${p.developer.slug}`}>{p.developer.name}</Link> : ''}</td>
                            <td>{p.floors || ''}</td>
                            <td>{p.totalUnits || ''}</td>
                            <td>{p.soldOut ? 'Sold out' : p.priceMin ? formatPrice(p.priceMin) : 'Not published'}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            );
          })}

          <section className="gblock" id="areas">
            <div className="sectitle"><div><h2>Where they are</h2></div></div>
            <div className="chips">{topAreas.map((a) => <Link key={a.slug} href={`/new-condos-${a.slug}`}>{a.name} ({a.n})</Link>)}</div>
          </section>

          <section className="gblock" id="faq">
            <div className="sectitle"><div><h2>Buying in a finished building</h2></div></div>
            <div className="max-w-[760px] space-y-6">{faqs.map((f) => <div key={f.question}><h3>{f.question}</h3><div>{f.answer}</div></div>)}</div>
          </section>

          <section className="gblock" id="more">
            <div className="sectitle"><div><h2>Not finished yet, or older</h2></div></div>
            <div className="chips">
              <Link href="/new-condos/completing/2027">Completing in 2027</Link>
              <Link href="/new-condos">All new condos</Link>
              <Link href="/buildings">Existing condo buildings</Link>
              <Link href="/florida-condo-safety-law">Condo inspections and reserves</Link>
              <Link href="/contact-us">Ask what is for sale now</Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
