// Cached and refreshed in the background every 5 minutes.
export const revalidate = 21600;
// Pages are generated on first visit, then cached (ISR).
export async function generateStaticParams() {
  return [];
}

import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { CARD_COLUMNS } from '@/lib/queries';
import { formatPrice, formatPriceRange } from '@/lib/utils';
import { generateBreadcrumbSchema, fitTitle, DEFAULT_OG } from '@/lib/seo';
import ProjectCard from '@/components/projects/ProjectCard';
import DevLogo from '@/components/ui/DevLogo';

import ProjectFactsTable from '@/components/projects/ProjectFactsTable';
import { buildingsByDeveloper, feet } from '@/lib/buildings';
import RENDERS from '@/lib/construction-renders.json';
import { constructionProjects, STATUS_LABEL, USE_LABEL, sizeLine } from '@/lib/construction';

/** Towers on the All construction list that name this developer, matched on its full name (so "Related Group" never picks up Related Companies or Related Ross) */
const nameKey = (n: string) => ' ' + n.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9 ]/g, ' ').replace(/\b(inc|llc|lp|the)\b/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
function constructionByDeveloper(name: string) {
  const k = nameKey(name);
  if (k.trim().length < 4) return [];
  return constructionProjects.filter((c) => c.developer && nameKey(c.developer).includes(k));
}
import { projectFacts, summarySentences, factFaqs } from '@/lib/facts';
import { generateFAQSchema, generateProjectListSchema, fitDesc, pickTitle } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { data: dev } = await supabase
    .from('developers')
    .select('id, name, description, logoUrl')
    .eq('slug', slug)
    .single();

  if (!dev) return { title: 'Developer Not Found' };

  const soloFirm = !/[,&/]/.test(dev.name);
  const { data: jv } = soloFirm ? await supabase.from('developers').select('id, name').ilike('name', `%${dev.name}%`).neq('id', dev.id) : { data: [] as { id: string; name: string }[] };
  const jvIds = (jv || []).filter((v) => v.name.split(/\s*[,&/]\s*/).some((part: string) => part.trim().toLowerCase() === dev.name.toLowerCase())).map((v) => v.id);
  const { data: ps } = await supabase.from('projects').select(CARD_COLUMNS).in('developerId', [dev.id, ...jvIds]);
  const f = projectFacts((ps || []) as any);
  // A firm with no new projects and at most one finished building has a near-empty page; keep it out of search (the building's own page covers it)
  const thin = f.total === 0 && (await buildingsByDeveloper([dev.id, ...jvIds])).length <= 1;
  // Counts in titles and descriptions are projects still being sold or built; finished ones are not "new"
  const live = f.live.length;
  const title = pickTitle([
    ...(live ? [
      `${dev.name}: ${live} New Condo ${live === 1 ? 'Project' : 'Projects'} in South Florida`,
      `${dev.name}: ${live} New Condo ${live === 1 ? 'Project' : 'Projects'}`,
    ] : []),
    `${dev.name}: Developer Profile`,
    dev.name, // a long joint-venture name is its own title, so no two developer pages share one
    dev.name.split(',')[0] + ' and partners: Developer Profile',
  ]);
  const names = (f.live as any[]).slice(0, 3).map((p: any) => p.name).join(', ');
  const description = live
    ? fitDesc(`${dev.name} has ${live} new condo ${live === 1 ? 'project' : 'projects'} in South Florida${names ? `, including ${names}` : ''}. Compare storeys, residences, prices and completion dates.`, 160)
    : fitDesc(dev.description, 160)
      || (f.done.length ? fitDesc(`${dev.name} developed ${(f.done as any[]).slice(0, 3).map((p: any) => p.name).join(', ')} in South Florida. Storeys, residences and completion details.`, 160) : '')
      || `${dev.name}: developer profile on PreConstructionMiami.`;

  return {
    title: { absolute: title },
    description,
    ...(thin && { robots: { index: false, follow: true } }),
    alternates: {
      canonical: `https://preconstructionmiami.net/developers/${slug}`,
    },
    openGraph: {
      images: DEFAULT_OG,
      title,
      description,
      url: `https://preconstructionmiami.net/developers/${slug}`,
      type: 'website',
      ...(dev.logoUrl && { images: [{ url: dev.logoUrl.split(',')[0], alt: dev.name }] }),
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}

export default async function DeveloperProfilePage({ params }: Props) {
  const { slug } = await params;

  const { data: developer, error: loadError } = await supabase
    .from('developers')
    .select('*')
    .eq('slug', slug)
    .single();

  throwIfOutage(loadError);
  if (!developer) notFound();

  // A firm's joint ventures are stored as their own developer records ("Related Group, BH Group"),
  // so a single firm's page also gathers the projects it is building with partners.
  const solo = !/[,&/]/.test(developer.name);
  const { data: ventures } = solo
    ? await supabase.from('developers').select('id, name').ilike('name', `%${developer.name}%`).neq('id', developer.id)
    : { data: [] as { id: string; name: string }[] };
  const ventureIds = (ventures || []).filter((v) => v.name.split(/\s*[,&/]\s*/).some((part: string) => part.trim().toLowerCase() === developer.name.toLowerCase())).map((v) => v.id);
  const { data: projects } = await supabase
    .from('projects')
    .select(CARD_COLUMNS)
    .in('developerId', [developer.id, ...ventureIds])
    .order('name');

  // Finished buildings by this developer (and its joint ventures): the resale side of its record
  const completedBuildings = await buildingsByDeveloper([developer.id, ...ventureIds]);

  const { data: otherDevs } = await supabase
    .from('developers')
    .select('id, name, slug, logoUrl, projects:projects(id)')
    .neq('id', developer.id)
    .limit(50);

  // Filter other devs to those with projects, pick 4
  const relatedDevs = (otherDevs || [])
    .filter((d: any) => d.projects && d.projects.length > 0)
    .sort((a: any, b: any) => (b.projects?.length || 0) - (a.projects?.length || 0))
    .slice(0, 4);

  // Stats
  const allProjects = projects || [];
  const neighborhoods = [...new Set(allProjects.map((p: any) => p.neighborhood?.name).filter(Boolean))];
  const priceMinAll = Math.min(...allProjects.map((p: any) => p.priceMin).filter(Boolean));
  const priceMaxAll = Math.max(...allProjects.map((p: any) => p.priceMax).filter(Boolean));
  const yearsActive = developer.foundedYear
    ? new Date().getFullYear() - developer.foundedYear
    : null;

  // Summary, table and questions are worked out from this developer's own listings
  const facts = projectFacts(allProjects as any);
  const summary = summarySentences(`by ${developer.name} in South Florida`, facts);
  const faqs = factFaqs('South Florida', facts)
    .filter((q) => !q.question.startsWith('Which developers'))
    .map((q) => ({ question: q.question.replace(' in South Florida', ` by ${developer.name}`).replace('are there by', 'are there from'), answer: q.answer.replace('in South Florida', `from ${developer.name} in South Florida`) }));
  const devUrl = `https://preconstructionmiami.net/developers/${developer.slug}`;
  const orgSchema = {
    '@context': 'https://schema.org', '@type': 'Organization', name: developer.name, url: devUrl,
    ...(developer.description && { description: developer.description }),
    ...(developer.websiteUrl && { sameAs: [developer.websiteUrl] }),
    ...(developer.logoUrl && { logo: developer.logoUrl.split(',')[0] }),
    ...(developer.foundedYear && { foundingDate: String(developer.foundedYear) }),
    ...(developer.headquarters && { address: developer.headquarters }),
  };

  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://preconstructionmiami.net' },
    { name: 'Developers', url: 'https://preconstructionmiami.net/developers' },
    { name: developer.name, url: `https://preconstructionmiami.net/developers/${developer.slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      {allProjects.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateProjectListSchema(`New condo projects by ${developer.name}`, allProjects as any)) }} />}
      {faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(faqs)) }} />}

      {/* Biscayne redesign (handoff page 15): crumb / intro with identity / stats / gblock sections */}
      <div className="g page p15 pt-14 min-[1140px]:pt-[70px]">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / <Link href="/developers">Developers index</Link> / {developer.name}</nav>
        <header className="intro">
          <div>
            <div className="eyebrow">Developer profile</div>
            <h1>{developer.name}</h1>
            <p>
              {[developer.headquarters, developer.foundedYear ? `Est. ${developer.foundedYear}` : null].filter(Boolean).join(' \u00b7 ')}
              {developer.websiteUrl && <>{(developer.headquarters || developer.foundedYear) ? ' \u00b7 ' : ''}<a href={developer.websiteUrl} target="_blank" rel="noopener noreferrer">Website ↗︎</a></>}
            </p>
          </div>
          <div className="identity [&_img]:!h-auto [&_img]:!w-full [&_img]:!rounded-[22px] [&>div]:!w-full"><DevLogo src={developer.logoUrl} name={developer.name} size={120} /></div>
        </header>

        <dl className="stats">
          <div><dt>Projects on this site</dt><dd>{allProjects.length}</dd></div>
          {neighborhoods.length > 0 && <div><dt>Neighbourhoods</dt><dd>{neighborhoods.length}</dd></div>}
          {isFinite(priceMinAll) && <div><dt>Price range</dt><dd>{formatPriceRange(priceMinAll, priceMaxAll)}</dd></div>}
          {yearsActive && <div><dt>Founded</dt><dd>{developer.foundedYear}</dd></div>}
        </dl>

        {developer.description && (
          <section className="gblock" id="about">
            <div className="sectitle"><div><h2>About {developer.name}</h2></div></div>
            <p>{developer.description}</p>
          </section>
        )}

        {allProjects.length > 0 && (
          <section className="gblock" id="glance">
            <div className="sectitle"><div><h2>{developer.name} projects at a glance</h2></div></div>
            <p>{summary.join(' ')}</p>
            <ProjectFactsTable gpt projects={allProjects as any} showArea caption={`New condo projects by ${developer.name}: area, storeys, residences, starting price, completion and stage`} />
          </section>
        )}

        {completedBuildings.length > 0 && (
          <section className="gblock" id="completed">
            <div className="sectitle"><div><h2>Completed buildings by {developer.name}</h2></div></div>
            <p>{completedBuildings.length === 1 ? 'One finished building' : `${completedBuildings.length} finished buildings`} by {developer.name} that we have profiled so far. Units in these are sold by their owners on the resale market.</p>
            <div className="overflow" tabIndex={0} role="region" aria-label={`Completed buildings by ${developer.name}`}>
              <table className="datatable">
                <caption>Completed buildings by {developer.name}: area, year built, storeys, height and residences</caption>
                <thead><tr><th scope="col">Building</th><th scope="col">Area</th><th scope="col">Built</th><th scope="col">Storeys</th><th scope="col">Height</th><th scope="col">Residences</th></tr></thead>
                <tbody>
                  {completedBuildings.map((b: any) => (
                    <tr key={b.slug}>
                      <th scope="row"><Link href={`/buildings/${b.slug}`}>{b.name}</Link></th>
                      <td>{b.neighborhood?.name || ''}</td>
                      <td>{b.yearBuilt || ''}</td>
                      <td>{b.floors || ''}</td>
                      <td>{b.heightM ? `${feet(b.heightM)} ft` : ''}</td>
                      <td>{b.totalUnits ? b.totalUnits.toLocaleString() : ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {allProjects.length > 0 && (
          <section className="gblock" id="projects">
            <div className="sectitle"><div><h2>Projects by {developer.name}</h2></div></div>
            <div className="props">{allProjects.map((p: any) => <ProjectCard key={p.id} project={p} />)}</div>
          </section>
        )}

        {constructionByDeveloper(developer.name).length > 0 && (
          <section className="gblock" id="other">
            <div className="sectitle"><div><h2>Other towers by {developer.name} going up</h2></div></div>
            <p>Rentals, offices, hotels and other towers from our South Florida construction list, each with its stage and sources.</p>
            <div className="conrows"><small>3D illustrations · PreConstructionMiami.net</small>
              {constructionByDeveloper(developer.name).map((c) => {
                const r = (RENDERS as Record<string, number[]>)[c.slug];
                return (
                  <div className="conrow" key={c.slug}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <div className="thumb">{r && <img src={`/construction/${c.slug}.webp`} width={r[0]} height={r[1]} alt={`${c.name} · illustration`} loading="lazy" />}</div>
                    <div><strong><Link href={`/construction/${c.slug}`}>{c.name}</Link></strong><p>{sizeLine(c)}</p></div>
                    <div><span>{STATUS_LABEL[c.status]} · {USE_LABEL[c.use]} · {c.area}</span>{c.sources[0] && <> <a href={c.sources[0].url} target="_blank" rel="noopener nofollow" className="src">Source ↗︎</a></>}</div>
                    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13" /></svg>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {faqs.length > 0 && (
          <section className="gblock" id="faq">
            <div className="sectitle"><div><h2>Questions about {developer.name}</h2></div></div>
            <dl>{faqs.map((q) => <div key={q.question}><dt>{q.question}</dt><dd>{q.answer}</dd></div>)}</dl>
          </section>
        )}

        {relatedDevs.length > 0 && (
          <section className="gblock" id="developers">
            <div className="sectitle"><div><h2>Other active developers</h2></div></div>
            <div className="nearby">
              {relatedDevs.map((d: any) => (
                <Link key={d.id} href={`/developers/${d.slug}`}>
                  <div><DevLogo src={d.logoUrl} name={d.name} size={40} /><div><h3>{d.name}</h3><div>{d.projects?.length || 0} project{(d.projects?.length || 0) !== 1 ? 's' : ''}</div></div></div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
      </div>
    </>
  );
}
