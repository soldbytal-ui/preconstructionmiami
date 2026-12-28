/**
 * New towers around a listing: every unfinished condo project and every tower in data/construction.json within RADIUS_M,
 * with its direction, distance and height, so a buyer can see what may rise in front of a given floor.
 * Finished buildings are left out on purpose: they are already in today's view.
 */
export const RADIUS_M = 600;
export type Stage = 'proposed' | 'planned' | 'building' | 'near' | 'hold';
export type AroundInput = { slug: string; name: string; href: string; lat: number; lng: number; topM: number; floors: number | null; stage: Stage; kind: string; due?: string | null };
export type AroundTower = Omit<AroundInput, 'lat' | 'lng'> & { dist: number; bearing: number; x: number; y: number };

const DIRS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
export const direction = (deg: number) => DIRS[Math.round((((deg % 360) + 360) % 360) / 45) % 8];

/** Eye height on a floor; the same sum as "Stand on this floor" on the 3D map. */
export const eyeHeight = (heightM: number, floors: number, floor: number) => Math.min(heightM - 1.5, (heightM / Math.max(1, floors)) * (floor - 1) + 1.7);

export function towersAround(at: { slug: string; lat: number; lng: number }, all: AroundInput[], radius = RADIUS_M): AroundTower[] {
  const k = 111320 * Math.cos((at.lat * Math.PI) / 180), out: AroundTower[] = [], seen = new Set<string>();
  for (const { lat, lng, ...t } of all) {
    const x = (lng - at.lng) * k, y = (lat - at.lat) * 110574, dist = Math.hypot(x, y);
    if (t.slug === at.slug || dist > radius || seen.has(t.href) || !(t.topM > 0)) continue;
    seen.add(t.href);
    out.push({ ...t, dist: Math.round(dist), bearing: Math.round(((Math.atan2(x, y) * 180) / Math.PI + 360) % 360), x, y });
  }
  return out.sort((a, b) => a.dist - b.dist);
}

/** Nudges markers apart so their numbers stay readable; `gap` in metres. The middle is kept clear for the building itself. */
export function spread<T extends { x: number; y: number }>(items: T[], gap: number): T[] {
  const p = items.map((t) => ({ ...t }));
  for (let turn = 0; turn < 60; turn++) {
    let moved = false;
    const push = (dx: number, dy: number, need: number, i: number) => { const d = Math.hypot(dx, dy), a = d > 0.01 ? Math.atan2(dy, dx) : i * 2.4; return d >= need ? null : [Math.cos(a) * (need - d), Math.sin(a) * (need - d)]; };
    for (let i = 0; i < p.length; i++) {
      const c = push(p[i].x, p[i].y, gap * 1.2, i); if (c) { p[i].x += c[0]; p[i].y += c[1]; moved = true; }
      for (let j = i + 1; j < p.length; j++) {
        const v = push(p[j].x - p[i].x, p[j].y - p[i].y, gap, j); if (!v) continue;
        p[j].x += v[0] / 2; p[j].y += v[1] / 2; p[i].x -= v[0] / 2; p[i].y -= v[1] / 2; moved = true;
      }
    }
    if (!moved) break;
  }
  return p;
}

const list = (a: string[]) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const WORDS = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
export const word = (n: number) => WORDS[n] || String(n);

/** "From floor 30, five of the 12 would rise above you: three to the north and two to the west." */
export function sayAbove(towers: AroundTower[], eyeM: number, floor: number): string {
  const up = towers.filter((t) => t.topM > eyeM), n = towers.length;
  if (!up.length) return n === 1 ? `From floor ${floor}, it would not rise above you.` : `From floor ${floor}, none of the ${word(n)} would rise above you.`;
  const by = new Map<string, number>();
  for (const t of up) by.set(direction(t.bearing), (by.get(direction(t.bearing)) || 0) + 1);
  if (n === 1) return `From floor ${floor}, it would rise above you, to the ${direction(up[0].bearing)}.`;
  const parts = [...by].sort((a, b) => b[1] - a[1]).map(([d, c]) => `${word(c)} to the ${d}`);
  return `From floor ${floor}, ${up.length === n ? `all ${word(n)}` : `${word(up.length)} of the ${word(n)}`} would rise above you${up.length === 1 ? `, to the ${direction(up[0].bearing)}` : `: ${list(parts)}`}.`;
}
