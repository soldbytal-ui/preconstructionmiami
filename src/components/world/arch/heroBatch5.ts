// @ts-nocheck
// Fifth batch of hand-built towers: EDITION Residences Edgewater, Legacy at Miami Worldcenter, LILLI, Edge House and Jean-Georges
// Miami Tropic. Worked out from the architects' and developers' published renderings and, where filed, the outlines on record with
// the county; heights and storeys come from our listing data. Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import * as THREE from 'three';
import { nb, rrect, grow, ccw, wall, lid, sweep, beam, box, palm, shrub, quad, assemble, type Pt, type Buf } from './heroSurface';
import { std, common, glazing, sheet, skyward } from './heroFive';
import { flatEdge, round, floors, cap, greens } from './heroBatch3';

type V = [number, number, number];
export const buffers = (...k: string[]) => Object.fromEntries(['glass', 'edge', 'under', 'rail', 'glow', 'leaf', 'trunk', 'deck', 'roof', 'pool', ...k].map((n) => [n, nb()])) as Record<string, Buf>;
/** A flat strip through points: `w` across (along `side`), `d` thick. */
export const strip = (b: Buf, P: V[], w: number, d: number, side: V) => { for (let i = 0; i + 1 < P.length; i++) beam(b, P[i], P[i + 1], w, d, side); };
/** Slats round a plan, `gap` metres apart; `mat(i)` names the material of each. */
export const slats = (B, pts: Pt[], y0: number, y1: (i: number) => number, gap: number, w: number, mat: (i: number) => string) => {
  let n = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), m = Math.max(1, Math.round(L / gap)), s: V = [(q[0] - p[0]) / L, 0, (q[1] - p[1]) / L]; for (let k = 0; k < m; k++, n++) { const t = (k + 0.5) / m, x = p[0] + (q[0] - p[0]) * t, z = p[1] + (q[1] - p[1]) * t; beam(B[mat(n)], [x, y0, z], [x, y1(n), z], w, 0.55, s); } }
};

/* Edge House Miami (Kobi Karp). A broad face that bows gently inward to a sharp corner on one side, with a great dark bite taken out
 * of it from the other side: its edge steps out floor by floor to the middle of the tower and back again, and wraps the corner.
 * The tower stands on columns over a garden, on a base of bronze and gold slats; a slatted screen hides the plant on the roof. */
export function createEdgeHouse({ night = false, lite = false } = {}) {
  const H = 189.3, R = 182.9, POD = 30.5, BASE = 38, N = 44, F = (R - 3.4 - BASE) / N, D = -15, M = {
    ...common(night), glass: glazing(night, { top: '#3d4a52', bottom: '#a99f8c', mullion: '#c9bda6', seed: 241 }), bite: glazing(night, { top: '#2f383f', bottom: '#7f8789', mullion: '#262c31', seed: 242 }), edge: std({ color: 0xe9dfce, roughness: 0.5 }), dim: std({ color: 0x857d71, roughness: 0.6 }), under: std({ color: 0xb7a78e, roughness: 0.8 }), crown: std({ color: 0xf0d9ae, roughness: 0.5, emissive: 0xffc27a, emissiveIntensity: night ? 1.1 : 0.12 }),
    gold: std({ color: 0xe2c48c, metalness: 0.25, roughness: 0.42 }), bronze: std({ color: 0xa88a5e, metalness: 0.25, roughness: 0.5 }), dark: std({ color: 0x6a5c45, metalness: 0.3, roughness: 0.6 }), stone: std({ color: 0xd5cdbf, roughness: 0.8 }),
  };
  const B = buffers('bite', 'dim', 'crown', 'gold', 'bronze', 'dark', 'stone'), face = (x) => 9.5 + 7.5 * (Math.max(0, x + 25) / 50) ** 2.1;
  // where the bite ends on the front, as a distance along it
  const bite = (y) => { const t = (y - BASE) / (R - BASE), u = (t - 0.5) / 0.5; return Math.abs(u) > 0.97 ? -25 : -25 + 37 * (1 - Math.abs(u) ** 2.2) ** 0.8; };
  const seg = lite ? 9 : 16, corner = (dx, dz): Pt[] => Array.from({ length: lite ? 3 : 6 }, (_, i) => { const a = (i / (lite ? 2 : 5)) * Math.PI / 2, r = 3.6; return [-25 + r - r * Math.sin(a) + dx, 9.5 - r + r * Math.cos(a) + dz] as Pt; });
  const front = (x0, x1, d): Pt[] => Array.from({ length: seg + 1 }, (_, i) => { const x = x1 + ((x0 - x1) * i) / seg; return [x, face(x) - d] as Pt; });
  const back: Pt[] = [[-25, D + 2.5], [-22.5, D], [21, D], [23.2, D + 2]], plan = () => [...front(-21.4, 25, 0), ...corner(0, 0), ...back];
  const step = lite ? 2 : 1, prof: Pt[] = lite ? [[0, 0], [0, 1.3]] : [[-0.4, 0], [0, 0.12], [0, 1], [-0.3, 1.15]];
  const P = ccw(plan()), G = grow(P, -1.9);
  for (let f = 0; f < N; f += step) { const y = BASE + f * F, Y = Math.min(BASE + N * F, y + F * step), e = bite(y + F / 2); sweep(B.edge, P, y - 0.4, prof); wall(B.glass, G, y, Y, { tileH: F * 8, tileW: 20 }); if (!lite) { lid(B.under, grow(P, -0.35), y - 0.38, false); lid(B.edge, grow(P, -0.35), y + 0.6); wall(B.rail, grow(P, -0.3), y + 0.7, y + 1.7); }
    if (e < -22) continue;      // inside the bite the balconies are dark glass: a skin drawn just proud of the pale slab edge
    const S: Pt[] = [...front(-21.4, e, -0.18), ...corner(-0.18, 0.18), [-25.18, D + 2.5]], y0 = y - 0.12, y1 = Y - 0.62; let s = 0;
    for (let i = 0; i + 1 < S.length; i++) { const a = S[i], b = S[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n: V = [-(a[1] - b[1]) / L, 0, (a[0] - b[0]) / L]; quad(B.bite, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], n, n, n, n, [s / 20, f / 8], [(s + L) / 20, f / 8], [(s + L) / 20, (f + step) / 8], [s / 20, (f + step) / 8]); s += L; quad(B.dim, [a[0], y1, a[1]], [b[0], y1, b[1]], [b[0], y1 + 0.5, b[1]], [a[0], y1 + 0.5, a[1]], n, n, n, n); }
    box(B.dim, e, y0, face(e) - 0.8, 0.5, y1 - y0, 2.6);
  }
  wall(B.crown, G, R - 3.4, R); sweep(B.edge, grow(P, 0.9), R - 1, [[-3, 0], [0, 0.3], [0, 1.2], [-0.4, 1.4]]); lid(B.crown, grow(P, 0.4), R - 0.95, false); lid(B.roof, grow(P, 0.6), R + 0.4);
  const top = rrect(33, 15, 2, 2, -1, -4), mat = (i) => ['gold', 'bronze', 'gold', 'dark', 'stone', 'bronze', 'gold'][(i * 5 + ((i * i) % 7)) % 7]; wall(B.dark, grow(top, -0.6), R, H - 0.8); lid(B.roof, grow(top, -0.6), H - 0.8); slats(B, top, R + 0.3, () => H, lite ? 2.2 : 1, lite ? 1.5 : 0.5, mat);
  // columns, garden and pool under the tower, then the slatted base
  for (const [x, z] of [[-19, 6], [-8, 7], [4, 8], [16, 11], [-19, -10], [-6, -11], [8, -11], [19, -10]]) box(B.stone, x, POD, z, 1.7, BASE - POD, 1.7); wall(B.glow, rrect(34, 14, 2, 3, 0, -2), POD, BASE - 0.4); lid(B.under, P, BASE - 0.45, false);
  const pod = rrect(63, 47, 6, lite ? 3 : 7); wall(B.dark, grow(pod, -0.8), 5.5, POD); wall(B.stone, grow(pod, -2.5), 0, 5.6); wall(B.glow, rrect(30, 1, 0.3, 1, -10, 21.8), 0.4, 4.6); lid(B.under, pod, 5.5, false); lid(B.deck, pod, POD + 0.2); sweep(B.edge, grow(pod, 0.2), POD - 0.4, flatEdge(0.9)); slats(B, pod, 5, (i) => POD - 0.5 - (i % 3) * 0.15, lite ? 2.4 : 0.95, lite ? 1.6 : 0.5, mat);
  box(B.pool, 8, POD + 0.2, 19, 30, 0.25, 3.6); greens(B, grow(pod, -3), POD + 0.2, 1.2, lite); greens(B, grow(pod, 4), 0, 1.6, lite); return assemble(B, M, skyward(H));
}

/* Legacy at Miami Worldcenter (Kobi Karp). A pale glass slab with small balconies stepping up its face; near one corner a dark blue
 * blade runs from the street to a spire. Most of the way up a pool deck juts out to the side, and over it a quarter-barrel of
 * glass curves up to the blade. The broad base has a lattice screen at one end and a planted wall at the other. */
export function createLegacy({ night = false, lite = false } = {}) {
  const H = 195.1, POD = 36.6, DECK = 149, TOP = 181, F = 3.55, M = {
    ...common(night), glass: glazing(night, { top: '#7d97aa', bottom: '#cfdbe2', mullion: '#e8ecee', seed: 251 }), clear: sheet(night, { top: '#8fabc0', bottom: '#d5e2ea', bays: 10, seed: 252 }), edge: std({ color: 0xe6eaec, metalness: 0.1, roughness: 0.45 }), under: std({ color: 0xaeb4b8, roughness: 0.8 }), blade: sheet(night, { top: '#16283c', bottom: '#35587a', bays: 8, seed: 253 }), white: std({ color: 0xf1f3f3, metalness: 0.15, roughness: 0.38 }),
    vault: std({ color: 0xcfe2ec, metalness: 0.35, roughness: 0.08, transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.5, emissive: night ? 0x54616b : 0 }), warm: glazing(night, { top: '#a88f72', bottom: '#f0d6ae', mullion: '#d9cbb6', seed: 254, lit: night ? 0.6 : 0.2 }), hedge: std({ color: 0x4f7f38, roughness: 0.95 }), dark: std({ color: 0x55595c, roughness: 0.7 }),
  };
  const B = buffers('clear', 'blade', 'white', 'vault', 'warm', 'hedge', 'dark'), main = rrect(24, 30, 0.8, 1, -3, 0);
  floors(B, { plan: () => main, y0: POD + 5, y1: DECK, F, lite, back: 1.1, tileW: 18 }); wall(B.glow, grow(main, -2), POD, POD + 5); lid(B.under, main, POD + 4.7, false);
  // the narrow side beyond the blade, with long ledges, carries on above the deck
  const side = (y) => rrect(6, 27, 0.6, 1, y > 165 ? 11.6 : 12.4, -0.5); floors(B, { plan: side, y0: POD + 5, y1: 172, F, lite, back: 0.9, tileW: 14 }); cap(B, side(170), 172, 0.2); const upper = rrect(9, 26, 0.6, 1, 5.5, -1); floors(B, { plan: () => upper, y0: DECK, y1: 176, F, lite, back: 0.5, tileW: 14, rail: false }); cap(B, upper, 176, 0.3); wall(B.clear, rrect(8, 17, 0.5, 1, 7, -4), 176, TOP); lid(B.roof, rrect(8, 17, 0.5, 1, 7, -4), TOP);
  // balconies and the bay of stepped glass on the front, repeated on the back
  for (const s of [1, -1]) { for (let i = 0, y = POD + 5; y < DECK - F; i++, y += F) { const z = 15 * s;
      if (y > 62 && (!lite || i % 2)) for (const x of [-9.6, -5.4]) { const q = x + (i % 2 ? 0.9 : -0.9); box(B.edge, q, y - 0.25, z + 0.7 * s, 3, 0.4, 1.9); box(B.white, q, y + 0.2, z + 1.55 * s, 3, 0.85, 0.12); }
    }
    for (const [y0, y1, d, x, w] of [[42, 66, 2.2, 3, 11], [66, 88, 1.2, 2, 9], [88, 120, 2.4, 3.6, 8], [120, DECK, 1.4, 2.6, 10]]) { const P = rrect(w, d * 2, 0.3, 1, x, 15 * s); wall(B.clear, P, y0, y1 - 0.6, { tileW: 14, tileH: F * 8 }); sweep(B.white, P, y1 - 0.6, flatEdge(0.6)); lid(B.white, P, y1); lid(B.under, P, y0, false); if (!lite) for (let y = y0 + F; y < y1 - 1; y += F) sweep(B.edge, P, y, flatEdge(0.22)); }
    // the blade
    const tip = s > 0 ? 183 : 172.5, bl = rrect(3.6, 2.6, 0.2, 1, 9.2, 15.6 * s); wall(B.blade, bl, s > 0 ? 0 : POD, tip, { tileW: 10 }); for (const x of [7.3, 9.2, 11.1]) box(B.white, x, s > 0 ? 0 : POD, 17 * s, x === 9.2 ? 0.25 : 0.55, tip + 0.4 - (s > 0 ? 0 : POD), 0.5); lid(B.white, bl, tip + 0.1); }
  beam(B.white, [9.2, 176, 15.2], [9.2, 188, 15.2], 1.5, 1.5); beam(B.white, [9.2, 187, 15.2], [9.2, H, 15.2], 0.7, 0.7); box(B.glow, 9.2, H - 0.8, 15.2, 0.9, 0.9, 0.9);
  // the pool deck and the glass quarter-barrel over it
  const dk = rrect(29, 34, 2.5, lite ? 2 : 5, -6.5, 0); sweep(B.white, dk, DECK - 1, [[-3, 0], [0, 1.2], [0, 2.1], [-0.4, 2.3]]); lid(B.white, dk, DECK - 0.95, false); lid(B.deck, dk, DECK + 1.2); wall(B.rail, grow(dk, -0.3), DECK + 1.2, DECK + 2.6); box(B.pool, -18.6, DECK + 1.2, 0, 3.2, 0.3, 24);
  const q = lite ? 7 : 14, at = (i, z): V => { const a = (i / q) * Math.PI / 2; return [4 - 17.5 * Math.cos(a), DECK + 1.2 + 29.5 * Math.sin(a), z]; };
  for (let i = 0; i < q; i++) { const n = (k): V => { const a = (k / q) * Math.PI / 2; return [-Math.cos(a), Math.sin(a), 0]; }; quad(B.vault, at(i, -13), at(i, 13), at(i + 1, 13), at(i + 1, -13), n(i), n(i), n(i + 1), n(i + 1)); for (const s of [1, -1]) { const m: V = [0, 0, s], a = at(i, 13 * s), b = at(i + 1, 13 * s); quad(B.vault, a, b, [4, b[1], b[2]], [4, a[1], a[2]], m, m, m, m); if (i % 2) strip(B.white, [a, [4, a[1], a[2]]], 0.22, 0.22, [0, 0, 1]); } if (i % 2 === 0) strip(B.white, [at(i, -13), at(i, 13)], 0.25, 0.25, [0, 1, 0]); }
  for (const z of lite ? [-13, 0, 13] : [-13, -8.7, -4.3, 0, 4.3, 8.7, 13]) strip(B.white, Array.from({ length: q + 1 }, (_, i) => at(i, z)), Math.abs(z) > 12 ? 0.9 : 0.4, 0.5, [0, 0, 1]); if (!lite) for (const x of [-9, -4, 0]) for (const s of [1, -1]) box(B.white, x, DECK + 1.2, 13 * s, 0.25, 29.5 * Math.sqrt(Math.max(0, 1 - ((4 - x) / 17.5) ** 2)), 0.25); greens(B, [[-15, 13], [-15, 6], [-15, -6], [-15, -13], [-4, 14.5]], DECK + 1.2, 0.8, lite);
  // the base: hospital and shops, stretching back and to the left of the tower
  const pod = ccw([[-74, 38], [9, 38], [13, 36.5], [15, 33], [15, -61], [-40, -61], [-40, -22], [-74, -22]] as Pt[]); wall(B.glow, grow(pod, -2.4), 0, 6.4); wall(B.warm, grow(pod, -1.4), 6, POD, { tileH: 5 * 8, tileW: 30 }); for (const y of [6, 16, 26, POD - 1.4]) sweep(B.white, pod, y, [[-1.6, 0], [0, 0.2], [0, 1.5], [-0.4, 1.7]]); lid(B.deck, pod, POD); if (!lite) for (let i = 0; i < 20; i++) box(B.dark, -40 + i * 2.6, 7, 36.9, 0.3, 28, 0.3);
  box(B.white, -58.5, 7, 37.9, 27, 27.5, 0.7); box(B.dark, -58.5, 9, 38.2, 24, 23.5, 0.5); const k = lite ? 5 : 11; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) { const x = -70 + (24 * i) / k, y = 9 + (23.5 * j) / k, a = 24 / k, b = 23.5 / k, s = (i * 3 + j * 5) % 4; const P: V[] = s === 0 ? [[x, y, 38.6], [x + a, y + b, 38.6]] : s === 1 ? [[x + a, y, 38.6], [x, y + b, 38.6]] : s === 2 ? [[x, y, 38.6], [x + a / 2, y + b, 38.6], [x + a, y, 38.6]] : [[x, y + b, 38.6], [x + a, y + b / 2, 38.6], [x, y, 38.6]]; strip(B.white, P, 0.4, 0.4, [0, 0, 1]); }
  box(B.white, 15.2, 7, 18, 0.7, 27.5, 22); box(B.hedge, 15.6, 8.5, 18, 0.6, 24.5, 19); box(B.white, 15.2, 7, -20, 0.7, 27.5, 30); greens(B, grow(pod, -3), POD, 1.4, lite); if (!lite) for (let i = 0; i < 13; i++) palm(B.leaf, B.trunk, -72 + i * 7, 0, 43 + (i % 2) * 2, 9 + (i % 3), i); return assemble(B, M, skyward(H));
}

/* LILLI Miami Edgewater (Adrian Smith + Gordon Gill). One slender tower whose four sides draw in softly between full, rounded corners,
 * wrapped in champagne-coloured balcony bands. It meets the ground in clear glass and curved canopies, beside a low fluted block,
 * and ends in a glass screen round the roof. */
export function createLilli({ night = false, lite = false } = {}) {
  const H = 193.9, R = 185.5, N = 52, BASE = 14.5, F = (R - BASE) / N, A = 13.6, C = 17.8, n = lite ? 32 : 64, M = {
    ...common(night), glass: glazing(night, { top: '#86a7ba', bottom: '#e0e9e8', mullion: '#d8cbb2', seed: 261 }), edge: std({ color: 0xe3cfab, metalness: 0.2, roughness: 0.4 }), under: std({ color: 0xcdb48a, roughness: 0.7 }), flute: std({ color: 0xeadfca, roughness: 0.6 }), gap: std({ color: 0xa89a82, roughness: 0.85 }), screen: std({ color: 0xc8dde6, metalness: 0.4, roughness: 0.08, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.4 }), box: std({ color: 0xc9c6bd, roughness: 0.7 }),
  };
  const B = buffers('flute', 'gap', 'screen', 'box'), dip = (v, w) => Math.exp(-((v / w) ** 4)), P = ccw(round(A, C, 5.5, n).map(([x, z]) => [x * (1 - (x > 0 ? 0.1 : 0.055) * dip(z - 1, 8.5)), z * (1 - 0.04 * dip(x, 6.5))] as Pt)), prof: Pt[] = lite ? [[0, 0], [0, 1]] : [[-0.7, 0], [-0.1, 0.1], [0, 0.35], [-0.1, 0.6], [-0.6, 0.72]];
  floors(B, { plan: () => P, y0: BASE, y1: R, F, lite, back: 1.5, tileW: 20, prof }); lid(B.under, P, BASE - 0.36, false); sweep(B.edge, grow(P, 0.5), R - 0.4, [[-1, 0], [0, 0.3], [0, 1], [-0.6, 1.3]]); lid(B.roof, grow(P, 0.2), R + 0.7);
  wall(B.screen, grow(P, -1.6), R + 0.7, H - 2.2); sweep(B.edge, grow(P, -1.5), H - 2.4, flatEdge(0.35)); for (const [x, z, w, d, h] of [[-3, -7, 13, 11, H - R - 1], [3, 5, 11, 8, H - R - 2.4]]) { wall(B.screen, rrect(w + 1.4, d + 1.4, 1.5, 3, x, z), R + 0.7, R + h + 1); box(B.box, x, R + 0.6, z, w, h - 0.8, d); }
  // clear-glass foot with two waves of canopy
  const foot = grow(P, -2.6); wall(B.glass, foot, 0.4, BASE - 0.4, { tileH: 32, tileW: 20 }); wall(B.glow, grow(P, -4), 0.4, 4.8); for (const [y, g] of [[4.9, 0.8], [9.6, -0.6]]) { const Q = grow(P, g); sweep(B.edge, Q, y, lite ? flatEdge(0.9) : prof); lid(B.under, grow(Q, -0.6), y + 0.03, false); lid(B.edge, grow(Q, -0.6), y + 0.9); }
  // the fluted block behind, toward the street
  const pod = rrect(29.5, 36, 4, lite ? 3 : 6, 0, -34); wall(B.gap, grow(pod, -0.5), 0, 14.4); slats(B, pod, 0, () => 14.6, lite ? 2 : 0.9, lite ? 1.2 : 0.48, () => 'flute'); sweep(B.edge, grow(pod, 0.3), 14.2, flatEdge(0.8)); lid(B.deck, grow(pod, 0.2), 14.95); wall(B.rail, grow(pod, -0.4), 15, 16.2); box(B.pool, 0, 14.95, -34, 8, 0.3, 20); greens(B, grow(pod, -3), 15, 1, lite);
  const lawn = rrect(31, 14, 3, 3, 0, 27); lid(B.leaf, lawn, 0.25); greens(B, grow(lawn, -1.5).concat([[-17, 14], [-17, 4], [-17, -6], [17, 10], [17, 0], [17, -10]]), 0.2, 1.7, lite); return assemble(B, M, skyward(H));
}

/* EDITION Residences, Edgewater (Arquitectonica). A half-moon in plan: the straight side is all balconies toward the bay, the other
 * sweeps round in one skin of silver-blue glass. The skin rises above the roof and slopes up toward the bay; low down at one end
 * a white C-shaped frame holds the amenity terrace. */
export function createEditionEdgewater({ night = false, lite = false } = {}) {
  const H = 197.8, R = 188.5, N = 54, BASE = 8.5, F = (R - BASE) / N, W = 30, Z = 12.5, D = 25.1, m = lite ? 22 : 46, M = {
    ...common(night), skin: sheet(night, { top: '#86a2bd', bottom: '#cddcea', bays: 14, seed: 271, lineH: 0.12, line: 'rgba(214,226,236,.55)' }, { side: THREE.DoubleSide }), glass: glazing(night, { top: '#22303e', bottom: '#71889b', mullion: '#c6ced4', seed: 272 }), edge: std({ color: 0xf0f2f2, metalness: 0.1, roughness: 0.42 }), under: std({ color: 0xb9bdbf, roughness: 0.8 }), white: std({ color: 0xffffff, roughness: 0.3, emissive: 0xffffff, emissiveIntensity: night ? 1.1 : 0.18 }), wood: std({ color: 0x93715a, roughness: 0.6 }), hedge: std({ color: 0x5c8a49, roughness: 0.95 }), conc: std({ color: 0xcfd2d1, roughness: 0.85 }),
  };
  // front corner to front corner round the curved side
  const B = buffers('skin', 'white', 'wood', 'hedge', 'conc'), C: Pt[] = Array.from({ length: m + 1 }, (_, i) => { const a = (i / m) * Math.PI, c = Math.cos(a), s = Math.sin(a), k = (Math.abs(c) ** 2.35 + s ** 2.35) ** (-1 / 2.35); return [-W * c * k, Z - D * s * k] as Pt; }), P = ccw(C);
  wall(B.skin, P, BASE, R, { tileW: 24, tileH: F * 8, v0: BASE, pick: (nx, nz) => nz < 0.95 });
  // crown: the same skin, its top edge climbing toward the bay
  const top = (z) => H - 6.4 * ((Z - z) / D); let s = 0; for (let i = 0; i < C.length; i++) { const a = C[i], b = C[(i + 1) % C.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: V = [(b[1] - a[1]) / L, 0, -(b[0] - a[0]) / L].map((v) => v * (i === C.length - 1 ? -1 : 1)) as V, out: V = i === C.length - 1 ? [0, 0, 1] : (n[0] * a[0] + n[2] * (a[1] - 0) >= 0 ? n : [-n[0], 0, -n[2]]); quad(B.skin, [a[0], R, a[1]], [b[0], R, b[1]], [b[0], top(b[1]), b[1]], [a[0], top(a[1]), a[1]], out, out, out, out, [s / 24, 0], [(s + L) / 24, 0], [(s + L) / 24, 0.3], [s / 24, 0.3]); beam(B.edge, [a[0], top(a[1]), a[1]], [b[0], top(b[1]), b[1]], 0.6, 0.35, [0, 1, 0]); s += L; } lid(B.roof, P, R + 0.3);
  // the bay side: balconies the whole width, broken by two slim bays
  wall(B.glass, rrect(2 * W - 1.2, 3, 0.2, 1, 0, Z - 1.4), BASE, R, { tileH: F * 8, tileW: 22, v0: BASE, pick: (nx, nz) => nz > 0.9 });
  for (let f = 0; f <= N; f += lite ? 2 : 1) { const y = BASE + f * F, t = lite ? 0.8 : 0.5, S = rrect(2 * W + 0.6, 3.4, 1.3, lite ? 1 : 4, 0, Z + 1); sweep(B.edge, S, y - 0.2, flatEdge(t)); lid(B.edge, S, y - 0.2 + t); lid(B.under, S, y - 0.2, false); if (!lite) wall(B.rail, grow(S, -0.15), y + 0.3, y + 1.4, { pick: (nx, nz) => nz > -0.9 }); } for (const x of [-W + 0.4, -10, 10, W - 0.4]) box(B.edge, x, BASE, Z + 0.8, 0.45, R - BASE, 2);
  // the white frame at the south end
  const cy0 = BASE + 5 * F, cy1 = cy0 + 2.6 * F, near = C.slice(0, Math.round(m * 0.24)).map(([x, z]) => { const l = Math.hypot(x, z - 2); return [x * (1 + 0.9 / l), z + ((z - 2) / l) * 0.9] as Pt; }), path = (y): V[] => [[-W + 5, y, Z + 3.6], [-W - 0.9, y, Z + 3.6], ...near.map(([x, z]) => [x, y, z] as V)], a = path(cy0), b = path(cy1), e = a[a.length - 1], g = b[b.length - 1]; for (const Q of [a, b]) strip(B.white, Q, 0.8, 1.1, [0, 1, 0]); beam(B.white, e, g, 1.1, 0.8, [0, 0, 1]);
  // lobby, gardens and pool; the garage stands behind, toward the avenue, behind a planted screen
  const inn = grow(P, -2); wall(B.glow, inn, 0.3, BASE); lid(B.under, P, BASE - 0.02, false); sweep(B.edge, grow(P, 1), BASE - 1, flatEdge(1)); slats(B, inn, 0.3, () => BASE - 1, lite ? 5 : 2.2, 0.5, () => 'wood');
  const gar = rrect(37, 76.9, 2, 2, 10, -67); wall(B.conc, grow(gar, -1), 0, 38.7); lid(B.deck, gar, 38.7); for (let y = 7; y < 38; y += 3.9) sweep(B.edge, gar, y, flatEdge(0.7)); slats(B, gar, 7, () => 37.6, lite ? 7 : 3.4, lite ? 3 : 1.5, (i) => (i % 3 === 1 ? 'edge' : 'hedge')); sweep(B.edge, gar, 38, flatEdge(1)); wall(B.glow, grow(gar, -0.8), 0.3, 6); greens(B, grow(gar, -4), 38.9, 1.3, lite);
  const yard = rrect(78, 26, 4, 3, -4, 24); lid(B.leaf, yard, 0.2); box(B.pool, -44, 0.3, 2, 7, 0.3, 20); greens(B, grow(yard, -3).concat([[-37, -14], [-37, -8], [38, 6], [38, -4]]), 0.2, 1.7, lite); return assemble(B, M, skyward(H));
}

/* Jean-Georges Miami Tropic Residences (Arquitectonica). Two white frames side by side with a dark glass slot between them: the wide one
 * has a rounded shoulder from which a thin white roof climbs past the slot to a point, over a row of tall fins; the narrow one is
 * a little lower and rounded at both shoulders. Blue glass balconies with planting run across both. */
export function createMiamiTropic({ night = false, lite = false } = {}) {
  const H = 182.3, POD = 27, BASE = 33, N = 40, TL = 166.4, F = (TL - BASE) / N, W = 33.6, Z = 21, M = {
    ...common(night), rail: std({ color: 0x7fb4dc, metalness: 0.3, roughness: 0.08, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide }), glass: glazing(night, { top: '#3f5c74', bottom: '#b4c9d6', mullion: '#e2e7ea', seed: 281 }), slot: sheet(night, { top: '#1f3a55', bottom: '#5a83a6', bays: 6, seed: 282 }), edge: std({ color: 0xf4f4f1, roughness: 0.42 }), white: std({ color: 0xfbfbf8, roughness: 0.38 }), under: std({ color: 0xc6c8c7, roughness: 0.8 }), fin: std({ color: 0x7c848b, metalness: 0.25, roughness: 0.5 }), warm: glazing(night, { top: '#8d7a62', bottom: '#dcc7a4', mullion: '#f1ece2', seed: 283, lit: night ? 0.5 : 0.12 }), screen: std({ color: 0xe6dfd1, roughness: 0.6 }),
  };
  const B = buffers('slot', 'white', 'fin', 'warm', 'screen'), L0 = -W + 0.9, L1 = 8.6, S1 = 13.8, R1 = W - 0.9, TR = TL + 1.2;
  const slab = (x0, x1, y1) => { const P = rrect(x1 - x0, 2 * Z, 0.5, 1, (x0 + x1) / 2, 0); floors(B, { plan: () => P, y0: BASE, y1, F, lite, back: 2.4, tileW: 20, prof: [[-0.3, 0], [0, 0.05], [0, 0.55], [-0.3, 0.6]] }); lid(B.under, P, BASE - 0.36, false); lid(B.edge, P, y1); };
  slab(L0, L1, TL); slab(S1, R1, TL); wall(B.slot, rrect(S1 - L1 + 3, 2 * Z - 5, 0.3, 1, (L1 + S1) / 2, 0), POD, TL + 9, { tileW: 9, tileH: F * 8 }); lid(B.roof, rrect(S1 - L1 + 3, 2 * Z - 5, 0.3, 1, (L1 + S1) / 2, 0), TL + 9);
  // frames, front and back
  const arc = lite ? 4 : 10, bend = (cx, cy, r, from, to, z): V[] => Array.from({ length: arc + 1 }, (_, i) => { const a = from + ((to - from) * i) / arc; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z] as V; }), PI = Math.PI, TIP = 21, SH = 175, r = 7, slope = (H - SH) / (TIP + W - r), sy = (x) => SH + slope * (x + W - r);
  for (const s of [1, -1]) { const z = s * (Z - 0.6), d = 3.4;
    strip(B.white, [[-W, POD, z], ...bend(-W + r, SH - r, r, PI, PI / 2, z)], d, 1.1, [0, 0, 1]);
    strip(B.white, [[S1 - 0.6, POD, z], ...bend(S1 + 3.4, TR - 4 + 1.4, 4, PI, PI / 2, z), ...bend(W - 4, TR - 4 + 1.4, 4, PI / 2, 0, z), [W, POD, z]], d, 1.1, [0, 0, 1]);
    for (let x = -W + 7, i = 0; x < TIP - 4; x += lite ? 3 : 1.35, i++) box(B.fin, x, x > L1 ? TR + 1 : TL, s * (Z - 2.8), 0.35, sy(x) - (x > L1 ? TR + 1 : TL), 1.5); }
  // the climbing roof and what stands under it
  const n: V = [0, 1, 0], x0 = -W + r, e0 = sy(x0) + 0.55; for (const [a, b, u] of [[e0, H, 1], [e0 - 1.2, H - 0.5, -1]]) { const k: V = [0, u, 0]; quad(u > 0 ? B.white : B.under, [x0, a, -Z - 1], [TIP, b, -Z - 1], [TIP + 1.5, b, Z + 1.2], [x0, a, Z + 1.2], k, k, k, k); } for (const s of [1, -1]) { const k: V = [0, 0, s], z = s > 0 ? Z + 1.2 : -Z - 1; quad(B.white, [x0, e0 - 1.2, z], [TIP + (s > 0 ? 1.5 : 0), H - 0.5, z], [TIP + (s > 0 ? 1.5 : 0), H, z], [x0, e0, z], k, k, k, k); } quad(B.white, [TIP, H - 0.5, -Z - 1], [TIP + 1.5, H - 0.5, Z + 1.2], [TIP + 1.5, H, Z + 1.2], [TIP, H, -Z - 1], [1, 0, 0], [1, 0, 0], [1, 0, 0], [1, 0, 0]);
  wall(B.slot, rrect(L1 - L0 - 9, 2 * Z - 11, 1, 2, (L0 + L1) / 2 + 2, 0), TL, SH - 0.8); wall(B.rail, rrect(R1 - S1 - 1, 2 * Z - 1, 1, 2, (S1 + R1) / 2, 0), TR + 2.2, TR + 3.6); lid(B.deck, rrect(R1 - S1 - 1, 2 * Z - 1, 1, 2, (S1 + R1) / 2, 0), TR + 1.9); lid(B.edge, rrect(R1 - S1 - 1, 2 * Z - 1, 1, 2, (S1 + R1) / 2, 0), TR + 1.2, false);
  if (!lite) for (let i = 0; i < 70; i++) { const f = (i * 7) % N, x = L0 + 2 + ((i * 13.7) % (R1 - L0 - 4)); if (x > L1 - 1 && x < S1 + 1) continue; shrub(B.leaf, x, BASE + f * F + 0.3, (i % 3 ? 1 : -1) * (Z - 1), 0.75, i); }
  // base and garden deck, running forward to Biscayne Boulevard
  wall(B.glow, rrect(56, 32, 2, 3), POD, BASE - 0.3); const pod = rrect(69.6, 98, 5, lite ? 2 : 5, 0.9, 21); wall(B.glow, grow(pod, -1.6), 0, 6); wall(B.warm, grow(pod, -1), 6, POD, { tileH: 32, tileW: 26 }); for (const y of [5.6, 12.6, 19.6, POD - 1]) sweep(B.white, pod, y, [[-1.4, 0], [0, 0.2], [0, 1.3], [-0.4, 1.5]]); slats(B, grow(pod, -0.4), 7, () => POD - 1, lite ? 5 : 2, lite ? 1 : 0.4, () => 'screen'); lid(B.deck, pod, POD); box(B.pool, 2, POD, 44, 34, 0.3, 9); for (const [x, z, a, b] of [[-20, 58, 9, 6], [22, 60, 8, 5]]) lid(B.leaf, ccw(round(a, b, 2.2, 20).map(([p, q]) => [p + x, q + z] as Pt)), POD + 0.2);
  greens(B, grow(pod, -3).concat(Array.from({ length: lite ? 6 : 18 }, (_, i) => [-28 + ((i * 17) % 58), 28 + ((i * 11) % 36)] as Pt)), POD, 1.4, lite); if (!lite) for (let i = 0; i < 9; i++) palm(B.leaf, B.trunk, -30 + i * 7.6, 0, 74 + (i % 2), 9 + (i % 3), i); return assemble(B, M, skyward(H));
}
