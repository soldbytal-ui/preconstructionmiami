export const revalidate = 21600;
export async function generateStaticParams() { return []; }

import PlaceStage from '@/components/place/PlaceStage';
import { paint } from '@/lib/place-colors';
import BuildingPhotos from '@/components/world/BuildingPhotos';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { CARD_COLUMNS } from '@/lib/queries';
import { DEFAULT_OG, generateBreadcrumbSchema, generateFAQSchema, fitDesc, pickTitle } from '@/lib/seo';
import { rentalForPath } from '@/lib/rentalPolicies';
import RentalRuleCard from '@/components/rentals/RentalRuleCard';
import { sirsFiled, SIRS_CHECKED, SIRS_URL } from '@/lib/sirs';
import { withYear } from '@/lib/building-years';
import { BUILDING_COLUMNS, feet, cityOf, isRegisterOnly, type Building } from '@/lib/buildings';
import InquiryForm from '@/components/projects/InquiryForm';
import ProjectCard from '@/components/projects/ProjectCard';
import BuildingListings from '@/components/buildings/BuildingListings';
import { listingsForBuilding, summarize } from '@/lib/idx/store';

const summarizeCount = (l: Awaited<ReturnType<typeof listingsForBuilding>>) => { const n = summarize(l.byBucket); return n.forSale + n.forLease + n.sold + n.leased; };
import { IDX_DISCLAIMER } from '@/lib/idx/compliance';

type Props = { params: Promise<{ slug: string }> };

async function load(slug: string) {
  const { data, error } = await supabase.from('buildings').select(BUILDING_COLUMNS).eq('slug', slug).maybeSingle();
  return { b: data as unknown as Building | null, error };
}

// Miami-Dade ZIP ranges (Broward's 33009, 33019-33029 and 33060-33099 are excluded)
const isMiamiDadeZip = (z?: string | null) => {
  const n = Number(z);
  return (n >= 33010 && n <= 33018) || (n >= 33030 && n <= 33039) || (n >= 33054 && n <= 33056) || (n >= 33101 && n <= 33199);
};
const areaOf = (b: Building) => b.neighborhood?.name || cityOf(b.address) || 'South Florida';
const isTower = (b: Building) => (b.floors || 0) >= 8 || (b.heightM || 0) >= 27;

function sentences(b: Building) {
  const area = areaOf(b);
  const kind = b.tenure === 'rental' ? (isTower(b) ? 'rental tower' : 'rental building') : (isTower(b) ? 'condo tower' : 'condominium');
  const out = [
    `${b.name} is a ${b.floors ? `${b.floors}-storey ` : ''}${kind}${b.address ? ` at ${b.address.split(',')[0]}` : ''} in ${area}${b.yearBuilt ? `, ${b.countyYear ? 'built' : 'completed'} in ${b.yearBuilt}` : ''}.`,
  ];
  if (b.heightM) out.push(`It stands about ${feet(b.heightM)?.toLocaleString()} feet tall.`);
  if (b.developer || b.architect) out.push(`${b.developer ? `It was developed by ${b.developer.name}` : 'It was'}${b.architect ? `${b.developer ? ' and' : ''} designed by ${b.architect}` : ''}.`);
  if (b.totalUnits) out.push(`The building has ${b.totalUnits.toLocaleString()} residences.`);
  if (b.note) out.push(b.note);
  return out;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { b } = await load(slug);
  if (!b) return { title: 'Building Not Found' };
  const area = areaOf(b);
  const noun = isTower(b) ? 'Condo Tower' : 'Condos';
  // "Resales" only once the building has live listings, so the title never promises what the page lacks
  const listed = summarizeCount(await listingsForBuilding(b.id)) > 0;
  const title = pickTitle([`${b.name}: ${area} ${noun} ${listed ? 'Facts and Resales' : 'Facts'}`, `${b.name}: ${area} ${noun}`, b.name]);
  const description = fitDesc(sentences(b).join(' '), 160);
  const url = `https://preconstructionmiami.net/buildings/${b.slug}`;
  // Register-only profiles stay out of search results until they carry live listings or a confirmed fact
  const thin = isRegisterOnly(b as any) && !listed;
  return { title: { absolute: title }, description, alternates: { canonical: url }, ...(thin && { robots: { index: false, follow: true } }), openGraph: { title, description, url, type: 'website', images: b.mainImageUrl ? [{ url: b.mainImageUrl }] : DEFAULT_OG } };
}

export default async function BuildingPage({ params }: Props) {
  const { slug } = await params;
  const { b: stored, error } = await load(slug);
  throwIfOutage(error);
  if (!stored) notFound();
  // Shown with the county's year; what Google reads (title, description, structured data) keeps to the stored profile
  const b = withYear(stored);
  const listings = await listingsForBuilding(b.id);
  const idx = summarize(listings.byBucket);
  const area = areaOf(b);
  const url = `https://preconstructionmiami.net/buildings/${b.slug}`;
  const text = sentences(b);
  const rental = rentalForPath(`/buildings/${b.slug}`);
  const near = b.latitude && b.longitude ? { dLat: 900 / 110540, dLng: 900 / (111320 * Math.cos((b.latitude * Math.PI) / 180)) } : null;

  const [{ data: sameDev }, { data: nearbyNew }, { data: others }] = await Promise.all([
    b.developer ? supabase.from('buildings').select(BUILDING_COLUMNS).eq('developerId', (b as any).developerId).neq('id', b.id).limit(8) : Promise.resolve({ data: [] as any[] }),
    (b as any).neighborhoodId ? supabase.from('projects').select(`${CARD_COLUMNS}, latitude, longitude`).eq('neighborhoodId', (b as any).neighborhoodId).neq('status', 'COMPLETED') : Promise.resolve({ data: [] as any[] }),
    near ? supabase.from('buildings').select('name, slug, latitude, longitude, floors').neq('id', b.id)
      .gte('latitude', b.latitude! - near.dLat).lte('latitude', b.latitude! + near.dLat).gte('longitude', b.longitude! - near.dLng).lte('longitude', b.longitude! + near.dLng).limit(60)
      : Promise.resolve({ data: [] as any[] }),
  ]);
  const dist = (p: any) => (b.latitude && b.longitude && p.latitude && p.longitude ? Math.hypot((p.latitude - b.latitude) * 110540, (p.longitude - b.longitude) * 111320 * Math.cos((b.latitude * Math.PI) / 180)) : 1e9);
  const newNear = [...((nearbyNew || []) as any[])].sort((x, y) => dist(x) - dist(y)).slice(0, 3);
  const neighbours = [...((others || []) as any[])].sort((x, y) => dist(x) - dist(y)).slice(0, 5);

  const facts: [string, string][] = [
    ['Built', b.yearBuilt ? String(b.yearBuilt) : ''],
    ['Storeys', b.floors ? String(b.floors) : ''],
    ['Height', b.heightM ? `${feet(b.heightM)?.toLocaleString()} ft` : ''],
    ['Residences', b.totalUnits ? b.totalUnits.toLocaleString() : ''],
    ['Type', b.tenure === 'rental' ? 'Rental' : 'Condo'],
  ].filter(([, v]) => v) as [string, string][];

  const faqs = [
    b.yearBuilt && { question: `When was ${b.name} built?`, answer: b.countyYear ? `County property records give ${b.yearBuilt} as the year ${b.name} was built.` : `${b.name} was completed in ${b.yearBuilt}.` },
    b.floors && { question: `How tall is ${b.name}?`, answer: `${b.name} has ${b.floors} storeys${b.heightM ? ` and stands about ${feet(b.heightM)?.toLocaleString()} feet tall` : ''}.` },
    (b.developer || b.architect) && { question: `Who built ${b.name}?`, answer: `${b.developer ? `${b.name} was developed by ${b.developer.name}.` : ''}${b.architect ? ` The architect was ${b.architect}.` : ''}`.trim() },
    { question: `Can I buy a unit in ${b.name}?`, answer: b.tenure === 'rental' ? `${b.name} is a rental building, so its apartments are leased rather than sold.` : `Yes. ${b.name} is a finished condo building, so units are sold by their owners on the resale market. Use the form on this page and a licensed local agent will send you what is currently available.` },
  ].filter(Boolean) as { question: string; answer: string }[];

  const schema = {
    // ApartmentComplex (a Residence subtype) carries the unit count; floors, height and year built go in additionalProperty, since yearBuilt is not a Residence property
    '@context': 'https://schema.org', '@type': 'ApartmentComplex', name: b.name, url, description: sentences(stored).join(' '),
    ...(b.address && { address: { '@type': 'PostalAddress', streetAddress: b.address.split(',')[0], addressLocality: cityOf(b.address) || 'Miami', addressRegion: 'FL', ...((b as any).zip && { postalCode: (b as any).zip }), addressCountry: 'US' } }),
    ...(b.latitude && b.longitude && { geo: { '@type': 'GeoCoordinates', latitude: b.latitude, longitude: b.longitude } }),
    ...(b.totalUnits && { numberOfAccommodationUnits: { '@type': 'QuantitativeValue', value: b.totalUnits } }),
    ...(b.mainImageUrl && { image: b.mainImageUrl }),
    ...((b.floors || b.heightM || stored.yearBuilt) && { additionalProperty: [
      ...(b.floors ? [{ '@type': 'PropertyValue', name: 'Storeys', value: b.floors }] : []),
      ...(b.heightM ? [{ '@type': 'PropertyValue', name: 'Height', value: b.heightM, unitCode: 'MTR' }] : []),
      ...(stored.yearBuilt ? [{ '@type': 'PropertyValue', name: 'Year built', value: b.yearBuilt }] : []),
    ] }),
  };

  const sirs = sirsFiled(b.slug);
  const listed = idx.forSale + idx.forLease + idx.sold + idx.leased;
  const cover = (
    <header className="bp-cover">
      <nav aria-label="Breadcrumb" className="path"><Link href="/">Home</Link> / <Link href="/buildings">Existing buildings</Link> / {b.name}</nav>
      <div className="bp-id">
        <p className="bp-where">{b.tenure === 'rental' ? 'Existing rental building' : 'Existing condominium'}</p>
        <h1 className={b.name.length > 16 ? 'bp-long' : ''}>{b.name}</h1>
        <p>{[[b.address, (b as any).zip].filter(Boolean).join(' '), b.neighborhood && b.neighborhood.name !== cityOf(b.address) ? b.neighborhood.name : null].filter(Boolean).join(' \u00b7 ')}</p>
        {b.developer && <p>by <Link href={`/developers/${b.developer.slug}`}>{b.developer.name}</Link></p>}
        <a className="bp-btn" href="#inquire">Ask about this building</a>
        {b.latitude && b.longitude && <Link href={`/miami-3d?building=${b.slug}`} className="bp-btn bp-line">Open in 3D</Link>}
      </div>
      {facts.length > 0 && <dl className="bp-big">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
    </header>
  );
  // Biscayne redesign (handoff page 13): GPT's crumb / intro / stats / split / gblock / facts / nearby / props markup, styles in gpt.css + biscayne.css
  return (
    <div className="g page p13 pt-14 min-[1140px]:pt-[70px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([{ name: 'Home', url: 'https://preconstructionmiami.net' }, { name: 'Existing buildings', url: 'https://preconstructionmiami.net/buildings' }, { name: b.name, url }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(b.countyYear ? faqs.slice(1) : faqs)) }} />
      {b.latitude && b.longitude
        ? <PlaceStage label={`3D model of ${b.name} and the blocks around it`} style={paint(b.neighborhood?.slug || b.slug)} shape={{ lat: b.latitude, lon: b.longitude, n: b.address?.split(' ')[0] || '', ...(b.floors ? { floors: b.floors } : {}) }}>{cover}</PlaceStage>
        : <section className="bp-stage bp-plain" style={paint(b.neighborhood?.slug || b.slug)}>{cover}</section>}
      <div className="wrap">
        <div className="split">
          <div>
            {b.mainImageUrl && (
              <figure className="art">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.mainImageUrl} alt={`${b.name}, exterior`} loading="eager" />
                {b.images?.credit && (
                  <figcaption>Photo: {b.images.credit.author}, <a href={b.images.credit.source} target="_blank" rel="noopener noreferrer nofollow">Wikimedia Commons</a>, {b.images.credit.license}.</figcaption>
                )}
              </figure>
            )}
            {!b.mainImageUrl && b.latitude && b.longitude && <BuildingPhotos page name={b.name} address={b.address} lat={b.latitude} lng={b.longitude} floors={b.floors} />}

            <section className="gblock" id="about">
              <div className="sectitle"><div><h2>About {b.name}</h2></div></div>
              <p>{text.join(' ')}</p>
              {b.sources?.length > 0 && (
                <p>Sources: {[...b.sources, ...(b.countyYear ? [b.countyYear] : [])].map((s, i) => (<span key={s}>{i > 0 && ', '}<a href={s} target="_blank" rel="noopener noreferrer nofollow">{new globalThis.URL(s).hostname.replace('www.', '')}</a></span>))}. Tell us if something here is out of date.</p>
              )}
              <div className="chips">
                {b.latitude && b.longitude && <Link href={`/miami-3d?building=${b.slug}`}>See it on the 3D map</Link>}
                {b.neighborhood && <Link href={`/new-condos-${b.neighborhood.slug}`}>New projects in {area}</Link>}
              </div>
            </section>

            {listed > 0 && (
              <section className="gblock" id="idx"><BuildingListings name={b.name} byBucket={listings.byBucket} updatedAt={listings.updatedAt} disclaimer={IDX_DISCLAIMER} /></section>
            )}

            {b.tenure !== 'rental' && listed === 0 && (
              <section className="gblock" id="idx">
                <div className="sectitle"><div><h2>Units for sale in {b.name}</h2></div></div>
                <p>We do not show live resale listings yet. Send the form and a licensed local agent will reply with the units currently for sale or rent in this building.</p>
              </section>
            )}

            {rental && <section className="gblock" id="rental"><RentalRuleCard name={b.name} rental={rental} /></section>}

            {b.tenure !== 'rental' && !(b.floors && b.floors < 3) && (
              <section className="gblock" id="safety">
                <div className="sectitle"><div><h2>Safety inspections and reserves</h2></div></div>
                <p>Florida law requires condominium buildings of three storeys or more to pass milestone structural inspections and to keep a structural integrity reserve study (SIRS). Before you buy in {b.name}, ask the association for both, and check the public filings:</p>
                {sirs && <p><strong>Reserve study on file.</strong> The State of Florida’s database lists a reserve study for {b.name}, {sirs}. We checked on {SIRS_CHECKED}. The listing shows that a study was reported, not what it found, so ask the association for a copy. <Link href="/condo-reserve-studies">See every building we found</Link>.</p>}
                <ul>
                  <li><a href={SIRS_URL} target="_blank" rel="noopener noreferrer nofollow">Reserve studies (SIRS) filed with the State of Florida</a></li>
                  {isMiamiDadeZip((b as any).zip) && (
                    <li><a href="https://www.miamidade.gov/Apps/RER/carbr/Home/Recert" target="_blank" rel="noopener noreferrer nofollow">Miami-Dade County building recertification search</a></li>
                  )}
                </ul>
                <p>{sirs ? 'We have not checked the inspection records.' : 'We do not check these filings ourselves.'} Some cities run their own recertification records. <Link href="/florida-condo-safety-law">What the law requires, explained</Link>.</p>
              </section>
            )}

            {neighbours.length > 0 && (
              <section className="gblock" id="nearby">
                <div className="sectitle"><div><h2>Nearby condo buildings</h2></div></div>
                <div className="nearby">
                  {neighbours.map((n: any) => <Link key={n.slug} href={`/buildings/${n.slug}`}><span>{n.name}</span>{n.floors ? <span>{n.floors} storeys</span> : null}</Link>)}
                </div>
              </section>
            )}

            {(sameDev || []).length > 0 && b.developer && (
              <section className="gblock" id="developer">
                <div className="sectitle"><div><h2>More finished buildings by {b.developer.name}</h2></div></div>
                <div className="chips">{(sameDev as any[]).map((n) => <Link key={n.slug} href={`/buildings/${n.slug}`}>{n.name}</Link>)}</div>
              </section>
            )}

            <section className="gblock" id="faq">
              <div className="sectitle"><div><h2>Questions about {b.name}</h2></div></div>
              <dl>
                {faqs.map((q) => <div key={q.question}><dt>{q.question}</dt><dd>{q.answer}</dd></div>)}
              </dl>
            </section>
          </div>

          <aside id="inquire" className="scroll-mt-24">
            <div className="lg:sticky lg:top-24">
              <InquiryForm gpt projectName={b.name} neighborhoodId={(b as any).neighborhoodId || undefined} source={`resale:${b.slug}`} />
            </div>
          </aside>
        </div>

        {newNear.length > 0 && (
          <section className="gblock" id="new">
            <div className="sectitle"><div><h2>New projects near {b.name}</h2></div></div>
            <div className="props">{newNear.map((p: any) => <ProjectCard key={p.id} project={p} />)}</div>
          </section>
        )}
      </div>
    </div>
  );
}
