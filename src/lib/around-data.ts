import { supabase } from '@/lib/supabase';
import { onHold } from '@/lib/on-hold';
import { constructionProjects, USE_LABEL } from '@/lib/construction';
import { SPOT } from '@/components/world/arch/placeProfiles';
import { completionInfo } from '@/lib/utils';
import type { SkylineTower } from '@/lib/skyline';
import { towersAround, type AroundInput, type AroundTower, type Stage } from './around';

const FLOOR_M = 3.5;
const STAGE: Record<string, Stage> = { UNDER_CONSTRUCTION: 'building', NEAR_COMPLETION: 'near' };

/** Towers planned or being built around a listing, measured from where each stands on the 3D map. */
export async function aroundListing(project: { slug: string; latitude: any; longitude: any; floors: number | null }, skyline: SkylineTower[]): Promise<{ towers: AroundTower[]; heightM: number }> {
  const heights: Record<string, number> = Object.fromEntries(skyline.map((s) => [s.slug, s.heightM]));
  const heightM = heights[project.slug] || (project.floors || 0) * FLOOR_M;
  if (!project.latitude || !project.longitude) return { towers: [], heightM };
  const at = (slug: string, lat: any, lng: any) => { const s = SPOT[slug]; return { lat: s ? s[0] : Number(lat), lng: s ? s[1] : Number(lng) }; };
  const { data } = await supabase.from('projects').select('slug, name, latitude, longitude, floors, status, estCompletion').neq('status', 'COMPLETED').not('latitude', 'is', null).not('longitude', 'is', null);
  const condos: AroundInput[] = ((data || []) as any[]).map((p) => ({
    slug: p.slug, name: p.name, href: `/properties/${p.slug}`, ...at(p.slug, p.latitude, p.longitude), topM: heights[p.slug] || (p.floors || 0) * FLOOR_M, floors: p.floors,
    stage: onHold(p) ? 'hold' : STAGE[p.status] || 'planned', kind: 'Condo', due: completionInfo(p.estCompletion, p.status).overdue ? null : p.estCompletion,
  }));
  const others: AroundInput[] = constructionProjects.filter((c) => c.status !== 'completed').map((c) => ({
    slug: 'c:' + c.slug, name: c.name, href: `/construction/${c.slug}`, lat: c.latitude, lng: c.longitude, topM: c.heightFt ? c.heightFt / 3.28084 : c.floors * FLOOR_M, floors: c.floors || null,
    stage: c.status === 'construction' ? 'building' : c.status === 'topped-out' ? 'near' : c.status === 'approved' ? 'planned' : 'proposed', kind: USE_LABEL[c.use], due: c.completion || null,
  }));
  return { towers: towersAround({ slug: project.slug, ...at(project.slug, project.latitude, project.longitude) }, [...condos, ...others]), heightM };
}
