// @ts-nocheck
// Twelfth batch of hand-built towers: Rivage, The Ritz-Carlton West Palm Beach, Mr. C West Palm Beach, Edgeworth and Smart Brickell
// Luxe. Worked out from the developers' published renderings; heights and storeys come from our listing data. Metres, y up, front
// toward +z. Illustrations, not surveyed geometry.
import { rrect, grow, ccw, wall, lid, sweep, beam, box, palm, assemble, type Pt } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { flatEdge, greens } from './heroBatch3';
import { buffers, slats } from './heroBatch5';

type V = [number, number, number];
const slim: Pt[] = [[-0.5, -0.2], [0, 0], [0, 0.42], [-0.3, 0.55]];
const oval = (cx, cz, a, b, n, p = 2.6): Pt[] => ccw(Array.from({ length: n }, (_, i) => { const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / p), cz + b * Math.sign(s) * Math.abs(s) ** (2 / p)] as Pt; }));

/* Rivage Bal Harbour (SOM). Three rounded glass volumes slide into one another along the lot, tallest at the ocean; thin pale floor
 * edges, deep terraces round both ends, and a ring-shaped canopy over the roof pool. Front (+z) is the long south side, ocean at +x. */
export function createRivage({ night = false, lite = false } = {}) {
  const H = 80, Y0 = 5.4, N = 22, F = (75.4 - Y0) / N, n = lite ? 22 : 44, M = {
    ...common(night), glass: glazing(night, { top: '#55758a', bottom: '#8fa9b6', mullion: '#6f8390', seed: 701 }, { roughness: 0.1, metalness: 0.5 }), inner: glazing(night, { top: '#3f5563', bottom: '#8c9a9d', mullion: '#93a0a6', seed: 702, lit: night ? 0.5 : 0.12 }), edge: std({ color: 0xeee7e1, roughness: 0.4 }), under: std({ color: 0xcfc4bb, roughness: 0.7 }), clip: glazing(night, { top: '#8fbdd2', bottom: '#bddbe6', mullion: '#b4d2de', seed: 703 }), stone: std({ color: 0x8f8780, roughness: 0.75 }), metal: std({ color: 0x73797e, metalness: 0.3, roughness: 0.55 }), wood: std({ color: 0xb9a48c, roughness: 0.75 }),
  };
  const B = buffers('inner', 'clip', 'stone', 'metal', 'wood');
  const lobe = (cx, a, b, floors, open: (x: number) => boolean) => {
    const P = oval(cx, 0, a, b, n, 2.25), top = Y0 + floors * F, G = grow(P, -0.9), D = ccw(P.map(([x, z]) => (open(x) ? [cx + (x - cx) * 0.8, z * 0.76] : [cx + (x - cx) * 0.965, z * 0.93]) as Pt));
    wall(B.glass, D, 0, top, { tileW: 13, tileH: F * 8, v0: Y0 }); wall(B.inner, grow(D, -0.3), 0, top, { tileW: 13, tileH: F * 8, v0: Y0 });
    for (let f = 0; f <= floors; f += lite ? 2 : 1) { const y = Y0 + f * F; sweep(B.edge, P, y - 0.2, lite ? flatEdge(0.75) : slim); lid(B.edge, G, y + 0.3); lid(B.under, grow(P, -0.45), y - 0.38, false);
      if (!lite && f < floors) { const R = P.filter(([x]) => open(x)); for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; if (open(p[0]) && open(q[0])) beam(B.clip, [cx + (p[0] - cx) * 0.99, y + 0.85, p[1] * 0.99], [cx + (q[0] - cx) * 0.99, y + 0.85, q[1] * 0.99], 1.05, 0.12, [0, 1, 0]); } } }
    lid(B.deck, G, top + 0.35); return top;
  };
  const e = lobe(15.5, 16.5, 13, N, (x) => x > 15), m = lobe(-4.5, 13, 12, N - 1, () => false), w = lobe(-21, 10.8, 10.6, N - 4, (x) => x < -23);
  for (const [x, z] of [[24, 6.4], [24, -6.4], [27.5, 0], [17.5, 8.6], [17.5, -8.6], [-27.5, 4.6], [-27.5, -4.6]]) box(B.stone, x, 0, z, 1.5, x > 0 ? e : w, 1.5);
  // glass penthouse rooms on the lower roofs, the plant screen, planting and the ring over the pool
  wall(B.glass, oval(-4.5, 0, 10.5, 9.4, 20), m, m + 3.1); sweep(B.edge, oval(-4.5, 0, 11.5, 10.2, 20), m + 3, flatEdge(0.6)); lid(B.deck, oval(-4.5, 0, 11.5, 10.2, 20), m + 3.6); wall(B.glass, oval(-20, 0, 8.6, 7.8, 20), w, w + 3.1); sweep(B.edge, oval(-20, 0, 9.6, 8.6, 20), w + 3, flatEdge(0.6)); lid(B.deck, oval(-20, 0, 9.6, 8.6, 20), w + 3.6);
  box(B.metal, -5, m, 0, 25, H - m, 9); const O = oval(16, 0, 13, 10, lite ? 16 : 34, 2.2); sweep(B.edge, O, e + 3.6, flatEdge(0.7)); O.forEach((p, i) => { const q = O[(i + 1) % O.length], s = (r) => [16 + (r[0] - 16) * 0.87, e + 3.95, r[1] * 0.87] as V; beam(B.metal, s(p), s(q), 0.6, 3.1, [0, 1, 0]); }); for (const t of [0.4, 1.4, 2.5, 3.8, 4.9, 5.9]) box(B.stone, 16 + Math.cos(t) * 11.3, e, Math.sin(t) * 8.6, 0.8, 3.7, 0.8); box(B.pool, 18, e + 0.3, 0, 12, 0.35, 5);
  greens(B, [[-22, 6], [-26, 3], [-25, -4], [-20, -6], [6, 8], [5, -8]], w + 0.3, 0.8, true);
  // timber-lined porch on the Collins side, garden and beach pool
  box(B.wood, -39, 4.2, 0, 17, 0.9, 15); for (const z of [-6, 6]) box(B.stone, -45, 0, z, 1, 4.3, 1); box(B.wood, 36, 0, -13, 12, 3.6, 7); box(B.pool, 41, 0.1, 5, 20, 0.35, 8); greens(B, [...rrect(96, 40, 6, 6, 2, 0)], 0, 1.5, lite);
  if (!lite) for (let i = 0; i < 22; i++) palm(B.leaf, B.trunk, -44 + (i % 11) * 9, 0, i < 11 ? 19 + (i % 3) * 2 : -19 - (i % 3), 8 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* The Ritz-Carlton Residences, West Palm Beach (Arquitectonica). Warm-soffited floors held in one white ribbon that lifts off the garden
 * deck, climbs the corner, and dips again along the roof. Eight pale storeys below. Front (+z) is the lagoon; south at -x. */
export function createRitzPalmBeach({ night = false, lite = false } = {}) {
  const H = 91.1, POD = 27, Y0 = 32.5, N = 17, F = (84.6 - Y0) / N, TOP = Y0 + N * F, L = -21, R = 21, ZF = 13, ZB = -18, M = {
    ...common(night), glass: glazing(night, { top: '#4f7596', bottom: '#9fb9cb', mullion: '#c9d3d8', seed: 711 }, { roughness: 0.12, metalness: 0.4 }), edge: std({ color: 0xfaf6ec, roughness: 0.45 }), under: std({ color: 0xe0c48f, roughness: 0.65 }), warm: std({ color: 0xe6cc99, roughness: 0.6 }), clip: glazing(night, { top: '#8db4d6', bottom: '#b8d2e6', mullion: '#a9c7de', seed: 712 }), white: std({ color: 0xffffff, roughness: 0.4 }), beige: std({ color: 0xcfc3ad, roughness: 0.75 }), dark: std({ color: 0x8b8168, roughness: 0.7 }),
  };
  const B = buffers('clip', 'white', 'beige', 'dark', 'warm'), body = rrect(R - L, ZF - ZB, 2.4, lite ? 2 : 5, 0, (ZF + ZB) / 2);
  wall(B.glass, grow(body, -2.1), POD, TOP, { tileW: 15, tileH: F * 8, v0: Y0 });
  for (let f = 0; f <= N; f += lite ? 2 : 1) { const y = Y0 + f * F; sweep(B.edge, body, y - 0.25, lite ? flatEdge(0.75) : slim); lid(B.edge, grow(body, -0.3), y + 0.3); lid(B.under, grow(body, -0.35), y - 0.44, false); if (!lite) sweep(B.warm, grow(body, -0.75), y - 1.02, flatEdge(0.62)); if (f < N) wall(B.clip, grow(body, -0.2), y + 0.3, y + 1.35); }
  if (!lite) for (let i = 0; i < 7; i++) for (const z of [ZF - 1.7, ZB + 1.7]) box(B.warm, L + 4.5 + i * 5.5, Y0, z, 0.7, TOP - Y0, 0.5);
  // the ribbon: under the tower, up the south-east corner, along the roof and down in a wave
  const wave = (x, x0, w, a, b) => { const t = Math.max(0, Math.min(1, (x - x0) / w)), s = t * t * (3 - 2 * t); return a + (b - a) * s; }, m = lite ? 14 : 36;
  const path = (y: (x: number) => number, z, d, h) => { for (let i = 0; i < m; i++) { const a = L - 0.6 + ((R - L + 1.2) * i) / m, b = L - 0.6 + ((R - L + 1.2) * (i + 1)) / m; beam(B.white, [a, y(a), z], [b, y(b), z], d, h, [0, 0, 1]); } };
  const roof = (x) => wave(x, 0, 9, H - 0.7, TOP + 1.6), foot = (x) => wave(x, -4, 9, Y0 - 0.2, POD + 1.6); path(roof, ZF - 0.1, 1.5, 2.2); path(foot, ZF + 0.1, 1.5, 2); path(roof, ZB + 0.1, 1.5, 2.2);
  for (const z of [ZF - 0.1, ZB + 0.1]) box(B.white, L - 0.1, Y0 - 0.8, z, 1.6, H - Y0 + 0.4, 1.4); box(B.white, R + 0.1, POD, ZF - 0.1, 1.2, TOP - POD + 2, 1.4); box(B.white, L - 0.4, H - 1.5, (ZF + ZB) / 2, 1.3, 1.5, ZF - ZB); box(B.white, L - 0.4, Y0 - 1.4, (ZF + ZB) / 2, 1.3, 1.6, ZF - ZB); box(B.white, L - 0.5, Y0 - 1, 1.5, 1.3, H - Y0, 1.3); box(B.glass, L + 1, Y0, 4.2, 1.6, TOP - Y0, 4.2);
  // louvred crown behind the high part of the ribbon, drum on the low part
  box(B.dark, -10.5, TOP + 0.3, -2.5, 18, H - TOP - 1.6, 27); lid(B.white, rrect(20.5, 30, 1, 2, -10.5, -2.5), H - 0.3); wall(B.white, oval(12.5, -4, 5.4, 5.4, 20, 2), TOP, TOP + 4.2); lid(B.white, oval(12.5, -4, 5.4, 5.4, 20, 2), TOP + 4.2); lid(B.deck, body, TOP + 0.4);
  // garden deck and the void under the tower
  for (const x of [L + 3, L + 10]) for (const z of [ZF - 3, 0, ZB + 3]) box(B.warm, x, POD, z, 1.1, Y0 - POD, 1.1);
  const base: Pt[] = ccw([[-23.5, 18], [-7, 18], [-7, 20.5], [9, 20.5], [9, 23], [24.5, 23], [24.5, -23], [-23.5, -23]]); wall(B.glass, grow(base, -0.6), 0, POD, { tileW: 15, tileH: 26, v0: 4.6 }); sweep(B.edge, grow(base, 0.7), POD - 1, flatEdge(1.7)); lid(B.deck, grow(base, 0.4), POD + 0.6); wall(B.clip, grow(base, 0.3), POD + 0.7, POD + 1.9);
  box(B.beige, -23.6, 4.6, -11, 1, POD - 5.4, 24); box(B.white, -23.9, 3, 5.5, 1.1, POD - 3, 1.3); box(B.beige, -23.6, 4.6, 13.5, 1, POD - 5.4, 6); box(B.beige, 0.5, 4.6, -23.3, 47, POD - 5.4, 0.9); box(B.beige, 24.6, 4.6, -12, 0.9, POD - 5.4, 21); for (let f = 1; f < 7; f += lite ? 3 : 1) { box(B.dark, 0.5, 4.6 + f * 3.15, -23.8, 47, 0.3, 0.12); box(B.dark, 25.1, 4.6 + f * 3.15, -12, 0.12, 0.3, 21); }
  for (const [x, z] of [[-13.5, 18], [1, 20.5], [16.5, 23]]) { box(B.beige, x - 6.6, 4.6, z + 0.1, 1.5, POD - 5.4, 0.9); for (let f = 0; f < 7; f += lite ? 2 : 1) { const y = 4.6 + f * 3.15; box(B.white, x + 0.8, y - 0.2, z + 0.9, 11.4, 0.55, 2.8); if (!lite) box(B.clip, x + 0.8, y + 0.35, z + 2.2, 11.4, 1, 0.12); if (!lite) box(B.beige, x + 0.8, y + 0.35, z + 0.2, 0.9, 2.6, 0.5); } }
  sweep(B.white, grow(base, 0.3), 4, flatEdge(0.9)); slats(B, grow(base, 0.1), 0, () => 4.4, lite ? 15 : 7.5, 1, () => 'white'); box(B.pool, 13, POD + 0.6, -20, 15, 0.35, 3.4); greens(B, Array.from({ length: 15 }, (_, i) => [-22 + i * 3.2, i < 5 ? 15.6 : i < 10 ? 18 : 20.8] as Pt), POD + 0.6, 0.9, lite);
  greens(B, Array.from({ length: 15 }, (_, i) => [-30 + i * 4.4, 29 + (i % 2) * 2] as Pt), 0, 1.6, lite); if (!lite) for (let i = 0; i < 14; i++) palm(B.leaf, B.trunk, -32 + i * 5, 0, 32, 8 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* Mr. C Residences, West Palm Beach (Arquitectonica). A concrete frame with rounded corners and unbroken balconies, and on top a second
 * frame, two tall storeys high, pushed out past the end over a timber soffit. Front (+z) is the west side; the overhang is north, -x. */
export function createMrCPalmBeach({ night = false, lite = false } = {}) {
  const H = 92.6, POD = 27.5, TOP = 82, N = 16, F = (TOP - 1.2 - POD) / N, X = 19, Z = 15, M = {
    ...common(night), glass: glazing(night, { top: '#4d5759', bottom: '#8d918c', mullion: '#7a7d7a', seed: 721, lit: night ? 0.6 : 0.08 }), edge: std({ color: 0xdfe0da, roughness: 0.6 }), under: std({ color: 0xa9a9a2, roughness: 0.75 }), clip: glazing(night, { top: '#b9c6d0', bottom: '#d3dce2', mullion: '#c4d0d8', seed: 722 }), wood: std({ color: 0x8a4f33, roughness: 0.6 }), louvre: std({ color: 0x8d8f8d, roughness: 0.55, metalness: 0.2 }), line: std({ color: 0x6e706f, roughness: 0.6 }),
  };
  const B = buffers('clip', 'wood', 'louvre', 'line'), P = rrect(2 * X, 2 * Z, 0.4, 1);
  wall(B.glass, grow(P, -2.3), POD, TOP, { tileW: 14, tileH: F * 8, v0: POD });
  for (let f = 0; f <= N; f += lite ? 2 : 1) { const y = POD + f * F; sweep(B.edge, grow(P, -0.3), y - 0.3, flatEdge(lite ? 0.8 : 0.5)); lid(B.edge, grow(P, -0.35), y + 0.2); lid(B.under, grow(P, -0.35), y - 0.28, false); if (f < N) wall(B.clip, grow(P, -0.55), y + 0.2, y + 1.25); }
  if (!lite) for (const x of [-12, -4.6, 2.8, 10.4]) for (const z of [Z - 1.4, 1.4 - Z]) box(B.edge, x, POD, z, 0.35, TOP - POD, 1.9);
  // a rounded frame drawn as a tube of rectangular section in the plane z
  const frame = (x0, x1, y0, y1, z, r, w, d, open = false) => { const k = lite ? 2 : 6, Q: V[] = []; const arc = (cx, cy, a) => { for (let i = 0; i <= k; i++) { const t = a + (i / k) * (Math.PI / 2); Q.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r, z]); } }; if (open) Q.push([x1, y0, z]); else arc(x1 - r, y0 + r, -Math.PI / 2); arc(x1 - r, y1 - r, 0); arc(x0 + r, y1 - r, Math.PI / 2); if (open) Q.push([x0, y0, z]); else { arc(x0 + r, y0 + r, Math.PI); Q.push(Q[0]); } for (let i = 0; i + 1 < Q.length; i++) beam(B.edge, Q[i], Q[i + 1], d, w, [0, 0, 1]); };
  for (const z of [Z, -Z]) { box(B.edge, -X, POD, z, 1.5, 47.5, 1.2); box(B.edge, X, POD, z, 1.5, TOP - POD - 2.4, 1.2); box(B.edge, 10, TOP - 0.75, z, 13, 1.5, 1.2); const k = lite ? 2 : 6, at = (i) => [X - 2.6 + Math.cos((i / k) * Math.PI / 2) * 2.6, TOP - 2.6 + Math.sin((i / k) * Math.PI / 2) * 2.6, z] as V; for (let i = 0; i < k; i++) beam(B.edge, at(i), at(i + 1), 1.2, 1.5, [0, 0, 1]); } lid(B.deck, P, TOP + 0.7); sweep(B.edge, P, TOP - 0.4, flatEdge(1.1));
  // the upper box
  const bx0 = -28, bx1 = 4, by0 = 75.4, by1 = H - 0.8, bz = Z + 2; for (const z of [bz, -bz]) frame(bx0, bx1, by0, by1, z, 2.6, 1.6, 1.4); for (const x of [bx0, bx1]) for (const y of [by0, by1]) box(B.edge, x + (x < 0 ? 0.7 : -0.7), y - 0.7, 0, 1.4, 1.4, 2 * bz); if (!lite) for (const x of [-20, -12, -4]) box(B.edge, x, by1 - 0.5, 0, 0.7, 0.8, 2 * bz);
  const V0 = rrect(27, 2 * Z - 1, 0.3, 1, -11, 0); lid(B.wood, rrect(30, 2 * bz - 1, 0.3, 1, -12, 0), by0 - 0.1, false); lid(B.edge, rrect(30, 2 * bz - 1, 0.3, 1, -12, 0), by0 + 0.5); wall(B.glass, V0, by0 + 0.5, by0 + 6.6); wall(B.louvre, grow(V0, 0.5), by0 + 6.6, by1 - 1.4); lid(B.deck, grow(V0, 0.5), by1 - 1.3); for (let i = 0; i < (lite ? 3 : 11); i++) sweep(B.line, grow(V0, 0.62), by0 + 7 + i * (lite ? 2.8 : 0.78), flatEdge(lite ? 0.5 : 0.25)); wall(B.clip, rrect(29, 2 * bz - 2, 0.3, 1, -12, 0), by0 + 0.5, by0 + 1.6);
  box(B.pool, 11, TOP + 0.7, -4, 7, 0.35, 15); greens(B, [[6.5, 11], [6.5, 6], [6.5, -12], [17, 12], [17, -12], [12, 13]], TOP + 0.7, 0.9, lite);
  // the eight-storey base, with its own frame and pool deck
  const base: Pt[] = ccw([[-36, 27], [-3, 27], [-3, 40], [35, 40], [35, -34], [-36, -34]]); wall(B.glass, grow(base, -1.8), 0, POD - 1, { tileW: 14, tileH: 26, v0: 5.4 }); for (let f = 0; f < 8; f += lite ? 2 : 1) { const y = 5.4 + f * 2.95; sweep(B.edge, base, y - 0.3, flatEdge(lite ? 0.9 : 0.6)); lid(B.under, base, y - 0.29, false); if (!lite) wall(B.clip, grow(base, -0.2), y + 0.3, y + 1.2); } sweep(B.edge, base, POD - 1.8, flatEdge(1.7)); lid(B.deck, base, POD - 0.2); slats(B, base, 0, () => POD - 1.5, lite ? 17 : 8.5, 0.75, () => 'edge');
  box(B.pool, 27, POD - 0.2, 6, 8, 0.4, 24); greens(B, [...rrect(66, 54, 1, 4, 0, 3)], POD - 0.2, 1, lite); wall(B.glow, grow(base, -2.4), 0, 5); greens(B, Array.from({ length: 14 }, (_, i) => [-36 + i * 5.6, 44] as Pt), 0, 1.4, lite); if (!lite) for (let i = 0; i < 12; i++) palm(B.leaf, B.trunk, -34 + i * 6.3, 0, 46, 8 + (i % 3), i); return assemble(B, M, skyward(H));
}

/* Edgeworth (Kohn Pedersen Fox). Two towers with gently waving sides, tall cream piers, and floors that swell out as balconies between
 * them; near the top a planted terrace, four narrower storeys and a bronze-louvred crown. Front (+z) is the lagoon; north at +x. */
export function createEdgeworth({ night = false, lite = false } = {}) {
  const H = 94.3, POD = 13.5, N = 20, F = 3.15, T1 = POD + N * F, T2 = T1 + 4 * F, M = {
    ...common(night), glass: glazing(night, { top: '#445a68', bottom: '#8b9aa0', mullion: '#5d5a55', seed: 731 }, { roughness: 0.14, metalness: 0.4 }), edge: std({ color: 0xe9dcc6, roughness: 0.55 }), under: std({ color: 0xc4ad8c, roughness: 0.7 }), pier: std({ color: 0xe4d3b8, roughness: 0.6 }), clip: glazing(night, { top: '#a9bcc4', bottom: '#cbd8dc', mullion: '#b9c8ce', seed: 732 }), bronze: std({ color: 0x5b4435, metalness: 0.3, roughness: 0.5 }), slat: std({ color: 0x7d604b, metalness: 0.3, roughness: 0.5 }), stone: std({ color: 0xe2d6c0, roughness: 0.75 }),
  };
  const B = buffers('pier', 'clip', 'bronze', 'slat', 'stone'), K = lite ? 24 : 60;
  // a long rounded plan whose sides breathe in and out
  const plan = (cx, cz, a, b, amp): Pt[] => ccw(Array.from({ length: K }, (_, i) => { const t = (i / K) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), g = 1 + amp * Math.cos(6 * t), x = a * Math.sign(c) * Math.abs(c) ** 0.62 * g, z = b * Math.sign(s) * Math.abs(s) ** 0.62 * g; return [cx + x, cz + z] as Pt; }));
  const tower = (cx, cz) => {
    const P = plan(cx, cz, 13.5, 22.5, 0.05), Q = plan(cx, cz, 11.4, 19.4, 0.05), body = (S, y0, y1, step) => { wall(B.glass, grow(S, -1.5), y0, y1, { tileW: 14, tileH: F * 8, v0: y0 }); for (let y = y0, f = 0; y < y1 + 0.1; y += F * step, f++) { sweep(B.edge, S, y - 0.22, lite ? flatEdge(0.7) : slim); lid(B.edge, grow(S, -0.3), y + 0.3); lid(B.under, grow(S, -0.4), y - 0.4, false); if (y < y1 - 1) wall(B.clip, grow(S, -0.22), y + 0.3, y + 1.3); } };
    body(P, POD, T1, lite ? 2 : 1); body(Q, T1, T2, lite ? 2 : 1);
    const piers = (S, y0, y1, m) => { for (let i = 0; i < m; i++) { const [x, z] = S[Math.floor(((i + 0.5) / m) * S.length)], d = Math.hypot(x - cx, z - cz), k = 1 + 0.25 / d; for (const o of i % 2 ? [0] : [-1.15, 1.15]) { const tx = -(z - cz) / d, tz = (x - cx) / d; box(B.pier, cx + (x - cx) * k + tx * o, y0, cz + (z - cz) * k + tz * o, 0.85, y1 - y0, 0.85); } } };
    piers(P, 0, T1 + 0.4, 14); piers(Q, T1, T2 + 5.6, 14);
    // terrace planting, crown and curved plant room
    sweep(B.edge, grow(P, 0.35), T1 - 0.5, flatEdge(1.3)); greens(B, grow(P, -1.2).filter((_, i) => i % (lite ? 4 : 5) === 0), T1 + 0.4, 0.75, true); wall(B.bronze, grow(Q, -0.9), T2 + 0.4, T2 + 5.4); if (!lite) slats(B, grow(Q, -0.75), T2 + 0.4, () => T2 + 5.3, 1.15, 0.3, () => 'slat'); sweep(B.edge, grow(Q, 0.7), T2 + 5.2, [[-0.6, 0], [0, 0.25], [0, 0.75], [-0.5, 1.05]]); lid(B.edge, grow(Q, 0.2), T2 + 6.2); lid(B.under, grow(Q, 0.4), T2 + 5.2, false); const C = plan(cx, cz, 8.4, 15, 0.02); wall(B.bronze, C, T2 + 6, H - 0.4); lid(B.bronze, C, H - 0.4); if (!lite) slats(B, C, T2 + 6, () => H, 1.3, 0.3, () => 'slat');
  };
  tower(29, 6); tower(-28, 18);
  // the garden podium they share, its free-form pool and the entrance canopy
  const base = rrect(98, 96, 6, lite ? 2 : 5, -1, -4); wall(B.glow, grow(base, -2), 0, 4.8); wall(B.stone, grow(base, -0.4), 4.8, POD - 1); for (const y of [4.6, 8.8, POD - 1.4]) sweep(B.edge, base, y - 0.3, flatEdge(1.1)); lid(B.deck, base, POD - 0.4); lid(B.under, base, 4.4, false); slats(B, base, 0, () => POD - 1, lite ? 18 : 9, 0.9, () => 'pier'); const blob: Pt[] = ccw(Array.from({ length: 24 }, (_, i) => { const t = (i / 24) * Math.PI * 2, r = 9 + 2.4 * Math.cos(2 * t + 0.6) + 1.3 * Math.cos(3 * t); return [Math.cos(t) * r * 0.75, 28 + Math.sin(t) * r * 0.95] as Pt; })); wall(B.edge, grow(blob, 0.6), POD - 0.4, POD); lid(B.pool, blob, POD + 0.04); lid(B.edge, grow(blob, 0.6), POD);
  greens(B, [...rrect(88, 86, 6, 5, -1, -4), [0, -8], [3, -20], [-4, -30], [0, 2], [2, 12]], POD - 0.3, 1.25, lite); box(B.bronze, 6, 5.2, -56, 24, 0.6, 9); if (!lite) for (let i = 0; i < 15; i++) box(B.slat, -4 + i * 1.6, 5.6, -56, 0.35, 0.9, 9.4); greens(B, Array.from({ length: 18 }, (_, i) => [-52 + i * 6, 53 + (i % 3) * 4] as Pt), 0, 1.6, lite);
  if (!lite) for (let i = 0; i < 18; i++) palm(B.leaf, B.trunk, -52 + i * 6.1, 0, 60, 9 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* Smart Brickell Luxe (Ginard Studio). A white-banded slab and a lower one behind it, pinned together by a dark blade that rises above both;
 * open terrace under the tower, and a dark eight-storey base with a rounded, white-banded corner. Front (+z) is SW 9th Street; the
 * corner with SW 3rd Avenue is at -x. */
export function createSmartLuxe({ night = false, lite = false } = {}) {
  const H = 77.8, POD = 26, Y0 = 32, TOP = 74.6, N = 13, F = (TOP - Y0) / N, M = {
    ...common(night), glass: glazing(night, { top: '#4c6376', bottom: '#93a5b1', mullion: '#525a61', seed: 741 }), edge: std({ color: 0xf4f4f2, roughness: 0.45 }), under: std({ color: 0xd3d2ce, roughness: 0.7 }), clip: glazing(night, { top: '#b7cbd6', bottom: '#d3e0e6', mullion: '#c4d5dd', seed: 742 }), dark: std({ color: 0x3f4247, roughness: 0.7 }), grey: std({ color: 0x55585c, roughness: 0.65 }), wood: std({ color: 0xa8623a, roughness: 0.6 }), gold: std({ color: 0xc79a45, metalness: 0.5, roughness: 0.4 }), mesh: std({ color: 0x77706a, metalness: 0.35, roughness: 0.5 }),
  };
  const B = buffers('clip', 'dark', 'grey', 'wood', 'gold', 'mesh'), k = lite ? 2 : 5;
  const slab = (x0, x1, z0, z1, y0, y1, r) => { const P = rrect(x1 - x0, z1 - z0, r, k, (x0 + x1) / 2, (z0 + z1) / 2), n = Math.round((y1 - y0) / F); wall(B.glass, grow(P, -1.7), y0, y1, { tileW: 13, tileH: F * 8, v0: y0 }); for (let f = 0; f <= n; f += lite ? 2 : 1) { const y = y0 + f * F; sweep(B.edge, P, y - 0.25, lite ? flatEdge(0.9) : [[-0.5, -0.1], [0, 0.1], [0, 0.6], [-0.3, 0.72]]); lid(B.edge, grow(P, -0.3), y + 0.46); lid(B.under, grow(P, -0.4), y - 0.33, false); if (f < n) wall(B.clip, grow(P, -0.25), y + 0.45, y + 1.4); } if (!lite) for (let i = 1; i < 6; i++) for (const z of [z0 + 1.3, z1 - 1.3]) box(B.grey, x0 + ((x1 - x0) * i) / 6, y0, z, 0.9, y1 - y0, 0.7); return P; };
  slab(-14, 10, 2, 17, Y0, TOP, 2.6); slab(-13, 11, -16, -3, Y0 - 4, TOP - 3 * F, 2.4);
  // west face is mostly glass between slim slabs; the blade stands proud of it
  box(B.glass, -14.1, Y0 + 0.5, 6.5, 0.5, TOP - Y0 - 1, 7.5); box(B.dark, -1.5, POD, -0.4, 27.6, H - POD, 6); box(B.gold, -15.45, H - 5, 0, 0.2, 1.5, 2.6); box(B.grey, 3, TOP + 0.4, 9, 13, 2.2, 10);
  // open terrace under the tower
  wall(B.glass, rrect(17, 10, 0.5, 1, -1, 9), POD, Y0 - 0.3); lid(B.wood, rrect(23, 14, 2.4, k, -2, 9.5), Y0 - 0.5, false); for (const x of [-11.5, 7.5]) for (const z of [15, 5]) box(B.wood, x, POD, z, 0.9, Y0 - POD, 0.9);
  // base: rounded corner at -x,+z
  const base: Pt[] = ccw([[20, 21.5], [20, -20], [-20, -20], [-20, 13.5], ...Array.from({ length: k + 1 }, (_, i) => { const t = Math.PI - (i / k) * (Math.PI / 2); return [-12 + Math.cos(t) * 8, 13.5 + Math.sin(t) * 8] as Pt; })]), PF = 2.95;
  wall(B.glass, grow(base, -0.9), 0, POD, { tileW: 12, tileH: PF * 8, v0: 5 }); lid(B.deck, grow(base, -0.3), POD + 0.1); sweep(B.edge, base, POD - 0.7, flatEdge(1.2)); wall(B.clip, grow(base, -0.3), POD + 0.4, POD + 1.5);
  for (let f = 0; f < 7; f += lite ? 2 : 1) { const y = 5 + f * PF; box(B.edge, 4, y - 0.25, 21.6, 32, 0.6, 1.8); for (let i = 0; i < k; i++) { const at = (j) => { const t = Math.PI - (j / k) * (Math.PI / 2); return [-12 + Math.cos(t) * 8.5, y + 0.05, 13.5 + Math.sin(t) * 8.5] as V; }; beam(B.edge, at(i), at(i + 1), 0.6, 1.8, [0, 1, 0]); } if (!lite) { box(B.clip, 4, y + 0.35, 22.4, 32, 1, 0.12); for (let i = 0; i < 8; i++) box(B.dark, -9.5 + i * 4.1, y + 0.3, 20.8, 1.7, PF - 0.5, 0.8); } }
  box(B.dark, -20.1, 5, -11, 0.8, POD - 5.6, 18); box(B.dark, 0, 5, -20.1, 40, POD - 5.6, 0.8); box(B.dark, 20.1, 5, 0, 0.8, POD - 5.6, 40); box(B.mesh, -20.6, 5, -13, 0.4, POD - 7, 9); if (!lite) for (let f = 0; f < 6; f++) for (let i = 0; i < 3; i++) box((f + i) % 3 === 1 ? B.glow : (f + i) % 3 ? B.glass : B.grey, -20.3, 6 + f * 3.1, 0.5 + i * 4, 0.5, 2.7, 3.6);
  // shops, porch, terrace planting and trees
  box(B.dark, 0, 4.1, 0, 40.6, 0.9, 41); wall(B.glow, grow(base, -0.6), 0, 4.1); slats(B, grow(base, -0.2), 0, () => 4.3, lite ? 14 : 7, 0.9, () => 'dark'); box(B.pool, 14.5, POD + 0.1, 3, 6, 0.4, 18); greens(B, [[-17, 13], [-17, 6], [-17, -4], [-17, -14], [-8, 19.5], [12, 19], [17, 19], [17, -14], [13, -17]], POD + 0.1, 0.9, lite); greens(B, Array.from({ length: 8 }, (_, i) => [-17 + i * 5, 25.5] as Pt), 0, 1.3, true); if (!lite) for (let i = 0; i < 6; i++) palm(B.leaf, B.trunk, -17 + i * 6.6, 0, 26.5, 7 + (i % 3), i);
  return assemble(B, M, skyward(H));
}
