// @ts-nocheck
// Twenty-sixth batch of hand-built towers: Rosewood Hillsboro Beach, Sereno, The Darwyn and Ella.
// Worked out from published views of each building and an aerial photo of its lot. Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { grow, wall, lid, sweep, box, beam, assemble, ccw, type Pt } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { flatEdge, floors, round } from './heroBatch3';
import { buffers } from './heroBatch5';
import { rect, corners, posts, tree, pave, dense, PAVE } from './heroBatch21';
import { at, palms, bushes, side, rounds } from './heroFaces';

/** Rounds the two lower corners of an opening, as `rounds` does the upper ones. */
const feet = (S, b, u0: number, u1: number, y: number, r: number, d: number, n: number) => { const F = { n: S.n, p: (u: number, v: number, k: number) => S.p(u, 2 * y - v, k) }; rounds(F, b, u0, u1, y, r, d, n); };

/* Rosewood Residences Hillsboro Beach (Arquitectonica), the ocean building. A long bar of ten floors: cream slabs whose edges run in slow curves along the water and come
 * to a point at each end, with bronze-framed glass set back behind them. Low planted decks with pools reach out north and south, and the entrance on the road side
 * stands under a timber pergola with hanging plants. Its sister building across the road is not drawn. Front (+z) is the ocean, to the east; north is at +x. */
export function createRosewoodHillsboro({ night = false, lite = false } = {}) {
  const G0 = 5.4, F = 3.4, N = 9, TOP = G0 + N * F, Z0 = -20, X = 49, M = {
    ...common(night), glass: glazing(night, { top: '#4a4f52', bottom: '#a29c90', mullion: '#54463a', seed: 2601 }), edge: std({ color: 0xeee6d8, roughness: 0.6 }), under: std({ color: 0xcfc3ae, roughness: 0.8 }), stone: std({ color: 0xcabda6, roughness: 0.8 }), wood: std({ color: 0xa9764a, roughness: 0.8 }), pave: PAVE(), lawn: std({ color: 0x67894b, roughness: 0.95 }), cloth: std({ color: 0xf1ede4, roughness: 0.9 }),
  };
  const B = buffers('stone', 'wood', 'pave', 'lawn', 'cloth'), n = lite ? 14 : 46;
  // slab outline: slow waves, and corners drawn out to a point
  const flare = (t: number) => Math.max(0, Math.abs(t) - 0.8) / 0.2, plan = (y: number): Pt[] => { const f = (y - G0) / F, k = 0.75 + 0.25 * Math.sin(f * 1.1), P: Pt[] = [];
    for (let i = 0; i <= n; i++) { const t = -1 + (2 * i) / n; P.push([t * X + Math.sign(t) * 1.6 * flare(t) ** 2, Z0 + 13 + k * (1.5 * Math.cos(t * 7.4) + 1.9 * flare(t) ** 1.6)]); }
    for (let i = 0; i <= n; i++) { const t = 1 - (2 * i) / n, notch = Math.abs(t - 0.06) < 0.16 ? 3.6 : 0; P.push([t * X, Z0 - 12.6 + notch - k * (0.9 * Math.cos(t * 6.2) + 1.2 * flare(t) ** 1.6)]); } return ccw(P); };
  const thin: Pt[] = [[-0.7, 0], [-0.05, 0.22], [0, 0.42], [-0.08, 0.62]], body = rect(-X + 1, X - 1, Z0 - 9.6, Z0 + 9.8);
  for (let i = 0; i <= N; i++) { const y = G0 + i * F, P = plan(y); sweep(B.edge, P, y - 0.3, thin); lid(i === N ? B.deck : B.edge, grow(P, -0.1), y + 0.3); lid(B.under, grow(P, -0.5), y - 0.26, false); wall(B.rail, grow(P, -0.3), y + 0.3, y + 1.35); if (i === N) break; wall(B.glass, body, y + 0.3, y + F - 0.2, { tileW: 10, tileH: F * 8, v0: G0 });
    if (!lite) { posts(B.stone, grow(body, 0.25), y + 0.3, y + F - 0.25, 9.6, 0.9, 0.6); bushes(B, 12, (k) => { const j = Math.floor(((k + 0.5 * (i % 2)) / 12) * P.length) % P.length; return [P[j][0] * 0.985, Z0 + (P[j][1] - Z0) * 0.9]; }, y + 0.3, 0.8); } }
  // roof terrace with timber-clad rounded rooms under trailing plants
  for (const [x, a] of [[-26, 13], [22, 15]]) { const R = at(round(a, 5.4, 3.4, lite ? 14 : 30), x, Z0 - 1.5); wall(B.wood, R, TOP + 0.3, TOP + 3.9); sweep(B.leaf, grow(R, 0.2), TOP + 3.3, flatEdge(0.9)); lid(B.lawn, grow(R, 0.2), TOP + 4.2); } for (const x of [-42, -2, 42]) box(B.pool, x, TOP + 0.2, Z0 + 6, 8, 0.4, 4); palms(B, lite ? 5 : 11, (i) => [-45 + i * (lite ? 22 : 9), Z0 + (i % 2 ? 8 : -8)], TOP + 0.3, 3.6);
  // open ground floor and the decks at each end
  wall(B.glow, rect(-X + 6, X - 6, Z0 - 7, Z0 + 7), 0.4, G0 - 0.4); posts(B.stone, rect(-X + 3, X - 3, Z0 - 10, Z0 + 10), 0, G0 - 0.2, 8.6, 0.9, 0.9);
  for (const s of [1, -1]) { box(B.stone, s * 69, 0, Z0, 36, 3.4, 34); box(B.lawn, s * 69, 3.4, Z0, 35, 0.15, 33); box(B.pave, s * 68, 3.5, Z0 + 2, 28, 0.15, 22); bushes(B, lite ? 6 : 18, (i) => [s * (53 + i * (lite ? 6 : 1.9)), Z0 - 15.4], 3.4, 1.4); palms(B, lite ? 4 : 9, (i) => [s * (55 + i * (lite ? 9 : 3.6)), Z0 + (i % 2 ? 14 : -12)], 3.4, 6.2); }
  box(B.pool, 69, 3.6, Z0 + 3, 23, 0.25, 9); box(B.pool, -68, 3.6, Z0 + 3, 16, 0.25, 8); if (!lite) for (let i = 0; i < 9; i++) box(B.cloth, 58 + i * 2.8, 3.6, Z0 + 10.4, 1.1, 0.5, 2.1);
  // road side: pergola with slats
  box(B.wood, 6, 5, Z0 - 20, 34, 0.5, 14); lid(B.leaf, rect(-10.8, 22.8, Z0 - 26.8, Z0 - 13.2), 5.6); if (!lite) for (let i = 0; i < 26; i++) box(B.wood, -10.5 + i * 0.62, 0, Z0 - 26.6, 0.18, 5, 0.5); for (const x of [9, 22]) box(B.stone, x, 0, Z0 - 26, 0.8, 5, 0.8); bushes(B, lite ? 5 : 16, (i) => [-10 + i * (lite ? 8 : 2.1), Z0 - 27], 5, 1);
  pave(B, -88, 88, Z0 - 34, Z0 + 20); box(B.lawn, 0, 0, Z0 + 37, 172, 0.25, 34); if (!lite) bushes(B, 110, (i) => [-83 + ((i * 61.3) % 166), Z0 + 27 + ((i * 7.7) % 25)], 0, 1.3 + 0.1); else bushes(B, 14, (i) => [-78 + i * 12, Z0 + 38 + (i % 3) * 5], 0, 2.2); palms(B, lite ? 8 : 22, (i) => [-80 + i * (lite ? 22 : 7.6), i % 2 ? Z0 + 23 : Z0 - 32], 0, 8.4); return assemble(B, M, skyward(TOP + 4.4));
}

/* Sereno, Fort Lauderdale (FSMY Architects + Planners). A pale champagne tower with softly rounded corners. The boulevard side has two tall sheets of glass with thin
 * upright fins, and between them open balconies beside louvred strips; the balconies wrap round the ends. A pool and curved timber-toned rooms on the roof. A drive with a fountain parts it
 * from a low garage in patterned and slatted panels. Front (+z) is Sunrise Boulevard, to the north; the garage is at +x, to the west.
 * The published views show the first plan of 76 homes; the city approved a larger one in May 2026 and no view of it was found. */
export function createSereno({ night = false, lite = false } = {}) {
  const G0 = 5, F = 3.32, N = 13, TOP = G0 + N * F, CX = -39, X = 26, Z = 12.2, M = {
    ...common(night), glass: glazing(night, { top: '#6d7480', bottom: '#c3bdb8', mullion: '#b9a88f', seed: 2611 }), edge: std({ color: 0xe9dcc6, roughness: 0.55 }), under: std({ color: 0xc9b596, roughness: 0.75 }), champ: std({ color: 0xd8c6a9, roughness: 0.5, metalness: 0.15 }), louvre: std({ color: 0x8c8a86, roughness: 0.7 }), wood: std({ color: 0xa87e59, roughness: 0.75 }), screen: std({ color: 0xaab6c6, roughness: 0.6 }), pave: PAVE(), lawn: std({ color: 0x6f9450, roughness: 0.95 }),
  };
  const B = buffers('champ', 'louvre', 'wood', 'screen', 'pave', 'lawn'), P = at(corners(-X, X, -Z, Z, [4.5, 4.5, 4.5, 4.5], lite ? 3 : 8), CX, 0), A = side(CX, Z, 0), K = side(CX, -Z, 180);
  floors(B, { plan: () => P, y0: G0, y1: TOP, F, lite, back: 2.1, tileW: 9 }); wall(B.glow, grow(P, -3), 0.4, G0 - 0.3); posts(B.champ, grow(P, -1), 0, G0, 7, 0.9, 0.9);
  // the two sheets of glass with fins, and the strips between them
  for (const [u, w] of [[-14.2, 13.2], [15.6, 11]]) { A.bx(B.glass, u, G0, -0.7, w, TOP - G0, 1.9); for (let i = 0, k = lite ? 4 : Math.round(w / 0.95); i <= k; i++) A.bx(B.champ, u - w / 2 + (i * w) / k, 1, 0.55, 0.14, TOP, 0.5); for (let f = 0; f <= N; f += lite ? 3 : 1) A.bx(B.edge, u, G0 + f * F - 0.2, 0.35, w, 0.28, 0.45); }
  for (const u of [-5.6, 1, 8.4]) { A.bx(B.louvre, u, G0, -0.7, 1.7, TOP - G0 + 0.6, 1.7); if (!lite) for (let f = 0; f < N * 3; f++) A.bx(B.champ, u, G0 + (f + 0.5) * (F / 3), 0.18, 1.7, 0.14, 0.12); } for (const u of [-14, -4.6, 4.6, 14]) K.bx(B.champ, u, G0, -0.7, 1.1, TOP - G0, 1.9);
  sweep(B.edge, P, TOP - 0.35, flatEdge(1)); lid(B.deck, P, TOP + 0.4); wall(B.rail, grow(P, -0.5), TOP + 0.6, TOP + 1.8);
  const R = at(corners(-7, 7, -8, 8.6, [5, 5, 2, 2], lite ? 3 : 8), CX + 17, 0); wall(B.champ, R, TOP + 0.4, TOP + 6); sweep(B.edge, R, TOP + 5.6, flatEdge(0.6)); lid(B.roof, R, TOP + 6); if (!lite) posts(B.wood, grow(R, 0.1), TOP + 0.6, TOP + 5.4, 0.9, 0.12, 0.16);
  const R2 = at(corners(-5, 5, -4, 4, [3, 3, 3, 3], lite ? 3 : 6), CX - 13, -4); wall(B.champ, R2, TOP + 0.4, TOP + 4.4); lid(B.roof, R2, TOP + 4.4); box(B.wood, CX + 5, TOP + 0.4, -6, 6, 3.4, 6); box(B.pool, CX + 1, TOP + 0.4, 4.6, 14, 0.4, 6); palms(B, lite ? 4 : 8, (i) => [CX - 23 + i * (lite ? 8 : 3.6), i % 2 ? 9 : -9], TOP + 0.4, 3.6); bushes(B, lite ? 6 : 18, (i) => [CX - 24 + i * (lite ? 6 : 1.9), 10.6], TOP + 0.4, 1);
  // entrance canopy, drive and fountain
  const C = at(corners(-7, 7, -5, 5, [4.6, 4.6, 4.6, 4.6], lite ? 4 : 9), -9, -1); sweep(B.edge, C, 4.4, flatEdge(0.7)); lid(B.edge, C, 5.1); lid(B.under, C, 4.42, false); for (const z of [-4, 3]) box(B.champ, -4.6, 0, z, 0.7, 4.4, 0.7);
  lid(B.champ, at(round(4, 4, 2, 24), 4, 3), 0.9); wall(B.champ, at(round(4, 4, 2, 24), 4, 3), 0, 0.9); lid(B.pool, at(round(3.3, 3.3, 2, 24), 4, 3), 1); box(B.pool, 4, 1, 3, 0.7, 1.8, 0.7);
  // garage
  const g0 = 14, g1 = 66, gH = 15.4, D = corners(g0, g1, -11.4, 11.6, [1, 1, 3, 1], 4); wall(B.edge, D, 0, gH); lid(B.deck, D, gH); sweep(B.edge, grow(D, 0.25), gH - 0.6, flatEdge(1.5)); for (const [S, w] of [[side((g0 + g1) / 2, 11.6, 0), g1 - g0], [side((g0 + g1) / 2, -11.4, 180), g1 - g0], [side(g0, 0, -90), 23]] as any) { const k = Math.round(w / 7.4); for (let i = 0; i < k; i++) { const u = -w / 2 + ((i + 0.5) * w) / k, wood = i % 3 === 1; for (const y of [3.6, 7.4, 11.2]) { S.bx(wood ? B.wood : B.screen, u, y, 0.1, w / k - (wood ? 2.4 : 0.3), 3, 0.2); if (!lite && wood) for (let j = 0; j < 8; j++) S.bx(B.under, u - (w / k - 2.4) / 2 + (j + 0.5) * ((w / k - 2.4) / 8), y, 0.24, 0.16, 3, 0.14); if (!lite && !wood) for (let j = 0; j < 7; j++) S.bx(j % 2 ? B.edge : B.louvre, u - w / k / 2 + (j + 0.6) * (w / k / 7.3), y + 0.3 + ((j * 7) % 5) * 0.35, 0.22, 0.75, 0.7, 0.06); } } }
  box(B.champ, 33, gH, 4, 17, 3.6, 0.3); box(B.champ, 33, gH, -8, 17, 3.6, 0.3); for (const x of [24.5, 41.5]) box(B.champ, x, gH, -2, 0.3, 3.6, 12); box(B.pool, 33, gH + 0.05, -2, 15, 0.1, 10); box(B.edge, 18, gH, -4, 6, 5.4, 6); box(B.edge, 55, gH, -1, 18, 2.6, 12); bushes(B, lite ? 5 : 14, (i) => [44 + i * (lite ? 4.6 : 1.6), 9.4], gH, 1);
  pave(B, -68, 68, -14, 16); box(B.lawn, 0, 0, 15.4, 134, 0.2, 2.6); palms(B, lite ? 9 : 26, (i) => [-66 + i * (lite ? 16 : 5.2), 15.2 + (i % 2)], 0, 8); bushes(B, lite ? 8 : 34, (i) => [-66 + i * (lite ? 17 : 3.9), 14.4], 0, 1.2); bushes(B, 10, (i) => [-2 + Math.cos(i) * 2 + 6, 3 + Math.sin(i * 1.3) * 7], 0, 1); return assemble(B, M, skyward(TOP + 6));
}

/* The Darwyn, Wynwood (Arquitectonica), on our map as Alchemy Wynwood. A white grid, each square two floors high, with grey homes and balconies inside it. Large openings with round corners
 * and timber linings break the grid at the street corner and along the front; painted panels in broad stripes wrap the garage floors over the shops. The stripes here are our own.
 * Front (+z) is NW 23rd Street, to the north; the corner with North Miami Avenue is at -x. */
export function createDarwyn({ night = false, lite = false } = {}) {
  const G0 = 5.4, A0 = 13, F = 3.15, C = 2 * F, R = 5, TOP = A0 + R * C, H = 50.3, X = 36, Z1 = 26.4, Z0 = -10.6, ZE = -27, n = lite ? 3 : 8, M = {
    ...common(night), glass: glazing(night, { top: '#3d464d', bottom: '#9a9a94', mullion: '#2a2c2e', seed: 2621 }), edge: std({ color: 0xf3f2ee, roughness: 0.6 }), under: std({ color: 0xc9c5bd, roughness: 0.8 }), white: std({ color: 0xf1f0ec, roughness: 0.65 }), grey: std({ color: 0x8b8881, roughness: 0.85 }), dark: std({ color: 0x3a3b3d, roughness: 0.6 }), wood: std({ color: 0xb97a3c, roughness: 0.7, emissive: 0xa8642a, emissiveIntensity: night ? 0.35 : 0.06 }), teal: std({ color: 0x4e9aa0, roughness: 0.8 }), sand: std({ color: 0xd9b36a, roughness: 0.8 }), rust: std({ color: 0xa9502e, roughness: 0.8 }), pale: std({ color: 0xbfd9d6, roughness: 0.8 }), pave: PAVE(),
  };
  const B = buffers('white', 'grey', 'dark', 'wood', 'teal', 'sand', 'rust', 'pale', 'pave'), L = ccw([[-X, ZE], [-3, ZE], [-3, Z0], [X, Z0], [X, Z1], [-X, Z1]] as Pt[]);
  wall(B.grey, grow(L, -1.7), A0, TOP); lid(B.deck, grow(L, -0.4), TOP + 0.2); lid(B.under, grow(L, -0.2), A0 - 0.1, false); wall(B.glow, grow(L, -1.6), 0.3, G0 - 0.5); wall(B.white, grow(L, -0.7), G0, A0);
  // one face of the grid. `big` lists openings: [first bay, bays, first row from the top, rows]
  const face = (S, w: number, bays: number, big: number[][] = [], art = true) => {
    const g = w / bays, U = (i: number) => -w / 2 + i * g, open = (i: number, r: number) => big.some(([a, b, c, d]) => i >= a && i < a + b && r >= c && r < c + d), Y = (r: number) => TOP - r * C;
    for (let i = 0; i <= bays; i++) for (let r = 0; r < R; r++) if (!(open(i - 1, r) && open(i, r))) S.bx(B.white, U(i), Y(r + 1), -0.5, 0.75, C, 1.3);
    for (let r = 0; r <= R; r++) for (let i = 0; i < bays; i++) if (!(open(i, r - 1) && open(i, r))) S.bx(B.white, U(i) + g / 2, Y(r) - 0.38, -0.5, g + 0.75, 0.76, 1.3);
    for (let i = 0; i < bays; i++) for (let r = 0; r < R; r++) { if (open(i, r)) continue; for (let f = 0; f < 2; f++) { const y = Y(r + 1) + f * F, u = U(i) + g / 2; if (f) S.bx(B.under, u, y - 0.15, -0.8, g, 0.3, 1.4); S.bx(B.glass, u - g * 0.2, y + 0.3, -1.6, g * 0.36, F - 0.8, 0.3); S.bx(B.glass, u + g * 0.27, y + 0.3, -1.6, g * 0.2, F - 0.8, 0.3); S.bx(B.rail, u, y + 0.35, -0.2, g - 0.7, 1, 0.05); if (!lite) { S.bx(B.dark, u, y + 1.35, -0.2, g - 0.7, 0.07, 0.07); for (let k = 0; k < 9; k++) S.bx(B.dark, U(i) + 0.6 + k * ((g - 1.2) / 8), y + 0.35, -0.2, 0.05, 1, 0.05); } } }
    for (const [a, b, c, d] of big) { const u0 = U(a) + 0.38, u1 = U(a + b) - 0.38, y1 = Y(c) - 0.38, y0 = Y(c + d) + 0.38, m = (u0 + u1) / 2, ww = u1 - u0; S.bx(B.glass, m, y0, -2.1, ww, y1 - y0, 0.4); for (const u of [u0 + 0.3, u1 - 0.3]) S.bx(B.wood, u, y0, -0.9, 0.6, y1 - y0, 2); S.bx(B.wood, m, y1 - 0.5, -0.9, ww, 0.5, 2); S.bx(B.wood, m, y0, -0.9, ww, 0.4, 2); rounds(S, B.white, u0, u1, y1, 1.9, 0.13, n); feet(S, B.white, u0, u1, y0, 1.9, 0.13, n); if (!lite) for (let k = 1; k < ww / 1.5; k++) S.bx(B.wood, u0 + (k * ww) / Math.round(ww / 1.5), y0, -1.75, 0.14, y1 - y0, 0.3); for (let y = y0 + F; y < y1 - 1; y += F) S.bx(B.wood, m, y, -1.7, ww, 0.3, 0.4); }
    // painted garage panels and shops
    const T = ['teal', 'pale', 'sand', 'teal', 'rust', 'sand', 'pale', 'teal', 'sand', 'rust', 'pale'], k = art ? Math.round(w / 3.4) : 0; for (let i = 0; i < k; i++) { const u = -w / 2 + ((i + 0.5) * w) / k; S.bx(B[T[(i * 3 + bays) % T.length]], u, G0 + 1, 0.05, w / k + 0.02, A0 - G0 - 1.6, 0.3); if (!lite) beam(B[T[(i * 5 + 2) % T.length]], S.p(u - 0.7, G0 + 1.1, 0.24), S.p(u + 0.8, A0 - 0.8, 0.24), 0.9, 0.06, S.p(1, 0, 0).map((v, j) => v - S.p(0, 0, 0)[j])); }
    S.bx(B.white, 0, G0 - 0.5, 0, w, 1.5, 1); S.bx(B.white, 0, A0 - 0.6, 0, w, 0.8, 1); if (art) { const q = Math.round(w / 6.2); for (let i = 0; i <= q; i++) { const u = -w / 2 + (i * w) / q; S.bx(B.white, u, 0, -0.1, 0.9, G0, 1); if (i < q) rounds(S, B.white, u + 0.45, u + w / q - 0.45, G0 - 0.4, 1.3, 0.38, n); } }
  };
  face(side(0, Z1, 0), 2 * X, 11, [[0, 1, 1, 2], [0, 3, 4, 1], [3, 2, 0, 1], [6, 1, 1, 2]]); face(side(-X, (ZE + Z1) / 2, -90), Z1 - ZE, 8, [[7, 1, 1, 2], [6, 2, 4, 1], [3, 1, 0, 2], [0, 4, 4, 1]]); face(side(X, (Z0 + Z1) / 2, 90), Z1 - Z0, 6); face(side((X - 3) / 2, Z0, 180), X + 3, 6, [], false); face(side(-19.5, ZE, 180), 33, 5, [], false); face(side(-3, (ZE + Z0) / 2, 90), Z0 - ZE, 3, [], false);
  // roof: pool at the avenue end, a timber-framed room over the front, a white block behind
  box(B.pool, -25, TOP + 0.2, -8, 9, 0.5, 21); box(B.white, 22, TOP, 6, 18, H - TOP, 18); box(B.pale, 12.95, TOP + 1, 6, 0.1, 2.6, 9); box(B.wood, -2, H - 1.4, 13, 24, 0.9, 20); box(B.glass, -2, TOP + 0.2, 11, 20, H - TOP - 1.6, 13); for (const x of [-13.4, -5.8, 1.8, 9.4]) box(B.wood, x, TOP, 22.4, 0.6, H - TOP - 0.8, 0.6); if (!lite) for (let i = 0; i < 7; i++) { box(B.white, -32.6, TOP + 0.2, -22 + i * 4, 2.6, 2.5, 0.2); box(B.white, -32.6, TOP + 2.6, -20 + i * 4, 2.8, 0.2, 3.4); } box(B.grey, -10, TOP, -20, 9, 3, 9);
  wall(B.rail, grow(L, -0.7), TOP + 0.4, TOP + 1.6); palms(B, lite ? 5 : 13, (i) => [-18 + (i % 4) * 2.6, -16 + (i >> 2) * 9], TOP + 0.2, 4.6); bushes(B, lite ? 8 : 26, (i) => [i % 2 ? -34.4 : -17, 22 - i * (lite ? 5 : 1.8)], TOP + 0.2, 1);
  pave(B, -X - 6, X + 4, ZE - 2, Z1 + 6); for (let i = 0; i < (lite ? 4 : 8); i++) tree(B, -30 + i * (lite ? 18 : 9), Z1 + 4, 6, i); palms(B, lite ? 4 : 9, (i) => [-X - 4, ZE + 3 + i * (lite ? 13 : 6)], 0, 7.4); bushes(B, lite ? 6 : 20, (i) => [-30 + i * (lite ? 11 : 3.3), Z1 + 4.4], 0, 1); return assemble(B, M, skyward(H));
}

/* Ella Miami Beach (Arquitectonica). Seven floors of white balconies framed in rows of openings with round corners, over a three-storey base of slim columns and pale upright fins
 * round the garage. The top floor stands back under a dark band and a timber soffit, with a curved crown and a long roof pool.
 * Front (+z) is the long north side; Abbott Avenue, with the shop, is at -x, to the east. */
export function createElla({ night = false, lite = false } = {}) {
  const G0 = 4.8, A0 = 12.6, F = 3.25, N = 6, TOP = A0 + N * F, X = 36, Z = 13.6, n = lite ? 3 : 7, M = {
    ...common(night), glass: glazing(night, { top: '#5a6f86', bottom: '#b4bcc0', mullion: '#3a4048', seed: 2631 }), edge: std({ color: 0xf6f5f2, roughness: 0.5 }), under: std({ color: 0xc99a62, roughness: 0.75, emissive: 0xb87a3c, emissiveIntensity: night ? 0.5 : 0.08 }), white: std({ color: 0xf5f4f1, roughness: 0.6 }), fin: std({ color: 0xdccfb8, roughness: 0.7 }), dark: std({ color: 0x3c4250, roughness: 0.6 }), pink: std({ color: 0xe6c4b4, roughness: 0.8 }), wood: std({ color: 0xb28455, roughness: 0.8 }), pave: PAVE(),
  };
  const B = buffers('white', 'fin', 'dark', 'pink', 'wood', 'pave'), P = corners(-X, X, -Z, Z, [3, 3, 3, 3], lite ? 3 : 7), prof: Pt[] = [[-0.3, 0], [0, 0.2], [0, 0.75], [-0.12, 0.9]];
  for (let i = 0; i <= N; i++) { const y = A0 + i * F; sweep(B.edge, P, y - 0.45, lite ? flatEdge(0.9) : prof); lid(B.edge, grow(P, -0.1), y + 0.42); lid(B.under, grow(P, -0.3), y - 0.42, false); if (i < N) { wall(B.glass, grow(P, -2.2), y + 0.4, y + F - 0.4, { tileW: 10, tileH: F * 8, v0: A0 }); wall(B.rail, grow(P, -0.15), y + 0.45, y + 1.4); } }
  // uprights with rounded openings
  for (const [S, w] of [[side(0, Z, 0), 2 * X], [side(0, -Z, 180), 2 * X], [side(-X, 0, -90), 2 * Z], [side(X, 0, 90), 2 * Z]] as any) { const s = w - 5.4, k = Math.round(s / 9.6), g = s / k; for (let i = 0; i <= k; i++) { const u = -s / 2 + i * g; S.bx(B.white, u, A0, -0.75, 0.55, TOP - A0, 1.4); if (i === k) continue; for (let f = 0; f < N; f++) { const y0 = A0 + f * F + 0.42, y1 = A0 + (f + 1) * F - 0.42; rounds(S, B.white, u + 0.27, u + g - 0.27, y1, 1, -0.06, n); feet(S, B.white, u + 0.27, u + g - 0.27, y0, 0.8, -0.06, n); } } }
  // base: slim columns, fins round the garage floors, a shop at the avenue corner
  const D = grow(P, -1.6); wall(B.dark, grow(D, -0.8), G0, A0 - 0.4); wall(B.pink, grow(D, -2.4), 0, G0 + 0.2); posts(B.fin, grow(P, -0.7), 0, A0 - 0.4, 8.2, 0.7, 0.7); posts(B.fin, D, G0, A0 - 0.5, lite ? 2.4 : 0.8, 0.13, 0.5); for (const y of [G0 - 0.1, (G0 + A0) / 2]) sweep(B.fin, D, y, flatEdge(0.35)); lid(B.under, D, G0, false); box(B.glow, -X + 8, 0.4, Z - 4.4, 13, G0 - 1, 2.4); box(B.glow, -X + 4.2, 0.4, 0, 1, G0 - 1, 18);
  // top floor, dark band, crown and pool
  const Q = at(corners(-X + 1.6, X - 9, -Z + 1.6, Z - 1.6, [2.4, 2.4, 2.4, 2.4], lite ? 3 : 7), 0, 0), T = TOP + F + 0.5; wall(B.glass, grow(Q, -1.8), TOP + 0.4, T, { tileW: 10, tileH: F * 8 }); posts(B.white, grow(Q, -0.6), TOP + 0.4, T, 9, 0.5, 0.7); sweep(B.dark, Q, T - 0.2, flatEdge(1.5)); sweep(B.edge, grow(Q, 0.08), T - 0.35, flatEdge(0.3)); lid(B.under, Q, T - 0.18, false); lid(B.deck, Q, T + 1.1); wall(B.rail, grow(Q, -0.3), T + 1.3, T + 3.2); wall(B.rail, grow(P, -0.3), TOP + 0.45, TOP + 1.5);
  const W = at(corners(-13, 13, -7.6, 7.6, [6, 6, 6, 6], lite ? 4 : 9), 0, -2.6); wall(B.glass, grow(W, -1.4), T + 1.1, T + 4, { tileW: 10, tileH: F * 8 }); posts(B.white, grow(W, -0.8), T + 1.1, T + 4, 6, 0.4, 0.5); sweep(B.dark, W, T + 4, flatEdge(2.3)); sweep(B.edge, grow(W, 0.08), T + 3.85, flatEdge(0.3)); lid(B.under, W, T + 4, false); lid(B.roof, W, T + 6.2); box(B.pool, -24, T + 1.1, 2, 13, 0.4, 6); box(B.wood, -24, T + 1.05, -5, 16, 0.12, 7); if (!lite) for (let i = 0; i < 6; i++) box(B.white, -30 + i * 2.4, T + 1.2, -4.6, 1, 0.45, 2); palms(B, lite ? 3 : 7, (i) => [16 + i * (lite ? 4 : 1.7), i % 2 ? 7 : -7], T + 1.1, 3.6);
  pave(B, -X - 4, X + 3, -Z - 2.4, Z + 3); for (let i = 0; i < 3; i++) tree(B, -X - 2.6, -10 + i * 10, 6, i); palms(B, lite ? 5 : 12, (i) => [-28 + i * (lite ? 14 : 5.6), Z + 2], 0, 7); bushes(B, lite ? 6 : 26, (i) => [-20 + i * (lite ? 10 : 2.1), Z + 2], 0, 1); return assemble(B, M, skyward(T + 6.4));
}
