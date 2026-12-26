import type { Metadata } from 'next';
import Link from 'next/link';
import { DEFAULT_OG, generateFAQSchema } from '@/lib/seo';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { CARD_COLUMNS } from '@/lib/queries';
import { STAGE_OF } from '@/lib/pipeline';
import ReactDOM from 'react-dom';
import PreconMaps from '@/components/world/PreconMaps';

export const revalidate = 21600;

const URL = 'https://preconstructionmiami.net/preconstruction-3d';
const TITLE = 'Pre-Construction 3D Map of Miami\'s New Towers';
const DESC = 'Only the new towers: every pre-construction and under-construction condo in Miami, Fort Lauderdale and Palm Beach on a 3D map, coloured by stage.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, type: 'website', images: DEFAULT_OG },
};

type Row = { slug: string; name: string; n: number; building: number; near: number; planned: number; top: any };

export default async function Preconstruction3DPage() {
  (ReactDOM as any).preconnect?.('https://tile.googleapis.com', { crossOrigin: 'anonymous' });
  const { data, error } = await supabase.from('projects').select(CARD_COLUMNS);
  throwIfOutage(error);
  const live = ((data as any[]) || []).filter((p) => p.status !== 'COMPLETED'), count = (s: string, ps = live) => ps.filter((p) => STAGE_OF[p.status] === s).length;
  const byArea = new Map<string, any[]>();
  for (const p of live) if (p.neighborhood?.slug) byArea.set(p.neighborhood.slug, [...(byArea.get(p.neighborhood.slug) || []), p]);
  const rows: Row[] = [...byArea.entries()].map(([slug, ps]) => ({ slug, name: ps[0].neighborhood.name, n: ps.length, building: count('Under construction', ps), near: count('Nearly finished', ps), planned: count('Planned', ps), top: [...ps].sort((a, b) => (b.floors || 0) - (a.floors || 0))[0] })).sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));
  const tallest = [...live].sort((a, b) => (b.floors || 0) - (a.floors || 0)).slice(0, 3), building = count('Under construction'), near = count('Nearly finished'), planned = count('Planned');
  const faqs = [
    { question: 'How many new condo towers are on the map?', answer: `${live.length} unfinished condo projects in Miami-Dade, Broward and Palm Beach: ${planned} planned, ${building} under construction and ${near} nearly finished. Completed projects are on the Miami 3D map instead.` },
    ...(rows[0] ? [{ question: 'Which area has the most new towers?', answer: `${rows[0].name}, with ${rows[0].n} unfinished projects${rows[1] ? `, followed by ${rows[1].name} with ${rows[1].n}` : ''}.` }] : []),
    ...(tallest[2]?.floors ? [{ question: 'Which new condo tower has the most storeys?', answer: `${tallest[0].name}, at ${tallest[0].floors} storeys. ${tallest[1].name} (${tallest[1].floors}) and ${tallest[2].name} (${tallest[2].floors}) come next.` }] : []),
    { question: 'Are the towers drawn exactly?', answer: 'No. They are illustrations. Heights and storeys come from published figures where they exist, and footprints from filed drawings or county parcel records where we have them; the rest is our reading of the published designs. Check anything you rely on with the developer.' },
    { question: 'What is the difference between this map and Miami 3D?', answer: 'This one opens with the new towers only: the photographed city turns pale, finished buildings are not named, and each tower shows the colour of its stage. There is also a dark night version. Miami 3D shows the city in full colour with finished condo buildings named. You can switch between the two views with one button.' },
  ];

  return (
    <div className="pt-14 min-[1140px]:pt-[70px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Pre-construction 3D map of Miami', url: URL, description: DESC, applicationCategory: 'MapApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://preconstructionmiami.net' }, { '@type': 'ListItem', position: 2, name: 'Precon 3D', item: 'https://preconstructionmiami.net/preconstruction-3d' }] }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(faqs)) }} />
      <h1 className="sr-only">Pre-construction 3D map of Miami</h1>
      <div className="relative h-[calc(100dvh-56px)] min-[1140px]:h-[calc(100dvh-70px)] min-h-[520px] w-full">
        <PreconMaps />
      </div>
      <div className="g">
        <div className="wrap py-14">
          <section className="block !mt-0">
            <div className="sectitle"><div><h2>Only what is coming</h2></div></div>
            <div className="story max-w-[72ch]">
              <p>
                This map makes Miami&apos;s new condo towers stand out from the city around them. The light on each one shows its stage: planned, under
                construction or nearly finished. Select a tower for its price, storeys and completion date. For finished buildings and the full-colour city, open{' '}
                <Link href="/miami-3d">Miami 3D</Link>.
              </p>
            </div>
          </section>
          <dl className="stats">
            <div><dt>Unfinished projects</dt><dd>{live.length}</dd></div>
            <div><dt>Planned</dt><dd>{planned}</dd></div>
            <div><dt>Under construction</dt><dd>{building}</dd></div>
            <div><dt>Nearly finished</dt><dd>{near}</dd></div>
          </dl>
          <section className="gblock" id="areas">
            <div className="sectitle"><div><h2>What is on the map, by area</h2></div></div>
            <div className="overflow" tabIndex={0} role="region" aria-label="New condo projects by area">
              <table className="datatable">
                <thead><tr><th scope="col">Area</th><th scope="col">Projects</th><th scope="col">Planned</th><th scope="col">Under construction</th><th scope="col">Nearly finished</th><th scope="col">Most storeys</th></tr></thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.slug}>
                      <th scope="row"><Link href={`/new-condos-${r.slug}`}>{r.name}</Link></th>
                      <td>{r.n}</td><td>{r.planned}</td><td>{r.building}</td><td>{r.near}</td>
                      <td className="whitespace-nowrap">{r.top?.floors ? <><Link href={`/properties/${r.top.slug}`}>{r.top.name}</Link> ({r.top.floors})</> : ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="gblock" id="faq">
            <div className="sectitle"><div><h2>Questions about the map</h2></div></div>
            <div className="max-w-[760px] space-y-6">{faqs.map((f) => <div key={f.question}><h3>{f.question}</h3><div>{f.answer}</div></div>)}</div>
          </section>
          <div className="chips mt-10">
            <Link href="/miami-3d">Miami 3D</Link>
            <Link href="/tallest-buildings">Tallest towers</Link>
            <Link href="/new-condos">Every new condo project</Link>
            <Link href="/miami-condo-pipeline">The condo pipeline</Link>
            <Link href="/new-condos/completing/2027">Completing in 2027</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
