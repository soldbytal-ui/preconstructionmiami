// @ts-nocheck
// Sixth batch of hand-built towers: St. Regis Residences Brickell, LOFTY Brickell, Andare, Viceroy Fort Lauderdale (both towers) and
// The Standard Brickell. Worked out from the architects' and developers' published renderings and a published key plan; heights
// and storeys come from our listing data. Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import * as THREE from 'three';
import { nb, rrect, grow, ccw, wall, lid, ring, sweep, beam, box, palm, quad, normals, assemble, type Pt, type Buf } from './heroSurface';
import { std, common, glazing, sheet, skyward, once } from './heroFive';
import { flatEdge, round, floors, cap, greens } from './heroBatch3';
import { buffers, strip, slats } from './heroBatch5';

type V = [number, number, number];
const circle = (r: number, cx: number, cz: number, n: number): Pt[] => ccw(Array.from({ length: n }, (_, i) => [cx + Math.cos((i / n) * Math.PI * 2) * r, cz + Math.sin((i / n) * Math.PI * 2) * r] as Pt));
const slim: Pt[] = [[-0.5, 0], [0, 0.12], [0, 0.5], [-0.35, 0.62]];

/* The St. Regis Residences, Brickell (Robert A.M. Stern). A cream and blue tower with the air of an ocean liner: a rounded body with
 * long balconies, a drum of open terraces on one side that steps back as it climbs, tall columned loggias at three levels, and a
 * curved cream crown with a round window and a mast. */
export function createStRegisBrickell({ night = false, lite = false } = {}) {
  const H = 166.2, BASE = 15, F = 3.2, n = lite ? 20 : 40, M = {
    ...common(night), glass: glazing(night, { top: '#5b8aa8', bottom: '#b9d5e0', mullion: '#e6e1d3', seed: 301 }), bay: sheet(night, { top: '#4f86ab', bottom: '#a9cfe2', bays: 9, seed: 302 }), edge: std({ color: 0xf1e8d6, roughness: 0.5 }), under: std({ color: 0xc9b795, roughness: 0.8 }), cream: std({ color: 0xf4ecdc, roughness: 0.55, side: THREE.DoubleSide }), stone: std({ color: 0xd8c6a8, roughness: 0.8 }), mast: std({ color: 0xffffff, metalness: 0.3, roughness: 0.3 }),
  };
  const B = buffers('bay', 'cream', 'stone', 'mast'), body = round(1, 1, 3.4, n), put = (w, d, cx, cz): Pt[] => ccw(body.map(([x, z]) => [x * w / 2 + cx, z * d / 2 + cz] as Pt));
  const main = put(33, 27, -4, -1.5), up = put(30, 23, -3.6, -2.5), T0 = 138, T1 = 152;
  floors(B, { plan: () => main, y0: BASE, y1: T0, F, lite, back: 1.8, tileW: 20, prof: slim }); cap(B, main, T0, 0.1); floors(B, { plan: () => up, y0: T0, y1: T1, F, lite, back: 1.8, tileW: 20, prof: slim }); cap(B, up, T1, 0.1);
  // the smooth blue bay with its ladder of shorter balconies
  for (const s of [1, -1]) { const z = s > 0 ? 12 : -15, P = rrect(13, 2.4, 0.4, 1, -3.4, z); wall(B.bay, P, BASE, T0 + 6, { tileW: 12, tileH: F * 8 }); lid(B.cream, P, T0 + 6); for (let y = BASE + F, i = 0; y < 118; y += F * (lite ? 2 : 1), i++) { const w = y < 48 ? 11 : 7.4, S = rrect(w, 3.2, 1.2, lite ? 1 : 3, y < 48 ? -3.4 : -1.2, z + 1.3 * s); sweep(B.edge, S, y - 0.3, lite ? flatEdge(0.8) : slim); lid(B.edge, S, y + 0.25); lid(B.under, S, y - 0.28, false); if (!lite) wall(B.rail, S, y + 0.3, y + 1.3); } }
  // the drum of terraces, stepping back, with columned loggias
  const dx = 11, dz = 2.5, m = lite ? 16 : 34; let y = BASE;
  for (const [r, top] of [[12.4, 47], [12, 94], [11.6, 136], [9.6, 146], [7.6, 153]] as const) { const P = circle(r, dx, dz, m), hall = top < 140 ? 6.4 : 0; floors(B, { plan: () => P, y0: y, y1: top - hall, F, lite, back: 2.4, tileW: 18, prof: slim }); const t = top - hall; sweep(B.edge, grow(P, 0.5), t - 0.4, flatEdge(1)); lid(B.edge, grow(P, 0.4), t + 0.55); lid(B.under, P, t - 0.38, false);
    if (hall) { wall(B.glass, circle(r - 4.2, dx, dz, m), t, top, { tileH: 26, tileW: 18 }); const c = lite ? 6 : 9; for (let i = 0; i < c; i++) { const a = -1.9 + (i / (c - 1)) * 3.9; box(B.cream, dx + Math.cos(a + 0.4) * (r - 1), t, dz + Math.sin(a + 0.4) * (r - 1), 0.75, hall, 0.75); } }
    if (!hall || top > 130) greens(B, circle(r - 1.2, dx, dz, 7).filter((p) => p[0] > dx - 2), top + (hall ? 0 : 0.6), 0.6, true); y = top; }
  lid(B.roof, circle(7.6, dx, dz, m), 153.4); wall(B.bay, circle(4.8, dx, dz, m), 153, 156.5); sweep(B.edge, circle(6.4, dx, dz, m), 156.4, flatEdge(0.7)); lid(B.edge, circle(6.3, dx, dz, m), 157.1);
  // the crown: a curved cream wall that rises to the city end, a porthole and a mast
  const cr = put(27, 18, -4.6, -2.5); wall(B.bay, grow(cr, -0.6), T1, 157, { tileW: 14 }); for (let i = 0; i < cr.length; i++) { const p = cr[i], q = cr[(i + 1) % cr.length], N = normals(cr), j = (i + 1) % cr.length, h = (x) => 158 + 8.2 * Math.min(1, Math.max(0, (8 - x) / 17)) ** 0.7, a = N[i], b = N[j]; quad(B.cream, [p[0], 156, p[1]], [q[0], 156, q[1]], [q[0], h(q[0]), q[1]], [p[0], h(p[0]), p[1]], [a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 0, b[1]], [a[0], 0, a[1]]); quad(B.cream, [p[0], h(p[0]), p[1]], [q[0], h(q[0]), q[1]], [q[0] * 0.9, h(q[0]), q[1] * 0.8], [p[0] * 0.9, h(p[0]), p[1] * 0.8], [0, 1, 0], [0, 1, 0], [0, 1, 0], [0, 1, 0]); }
  lid(B.roof, cr, 157.5); for (const s of [1, -1]) { const z = s > 0 ? 6.62 : -11.62, C = circle(1.5, 0, 0, 18).map(([a, b]) => [-7 + a, 161.6 + b, z] as V); for (let i = 0; i < C.length; i++) quad(B.bay, [-7, 161.6, z], C[i], C[(i + 1) % C.length], [-7, 161.6, z], [0, 0, s], [0, 0, s], [0, 0, s], [0, 0, s]); } beam(B.mast, [-12.6, T1, 6.8], [-12.6, H + 3, 6.8], 0.45, 0.45); sweep(B.edge, grow(cr, 0.7), 156, flatEdge(0.6));
  // columned base, terraces and pool toward the bay
  for (const P of [grow(main, -1.8), circle(9.6, dx, dz, m)]) wall(B.glass, P, 0, BASE, { tileH: 40, tileW: 20 }); for (const P of [main, circle(12.4, dx, dz, m)]) { lid(B.under, P, BASE - 0.32, false); sweep(B.stone, grow(P, 0.2), BASE - 2.4, flatEdge(2)); const c = lite ? 10 : 20; for (let i = 0; i < c; i++) { const p = grow(P, -0.7)[Math.floor((i / c) * P.length)]; box(B.stone, p[0], 0, p[1], 1.1, BASE - 2, 1.1); } }
  for (const [w, d, z, h] of [[70, 58, 8, 4.4], [60, 42, 1, 8]]) { const P = rrect(w, d, 14, lite ? 3 : 8, 2, z); wall(B.stone, P, 0, h); sweep(B.edge, grow(P, 0.4), h - 0.5, flatEdge(0.9)); lid(B.deck, grow(P, 0.3), h + 0.35); greens(B, grow(P, -2.6), h + 0.3, 1.2, lite); } lid(B.pool, put(30, 8, 4, 31), 4.95); return assemble(B, M, skyward(H));
}

/* LOFTY Brickell (Arquitectonica). Pale balcony ribbons round softened corners, cut once by a dark open floor where a black-lipped
 * terrace leans out over the river, and tied off by a dark loop at the roof with a garden inside one corner. The long base runs
 * back to 7th Street: perforated metal crossed by planted lines, and a tall screen round its corner. */
export function createLofty({ night = false, lite = false } = {}) {
  const H = 164.7, POD = 38.1, F = 3.32, CZ = 30, CUT = 122, TOP = 153, n = lite ? 3 : 7, M = {
    ...common(night), glass: glazing(night, { top: '#46525c', bottom: '#a8b3b8', mullion: '#c9c6bf', seed: 311 }), edge: std({ color: 0xf2eee6, roughness: 0.45 }), under: std({ color: 0xc8bba6, roughness: 0.8 }), black: std({ color: 0x625f5d, metalness: 0.35, roughness: 0.4 }), blue: std({ color: 0x86a5bb, metalness: 0.2, roughness: 0.4 }), dark: std({ color: 0x2b333b, roughness: 0.7 }), wood: std({ color: 0xb98d62, roughness: 0.6 }), led: std({ color: 0xf6cfb2, roughness: 0.4, emissive: 0xffa877, emissiveIntensity: night ? 1.4 : 0.3 }),
  };
  const B = buffers('black', 'blue', 'dark', 'wood', 'led'), P = rrect(31, 46, 7.5, n, 0, CZ);
  const prof: Pt[] = lite ? [[-0.2, 0], [0, 1.4]] : [[-0.6, 0], [0, 0.2], [0, 1.15], [-0.35, 1.35]];
  // glassier floors by the river down to the ground, then the ribbons
  const low = rrect(34, 50, 6, n, 0, CZ + 1); floors(B, { plan: () => low, y0: 6, y1: POD, F: 4, lite, back: 1.4, tileW: 20, prof: slim }); wall(B.glow, grow(low, -2.5), 0, 6); lid(B.under, low, 5.6, false); cap(B, low, POD, 0.1);
  floors(B, { plan: () => P, y0: POD + 3.4, y1: CUT, F, lite, back: 1.9, tileW: 20, prof }); wall(B.dark, grow(P, -3), POD, POD + 3.4); lid(B.under, P, POD + 3, false);
  wall(B.dark, grow(P, -2.6), CUT, CUT + 3.6); sweep(B.edge, P, CUT - 0.35, prof); lid(B.deck, grow(P, -0.3), CUT + 0.5); floors(B, { plan: () => P, y0: CUT + 3.6, y1: TOP, F, lite, back: 1.9, tileW: 20, prof }); lid(B.under, P, CUT + 3.2, false);
  // the leaning terrace over the river
  const ter = ccw(Array.from({ length: lite ? 14 : 30 }, (_, i, A = lite ? 14 : 30) => { const a = (i / A) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = (Math.abs(c) ** 4 + Math.abs(s) ** 4) ** -0.25; return [-3 + 14.5 * c * k, CZ + 21 + 6.4 * s * k] as Pt; })); for (const [y, h] of [[CUT - 3.6, 2.6], [CUT + 2.7, 1.5]]) { sweep(B.black, ter, y, [[-0.9, 0], [0, 0.5], [0, h - 0.4], [-0.5, h]]); lid(B.wood, grow(ter, -0.8), y + 0.02, false); lid(B.deck, grow(ter, -0.4), y + h - 0.05); } wall(B.rail, grow(ter, -0.4), CUT - 1, CUT + 0.4);
  // roof: loop, garden corner, plant room
  sweep(B.edge, P, TOP - 0.35, prof); lid(B.deck, grow(P, -0.3), TOP + 0.6); const inner = rrect(23, 26, 3, n, 2, CZ - 7); wall(B.glass, inner, TOP, H - 2.6, { tileH: F * 8, tileW: 18 }); lid(B.roof, inner, H - 2.6); const L = grow(P, 0.3), I = grow(P, -3.4); sweep(B.black, L, H - 2.6, [[-0.3, 0], [0, 0.4], [0, 2.3], [-0.3, 2.6]]); ring(B.black, I, grow(L, -0.3), H, true); ring(B.black, I, grow(L, -0.3), H - 2.6, false); for (let i = 0; i < I.length; i++) { const a = I[i], b = I[(i + 1) % I.length], N = normals(I), p = N[i], q = N[(i + 1) % I.length]; quad(B.black, [a[0], H - 2.6, a[1]], [b[0], H - 2.6, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], [-p[0], 0, -p[1]], [-q[0], 0, -q[1]], [-q[0], 0, -q[1]], [-p[0], 0, -p[1]]); }
  for (const [x, z] of [[14, CZ + 8], [14, CZ - 4], [14, CZ - 16], [-14, CZ - 4], [-14, CZ - 16], [6, CZ + 21.4]]) box(B.black, x, TOP, z, 1, H - TOP - 2, 3.4); greens(B, [[-10, CZ + 16], [-5, CZ + 18], [-11, CZ + 10], [1, CZ + 18], [-6, CZ + 13]], TOP + 0.6, 1.1, lite);
  // the base toward 7th Street belongs to The Standard, whose own model stands there
    greens(B, grow(low, 5).filter((p) => p[1] > 40), 0, 1.4, lite); return assemble(B, M, skyward(H));
}

/* Andare Residences by Pininfarina (Fort Lauderdale). White ribbons that ripple across the broad side, each floor's waves shifted a
 * little from the one below so they run down the tower on the diagonal; the roof steps down at one end in planted terraces. The base
 * is a box of green and gold glass fins with a pointed arch for an entrance. */
export function createAndare({ night = false, lite = false } = {}) {
  const H = 155, POD = 25, BASE = 34, N = 35, F = (H - 2.5 - BASE) / N, m = lite ? 22 : 54, M = {
    ...common(night), glass: glazing(night, { top: '#31485a', bottom: '#93aebd', mullion: '#c4ccd0', seed: 321 }), edge: std({ color: 0xf3f4f3, metalness: 0.08, roughness: 0.38 }), under: std({ color: 0xc3c4c2, roughness: 0.75 }), pane: std({ color: 0x3c5a47, metalness: 0.4, roughness: 0.25 }), g1: std({ color: 0x5f8f4e, metalness: 0.2, roughness: 0.35 }), g2: std({ color: 0xb9a75a, metalness: 0.25, roughness: 0.35 }), g3: std({ color: 0x8fb67a, metalness: 0.2, roughness: 0.35 }), white: std({ color: 0xf6f5f1, roughness: 0.45 }),
  };
  const B = buffers('pane', 'g1', 'g2', 'g3', 'white'), end = (y) => { const t = (y - 126) / (H - 126); return t < 0 ? 18.5 : 18.5 - 13 * Math.min(1, Math.floor(t * 5) / 4); };
  const plan = (y): Pt[] => { const R = end(y), w = R + 18.5, c = (R - 18.5) / 2, grew = 0.35 + 0.65 * Math.min(1, (y - BASE) / 55), P = round(w / 2, 13.5, 6, m); return P.map(([x, z]) => { const X = x + c, k = Math.max(0, z / 13.5) ** 2, fade = Math.min(1, Math.max(0, (X + 16) / 9)); return [X, z + k * fade * grew * 2.5 * Math.sin(X * 0.62 + (y - BASE) * 0.115) + (z < 0 ? -0.5 * Math.sin(X * 0.4) * grew : 0)] as Pt; }); };
  floors(B, { plan, y0: BASE, y1: H - 2.5, F, lite, back: 2.4, tileW: 20, prof: lite ? [[0, 0], [0, 1.1]] : [[-0.6, 0], [0, 0.25], [0, 0.9], [-0.4, 1.1]] }); lid(B.under, plan(BASE), BASE - 0.36, false);
  let prev = 18.5; for (let i = 0; i < N; i++) { const y = BASE + i * F, e = end(y); if (e < prev - 0.1) { lid(B.deck, grow(ccw(plan(y - F)), -0.5), y + 0.2); greens(B, [[e + 1.6, 7], [e + 1.4, 0], [e + 1.6, -7]], y + 0.2, 0.9, true); prev = e; } } const T = ccw(plan(H - 3)); sweep(B.edge, grow(T, 0.7), H - 2.6, [[-1, 0], [0, 0.4], [0, 1.9], [-0.6, 2.5]]); lid(B.roof, grow(T, 0.2), H - 0.3); lid(B.under, T, H - 2.5, false);
  // amenity floors, then the finned box
  const mid = ccw(rrect(38, 28, 5, 4)); wall(B.glow, grow(mid, -2.5), POD, BASE); for (const y of [POD + 4.6]) { sweep(B.edge, mid, y, flatEdge(0.7)); lid(B.edge, mid, y + 0.7); lid(B.under, mid, y, false); } if (!lite) for (const [x, z] of [[-14, 11], [-5, 12], [5, 12], [14, 11], [-14, -11], [0, -12], [14, -11]]) box(B.white, x, POD, z, 0.9, BASE - POD, 0.9);
  const pod = rrect(56, 44, 5, lite ? 3 : 6), col = (i) => ['g1', 'g3', 'g2', 'g1', 'g2', 'g3', 'g1'][(i * 3 + ((i * i) % 11)) % 7]; wall(B.pane, grow(pod, -0.6), 7, POD); for (let j = 0; j < 4; j++) { const y = 7 + j * 4.5; slats(B, pod, y + 0.25, () => y + 4.2, lite ? 3 : 1.25, lite ? 2.2 : 0.75, (i) => col(i + j * 4)); if (!lite) sweep(B.white, grow(pod, -0.2), y, flatEdge(0.2)); }
  sweep(B.white, grow(pod, 0.4), POD - 0.2, flatEdge(1.2)); lid(B.deck, grow(pod, 0.2), POD + 0.4); lid(B.under, pod, 7, false); wall(B.glow, grow(pod, -3), 0, 7); if (!lite) for (const x of [-25, -12, 12, 25]) for (const z of [-19, 19]) box(B.white, x, 0, z, 1, 7, 1);
  // the pointed arch, on the two sides that meet at the entrance corner
  const q = lite ? 6 : 14, arch = (s) => Array.from({ length: q + 1 }, (_, i) => { const t = i / q; return [s * (7.5 * (1 - t ** 1.9) + 2.2 * (1 - t) ** 6), 14.5 * t] as Pt; }); for (const [o, side] of [[(u, y): V => [u - 12, y, 22.7], [0, 0, 1]], [(u, y): V => [-28.7, y, u + 6], [1, 0, 0]]] as const) for (const s of [1, -1]) { const A = arch(s); strip(B.white, A.map(([u, y]) => o(u, y)), 1.6, 0.9, side as V); for (let i = 0; i < q; i++) { const nn = side[2] ? [0, 0, 1] : [-1, 0, 0]; quad(B.glow, o(0, A[i][1]), o(A[i][0], A[i][1]), o(A[i + 1][0], A[i + 1][1]), o(0, A[i + 1][1]), nn, nn, nn, nn); } }
  greens(B, grow(pod, -3), POD + 0.4, 1.2, lite); greens(B, grow(pod, 6), 0, 1.5, lite); return assemble(B, M, skyward(H));
}

/* Viceroy Residences Fort Lauderdale. Two slim white towers looking at each other across a green wall: each has one tall frame that
 * rises up its inner edge, bends over the roof and shades a planted terrace. Timber-coloured screens in rounded frames below. */
export function createViceroyFortLauderdale({ night = false, lite = false } = {}) {
  const H = 153.3, POD = 30, DECK = 36.5, W = 34, Z = 13.5, M = {
    ...common(night), glass: glazing(night, { top: '#5f7ea0', bottom: '#bccadb', mullion: '#eef1f3', seed: 331 }), flank: sheet(night, { top: '#8ba6c0', bottom: '#d3dfe9', bays: 8, seed: 332 }), edge: std({ color: 0xf5f5f3, roughness: 0.42 }), under: std({ color: 0xcfd0ce, roughness: 0.75 }), white: std({ color: 0xffffff, roughness: 0.4 }), wood: std({ color: 0xa37b57, roughness: 0.65 }), back: std({ color: 0x5a4433, roughness: 0.8 }), hedge: std({ color: 0x55843f, roughness: 0.95 }), hedge2: std({ color: 0x6d9c4f, roughness: 0.95 }),
  };
  const B = buffers('flank', 'white', 'wood', 'back', 'hedge', 'hedge2'), arc = lite ? 3 : 8;
  for (const [cx, cz, top, inn] of [[-27, -2, H, 1], [27, 2, H - 7.4, -1]] as const) {
    const roof = top - 6.4, N = 34, F = (roof - DECK) / N, P = rrect(W - 1.6, 2 * Z, 0.5, 1, cx - inn * 0.8, cz), xi = cx + inn * (W / 2 - 0.5), xo = cx - inn * (W / 2 + 0.8), r = 3.4;
    floors(B, { plan: () => P, y0: DECK, y1: roof, F, lite, back: 1.7, tileW: 20, prof: [[-0.3, 0], [0, 0.05], [0, 0.75], [-0.3, 0.8]] }); cap(B, P, roof, 0); lid(B.under, P, DECK - 0.36, false); wall(B.flank, rrect(1.4, 2 * Z - 7, 0.2, 1, xi, cz), DECK, roof, { tileW: 12 });
    const bend = (x, y, a0, a1, z): V[] => Array.from({ length: arc + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / arc; return [x + inn * Math.cos(a) * r, y + Math.sin(a) * r, z] as V; }), PI = Math.PI;
    for (const s of [1, -1]) { const z = cz + s * (Z - 1.2); strip(B.white, [[cx - inn * 6, DECK - 0.4, z], ...bend(xi - inn * r, DECK - 0.4 + r, -PI / 2, 0, z), ...bend(xi - inn * r, top - r - 0.6, 0, PI / 2, z), [xo, top - 0.6, z]], 3, 1.2, [0, 0, 1]); }
    // the roof terrace under the frame
    for (let i = 0; i < 6; i++) { const x = cx - inn * W / 2 + inn * (2 + i * 5.4); beam(B.white, [x, top - 0.7, cz - Z], [x, top - 0.7, cz + Z], 1.1, 0.8, [1, 0, 0]); for (const s of [1, -1]) if (i < 5) box(B.white, x, roof, cz + s * (Z - 2.6), 0.6, 5.6, 0.6); } wall(B.rail, grow(P, -0.3), roof + 0.4, roof + 1.7); wall(B.flank, rrect(20, 11, 1, 2, cx, cz), roof, top - 2.4); lid(B.roof, rrect(20, 11, 1, 2, cx, cz), top - 2.4); greens(B, Array.from({ length: 8 }, (_, i) => [cx - 14 + (i % 4) * 9, cz + (i < 4 ? 1 : -1) * (Z - 2)] as Pt), roof + 0.4, 0.8, true);
    wall(B.glow, rrect(W - 6, 2 * Z - 6, 1, 2, cx, cz), POD, DECK - 0.4); if (!lite) for (let i = 0; i < 5; i++) for (const s of [1, -1]) box(B.hedge, cx - 13 + i * 6.5, POD, cz + s * (Z - 1.8), 0.9, DECK - POD, 0.9);
    // screens in rounded frames
    const pcx = cx * 1.13, pw = 36; for (const s of [1, -1]) { const z = s * 22.4; box(B.back, pcx, 6.5, z - 0.5 * s, pw, POD - 7, 0.6); for (let y = 7; y < POD - 1; y += lite ? 2.6 : 1.05) box(B.wood, pcx, y, z, pw - 1.4, lite ? 1.6 : 0.55, 0.5); for (let j = 0; j <= 4; j++) box(B.white, pcx, 6.2 + j * 5.8, z + 0.2 * s, pw, 0.55, 1); for (let j = 0; j < 4; j++) for (const k of [0, 1]) box(B.white, pcx - pw / 2 + ((j * 7.3 + k * 15 + 5) % (pw - 4)) + 2, 6.2 + j * 5.8, z + 0.2 * s, 0.55, 5.8, 1); strip(B.white, [[pcx - inn * pw / 2, POD, z], ...Array.from({ length: arc + 1 }, (_, i) => { const a = PI / 2 - (i / arc) * PI / 2; return [pcx + inn * (pw / 2 - 3 + Math.cos(a) * 3), POD - 3 + Math.sin(a) * 3, z] as V; }), [pcx + inn * pw / 2, 6.2, z]], 2, 1, [0, 0, 1]); } }
  for (let i = 0; i < (lite ? 6 : 14); i++) for (let j = 0; j < (lite ? 5 : 11); j++) { const a = 23 / (lite ? 6 : 14), b = 24 / (lite ? 5 : 11), k = Math.floor(Math.abs(Math.sin(i * 12.9 + j * 78.2) * 43758) % 4); for (const s of [1, -1]) box(B[k < 2 ? 'hedge' : 'hedge2'], -11.5 + (i + 0.5) * a, 6 + j * b, s * (21.6 + k * 0.16), a, b, 1); }
  const pod = rrect(97, 44, 1.5, 2); wall(B.edge, grow(pod, -0.6), 6, POD); wall(B.glow, grow(pod, -2.4), 0, 6); lid(B.under, pod, 6, false); sweep(B.edge, pod, 5.8, flatEdge(0.7)); lid(B.deck, pod, POD); sweep(B.edge, grow(pod, 0.2), POD - 0.4, flatEdge(0.8)); wall(B.rail, grow(pod, -0.2), POD + 0.4, POD + 1.6); wall(B.glow, rrect(18, 12, 0.5, 1), POD, POD + 5); sweep(B.edge, rrect(20, 14, 0.5, 1), POD + 5, flatEdge(0.6)); lid(B.roof, rrect(20, 14, 0.5, 1), POD + 5.6); box(B.pool, 0, POD, 14, 18, 0.3, 7);
  greens(B, grow(pod, -2).concat(grow(pod, 6)).map((p, i) => p), 0, 1.3, true); greens(B, [[-9, 19], [9, 19], [-46, 18], [46, 18], [-46, -18], [46, -18]], POD, 1.2, lite); if (!lite) for (let i = 0; i < 11; i++) palm(B.leaf, B.trunk, -45 + i * 9, 0, 30 + (i % 2) * 3, 8 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* The Standard Residences, Brickell (Arquitectonica). Cream balcony ribbons sweep round one great curved corner; the base below is a
 * skin of metal beads that swells and dips like cloth, bronze at the top and shading to blue at the bottom. */
export function createStandardBrickell({ night = false, lite = false } = {}) {
  const H = 153.3, POD = 33, BASE = 38, N = 34, TOP = 147, F = (TOP - BASE) / N, arc = lite ? 6 : 15, M = {
    ...common(night), glass: glazing(night, { top: '#544a42', bottom: '#b9aa97', mullion: '#e5d8c4', seed: 341 }), edge: std({ color: 0xf0e4d0, roughness: 0.48 }), under: std({ color: 0xc7ad8b, roughness: 0.75 }), crown: std({ color: 0xe2cfb3, metalness: 0.1, roughness: 0.5 }), dark: std({ color: 0x4a413a, roughness: 0.7 }),
    skin: std({ map: once('stdskin', () => { const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d'), v = g.createLinearGradient(0, 0, 0, 256); v.addColorStop(0, '#c4ae97'); v.addColorStop(0.45, '#e3d8cc'); v.addColorStop(1, '#c3d2e4'); g.fillStyle = v; g.fillRect(0, 0, 1024, 256);
      for (const [y, a, col] of [[190, 0.75, '#6fa3e0'], [225, 0.6, '#a3d4f4'], [150, 0.35, '#8c9dce']] as const) { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 1024; x += 8) g.lineTo(x, y + 26 * Math.sin((x / 1024) * Math.PI * 4 + y)); for (let x = 1024; x >= 0; x -= 8) g.lineTo(x, y + 30 + 18 * Math.sin((x / 1024) * Math.PI * 4 + y + 0.9)); g.fill(); } g.globalAlpha = 0.16; g.fillStyle = '#2b2520'; for (let x = 0; x < 1024; x += 4) g.fillRect(x, 0, 1, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8; return t; }), metalness: 0.3, roughness: 0.36, envMapIntensity: 1.2, side: THREE.DoubleSide, emissive: night ? 0x1c3a5c : 0 }),
  };
  const B = buffers('crown', 'dark', 'skin');
  // key plan: a bar along 1st Avenue with a deeper south half and one big rounded corner
  const bow = (x0, z1, r, k): Pt[] => Array.from({ length: k + 1 }, (_, i) => { const a = (i / k) * Math.PI / 2; return [x0 + r - r * Math.sin(a), z1 - r + r * Math.cos(a)] as Pt; }), P = ccw([[25.5, -6], [25.5, 15.2], [24.7, 16], ...bow(-25.5, 16, 15, arc), ...bow(-25.5, -16, -3, 3).map(([x, z]) => [x, -16 + (z + 16) * 0] as Pt).slice(0, 1), [-25.5, -14.5], [-24, -16], [3, -16], [4.5, -14.5], [4.5, -6]] as Pt[]);
  floors(B, { plan: () => P, y0: BASE, y1: TOP, F, lite, back: 1.9, tileW: 18, prof: lite ? [[0, 0], [0, 1.2]] : [[-0.5, 0], [0, 0.2], [0, 1], [-0.3, 1.15]] }); if (!lite) for (let x = -9; x < 25; x += 3.8) box(B.under, x, BASE, 15.1, 0.22, TOP - BASE, 1.6);
  lid(B.under, P, BASE - 0.36, false); wall(B.dark, grow(P, -3), POD - 3.4, BASE); lid(B.deck, P, TOP + 0.3); wall(B.crown, grow(P, -1.2), TOP, H - 1.5); sweep(B.edge, grow(P, 0.5), H - 2.6, [[-1.6, 0], [0, 0.5], [0, 2.1], [-0.7, 2.6]]); lid(B.roof, grow(P, 0), H - 0.3); beam(B.crown, [25.6, BASE, 15.6], [25.6, H - 1, 15.6], 1.3, 1.6); box(B.crown, 14, TOP, 15.4, 23, H - TOP - 2, 1);
  // the skin of beads: plan, top edge and bottom edge all wave
  const S = ccw([[30, -22], [30, 18], [27, 21], ...bow(-30, 21, 17, arc), [-30, -20], [-28, -22]] as Pt[]), dense: Pt[] = []; for (let i = 0; i < S.length; i++) { const a = S[i], b = S[(i + 1) % S.length], k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / (lite ? 7 : 2.4))); for (let j = 0; j < k; j++) dense.push([a[0] + ((b[0] - a[0]) * j) / k, a[1] + ((b[1] - a[1]) * j) / k]); }
  const nn = normals(dense), len = [0]; dense.forEach((p, i) => { const q = dense[(i + 1) % dense.length]; len.push(len[i] + Math.hypot(q[0] - p[0], q[1] - p[1])); }); const Lt = len[len.length - 1], u = (i) => (len[i] / Lt) * Math.PI * 2, rows = lite ? 4 : 10, yt = (i) => POD - 1 + 2.6 * Math.sin(u(i) * 3 + 0.6), yb = (i) => 7.5 + 1.7 * Math.sin(u(i) * 4 + 1.2), pt = (i, r): V => { const j = i % dense.length, t = r / rows, d = 1.7 * Math.sin(u(j) * 4 + t * 3.2) * Math.sin(Math.PI * Math.min(1, t + 0.12)); return [dense[j][0] + nn[j][0] * d, yb(j) + (yt(j) - yb(j)) * t, dense[j][1] + nn[j][1] * d]; };
  const nrm = (i, r): V => { const a = pt(i + dense.length - 1, r), b = pt(i + 1, r), c = pt(i, Math.max(0, r - 1)), d = pt(i, Math.min(rows, r + 1)), e = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), f = new THREE.Vector3(d[0] - c[0], d[1] - c[1], d[2] - c[2]), k = f.cross(e).normalize(), j = i % dense.length; if (k.x * nn[j][0] + k.z * nn[j][1] < 0) k.negate(); return [k.x, k.y, k.z]; };
  for (let i = 0; i < dense.length; i++) for (let r = 0; r < rows; r++) quad(B.skin, pt(i, r), pt(i + 1, r), pt(i + 1, r + 1), pt(i, r + 1), nrm(i, r), nrm(i + 1, r), nrm(i + 1, r + 1), nrm(i, r + 1), [(len[i] / Lt) * 2, r / rows], [(len[i + 1] / Lt) * 2, r / rows], [(len[i + 1] / Lt) * 2, (r + 1) / rows], [(len[i] / Lt) * 2, (r + 1) / rows]);
  const deck = grow(S, -3); wall(B.dark, deck, 9, POD - 2.6); lid(B.deck, grow(S, -1.6), POD - 3.4); lid(B.dark, grow(S, -0.4), 9.6, false); wall(B.glow, grow(S, -5), 0, 9.6); if (!lite) for (const p of grow(S, -3).filter((_, i) => i % 3 === 0)) box(B.dark, p[0], 0, p[1], 1, 9.6, 1); greens(B, grow(S, -4), POD - 3.3, 1.2, lite); box(B.pool, 17, POD - 3.4, -14, 16, 0.3, 7); greens(B, grow(S, 6), 0, 1.3, lite); return assemble(B, M, skyward(H));
}
