import RelatedGuides from '@/components/blog/RelatedGuides';
// Cached and refreshed in the background every 5 minutes.
export const revalidate = 21600;
// Made at publish time from the saved copy of the data, so no visitor waits for a page's first load
export async function generateStaticParams() {
  const { data } = await supabase.from('neighborhoods').select('slug');
  return (data || []).map((r: any) => ({ neighborhood: r.slug }));
}

import { notFound } from 'next/navigation';
import Link from 'next/link';
import NewsMentions from '@/components/news/NewsMentions';
import type { Metadata } from 'next';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { CARD_COLUMNS } from '@/lib/queries';
import { formatPrice } from '@/lib/utils';
import { generateBreadcrumbSchema, generateFAQSchema, fitTitle, fitDesc, DEFAULT_OG, generateProjectListSchema } from '@/lib/seo';
import { Fragment } from 'react';
import { pairs, pairSlug } from '@/lib/compare';
import { heroPhone } from '@/lib/hero-phone';
import { placeOnly } from '@/lib/sourced';
import { getSkyline } from '@/lib/skyline';
import PlaceStage from '@/components/place/PlaceStage';
import OUTLINES from '@/lib/area-outlines.json';
import { paint } from '@/lib/place-colors';
import { AREA_PICTURE } from '@/lib/area-pictures';
import { yardTowers } from '@/lib/yard';
import TowerRow from '@/components/next/TowerRow';
import OwnCard from '@/components/next/OwnCard';
import ProjectCard from '@/components/projects/ProjectCard';
import InquiryForm from '@/components/projects/InquiryForm';
import DynamicMap from '@/components/map/DynamicMap';
import CityMap from '@/components/world/CityMap';
import ProjectFactsTable from '@/components/projects/ProjectFactsTable';
import { projectFacts, summarySentences, factFaqs } from '@/lib/facts';
import { lastProjectUpdate, isoDay, longDay } from '@/lib/freshness';
import { areaTax, yearlyTax, RATE_YEAR } from '@/lib/property-tax';
import RENDERS from '@/lib/construction-renders.json';
import { constructionProjects, milesBetween, sizeLine, STATUS_LABEL, USE_LABEL } from '@/lib/construction';

type Props = { params: Promise<{ neighborhood: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { neighborhood: slug } = await params;
  const { data: n } = await supabase
    .from('neighborhoods')
    .select('*')
    .eq('slug', slug)
    .single();
  if (!n) return { title: 'Neighborhood Not Found' };
  // Title and description come from the live listings, so the counts and prices in search results stay true
  const { data: ps } = await supabase.from('projects').select(CARD_COLUMNS).eq('neighborhoodId', n.id);
  const f = projectFacts((ps || []) as any);
  // Counts are projects still being sold or built; finished ones are not "new"
  const live = f.live.length;
  const tallestLive = f.byFloors.find((p: any) => p.status !== 'COMPLETED');
  const title = live
    ? [`New Condos in ${n.name}: ${live} Pre-Construction ${live === 1 ? 'Project' : 'Projects'}`, `New Condos in ${n.name}: ${live} New ${live === 1 ? 'Project' : 'Projects'}`].find((t) => t.length <= 60) || `New Condos in ${n.name}`
    : fitTitle(`New Pre-Construction Condos in ${n.name}`);
  const description = live
    ? fitDesc(`${live} new condo ${live === 1 ? 'project' : 'projects'} in ${n.name}${f.cheapest?.priceMin ? `, from ${formatPrice(f.cheapest.priceMin)}` : ''}. ${tallestLive?.floors ? `Tallest: ${tallestLive.name}, ${tallestLive.floors} storeys. ` : ''}Prices, developers and completion dates.`, 160)
    : `New pre-construction condos in ${n.name}: prices, developers and completion dates as projects are announced.`;
  const url = `https://preconstructionmiami.net/new-condos-${n.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    // An area with nothing listed yet stays out of search results until it has a project
    ...(f.total === 0 && { robots: { index: false, follow: true } }),
    openGraph: { images: DEFAULT_OG, title, description, url, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function NeighborhoodPage({ params }: Props) {
  const { neighborhood: slug } = await params;

  const { data: neighborhood, error: loadError } = await supabase
    .from('neighborhoods')
    .select('*')
    .eq('slug', slug)
    .single();

  throwIfOutage(loadError);
  if (!neighborhood) notFound();

  const [{ data: projects }, { data: allNeighborhoods }] = await Promise.all([
    supabase
      .from('projects')
      .select(CARD_COLUMNS)
      .eq('neighborhoodId', neighborhood.id)
      .order('priceMin', { ascending: true }),
    supabase
      .from('neighborhoods')
      .select('*, projects(count)')
      .neq('id', neighborhood.id)
      .order('displayOrder', { ascending: true })
      .limit(12),
  ]);

  // Unfinished first, the ones with a picture ahead, tallest first
  const projectList = [...(projects || [])].sort((a: any, b: any) => +(a.status === 'COMPLETED') - +(b.status === 'COMPLETED') || +!a.mainImageUrl - +!b.mainImageUrl || (b.floors || 0) - (a.floors || 0));
  const projectCount = projectList.length;

  const allWithCount = (allNeighborhoods || []).map((n: any) => ({
    ...n,
    _count: { projects: n.projects?.[0]?.count || 0 },
  }));

  // Split neighborhoods for sidebar (4) and bottom interlinking (all)
  const sidebarNeighborhoods = allWithCount.slice(0, 4);
  const bottomNeighborhoods = allWithCount;

  const liveNames = new Map(projectList.filter((p: any) => p.status !== 'COMPLETED').map((p: any) => [p.slug, p.name]));
  const versus = pairs.filter((p) => liveNames.has(p[0]) && liveNames.has(p[1])).map((p) => ({ href: `/compare/${pairSlug(p)}`, name: `${liveNames.get(p[0])} vs ${liveNames.get(p[1])}` }));

  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://preconstructionmiami.net' },
    { name: 'New Condos', url: 'https://preconstructionmiami.net/new-condos' },
    { name: neighborhood.name, url: `https://preconstructionmiami.net/new-condos-${neighborhood.slug}` },
  ]);

  // Summary, table and questions are all worked out from the listings, so they update when the data does
  const facts = projectFacts(projectList as any);
  const summary = summarySentences(`in ${neighborhood.name}`, facts);
  const faqs = projectCount > 0
    ? factFaqs(neighborhood.name, facts)
    : [{ question: `Are there new condo projects in ${neighborhood.name}?`, answer: `We are not tracking any new condo projects in ${neighborhood.name} at the moment. New launches are added as they are announced.` }];
  const changed = await lastProjectUpdate({ neighborhoodId: neighborhood.id });
  const updated = longDay(changed);
  const pageUrl = `https://preconstructionmiami.net/new-condos-${neighborhood.slug}`;
  const collectionSchema = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: `New condos in ${neighborhood.name}`, url: pageUrl,
    description: summary.join(' '), dateModified: isoDay(changed), inLanguage: 'en-US',
    about: { '@type': 'Place', name: `${neighborhood.name}, Florida`, address: { '@type': 'PostalAddress', addressLocality: neighborhood.name, addressRegion: 'FL', addressCountry: 'US' } },
    isPartOf: { '@type': 'WebSite', name: 'PreConstructionMiami', url: 'https://preconstructionmiami.net' },
  };

  const faqSchema = generateFAQSchema(faqs);

  // Neighborhood center coordinates for mini-map
  const NEIGHBORHOOD_MAP_CENTERS: Record<string, [number, number]> = {
    'brickell': [25.7635, -80.1940],
    'downtown-miami': [25.7750, -80.1900],
    'edgewater': [25.7950, -80.1870],
    'midtown-wynwood': [25.8050, -80.1990],
    'miami-beach': [25.7907, -80.1300],
    'coconut-grove': [25.7280, -80.2410],
    'sunny-isles-beach': [25.9430, -80.1240],
    'aventura': [25.9565, -80.1392],
    'surfside': [25.8785, -80.1258],
    'hollywood': [25.9870, -80.1490],
    'design-district': [25.8141, -80.1913],
    'coral-gables': [25.7210, -80.2680],
    'south-beach': [25.7826, -80.1340],
    'bal-harbour': [25.8920, -80.1270],
    'north-bay-village': [25.8460, -80.1530],
    'hallandale-beach': [25.9812, -80.1485],
    'key-biscayne': [25.6935, -80.1627],
    'fisher-island': [25.7605, -80.1425],
    'fort-lauderdale': [26.1224, -80.1373],
    'bay-harbor-islands': [25.8870, -80.1320],
    'palm-beach': [26.7056, -80.0364],
    'north-miami-beach': [25.9330, -80.1620],
    'pompano-beach': [26.2379, -80.1248],
    'boca-raton': [26.3587, -80.0831],
    'west-palm-beach': [26.7153, -80.0534],
  };
  // Open the map on the projects themselves when the area has any, so they are never off screen
  const { data: spots } = await supabase.from('projects').select('latitude, longitude').eq('neighborhoodId', neighborhood.id);
  const pts = (spots || []).filter((p: any) => p.latitude && p.longitude);
  const mid = (xs: number[]) => { const v = [...xs].sort((x, y) => x - y); return v[Math.floor(v.length / 2)]; };
  const mapCenter: [number, number] = pts.length
    ? [mid(pts.map((p: any) => p.latitude)), mid(pts.map((p: any) => p.longitude))]
    : NEIGHBORHOOD_MAP_CENTERS[slug] || [25.7750, -80.1900];
  const spread = pts.length ? Math.max(...pts.map((p: any) => Math.max(Math.abs(p.latitude - mapCenter[0]), Math.abs(p.longitude - mapCenter[1])))) : 0;
  // Approximate point for the area in the page's structured data: the same centre the map opens on
  (collectionSchema.about as Record<string, unknown>).geo = { '@type': 'GeoCoordinates', latitude: +mapCenter[0].toFixed(3), longitude: +mapCenter[1].toFixed(3) };
  const mapZoom = spread > 0.05 ? 12.6 : spread > 0.025 ? 13.4 : spread > 0.012 ? 14 : 14.6;

  const activeCount = projectList.filter((p: any) => p.status !== 'COMPLETED').length;
  const priced = projectList.filter((p: any) => p.priceMin && !p.soldOut).map((p: any) => p.priceMin as number);
  const lowest = priced.length ? Math.min(...priced) : 0;
  const tallestFloors = Math.max(0, ...projectList.map((p: any) => p.floors || 0));
  const devCounts: Record<string, { name: string; slug: string; count: number }> = {};
  for (const p of projectList) {
    const dev = (p as any).developer;
    if (dev?.name && dev?.slug) { devCounts[dev.slug] ||= { name: dev.name, slug: dev.slug, count: 0 }; devCounts[dev.slug].count++; }
  }
  const topDevs = Object.values(devCounts).sort((x, y) => y.count - x.count).slice(0, 6);
  // Other towers going up nearby (offices, rentals, hotels) from the All construction list
  const nearCon = constructionProjects
    .map((c) => ({ c, d: milesBetween({ latitude: mapCenter[0], longitude: mapCenter[1] }, c) }))
    .filter(({ c, d }) => c.area === neighborhood.name || d < 0.9)
    .sort((x, y) => x.d - y.d)
    // Every tower filed in this area stays listed (so none is left with no link in); nearby ones from other areas fill up to 8
    .filter(({ c }, i) => i < 8 || c.area === neighborhood.name);
  const live = projectList.filter((p: any) => p.status !== 'COMPLETED');
  const lead: any = projectList.find((p: any) => p.slug === AREA_PICTURE[neighborhood.slug] && p.mainImageUrl) || [...(live.length ? live : projectList)].sort((x: any, y: any) => (y.floors || 0) - (x.floors || 0)).find((p: any) => p.mainImageUrl) || null;
  const row = yardTowers((await getSkyline()).filter((t) => t.status !== 'COMPLETED' && t.neighborhoodSlug === neighborhood.slug));
  const about = placeOnly(neighborhood.description), life = placeOnly(neighborhood.lifestyleDescription);
  const tax = areaTax(neighborhood.slug), taxOn = tax ? yearlyTax(1_000_000, tax.key) : 0;
  const Out = () => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>;

  const outline = (OUTLINES as Record<string, { lat: number; lng: number; ring: number[][] }>)[neighborhood.slug];
  /** An area without a drawn outline gets a square of about a kilometre around its projects */
  const box = ([la, lo]: [number, number]) => [lo - 0.006, la - 0.005, lo + 0.006, la - 0.005, lo + 0.006, la + 0.005, lo - 0.006, la + 0.005];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      {projectList.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateProjectListSchema(`New pre-construction condos in ${neighborhood.name}`, projectList as any)) }}
        />
      )}

      <PlaceStage className="area" label={`3D model of ${neighborhood.name}, seen from the air`} style={paint(neighborhood.slug)}
        shape={{ lat: outline?.lat ?? mapCenter[0], lon: outline?.lng ?? mapCenter[1], ring: outline?.ring ?? [box(mapCenter)] }}>
        <header className="bp-cover">
          <nav aria-label="Breadcrumb" className="path"><Link href="/">Home</Link> / <Link href="/areas">Neighborhoods</Link> / {neighborhood.name}</nav>
          <div className="bp-id">
            <h1><span>New Pre-Construction Condos in </span>{neighborhood.name}</h1>
            <p>{summary[0] || 'No new condo projects listed here yet.'} Updated {updated}.</p>
            {projectCount > 0 && <a className="bp-btn" href="#projects">See the projects</a>}<a className="bp-btn bp-line" href="#city">Fly over {neighborhood.name}</a>
          </div>
          {projectCount > 0 && (
            <dl className="bp-big">
              <div><dt>Active projects</dt><dd>{activeCount}</dd></div>
              <div><dt>Completed</dt><dd>{projectCount - activeCount}</dd></div>
              <div><dt>From</dt><dd className={lowest ? '' : 'words'}>{lowest ? formatPrice(lowest) : 'Ask for current prices'}</dd></div>
              <div><dt>Tallest</dt><dd className={tallestFloors ? '' : 'words'}>{tallestFloors ? `${tallestFloors} storeys` : 'Not yet published'}</dd></div>
            </dl>
          )}
        </header>
      </PlaceStage>

      <div className="n">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {lead && <Link href={`/properties/${lead.slug}`} className="leadpic"><img src={lead.mainImageUrl} alt={`${lead.name}, developer’s rendering`} loading="lazy" /><span><b>{lead.name}</b>Developer’s rendering</span></Link>}
        {row.length > 1 && <section className="stand"><h2>The next skyline of {neighborhood.name}.</h2><TowerRow towers={row} /><p className="fine under">Our own 3D illustrations, drawn to one scale. They are not accurate and should not be relied on.</p></section>}
      </div>

      <div className="g page p4 details">
        <div className="wrap">
          <div id="city" className="sectitle scroll-mt-24"><div><h2>{neighborhood.name} on the 3D map</h2></div><Link href="/miami-3d" className="textlink">Open the full map<Out /></Link></div>
          {/* The 3D city map, opened on this neighbourhood */}
          <div className="theme-dark relative h-[56vh] min-h-[400px] overflow-hidden rounded-[16px] bg-bg">
            <CityMap embed otherLabel="Night map" focus={{ lat: mapCenter[0], lng: mapCenter[1], name: neighborhood.name }} fallback={<DynamicMap lazy focus={{ lat: mapCenter[0], lng: mapCenter[1], zoom: mapZoom, name: neighborhood.name }} />} />
          </div>

          {projectCount > 0 && (
            <section className="gblock" id="glance">
              <div className="sectitle"><div><h2>New condos in {neighborhood.name} at a glance</h2></div></div>
              <p>{summary.join(' ')}</p>
              <ProjectFactsTable gpt projects={projectList as any} caption={`New condo projects in ${neighborhood.name}: developer, storeys, residences, starting price, completion and stage`} />
              <p>Figures come from developer announcements and public filings and can change. Last checked {updated}.</p>
            </section>
          )}

          {about && (
            <section className="gblock" id="about">
              <div className="sectitle"><div><h2>About {neighborhood.name} Real Estate</h2></div></div>
              <div className="whitespace-pre-line" style={{ color: 'var(--muted)', lineHeight: 1.65, maxWidth: '78ch' }}>{about}</div>
            </section>
          )}

          <NewsMentions href={`/new-condos-${neighborhood.slug}`} title={`${neighborhood.name} development news`} />

          <section className="gblock" id="projects">
            <div className="sectitle"><div><h2>All Pre-Construction Projects in {neighborhood.name} ({projectCount})</h2></div></div>
            {projectCount > 0
              ? <div className="props">{projectList.map((project: any, i: number) => <Fragment key={project.id}>{i === 1 && <OwnCard />}<ProjectCard project={project} /></Fragment>)}</div>
              : <div className="empty"><h3>No projects listed in {neighborhood.name} yet</h3><p>New pre-construction launches are announced regularly. <Link href="/contact-us">Contact us</Link> to be notified of upcoming projects in {neighborhood.name}.</p></div>}
          </section>

          {life && (
            <section className="gblock" id="life">
              <div className="sectitle"><div><h2>What is in {neighborhood.name}</h2></div></div>
              <div className="whitespace-pre-line" style={{ color: 'var(--muted)', lineHeight: 1.65, maxWidth: '78ch' }}>{life}</div>
            </section>
          )}

          {tax && (
            <section className="gblock" id="property-tax">
              <div className="sectitle"><div><h2>Property tax in {neighborhood.name}</h2></div><Link href="/monthly-cost-calculator" className="textlink">Work out your monthly cost<Out /></Link></div>
              <div style={{ color: 'var(--muted)', lineHeight: 1.65, maxWidth: '78ch' }}>
                <p>A condo in {neighborhood.name} with a taxable value of $1 million pays about ${Math.round(taxOn).toLocaleString('en-US')} a year in property tax, or ${Math.round(taxOn / 12).toLocaleString('en-US')} a month. The {RATE_YEAR} rate {tax.name === neighborhood.name ? '' : `for ${tax.name === 'Miami' ? 'the City of Miami' : tax.name}, which covers ${neighborhood.name}, `}is {tax.mills.toFixed(4)} mills, or {(tax.mills / 10).toFixed(2)}%.{' '}
                  {tax.rank === 1 ? `That is the lowest of the ${tax.of} South Florida cities we track.` : tax.rank === tax.of ? `That is the highest of the ${tax.of} South Florida cities we track.` : `Of the ${tax.of} South Florida cities we track, ${tax.rank - 1} ${tax.rank === 2 ? 'has' : 'have'} a lower rate and ${tax.of - tax.rank} ${tax.of - tax.rank === 1 ? 'has' : 'have'} a higher one.`}</p>
                <p style={{ marginTop: 12 }}>{tax.key === 'miami' ? 'Inside the Downtown Development Authority the rate is 20.3344 mills. ' : tax.note ? `${tax.note}. ` : ''}The county sets the taxable value, which can differ from the price. This is without a homestead exemption, which lowers the bill for a permanent home. Rates are set each autumn by {tax.county} County and its cities; the calculator lists the official sources.</p>
              </div>
            </section>
          )}

          {versus.length > 0 && (
            <section className="gblock" id="versus">
              <div className="sectitle"><div><h2>Compare condos in {neighborhood.name}</h2></div><Link href="/compare" className="textlink">Compare any two<Out /></Link></div>
              <div className="nearby">{versus.map((v) => <Link key={v.href} href={v.href}><span>{v.name}</span><span>Price, dates, homes and height</span></Link>)}</div>
            </section>
          )}

          <RelatedGuides title={`Guides to ${neighborhood.name}`} match={slug} limit={4} />

          <section className="gblock" id="faq">
            <div className="sectitle"><div><h2>Questions about new condos in {neighborhood.name}</h2></div></div>
            <div className="answers">{faqs.map((f, i) => <div key={i}><h3>{f.question}</h3><div>{f.answer}</div></div>)}</div>
          </section>

          {topDevs.length > 0 && (
            <section className="gblock" id="developers">
              <div className="sectitle"><div><h2>Top Developers in {neighborhood.name}</h2></div></div>
              <div className="nearby">
                {topDevs.map((d) => <Link key={d.slug} href={`/developers/${d.slug}`}><span>{d.name}</span><span>{d.count} {d.count === 1 ? 'project' : 'projects'} in {neighborhood.name}</span></Link>)}
              </div>
            </section>
          )}

          {nearCon.length > 0 && (
            <section className="gblock" id="other">
              <div className="sectitle"><div><h2>Other towers going up in and around {neighborhood.name}</h2></div></div>
              <p>Rentals, offices, hotels and other towers that are not condos listed here, each with its stage and sources.</p>
              <div className="conrows">
                <small>3D illustrations · PreConstructionMiami.net</small>
                {nearCon.map(({ c }) => (
                  <div className="conrow" key={c.slug}>
                    <div className="thumb">{(RENDERS as Record<string, unknown>)[c.slug] ? <img src={`/construction/${c.slug}.webp`} alt={`${c.name} · illustration`} loading="lazy" /> : null}</div>
                    <div><strong><Link href={`/construction/${c.slug}`}>{c.name}</Link></strong><p>{sizeLine(c)}</p></div>
                    <div><span>{STATUS_LABEL[c.status]} · {USE_LABEL[c.use]}</span>{c.sources[0] && <> <a href={c.sources[0].url} target="_blank" rel="noopener nofollow" className="src">Source ↗︎</a></>}</div>
                    <Out />
                  </div>
                ))}
              </div>
              <div className="chips"><Link href="/construction">All construction in South Florida →</Link></div>
            </section>
          )}

          <section className="gblock" id="more">
            <div className="sectitle"><div><h2>Explore More South Florida Neighborhoods</h2></div><Link href="/areas" className="textlink">All neighborhoods<Out /></Link></div>
            <div className="areas">
              {bottomNeighborhoods.map((n: any) => (
                <Link key={n.id} href={`/new-condos-${n.slug}`} style={paint(n.slug)}><strong>{n.name}</strong><span>{n._count.projects} {n._count.projects === 1 ? 'project' : 'projects'}</span><Out /></Link>
              ))}
            </div>
          </section>

          <InquiryForm gpt wide neighborhoodId={neighborhood.id} source="neighborhood" />
        </div>
      </div>
    </>
  );
}
