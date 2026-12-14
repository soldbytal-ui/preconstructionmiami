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
import BuildingsTable from '@/components/projects/BuildingsTable';
import { buildingsByDeveloper } from '@/lib/buildings';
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

      <div className="max-w-7xl mx-auto px-6 pt-28 pb-16">
        {/* Breadcrumb */}
        <nav className="text-sm text-text-muted mb-8 flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-accent-green transition-colors">Home</Link>
          <span className="text-text-muted/40">/</span>
          <Link href="/developers" className="hover:text-accent-green transition-colors">Developers</Link>
          <span className="text-text-muted/40">/</span>
          <span className="text-text-primary font-medium">{developer.name}</span>
        </nav>

        {/* Header */}
        <div className="flex items-start gap-6 mb-8">
          <DevLogo src={developer.logoUrl} name={developer.name} size={80} initialsClassName="text-accent-green font-bold text-2xl" />
          <div>
            <h1 className="display-big text-text-primary">{developer.name}</h1>
            <div className="flex items-center gap-4 mt-2 text-sm text-text-muted flex-wrap">
              {developer.headquarters && <span>{developer.headquarters}</span>}
              {developer.foundedYear && <span>Est. {developer.foundedYear}</span>}
              {developer.websiteUrl && (
                <a
                  href={developer.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-green hover:underline"
                >
                  Website &rarr;
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Facts */}
        <dl className="flex flex-wrap gap-x-10 gap-y-4 border-y border-border py-5 mb-10">
          <div>
            <dt className="text-sm text-text-muted">Projects on this site</dt>
            <dd className="text-text-primary font-semibold text-2xl mt-0.5">{allProjects.length}</dd>
          </div>
          {neighborhoods.length > 0 && (
            <div>
              <dt className="text-sm text-text-muted">Neighbourhoods</dt>
              <dd className="text-text-primary font-semibold text-2xl mt-0.5">{neighborhoods.length}</dd>
            </div>
          )}
          {isFinite(priceMinAll) && (
            <div>
              <dt className="text-sm text-text-muted">Price range</dt>
              <dd className="text-text-primary font-semibold text-2xl mt-0.5">{formatPriceRange(priceMinAll, priceMaxAll)}</dd>
            </div>
          )}
          {yearsActive && (
            <div>
              <dt className="text-sm text-text-muted">Founded</dt>
              <dd className="text-text-primary font-semibold text-2xl mt-0.5">{developer.foundedYear}</dd>
            </div>
          )}
        </dl>

        {/* Bio */}
        {developer.description && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-text-primary mb-4">About {developer.name}</h2>
            <p className="text-text-muted leading-relaxed max-w-3xl">{developer.description}</p>
          </div>
        )}

        {/* The numbers, stated plainly, then every project in one comparable table */}
        {allProjects.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-text-primary mb-4">{developer.name} projects at a glance</h2>
            <p className="text-text-muted leading-relaxed max-w-3xl mb-6">{summary.join(' ')}</p>
            <ProjectFactsTable projects={allProjects as any} showArea caption={`New condo projects by ${developer.name}: area, storeys, residences, starting price, completion and stage`} />
          </div>
        )}

        {completedBuildings.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-text-primary mb-4">Completed buildings by {developer.name}</h2>
            <p className="text-text-muted leading-relaxed max-w-3xl mb-6">
              {completedBuildings.length === 1 ? 'One finished building' : `${completedBuildings.length} finished buildings`} by {developer.name} that we have profiled so far. Units in these are sold by their owners on the resale market.
            </p>
            <BuildingsTable buildings={completedBuildings} caption={`Completed buildings by ${developer.name}: area, year built, storeys, height and residences`} />
          </div>
        )}

        {/* Projects Grid */}
        {allProjects.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-text-primary mb-6">
              Projects by {developer.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {allProjects.map((p: any) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </div>
        )}

        {constructionByDeveloper(developer.name).length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-text-primary mb-2">Other towers by {developer.name} going up</h2>
            <p className="text-text-muted leading-relaxed max-w-3xl mb-6">Rentals, offices, hotels and other towers from our South Florida construction list, each with its stage and sources.</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {constructionByDeveloper(developer.name).map((c) => (
                <li key={c.slug}><Link href={`/construction/${c.slug}`} className="block card p-4 hover:border-accent-green/30 transition-all">
                  <span className="block text-xs text-text-muted">{STATUS_LABEL[c.status]} · {USE_LABEL[c.use]} · {c.area}</span>
                  <span className="mt-0.5 block font-semibold text-text-primary">{c.name}</span>
                  <span className="mt-1 block text-sm text-text-muted">{sizeLine(c)}</span>
                </Link></li>
              ))}
            </ul>
          </div>
        )}

        {faqs.length > 0 && (
          <div className="mb-16 max-w-3xl">
            <h2 className="text-2xl font-semibold text-text-primary mb-6">Questions about {developer.name}</h2>
            <dl className="space-y-5">
              {faqs.map((q) => (
                <div key={q.question}>
                  <dt className="font-semibold text-text-primary">{q.question}</dt>
                  <dd className="mt-1 text-text-muted leading-relaxed">{q.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Other Developers */}
        {relatedDevs.length > 0 && (
          <div className="border-t border-border pt-10">
            <h2 className="text-2xl font-semibold text-text-primary mb-6">Other active developers</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedDevs.map((d: any) => (
                <Link
                  key={d.id}
                  href={`/developers/${d.slug}`}
                  className="card p-4 group hover:border-accent-green/30 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <DevLogo src={d.logoUrl} name={d.name} size={40} />
                    <div className="min-w-0">
                      <h3 className="text-text-primary font-medium group-hover:text-accent-green transition-colors line-clamp-1">
                        {d.name}
                      </h3>
                      <div className="text-xs text-text-muted mt-0.5">
                        {d.projects?.length || 0} project{(d.projects?.length || 0) !== 1 ? 's' : ''}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
