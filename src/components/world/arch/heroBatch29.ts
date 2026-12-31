// @ts-nocheck
// Twenty-ninth batch of hand-built towers: The Lincoln Coconut Grove and Sixth & Rio.
// Worked out from published views of each building and an aerial photo of its lot. Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { grow, wall, lid, sweep, box, assemble, ccw, type Pt } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { floors, flatEdge } from './heroBatch3';
import { buffers, strip } from './heroBatch5';
import { rect, posts, tree, pave, PAVE } from './heroBatch21';
import { palms, bushes, side } from './heroFaces';

/** A rectangle with one round corner at (+x, +z). */
const oneRound = (x0: number, x1: number, z0: number, z1: number, r: number, q: number): Pt[] => ccw([[x0, z0], [x1, z0], ...Array.from({ length: q + 1 }, (_, i) => { const t = (i / q) * Math.PI / 2; return [x1 - r + r * Math.cos(t), z1 - r + r * Math.sin(t)] as Pt; }), [x0, z1]]);

/* The Lincoln, Coconut Grove (Paredes Architects). An eight-floor brick block on the corner of Lincoln Avenue and SW 27th Avenue. Brick panels and planted balconies change places from
 * floor to floor, the street corner is round, and slanting clay-coloured panels run up the avenue side. The top floor is two pale blocks with a pool deck between them.
 * From the project's own aerial view, which looks south. Front (+z) is Lincoln Avenue, to the north; the avenue, to the west, is at +x. */
export function createLincoln({ night = false, lite = false } = {}) {
  const G0 = 4.6, F = 3.3, N = 7, TOP = G0 + N * F, MID = TOP - F, x0 = -17, x1 = 19, z0 = -20, z1 = 16, M = {
    ...common(night), glass: glazing(night, { top: '#3f474b', bottom: '#8d8a80', mullion: '#c9c0b2', seed: 2901 }), edge: std({ color: 0xd9d1c4, roughness: 0.7 }), under: std({ color: 0xcfc7ba, roughness: 0.8 }), white: std({ color: 0xe9e2d6, roughness: 0.8 }), brick: std({ color: 0x8f5c46, roughness: 0.9 }), dark: std({ color: 0x754a39, roughness: 0.9 }), clay: std({ color: 0xb08a68, roughness: 0.85 }), panel: std({ color: 0x3a4048, roughness: 0.4, metalness: 0.2 }), pave: PAVE(), wood: std({ color: 0xb98652, roughness: 0.8 }), lawn: std({ color: 0x67894b, roughness: 0.95 }), cloth: std({ color: 0xf1ede4, roughness: 0.9 }),
  };
  const B = buffers('white', 'brick', 'dark', 'clay', 'panel', 'pave', 'wood', 'lawn', 'cloth'), R = 6, P = oneRound(x0, x1, z0, z1, R, lite ? 3 : 8);
  const S = { f: side((x0 + x1 - R) / 2, z1, 0), b: side((x0 + x1) / 2, z0, 180), r: side(x1, (z0 + z1 - R) / 2, 90), l: side(x0, (z0 + z1) / 2, -90) }, LF = (x1 - R - x0) / 2, LR = (z1 - R - z0) / 2;
  // street floor: brick, a wide drive in, shop windows
  wall(B.brick, grow(P, -0.5), 0, G0); S.f.bx(B.panel, -3, 0, -0.2, 8, 3.6, 0.7); for (const u of [-11, 5, 11]) S.f.bx(B.glow, u, 0.5, -0.3, 4.4, 2.9, 0.5); for (const u of [-9, -2, 5]) S.r.bx(B.glow, u, 0.5, -0.3, 4.6, 2.9, 0.5);
  floors(B, { plan: () => P, y0: G0, y1: MID, F, lite, back: 1.7, tileW: 10, prof: flatEdge(0.55) });
  // brick panels that swap places with balconies on every other floor
  for (const [s, L] of [[S.f, LF], [S.b, 18], [S.l, 18]]) { const n = Math.round((2 * L) / 3.9), w = (2 * L) / n; for (let f = 0; f < N - 1 + (s === S.f ? 1 : 0); f++) for (let i = 0; i < n; i++) { const u = -L + (i + 0.5) * w, k = (i * 3 + (f >> 1) * 2 + f) % 5, y = G0 + f * F; if (s === S.f && i === Math.round(n * 0.4)) { s.bx(f % 3 ? B.white : B.dark, u, y, -0.8, w, F, 1.8); continue; } if (k < 2) s.bx(k ? B.brick : B.dark, u, y + 0.3, -0.75, w * 0.92, F - 0.3, 1.7); else if (k === 3 && !lite) s.bx(B.leaf, u, y + 0.35, -0.5, w * 0.7, 0.75, 0.6); } }
  // slanting panels on the avenue side
  const m = lite ? 9 : 14, w = (2 * LR) / m, d = 0.55; for (let f = 0; f < N; f++) { const hi = f === N - 1; for (let i = 0; i < m; i++) { const u = -LR + (i + 0.5 + (f % 2) * 0.5) * w; if (u > LR || (hi && u > -LR + 12 && u < LR - 6)) continue; const y = G0 + f * F + 0.1, a = S.r.p(u - w * 0.36, y, 0.1), b = S.r.p(u + w * 0.12, y + F - 0.1, 1); strip((f + i) % 3 ? B.clay : B.brick, [a, b], 0.95, 0.35, S.r.n); } }
  // two pale blocks on the roof, the front one carrying on the round corner
  const Nf = oneRound(x0, x1, 4, z1, R, lite ? 3 : 8), Sb = rect(x0, x1, z0, -8); for (const Q of [Nf, Sb]) { wall(B.glass, grow(Q, -1.5), MID, TOP, { tileW: 10, tileH: F * 8 }); if (!lite) posts(B.white, grow(Q, -1), MID, TOP, 4.4, 1.6, 0.9); sweep(B.white, Q, TOP - 0.3, flatEdge(1.5)); lid(B.under, Q, TOP - 0.29, false); lid(B.white, grow(Q, -0.4), TOP + 0.35); }
  for (const [x, z] of [[-9, 10], [9, 9], [-9, -14], [9, -14]]) { box(B.panel, x, TOP + 0.35, z - 3.6, 10, 0.25, 2.2); for (let i = 0; i < (lite ? 2 : 6); i++) for (const t of [0, 1]) box(B.cloth, x - 4.4 + i * (lite ? 5 : 1.75), TOP + 0.4, z - 0.6 + t * 1.8, lite ? 4 : 1.2, 0.8, 1.2); } box(B.white, 0, TOP + 0.3, 8, 4.4, 2.8, 5); box(B.white, 0, TOP + 0.3, -14, 4.4, 2.8, 5);
  // pool deck between them
  lid(B.pave, rect(x0 + 0.6, x1 - 0.6, -8, 4), MID + 0.32); wall(B.rail, rect(x0 + 0.5, x1 - 0.5, -8, 4), MID + 0.3, MID + 1.5); box(B.pool, 11, MID + 0.3, -2, 5.5, 0.3, 10); box(B.white, 0, MID + 0.3, -2, 5, 2.6, 5); for (const [x, z] of [[-11, -1], [4.8, -5.5]]) { box(B.wood, x, MID + 2.9, z, 6.5, 0.25, 4.4); for (const s of [1, -1]) for (const t of [1, -1]) box(B.wood, x + s * 3, MID + 0.3, z + t * 2, 0.25, 2.6, 0.25); } if (!lite) for (let i = 0; i < 6; i++) box(B.cloth, 6.2, MID + 0.3, -6.4 + i * 1.7, 2, 0.45, 0.8); bushes(B, lite ? 5 : 20, (i) => [-15.5 + ((i * 7.7) % 20), i % 2 ? 3 : -7], MID + 0.3, 0.9);
  pave(B, x0 - 3, x1 + 4, z0 - 1, z1 + 5); for (const [x, w2] of [[-13, 8], [9, 13]]) box(B.lawn, x, 0, z1 + 2.6, w2, 0.35, 3.2); bushes(B, lite ? 8 : 40, (i) => [x0 + 1 + ((i * 13.7) % 34) + (((i * 13.7) % 34) > 8 && ((i * 13.7) % 34) < 18 ? 11 : 0), z1 + 1.6 + (i % 3)], 0.2, 1.3); if (!lite) for (let i = 0; i < 6; i++) tree(B, x1 + 3, -17 + i * 6.4, 6.5, i); palms(B, lite ? 3 : 7, (i) => [x0 + 2 + i * (lite ? 14 : 5.6), z1 + 4], 0, 7);
  return assemble(B, M, skyward(TOP + 3));
}

/* Sixth & Rio, Fort Lauderdale (FSMY Architects + Planners). A long pale building that starts at the New River and runs south beside Smoker Park. Grey hoops gather stacks of balconies and
 * stand up over the roof; the river end is all rounded balconies under a pool deck. At the south end a wider block reaches out over the lot, with parking behind a wall
 * pierced in a leaf pattern. From the project's own aerial view, which looks east. Front (+z) is the park side, to the west; the river is at -x. */
export function createSixthRio({ night = false, lite = false } = {}) {
  const G0 = 4.4, F = 3.2, LOW = G0 + 6 * F, TOP = G0 + 7 * F, M = {
    ...common(night), glass: glazing(night, { top: '#56605f', bottom: '#a9ada2', mullion: '#dedcd4', seed: 2902 }), edge: std({ color: 0xeae8e1, roughness: 0.65 }), under: std({ color: 0xd8d5cc, roughness: 0.8 }), white: std({ color: 0xe9e7e0, roughness: 0.8 }), hoop: std({ color: 0x8b8f90, roughness: 0.55, metalness: 0.2 }), screen: std({ color: 0xc9d0b8, roughness: 0.85 }), hole: std({ color: 0x7f8c74, roughness: 0.9 }), grey: std({ color: 0xb9b9b3, roughness: 0.85 }), pave: PAVE(), wood: std({ color: 0x8d5b41, roughness: 0.8 }), lawn: std({ color: 0x67894b, roughness: 0.95 }), cloth: std({ color: 0xf1ede4, roughness: 0.9 }),
  };
  const B = buffers('white', 'hoop', 'screen', 'hole', 'grey', 'pave', 'wood', 'lawn', 'cloth'), z0 = -14, z1 = 4, S = { f: side(0, z1, 0), b: side(0, z0, 180) };
  // the river end swells out and in from floor to floor
  const q = lite ? 5 : 12, bar = (x0: number, x1: number, r = 0): Pt[] => ccw([[x1, z0], [x1, z1], ...(r ? Array.from({ length: q + 1 }, (_, i) => { const t = (i / q) * Math.PI; return [x0 - r * Math.sin(t) ** 0.7, z1 - ((1 - Math.cos(t)) / 2) * (z1 - z0)] as Pt; }) : [[x0, z1], [x0, z0]] as Pt[])]);
  const low = bar(-53, -4), high = bar(-4, 26);
  wall(B.glass, grow(bar(-53, 26), -1.2), 0, G0, { tileW: 12, tileH: F * 8 }); posts(B.white, grow(bar(-53, 26), -0.6), 0, G0, 7, 0.9, 0.9);
  for (const [P, y1, r] of [[low, LOW, 1], [high, TOP, 0]]) for (let y = G0, f = 0; y < y1 - 0.1; y += F, f++) floors(B, { plan: () => (r ? bar(-53, -4, 2.4 + (f % 2) * 1.1) : P), y0: y, y1: y + F, F, lite, back: 1.8, tileW: 11, prof: flatEdge(0.5) });
  // pale walls between the balconies
  for (const s of [S.f, S.b]) { const k = s === S.f ? 1 : -1; for (const [x, w] of [[-49, 0.6], [-45.5, 0.6], [-42.5, 1.2], [-33.5, 4.2], [-28, 1], [-20.5, 1], [-17.5, 2.4], [-10.8, 1], [-7.8, 1.6]]) s.bx(B.white, x * k, G0, -0.9, w, LOW - G0, 1.7); for (const [x, w] of [[-3.4, 1.2], [5.6, 1], [8.4, 2], [11, 1], [20.4, 1], [24.6, 2.6]]) s.bx(B.white, x * k, G0, -0.9, w, TOP - G0, 1.7); }
  // grey hoops, up both faces and over the roof edge
  const hoop = (s, u: number, w: number, top: number) => { const r = 1.7, k = lite ? 2 : 5, L = [s.p(u - w / 2, 1, 0.3)]; for (let i = 0; i <= k; i++) { const t = Math.PI - (i / k) * Math.PI / 2; L.push(s.p(u - w / 2 + r + r * Math.cos(t), top - r + r * Math.sin(t), 0.3)); } for (let i = 0; i <= k; i++) { const t = Math.PI / 2 - (i / k) * Math.PI / 2; L.push(s.p(u + w / 2 - r + r * Math.cos(t), top - r + r * Math.sin(t), 0.3)); } L.push(s.p(u + w / 2, 1, 0.3)); strip(B.hoop, L, 1.3, 0.6, s.n); };
  for (const [x, t] of [[-39, LOW], [-24.3, LOW], [-14, LOW], [1.4, TOP], [15.6, TOP]]) { hoop(S.f, x, 5.8, t + 1.6); hoop(S.b, -x, 5.8, t + 1.6); }
  // roofs: pool deck by the river, plain roof further south
  const lr = bar(-53, -4, 2.4); sweep(B.white, lr, LOW - 0.3, flatEdge(1)); lid(B.pave, grow(lr, -0.1), LOW + 0.5); wall(B.rail, grow(lr, -0.7), LOW + 0.5, LOW + 1.7); box(B.pool, -44, LOW + 0.5, -4, 15, 0.3, 5); box(B.lawn, -44, LOW + 0.5, -9.5, 15, 0.3, 3); if (!lite) for (let i = 0; i < 9; i++) box(B.cloth, -51 + i * 1.9, LOW + 0.5, 0.4, 0.9, 0.5, 2); for (const x of [-29, -23]) { box(B.cloth, x, LOW + 3, -2, 4, 0.25, 4); for (const s of [1, -1]) for (const t of [1, -1]) box(B.white, x + s * 1.8, LOW + 0.5, -2 + t * 1.8, 0.25, 2.5, 0.25); } box(B.wood, -12, LOW + 3.1, -4, 13, 0.3, 11); for (const x of [-18, -12, -6]) for (const z of [-9, 1]) box(B.wood, x, LOW + 0.5, z, 0.35, 2.6, 0.35);
  palms(B, lite ? 4 : 11, (i) => [-51 + i * (lite ? 9 : 3), i % 2 ? -12 : -11], LOW + 0.5, 4.2); bushes(B, lite ? 7 : 40, (i) => [-51 + ((i * 11.3) % 31), i % 2 ? -12.4 : 2.6], LOW + 0.5, 0.9);
  sweep(B.white, high, TOP - 0.3, flatEdge(1.3)); lid(B.white, grow(high, -0.1), TOP + 0.7); box(B.white, 12, TOP + 0.6, -8, 9, 2.6, 7);
  // south block: pierced parking wall, two tall floors of homes, a screened roof
  const PK = 13.2, Q = rect(26, 54, z0, 33), H2 = 4.3, QT = PK + 2 * H2, U = { f: side(40, 33, 0), l: side(26, 18.5, -90), r: side(54, 9.5, 90), b: side(40, z0, 180) }; wall(B.screen, Q, 0, PK);
  if (!lite) for (const [s, L] of [[U.f, 14], [U.l, 14.5], [U.r, 23.5], [U.b, 14]]) for (let i = 0; i < Math.round(L * 13); i++) { const u = -L + 0.8 + ((i * 7.618) % (2 * L - 1.6)), y = 1.6 + ((i * 3.27) % (PK - 3)); if (y % 3.1 < 0.8) continue; s.bx(B.hole, u, y, 0, 0.5 + (i % 3) * 0.28, 0.35 + (i % 2) * 0.3, 0.1); }
  floors(B, { plan: () => Q, y0: PK, y1: QT, F: H2, lite, back: 1.8, tileW: 11, prof: flatEdge(0.6) }); for (const [s, L] of [[U.f, 14], [U.l, 14.5], [U.r, 23.5]]) for (const u of [-L + 0.5, -L * 0.62, -L * 0.3, 0.6, L * 0.34, L * 0.66, L - 0.5]) s.bx(B.white, u, PK, -0.9, Math.abs(u - 0.6) < 0.1 ? 3.6 : 1.1, QT - PK, 1.8);
  sweep(B.white, Q, QT - 0.35, flatEdge(1.3)); lid(B.white, grow(Q, -0.1), QT + 0.6); const C = rect(29, 51, -11, 24); wall(B.grey, C, QT + 0.5, QT + 4.6); lid(B.white, C, QT + 3.4); if (!lite) for (const [s, L] of [[side(40, 24, 0), 11], [side(29, 6.5, -90), 17.5], [side(51, 6.5, 90), 17.5]]) for (let i = 0; i < L * 5; i++) s.bx(B.hole, -L + 0.6 + ((i * 5.618) % (2 * L - 1.2)), QT + 1.2 + ((i * 1.37) % 2.7), 0, 0.6, 0.45, 0.1); box(B.white, 45, QT + 3.4, -6, 8, 2.4, 7);
  // park edge and river walk
  pave(B, -62, 57, z0 - 3, z1 + 3); box(B.lawn, -14, 0, z1 + 4.5, 78, 0.25, 4); pave(B, 24, 57, z1, 36); bushes(B, lite ? 12 : 90, (i) => [-52 + ((i * 23.7) % 76), z1 + 3 + ((i * 1.9) % 4)], 0.2, 1.5); if (!lite) for (let i = 0; i < 11; i++) tree(B, -50 + i * 6.9, z1 + 6, 7 + (i % 3), i); palms(B, lite ? 5 : 14, (i) => (i < (lite ? 3 : 8) ? [-46 + i * (lite ? 24 : 9.5), z1 + 3.4] : [28 + (i - (lite ? 3 : 8)) * (lite ? 14 : 4.7), 35]), 0.2, 9); palms(B, lite ? 2 : 5, (i) => [-60, -12 + i * (lite ? 12 : 3.6)], 0, 8);
  return assemble(B, M, skyward(TOP + 4));
}
