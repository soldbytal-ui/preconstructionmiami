// Rebuilt at most every 5 minutes; served from the CDN in between.
export const revalidate = 21600;

import Link from 'next/link';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { CARD_COLUMNS } from '@/lib/queries';
import { generateLocalBusinessSchema, generateWebSiteSchema, generateHowToSchema } from '@/lib/seo';
import ProjectCard from '@/components/projects/ProjectCard';
import HomeHero from '@/components/home/HomeHero';
import { Fragment } from 'react';
import HeightsYard from '@/components/next/HeightsYard';
import YearByYear, { type YearTower } from '@/components/home/YearByYear';
import RENDERS from '@/lib/skyline-renders.json';
import BuySteps from '@/components/next/BuySteps';
import CoastSlider, { type CoastArea } from '@/components/next/CoastSlider';
import OwnCard from '@/components/next/OwnCard';
import { AREA_PICTURE } from '@/lib/area-pictures';
import { CHECKED, fromPrice } from '@/lib/sourced';
import { paint } from '@/lib/place-colors';
import { thumbUrl } from '@/lib/utils';
import { yardTowers } from '@/lib/yard';

import InquiryForm from '@/components/projects/InquiryForm';

const Arrow = () => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg>;
const Out = () => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>;
import { getSkyline } from '@/lib/skyline';

export default async function HomePage() {
  const featuredRes = await supabase
    .from('projects')
    .select(CARD_COLUMNS)
    .eq('featured', true)
    .not('mainImageUrl', 'is', null) // home cards only show projects that have a photo
    .order('priceMin', { ascending: false })
    .limit(8);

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
  const { data: areaRows } = await supabase.from('projects').select('name, slug, floors, status, latitude, mainImageUrl, estCompletion, neighborhood:neighborhoods(name, slug)').neq('status', 'COMPLETED');
  const byArea = new Map<string, any[]>();
  for (const r of (areaRows || []) as any[]) if (r.neighborhood) byArea.set(r.neighborhood.slug, [...(byArea.get(r.neighborhood.slug) || []), r]);
  // North to south, each area shown by the rendering of its tallest project that has one
  const coast: CoastArea[] = [...byArea].map(([slug, list]) => {
    const tall = [...list].sort((a, b) => (b.floors || 0) - (a.floors || 0)), pic = tall.find((x) => x.slug === AREA_PICTURE[slug] && x.mainImageUrl) || tall.find((x) => x.mainImageUrl), lats = list.map((x) => Number(x.latitude)).filter(Boolean).sort((a, b) => a - b);
    return { slug, name: list[0].neighborhood.name, n: list.length, building: list.filter((x) => x.status === 'UNDER_CONSTRUCTION' || x.status === 'NEAR_COMPLETION').length, pic: pic?.mainImageUrl || '', picName: pic?.name || '', tall: tall[0].name, floors: tall[0].floors || 0, lat: lats[Math.floor(lats.length / 2)] || 0 };
  }).filter((a) => a.pic).sort((a, b) => b.lat - a.lat);
  const hoodRows = neighborhoodsWithCount.filter((n: any) => n._count.projects > 0).sort((a: any, b: any) => b._count.projects - a._count.projects).slice(0, 12);

  const picks = sortedFeatured.slice(0, 3).map((p: any) => ({ slug: p.slug, name: p.name, area: p.neighborhood?.name || 'Miami', price: (!p.soldOut && fromPrice(p.slug)) || (p.soldOut ? 'Sold out' : 'Ask for the current price'), pic: thumbUrl(p.mainImageUrl) || p.mainImageUrl }));
  // The towers for "year by year": the tallest with a drawing and a completion year, north to south
  const lats = new Map(((areaRows || []) as any[]).map((r) => [r.slug, Number(r.latitude) || 0]));
  const dated = skyline.filter((t) => /^20\d\d$/.test(t.estCompletion || '') && (RENDERS as Record<string, number[]>)[t.slug] && lats.get(t.slug)).sort((a, b) => b.heightM - a.heightM).slice(0, 60)
    .sort((a, b) => lats.get(b.slug)! - lats.get(a.slug)!);
  const yearly: YearTower[] = dated.map((t, i) => { const r = (RENDERS as Record<string, number[]>)[t.slug]; return { slug: t.slug, name: t.name, year: Number(t.estCompletion), h: t.heightM, w: r[0], imgH: r[2], x: (i + 0.5) / dated.length }; });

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

      <div className="g page p1 pt-14 min-[1140px]:pt-[70px]">
        <HomeHero total={totalProjects} rising={rising} picks={picks} />
        <div className="wrap">
          <section className="gblock" id="market">
            <div className="sectitle"><div><h2>On the market now</h2></div><Link href="/new-condos" className="textlink">Browse all {totalProjects} projects<Arrow /></Link></div>
            <div className="props">
              {sortedFeatured.map((project: any, i: number) => <Fragment key={project.id}>{i === 1 && <OwnCard />}<ProjectCard project={project} /></Fragment>)}
            </div>
            <p><small>Pictures are the developers’ renderings. A price shows only when we have a published source for it. Checked {CHECKED}.</small></p>
          </section>

        </div>
      </div>

      <BuySteps />
      {yearly.length > 5 && <YearByYear towers={yearly} now={new Date().getFullYear()} />}

      <div className="n">
        <HeightsYard towers={yardTowers(skyline)} start={['waldorf-astoria-residences-miami', 'cipriani-residences-miami', 'bentley-residences-sunny-isles', 'jem-private-residences']} />
        <p className="under"><Link href="/tallest-buildings" className="more">See the full ranking by height</Link></p>
        {coast.length > 0 && <CoastSlider areas={coast} first={Math.max(0, coast.findIndex((c) => c.slug === 'brickell'))} />}
      </div>

      <div className="g page p1 after">
        <div className="wrap">
          <div className="values">
            {[
              ['M12 3 3 8l9 5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5', 'Every tower on one map', 'Fly around a 3D model of the city and see where each project stands and what surrounds it.'],
              ['m3 17 14-14 4 4L7 21zM14 6l4 4M10 10l2 2M7 13l2 2', 'Drawn to scale', 'Each tower is modelled from its lot, storeys and height, so you can compare them side by side.'],
              ['M5 3h14v18l-7-4-7 4z', 'Follow what you like', 'Create a free account to keep a list of towers and ask for prices when you are ready.'],
            ].map(([d, h, p]) => (
              <div key={h}><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg><div><h3>{h}</h3><p>{p}</p></div></div>
            ))}
          </div>

          <section className="gblock" id="places">
            <div className="sectitle"><div><h2>Where it&apos;s being built</h2></div><Link href="/areas" className="textlink">All {totalNeighborhoods} neighborhoods<Arrow /></Link></div>
            <div className="areas">
              {hoodRows.map((n: any) => (
                <Link key={n.id} href={`/new-condos-${n.slug}`} style={paint(n.slug)}><strong>{n.name}</strong><span>{n._count.projects} {n._count.projects === 1 ? 'project' : 'projects'}</span><Out /></Link>
              ))}
            </div>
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
