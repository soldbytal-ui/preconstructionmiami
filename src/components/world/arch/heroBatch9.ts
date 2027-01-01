// @ts-nocheck
// Ninth batch of hand-built towers: Mandarin Oriental West Palm Beach, House of Wellness, The Ritz-Carlton Pompano Beach, Waldorf
// Astoria Pompano Beach and Viceroy Aventura. Worked out from the developers' published renderings; heights and storeys come from our
// listing data. Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { rrect, grow, ccw, wall, lid, ring, sweep, beam, box, palm, assemble, type Pt } from './heroSurface';
import { std, common, glazing, sheet, skyward } from './heroFive';
import { flatEdge, floors, cap, greens } from './heroBatch3';
import { buffers, strip, slats } from './heroBatch5';

type V = [number, number, number];
const slim: Pt[] = [[-0.5, 0], [0, 0.1], [0, 0.55], [-0.35, 0.65]];
const fillet = (P: [number, number, number][], n: number): Pt[] => ccw(P.flatMap(([x, z, r], i) => {
  const a = P[(i + P.length - 1) % P.length], b = P[(i + 1) % P.length], la = Math.hypot(a[0] - x, a[1] - z), lb = Math.hypot(b[0] - x, b[1] - z), ka = Math.min(r, la * 0.48) / la, kb = Math.min(r, lb * 0.48) / lb, p = [x + (a[0] - x) * ka, z + (a[1] - z) * ka], q = [x + (b[0] - x) * kb, z + (b[1] - z) * kb];
  return Array.from({ length: n + 1 }, (_, k) => { const t = k / n, s = 1 - t; return [p[0] * s * s + 2 * x * s * t + q[0] * t * t, p[1] * s * s + 2 * z * s * t + q[1] * t * t] as Pt; });
}));

/* Mandarin Oriental, West Palm Beach. Two round-fronted stacks of cream terraces pressed together, with a slim glass seam between them;
 * they swell toward the top. Below, a low villa-like base with bronze ceilings steps down through terraces to the lagoon. */
export function createMandarinWestPalm({ night = false, lite = false } = {}) {
  const H = 102.3, BASE = 15, TOP = 99.6, N = 27, F = (TOP - BASE) / N, n = lite ? 3 : 7, M = {
    ...common(night), glass: glazing(night, { top: '#5f7685', bottom: '#a8977d', mullion: '#cbb592', seed: 501 }), edge: std({ color: 0xf5e9d6, roughness: 0.42 }), under: std({ color: 0xd6bd97, roughness: 0.6 }), cream: std({ color: 0xf0e4d2, roughness: 0.5 }), seam: glazing(night, { top: '#8ba0ad', bottom: '#c8bfae', mullion: '#a98f6d', seed: 502 }), bronze: std({ color: 0xa9814f, metalness: 0.25, roughness: 0.45 }), white: std({ color: 0xf8f3ea, roughness: 0.45 }), sand: std({ color: 0xe3d3b6, roughness: 0.95 }),
  };
  const B = buffers('cream', 'seam', 'bronze', 'white', 'sand'), swell = (y) => 1 + 0.24 * Math.pow(Math.max(0, (y - 34) / 66), 1.8);
  const lobe = (s, y): Pt[] => { const k = swell(y); return fillet([[s * 1.7, 8.2, 3.6], [s * 8.8 * k, 17.6 * k, 7.5], [s * 17.4 * k, 11.4 * k, 7.5], [s * 17.2 * k, -11 * k, 7], [s * 8.8 * k, -15.6 * k, 7.5], [s * 1.7, -7.6, 3.6]], n); }, prof: Pt[] = lite ? [[0, 0], [0, 1.6]] : [[-3, -0.5], [-0.4, 0], [0, 0.3], [0, 0.85], [-0.3, 1]];
  // one crown runs round both halves and dips where they meet, as in the developer's view from the water
  const crown = (k): Pt[] => fillet([[0, 9.4, 5], [8.6 * k, 17.6 * k, 7.5], [17.4 * k, 11.4 * k, 7.5], [17.2 * k, -11 * k, 7], [8.6 * k, -15.6 * k, 7.5], [0, -8.8, 5], [-8.6 * k, -15.6 * k, 7.5], [-17.2 * k, -11 * k, 7], [-17.4 * k, 11.4 * k, 7.5], [-8.6 * k, 17.6 * k, 7.5]], n);
  for (const s of [1, -1]) wall(B.glass, grow(lobe(s, BASE), -2.1), BASE, TOP, { tileW: 18, tileH: F * 8, v0: BASE }); box(B.seam, 0, BASE, 0.2, 5.4, H - BASE - 2.2, 14.4); if (!lite) { for (const s of [1, -1]) for (const x of [-1.5, 1.5]) box(B.bronze, x, BASE, 0.2 + s * 7.3, 0.28, H - BASE - 2.6, 0.4); for (let f = 1; f < N; f++) box(B.cream, 0, BASE + f * F - 0.2, 0.2, 3.2, 0.4, 14.9); }
  for (let f = 0; f <= N; f += lite ? 2 : 1) { const last = f + (lite ? 2 : 1) > N, y = last ? TOP : BASE + f * F; if (last) { const P = crown(swell(TOP) + 0.02); sweep(B.edge, P, y - 0.5, [[-4, -1.6], [-0.5, -0.2], [0.25, 0.7], [0.3, 2.3], [-0.7, 2.9]]); lid(B.edge, grow(P, -0.6), y + 2.3); lid(B.under, grow(P, -3.4), y - 1.9, false); if (!lite) wall(B.rail, grow(P, -0.7), y + 2.3, y + 3.3); continue; } for (const s of [1, -1]) { const P = lobe(s, y); sweep(B.edge, P, y - 0.5, prof); lid(B.edge, grow(P, -0.3), y + (lite ? 1.1 : 0.48)); lid(B.under, grow(P, -2.8), y - 0.98, false); if (!lite) wall(B.rail, grow(P, -0.3), y + 0.48, y + 1.5); } }
  // the villa base: two wings meeting at a deep porch, terraces and pool in front
  const wing = (s): Pt[] => ccw([[s * 3, 9], [s * 14, 17], [s * 25, 17], [s * 25, -15], [s * 3, -15]]); for (const s of [1, -1]) { wall(B.glow, grow(wing(s), -1.6), 3.2, 13.4); sweep(B.white, grow(wing(s), 1.4), 13.2, [[-1.2, 0], [0, 0.4], [0, 1.2], [-0.4, 1.4]]); lid(B.bronze, grow(wing(s), 1.2), 13.25, false); lid(B.deck, grow(wing(s), 1), 14.5); sweep(B.white, grow(wing(s), 0.4), 7.4, flatEdge(0.7)); lid(B.bronze, grow(wing(s), 0.3), 7.45, false); slats(B, grow(wing(s), -0.2), 3.2, () => 13.3, lite ? 10 : 5.4, 0.7, () => 'cream'); }
  for (const s of [1, -1]) { box(B.cream, s * 33, 0, 0, 15, 10.6, 24); box(B.white, s * 33, 10.6, 0, 16, 0.7, 25); greens(B, [[s * 29, 9], [s * 37, 9], [s * 37, -8]], 11.3, 0.9, true); }
  const d1 = rrect(82, 52, 1, 1, 0, 6), d2 = rrect(94, 64, 1, 1, 0, 10); wall(B.cream, d1, 0, 3.2); lid(B.deck, d1, 3.2); wall(B.cream, d2, 0, 1.4); lid(B.sand, d2, 1.4); box(B.pool, 0, 3.2, 25.6, 34, 0.25, 6.4); if (!lite) for (let i = 0; i < 9; i++) { const a = i * 0.72, y = 3.2 + i * 1.08; box(B.white, Math.cos(a) * 2.6, y, 13 + Math.sin(a) * 2.6, 2.4, 0.5, 2.4); }
  greens(B, Array.from({ length: 13 }, (_, i) => [-36 + i * 6, 33 + (i % 2)] as Pt), 1.4, 1.1, true); if (!lite) for (let i = 0; i < 18; i++) { const s = i % 2 ? 1 : -1; palm(B.leaf, B.trunk, s * (9 + (i >> 1) * 4.2), 3.2, 21 + (i % 3) * 3.4, 9 + (i % 4), i); } greens(B, grow(d2, -2).filter(([, z]) => z < 20), 1.4, 1.8, lite); return assemble(B, M, skyward(H));
}

/* House of Wellness (Brickell, Studio MC+G). A wide slab in three bays, outlined by cream ribs that rise from the street, curve over at
 * the top into a roof canopy and flare out again at the foot. Staggered planted balconies fill the bays; the garage behind the ribs is
 * striped with thin coloured louvres. */
export function createHouseOfWellness({ night = false, lite = false } = {}) {
  const H = 115, POD = 23, TOP = 107, W = 43, D = 27, N = 26, F = (TOP - POD) / N, M = {
    ...common(night), glass: glazing(night, { top: '#56656a', bottom: '#b7a98f', mullion: '#6e604f', seed: 511 }), edge: std({ color: 0xe2ddd2 }), under: std({ color: 0x9c8f7c, roughness: 0.7 }), rib: std({ color: 0xf6ead8, roughness: 0.42, emissive: 0xffdca8, emissiveIntensity: night ? 0.55 : 0.06 }), tray: std({ color: 0xd8d5cc, roughness: 0.55 }), wallc: std({ color: 0xa08c74, roughness: 0.75 }), green: std({ color: 0x8fb09c, roughness: 0.7 }), red: std({ color: 0xa4463a, roughness: 0.7 }), grey: std({ color: 0xb9b3a4, roughness: 0.7 }), dark: std({ color: 0x5d574e, roughness: 0.8 }), clip: glazing(night, { top: '#c8d8d6', bottom: '#e6e3d6', mullion: '#cfcabb', seed: 512 }),
  };
  const B = buffers('rib', 'tray', 'wallc', 'green', 'red', 'grey', 'dark', 'clip'), P = rrect(W, D, 0.3, 1), hw = W / 2, hz = D / 2; wall(B.wallc, P, POD, TOP); lid(B.deck, P, TOP);
  for (const s of [1, -1]) for (const [x, w] of [[-14.4, 11.4], [0, 11.6], [14.4, 11.4]]) { const z = s * (hz + 0.06); wall(B.glass, rrect(w, 0.12, 0.01, 1, x, z), POD + 0.6, TOP - 0.6, { tileW: 18, tileH: F * 8, v0: POD }); if (!lite) for (let k = -1; k <= 1; k++) box(B.wallc, x + k * (w / 3), POD, z, 1, TOP - POD, 0.6);
    // staggered balconies with planting
    for (let f = 0; f < N; f++) { if (lite && f % 2) continue; const y = POD + f * F, mid = !x, q = (f + (x > 0 ? 1 : 0)) % 3, L = mid ? [w * 0.96, w * 0.62, w * 0.62][q] : [w * 1.02, w * 0.78, w * 0.9][q], off = mid ? [0, -w * 0.17, w * 0.17][q] : (Math.sign(x) * (w - L)) / 2, zz = s * (hz + 1.05 + (q ? 0 : 0.35)); box(B.tray, x + off, y - 0.15, zz, L, 0.5, 2.3); if (!lite) { box(B.clip, x + off, y + 0.35, zz + s * 1.08, L - 0.3, 0.95, 0.08); for (let g = 0; g < 2; g++) { const gx = x + off + ((f * 7 + g * 5) % 9 / 9 - 0.5) * L * 0.8; greens(B, [[gx, zz + s * 0.5]], y + 0.1, 0.62, true); } } } }
  for (const s of [1, -1]) { for (let f = 0; f < N; f += lite ? 2 : 1) { const y = POD + f * F; box(B.tray, s * (hw + 0.7), y - 0.15, (f % 2 ? 1 : -1) * 4.6, 1.6, 0.5, 13); } wall(B.glass, rrect(0.12, D - 5, 0.01, 1, s * (hw + 0.06), 0), POD + 0.6, TOP - 0.6, { tileW: 18, tileH: F * 8, v0: POD }); }
  // garage base with coloured louvres
  const G = rrect(W + 2, D + 4, 0.6, 1); wall(B.dark, G, 5, POD - 0.4); lid(B.deck, grow(G, 0.2), POD); sweep(B.rib, grow(G, 0.4), POD - 0.9, flatEdge(0.9)); const hues = ['grey', 'green', 'red', 'grey', 'rib', 'green', 'red']; for (let i = 0; i < (lite ? 9 : 24); i++) { const y = 5.4 + i * (lite ? 1.86 : 0.7); sweep(B[hues[(i * 3 + (i >> 2)) % 7]], grow(G, 0.35), y, flatEdge(lite ? 1 : 0.4)); } if (!lite) for (const s of [1, -1]) for (let i = 0; i < 15; i++) box(B.tray, -17 + ((i * 13) % 35), 6.2 + ((i * 5) % 15), s * (hz + 2.45), 4.6, 0.8, 0.3); wall(B.glow, grow(G, -2.5), 0, 5); lid(B.under, G, 5, false); greens(B, grow(G, -1).filter(([, z]) => Math.abs(z) > 8), POD + 0.1, 0.8, true);
  // the ribs
  const ar = (cx, cy, r, a0, a1): [number, number][] => Array.from({ length: (lite ? 4 : 9) + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / (lite ? 4 : 9); return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; }), PI = Math.PI, r = 4.4, x1 = 6.9, x2 = 7.95, foot = 1;
  for (const s of [1, -1]) { const z = s * (hz + 2.7), put = (L: [number, number][]) => strip(B.rib, L.map(([x, y]) => [x, y, z]), 0.95, 2.3, [0, 0, 1]);
    put([...ar(-x1 + r, foot + r, r, 1.5 * PI, PI), ...ar(-x1 + r, H - 0.5 - r, r, PI, PI / 2), ...ar(x1 - r, H - 0.5 - r, r, PI / 2, 0), ...ar(x1 - r, foot + r, r, 0, -PI / 2), [-x1 + r, foot]]);
    for (const e of [1, -1]) { const top = ar(x2 + r, H - 0.5 - r, r, PI, PI / 2), bot = ar(x2 + r * 1.6, foot + r * 1.6, r * 1.6, 1.5 * PI, PI); put([[hw + 1.6, foot], ...bot, ...top, [hw + 1.4, H - 0.5]].map(([x, y]) => [e * x, y])); } }
  for (const e of [-1, 0, 1]) { const a = e ? x2 + r : -x1 + r, b = e ? hw + 1.4 : x1 - r, cx = e ? (e * (a + b)) / 2 : 0, w = Math.abs(b - a); for (const [zz, dd] of e ? [[hz - 0.4, 7.4], [-hz + 0.4, 7.4]] : [[0, D + 5.4]]) box(B.rib, cx, H - 0.95, zz, w, 0.9, dd); if (!lite && e) for (const s of [1, -1]) beam(B.wallc, [e * 17, TOP, s * 8], [e * 18.6, H - 1, s * 10.4], 0.5, 0.5); }
  for (const s of [1, -1]) greens(B, Array.from({ length: 11 }, (_, i) => [-20 + i * 4, s * (hz - 1.2)] as Pt), TOP + 0.2, 0.95, true); box(B.pool, 0, TOP + 0.2, -3, 24, 0.3, 6); box(B.wallc, 12, TOP, 2, 9, 4.6, 7); if (!lite) for (let i = 0; i < 6; i++) palm(B.leaf, B.trunk, -17 + i * 6.8, TOP + 0.2, i % 2 ? 7 : -9, 4.2, i); greens(B, grow(G, 4.4), 0, 1.6, lite); return assemble(B, M, skyward(H));
}

/* The Ritz-Carlton Residences, Pompano Beach (Revuelta). A slim, clear glass tower by the ocean with thin white floors that run past its
 * ends, an open garden pavilion on the roof, and a lower, longer marina building of the same family across the road. */
export function createRitzPompano({ night = false, lite = false } = {}) {
  const H = 107.1, M = {
    ...common(night), glass: glazing(night, { top: '#86a9c4', bottom: '#d3e0e6', mullion: '#f2f6f7', seed: 521 }), sky: sheet(night, { top: '#4f83b4', bottom: '#b9d2e2', mullion: '#dfe9ef', seed: 523 }), edge: std({ color: 0xf8fafa, roughness: 0.38 }), under: std({ color: 0xcfd4d4, roughness: 0.7 }), white: std({ color: 0xf9f9f6, roughness: 0.42 }), sand: std({ color: 0xe0d3bd, roughness: 0.9 }), pale: std({ color: 0xe6e2d8, roughness: 0.6 }),
  };
  const B = buffers('white', 'sand', 'pale', 'sky');
  const block = (cx, cz, w, d, y0, top, n, bay) => { const F = (top - y0) / n, P = rrect(w, d, 1.6, lite ? 1 : 4, cx, cz), core = rrect(w - 3.4, d - 2.2, 0.8, lite ? 1 : 3, cx, cz); wall(B.glass, core, y0, top, { tileW: 18, tileH: F * 8, v0: y0 }); for (let f = 0; f <= n; f += lite ? 2 : 1) { const y = y0 + f * F; sweep(B.edge, P, y - 0.3, lite ? flatEdge(0.7) : slim); lid(B.edge, grow(P, -0.3), y + 0.3); lid(B.under, P, y - 0.28, false); if (f === n) continue; if (!lite) wall(B.rail, grow(P, -0.15), y + 0.35, y + 1.35); for (const s of [1, -1]) box(B.edge, cx + s * (w / 2 + 1), y - 0.3, cz + (d / 2 - 5.4) * (s > 0 ? 1 : 1), 3.2, 0.6, 8.6); }
    // the long fronts are one smooth sheet of blue glass with a hairline at each floor; the slabs run past it at the corners as balconies
    const gx = cx - w * 0.04, gw = w * 0.66, G = rrect(gw, d + 0.5, 0.3, 1, gx, cz); wall(B.sky, G, y0, top, { tileW: 18, tileH: F * 8, v0: y0, pick: (_, nz) => Math.abs(nz) > 0.5 }); for (const s of [1, -1]) { for (const e of [1, -1]) box(B.edge, gx + (e * gw) / 2, y0, cz + s * (d / 2 - 0.35), 0.3, top - y0, 1.3); if (!lite) for (let f = 1; f < n; f++) box(B.edge, gx, y0 + f * F - 0.11, cz + s * (d / 2 + 0.25), gw, 0.22, 0.16); } return P; };
  // roof pavilion: slim posts, a white grid and planting
  const crown = (P, cx, cz, w, d, y, h) => { lid(B.deck, grow(P, -0.4), y + 0.35); greens(B, grow(P, -1.6), y + 0.35, 0.8, true); wall(B.glass, rrect(w * 0.42, d * 0.5, 0.4, 1, cx, cz), y, y + h - 0.6, { tileH: 28, tileW: 18 }); box(B.white, cx, y + h - 0.7, cz, w * 0.62, 0.7, d * 0.74); for (const s of [1, -1]) for (let i = 0; i < 5; i++) box(B.white, cx - w * 0.29 + i * w * 0.145, y, cz + s * d * 0.34, 0.35, h - 0.6, 0.35); };
  const A = block(0, 0, 36, 26, 7.5, 101.6, 30, 8); crown(A, 0, 0, 36, 26, 101.6, H - 101.6); wall(B.glow, rrect(30, 20, 1, 2), 0, 7.5); slats(B, rrect(34, 24, 1.4, 2), 0, () => 7.3, lite ? 9 : 4.8, 0.8, () => 'white');
  const mx = -80, mz = -55, C = block(mx, mz, 54, 30, 6.5, 44.5, 11, 12); crown(C, mx, mz, 54, 30, 44.5, 4.8); wall(B.glow, rrect(48, 24, 1, 2, mx, mz), 0, 6.5); slats(B, rrect(52, 28, 1.4, 2, mx, mz), 0, () => 6.3, lite ? 10 : 5, 0.8, () => 'white');
  // entrance canopy, pool deck by the beach, gardens
  const dk = rrect(52, 44, 5, 4, 6, 2); wall(B.pale, dk, 0, 1.4); lid(B.deck, dk, 1.4); box(B.pool, 26, 1.4, 4, 7, 0.3, 26); const cn = rrect(20, 12, 5.8, lite ? 3 : 8, 0, 18); sweep(B.white, cn, 6.4, [[-0.6, 0], [0, 0.3], [0, 1.1], [-0.4, 1.4]]); lid(B.white, cn, 7.7); lid(B.under, cn, 6.42, false); for (const [x, z] of [[-6, 20.5], [6, 20.5]]) box(B.white, x, 0, z, 0.9, 6.5, 0.9);
  greens(B, grow(dk, 3.4), 0, 1.6, lite); greens(B, rrect(64, 40, 5, 3, mx, mz), 0, 1.6, lite); if (!lite) for (let i = 0; i < 22; i++) palm(B.leaf, B.trunk, i < 12 ? -26 + i * 5 : mx - 30 + (i - 12) * 6.6, 0, i < 12 ? 27 + (i % 3) * 2 : mz + 24 + (i % 2) * 3, 7 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* Waldorf Astoria Residences, Pompano Beach (Nichols with KORA). A dark glass tower with soft corners, ringed by thin pale terraces. Tall
 * bronze stems that open like trumpets hold up pairs of floors and zigzag down the ocean side; a curved cream crown caps it, and a
 * scalloped pavilion with arches forms the base on the beach. */
export function createWaldorfPompano({ night = false, lite = false } = {}) {
  const H = 95.8, BASE = 13, TOP = 88.6, W = 37, D = 30, N = 24, F = (TOP - BASE) / N, n = lite ? 3 : 8, M = {
    ...common(night), glass: glazing(night, { top: '#4d5d6a', bottom: '#a99d8e', mullion: '#8d7a63', seed: 531 }), edge: std({ color: 0xe6e0d8, roughness: 0.42 }), under: std({ color: 0xb7a78f, roughness: 0.65 }), gold: std({ color: 0xd9a878, metalness: 0.25, roughness: 0.4, emissive: 0xffb877, emissiveIntensity: night ? 0.9 : 0.28 }), cream: std({ color: 0xf1e7d8, roughness: 0.45 }), dark: std({ color: 0x5c4a3a, roughness: 0.7 }), sand: std({ color: 0xe6d8bd, roughness: 0.95 }),
  };
  const B = buffers('gold', 'cream', 'dark', 'sand'), P = rrect(W, D, 5.6, n), T: [number, number][] = [[-0.08, 23], [0.05, 21], [0.17, 19], [-0.17, 15], [-0.3, 13], [0.07, 12], [0.19, 9], [-0.17, 5], [-0.3, 2]];
  floors(B, { plan: () => P, y0: BASE, y1: TOP, F, lite, back: 2.1, tileW: 18, prof: lite ? flatEdge(0.85) : [[-0.6, 0], [0, 0.12], [0, 0.72], [-0.35, 0.85]] });
  // the trumpets, two floors tall, repeated on the far side
  const horn = (x, y0, h, s, z0 = D / 2 - 0.2, k = 1) => { const m = lite ? 6 : 12, C: Pt[] = ccw(Array.from({ length: m }, (_, i) => { const a = (i / m) * Math.PI * 2; return [x + Math.cos(a) * 0.5 * k, s * z0 + Math.sin(a) * 0.5 * k] as Pt; })), S = lite ? 4 : 8; sweep(B.gold, C, y0, Array.from({ length: S + 1 }, (_, j) => { const t = 0.12 + (0.88 * j) / S; return [k * 2.5 * Math.pow(t, 3.4), j ? t * h : 0] as Pt; })); lid(B.gold, grow(C, 2.5 * k), y0 + h); };
  for (const s of [1, -1]) for (const [u, f] of T) { const y = BASE + (f - 1) * F; box(B.dark, s * u * W, y + 0.6, s * (D / 2 - 0.9), 6.4, F * 2 - 0.9, 1.6); horn(s * u * W, y + 0.4, F * 2 - 0.5, s); }
  // glazed top floor and the curved crown
  const C = rrect(W - 4, D - 4, 5, n); wall(B.glass, C, TOP, H - 2.4, { tileH: 28, tileW: 18 }); lid(B.deck, grow(P, -0.4), TOP + 0.5); if (!lite) slats(B, grow(P, -1), TOP + 0.4, () => H - 2.4, 4.6, 0.5, () => 'cream'); for (const s of [1, -1]) horn(-s * 0.02 * W, TOP + 0.4, H - TOP - 3, s, D / 2 - 1.6, 1.15); sweep(B.cream, grow(P, 0.5), H - 2.8, [[-1.8, 0], [-0.2, 0.7], [0, 1.6], [-0.5, 2.5], [-1.6, 2.9]]); lid(B.cream, grow(P, -1.2), H - 2.75, false); lid(B.roof, grow(P, -1.2), H - 0.1);
  // the pavilion: cream walls of narrow ribs with arched openings
  const pv = rrect(54, 42, 7, lite ? 4 : 9, 0, 5); wall(B.glow, grow(pv, -2), 1.6, 11); slats(B, pv, 5.8, () => 11.6, lite ? 3 : 1.05, lite ? 1.6 : 0.62, () => 'cream'); for (const y of [5.2, 11.4]) sweep(B.cream, grow(pv, 0.4), y, [[-0.5, 0], [0, 0.2], [0, 1], [-0.3, 1.2]]); lid(B.under, grow(pv, 0.2), 5.24, false); lid(B.deck, grow(pv, 0.1), 12.5); for (const x of [-20, -12, -4, 4, 12, 20]) horn(x, 1.6, 3.8, 1, 24.6, 0.95); greens(B, grow(pv, -1.8).filter(([, z]) => z > -6), 12.5, 1, lite); if (!lite) for (let i = 0; i < 8; i++) palm(B.leaf, B.trunk, -21 + i * 6, 12.5, 20 + (i % 2) * 2, 5 + (i % 3), i);
  const dk = rrect(74, 62, 4, 3, 0, 10); wall(B.cream, dk, 0, 1.6); lid(B.sand, dk, 1.6); box(B.pool, 14, 1.6, 33, 26, 0.3, 6); greens(B, rrect(68, 56, 4, 4, 0, 10), 1.6, 1.8, lite); if (!lite) for (let i = 0; i < 15; i++) palm(B.leaf, B.trunk, -34 + i * 4.9, 1.6, 36 + (i % 3) * 1.6, 7 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* Viceroy Aventura (Arquitectonica). Three charcoal blocks of different heights set against each other, striped with narrow windows and
 * hung with white balcony trays: long ones wrap the corners, short ones alternate between them. Thin roof slabs fly past the edges. */
export function createViceroyAventura({ night = false, lite = false } = {}) {
  const H = 95.8, BASE = 13, F = 3.13, M = {
    ...common(night), glass: glazing(night, { top: '#55646f', bottom: '#aab4b9', mullion: '#3b3f43', seed: 541, lit: night ? 0.5 : 0.08 }), char: std({ color: 0x5b5a5a, roughness: 0.75 }), white: std({ color: 0xf3f3f1, roughness: 0.42 }), clip: glazing(night, { top: '#c3d3da', bottom: '#dde6e8', mullion: '#eef2f3', seed: 542 }), pale: std({ color: 0xd8d6d1, roughness: 0.6 }), wood: std({ color: 0xa9764d, roughness: 0.6 }),
  };
  const B = buffers('char', 'white', 'clip', 'pale', 'wood');
  const block = (x0, x1, z0, z1, top, phase, faces: string) => { const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, P = rrect(w, d, 0.1, 1, cx, cz), n = Math.round((top - BASE) / F); wall(B.glass, grow(P, -0.5), BASE, top, { tileW: 20, tileH: F * 8, v0: BASE }); lid(B.roof, P, top);
    for (const [k, nx, nz, L, e] of [['f', 0, 1, w, z1], ['b', 0, -1, w, z0], ['r', 1, 0, d, x1], ['l', -1, 0, d, x0]] as const) { if (!faces.includes(k)) { wall(B.char, nx ? rrect(0.2, L, 0.01, 1, e, cz) : rrect(L, 0.2, 0.01, 1, cx, e), BASE, top); continue; }
      const at = (u, y, o): V => (nx ? [e + nx * o, y, cz + u] : [cx + u, y, e + nz * o]), sd: V = nx ? [0, 0, 1] : [1, 0, 0], nm: V = nx ? [1, 0, 0] : [0, 0, 1], bays = Math.max(2, Math.round(L / 6.6)), bw = L / bays;
      for (let b = 0; b < bays; b++) { const u = -L / 2 + (b + 0.5) * bw, end = b === 0 || b === bays - 1; for (const [o, ww] of end ? [[(b ? -1 : 1) * bw * 0.4, bw * 0.24]] : [[-bw * 0.36, bw * 0.3], [bw * 0.36, bw * 0.3]]) beam(B.char, at(u + o, BASE, -0.1), at(u + o, top, -0.1), ww, 0.9, sd);
        for (let f = 0; f < n; f += lite ? 2 : 1) { const alt = (f + b + phase) % 2, y = BASE + f * F + F * 0.02; if (!end && !lite && alt) continue; const l = end ? bw * (alt ? 1.02 : 0.86) : bw * 0.8, o = end ? (b ? 1 : -1) * ((bw - l) / 2 + 0.7) : 0, dep = end ? 2.1 : 1.6; beam(B.white, at(u + o - l / 2, y, dep / 2), at(u + o + l / 2, y, dep / 2), 0.55, dep, [0, 1, 0]); if (!lite) beam(B.clip, at(u + o - l / 2, y + 0.75, dep - 0.06), at(u + o + l / 2, y + 0.75, dep - 0.06), 0.9, 0.08, [0, 1, 0]); } } }
    const R = rrect(w + 3.6, d + 3.6, 0.1, 1, cx, cz); return { R, cx, cz, w, d }; };
  const a = block(-5, 21.5, -5, 16, H - 4, 0, 'frlb'), b = block(-21.5, -5, -6, 13, H - 11.6, 1, 'flb'), c = block(-14, 17.5, -16, -5, 73, 1, 'brl');
  const fly = (R, y) => { sweep(B.white, R, y, flatEdge(0.7)); lid(B.white, R, y + 0.7); lid(B.pale, R, y, false); }; fly(rrect(13, 12, 0.1, 1, 16.6, 11.6), H - 0.7); box(B.char, 16, H - 4, 10.8, 9, 3.4, 8.6); fly(rrect(10, 11, 0.1, 1, 0.2, 11), H - 3.6); fly(rrect(11, 9, 0.1, 1, 17.6, -2), H - 3.6); box(B.char, 7, H - 4, 1, 9, 2.8, 8); fly(rrect(11, 13, 0.1, 1, -17.6, 8.4), H - 11); fly(rrect(12, 6, 0.1, 1, 13.4, -14.6), 73.5); greens(B, [[4, -13], [-3, -13], [-10, -13]], 73, 1.1, lite);
  // glazed base, corner canopy and lower garden wing
  const G = rrect(46, 35, 0.4, 1); wall(B.glow, grow(G, -1.4), 0, 8.4); wall(B.glass, grow(G, -0.6), 8.4, BASE, { tileW: 20 }); for (const y of [8, BASE - 0.5]) { sweep(B.white, grow(G, y > 9 ? 0.8 : 1.6), y, flatEdge(0.8)); lid(B.pale, grow(G, y > 9 ? 0.7 : 1.5), y + 0.02, false); lid(B.deck, grow(G, y > 9 ? 0.6 : 1.4), y + 0.8); } slats(B, G, 0, () => 8, lite ? 9 : 4.6, 0.7, () => 'char');
  const g = rrect(44, 22, 0.4, 1, 6, -28); wall(B.wood, grow(g, -1), 0, 6.6); lid(B.deck, g, 7.4); sweep(B.white, grow(g, 0.8), 6.6, flatEdge(0.8)); lid(B.pale, grow(g, 0.7), 6.62, false); box(B.pool, 6, 7.4, -29, 24, 0.3, 7); greens(B, grow(g, -1.4), 7.4, 1.1, lite); if (!lite) for (let i = 0; i < 9; i++) palm(B.leaf, B.trunk, -12 + i * 4.4, 7.4, i % 2 ? -22 : -36, 5 + (i % 3), i); greens(B, grow(G, 6).filter(([, z]) => z > -14), 0, 1.7, lite); return assemble(B, M, skyward(H));
}
