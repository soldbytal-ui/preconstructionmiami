import { pairs, pairSlug } from '@/lib/compare';
import { ON_HOLD, onHold } from '@/lib/on-hold';
import { currentCompletion } from './utils';
import { allArchitects, hasProfile } from '@/lib/architects';
import { constructionProjects } from './construction';
import { freshGuides } from '@/lib/guide-projects';
import { supabase } from '@/lib/supabase';
import { STATUS_LABELS } from '@/lib/utils';
import { plainText } from '@/lib/seo';
import { indexableDevelopers } from '@/lib/developerIndex';
import { allRows, isRegisterOnly } from '@/lib/buildings';
import { cityOf, feet } from '@/lib/buildingFormat';
import { newsArticles, newsMonths } from '@/lib/development-news';

const SITE = 'https://preconstructionmiami.net';
const money = (n: number | null) => (n ? (n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M` : `$${Math.round(n / 1000)}K`) : null);

/** Plain-language site guide for AI assistants, generated from the live database. */
export async function buildLlms(full: boolean): Promise<string> {
  const [{ data: projects }, { data: hoods }, { data: posts }, { data: devs }] = await Promise.all([
    supabase
      .from('projects')
      .select('name, slug, status, soldOut, updatedAt, address, floors, totalUnits, priceMin, priceMax, estCompletion, description, architect, neighborhood:neighborhoods(name, slug), developer:developers(name)')
      .order('name'),
    supabase.from('neighborhoods').select('name, slug, projects(status)').order('name'),
    supabase.from('blog_posts').select('title, slug, excerpt').not('publishedAt', 'is', null).order('publishedAt', { ascending: false }),
    supabase.from('developers').select('id, name, slug, description, projects(count), buildings(count)').order('name'),
  ]);
  const P: any[] = projects || [];
  const guides = await freshGuides(posts as any[]);
  // Counts are projects still selling or being built; finished buildings are listed but not counted as new
  const live = P.filter((p) => p.status !== 'COMPLETED');
  const done = P.length - live.length;
  // The date the data last changed, not today's date
  const updated = P.reduce((m: string, p: any) => (p.updatedAt && p.updatedAt > m ? p.updatedAt : m), '').slice(0, 10) || new Date().toISOString().slice(0, 10);
  const L: string[] = [];

  L.push('# PreConstructionMiami.net', '');
  L.push(`> A directory of ${live.length} pre-construction and under-construction condo developments${done ? ` (plus ${done} completed)` : ''} across Miami-Dade, Broward and Palm Beach counties, with prices, completion dates, developers and a 3D map. Data last updated ${updated}.`, '');
  L.push('PreConstructionMiami.net is an informational platform. It is not a real estate brokerage and does not take part in transactions. Inquiries are passed to licensed local real estate professionals. Prices and dates are approximate and should be confirmed with the developer.', '');

  L.push('## Key pages', '');
  L.push(`- [All new condos](${SITE}/new-condos): every project, filterable by status, category and price`);
  L.push(`- [Miami 3D](${SITE}/miami-3d): 3D map of Miami with every new tower in place and the view from any floor`);
  L.push(`- [Pre-construction 3D](${SITE}/preconstruction-3d): the new towers made to stand out on a 3D map of the city, coloured by stage`);
  L.push(`- [Developers](${SITE}/developers): developer profiles and their projects`);
  L.push(`- [Existing condo buildings](${SITE}/buildings): profiles of finished South Florida condo buildings (address, ZIP, floors and nearest rail where known), searchable by name, address or ZIP`);
  L.push(`- [Tallest buildings](${SITE}/tallest-buildings): the tallest towers planned or under construction in South Florida, drawn to scale and ranked by height`);
  L.push(`- [All construction in South Florida](${SITE}/construction): ${constructionProjects.length} office, rental, hotel and residential towers under way, approved or proposed across Miami-Dade, Broward and Palm Beach beyond the condos listed, each with storeys, status and sources`);
  L.push(`- [Florida condo safety law](${SITE}/florida-condo-safety-law): milestone inspections and structural integrity reserve studies (SIRS) explained for condo buyers, with deadlines and state sources`);
  L.push(`- [Condo reserve studies](${SITE}/condo-reserve-studies): condo buildings in Miami-Dade, Broward and Palm Beach with a structural integrity reserve study (SIRS) in the State of Florida's database, searchable by name, city or ZIP`);
  L.push(`- [Miami condo monthly cost calculator](${SITE}/monthly-cost-calculator): 2026 property tax rates for 20 South Florida cities, homestead rules after Amendment 3, association fee, insurance and mortgage`);
  L.push(`- [Miami condo closing cost calculator](${SITE}/closing-cost-calculator): deed tax, title insurance, mortgage taxes, recording and developer fee for Miami-Dade and other Florida counties, from published state rates`);
  L.push(`- [Florida condo buyer rights](${SITE}/florida-condo-buyer-rights): the 15-day right to cancel a developer contract and how pre-construction deposits must be held in escrow, and what happens to a deposit when a building is late or cancelled, from Florida Statutes 718.202 to 718.506 and two appeals court rulings`);
  L.push(`- [Miami condo deposit schedules](${SITE}/miami-condo-deposit-schedules): the published deposit plan of each project that has one: every payment, when it falls due, the amount at the starting price, and the source with its date`);
  L.push(`- [Boutique new condos](${SITE}/new-condos/boutique): unfinished condo buildings with 50 residences or fewer, by number of homes, with area, storeys, completion and published starting price`);
  L.push(`- [Move-in ready new condos](${SITE}/new-condos/move-in-ready): condo buildings finished since 2022, by completion year, with area, developer, storeys and published starting price`);
  for (const y of [2027, 2029, 2030]) L.push(`- [New condos completing in ${y}](${SITE}/new-condos/completing/${y}): every project with a ${y} completion date published by its developer`);
  L.push(`- [Compare condos](${SITE}/compare): any two or three new condos side by side (starting price with source, completion, homes, floors, height, deposits, rail, developer), plus ${pairs.length} written comparisons such as ${SITE}/compare/${pairSlug(pairs[0])}`);
  L.push(`- [Condo pipeline](${SITE}/miami-condo-pipeline): new condo residences planned and under construction, counted by completion year, stage, neighborhood and developer. Also lists upcoming and recent city votes on large projects, with sources`);
  L.push(`- [Condos that allow Airbnb](${SITE}/miami-condos-that-allow-airbnb): short-term rental rules by building, each with its published source`);
  L.push(`- [Architects](${SITE}/architects): the firms behind Miami's new towers and their projects`);
  L.push(`- [Neighborhood guides](${SITE}/areas): every South Florida neighborhood with new condos, with project counts and links to each area's page`);
  L.push(`- [Development news](${SITE}/news): dated, source-linked South Florida stories on project financing, land deals, new projects, zoning votes and companies moving to Miami, updated daily`);
  newsMonths.slice(0, 3).forEach((m) => L.push(`- [Development news, ${m.name}](${SITE}/news/${m.slug}): ${m.articles.length} stories from the month in one table, with area, key figure and status`));
  L.push(`- [Blog](${SITE}/blog): buyer guides and market reports`);
  L.push(`- [About and methodology](${SITE}/about): how the data is collected (developer-published facts and public filings), how the 3D towers are modelled to scale, and how to report a correction`);
  L.push(`- [Contact](${SITE}/contact-us): office address, hours and an inquiry form`, '');

  L.push('## Neighborhoods', '');
  for (const n of (hoods as any[]) || []) {
    const c = ((n.projects as any[]) || []).filter((p) => p.status !== 'COMPLETED').length;
    if (c) L.push(`- [New condos in ${n.name}](${SITE}/new-condos-${n.slug}): ${c} ${c === 1 ? 'project' : 'projects'}`);
  }
  L.push('');

  L.push(full ? '## Every project' : '## Projects', '');
  for (const p of P) {
    const facts = [
      p.neighborhood?.name,
      onHold(p) ? `On hold: ${ON_HOLD[p.slug][0].toLowerCase()}${ON_HOLD[p.slug].slice(1)}` : STATUS_LABELS[p.status] || p.status,
      p.soldOut ? 'sold out' : null,
      p.developer?.name ? `by ${p.developer.name}` : null,
      p.floors ? `${p.floors} storeys` : null,
      p.totalUnits ? `${p.totalUnits} residences` : null,
      !p.soldOut && money(p.priceMin) ? `from ${money(p.priceMin)}` : null,
      p.estCompletion && p.estCompletion !== 'TBD' ? `${p.status === 'COMPLETED' ? 'completed' : 'est. completion'} ${p.estCompletion}` : null,
    ].filter(Boolean).join(', ');
    L.push(`- [${p.name}](${SITE}/properties/${p.slug}): ${facts}`);
    if (full) {
      if (p.address) L.push(`  - Address: ${p.address}`);
      if (p.architect) L.push(`  - Architect: ${p.architect}`);
      const d = plainText(currentCompletion(p.description || '', p.estCompletion, p.status)).slice(0, 420);
      if (d) L.push(`  - ${d}`);
    }
  }
  L.push('');

  if (full) {
    // Towers beyond our condo listings (rentals, offices, hotels, and condos not listed yet), each with its public sources
    L.push('## Other towers under way or planned (All construction)', '');
    for (const c of constructionProjects) {
      const facts = [c.area, c.floors ? `${c.floors} storeys` : c.heightFt ? `${c.heightFt} ft` : null, c.units ? `${c.units} units` : null, c.use, c.status, c.developer ? `by ${c.developer}` : null].filter(Boolean).join(', ');
      L.push(`- [${c.name}](${SITE}/construction/${c.slug}): ${facts}`);
      L.push(`  - Sources: ${c.sources.slice(0, 2).map((s) => s.url).join(' ; ')}`);
    }
    L.push('');
    // Finished buildings with a researched profile (the same set the sitemap lists; register-only profiles are noindex)
    const rows = await allRows<any>((from, to) => supabase.from('buildings').select('id, name, slug, address, floors, heightM, yearBuilt, sources, mainImageUrl, developerId').order('name').range(from, to));
    const listed = new Set((await allRows<any>((from, to) => supabase.from('idx_listings').select('buildingId').range(from, to), 20000)).map((r) => r.buildingId));
    const profiled = rows.filter((b) => !isRegisterOnly(b) || listed.has(b.id));
    if (profiled.length) {
      L.push('## Existing condo buildings', '');
      for (const b of profiled) {
        const facts = [cityOf(b.address), b.floors ? `${b.floors} floors` : null, b.heightM ? `${feet(b.heightM)} ft` : null, b.yearBuilt ? `built ${b.yearBuilt}` : null].filter(Boolean).join(', ');
        L.push(`- [${b.name}](${SITE}/buildings/${b.slug})${facts ? `: ${facts}` : ''}`);
      }
      L.push('');
    }
    L.push('## Developers', '');
    // Thin developer pages are noindex, so they stay out here too
    for (const d of indexableDevelopers((devs as any[]) || [])) if (d.projects?.[0]?.count) L.push(`- [${d.name}](${SITE}/developers/${d.slug}): ${d.projects[0].count} listed`);
    L.push('');
    // Architects with a profile page (two or more projects or completed buildings on record)
    const firms = (await allArchitects()).filter(hasProfile);
    if (firms.length) {
      L.push('## Architects', '');
      for (const a of firms) L.push(`- [${a.name}](${SITE}/architects/${a.slug}): ${a.projects.length} new ${a.projects.length === 1 ? 'project' : 'projects'}${a.buildings.length ? `, ${a.buildings.length} completed ${a.buildings.length === 1 ? 'building' : 'buildings'}` : ''}`);
      L.push('');
    }
  }

  if (newsArticles.length) {
    L.push('## Development news', '');
    for (const n of newsArticles.slice(0, full ? 200 : 10)) L.push(`- [${n.title}](${SITE}/news/${n.slug}): ${n.publishedAt}, ${n.category}, ${n.area}${full ? `. ${n.summary}` : ''}`);
    L.push('');
  }
  L.push('## Guides', '');
  for (const b of guides) L.push(`- [${b.title}](${SITE}/blog/${b.slug})${full && b.excerpt ? `: ${plainText(b.excerpt).slice(0, 200)}` : ''}`);
  L.push('');
  if (!full) L.push(`Full detail for every project: ${SITE}/llms-full.txt`, '');
  return L.join('\n');
}
