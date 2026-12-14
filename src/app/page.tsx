// Rebuilt at most every 5 minutes; served from the CDN in between.
export const revalidate = 21600;

import Link from 'next/link';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { CARD_COLUMNS } from '@/lib/queries';
import { formatPrice } from '@/lib/utils';
import { generateLocalBusinessSchema, generateWebSiteSchema, generateHowToSchema } from '@/lib/seo';
import ProjectCard from '@/components/projects/ProjectCard';
import DynamicMap from '@/components/map/DynamicMap';
import SkylineLineup from '@/components/skyline/SkylineLineup';
import InquiryForm from '@/components/projects/InquiryForm';

const Arrow = () => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg>;
const Out = () => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>;
import { getSkyline, fmtFt } from '@/lib/skyline';

export default async function HomePage() {
  const featuredRes = await supabase
    .from('projects')
    .select(CARD_COLUMNS)
    .eq('featured', true)
    .not('mainImageUrl', 'is', null) // home cards only show projects that have a photo
    .order('priceMin', { ascending: false })
    .limit(6);

  const neighborhoodRes = await supabase
    .from('neighborhoods')
    .select('id, name, slug, avgPriceStudio, projects(count)')
    .order('displayOrder', { ascending: true })
    .limit(12);

  const countRes = await supabase.from('projects').select('*', { count: 'exact', head: true }).neq('status', 'COMPLETED');
  const nhCountRes = await supabase.from('neighborhoods').select('*', { count: 'exact', head: true });

  // An outage must not replace the cached home page with an empty one
  throwIfOutage(featuredRes.error);
  throwIfOutage(countRes.error);
  const featured: any[] = featuredRes.data || [];
  const neighborhoods = neighborhoodRes.data || [];
  const projectCount = countRes.count || 0;
  const neighborhoodCount = nhCountRes.count || 0;

  const neighborhoodsWithCount = (neighborhoods).map((n: any) => ({
    ...n,
    _count: { projects: n.projects?.[0]?.count || 0 },
  }));

  // Sort featured: projects with images first
  const sortedFeatured = [...featured].sort((a: any, b: any) => {
    if (a.mainImageUrl && !b.mainImageUrl) return -1;
    if (!a.mainImageUrl && b.mainImageUrl) return 1;
    return 0;
  });

  const devRes = await supabase.from('developers').select('name, slug, logoUrl, projects(count)').not('logoUrl', 'is', null);
  const devLogos = ((devRes.data as any[]) || [])
    .filter((d) => d.logoUrl && !d.logoUrl.includes(','))
    .sort((a, b) => (b.projects?.[0]?.count || 0) - (a.projects?.[0]?.count || 0))
    .slice(0, 16);

  const skyline = (await getSkyline()).filter((t) => t.status !== 'COMPLETED');
  const rising = skyline.filter((t) => t.status === 'UNDER_CONSTRUCTION' || t.status === 'NEAR_COMPLETION').length;
  const tallest = skyline.find((t) => t.heightSource === 'published') || skyline[0];
  const hoodRows = neighborhoodsWithCount.filter((n: any) => n._count.projects > 0).sort((a: any, b: any) => b._count.projects - a._count.projects).slice(0, 12);

  const schema = generateLocalBusinessSchema();
  const webSiteSchema = generateWebSiteSchema();
  const howToSchema = generateHowToSchema();
  const totalProjects = projectCount;
  const totalNeighborhoods = neighborhoodCount;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

      {/* GPT redesign (page 1): its markup and classes, styles in gpt.css. The hero scene is our live night map. */}
      <div className="g page p1 pt-14 min-[1140px]:pt-[70px]">
        <section className="scene home night theme-dark" aria-label="Interactive 3D map of new towers">
          <div className="absolute inset-0 z-0"><DynamicMap /></div>
          <div className="shade" style={{ zIndex: 1 }} />
          <div className="wrap homecopy" style={{ zIndex: 2 }}>
            <div className="eyebrow"><i className="pulse" /> South Florida · 3D condo map</div>
            <h1>See Miami&apos;s<br /> <em>next skyline</em><br /> before it&apos;s built.</h1>
            <p>Explore {totalProjects} new condo towers across Miami, Fort Lauderdale and Palm Beach. {rising} are already rising.</p>
            <div className="actions">
              <Link href="/miami-3d" className="btn"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7zm0 10 9-5m-9 5v10m0-10L3 7" /></svg>Open the 3D map<Out /></Link>
              <a href="#inquire" className="btn glass">Get price lists</a>
            </div>
          </div>
          <small className="absolute bottom-2 right-4 z-[2] pointer-events-none" style={{ color: '#d0dde6', fontSize: 12 }}>3D models are illustrations</small>
        </section>

        <div className="wrap">
          <div className="values">
            {[
              ['M12 3 3 8l9 5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5', 'Every tower on one map', 'Fly around a 3D model of the city and see where each project stands and what surrounds it.'],
              ['m3 17 14-14 4 4L7 21zM14 6l4 4M10 10l2 2M7 13l2 2', 'Drawn to scale', 'Each tower is modelled from its lot, storeys and height, so you can compare them side by side.'],
              ['M5 3h14v18l-7-4-7 4z', 'Follow what you like', 'Create a free account to keep a list of towers and ask for prices when you are ready.'],
            ].map(([d, h, p]) => (
              <div key={h}><svg className="ic" viewBox="0 0 24 24" aria-hidden="true" style={{ width: 28, height: 28, color: 'var(--sea)' }}><path d={d} /></svg><div><h3>{h}</h3><p>{p}</p></div></div>
            ))}
          </div>

          <section className="gblock" id="market">
            <div className="sectitle"><div><div className="eyebrow">Featured developments</div><h2>On the market now</h2></div><Link href="/new-condos" className="textlink">Browse all {totalProjects} projects<Arrow /></Link></div>
            <div className="props">
              {sortedFeatured.map((project: any) => <ProjectCard key={project.id} project={project} />)}
            </div>
          </section>

          <section className="gblock" id="skyline">
            <div className="sectitle"><div><div className="eyebrow">Compare heights</div><h2>The tallest, drawn to one scale</h2></div><Link href="/tallest-buildings" className="textlink">See the full ranking<Arrow /></Link></div>
            {tallest && <p>The tallest with a published height is <Link href={`/properties/${tallest.slug}`}>{tallest.name}</Link>, at {fmtFt(tallest.heightM)} feet.</p>}
            <div className="mt-6 overflow-hidden rounded-[16px]"><SkylineLineup towers={skyline.slice(0, 40)} total={skyline.length} /></div>
          </section>

          <section className="gblock" id="areas">
            <div className="sectitle"><div><div className="eyebrow">South Florida</div><h2>Where it&apos;s being built</h2></div><Link href="/areas" className="textlink">All {totalNeighborhoods} neighborhoods<Arrow /></Link></div>
            <div className="areas">
              {hoodRows.map((n: any) => (
                <Link key={n.id} href={`/new-condos-${n.slug}`}><strong>{n.name}</strong><span>{n._count.projects} {n._count.projects === 1 ? 'project' : 'projects'}</span><Out /></Link>
              ))}
            </div>
          </section>

          <section className="gblock" id="buying">
            <div className="sectitle"><div><h2>How buying before completion works</h2></div></div>
            <div className="steps">
              {[
                ['Reserve', 'A deposit holds a residence while the developer prepares contracts.'],
                ['Sign the contract', 'You sign the purchase agreement and pay the first contract deposit.'],
                ['Pay as it rises', 'Further deposits fall due at construction milestones such as groundbreaking and topping off.'],
                ['Close', 'The balance is paid at closing, once the building receives its certificate of occupancy.'],
              ].map(([h, p], i) => <div key={h}><div>{i + 1}</div><h3>{h}</h3><p>{p}</p></div>)}
            </div>
            <p>This is a general outline, not legal or financial advice. Deposit amounts, refund terms and timing differ between projects; read the contract with a Florida real estate attorney.</p>
          </section>

          {devLogos.length > 0 && (
            <section className="gblock" id="makers">
              <div className="sectitle"><div><h2>The developers behind them</h2></div><Link href="/developers" className="textlink">See every developer<Arrow /></Link></div>
              <div className="logos">
                {devLogos.map((d: any) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <Link key={d.slug} href={`/developers/${d.slug}`} title={d.name}><img src={d.logoUrl} alt={d.name} width={320} height={320} loading="lazy" /></Link>
                ))}
              </div>
            </section>
          )}

          <InquiryForm gpt wide source="home" />
        </div>
      </div>
    </>
  );
}
