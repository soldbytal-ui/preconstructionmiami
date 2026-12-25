// @ts-nocheck
// Fourteenth batch of hand-built towers: Pagani Residences, Riva Residenze, Four Seasons Coconut Grove, Ocean Terrace and Kempinski.
// Worked out from the developers' published renderings and Pagani's key plan; storeys and heights come from our listing data.
// Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { rrect, grow, ccw, wall, lid, ring, sweep, beam, box, palm, assemble, type Pt } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { flatEdge, greens } from './heroBatch3';
import { buffers, slats } from './heroBatch5';
import { floor, join } from './heroBatch13';

export const clip = () => std({ color: 0xdfe9ee, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.38 });
/** Replace each corner of a plan with a curve. r may differ per corner. */
export const soft = (pts: Pt[], r: number | number[], k: number): Pt[] => ccw(pts.flatMap((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length], la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), q = Math.min(Array.isArray(r) ? r[i] : r, la * 0.48, lb * 0.48);
  if (q < 0.2) return [p]; const A = [p[0] + ((a[0] - p[0]) / la) * q, p[1] + ((a[1] - p[1]) / la) * q], C = [p[0] + ((b[0] - p[0]) / lb) * q, p[1] + ((b[1] - p[1]) / lb) * q];
  return Array.from({ length: k + 1 }, (_, j) => { const t = j / k, u = 1 - t; return [u * u * A[0] + 2 * u * t * p[0] + t * t * C[0], u * u * A[1] + 2 * u * t * p[1] + t * t * C[1]] as Pt; });
}));

/* Pagani Residences (A++ and Pagani Arte). Two stacks of silver balconies with round ends on either side of one full-height strip of
 * blue glass, a single flat roof over both, and a base wrapped in dark ribbed metal. Front (+z) is the bay, to the west. */
export function createPagani({ night = false, lite = false } = {}) {
  const H = 100.7, Y0 = 26.2, N = 20, F = 3.4, TOP = Y0 + N * F, k = lite ? 2 : 5, M = {
    ...common(night), glass: glazing(night, { top: '#4f6473', bottom: '#8fa3ad', mullion: '#c9ced1', seed: 801 }), blue: glazing(night, { top: '#4f8fc0', bottom: '#a5cbe2', mullion: '#d5dde2', seed: 802 }, { roughness: 0.08, metalness: 0.55 }), edge: std({ color: 0xd9dcde, roughness: 0.32, metalness: 0.35 }), under: std({ color: 0x9a8f84, roughness: 0.6 }), clip: clip(), dark: std({ color: 0x83888e, roughness: 0.42, metalness: 0.5 }), steel: std({ color: 0xc2c6c9, roughness: 0.3, metalness: 0.6 }),
  };
  const B = buffers('blue', 'clip', 'dark', 'steel');
  const half = (s): Pt[] => soft([[2.8, 10.2], [9, 13.6], [19, 15.4], [24, 12.6], [22.6, 0], [24, -12.6], [19, -15.4], [9, -13.6], [2.8, -10.2]].map(([x, z]) => [x * s, z] as Pt), [0, 5, 6, 6, 8, 6, 6, 5, 0], k);
  const slot = rrect(6, 20.6, 0.2, 1); wall(B.blue, slot, 22, TOP + 0.6, { tileW: 9, tileH: F * 8, v0: Y0 }); for (const s of [1, -1]) { box(B.steel, 0, 22, s * 10.6, 0.55, TOP - 21, 0.9); for (const x of [-2.7, 2.7]) box(B.steel, x, 22, s * 10.4, 0.4, TOP - 21, 0.7); }
  for (const s of [1, -1]) { const P = half(s), G = grow(P, -2.3); wall(B.glass, G, 22, TOP, { tileW: 13, tileH: F * 8, v0: Y0 }); for (let f = 0; f <= N; f += lite ? 2 : 1) floor(B, P, G, Y0 + f * F, lite); if (!lite) for (let i = 2; i < G.length; i += 6) box(B.steel, G[i][0], 22, G[i][1], 0.5, TOP - 22, 0.5); }
  // one roof over both, with gardens at the ends
  const R = soft([[-20, 12.5], [20, 12.5], [22, 0], [20, -12.5], [-20, -12.5], [-22, 0]], 5, k); wall(B.glass, grow(R, -3), TOP, TOP + 3.2); sweep(B.edge, R, TOP + 3.2, flatEdge(1.5)); lid(B.under, R, TOP + 3.2, false); lid(B.deck, R, TOP + 4.7); if (!lite) wall(B.clip, grow(R, -0.5), TOP + 4.7, TOP + 5.9); greens(B, [[-16, 8], [-12, 9], [12, 9], [16, 8], [-15, -8], [15, -8]], TOP + 4.7, 0.6, lite);
  box(B.steel, 0, TOP + 4.7, -2, 12, H - TOP - 4.7, 8);
  // base: ribbed metal in bands above an open ground floor
  const base = rrect(50, 36, 5, k); wall(B.glow, grow(base, -4), 0, 6.4); lid(B.under, base, 6.4, false); wall(B.dark, grow(base, -0.6), 6.4, 21.5); lid(B.deck, base, 22.2); for (let i = 0; i <= 5; i++) sweep(B.steel, base, 6.4 + i * 3.1, flatEdge(0.55)); if (!lite) for (let i = 0; i < 24; i++) sweep(B.dark, grow(base, -0.25), 7.1 + i * 0.62, [[0, 0], [0.2, 0.12], [0, 0.24]]);
  for (const s of [1, -1]) box(B.dark, 0, 6.4, s * 17.8, 6, 15.8, 0.8); wall(B.clip, grow(base, -0.3), 22.2, 23.3); for (let i = 0; i < 6; i++) for (const s of [1, -1]) box(B.steel, -20 + i * 8, 0, s * 15.4, 1, 6.4, 1);
  greens(B, [...rrect(46, 33, 4, 3), [-14, 16], [-8, 16], [8, 16], [14, 16]], 22.2, 0.6, lite); greens(B, Array.from({ length: 12 }, (_, i) => [-26 + i * 4.8, 22] as Pt), 0, 1.1, lite); if (!lite) for (let i = 0; i < 9; i++) palm(B.leaf, B.trunk, -26 + i * 6.5, 0, 24.5, 7 + (i % 3), i); return assemble(B, M, skyward(H));
}

/* Riva Residenze (Arquitectonica). Boat-shaped decks with white edges and mahogany undersides, folded along a line that wanders from
 * floor to floor; the top decks stop short and carry an open white beam. Below, a rippled white screen with planters. Front (+z) is the
 * water, to the north; west at +x. */
export function createRiva({ night = false, lite = false } = {}) {
  const H = 64, Y0 = 17.2, N = 15, F = 2.86, TOP = Y0 + N * F, M = {
    ...common(night), glass: glazing(night, { top: '#4c4a49', bottom: '#8f7f74', mullion: '#d9d3cb', seed: 811 }), edge: std({ color: 0xf7f5f0, roughness: 0.4 }), under: std({ color: 0xb4694a, roughness: 0.55 }), clip: clip(), white: std({ color: 0xeceae4, roughness: 0.6 }), dark: std({ color: 0x4b4a48, roughness: 0.7 }), wood: std({ color: 0x9c6a48, roughness: 0.7 }),
  };
  const B = buffers('clip', 'white', 'dark', 'wood'), body = rrect(39, 15.4, 0.6, 1, 0.4, -0.6); wall(B.glass, body, 13, Y0 + 13 * F, { tileW: 11, tileH: F * 8, v0: Y0 }); wall(B.glass, rrect(29, 14, 0.6, 1, 5, -0.6), Y0 + 13 * F, TOP + 0.2, { tileW: 11, tileH: F * 8, v0: Y0 });
  const deck = (f): Pt[] => { const m = 4 * Math.sin(f * 0.42), n = -2 + 3.4 * Math.sin(f * 0.42 + 1.4), x0 = f < 14 ? -23.6 : -12.5; return soft([[x0, 9.2], [m - 1.6, 11], [m + 1, 8.6], [22, 11.8], [24.4, 6.4], [23, -9.2], [n + 1, -9.4], [n - 1.6, -11.8], [x0 + 1, -9.6], [x0 - 0.8, -4]], [2.4, 0.6, 0.6, 2.4, 3, 2.4, 0.6, 0.6, 2.4, 2], lite ? 1 : 3); };
  for (let f = 0; f <= N; f += lite ? (f === 12 || f === 13 ? 1 : 2) : 1) { if (f > N) break; const P = deck(f), y = Y0 + f * F; floor(B, P, body, y, lite); lid(B.under, grow(P, -0.12), y - 0.24, false); if (!lite && f && f < N) greens(B, [[P[4][0] - 3, 8.4], [f % 3 ? 21 : -19, f % 2 ? 9 : -8]], y + 0.3, 0.32, true); }
  if (!lite) for (const x of [-18, -9, 0, 9, 18]) for (const s of [1, -1]) box(B.dark, x, 13, s * 7.6 - 0.6, 0.7, Y0 - 13 + 12 * F, 0.7);
  // the open beam above the pool, on short posts
  const T = H - 1.1, arc = (x, d) => [x, 7.6 - 0.012 * (x - 6) ** 2 + d]; for (let i = 0; i < 8; i++) { const a = arc(-11 + i * 4.2, 0), b = arc(-6.8 + i * 4.2, 0); beam(B.white, [a[0], T, a[1]], [b[0], T, b[1]], 1.1, 1.5, [0, 1, 0]); if (i % 2 === 0 || i === 7) box(B.white, a[0] + (i === 7 ? 4 : 0), TOP, a[1], 0.8, T - TOP, 0.9); } for (const x of [-10.6, 22]) beam(B.white, [x, T, 4.6], [x, T, -8], 1.1, 1, [0, 1, 0]); beam(B.white, [-10.6, T, -8], [22, T, -8], 1.1, 1, [0, 1, 0]); box(B.white, 6, TOP, -3, 12, 3.4, 6); box(B.pool, 5, TOP + 0.3, 5, 15, 0.35, 3.6);
  // rippled screen over the glass ground floor
  const S = rrect(46, 27, 3, lite ? 2 : 4), rip = (i): Pt[] => ccw(S.flatMap((p, j) => { const q = S[(j + 1) % S.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = lite || L < 5 ? 1 : 18, nx = (q[1] - p[1]) / L, nz = -(q[0] - p[0]) / L; return Array.from({ length: n }, (_, t) => { const u = t / n, x = p[0] + (q[0] - p[0]) * u, z = p[1] + (q[1] - p[1]) * u, w = n > 1 ? 0.35 * Math.sin((x + z) * 0.75 + Math.sin(i * 0.55) * 1.1) : 0; return [x + nx * w, z + nz * w] as Pt; }); }));
  wall(B.glow, grow(S, -4), 0, 4.6); lid(B.under, S, 4.7, false); wall(B.dark, grow(S, -1.1), 4.7, 13.4); lid(B.deck, S, 13.6); const n = lite ? 9 : 22; for (let i = 0; i < n; i++) sweep(B.white, rip(i), 4.8 + (i * 8.8) / n, flatEdge(lite ? 0.62 : 0.27)); for (let i = 0; i < 6; i++) for (const s of [1, -1]) box(B.dark, -20 + i * 8, 0, s * 11.4, 0.8, 4.8, 0.8);
  for (const [x, y] of [[-15, 11], [1, 11], [-19, 8.6], [-6, 8.6], [9, 8.6], [19, 8.6], [-14, 6.2], [1, 6.2], [15, 6.2]]) for (const s of [1, -1]) { box(B.wood, x, y - 0.5, s * 14, 3.4, 0.9, 1.5); greens(B, [[x - 0.8, s * 14.1], [x + 0.8, s * 14.1]], y + 0.4, 0.4, true); } wall(B.clip, grow(S, -0.3), 13.6, 14.7);
  greens(B, Array.from({ length: 11 }, (_, i) => [-26 + i * 5.2, 18.5] as Pt), 0, 0.9, lite); if (!lite) for (let i = 0; i < 9; i++) palm(B.leaf, B.trunk, -27 + i * 6.8, 0, i % 2 ? 20 : -19, 6 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* Four Seasons Private Residences Coconut Grove (Luis Revuelta, interiors Michele Bonan). Thick champagne-coloured balcony bands round
 * a wedge-shaped plan that follows the corner lot; on the park side a bronze mullion runs up a glass slot, closed at the top by deep
 * curved bands. Front (+z) is South Bayshore Drive, to the south-east; north-east at +x. */
export function createFourSeasonsGrove({ night = false, lite = false } = {}) {
  const H = 94.5, Y0 = 21.4, N = 18, F = 3.6, TOP = Y0 + N * F, k = lite ? 2 : 5, M = {
    ...common(night), glass: glazing(night, { top: '#5a6b78', bottom: '#a69f92', mullion: '#b79c70', seed: 821 }), blue: glazing(night, { top: '#5e86a4', bottom: '#a9c2cf', mullion: '#a98c5c', seed: 822 }, { roughness: 0.1, metalness: 0.5 }), edge: std({ color: 0xd8c9ae, roughness: 0.42, metalness: 0.15 }), under: std({ color: 0xc4ad8c, roughness: 0.65 }), clip: clip(), bronze: std({ color: 0x94744a, roughness: 0.4, metalness: 0.5 }), wood: std({ color: 0xa98863, roughness: 0.7 }),
  };
  const B = buffers('blue', 'clip', 'bronze', 'wood');
  const plan = (open: boolean, w = 0): Pt[] => soft([[-35, 18.4], ...(open ? [[-17, 18.4 + w], [-13.6, 14.6], [-9.4, 14.6], [-6, 18.6 + w]] : []), [1, 18.8 - w * 0.6], [8, 17.2 + w], [15, 15.6], [21.5, 6], [22, -14], [17, -28], [8, -31], [-36, 8]] as Pt[], open ? [6, 3, 0.6, 0.6, 3, 5, 5, 5, 7, 8, 6, 5, 6] : [6, 5, 5, 5, 7, 8, 6, 5, 6], k);
  const core = grow(plan(true), -2.6); wall(B.glass, core, Y0 - 3, TOP + 3, { tileW: 13, tileH: F * 8, v0: Y0 }); wall(B.blue, rrect(6.6, 3, 0.1, 1, -11.5, 13.6), 5.4, TOP - 5.6, { tileW: 7, tileH: F * 8, v0: Y0 }); box(B.bronze, -11.5, 5.4, 15.4, 0.8, TOP - 10, 1.1); for (const x of [-14.6, -8.4]) box(B.bronze, x, Y0, 14.6, 0.35, TOP - Y0 - 6, 0.6);
  // deep bands: a soft-edged slab with a parapet, then a glass rail
  const band = (P, y, h) => { sweep(B.edge, P, y - 0.45, lite ? flatEdge(h) : [[-0.7, -0.12], [-0.12, 0.12], [0, h * 0.5], [-0.2, h - 0.1], [-0.55, h]]); lid(B.under, grow(P, -0.5), y - 0.5, false); lid(B.edge, grow(P, -0.45), y + h - 0.5); if (!lite) { wall(B.clip, grow(P, -0.6), y + h - 0.45, y + h + 0.35); sweep(B.bronze, grow(P, 0.04), y - 0.5, flatEdge(0.16)); } };
  for (let f = 0; f <= N; f += lite ? 2 : 1) { const open = f < N - 1; band(plan(open, open ? 0.5 * Math.sin(f * 1.1) : 0), Y0 + f * F, f >= N - 1 ? 2 : 1.35); }
  const R = grow(plan(false), -3.4), T = TOP + 3; band(grow(plan(false), 0.3), T, 1.9); greens(B, [[-30, 14], [-16, 15], [0, 15], [14, 12], [18, -10], [8, -25]], T + 1.2, 0.7, lite); wall(B.glass, grow(R, -3), T, H - 0.9); sweep(B.edge, grow(R, -2), H - 1, flatEdge(1)); lid(B.roof, grow(R, -2.2), H - 0.1); lid(B.under, grow(R, -2.2), H - 1, false);
  // glazed base in three bands over a warm lobby
  const P = soft([[-34, 18], [15, 16], [21, 5], [21, -14], [16, -27], [8, -30], [-34, 8]], 3, k); wall(B.glow, grow(P, -2.2), 0, 5.6); wall(B.blue, grow(P, -0.6), 5.6, Y0 - 1.6, { tileW: 11, tileH: 27, v0: 5.6 }); for (const y of [5.4, 11, 15.4]) { sweep(B.bronze, P, y, flatEdge(0.7)); lid(B.under, P, y, false); lid(B.deck, P, y + 0.7); } for (let i = 0; i < 6; i++) box(B.wood, -28 + i * 8, 0, 14.6 - i * 0.2, 1.1, 5.4, 1.1);
  const lot: Pt[] = ccw([[-41, 21.5], [18, 21.5], [30, -34], [17, -48], [-41, 7]]); sweep(B.edge, lot, 0, flatEdge(0.6)); lid(B.deck, lot, 0.6); box(B.pool, 13, 0.7, -36, 8, 0.4, 12); greens(B, [[-38, 19], [-30, 20], [-24, 20], [6, 20], [14, 19], [23, 4], [25, -8], [27, -20], [27, -32], [18, -44], [8, -38], [-4, -27], [-16, -15], [-28, -4]], 0.6, 1.5, lite); if (!lite) for (let i = 0; i < 10; i++) palm(B.leaf, B.trunk, -40 + i * 7, 0.4, 24, 8 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* Ocean Terrace (Revuelta Architecture). A white tower whose glass-railed balconies roll in slow waves, split by one upright groove, on a
 * low base with a pool deck. Behind it, on Collins Avenue, stands the lower building: seven curved floors on a white screened base.
 * The old hotels at the north-east corner stay and are not drawn. Front (+z) is the ocean, to the east; north at +x. */
export function createOceanTerrace({ night = false, lite = false } = {}) {
  const H = 71.6, Y0 = 12.6, N = 17, F = 3.24, TOP = Y0 + N * F, M = {
    ...common(night), glass: glazing(night, { top: '#5d8099', bottom: '#a9c1cc', mullion: '#e6ebec', seed: 831 }, { roughness: 0.12, metalness: 0.45 }), edge: std({ color: 0xf6f1e8, roughness: 0.45 }), under: std({ color: 0xe0cfb8, roughness: 0.7 }), clip: std({ color: 0xbfdcec, roughness: 0.08, metalness: 0.25, transparent: true, opacity: 0.5 }), white: std({ color: 0xf0ede6, roughness: 0.6 }), grey: std({ color: 0x9aa0a4, roughness: 0.6 }), screen: std({ color: 0xe4e3df, roughness: 0.7 }),
  };
  const B = buffers('clip', 'white', 'grey', 'screen'), n = lite ? 5 : 14;
  // two lobes: a long one to the south and a short one to the north, each with rolling sides
  const lobe = (a, b, d, p): Pt[] => { const P: Pt[] = [], r = 4.5, c = lite ? 2 : 5, side = (s) => { for (let i = 0; i <= n; i++) { const t = s > 0 ? i / n : 1 - i / n, x = a + r + (b - a - 2 * r) * t; P.push([x, s * (d + 1.1 * Math.cos((x - a) * p))]); } }; const turn = (x, z, q) => { for (let i = 1; i < c; i++) { const t = q + ((i / c) * Math.PI) / 2; P.push([x + Math.sin(t) * r, z + Math.cos(t) * r]); } }; const e = (x) => 1.1 * Math.cos((x - a) * p);
    side(1); turn(b - r, d + e(b - r) - r, 0); turn(b - r, -d - e(b - r) + r, Math.PI / 2); side(-1); turn(a + r, -d - e(a + r) + r, Math.PI); turn(a + r, d + e(a + r) - r, Math.PI * 1.5); return ccw(P); };
  const L = lobe(-21.5, 8.4, 14, 0.24), S = lobe(9, 21.5, 12.6, 0.2); wall(B.glass, rrect(3, 21, 0.1, 1, 8.7, 0), Y0 - 3, TOP + 0.4, { tileW: 9, tileH: F * 8, v0: Y0 });
  for (const P of [L, S]) { const G = grow(P, -2); wall(B.glass, G, Y0 - 3.4, TOP, { tileW: 13, tileH: F * 8, v0: Y0 }); for (let f = 0; f <= N; f += lite ? 2 : 1) floor(B, P, G, Y0 + f * F, lite); if (lite) for (let f = 0; f < N; f += 2) wall(B.clip, grow(P, -0.3), Y0 + f * F + 0.5, Y0 + f * F + 1.5); }
  wall(B.grey, rrect(15, 9, 0.4, 1, 6, -2), TOP, H); lid(B.grey, rrect(15, 9, 0.4, 1, 6, -2), H); greens(B, [[-15, 8], [-9, 9], [-16, -7], [16, 7], [16, -7]], TOP + 0.4, 0.6, true);
  // low base with pool deck to the south and gardens
  const base = rrect(60, 43, 2, lite ? 1 : 4, 9, -0.5); wall(B.glow, grow(base, -2.5), 0, 4.4); wall(B.white, grow(base, -0.3), 4.4, 8.4); lid(B.under, base, 4.4, false); sweep(B.white, base, 8, flatEdge(0.9)); lid(B.deck, base, 8.8); if (!lite) slats(B, grow(base, -0.1), 0, () => 4.5, 5, 0.8, () => 'white'); wall(B.clip, grow(base, -0.4), 8.9, 10); box(B.pool, 30, 8.8, 8, 11, 0.35, 16); for (let i = 0; i < 5; i++) for (const s of [1, -1]) box(B.white, -17 + i * 8.6, 8.8, s * 10, 1.1, Y0 - 9, 1.1);
  greens(B, [[-18, 18], [-10, 19], [0, 19], [10, 19], [22, 18], [36, 18], [36, 0], [36, -14], [24, -18], [23, 3]], 8.8, 0.9, lite);
  // the Collins Avenue building
  const low = rrect(62, 40, 1, 1, 9, -50); wall(B.screen, low, 0, 7.6); lid(B.deck, low, 7.6); const q = rrect(44, 40, 1.5, lite ? 1 : 3, 63, -50); wall(B.glow, grow(q, -1.4), 0, 4); wall(B.screen, q, 4, 13.6); lid(B.deck, q, 13.6); for (let i = 0; i < (lite ? 4 : 9); i++) sweep(B.white, grow(q, 0.12), 4.4 + (i * 9) / (lite ? 4 : 9), flatEdge(0.35)); const U = rrect(35, 32, 6, lite ? 2 : 6, 63, -50), V = grow(U, -1.9); wall(B.glass, V, 13.6, 38.4, { tileW: 13, tileH: F * 8, v0: 14 });
  for (let f = 0; f <= 7; f++) floor(B, U, V, 14.4 + f * 3.42, lite); wall(B.grey, rrect(18, 14, 1, 1, 63, -50), 38.4, 41.6); lid(B.grey, rrect(18, 14, 1, 1, 63, -50), 41.6); greens(B, [[50, -38], [76, -38], [50, -62], [76, -62]], 38.7, 0.8, lite); greens(B, [[44, -33], [82, -33], [82, -67], [30, -44], [16, -52], [2, -44], [-10, -52]], 9, 0.9, true);
  greens(B, Array.from({ length: 12 }, (_, i) => [-20 + i * 5.2, 25] as Pt), 0, 1.1, lite); if (!lite) for (let i = 0; i < 12; i++) palm(B.leaf, B.trunk, -22 + i * 5.4, 0, 27 + (i % 2) * 3, 7 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* Kempinski Residences Miami Design District (Arquitectonica). A pair of towers with broad round corners, white slab lines, flush bays of
 * blue glass with upright mullions and one white blade on each inner side, over a bronze base. A planted truss bridge joins them at the
 * fourth floor and each roof carries a drum of bronze fins. Front (+z) is Biscayne Boulevard, to the west; south at +x. */
export function createKempinski({ night = false, lite = false } = {}) {
  const H = 76.7, Y0 = 15.2, N = 17, F = 3.24, TOP = Y0 + N * F, k = lite ? 2 : 7, M = {
    ...common(night), glass: glazing(night, { top: '#55697a', bottom: '#a5b0b2', mullion: '#8b7d6c', seed: 841 }), blue: glazing(night, { top: '#41698f', bottom: '#93b6cd', mullion: '#cfd8dc', seed: 842 }, { roughness: 0.08, metalness: 0.55 }), edge: std({ color: 0xf1ebe1, roughness: 0.45 }), under: std({ color: 0xddd0be, roughness: 0.7 }), clip: clip(), white: std({ color: 0xf3efe8, roughness: 0.5 }), bronze: std({ color: 0x86705a, roughness: 0.42, metalness: 0.5 }), wood: std({ color: 0x9d7c5b, roughness: 0.7 }),
  };
  const B = buffers('blue', 'clip', 'white', 'bronze', 'wood');
  for (const s of [-1, 1]) { const cx = s * 20.4, P = rrect(27, 38, 8.5, k, cx, 0), G = grow(P, -2.1); wall(B.glass, G, Y0 - 1, TOP, { tileW: 13, tileH: F * 8, v0: Y0 });
    for (let f = 0; f <= N; f += lite ? 2 : 1) floor(B, P, G, Y0 + f * F, lite);
    // flush glass bays and the white blade
    for (const d of [1, -1]) { const x = cx + d * 12.2; wall(B.blue, rrect(2.4, 9.5, 0.1, 1, x, 5.4), Y0, TOP, { tileW: 9, tileH: F * 8, v0: Y0 }); wall(B.blue, rrect(2.4, 6, 0.1, 1, x, -9), Y0, TOP, { tileW: 9, tileH: F * 8, v0: Y0 }); box(B.white, cx + d * 13.2, Y0, -1.6, 1.3, TOP - Y0, 0.9); for (let f = 0; f <= N; f += lite ? 2 : 1) { box(B.edge, x + d * 0.6, Y0 + f * F - 0.15, 5.4, 1.6, 0.35, 9.6); box(B.edge, x + d * 0.6, Y0 + f * F - 0.15, -9, 1.6, 0.35, 6.1); } }
    wall(B.blue, rrect(8, 2.4, 0.1, 1, cx, 17.7), Y0, TOP, { tileW: 9, tileH: F * 8, v0: Y0 }); wall(B.blue, rrect(8, 2.4, 0.1, 1, cx, -17.7), Y0, TOP, { tileW: 9, tileH: F * 8, v0: Y0 });
    if (!lite) for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) box(B.bronze, cx + a * 9.6, Y0, b * 15.2, 0.8, TOP - Y0, 0.8);
    // deep parapet, roof garden and the drum of fins
    sweep(B.edge, P, TOP - 0.3, flatEdge(1.5)); lid(B.deck, P, TOP + 1.1); if (!lite) wall(B.clip, grow(P, -0.6), TOP + 1.1, TOP + 2.3); const D = rrect(15, 20, 6, k, cx, -1); wall(B.glass, grow(D, -0.8), TOP + 1, H - 0.4); lid(B.roof, D, H - 0.2); slats(B, D, TOP + 2.6, () => H, lite ? 1.6 : 0.8, lite ? 0.6 : 0.34, () => 'bronze'); greens(B, [[cx - 9, 13], [cx + 9, 13], [cx, 15], [cx - 9, -13], [cx + 9, -13]], TOP + 1.1, 0.5, true);
    // bronze base
    const Q = rrect(29, 40, 5, k, cx + s * 0.6, 0); wall(B.glow, grow(Q, -1), 0, 4.4); wall(B.wood, grow(Q, -0.6), 4.4, 13); slats(B, grow(Q, -0.2), 0, () => 13, lite ? 2.6 : 1.25, 0.42, () => 'bronze'); sweep(B.edge, Q, 13, flatEdge(1)); lid(B.deck, Q, 14); greens(B, [[cx + s * 14, 17], [cx + s * 14, 6], [cx + s * 14, -6], [cx + s * 14, -17]], 14, 0.6, true);
  }
  // planted bridge with a zigzag truss, set back from the street
  const y = 13.4; for (const z of [-5, -11]) { beam(B.bronze, [-7.4, y + 4.4, z], [7.4, y + 4.4, z], 0.7, 0.8, [0, 1, 0]); beam(B.bronze, [-7.4, y, z], [7.4, y, z], 0.7, 0.8, [0, 1, 0]); for (let i = 0; i < 6; i++) beam(B.bronze, [-7 + i * 2.33, i % 2 ? y : y + 4.2, z], [-4.67 + i * 2.33, i % 2 ? y + 4.2 : y, z], 0.45, 0.5, [0, 0, 1]); }
  box(B.deck, 0, y - 0.1, -8, 14.8, 0.4, 6); box(B.wood, 0, y + 4.5, -8, 14.8, 0.5, 7); greens(B, [[-5, -8], [-1.6, -8], [1.8, -8], [5, -8], [-4, -4.6], [0, -4.6], [4, -4.6]], y + 4.9, 0.4, true); greens(B, [[-5, -4.4], [-2, -4.4], [1, -4.4], [4, -4.4]], y - 0.7, 0.35, true);
  greens(B, Array.from({ length: 14 }, (_, i) => [-36 + i * 5.5, 24] as Pt).filter(([x]) => Math.abs(x) > 6), 0, 1.3, lite); if (!lite) for (let i = 0; i < 8; i++) palm(B.leaf, B.trunk, (i < 4 ? -1 : 1) * (10 + (i % 4) * 7), 0, 27, 7 + (i % 3), i); return assemble(B, M, skyward(H));
}
