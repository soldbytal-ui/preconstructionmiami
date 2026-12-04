/**
 * Rail stations near a point, from the county open-data file the 3D map also draws (public/transit.json).
 * Distances are straight-line, and are labelled that way wherever they are shown.
 */
import transit from '../../public/transit.json';

export type NearStation = { name: string; system: 'Metrorail' | 'Metromover'; miles: number };

const STATIONS = (transit as any).features
  .filter((f: any) => f.geometry?.type === 'Point')
  .map((f: any) => ({
    name: f.properties.name as string,
    system: (f.properties.kind === 'metrorail-station' ? 'Metrorail' : 'Metromover') as NearStation['system'],
    lng: f.geometry.coordinates[0] as number,
    lat: f.geometry.coordinates[1] as number,
  }));

function miles(lat1: number, lng1: number, lat2: number, lng2: number) {
  const r = Math.PI / 180, dLat = (lat2 - lat1) * r, dLng = (lng2 - lng1) * r;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(dLng / 2) ** 2;
  return 3958.8 * 2 * Math.asin(Math.sqrt(a));
}

/** The nearest station of each system within `within` miles, nearest first. Empty when none is that close. */
export function stationsNear(lat?: number | null, lng?: number | null, within = 0.75): NearStation[] {
  if (typeof lat !== 'number' || typeof lng !== 'number' || !isFinite(lat) || !isFinite(lng)) return [];
  const best: Record<string, NearStation> = {};
  for (const s of STATIONS) {
    const d = miles(lat, lng, s.lat, s.lng);
    if (d <= within && (!best[s.system] || d < best[s.system].miles)) best[s.system] = { name: s.name, system: s.system, miles: d };
  }
  return Object.values(best).sort((a, b) => a.miles - b.miles);
}

/** "0.2 miles" or "about 500 feet" */
export function distanceText(mi: number) {
  if (mi < 0.1) return `about ${Math.max(100, Math.round((mi * 5280) / 100) * 100)} feet`;
  return `${mi.toFixed(1)} miles`;
}
