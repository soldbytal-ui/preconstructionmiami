import { fitToFiled } from './fitFiled';
import { revised } from './revisions.js';

type Profile = { slug: string; latitude: number; longitude: number; [key: string]: any };
type FileRecord = Parameters<typeof fitToFiled>[1] & { slug?: string };

// The two maps and the listing turntable share the same dimensions. Waldorf
// already includes its full parcel, bearing and off-centre core.
export function resolveProfile(p: Profile, record?: FileRecord): Profile {
  const q = revised(p);
  // The county file here represents the entire master plan. The project
  // listing covers only the Proper building on that site.
  if (p.slug === 'midtown-park-residences-by-proper') return q;
  if (!record || p.slug === 'waldorf-astoria-residences-miami') return q;
  return fitToFiled(q, record, { baseOnly: p.slug === 'alchemy-wynwood-residences' });
}

export function mappedProfiles(
  profiles: Profile[],
  data: any,
  records: Record<string, FileRecord>,
  excluded: Record<string, unknown> = {},
) {
  const bySlug = new Map(Object.values(data.projects).map((p: any) => [p.slug, p]));
  const boxes = new Map<string, number[]>();
  for (const f of data.features) {
    const g = f.geometry,
      id = f.properties?.id;
    if (!id || !g) continue;
    const rings =
      g.type === 'Polygon'
        ? [g.coordinates[0]]
        : g.type === 'MultiPolygon'
          ? g.coordinates.map((c: number[][][]) => c[0])
          : [];
    const bbox = boxes.get(id) || [180, 90, -180, -90];
    for (const ring of rings)
      for (const [lng, lat] of ring) {
        bbox[0] = Math.min(bbox[0], lng);
        bbox[1] = Math.min(bbox[1], lat);
        bbox[2] = Math.max(bbox[2], lng);
        bbox[3] = Math.max(bbox[3], lat);
      }
    boxes.set(id, bbox);
  }
  return profiles.flatMap((p) => {
    const listing = bySlug.get(p.slug);
    if (!listing || excluded[listing.id]) return [];
    const id = listing.id,
      record = records[id];
    const model = resolveProfile(p, record);
    const q = { ...model, id, height: model.height, designSummary: model.designSummary };
    if (record || q.slug === 'waldorf-astoria-residences-miami') return [q];
    const b = boxes.get(id);
    if (b) {
      const lng = (b[0] + b[2]) / 2,
        lat = (b[1] + b[3]) / 2;
      if (Math.hypot((lng - listing.longitude) * 100200, (lat - listing.latitude) * 110900) < 150)
        return [{ ...q, longitude: lng, latitude: lat }];
    }
    return [{ ...q, longitude: listing.longitude, latitude: listing.latitude }];
  });
}
