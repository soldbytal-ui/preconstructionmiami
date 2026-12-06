import { allArchitects, hasProfile } from '@/lib/architects';
export const revalidate = 3600;

import { MetadataRoute } from 'next';
import { supabase } from '@/lib/supabase';
import { allRows, isRegisterOnly } from '@/lib/buildings';

// Normalize Supabase timestamps to valid W3C Datetime (YYYY-MM-DD)
function toW3CDate(dateStr: string | null | undefined): string {
  if (!dateStr) return new Date().toISOString().split('T')[0];
  const d = new Date(dateStr.endsWith('Z') ? dateStr : dateStr + 'Z');
  return isNaN(d.getTime()) ? new Date().toISOString().split('T')[0] : d.toISOString().split('T')[0];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://preconstructionmiami.net';
  const today = new Date().toISOString().split('T')[0];

  const [{ data: projects }, { data: neighborhoods }, { data: blogPosts }, { data: developers }] = await Promise.all([
    supabase.from('projects').select('slug, updatedAt'),
    supabase.from('neighborhoods').select('slug, updatedAt, projects(count)'),
    supabase.from('blog_posts').select('slug, updatedAt').not('publishedAt', 'is', null),
    supabase.from('developers').select('slug, updatedAt, projects(count), buildings(count)'),
  ]);
  // Building profiles made only from the state register stay out until they carry listings or a confirmed fact
  const allBuildings = await allRows<any>((from, to) => supabase.from('buildings').select('id, slug, updatedAt, sources, floors, heightM, yearBuilt, mainImageUrl, developerId').order('id').range(from, to));
  const listed = new Set((await allRows<any>((from, to) => supabase.from('idx_listings').select('buildingId').range(from, to), 20000)).map((r) => r.buildingId));
  const buildings = allBuildings.filter((b) => !isRegisterOnly(b) || listed.has(b.id));

  return [
    { url: baseUrl, lastModified: today, changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/new-condos`, lastModified: today, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/miami-3d`, lastModified: today, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/areas`, lastModified: today, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/preconstruction-3d`, lastModified: today, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/tallest-buildings`, lastModified: today, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/miami-condos-that-allow-airbnb`, lastModified: today, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/miami-condo-pipeline`, lastModified: today, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/buildings`, lastModified: today, changeFrequency: 'weekly', priority: 0.7 },
    ...(buildings || []).map((b: any) => ({ url: `${baseUrl}/buildings/${b.slug}`, lastModified: toW3CDate(b.updatedAt), changeFrequency: 'monthly' as const, priority: 0.6 })),
    { url: `${baseUrl}/developers`, lastModified: today, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/architects`, lastModified: today, changeFrequency: 'weekly', priority: 0.6 },
    ...(await allArchitects()).filter(hasProfile).map((a) => ({ url: `${baseUrl}/architects/${a.slug}`, lastModified: today, changeFrequency: 'weekly' as const, priority: 0.6 })),
    { url: `${baseUrl}/blog`, lastModified: today, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/about`, lastModified: today, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact-us`, lastModified: today, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/terms`, lastModified: today, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/privacy`, lastModified: today, changeFrequency: 'yearly', priority: 0.3 },
    ...(projects || []).map((p: any) => ({
      url: `${baseUrl}/properties/${p.slug}`,
      lastModified: toW3CDate(p.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    // Area pages are rebuilt from live listings, so they are current as of today; empty areas are left out
    ...(neighborhoods || []).filter((n: any) => (n.projects?.[0]?.count || 0) > 0).map((n: any) => ({
      url: `${baseUrl}/new-condos-${n.slug}`,
      lastModified: today,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...(blogPosts || []).map((bp: any) => ({
      url: `${baseUrl}/blog/${bp.slug}`,
      lastModified: toW3CDate(bp.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    // Developer pages with no listed projects are left out: there is nothing on them to rank
    ...(developers || []).filter((d: any) => (d.projects?.[0]?.count || 0) + (d.buildings?.[0]?.count || 0) > 0).map((d: any) => ({
      url: `${baseUrl}/developers/${d.slug}`,
      lastModified: toW3CDate(d.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
