// Cached and refreshed in the background every 5 minutes.
export const revalidate = 21600;

import Link from 'next/link';
import type { Metadata } from 'next';
import { generateBreadcrumbSchema, generateOrganizationSchema, DEFAULT_OG } from '@/lib/seo';
import { supabase } from '@/lib/supabase';
import { allArchitects, hasProfile } from '@/lib/architects';
import RENDERS from '@/lib/skyline-renders.json';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'How PreConstructionMiami.net is built: developer-published facts, a to-scale 3D map of every new tower, architect and developer records, and open data.',
  alternates: {
    canonical: 'https://preconstructionmiami.net/about',
  },
  openGraph: {
      images: DEFAULT_OG,
    title: 'About PreConstructionMiami.net',
    description: 'Miami\'s premier marketplace for new construction condos. We help buyers access pre-launch pricing across 150+ developments.',
    url: 'https://preconstructionmiami.net/about',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'About PreConstructionMiami.net',
    description: 'Miami\'s premier marketplace for new construction condos. Connecting buyers with 150+ developments.',
  },
};

async function siteCounts() {
  // Finished buildings are not counted as new developments, so this matches the home page and /new-condos
  const count = async (table: string) => {
    let q = supabase.from(table).select('id', { count: 'exact', head: true });
    if (table === 'projects') q = q.neq('status', 'COMPLETED');
    return (await q).count || 0;
  };
  const [projects, developers, buildings, architects] = await Promise.all([count('projects'), count('developers'), count('buildings'), allArchitects()]);
  return { projects, developers, buildings, architects: architects.length, architectProfiles: architects.filter(hasProfile).length };
}

const HOW: { title: string; body: string; link?: { href: string; label: string } }[] = [
  {
    title: 'Where the facts come from',
    body: 'Storeys, residence counts, starting prices and completion dates are taken from what each developer publishes: its website, sales materials and public filings. When a developer changes a figure, we change ours. Where a developer has not published something, the field stays empty rather than being estimated.',
  },
  {
    title: 'A 3D map built tower by tower',
    body: 'Every project is modelled at its real location and drawn to scale, from the lot outline and the published height and floor count. Towers are shaped to follow the real design where renderings allow, so a stepped or curved building looks stepped or curved. You can stand on any floor to see the view, move the sun through the day, and filter by what is planned, being built or finished.',
    link: { href: '/miami-3d', label: 'Open the 3D map' },
  },
  {
    title: 'Completed towers, for context',
    body: 'A new building only makes sense next to what is already there. We profile finished condo towers by the same developers, with the year built, height and architect, and label them on the map so you can compare a developer’s promises with what it has delivered.',
    link: { href: '/buildings', label: 'See existing buildings' },
  },
  {
    title: 'Architects and developers, connected',
    body: 'Listings name the same firm in different ways. We match those spellings to one record, so each architect and developer has a single page listing every new project and completed building on our records.',
    link: { href: '/architects', label: 'Browse architects' },
  },
  {
    title: 'Photos only from official sources',
    body: 'Renderings come from the developer’s own website or press materials and are stored on our own servers. If we cannot confirm where an image came from, we do not use it: the listing shows the 3D model instead. Our software also scans galleries for repeated images and removes them.',
  },
  {
    title: 'Open data',
    body: 'The full list of projects we track, by year, stage, area and developer, is published as a table anyone can download and cite.',
    link: { href: '/miami-condo-pipeline', label: 'Download the pipeline data' },
  },
];

// Five Brickell-area towers drawn from the same 3D models as the map (public/skyline), for the intro figure.
const LINEUP: [string, string][] = [
  ['cipriani-residences-miami', 'Cipriani Residences Miami'],
  ['ora-by-casa-tua', 'ORA by Casa Tua'],
  ['waldorf-astoria-residences-miami', 'Waldorf Astoria Residences Miami'],
  ['delano-residences-miami', 'Delano Residences Miami'],
  ['the-residences-at-1428-brickell', 'The Residences at 1428 Brickell'],
];

const TOC = [
  { id: 'what-we-do', label: 'What we do' },
  { id: 'how-we-build', label: 'How we build this site' },
  { id: 'next', label: 'What we are building next' },
  { id: 'why-pre-construction', label: 'Why pre-construction?' },
  { id: 'why-miami', label: 'Why Miami?' },
  { id: 'commitment', label: 'Our commitment' },
];

export default async function AboutPage() {
  const n = await siteCounts();
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://preconstructionmiami.net' },
    { name: 'About', url: 'https://preconstructionmiami.net/about' },
  ]);
  const orgSchema = generateOrganizationSchema();
  const R = RENDERS as Record<string, number[]>;
  const tallest = Math.max(...LINEUP.map(([s]) => R[s]?.[2] || 0));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'AboutPage', url: 'https://preconstructionmiami.net/about', name: 'About PreConstructionMiami.net', mainEntity: { ...orgSchema, '@context': undefined } }) }} />
      {/* Biscayne redesign (handoff page 23): crumb / intro with elevation figure / reading grid */}
      <div className="g page p23 pt-14 min-[1140px]:pt-[70px]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / About</nav>
          <header className="intro withart">
            <div>
              <div className="eyebrow">Our approach</div>
              <h1>About PreConstruction<wbr />Miami.net</h1>
              <div>
                <p>PreConstructionMiami.net is South Florida&apos;s most comprehensive pre-construction condo marketplace. We connect buyers and investors with 150+ new developments across Miami-Dade, Broward, and Palm Beach counties, from ultra-luxury branded residences in Brickell to emerging value plays in Edgewater and beyond.</p>
              </div>
              <Link href="/miami-3d" className="btn">Open Miami 3D</Link>
            </div>
            <figure className="elevation">
              <div>
                {LINEUP.filter(([s]) => R[s]).map(([slug, name]) => (
                  <Link key={slug} href={`/properties/${slug}`} style={{ height: `${Math.round((R[slug][2] / tallest) * 98)}%` }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/skyline/${slug}.webp`} alt={`${name} · illustration`} width={Math.round(R[slug][0])} height={Math.round(R[slug][1])} />
                  </Link>
                ))}
              </div>
              <figcaption>3D illustrations · PreConstructionMiami.net</figcaption>
            </figure>
          </header>

          <div className="readgrid">
            <aside aria-label="On this page"><b>On this page</b>{TOC.map((t) => <a key={t.id} href={`#${t.id}`}>{t.label}</a>)}</aside>
            <article className="story">
              <div>
                <div>
                  <h2 id="what-we-do">What we do</h2>
                  <p>We aggregate every active pre-construction project in South Florida into one searchable platform. Each listing gives the specifications, starting price, developer and estimated completion that the developer has published. Deposit structures and floor plans are shown where the developer has released them; where a field is empty, it is because we could not confirm it.</p>
                </div>
                <div>
                  <h2 id="how-we-build">How we build this site</h2>
                  <p>Most condo sites are a list of brochures. We built our own software to turn those brochures into data you can compare, and a map you can walk around.</p>
                  <dl>
                    {([['Projects tracked', n.projects], ['Developers', n.developers], ['Architecture firms', n.architects], ['Completed towers profiled', n.buildings]] as [string, number][]).map(([k, v]) => (
                      <div key={k}><dt>{k}</dt><dd>{v.toLocaleString('en-US')}</dd></div>
                    ))}
                  </dl>
                  <div>
                    {HOW.map((h) => (
                      <div key={h.title}>
                        <h3>{h.title}</h3>
                        <p>{h.body}</p>
                        {h.link && <Link href={h.link.href}>{h.link.label}</Link>}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h2 id="next">What we are building next</h2>
                  <ul>
                    <li><strong>An approval tracker.</strong> Where each project stands with the city, from proposed to permitted, with a link to the public record behind every stage. If we cannot find a record, the project will say so rather than guess.</li>
                    <li><strong>A &ldquo;coming soon&rdquo; layer on the map</strong> for towers that have been proposed but not yet approved.</li>
                    <li><strong>Plain-English buyer guides</strong> on deposits, cancellation rights and reservations, quoting the Florida statutes directly. The first ones are out: <Link href="/florida-condo-buyer-rights">Florida condo buyer rights</Link> and <Link href="/florida-condo-safety-law">the condo safety law</Link>.</li>
                  </ul>
                  <p>Spotted something wrong? <Link href="/contact-us">Tell us</Link> and we will check it against the source and fix it.</p>
                </div>
                <div>
                  <h2 id="why-pre-construction">Why pre-construction?</h2>
                  <p>Buying pre-construction offers unique advantages that resale properties simply cannot match:</p>
                  <div>
                    <div><h3>Below-market pricing</h3><p>Lock in today&apos;s prices and build equity as the project develops</p></div>
                    <div><h3>Customization</h3><p>Choose your preferred unit, floor, view, and finishes</p></div>
                    <div><h3>Brand new</h3><p>Latest amenities, technology, and design, never lived in</p></div>
                    <div><h3>Flexible payments</h3><p>Spread your deposit over 18-30 months during construction</p></div>
                  </div>
                </div>
                <div>
                  <h2 id="why-miami">Why Miami?</h2>
                  <p>Miami has cemented its position as a global destination for real estate investment. With no state income tax, year-round tropical weather, a booming tech and finance scene, and over 1,000 people moving to Florida daily, demand for quality housing continues to outpace supply. Pre-construction allows buyers to participate in this growth at the earliest possible stage.</p>
                </div>
                <div>
                  <h2 id="commitment">Our commitment</h2>
                  <p>We are committed to providing transparent, accurate, and up-to-date information on every project we feature. Our data is sourced directly from developers, public records, and verified market reports. We believe that informed buyers make better decisions, and that&apos;s what drives everything we do.</p>
                </div>
                <div className="callout">
                  <div>
                    <div><h3>Have questions?</h3><p>We&apos;re here to help you navigate the pre-construction process.</p></div>
                    <div><Link href="/contact-us">Get in touch</Link><Link href="/new-condos">Browse projects</Link></div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </>
  );
}
