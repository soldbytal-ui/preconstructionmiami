import { newsArticles, newsMonths, latestNewsDate } from '@/lib/development-news';
import { indexableDevelopers } from '@/lib/developerIndex';
import { allArchitects, hasProfile } from '@/lib/architects';
export const revalidate = 3600;

import { MetadataRoute } from 'next';
import { pairs, pairSlug } from '@/lib/compare';
import { constructionProjects, constructionChecked } from '@/lib/construction';
import { freshGuides } from '@/lib/guide-projects';
import { supabase } from '@/lib/supabase';
import { allRows, isRegisterOnly } from '@/lib/buildings';

// Normalize Supabase timestamps to valid W3C Datetime (YYYY-MM-DD)
function toW3CDate(dateStr: string | null | undefined): string {
  if (!dateStr) return new Date().toISOString().split('T')[0];
  // Postgres returns '2026-12-06 10:50:17.55+00'; turn the bare '+00' offset into '+00:00' and add Z only when there is no offset
  let t = dateStr.trim().replace(' ', 'T').replace(/([+-]\d\d)$/, '$1:00');
  if (!/(Z|[+-]\d\d:\d\d)$/.test(t)) t += 'Z';
  const d = new Date(t);
  return isNaN(d.getTime()) ? new Date().toISOString().split('T')[0] : d.toISOString().split('T')[0];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://preconstructionmiami.net';
  const today = new Date().toISOString().split('T')[0];

  const [{ data: projects }, { data: neighborhoods }, { data: storedPosts }, { data: developers }] = await Promise.all([
    supabase.from('projects').select('slug, updatedAt, neighborhoodId'),
    supabase.from('neighborhoods').select('id, slug, updatedAt, projects(count)'),
    supabase.from('blog_posts').select('slug, title, updatedAt').not('publishedAt', 'is', null),
    supabase.from('developers').select('id, name, description, slug, updatedAt, projects(count), buildings(count)'),
  ]);
  const blogPosts = await freshGuides(storedPosts as any[]);
  // Building profiles made only from the state register stay out until they carry listings or a confirmed fact
  const allBuildings = await allRows<any>((from, to) => supabase.from('buildings').select('id, slug, updatedAt, sources, floors, heightM, yearBuilt, mainImageUrl, developerId').order('id').range(from, to));
  const listed = new Set((await allRows<any>((from, to) => supabase.from('idx_listings').select('buildingId').range(from, to), 20000)).map((r) => r.buildingId));
  const buildings = allBuildings.filter((b) => !isRegisterOnly(b) || listed.has(b.id));

  // lastmod = when the data behind a page last changed, not the day the sitemap was built (Google ignores lastmod it cannot trust)
  const latest = (rows: any[] | null | undefined) => (rows || []).reduce((m: string, r: any) => { const d = r?.updatedAt ? toW3CDate(r.updatedAt) : ''; return d > m ? d : m; }, '') || today;
  const projectsDate = latest(projects);
  const buildingsDate = latest(buildings);
  const blogDate = latest(blogPosts);
  const developersDate = latest([...(developers || []), ...(projects || [])]);
  // A page rebuilt with new content counts as changed on that day, whichever is later than its data
  const atLeast = (d: string, rebuilt: string) => (d > rebuilt ? d : rebuilt);
  const areaDate = (n: any) => latest([n, ...(projects || []).filter((p: any) => p.neighborhoodId === n.id)]);

  return [
    { url: baseUrl, lastModified: projectsDate, changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/new-condos`, lastModified: projectsDate, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/miami-3d`, lastModified: atLeast(projectsDate > buildingsDate ? projectsDate : buildingsDate, '2026-12-19'), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/areas`, lastModified: atLeast(projectsDate, '2026-12-19'), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/preconstruction-3d`, lastModified: projectsDate, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/tallest-buildings`, lastModified: projectsDate, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/florida-condo-safety-law`, lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/condo-reserve-studies`, lastModified: '2026-12-28', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/monthly-cost-calculator`, lastModified: '2026-12-26', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/closing-cost-calculator`, lastModified: '2026-12-26', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/florida-condo-buyer-rights`, lastModified: '2027-01-02', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/construction`, lastModified: constructionChecked, changeFrequency: 'weekly', priority: 0.7 },
    ...constructionProjects.map((c) => ({ url: `${baseUrl}/construction/${c.slug}`, lastModified: constructionChecked, changeFrequency: 'monthly' as const, priority: 0.5 })),
    { url: `${baseUrl}/miami-condos-that-allow-airbnb`, lastModified: buildingsDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/compare`, lastModified: atLeast(projectsDate, '2026-12-27'), changeFrequency: 'weekly', priority: 0.8 },
    ...pairs.map((p) => ({ url: `${baseUrl}/compare/${pairSlug(p)}`, lastModified: atLeast(latest((projects || []).filter((q: any) => p.includes(q.slug))), '2026-12-27'), changeFrequency: 'weekly' as const, priority: 0.6 })),
    { url: `${baseUrl}/miami-condo-pipeline`, lastModified: projectsDate, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/miami-condo-deposit-schedules`, lastModified: atLeast(projectsDate, '2027-01-02'), changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${baseUrl}/new-condos/boutique`, lastModified: projectsDate, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${baseUrl}/new-condos/move-in-ready`, lastModified: projectsDate, changeFrequency: 'weekly' as const, priority: 0.8 },
    ...[2027, 2029, 2030].map((y) => ({ url: `${baseUrl}/new-condos/completing/${y}`, lastModified: projectsDate, changeFrequency: 'weekly' as const, priority: 0.7 })),
    { url: `${baseUrl}/buildings`, lastModified: buildingsDate, changeFrequency: 'weekly', priority: 0.7 },
    ...(buildings || []).map((b: any) => ({ url: `${baseUrl}/buildings/${b.slug}`, lastModified: toW3CDate(b.updatedAt), changeFrequency: 'monthly' as const, priority: 0.6 })),
    { url: `${baseUrl}/developers`, lastModified: developersDate, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/architects`, lastModified: projectsDate, changeFrequency: 'weekly', priority: 0.6 },
    ...(await allArchitects()).filter(hasProfile).map((a) => ({ url: `${baseUrl}/architects/${a.slug}`, lastModified: projectsDate, changeFrequency: 'weekly' as const, priority: 0.6 })),
    { url: `${baseUrl}/news`, lastModified: latestNewsDate, changeFrequency: 'daily', priority: 0.8 },
    ...newsMonths.map((m) => ({ url: `${baseUrl}/news/${m.slug}`, lastModified: m.updated, changeFrequency: 'weekly' as const, priority: 0.7 })),
    ...newsArticles.map((article) => ({ url: `${baseUrl}/news/${article.slug}`, lastModified: article.updatedAt, changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: `${baseUrl}/blog`, lastModified: blogDate, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/about`, lastModified: '2026-12-18', changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact-us`, lastModified: '2026-12-18', changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/terms`, lastModified: '2026-12-12', changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/privacy`, lastModified: '2026-12-12', changeFrequency: 'yearly', priority: 0.3 },
    ...(projects || []).map((p: any) => ({
      url: `${baseUrl}/properties/${p.slug}`,
      lastModified: atLeast(toW3CDate(p.updatedAt), '2026-12-27'),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    // Area pages change when the area or one of its listings changes; empty areas are left out
    ...(neighborhoods || []).filter((n: any) => (n.projects?.[0]?.count || 0) > 0).map((n: any) => ({
      url: `${baseUrl}/new-condos-${n.slug}`,
      lastModified: areaDate(n),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...blogPosts.map((bp: any) => ({
      url: `${baseUrl}/blog/${bp.slug}`,
      lastModified: toW3CDate(bp.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    // Developer pages that are noindex as thin (lib/developerIndex) are left out; joint-venture projects count toward each partner
    ...indexableDevelopers((developers || []) as any[]).map((d: any) => ({
      url: `${baseUrl}/developers/${d.slug}`,
      lastModified: toW3CDate(d.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
