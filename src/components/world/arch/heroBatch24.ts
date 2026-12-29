// @ts-nocheck
// Twenty-fourth batch of hand-built towers: Four Seasons Fort Lauderdale, Casa Cipriani, Gaia, Armani/Casa Pompano and 72 Carlyle.
// Four Seasons is worked out from an aerial photo of the finished building, Casa Cipriani and Gaia from one published view each. Armani/Casa and
// 72 Carlyle have only close views published, so their outlines are our reading. Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { rrect, grow, wall, lid, ring, sweep, box, palm, shrub, assemble, ccw, type Pt } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { flatEdge, floors, round } from './heroBatch3';
import { buffers } from './heroBatch5';
import { rect, corners, posts, tree, pave, PAVE } from './heroBatch21';

const at = (P: Pt[], x: number, z: number): Pt[] => P.map(([a, b]) => [a + x, b + z] as Pt);
const palms = (B, n: number, f: (i: number) => [number, number], y: number, h: number) => { for (let i = 0; i < n; i++) { const [x, z] = f(i); palm(B.leaf, B.trunk, x, y, z, h + (i % 3) * 0.6, i); } };
const bushes = (B, n: number, f: (i: number) => [number, number], y: number, h: number) => { for (let i = 0; i < n; i++) { const [x, z] = f(i); shrub(B.leaf, x, y, z, h, i); } };

/* Four Seasons, Fort Lauderdale (Kobi Karp). Shaped like a ship: the hull narrows toward the ocean and every floor stops short of the one below, so white
 * terraces run down the bow in a long curve to a pool deck with a rounded corner. A white parapet box stands on the wide stern.
 * Front (+z) is the ocean, to the east; north is at +x. */
export function createFourSeasonsLauderdale({ night = false, lite = false } = {}) {
  const H = 75.1, POD = 11, TOP = H - 6.4, N = 18, F = (TOP - POD) / N, M = {
    ...common(night), glass: glazing(night, { top: '#6f8c9c', bottom: '#aebfc6', mullion: '#e9ebe8', seed: 2401 }), edge: std({ color: 0xf5f4f0, roughness: 0.5 }), under: std({ color: 0xd9d7d0, roughness: 0.8 }), white: std({ color: 0xf1f0ec, roughness: 0.6 }), stone: std({ color: 0xcdbfa6, roughness: 0.8 }), lawn: std({ color: 0x6d8f4e, roughness: 0.95 }), pave: PAVE(),
  };
  const B = buffers('white', 'stone', 'lawn', 'pave'), HULL = [[-44, 13], [-35, 20.4], [-16, 21], [-4, 20.4], [18, 15.8], [34, 11.4], [46, 7.6]];
  const half = (z: number) => { let i = 0; while (i < HULL.length - 2 && z > HULL[i + 1][0]) i++; const [a, b] = [HULL[i], HULL[i + 1]]; return a[1] + (b[1] - a[1]) * Math.min(1, Math.max(0, (z - a[0]) / (b[0] - a[0]))); };
  const bow = (y: number) => -7 + 53 * (1 - Math.max(0, (y - POD) / (TOP - POD)) ** 2.1);
  const plan = (y: number): Pt[] => { const e = bow(y), Z: number[] = []; for (let z = -44; z < e - 2; z += lite ? 9 : 3) Z.push(z); Z.push(e - 1.6); const R = Z.map((z) => [half(z), z] as Pt); return ccw([...R, [half(e) - 1.8, e], [1.8 - half(e), e], ...R.slice().reverse().map(([x, z]) => [-x, z] as Pt)]); };
  floors(B, { plan, y0: POD, y1: TOP, F, lite, back: 2, prof: [[-0.4, 0], [0, 0.08], [0.02, 0.72], [-0.35, 0.82]], tileW: 9 });
  for (let f = 1; f <= N; f += lite ? 2 : 1) { const P = plan(POD + (f - 1) * F); lid(B.edge, grow(P, -0.4), POD + (f - 1) * F + 0.36); if (!lite) { const e = bow(POD + (f - 1) * F), g = bow(POD + f * F); if (e - g > 1) box(B.white, 0, POD + (f - 1) * F + 0.4, (e + g) / 2 - 0.6, 0.3, 1.5, e - g); } }
  // roof: white parapet box on the stern, plant inside
  const R = plan(TOP); lid(B.edge, R, TOP); sweep(B.edge, R, TOP - 0.4, flatEdge(1.2)); const K = rrect(37, 28, 3, lite ? 3 : 6, 0, -21); sweep(B.white, K, TOP, flatEdge(6.4)); lid(B.roof, K, TOP + 3); wall(B.white, grow(K, -0.6).slice().reverse(), TOP + 3, H); box(B.white, 2, TOP + 3, -24, 17, 2.6, 12); for (const x of [-13, 13]) box(B.roof, x, TOP + 3, -20, 6, 2, 9);
  // podium, its rounded corner to the north-east, two pools
  const D = corners(-24, 24, -15, 78, [27, 1, 1, 1], lite ? 5 : 12); wall(B.glow, grow(D, -2), 0, POD - 4.6); wall(B.stone, grow(D, -0.6), 4, POD - 0.6); lid(B.under, D, 4, false); posts(B.white, grow(D, -0.9), 0, POD - 4, 8, 1, 1); sweep(B.edge, D, POD - 0.9, flatEdge(1.5)); lid(B.deck, D, POD + 0.4); wall(B.rail, grow(D, -0.4), POD + 0.6, POD + 1.7);
  for (let i = 0; i < 9; i++) box(B.pool, 2 + i * 0.35, POD + 0.45, 51 + i * 2, 12.5 - i * 1.05, 0.3, 2.05); box(B.pool, -16.5, POD + 0.45, 60.5, 5, 0.3, 17.5); box(B.white, -18, POD + 0.4, 34, 6.4, 3.6, 16); for (const s of [1, -1]) box(B.lawn, s * 21.6, POD + 0.4, s > 0 ? 2 : 10, 4, 0.5, s > 0 ? 32 : 38);
  if (!lite) for (let i = 0; i < 16; i++) box(B.white, -7 + (i % 2) * 1.6, POD + 0.4, 50 + i * 1.35, 1.2, 0.5, 0.7); palms(B, lite ? 6 : 14, (i) => [i % 2 ? -21 : -8, 46 + i * (lite ? 5 : 2.2)], POD + 0.4, 5);
  pave(B, -31, 34, -50, 90); box(B.lawn, 26, 0, 68, 12, 0.2, 36); palms(B, lite ? 10 : 26, (i) => [22 + ((i * 5) % 11), 48 + ((i * 7) % 38)], 0, 8.4); palms(B, lite ? 4 : 11, (i) => [-28, -40 + i * (lite ? 30 : 11)], 0, 8); bushes(B, lite ? 4 : 14, (i) => [27.4, -40 + i * (lite ? 20 : 6)], 0, 1.4); return assemble(B, M, skyward(H));
}

/* Casa Cipriani, Miami Beach. A round-cornered tower whose floors are pale fluted bands with rounded noses over deep timber ceilings; a middle bay stands a little
 * forward of two side bays, and low fluted drums sit on the roof. It rises from a pale colonnade of round fluted columns in a dune garden.
 * Front (+z) is the ocean, to the east; north is at +x. */
export function createCasaCiprianiBeach({ night = false, lite = false } = {}) {
  const H = 64, B0 = 9.4, TOP = H - 4, N = 17, F = (TOP - B0) / N, X = 14, Z0 = -16, Z1 = 30, M = {
    ...common(night), glass: glazing(night, { top: '#6a5c4b', bottom: '#b3a48c', mullion: '#8c6d48', seed: 2411 }), edge: std({ color: 0xefeae0, roughness: 0.5 }), under: std({ color: 0xc08a4c, roughness: 0.7, emissive: 0xc07a2c, emissiveIntensity: night ? 0.5 : 0.14 }), flute: std({ color: 0xe2dccf, roughness: 0.65 }), lawn: std({ color: 0x7f9a58, roughness: 0.95 }), pave: PAVE(),
  };
  const B = buffers('flute', 'lawn', 'pave'), n = lite ? 4 : 9, P = corners(-X, X, Z0, Z1, [6, 6, 6, 6], n), prof: Pt[] = [[-0.9, 0], [-0.25, 0.1], [0, 0.4], [0, 0.8], [-0.2, 1.08], [-0.7, 1.16]];
  const mid = [corners(-6.4, 6.4, Z1 - 9, Z1 + 1.7, [1.8, 1.8, 0.2, 0.2], n), corners(-6.4, 6.4, Z0 - 1.7, Z0 + 9, [0.2, 0.2, 1.8, 1.8], n), corners(X - 9, X + 1.5, -1, 15, [1.8, 0.2, 0.2, 1.8], n), corners(-X - 1.5, -X + 9, -1, 15, [0.2, 1.8, 1.8, 0.2], n)];
  floors(B, { plan: () => P, y0: B0, y1: TOP, F, lite, back: 2.4, prof, tileW: 8 }); for (const Q of mid) floors(B, { plan: () => Q, y0: B0, y1: TOP, F, lite, back: 2.4, prof, tileW: 8 });
  // thin bronze posts where the bays meet, four bays on the three lowest floors
  for (const z of [Z1 - 0.8, Z0 + 0.8]) { for (const x of [-6.6, 6.6]) box(B.under, x, B0, z, 0.35, TOP - B0, 0.35); for (const x of [-10, 0, 10]) box(B.under, x, B0, z, 0.3, F * 3, 0.3); }
  for (const Q of [P, ...mid]) { sweep(B.edge, Q, TOP - 0.35, prof); lid(B.deck, Q, TOP + 0.6); } wall(B.rail, grow(P, -0.5), TOP + 0.8, TOP + 1.9); for (const [x, z, a, c] of [[-7.6, 18, 5, 7], [7.6, 18, 5, 7], [0, 1, 9, 12]]) { const D = at(round(a, c, 3, lite ? 14 : 34), x, z); wall(B.flute, D, TOP + 0.6, H); lid(B.roof, D, H); if (!lite) posts(B.edge, grow(D, 0.04), TOP + 0.6, H, 0.9, 0.35, 0.2); } box(B.pool, 0, TOP + 0.6, -10, 12, 0.35, 5);
  // colonnade
  const Q = corners(-X - 0.6, X + 0.6, Z0 - 0.6, Z1 + 2.6, [4, 4, 1, 1], n); sweep(B.edge, Q, B0 - 1.6, [[-0.4, 0], [0, 0.2], [0, 1.5], [-0.4, 1.7]]); lid(B.deck, Q, B0); lid(B.under, Q, B0 - 1.5, false); wall(B.glow, grow(Q, -4), 0.4, B0 - 1.6); for (const [x, z] of [[-12.4, Z1 + 0.4], [-5, Z1 + 1], [5, Z1 + 1], [12.4, Z1 + 0.4], [-13, 18], [13, 18], [-13, 6], [13, 6], [-13, -6], [13, -6]]) { const c = at(round(1.05, 1.05, 2, lite ? 8 : 18), x, z); wall(B.flute, c, 0, B0 - 1.4); if (!lite) posts(B.edge, grow(c, 0.02), 0, B0 - 1.4, 0.55, 0.18, 0.12); }
  // low wing toward Collins Avenue
  const W = corners(-13.6, 13.6, -52, Z0 - 2, [0.4, 0.4, 5, 5], n); wall(B.flute, W, 0, 7.6); if (!lite) posts(B.edge, grow(W, 0.03), 0.4, 7.4, 1.4, 0.5, 0.25); sweep(B.edge, W, 7.2, flatEdge(1.2)); lid(B.deck, W, 8.1); wall(B.glow, rect(-9, 9, -52.15, -51), 0, 4.6); box(B.pool, 0, 8.1, -35, 8, 0.4, 20); palms(B, lite ? 4 : 10, (i) => [i % 2 ? 11 : -11, -49 + i * (lite ? 8 : 3.1)], 8.1, 4.6);
  pave(B, -15.5, 15.5, -56, 40); box(B.lawn, 0, 0, 47, 31, 0.3, 15); bushes(B, lite ? 10 : 34, (i) => [-14 + ((i * 9) % 29), 41 + ((i * 5) % 13)], 0.2, 1.5); palms(B, lite ? 6 : 15, (i) => [i % 2 ? 15 - (i % 3) : -15 + (i % 3), 38 + ((i * 4) % 16)], 0, 9.6); return assemble(B, M, skyward(H));
}

/* Gaia Residences, Hollywood (CFE Architects). A long slab: a wide middle of unbroken white balconies on dark grey walls, blue glass strips either side, and
 * balcony stacks that turn the corner at both ends. A white frame round a dark louvred band tops the middle. A low garage in front carries the pools.
 * Front (+z) is the pool side, taken as south; the ocean is at +x. */
export function createGaia({ night = false, lite = false } = {}) {
  const H = 63.8, POD = 12.6, TOP = H - 4.4, N = 14, F = (TOP - POD) / N, X0 = -23, Z0 = -19.5, Z1 = 1.5, M = {
    ...common(night), glass: glazing(night, { top: '#4f7196', bottom: '#a7bcd0', mullion: '#dfe3e6', seed: 2421 }), edge: std({ color: 0xf6f6f4, roughness: 0.5 }), under: std({ color: 0xd3d5d6, roughness: 0.8 }), slate: std({ color: 0x747a82, roughness: 0.75 }), white: std({ color: 0xf2f2f0, roughness: 0.6 }), dark: std({ color: 0x3d434b, roughness: 0.6 }), rail: std({ color: 0x7fa9dc, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.55 }), wood: std({ color: 0x9a5b3a, roughness: 0.8 }), pave: PAVE(),
  };
  const B = buffers('slate', 'white', 'dark', 'wood', 'pave'), u = (k: number) => X0 + k * 80, st = lite ? 2 : 1; wall(B.slate, rect(u(0.03), u(0.97), Z0, Z1), POD, TOP); lid(B.roof, rect(u(0.03), u(0.97), Z0, Z1), TOP);
  const strip = (a: number, b: number) => { for (const s of [1, -1]) box(B.glass, (u(a) + u(b)) / 2, POD, s > 0 ? Z1 + 0.12 : Z0 - 0.12, u(b) - u(a), TOP - POD, 0.25); }; for (const [a, b] of [[0.165, 0.215], [0.725, 0.765], [0.835, 0.87]]) strip(a, b); if (!lite) for (const k of [0.135, 0.19, 0.745, 0.83]) for (const s of [1, -1]) box(B.white, u(k), POD, s > 0 ? Z1 + 0.2 : Z0 - 0.2, 1.1, TOP - POD, 0.5);
  for (let f = 0; f < N; f += st) { const y = POD + f * F; for (const s of [1, -1]) { const z = s > 0 ? Z1 : Z0; for (const [a, b, d] of [[0.225, 0.72, 2.3], [0.77, 0.83, 2]]) { const w = u(b) - u(a), c = (u(a) + u(b)) / 2; box(B.white, c, y - 0.2, z + (s * d) / 2, w, 0.42, d); box(B.rail, c, y + 0.22, z + s * d, w, lite ? 1.6 : 1.1, 0.08); if (lite) box(B.glass, c, y + 0.4, z + s * 0.08, w * 0.7, F * 1.4, 0.1); else for (let i = 0, k = Math.round(w / 3.7); i < k; i++) box(B.glass, u(a) + ((i + 0.5) * w) / k, y + 0.25, z + s * 0.08, (w / k) * (i % 3 === 2 ? 0.45 : 0.78), F - 0.85, 0.1); } } }
  for (const [a, b, r] of [[0, 0.13, [0.2, 0.2, 0.2, 0.2]], [0.87, 1, [0.2, 0.2, 0.2, 0.2]]]) { const E = corners(u(a as number), u(b as number), Z0 - 2, Z1 + 2, r as number[], 1); floors(B, { plan: () => E, y0: POD, y1: TOP, F, lite, back: 1.9, prof: [[-0.2, 0.1], [0, 0.12], [0, 0.52], [-0.2, 0.54]], tileW: 9 }); lid(B.edge, grow(E, 0.4), TOP + 0.5); sweep(B.edge, grow(E, 0.4), TOP - 0.1, flatEdge(0.7)); }
  // white frame with the louvred band
  wall(B.dark, rect(u(0.22), u(0.76), Z0 + 0.4, Z1 - 0.4), TOP, H - 0.9); if (!lite) posts(B.slate, rect(u(0.22), u(0.76), Z0 + 0.3, Z1 - 0.3), TOP, H - 0.9, 0.8, 0.2, 0.2); box(B.white, (u(0.175) + u(0.825)) / 2, H - 1, (Z0 + Z1) / 2, 52, 1, Z1 - Z0 + 3.6); box(B.white, u(0.2), TOP - F, (Z0 + Z1) / 2, 4, H - TOP + F - 0.6, Z1 - Z0 + 1.2);
  // garage with the pool deck
  const D = rect(-40, 74, -20.5, 20.5); wall(B.white, D, 4.6, POD); wall(B.glow, grow(D, -1.4), 0, 4.6); lid(B.under, D, 4.6, false); posts(B.white, grow(D, -0.6), 0, 4.7, 9, 1, 1); for (const y of [6.2, 9.4]) for (const s of [1, -1]) { box(B.dark, 17, y, s * 20.55, 104, 1.6, 0.15); if (!lite) for (let i = 0; i < 40; i++) box(B.white, -34 + i * 2.62, y, s * 20.6, 0.5, 1.6, 0.25); } sweep(B.edge, D, POD - 0.6, flatEdge(1.5)); lid(B.deck, D, POD + 0.2); wall(B.rail, grow(D, -0.3), POD + 0.9, POD + 1.9);
  box(B.pool, 14, POD + 0.2, 13, 34, 0.4, 8); box(B.pool, -14, POD + 0.2, 13, 9, 0.4, 7); for (let i = 0; i < (lite ? 5 : 11); i++) { const x = -26 + i * (lite ? 17 : 8); box(B.wood, x, POD + 3, 6, 5.4, 0.25, 3.4); for (const s of [-2.4, 2.4]) box(B.wood, x + s, POD + 0.2, 7.4, 0.25, 2.8, 0.25); } palms(B, lite ? 8 : 22, (i) => [-36 + i * (lite ? 15 : 5), i % 2 ? 18.6 : 7.8], POD + 0.2, 6); bushes(B, lite ? 8 : 30, (i) => [-38 + i * (lite ? 14 : 3.7), 19.3], POD + 0.2, 1.2);
  pave(B, -46, 80, -26, 27); for (let i = 0; i < (lite ? 6 : 15); i++) tree(B, -40 + i * (lite ? 22 : 8), 24, 6.6, i); return assemble(B, M, skyward(H));
}

/* Armani/Casa Residences, Pompano Beach (G3 Architecture). Two slim oval towers, one behind the other along a narrow lot, with one home on a floor: thick taupe balcony bands
 * that swell and draw in round dark glass set in thin bronze frames. The published close view shows the bands; where each tower stands is our reading.
 * Front (+z) is the ocean, to the east; north is at +x. */
export function createArmaniPompano({ night = false, lite = false } = {}) {
  const H = 60.8, POD = 12.8, TOP = H - 3.4, N = 14, F = (TOP - POD) / N, M = {
    ...common(night), glass: glazing(night, { top: '#39434a', bottom: '#8b9291', mullion: '#a78a63', seed: 2431 }), edge: std({ color: 0xc6beb0, roughness: 0.6 }), under: std({ color: 0x8f877b, roughness: 0.8 }), taupe: std({ color: 0xb3aa9b, roughness: 0.7 }), bronze: std({ color: 0x9b8059, roughness: 0.45, metalness: 0.4 }), pave: PAVE(),
  };
  const B = buffers('taupe', 'bronze', 'pave'), n = lite ? 18 : 56, prof: Pt[] = [[-0.9, 0], [-0.1, 0.12], [0, 0.35], [0, 0.98], [-0.18, 1.1], [-0.6, 1.14]];
  const oval = (z: number, turn: number) => at(round(11.4, 17.4, 2.2, n).map(([x, y]) => { const a = Math.atan2(y / 17.4, x / 11.4), k = 1 + 0.055 * Math.cos(3 * a + turn); return [x * k, y * k] as Pt; }), 0, z);
  for (const [z, t] of [[40, 0.6], [-28, 3.7]]) { const P = oval(z, t); floors(B, { plan: () => P, y0: POD + 0.4, y1: TOP, F, lite, back: 2.7, prof, tileW: 8 }); if (!lite) posts(B.bronze, grow(P, -2.6), POD, TOP, 3.4, 0.16, 0.2); sweep(B.edge, P, TOP - 0.35, prof); lid(B.deck, P, TOP + 0.5); const K = at(round(6, 9.6, 2.4, lite ? 14 : 30), 0, z); wall(B.taupe, K, TOP, H); sweep(B.edge, K, H - 0.4, flatEdge(0.6)); lid(B.roof, K, H); wall(B.rail, grow(P, -0.5), TOP + 0.8, TOP + 1.9); bushes(B, 5, (i) => [i % 2 ? 7.6 : -7.6, z - 9 + i * 4.4], TOP + 0.5, 1); }
  // shared base with rounded ends, garden and pools between the towers
  const D = corners(-13.6, 13.6, -72, 62, [9, 9, 4, 4], lite ? 4 : 9); wall(B.taupe, D, 4.8, POD); wall(B.glow, grow(D, -2), 0, 4.8); lid(B.under, D, 4.8, false); posts(B.edge, grow(D, -0.8), 0, 4.8, 8, 0.9, 0.9); for (const y of [4.6, 8.4, POD - 0.7]) sweep(B.edge, grow(D, 0.2), y, flatEdge(1.1)); lid(B.deck, D, POD + 0.3); wall(B.rail, grow(D, -0.4), POD + 0.4, POD + 1.6); if (!lite) posts(B.bronze, grow(D, 0.06), 5.8, 8.3, 1.3, 0.35, 0.15);
  box(B.pool, 0, POD + 0.3, 6, 9, 0.4, 22); box(B.pool, 0, 0.1, 72, 17, 0.4, 4); palms(B, lite ? 6 : 14, (i) => [i % 2 ? 10.6 : -10.6, -6 + i * (lite ? 4.6 : 2)], POD + 0.3, 5.4); bushes(B, lite ? 6 : 16, (i) => [i % 2 ? 11 : -11, -68 + i * (lite ? 4 : 1.5)], POD + 0.3, 1.2);
  pave(B, -15, 15, -86, 80); palms(B, lite ? 5 : 12, (i) => [i % 2 ? 13 : -13, 66 + (i % 5) * 3], 0, 8.4); palms(B, 4, (i) => [-12 + i * 8, -81], 0, 8); return assemble(B, M, skyward(H));
}

/* 72 Carlyle, Miami Beach (interiors by Piero Lissoni). A long tower with fully rounded ends, wrapped in deep pale balconies with smooth curved undersides and clear
 * glass rails, standing on round columns above a white garage block whose roof holds the pool. The published views are close ones, so its length and height are
 * our reading. Front (+z) is 72nd Street, to the north; the ocean is at -x. */
export function create72Carlyle({ night = false, lite = false } = {}) {
  const H = 64, POD = 13.2, OPEN = 4.6, y0 = POD + OPEN, TOP = H - 4, N = 13, F = (TOP - y0) / N, M = {
    ...common(night), glass: glazing(night, { top: '#66777d', bottom: '#b9beb9', mullion: '#cfc8bc', seed: 2441 }), edge: std({ color: 0xf0ebe1, roughness: 0.5 }), under: std({ color: 0xdccfba, roughness: 0.75 }), white: std({ color: 0xefeae1, roughness: 0.65 }), sand: std({ color: 0xc9b592, roughness: 0.75 }), wood: std({ color: 0xa87c4f, roughness: 0.7 }), pave: PAVE(),
  };
  const B = buffers('white', 'sand', 'wood', 'pave'), prof: Pt[] = [[-1.5, 0], [-0.55, 0.12], [-0.08, 0.42], [0, 0.72], [-0.08, 0.92], [-0.4, 0.98]], P = at(round(25.5, 13.4, 3, lite ? 22 : 64), 10.5, 0);
  floors(B, { plan: () => P, y0, y1: TOP, F, lite, back: 2.9, prof, tileW: 8 }); if (!lite) for (const x of [-4, 3, 17, 24]) for (const s of [1, -1]) box(B.sand, x, y0, s * 10.6, 2.4, TOP - y0, 0.7);
  sweep(B.edge, P, TOP - 0.35, prof); lid(B.deck, P, TOP + 0.3); wall(B.rail, grow(P, -0.5), TOP + 0.6, TOP + 1.8); const K = at(round(14, 7.4, 3.4, lite ? 14 : 36), 11, 0); wall(B.white, K, TOP, H); sweep(B.edge, K, H - 0.5, flatEdge(0.7)); lid(B.roof, K, H); bushes(B, 6, (i) => [-8 + i * 7.4, i % 2 ? 9.6 : -9.6], TOP + 0.3, 1);
  // open garden level, then the garage: an L with the pool on its long southern leg
  lid(B.under, P, y0 - 0.3, false); wall(B.glass, grow(P, -4.4), POD, y0 - 0.3, { tileW: 9, tileH: 24, v0: POD }); for (const x of [-9, 1, 11, 21, 30]) for (const s of [1, -1]) { const c = at(round(0.7, 0.7, 2, 10), x, s * 8.6); wall(B.white, c, POD, y0); }
  const D = ccw([[-38, 16], [38, 16], [38, -13], [0, -13], [0, -28], [-38, -28]] as Pt[]); wall(B.white, D, 5, POD); wall(B.glow, grow(D, -1.6), 0, 5); lid(B.under, D, 5, false); posts(B.sand, grow(D, -0.7), 0, 5, 7.6, 0.9, 0.9); sweep(B.edge, D, POD - 0.7, flatEdge(1.7)); lid(B.deck, D, POD + 0.2); sweep(B.edge, D, 4.7, flatEdge(0.8)); if (!lite) posts(B.sand, grow(D, 0.05), 6, POD - 1.2, 1.5, 0.45, 0.3);
  box(B.pool, -25, POD + 0.2, -9, 9, 0.4, 30); for (let i = 0; i < (lite ? 3 : 6); i++) { box(B.wood, -34.4, POD + 0.2, -24 + i * (lite ? 14 : 6), 4, 2.8, 3.6); box(B.edge, -34.4, POD + 3, -24 + i * (lite ? 14 : 6), 4.6, 0.25, 4.2); } palms(B, lite ? 8 : 22, (i) => [i % 2 ? -18 : -31.6, -26 + i * (lite ? 5 : 1.8)], POD + 0.2, 6); bushes(B, lite ? 6 : 24, (i) => [-37 + i * (lite ? 12 : 3.1), 14.8], POD + 0.2, 1.2);
  pave(B, -43, 43, -32, 23); palms(B, lite ? 5 : 11, (i) => [-38 + i * (lite ? 19 : 7.6), 20], 0, 8.4); return assemble(B, M, skyward(H));
}
