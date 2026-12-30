import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { supabase } from '@/lib/supabase';
import { DEFAULT_OG, generateBreadcrumbSchema, pickPageTitle } from '@/lib/seo';
import RENDERS from '@/lib/construction-renders.json';
import { stationsNear, distanceText } from '@/lib/transit';
import { MIAMI_DADE, BROWARD_PALM } from '@/components/layout/Footer';
import {
  constructionProjects, constructionBySlug, constructionChecked, USE_LABEL, STATUS_LABEL, sizeLine, milesBetween, regionOf,
} from '@/lib/construction';

const ordinal = (n: number) => { const v = n % 100; return n + (v >= 11 && v <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'); };

export const revalidate = 21600;
export function generateStaticParams() {
  return constructionProjects.map((p) => ({ slug: p.slug }));
}

const SITE = 'https://preconstructionmiami.net';
const fmtDate = (iso: string) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const p = constructionBySlug(params.slug);
  if (!p) return {};
  const kind = ({ rental: 'Rental Tower', office: 'Office Tower', residential: 'Tower', condo: 'Condo Tower', hotel: 'Hotel', mixed: 'Mixed-Use Tower' } as Record<string, string>)[p.use] || 'Tower';
  const tall = p.floors ? `${p.floors}-Storey ` : '';
  const where = p.name.includes(p.area) ? '' : `, ${p.area}`;
  const short = p.name.split(/,| \(/)[0];
  const titleOpt = pickPageTitle([`${p.name}${where}: ${tall}${kind}`, `${p.name}: ${tall}${kind}`, `${p.name}${where}: ${kind}`, `${p.name}: ${kind}`,
    `${short}${where}: ${tall}${kind}`, `${short}: ${tall}${kind}`, `${short}${where}: ${kind}`, `${short}: ${kind}`, short]);
  const title = titleOpt;
  const ogTitle = typeof titleOpt === 'string' ? titleOpt : titleOpt.absolute;
  // Short summaries keep their last word and gain the address; only long ones are cut
  let full = `${STATUS_LABEL[p.status]}: ${p.summary}`;
  if (full.length < 100 && p.address) full += ` ${p.address}.`;
  const description = full.length <= 158 ? full : full.slice(0, 157).replace(/\s+\S*$/, '') + '…';
  const url = `${SITE}/construction/${p.slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title: ogTitle, description, url, images: DEFAULT_OG } };
}

export default async function Page({ params }: { params: { slug: string } }) {
  const p = constructionBySlug(params.slug);
  if (!p) notFound();
  const url = `${SITE}/construction/${p.slug}`;

  // Condo projects for sale within about half a mile, closest first
  const { data: nearRows } = await supabase.from('projects').select('name, slug, status, latitude, longitude, floors')
    .gte('latitude', p.latitude - 0.009).lte('latitude', p.latitude + 0.009)
    .gte('longitude', p.longitude - 0.01).lte('longitude', p.longitude + 0.01).neq('status', 'COMPLETED');
  const near = ((nearRows as any[]) || []).map((r) => ({ ...r, mi: milesBetween(p, r) })).filter((r) => r.mi <= 0.6)
    .sort((a, b) => a.mi - b.mi).slice(0, 6);
  const others = constructionProjects.filter((o) => o.slug !== p.slug).map((o) => ({ ...o, mi: milesBetween(p, o) })).sort((a, b) => a.mi - b.mi).slice(0, 4);

  const render = (RENDERS as Record<string, number[]>)[p.slug];
  const facts: [string, string][] = [
    ['Use', USE_LABEL[p.use]],
    ['Status', STATUS_LABEL[p.status]],
    ...(p.floors ? [['Storeys', p.floorsNote ? p.floorsNote : String(p.floors)] as [string, string]] : []),
    ...(p.heightFt ? [['Height', `${p.heightFt.toLocaleString('en-US')} ft${p.heightNote ? ` (${p.heightNote})` : ''}`] as [string, string]] : []),
    ...(p.units ? [['Homes', `${p.units.toLocaleString('en-US')} ${p.unitsNote || ''}`.trim()] as [string, string]] : []),
    ...(p.developer ? [['Developer', p.developer] as [string, string]] : []),
    ...(p.architect ? [['Architect', p.architect] as [string, string]] : []),
    ...(p.priceNote ? [['Starting price', p.priceNote] as [string, string]] : []),
    ...(p.completion ? [['Expected completion', p.completion] as [string, string]] : []),
    ['Address', p.address],
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@type': ['rental', 'residential', 'condo'].includes(p.use) ? 'ApartmentComplex' : 'Place',
    name: p.name, url, description: p.summary,
    address: { '@type': 'PostalAddress', streetAddress: p.address.split(',')[0], addressLocality: (p.address.split(',')[1] || 'Miami').trim(), addressRegion: 'FL', addressCountry: 'US' },
    geo: { '@type': 'GeoCoordinates', latitude: p.latitude, longitude: p.longitude },
    additionalProperty: [
      ...(p.floors ? [{ '@type': 'PropertyValue', name: 'Storeys', value: p.floors }] : []),
      ...(p.heightFt ? [{ '@type': 'PropertyValue', name: 'Height', value: Math.round(p.heightFt * 0.3048), unitCode: 'MTR' }] : []),
      { '@type': 'PropertyValue', name: 'Status', value: STATUS_LABEL[p.status] },
    ],
    subjectOf: p.sources.map((s) => ({ '@type': 'CreativeWork', name: s.label, url: s.url })),
    containedInPlace: { '@type': 'Place', name: `${p.area}, ${regionOf(p)} County, Florida` },
    ...(p.units && ['rental', 'residential', 'condo'].includes(p.use) ? { numberOfAccommodationUnits: p.units } : {}),
    ...(render ? { image: { '@type': 'ImageObject', url: `${SITE}/construction/${p.slug}.webp`, caption: `Illustrative 3D model of ${p.name} (not a photo or an official rendering)` } } : {}),
  };
  const crumbs = generateBreadcrumbSchema([
    { name: 'Home', url: SITE }, { name: 'All construction', url: `${SITE}/construction` }, { name: p.name, url },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      {/* Biscayne redesign (page 10): markup and classes from GPT's handoff, styles in gpt.css + biscayne.css */}
      <div className="g page p10 pt-14 min-[1140px]:pt-[70px]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / <Link href="/construction">All construction</Link> / {p.name}</nav>
          <header className="intro">
            <div>
              <div className="eyebrow">{USE_LABEL[p.use]} · {p.area}</div>
              <h1>{p.name}</h1>
              <p>{sizeLine(p)}</p>
            </div>
          </header>
          <div className="split visual">
            <div>
              <p>{p.summary}</p>
              {p.statusNote && <p>{STATUS_LABEL[p.status]}. {p.statusNote}{p.sources[0] && <> <a href={p.sources[0].url} target="_blank" rel="noopener nofollow" className="src">Source ↗︎</a></>}</p>}
              <dl className="facts">
                {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <div className="chips"><Link href={p.listedAs ? `/miami-3d?project=${p.listedAs}` : `/miami-3d?construction=${p.slug}`}>See it on Miami 3D</Link>{p.listedAs && <Link href={`/properties/${p.listedAs}`}>See the listing</Link>}<Link href="/construction">All construction</Link>{p.use === 'condo' && p.status !== 'completed' && <Link href="/contact-us">Ask about this condo</Link>}</div>
            </div>
            {render && (
              <figure className="render">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/construction/${p.slug}.webp`} alt={`${p.name} · illustration`} width={Math.round(render[0] * 3)} height={Math.round(render[1] * 3)} fetchPriority="high" />
                <figcaption>
                  {p.modelNote ? (
                    <>Illustration from our 3D map. {p.modelNote}{p.modelSource && <> <a href={p.modelSource.url} rel="nofollow noopener" target="_blank">Rendering source</a>.</>}</>
                  ) : (
                    <>Illustration from our 3D map: a generic shape at the {p.heightFt ? 'published height' : 'height its storeys suggest'}, not the architect&rsquo;s design.</>
                  )}
                </figcaption>
              </figure>
            )}
          </div>
          <div className="story">
            {(() => {
              const stage: Record<string, string> = {
                proposed: 'Plans have been filed or announced, but the project still needs its city or county approvals. Heights, unit counts and designs often change at this stage, and some proposed towers are never built.',
                approved: 'The project has passed a key approval, such as a review board, site plan or zoning vote. It still needs building permits and, usually, construction financing before work starts on site.',
                construction: 'Work is under way on site. Completion dates in early reports tend to move, so check the newest source below.',
                'topped-out': 'The structure has reached its full height. The facade, building systems and interiors come next, before the building opens.',
                completed: 'The building is open. Homes in it now change hands as resales or from the developer’s last units.',
              };
              const all = constructionProjects;
              const taller = all.filter((o) => o.floors > p.floors).length;
              const region = regionOf(p);
              const inRegion = all.filter((o) => regionOf(o) === region);
              const stations = stationsNear(p.latitude, p.longitude);
              const n = [...MIAMI_DADE, ...BROWARD_PALM].find((x) => x.name === p.area);
              return (
                <section>
                  <h2>What the stage means</h2>
                  <p><span>{STATUS_LABEL[p.status]}{p.sources[0] && <> <a href={p.sources[0].url} target="_blank" rel="noopener nofollow" className="src">Source ↗︎</a></>} </span> {stage[p.status]} <Link href="/miami-condo-pipeline">How the approval pipeline works</Link>.</p>
                  <h2>How it compares</h2>
                  {n && <p>Buying in {n.name}? See the <Link href={`/new-condos-${n.slug}`}>new condos in {n.name}</Link>.</p>}
                  <p>
                    {p.floors > 0 && <>At {p.floors} storeys, {taller === 0 ? 'it is the tallest' : `it ranks ${ordinal(taller + 1)} by storeys`} of the {all.length} towers on our South Florida construction list, </>}
                    {p.floors > 0 ? 'and one' : 'It is one'} of {inRegion.length} in {region} County. <Link href="/construction">See the full list</Link>.
                  </p>
                  {stations.length > 0 && (
                    <>
                      <h2>Rail nearby</h2>
                      <ul>{stations.map((st) => <li key={st.system}>{st.name} station ({st.system}), {distanceText(st.miles)} away in a straight line</li>)}</ul>
                      <p>Station data: Miami-Dade County. The walk is longer than the straight-line distance.</p>
                    </>
                  )}
                </section>
              );
            })()}
            {near.length > 0 && (
              <section>
                <h2>Condos for sale nearby</h2>
                <p>New condo projects within about half a mile, which this tower will sit beside.</p>
                <ul>{near.map((r) => <li key={r.slug}><Link href={`/properties/${r.slug}`}>{r.name}</Link><span> · {r.mi < 0.1 ? 'next door' : `${r.mi.toFixed(1)} mi`}{r.floors ? ` · ${r.floors} storeys` : ''}</span></li>)}</ul>
              </section>
            )}
            <section>
              <h2>Sources</h2>
              <ul>{p.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer nofollow">{s.label}</a>{s.date ? ` (${s.date})` : ''}</li>)}</ul>
              <p>Facts checked against these sources on {fmtDate(constructionChecked)}. Plans change{p.use === 'condo' ? '.' : '; this tower is not for sale through us.'}</p>
            </section>
            {others.length > 0 && (
              <section>
                <h2>Other construction nearby</h2>
                <ul>{others.map((o) => <li key={o.slug}><Link href={`/construction/${o.slug}`}>{o.name}</Link><span> · {USE_LABEL[o.use]} · {o.mi.toFixed(1)} mi</span></li>)}</ul>
              </section>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
