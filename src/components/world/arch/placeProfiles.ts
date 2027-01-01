/**
 * Puts each tower profile where it belongs on the ground. Shared by the 3D map and the Realistic view, so a tower
 * stands in the same spot in both.
 */
import type { BuildingsData, MapProject } from '@/components/map/mapShared';
import { fitToFiled } from './fitFiled';

const SELF_STACKING = ['waldorf-astoria-residences-miami', 'alchemy-wynwood-residences'];     // the builder stacks and shifts these itself

// Hand-built towers whose spot was measured (street layout, aerial photo and the published aerial view), because the lot's middle is
// not where the tower stands
// LOFTY and The Standard share one site; LOFTY's model is drawn from the middle of the pair
export const SPOT: Record<string, [number, number]> = { 'ziggurat': [25.728547, -80.24392], 'the-lincoln-coconut-grove': [25.732652, -80.237239], 'sixth-and-rio': [26.117087, -80.137467], 'vita-at-grove-isle': [25.736312, -80.217882], '2200-brickell': [25.752783, -80.201043], 'seven-park': [25.977729, -80.145194], 'alina-residences': [26.347117, -80.08335], 'arte-surfside': [25.875853, -80.121089], 'villa-valencia': [25.747594, -80.265259], 'the-standard-residences-midtown': [25.806301, -80.193517], 'nomad-wynwood': [25.802341, -80.199994], 'onda-residences': [25.894006, -80.13227], 'faena-residences-miami': [25.769864, -80.194195], 'four-seasons-fort-lauderdale': [26.130125, -80.10438], 'ponce-park': [25.744452, -80.259075], 'seventeen-gables': [25.754855, -80.254368], 'parkside-brickell': [25.758832, -80.199012], 'bay-harbor-towers': [25.892178, -80.13077], '9900-west': [25.889431, -80.133709], 'palma-miami-beach': [25.855657, -80.124329], 'glass-house-boca-raton': [26.350117, -80.081861], 'the-residences-at-six-fisher-island': [25.763844, -80.140510], 'cassia-residences': [25.734342, -80.259882], 'bungalow-east-residences': [26.130274, -80.105578], 'ocean-house-surfside': [25.88204, -80.12157], 'the-ritz-carlton-residences-fort-lauderdale-beach': [26.130197, -80.109105], 'the-delmore-surfside': [25.8729, -80.120826], 'the-rider-residences': [25.803628, -80.193068], '7200-collins': [25.85695, -80.121003], 'raleigh-at-rosewood-residences': [25.793423, -80.128383], 'the-perigon': [25.832075, -80.120972], 'aman-residences-miami-beach': [25.808658, -80.1229], 'smart-brickell-iii': [25.765568, -80.198789], 'smart-brickell-ii': [25.765565, -80.19842], 'lofty-brickell': [25.767883, -80.195286], 'the-standard-residences-brickell': [25.767645, -80.1953], 'waldorf-astoria-pompano-beach': [26.220068, -80.09078], 'the-ritz-carlton-residences-pompano-beach': [26.217981, -80.091179], 'andare-residences-by-pininfarina': [26.119659, -80.13757], 'gaia-residences-hollywood': [26.014609, -80.14258], 'olara-west-palm-beach': [26.730445, -80.050248], 'oasis-hallandale': [25.984365, -80.13762], 'oasis-hallandale-east-tower': [25.984365, -80.136761], 'south-flagler-house': [26.701056, -80.051349], 'miami-design-residences': [25.813135, -80.194679], 'the-william-residences': [25.925545, -80.15899], 'shoma-bay': [25.847862, -80.147817], 'tula-residences': [25.85064, -80.160192], 'the-residences-at-shell-bay': [25.990565, -80.13007], 'the-st-regis-resort-residences-bahia-mar': [26.11299, -80.1065], 'ocean-terrace-residences': [25.859874, -80.12018], 'kempinski-residences-miami': [25.812929, -80.188838] };

export function placeProfiles(models: any[], data: BuildingsData, detail: Record<string, any>, filed: Record<string, any>): any[] {
  const bySlug: Record<string, MapProject> = {};
  for (const p of Object.values(data.projects)) bySlug[p.slug] = p;
  // Each model stands on the middle of the footprint we already draw for that project (when there is one close to
  // the listing's point), so it sits inside its own lot outline instead of beside it
  const box: Record<string, [number, number, number, number]> = {};
  for (const f of data.features as any[]) {
    const id = f.properties?.id;
    if (!id) continue;
    const bb = box[id] || (box[id] = [180, 90, -180, -90]);
    for (const r of outerRings(f.geometry)) for (const [x, y] of r) { if (x < bb[0]) bb[0] = x; if (y < bb[1]) bb[1] = y; if (x > bb[2]) bb[2] = x; if (y > bb[3]) bb[3] = y; }
  }
  const seat = (pr: MapProject) => {
    const own = { latitude: pr.latitude, longitude: pr.longitude }, bb = box[pr.id];
    if (!bb || bb[0] > bb[2]) return own;
    const lng = (bb[0] + bb[2]) / 2, lat = (bb[1] + bb[3]) / 2;
    return Math.hypot((lng - pr.longitude) * 100200, (lat - pr.latitude) * 110900) < 150 ? { latitude: lat, longitude: lng } : own;
  };
  return models.filter((m) => bySlug[m.slug] && !detail[bySlug[m.slug].id]).map((m) => {
    const id = bySlug[m.slug].id;
    const spot = SPOT[m.slug];
    if (filed[id]) return { ...fitToFiled(m, filed[id], { baseOnly: SELF_STACKING.includes(m.slug) }), id, ...(spot && { latitude: spot[0], longitude: spot[1] }) };
    return { ...m, id, ...(spot ? { latitude: spot[0], longitude: spot[1] } : seat(bySlug[m.slug])) };
  });
}

export function outerRings(g: any): number[][][] {
  return !g ? [] : g.type === 'Polygon' ? [g.coordinates[0]] : g.type === 'MultiPolygon' ? g.coordinates.map((c: number[][][]) => c[0]) : [];
}
