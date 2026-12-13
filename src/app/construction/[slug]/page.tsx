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
  const kind = ({ rental: 'Rental Tower', office: 'Office Tower', residential: 'Tower', hotel: 'Hotel', mixed: 'Mixed-Use Tower' } as Record<string, string>)[p.use] || 'Tower';
  const where = p.name.includes(p.area) ? '' : `, ${p.area}`;
  const short = p.name.split(/,| \(/)[0];
  const titleOpt = pickPageTitle([`${p.name}${where}: ${p.floors}-Storey ${kind}`, `${p.name}: ${p.floors}-Storey ${kind}`, `${p.name}${where}: ${kind}`, `${p.name}: ${kind}`,
    `${short}${where}: ${p.floors}-Storey ${kind}`, `${short}: ${p.floors}-Storey ${kind}`, `${short}${where}: ${kind}`, `${short}: ${kind}`, short]);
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
    ['Storeys', p.floorsNote ? p.floorsNote : String(p.floors)],
    ...(p.heightFt ? [['Height', `${p.heightFt.toLocaleString('en-US')} ft${p.heightNote ? ` (${p.heightNote})` : ''}`] as [string, string]] : []),
    ...(p.units ? [['Homes', `${p.units.toLocaleString('en-US')} ${p.unitsNote || ''}`.trim()] as [string, string]] : []),
    ...(p.developer ? [['Developer', p.developer] as [string, string]] : []),
    ...(p.architect ? [['Architect', p.architect] as [string, string]] : []),
    ...(p.completion ? [['Expected completion', p.completion] as [string, string]] : []),
    ['Address', p.address],
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@type': p.use === 'rental' || p.use === 'residential' ? 'ApartmentComplex' : 'Place',
    name: p.name, url, description: p.summary,
    address: { '@type': 'PostalAddress', streetAddress: p.address.split(',')[0], addressLocality: (p.address.split(',')[1] || 'Miami').trim(), addressRegion: 'FL', addressCountry: 'US' },
    geo: { '@type': 'GeoCoordinates', latitude: p.latitude, longitude: p.longitude },
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Storeys', value: p.floors },
      ...(p.heightFt ? [{ '@type': 'PropertyValue', name: 'Height', value: Math.round(p.heightFt * 0.3048), unitCode: 'MTR' }] : []),
      { '@type': 'PropertyValue', name: 'Status', value: STATUS_LABEL[p.status] },
    ],
    subjectOf: p.sources.map((s) => ({ '@type': 'CreativeWork', name: s.label, url: s.url })),
    containedInPlace: { '@type': 'Place', name: `${p.area}, ${regionOf(p)} County, Florida` },
    ...(p.units && (p.use === 'rental' || p.use === 'residential') ? { numberOfAccommodationUnits: p.units } : {}),
    ...(render ? { image: { '@type': 'ImageObject', url: `${SITE}/construction/${p.slug}.webp`, caption: `Illustrative 3D model of ${p.name} (not a photo or an official rendering)` } } : {}),
  };
  const crumbs = generateBreadcrumbSchema([
    { name: 'Home', url: SITE }, { name: 'All construction', url: `${SITE}/construction` }, { name: p.name, url },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <nav className="text-sm text-text-muted">
          <Link href="/" className="hover:underline">Home</Link> / <Link href="/construction" className="hover:underline">All construction</Link> / {p.name}
        </nav>
        <div className="mt-6 grid gap-8 md:grid-cols-[1fr_260px]">
          <div>
            <p className="text-sm font-medium text-text-muted">{USE_LABEL[p.use]} · {p.area}</p>
            <h1 className="mt-1 text-3xl font-bold leading-tight text-text-primary sm:text-4xl">{p.name}</h1>
            <p className="mt-2 text-text-muted">{sizeLine(p)}</p>
            <p className="mt-5 leading-relaxed text-text-primary">{p.summary}</p>
            {p.statusNote && <p className="mt-3 leading-relaxed text-text-muted"><span className="font-semibold text-text-primary">{STATUS_LABEL[p.status]}.</span> {p.statusNote}</p>}

            <dl className="mt-6 divide-y divide-border rounded-2xl border border-border bg-surface">
              {facts.map(([k, v]) => (
                <div key={k} className="flex gap-4 px-5 py-3 text-sm">
                  <dt className="w-40 shrink-0 text-text-muted">{k}</dt>
                  <dd className="text-text-primary">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/miami-3d?construction=${p.slug}`} className="rounded-full bg-[#1c2530] px-5 py-2.5 text-sm font-semibold text-white">See it on Miami 3D</Link>
              <Link href="/construction" className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-text-primary">All construction</Link>
            </div>

            {(() => {
              const stage: Record<string, string> = {
                proposed: 'Plans have been filed or announced, but the project still needs its city or county approvals. Heights, unit counts and designs often change at this stage, and some proposed towers are never built.',
                approved: 'The project has passed a key approval, such as a review board, site plan or zoning vote. It still needs building permits and, usually, construction financing before work starts on site.',
                construction: 'Work is under way on site. Completion dates in early reports tend to move, so check the newest source below.',
                'topped-out': 'The structure has reached its full height. The facade, building systems and interiors come next, before the building opens.',
              };
              const all = constructionProjects;
              const taller = all.filter((o) => o.floors > p.floors).length;
              const region = regionOf(p);
              const inRegion = all.filter((o) => regionOf(o) === region);
              const stations = stationsNear(p.latitude, p.longitude);
              return (
                <section className="mt-10 space-y-4">
                  <h2 className="text-xl font-semibold text-text-primary">What the stage means</h2>
                  <p className="leading-relaxed text-text-muted"><span className="font-semibold text-text-primary">{STATUS_LABEL[p.status]}:</span> {stage[p.status]}{' '}
                    <Link href="/miami-condo-pipeline" className="text-accent-green hover:underline">How the approval pipeline works</Link>.</p>
                  <h2 className="pt-2 text-xl font-semibold text-text-primary">How it compares</h2>
                  {(() => { const n = [...MIAMI_DADE, ...BROWARD_PALM].find((x) => x.name === p.area); return n ? (
                    <p className="leading-relaxed text-text-muted">Buying in {n.name}? See the <Link href={`/new-condos-${n.slug}`} className="text-accent-green hover:underline">new condos in {n.name}</Link>.</p>
                  ) : null; })()}
                  <p className="leading-relaxed text-text-muted">
                    At {p.floors} storeys, {taller === 0 ? 'it is the tallest' : `it ranks ${ordinal(taller + 1)} by storeys`} of the {all.length} towers on our South Florida construction list,
                    and one of {inRegion.length} in {region} County.{' '}
                    <Link href="/construction" className="text-accent-green hover:underline">See the full list</Link>.
                  </p>
                  {stations.length > 0 && (
                    <>
                      <h2 className="pt-2 text-xl font-semibold text-text-primary">Rail nearby</h2>
                      <ul className="leading-relaxed text-text-muted">
                        {stations.map((st) => <li key={st.system}>{st.name} station ({st.system}), {distanceText(st.miles)} away in a straight line</li>)}
                      </ul>
                      <p className="text-xs text-text-muted">Station data: Miami-Dade County. The walk is longer than the straight-line distance.</p>
                    </>
                  )}
                </section>
              );
            })()}

            {near.length > 0 && (
              <section className="mt-10">
                <h2 className="text-xl font-semibold text-text-primary">Condos for sale nearby</h2>
                <p className="mt-1 text-sm text-text-muted">New condo projects within about half a mile, which this tower will sit beside.</p>
                <ul className="mt-3 space-y-1.5">
                  {near.map((r) => (
                    <li key={r.slug} className="text-text-primary">
                      <Link href={`/properties/${r.slug}`} className="underline underline-offset-2 hover:text-accent-green">{r.name}</Link>
                      <span className="text-sm text-text-muted"> · {r.mi < 0.1 ? 'next door' : `${r.mi.toFixed(1)} mi`}{r.floors ? ` · ${r.floors} storeys` : ''}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="mt-10">
              <h2 className="text-xl font-semibold text-text-primary">Sources</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-text-muted">
                {p.sources.map((s) => (
                  <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-accent-green">{s.label}</a>{s.date ? ` (${s.date})` : ''}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-text-muted">
                Facts checked against these sources on {fmtDate(constructionChecked)}. Plans change; this tower is not for sale through us.
              </p>
            </section>

            <section className="mt-10">
              <h2 className="text-xl font-semibold text-text-primary">Other construction nearby</h2>
              <ul className="mt-2 space-y-1.5">
                {others.map((o) => (
                  <li key={o.slug}><Link href={`/construction/${o.slug}`} className="underline underline-offset-2 hover:text-accent-green">{o.name}</Link><span className="text-sm text-text-muted"> · {USE_LABEL[o.use]} · {o.mi.toFixed(1)} mi</span></li>
                ))}
              </ul>
            </section>
          </div>

          {render && (
            <figure className="self-start rounded-2xl bg-[#0e131b] p-4 md:sticky md:top-24">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/construction/${p.slug}.webp`} alt={`Illustrative 3D model of ${p.name}`} className="mx-auto max-h-[420px] w-auto" width={Math.round(render[0] * 3)} height={Math.round(render[1] * 3)} />
              <figcaption className="mt-3 text-xs leading-relaxed text-[#9aa4ae]">
                {p.modelNote ? (
                  <>Illustration from our 3D map. {p.modelNote}{p.modelSource && <> <a href={p.modelSource.url} rel="nofollow noopener" target="_blank" className="underline">Rendering source</a>.</>}</>
                ) : (
                  <>Illustration from our 3D map: a generic shape at the {p.heightFt ? 'published height' : 'height its storeys suggest'}, not the architect&rsquo;s design.</>
                )}
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </>
  );
}
