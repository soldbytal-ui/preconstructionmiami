import RelatedGuides from '@/components/blog/RelatedGuides';
export const dynamic = 'force-dynamic';

import { Fragment, Suspense } from 'react';
import OwnCard from '@/components/next/OwnCard';
import Link from 'next/link';
import { supabase, throwIfOutage } from '@/lib/supabase';
import { CARD_COLUMNS } from '@/lib/queries';
import type { Metadata } from 'next';
import ProjectCard from '@/components/projects/ProjectCard';
import ProjectFilters from '@/components/projects/ProjectFilters';
import { CATEGORY_LABELS } from '@/lib/utils';
import { generateBreadcrumbSchema, DEFAULT_OG, generateProjectListSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'New Condos in Miami | All Pre-Construction Projects' },
  description: 'Browse every new pre-construction condo project across Miami-Dade, Broward & Palm Beach. Filter by neighborhood, price, status, and category.',
  alternates: {
    canonical: 'https://preconstructionmiami.net/new-condos',
  },
  openGraph: {
      images: DEFAULT_OG,
    title: 'New Condos in Miami | Browse All Pre-Construction Projects',
    description: 'Browse every new pre-construction condo project across Miami-Dade, Broward & Palm Beach.',
    url: 'https://preconstructionmiami.net/new-condos',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'New Condos in Miami | Browse All Pre-Construction Projects',
    description: 'Browse every new pre-construction condo project across Miami-Dade, Broward & Palm Beach.',
  },
};

type Props = {
  searchParams: Promise<{ [key: string]: string | undefined }>;
};

export default async function NewCondosPage({ searchParams }: Props) {
  const params = await searchParams;
  const { q, neighborhood, category, sort, budget } = params;
  // Older links used ?status=; keep them working
  const LEGACY: Record<string, string> = { PRE_LAUNCH: 'planned', PRE_CONSTRUCTION: 'planned', UNDER_CONSTRUCTION: 'building', NEAR_COMPLETION: 'near', COMPLETED: 'completed' };
  const stage = params.stage || (params.status ? LEGACY[params.status] : '') || '';
  const STAGE_STATUS: Record<string, string[]> = {
    planned: ['PRE_LAUNCH', 'PRE_CONSTRUCTION'],
    building: ['UNDER_CONSTRUCTION'],
    near: ['NEAR_COMPLETION'],
    completed: ['COMPLETED'],
  };
  const PER_PAGE = 30;

  const [{ data: allProjects, error: loadError }, { data: neighborhoods }] = await Promise.all([
    supabase.from('projects').select(`${CARD_COLUMNS}, heightM`),
    supabase.from('neighborhoods').select('id, name, slug').order('name'),
  ]);
  throwIfOutage(loadError);

  const everything: any[] = allProjects || [];
  // Finished buildings only appear when asked for
  const live = everything.filter((p) => p.status !== 'COMPLETED');
  const counts: Record<string, number> = {};
  for (const p of live) if (p.neighborhood?.slug) counts[p.neighborhood.slug] = (counts[p.neighborhood.slug] || 0) + 1;
  const areaOptions = (neighborhoods || []).filter((n: any) => counts[n.slug]).map((n: any) => ({ ...n, count: counts[n.slug] }));

  const categoryOptions = Object.entries(CATEGORY_LABELS).filter(([k]) => live.some((p) => p.category === k)) as [string, string][];
  const needle = (q || '').trim().toLowerCase();
  const maxPrice = Number(budget) || 0;
  let projects = (stage === 'completed' ? everything : live).filter((p) => {
    if (stage && !STAGE_STATUS[stage]?.includes(p.status)) return false;
    if (category && p.category !== category) return false;
    if (neighborhood && p.neighborhood?.slug !== neighborhood) return false;
    if (maxPrice && !(p.priceMin && p.priceMin <= maxPrice)) return false;
    if (needle && !`${p.name} ${p.neighborhood?.name || ''} ${p.developer?.name || ''}`.toLowerCase().includes(needle)) return false;
    return true;
  });
  const height = (p: any) => Number(p.heightM) || (p.floors ? p.floors * 3.3 : 0);
  const year = (p: any) => (/^\d{4}$/.test(p.estCompletion || '') ? Number(p.estCompletion) : 9999);
  const SORTS: Record<string, (a: any, b: any) => number> = {
    price_asc: (a, b) => (a.priceMin || 9e12) - (b.priceMin || 9e12),
    price_desc: (a, b) => (b.priceMin || 0) - (a.priceMin || 0),
    soon: (a, b) => year(a) - year(b),
    az: (a, b) => a.name.localeCompare(b.name),
    tall: (a, b) => height(b) - height(a),
  };
  projects = projects.sort(SORTS[sort || 'tall'] || SORTS.tall);
  const filtered = Boolean(needle || neighborhood || stage || maxPrice || category);
  const total = projects.length;
  const pageCount = Math.max(1, Math.ceil(total / PER_PAGE));
  const page = Math.min(pageCount, Math.max(1, parseInt(params.page || '1', 10) || 1));
  const pageProjects = projects.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const pageHref = (n: number) => {
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries({ q, neighborhood, stage, budget, category, sort })) if (v) sp.set(k, v);
    if (n > 1) sp.set('page', String(n));
    const qs = sp.toString();
    return qs ? `/new-condos?${qs}` : '/new-condos';
  };

  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://preconstructionmiami.net' },
    { name: 'New Condos', url: 'https://preconstructionmiami.net/new-condos' },
  ]);

  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(generateProjectListSchema('New pre-construction condos in Miami and South Florida', pageProjects as any)) }}
    />
    {/* GPT redesign (page 2): its markup and classes, styles in gpt.css */}
    <div className="g page p2 pt-14 min-[1140px]:pt-[70px]">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / All new condos</nav>
        <header className="intro">
          <div>
            <h1>Every pre-construction condo, in one list</h1>
            <p>{live.length} pre-construction towers and residences across Miami-Dade, Broward and Palm Beach. Filter by area, stage and budget. A price shows only when we can name its source.</p>
          </div>
          <Link href="/miami-3d" className="btn">
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7zm0 10 9-5m-9 5v10m0-10L3 7" /></svg>Open 3D map
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
          </Link>
        </header>

        <div className="browser">
          <Suspense fallback={<div className="h-28" />}>
            <ProjectFilters neighborhoods={areaOptions} categories={categoryOptions} total={total} />
          </Suspense>

          {projects.length > 0 ? (
            <div className="props results">
              {pageProjects.map((project: any, i: number) => <Fragment key={project.id}>{i === 1 && <OwnCard />}<ProjectCard project={project} /></Fragment>)}
            </div>
          ) : (
            <div className="empty">
              <h3>No matches</h3>
              <p>Try a shorter name or broaden your filters.</p>
              <Link href="/new-condos" className="btn">Clear filters</Link>
            </div>
          )}

          {pageCount > 1 && (
            <nav className="pagination" aria-label="Project pages">
              {page > 1 && <Link href={pageHref(page - 1)} rel="prev">← Previous</Link>}
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                <Link key={n} href={pageHref(n)} aria-current={n === page ? 'page' : undefined}>{n}</Link>
              ))}
              {page < pageCount && <Link href={pageHref(page + 1)} rel="next">Next →</Link>}
            </nav>
          )}
          <div className="g"><div className="chips mb-6" aria-label="By completion year">
            <Link href="/new-condos/move-in-ready">Move-in ready</Link>
            <Link href="/new-condos/boutique">Boutique buildings</Link>
            <Link href="/miami-condo-deposit-schedules">Deposit schedules</Link>
            <Link href="/new-condos/completing/2027">Completing in 2027</Link>
            <Link href="/blog/new-miami-condos-completing-2028">Completing in 2028</Link>
            <Link href="/new-condos/completing/2029">Completing in 2029</Link>
            <Link href="/new-condos/completing/2030">Completing in 2030</Link>
          </div></div>
          <RelatedGuides title="Guides to new Miami condos" slugs={['new-miami-condos-under-500k', 'new-miami-condos-under-1-million', 'most-expensive-new-condos-miami', 'new-miami-condos-completing-2026', 'branded-residences-miami-2027', 'tallest-new-towers-miami-2027']} />
        </div>
      </div>
    </div>
    </>
  );
}
