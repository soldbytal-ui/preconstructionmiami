import Link from 'next/link';
import SHARE_CARDS from '@/lib/share-cards.json';
import type { Metadata } from 'next';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { CARD_COLUMNS } from '@/lib/queries';
import { formatPrice, thumbUrl } from '@/lib/utils';
import { DEFAULT_OG, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo';

export const revalidate = 21600;

const BASE = 'https://preconstructionmiami.net', URL = `${BASE}/new-condos/boutique`;
/** The most residences a building on this page may have. */
const MAX = 50;
const yearOf = (s: string | null | undefined) => Number(String(s || '').match(/\b(20\d\d)\b/)?.[1] || 0);
const GROUPS = [{ from: 1, to: 20 }, { from: 21, to: 35 }, { from: 36, to: MAX }];

async function load() {
  const { data, error } = await supabase.from('projects').select(CARD_COLUMNS);
  throwIfOutage(error);
  return ((data as any[]) || []).filter((p) => p.status !== 'COMPLETED' && p.totalUnits > 0 && p.totalUnits <= MAX)
    .sort((a, b) => a.totalUnits - b.totalUnits || a.name.localeCompare(b.name));
}

export async function generateMetadata(): Promise<Metadata> {
  const rows = await load();
  const title = `Boutique New Condos in Miami: ${rows.length} Small Buildings`;
  const description = `${rows.length} new condo buildings in Miami and South Florida with ${MAX} residences or fewer: number of homes, area, storeys, completion and published starting price.`;
  return { title: { absolute: title }, description, alternates: { canonical: URL }, openGraph: { title, description, url: URL, images: DEFAULT_OG, type: 'website' }, twitter: { card: 'summary_large_image', title, description } };
}

export default async function BoutiqueCondosPage() {
  const rows = await load();
  const areas = new Map<string, { name: string; slug: string; n: number }>();
  for (const p of rows) if (p.neighborhood?.slug) { const a = areas.get(p.neighborhood.slug) || { name: p.neighborhood.name, slug: p.neighborhood.slug, n: 0 }; a.n++; areas.set(a.slug, a); }
  const topAreas = [...areas.values()].sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));
  const priced = rows.filter((p) => p.priceMin && !p.soldOut).sort((a, b) => a.priceMin - b.priceMin), smallest = rows.filter((p) => p.totalUnits === rows[0]?.totalUnits), beach = rows.filter((p) => p.floors && p.floors <= 8);
  const list = (ps: any[]) => ps.map((p) => p.name).join(', ').replace(/, ([^,]*)$/, ' and $1');
  if (!rows.length) return null;
  const faqs = [
    { question: 'What is a boutique condo building?', answer: `There is no official definition. On this page it means a building planned with ${MAX} residences or fewer. For comparison, many new towers in Downtown Miami and Brickell have several hundred.` },
    { question: 'Which new condo building in Miami has the fewest residences?', answer: `Of the unfinished projects we track, ${list(smallest)} ${smallest.length > 1 ? 'have' : 'has'} the fewest, with ${rows[0].totalUnits} residences.` },
    ...(priced.length ? [{ question: 'Which small new building has the lowest starting price?', answer: `The lowest starting price published for a building on this list is ${formatPrice(priced[0].priceMin)}, at ${list(priced.filter((p) => p.priceMin === priced[0].priceMin))}. Published starting prices can change, and the homes at that price may already be sold.` }] : []),
    { question: 'Are monthly fees higher in a small building?', answer: 'They can be. Staff, insurance, pools and lifts are paid for by fewer owners, so each share is larger, while a building with fewer amenities has less to pay for. Ask the developer for the estimated budget, which comes with the condominium documents, and compare the fee per square foot.' },
  ];
  const itemList = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Boutique new condos in Miami and South Florida', numberOfItems: rows.length, itemListElement: rows.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${BASE}/properties/${p.slug}` })) };

  return (
    <>
      {[generateBreadcrumbSchema([{ name: 'Home', url: BASE }, { name: 'New condos', url: `${BASE}/new-condos` }, { name: 'Boutique buildings', url: URL }]), itemList, generateFAQSchema(faqs)].map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <div className="g page pt-14 min-[1140px]:pt-[70px]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / <Link href="/new-condos">New condos</Link> / Boutique buildings</nav>
          <header className="intro">
            <div>
              <h1>Boutique new condos in Miami</h1>
              <p>These {rows.length} new condo buildings in Miami and South Florida are planned with {MAX} residences or fewer. {beach.length} of them are eight storeys or lower.{topAreas[0] ? ` ${topAreas[0].name} has the most, with ${topAreas[0].n}.` : ''}</p>
              <p>With so few homes, a layout can sell out long before the building is finished. Ask us what is left in one before you plan around it. Small pictures of a tower on a plain background are our own illustrations.</p>
            </div>
          </header>

          <dl className="stats">
            <div><dt>Buildings of {MAX} homes or fewer</dt><dd>{rows.length}</dd></div>
            <div><dt>Fewest homes</dt><dd>{rows[0].totalUnits}</dd></div>
            {priced[0] ? <div><dt>Lowest published starting price</dt><dd>{formatPrice(priced[0].priceMin)}</dd></div> : null}
            <div><dt>Areas</dt><dd>{topAreas.length}</dd></div>
          </dl>

          {GROUPS.map((g) => {
            const ps = rows.filter((p) => p.totalUnits >= g.from && p.totalUnits <= g.to), y = g.from === 1 ? `${g.to} residences or fewer` : `${g.from} to ${g.to} residences`;
            if (!ps.length) return null;
            return (
              <section className="gblock" id={`up-to-${g.to}`} key={g.to}>
                <div className="sectitle"><div><h2>{y}</h2></div></div>
                <div className="overflow" tabIndex={0} role="region" aria-label={`Buildings with ${y}`}>
                  <table className="datatable">
                    <thead><tr><th scope="col">Building</th><th scope="col">Residences</th><th scope="col">Area</th><th scope="col">Developer</th><th scope="col">Storeys</th><th scope="col">Completion</th><th scope="col">Developer price from</th></tr></thead>
                    <tbody>
                      {ps.map((p) => {
                        const photo = thumbUrl(p.mainImageUrl), model = !photo && (SHARE_CARDS as string[]).includes(p.slug);
                        return (
                          <tr key={p.id}>
                            <th scope="row"><Link href={`/properties/${p.slug}`} className="flex items-center gap-3">{photo ? <img src={photo} alt="" width={64} height={48} loading="lazy" className="hidden h-12 w-16 shrink-0 rounded-md object-cover sm:block" /> : model ? <img src={`/skyline/${p.slug}.webp`} alt="" title="Our illustration" width={64} height={48} loading="lazy" className="hidden h-12 w-16 shrink-0 rounded-md bg-surface2 object-contain sm:block" /> : <span aria-hidden="true" className="!hidden h-12 w-16 shrink-0 rounded-md bg-surface2 sm:!block" />}{p.name}</Link></th>
                            <td>{p.totalUnits}</td>
                            <td>{p.neighborhood ? <Link href={`/new-condos-${p.neighborhood.slug}`}>{p.neighborhood.name}</Link> : ''}</td>
                            <td>{p.developer ? <Link href={`/developers/${p.developer.slug}`}>{p.developer.name}</Link> : ''}</td>
                            <td>{p.floors || ''}</td>
                            <td>{!yearOf(p.estCompletion) ? 'Not announced' : yearOf(p.estCompletion) < new Date().getFullYear() ? `Was due ${yearOf(p.estCompletion)}` : p.estCompletion}</td>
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
            <div className="sectitle"><div><h2>Buying in a small building</h2></div></div>
            <div className="max-w-[760px] space-y-6">{faqs.map((f) => <div key={f.question}><h3>{f.question}</h3><div>{f.answer}</div></div>)}</div>
          </section>

          <section className="gblock" id="more">
            <div className="sectitle"><div><h2>Other ways to choose</h2></div></div>
            <div className="chips">
              <Link href="/new-condos/move-in-ready">Move-in ready</Link>
              <Link href="/new-condos/completing/2027">Completing in 2027</Link>
              <Link href="/tallest-buildings">Tallest buildings</Link>
              <Link href="/new-condos">All new condos</Link>
              <Link href="/florida-condo-buyer-rights">Your rights as a buyer</Link>
              <Link href="/contact-us">Ask what is left</Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
