import RelatedGuides from '@/components/blog/RelatedGuides';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getSkyline, fmtFt, fmtM } from '@/lib/skyline';
import HeightsYard from '@/components/next/HeightsYard';
import { yardTowers } from '@/lib/yard';
import SkylineLineup from '@/components/skyline/SkylineLineup';
import { DEFAULT_OG, generateBreadcrumbSchema } from '@/lib/seo';
import { lastProjectUpdate, isoDay, longDay } from '@/lib/freshness';

export const revalidate = 21600;

const URL = 'https://preconstructionmiami.net/tallest-buildings';
const TITLE = 'Tallest Buildings Coming to Miami, Ranked by Height';
const DESC = 'Every tall tower planned or under construction in Miami and South Florida, drawn to scale and ranked by height, with storeys, units and status.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, type: 'website', images: DEFAULT_OG },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC },
};

const STATUS_LABEL: Record<string, string> = {
  PRE_LAUNCH: 'Planned',
  PRE_CONSTRUCTION: 'Planned',
  UNDER_CONSTRUCTION: 'Under construction',
  NEAR_COMPLETION: 'Near completion',
};
const STATUS_DOT: Record<string, string> = {
  PRE_LAUNCH: '#00E5B4',
  PRE_CONSTRUCTION: '#00E5B4',
  UNDER_CONSTRUCTION: '#38B6FF',
  NEAR_COMPLETION: '#FF7A3D',
};

export default async function TallestBuildingsPage() {
  const all = (await getSkyline()).filter((t) => t.status !== 'COMPLETED');
  const ranked = all.slice(0, 50);
  const lineup = all.slice(0, 40);
  // The headline names the tallest tower whose height is a filed or announced figure, not an estimate or a ceiling
  const tallest = all.find((t) => t.heightSource === 'published') || all[0];
  const over200 = all.filter((t) => t.heightM >= 200).length;
  const building = all.filter((t) => t.status === 'UNDER_CONSTRUCTION' || t.status === 'NEAR_COMPLETION').length;
  const published = all.filter((t) => t.heightSource === 'published').length;
  const changed = await lastProjectUpdate();

  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Tallest buildings planned and under construction in Miami',
    dateModified: isoDay(changed),
    itemListElement: ranked.slice(0, 25).map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      url: `https://preconstructionmiami.net/properties/${t.slug}`,
    })),
  };

  return (
    <main className="pt-14 min-[1140px]:pt-[70px] pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: 'Home', url: 'https://preconstructionmiami.net' },
              { name: 'Tallest buildings', url: URL },
            ])
          ),
        }}
      />

      {/* Biscayne redesign (page 8): markup and classes from GPT's handoff, styles in gpt.css + biscayne.css */}
      <div className="g page p8">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / Tallest buildings</nav>
          <header className="intro">
            <div>
              <h1>The tallest towers coming to Miami</h1>
              {tallest && (
                <p>
                  {over200} towers taller than 650 feet are planned or rising across South Florida, and {building} of the {all.length} towers we
                  track are already under construction. The tallest, <Link href={`/properties/${tallest.slug}`}>{tallest.name}</Link>, will reach {fmtFt(tallest.heightM)} feet.
                </p>
              )}
            </div>
            <Link href="/miami-3d" className="btn"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 20V12l9-5m-9 5L3 7" /></svg>Open Miami 3D<svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13" /></svg></Link>
          </header>
        </div>
        <div className="n"><HeightsYard id="compare" towers={yardTowers(all)} start={['waldorf-astoria-residences-miami', 'okan-tower', 'villa-miami', 'casa-cipriani-miami-beach']} /></div>
        <div className="wrap">
          <div className="mt-20 overflow-hidden rounded-[16px]"><SkylineLineup towers={lineup} total={all.length} /></div>
          <section className="gblock" id="ranking">
            <div className="sectitle"><div><h2>Ranked by height</h2></div></div>
            <p>The 50 tallest towers we list that are planned or under construction. Updated {longDay(changed)}.</p>
            <div className="overflow" tabIndex={0}>
              <table className="datatable">
                <thead>
                  <tr><th scope="col">Rank</th><th scope="col">Tower</th><th scope="col">Area</th><th scope="col">Height</th><th scope="col">Storeys</th><th scope="col">Residences</th><th scope="col">Stage</th><th scope="col">Due</th></tr>
                </thead>
                <tbody>
                  {ranked.map((t, i) => (
                    <tr key={t.id}>
                      <td>{i + 1}</td>
                      <td><Link href={`/properties/${t.slug}`}>{t.name}</Link></td>
                      <td>{t.neighborhoodSlug ? <Link href={`/new-condos-${t.neighborhoodSlug}`}>{t.neighborhood}</Link> : '—'}</td>
                      <td>{t.heightSource !== 'published' && <span>about </span>}{fmtFt(t.heightM)} ft <span>({fmtM(t.heightM)} m)</span></td>
                      <td>{t.floors ?? '—'}</td>
                      <td>{t.units ? t.units.toLocaleString('en-US') : '—'}</td>
                      <td><span className="mr-2 h-2 w-2 rounded-full align-middle" style={{ display: 'inline-block', background: STATUS_DOT[t.status] || '#8A9098' }} aria-hidden />{STATUS_LABEL[t.status] || t.status}</td>
                      <td>{t.estCompletion && /^\d{4}$/.test(t.estCompletion) ? t.estCompletion : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="gblock" id="method">
            <div className="sectitle"><div><h2>How we measure</h2></div></div>
            <p>
              {published} of these heights come from a filed or announced figure, such as a Federal Aviation Administration filing or the
              developer&apos;s own plans. The rest are marked &ldquo;about&rdquo;: they are either worked out from the storey count or are the
              maximum height the aviation authority has cleared, which the finished design may not reach.
            </p>
            <p>
              The silhouettes are the same models you can fly around on the <Link href="/miami-3d">3D map of Miami</Link> or the <Link href="/preconstruction-3d">map of new towers only</Link>, flattened to a side
              view. They show each tower&apos;s overall shape and proportions, not its architectural detail.
            </p>
            <p>A supertall is a building of 300 metres (984 feet) or more. Florida does not have one yet.</p>
          </section>
          <RelatedGuides title="Further reading" slugs={['tallest-new-towers-miami-2027', 'branded-residences-miami-2027', 'most-expensive-new-condos-miami']} />
        </div>
      </div>
    </main>
  );
}
