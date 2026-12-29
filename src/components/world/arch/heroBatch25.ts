// @ts-nocheck
// Twenty-fifth batch of hand-built towers: Arte in Surfside, Villa Valencia, The Standard Residences Midtown, NoMad Wynwood and Onda. All five are finished.
// Worked out from published views of each building and an aerial photo of its lot. Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { grow, wall, lid, sweep, box, beam, tri, quad, palm, shrub, assemble, ccw, type Pt } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { flatEdge, floors, round } from './heroBatch3';
import { buffers } from './heroBatch5';
import { rect, corners, posts, tree, pave, dense, PAVE } from './heroBatch21';

const at = (P: Pt[], x: number, z: number): Pt[] => P.map(([a, b]) => [a + x, b + z] as Pt);
const palms = (B, n: number, f: (i: number) => [number, number], y: number, h: number) => { for (let i = 0; i < n; i++) { const [x, z] = f(i); palm(B.leaf, B.trunk, x, y, z, h + (i % 3) * 0.6, i); } };
const bushes = (B, n: number, f: (i: number) => [number, number], y: number, h: number) => { for (let i = 0; i < n; i++) { const [x, z] = f(i); shrub(B.leaf, x, y, z, h, i); } };
/** One upright face of a building: `u` runs to the viewer's right along it, `d` out of it. */
const side = (x: number, z: number, deg: number) => {
  const a = (deg * Math.PI) / 180, U = [Math.cos(a), -Math.sin(a)], N = [Math.sin(a), Math.cos(a)], p = (u: number, y: number, d: number) => [x + U[0] * u + N[0] * d, y, z + U[1] * u + N[1] * d] as any;
  return { p, n: [N[0], 0, N[1]] as any, bx: (b, u: number, y0: number, d: number, w: number, h: number, t: number) => beam(b, p(u, y0, d), p(u, y0 + h, d), w, t, [U[0], 0, U[1]]) };
};
/** Fills the two upper corners of an opening so that they read as round. */
const rounds = (S, b, u0: number, u1: number, y: number, r: number, d: number, n: number) => { for (const s of [1, -1]) { const c = s > 0 ? u1 : u0, q = (k: number) => { const a = (k / n) * Math.PI / 2; return [c - s * r + s * r * Math.sin(a), y - r + r * Math.cos(a)]; }; for (let k = 0; k < n; k++) { const [a, e] = q(k), [f, g] = q(k + 1); tri(b, [S.p(c, y, d), S.p(a, e, d), S.p(f, g, d)], [S.n, S.n, S.n]); } } };
/** A four-sided tiled roof with a flat top and a timber underside. */
const hip = (B, x: number, z: number, w: number, d: number, y: number, h: number, run: number) => {
  const a = [x - w / 2, x + w / 2, z - d / 2, z + d / 2], c = [a[0] + run, a[1] - run, a[2] + run, a[3] - run], l = Math.hypot(run, h), o = h / l, up = run / l;
  const f = (p, q, r, s, n) => quad(B.tile, p, q, r, s, n, n, n, n); f([a[0], y, a[3]], [a[1], y, a[3]], [c[1], y + h, c[3]], [c[0], y + h, c[3]], [0, up, o]); f([a[1], y, a[2]], [a[0], y, a[2]], [c[0], y + h, c[2]], [c[1], y + h, c[2]], [0, up, -o]); f([a[1], y, a[3]], [a[1], y, a[2]], [c[1], y + h, c[2]], [c[1], y + h, c[3]], [o, up, 0]); f([a[0], y, a[2]], [a[0], y, a[3]], [c[0], y + h, c[3]], [c[0], y + h, c[2]], [-o, up, 0]);
  lid(B.tile, rect(c[0], c[1], c[2], c[3]), y + h); sweep(B.wood, rect(a[0], a[1], a[2], a[3]), y - 0.3, flatEdge(0.32)); lid(B.wood, rect(a[0], a[1], a[2], a[3]), y - 0.3, false);
};

/* Arte, Surfside (Antonio Citterio Patricia Viel with Kobi Karp). A stepped pyramid seen from the ocean: thin travertine floors reach far past dark bronze-framed glass, and
 * from the middle up every floor or two is shorter on all sides, down to a small cap under one wide slab. Pool, lawn and timber deck lie toward the sand.
 * Front (+z) is the ocean, to the east; north is at +x. */
export function createArte({ night = false, lite = false } = {}) {
  const H = 38.4, G0 = 5, N = 11, F = (H - 0.6 - G0) / N, M = {
    ...common(night), glass: glazing(night, { top: '#2f3b42', bottom: '#77868a', mullion: '#3b2c20', seed: 2501 }), edge: std({ color: 0xe9dfcc, roughness: 0.6 }), under: std({ color: 0xa67a50, roughness: 0.75, emissive: 0x9a5c22, emissiveIntensity: night ? 0.45 : 0.1 }), stone: std({ color: 0xded2bc, roughness: 0.75 }), bronze: std({ color: 0x4a382a, roughness: 0.45, metalness: 0.45 }), wood: std({ color: 0xa06a3c, roughness: 0.8 }), cloth: std({ color: 0xf2efe8, roughness: 0.9 }), lawn: std({ color: 0x6f9450, roughness: 0.95 }), pave: PAVE(),
  };
  // half width, front and back edge of each slab, floor by floor
  const B = buffers('stone', 'bronze', 'wood', 'cloth', 'lawn', 'pave'), S = [[13.6, 27], [13.6, 27], [13.6, 27], [13.6, 26.4], [13.6, 26.4], [12.7, 24.6], [12.7, 24.6], [10.8, 22.4], [10.4, 22], [8.6, 19.6], [6.9, 17.4], [6.2, 16.6]];
  const P = (i: number, k = 0) => rect(-S[i][0] + k, S[i][0] - k, -S[i][1] + k, S[i][1] - k), pr = [[-0.6, 0], [0, 0.2], [0, 0.46], [-0.1, 0.5]] as Pt[];
  for (let i = 0; i < N; i++) {
    const y = G0 + i * F, Q = P(i), T = i === N - 1 ? S[N] : S[i + 1], g = rect(-Math.min(S[i][0], T[0] + 1) + 2.6, Math.min(S[i][0], T[0] + 1) - 2.6, -Math.min(S[i][1], T[1] + 1) + 2.8, Math.min(S[i][1], T[1] + 1) - 2.8);
    wall(B.glass, g, y + 0.1, y + F, { tileW: 8, tileH: F * 8, v0: G0 }); sweep(B.edge, Q, y - 0.3, pr); lid(B.edge, Q, y + 0.2); lid(B.under, grow(Q, -0.4), y - 0.27, false);
    if (!lite) { posts(B.bronze, grow(g, 0.05), y + 0.2, y + F - 0.3, 2.1, 0.14, 0.22); sweep(B.bronze, grow(g, 0.08), y + F - 1, flatEdge(0.16)); } wall(B.rail, grow(Q, -0.25), y + 0.2, y + 1.3);
    // solid travertine fins that part the terraces on the long sides
    if (!lite) for (const s of [1, -1]) for (const z of [-9, 8]) box(B.stone, s * (S[i][0] - 1.6), y + 0.2, z, 2, F - 0.5, 0.35);
  }
  const C = rect(-7, 7, -17.4, 17.4); sweep(B.edge, C, H - 0.7, pr); lid(B.edge, C, H - 0.2); lid(B.under, grow(C, -0.4), H - 0.67, false); box(B.bronze, 0, H - 0.2, -4, 5, 0.9, 14); bushes(B, lite ? 4 : 10, (i) => [i % 2 ? 9.3 : -9.3, -15 + i * (lite ? 9 : 3.2)], G0 + 7 * F + 0.2, 1);
  // open ground floor on pale columns
  wall(B.glow, rect(-9.6, 9.6, -23, 21), 0.4, G0 - 0.3); posts(B.stone, rect(-12, 12, -25.4, 25.4), 0, G0 - 0.2, 6.2, 0.9, 0.9);
  // toward the sand: terrace, pool, lawn and a deck with canopied day beds
  box(B.stone, 0, 0, 34, 30, 0.7, 15); box(B.pool, 0, 0.7, 34, 19, 0.12, 6.5); if (!lite) for (let i = 0; i < 7; i++) box(B.stone, 0, 0.1, 42 + i * 0.7, 4, 0.6 - i * 0.07, 0.7); for (const s of [1, -1]) box(B.lawn, s * 8.6, 0, 45, 12, 0.5, 7); box(B.wood, 0, 0, 57, 30, 0.4, 16);
  for (let i = 0; i < 6; i++) { const x = (i < 3 ? -13 : 5) + (i % 3) * 4, z = 53; box(B.cloth, x, 0.4, z, 2.6, 0.7, 2.4); box(B.cloth, x, 2.9, z, 3, 0.18, 2.8); if (!lite) for (const a of [-1.4, 1.4]) for (const c of [-1.3, 1.3]) box(B.wood, x + a, 0.4, z + c, 0.16, 2.6, 0.16); }
  for (const s of [1, -1]) box(B.stone, s * 15, 0, 34, 0.4, 2.2, 60); pave(B, -16, 16, -34, 66); bushes(B, lite ? 8 : 24, (i) => [i % 2 ? 13.4 : -13.4, -24 + i * (lite ? 11 : 3.6)], 0, 1); palms(B, lite ? 6 : 14, (i) => [i % 2 ? 14 : -14, 30 + i * (lite ? 6 : 2.5)], 0, 7); palms(B, 4, (i) => [-12 + i * 8, -31], 0, 8); return assemble(B, M, skyward(H));
}

/* Villa Valencia, Coral Gables. A cream block of pale upright piers with dark windows and stacks of iron-railed balconies. The two top floors stand back behind planted
 * terraces under wide tiled roofs with timber undersides. A lower garage to the west carries a long pool between rows of palms.
 * Front (+z) is Valencia Avenue, to the south; the small park is at +x, the garage at -x. */
export function createVillaValencia({ night = false, lite = false } = {}) {
  const G0 = 4.4, F = 2.92, N = 10, T1 = G0 + N * F, T2 = T1 + 2 * F, X = 22.6, Z = 13.4, M = {
    ...common(night), glass: glazing(night, { top: '#3a464c', bottom: '#8d9896', mullion: '#2f3335', seed: 2511 }), edge: std({ color: 0xf4efe4, roughness: 0.65 }), under: std({ color: 0xd9d1c2, roughness: 0.8 }), white: std({ color: 0xf2ece0, roughness: 0.75 }), iron: std({ color: 0x4c4540, roughness: 0.55, metalness: 0.3 }), tile: std({ color: 0x8b8073, roughness: 0.85 }), wood: std({ color: 0x77583f, roughness: 0.8 }), lawn: std({ color: 0x6f9450, roughness: 0.95 }), pave: PAVE(),
  };
  const B = buffers('white', 'iron', 'tile', 'wood', 'lawn', 'pave'), st = lite ? 2 : 1; wall(B.glass, rect(-X + 1.2, X - 1.2, -Z + 1.2, Z - 1.2), 0.4, T1, { tileW: 9, tileH: F * 8, v0: G0 }); wall(B.glass, rect(-X + 3.6, X - 3.6, -Z + 3.2, Z - 3.2), T1, T2, { tileW: 9, tileH: F * 8, v0: G0 });
  // each face, left to right: p = pier, w = windows, b = balconies set into the wall
  const face = (S, list: [string, number][]) => {
    const all = list.reduce((s, [, w]) => s + w, 0); let u = -all / 2;
    for (const [k, w] of list) { const c = u + w / 2; u += w; if (k === 'p') { S.bx(B.white, c, 0, -0.35, w, T1 + 0.4, 1.7); continue; }
      const out = k === 'b'; if (k === 'w') for (const s of [1, -1]) S.bx(B.white, c + s * (w / 2 - 0.22), 0, -0.6, 0.44, T1, 1.2);
      for (let f = 0; f <= N; f += st) { const y = G0 + f * F; if (out) { S.bx(B.edge, c, y - 0.2, 0.05, w, 0.42, 2.7); S.bx(B.iron, c, y + 1.1, 1.3, w, 0.1, 0.1); if (lite) { S.bx(B.iron, c, y + 0.5, 1.3, w, 0.12, 0.05); continue; } for (let i = 0, n = Math.round(w / 0.42); i <= n; i++) S.bx(B.iron, c - w / 2 + (i * w) / n, y + 0.2, 1.3, 0.06, 0.95, 0.06); }
        else { S.bx(B.white, c, y - 0.45, -0.75, w, lite ? 1.4 : 0.95, 0.9); if (!lite) S.bx(B.iron, c, y + 1.15, -0.45, w - 0.9, 0.08, 0.08); } } }
  };
  const long: [string, number][] = [['p', 1.6], ['w', 3.1], ['p', 0.8], ['w', 3.1], ['p', 1.4], ['b', 5], ['p', 1.4], ['w', 2.6], ['p', 0.8], ['w', 5.6], ['p', 0.8], ['w', 2.6], ['p', 1.4], ['b', 5], ['p', 1.4], ['w', 3.1], ['p', 0.8], ['w', 3.1], ['p', 1.6]], short: [string, number][] = [['p', 1.6], ['b', 4.4], ['p', 1], ['w', 2.4], ['p', 1.1], ['b', 5.8], ['p', 1.1], ['w', 2.4], ['p', 1], ['b', 4.4], ['p', 1.6]];
  face(side(0, Z, 0), long); face(side(0, -Z, 180), long); face(side(X, 0, 90), short); face(side(-X, 0, -90), short);
  const R = rect(-X - 0.6, X + 0.6, -Z - 0.6, Z + 0.6); for (const y of [G0 + F * 1.02, T1 - 0.3]) sweep(B.edge, y > 20 ? R : grow(R, -0.1), y, flatEdge(y > 20 ? 1 : 0.55)); lid(B.deck, R, T1 + 0.4); wall(B.rail, grow(R, -0.4), T1 + 0.7, T1 + 1.7);
  // two floors set back, terraces and roofs
  const Q = rect(-X + 3, X - 3, -Z + 2.6, Z - 2.6); posts(B.white, Q, T1, T2, 3.9, 1.3, 0.8); for (const y of [T1 + F - 0.4, T2 - 0.8]) sweep(B.edge, grow(Q, 0.3), y, flatEdge(0.8)); lid(B.white, grow(Q, 0.4), T2); bushes(B, lite ? 10 : 34, (i) => { const u = (i / (lite ? 10 : 34)) * 4, k = Math.floor(u), t = (u - k) * 2 - 1; return k % 2 ? [(k > 1 ? 1 : -1) * (X - 1), t * (Z - 1)] : [t * (X - 1), (k > 1 ? 1 : -1) * (Z - 1)]; }, T1 + 0.4, 0.9);
  for (const s of [1, -1]) { hip(B, s * 15.4, 0, 15, 21, T2 + 0.5, 1.9, 4.6); hip(B, 0, s * 9, 13, 12.5, T2 + 0.9, 2.1, 4); for (const t of [1, -1]) { hip(B, s * 18.6, t * 8.4, 10.6, 12, T2 + 0.7, 2, 4.2); if (!lite) for (const k of [-1, 0, 1]) box(B.wood, s * 18.6 + k * 4, T2 - 0.4, t * 13, 0.35, 0.9, 1.8); } } box(B.white, 0, T2, 0, 21, 2.2, 8); box(B.roof, -4, T2 + 2.2, 0.5, 5, 1.2, 4); box(B.white, 5, T2 + 2.2, -1, 6, 1.8, 4);
  // garage: white walls with pierced screens, the long pool on top
  const D = rect(-66, -30, -12.4, 12.4), DT = 14.6; wall(B.white, D, 0, DT); lid(B.deck, D, DT - 0.7); sweep(B.edge, D, DT - 0.4, flatEdge(0.6)); for (const [S, n, w] of [[side(-48, 12.4, 0), 6, 36], [side(-48, -12.4, 180), 6, 36], [side(-66, 0, -90), 4, 24.8]] as any) for (let i = 0; i < n; i++) { const u = -w / 2 + ((i + 0.5) * w) / n; for (const y of [3.6, 6.8, 10]) { S.bx(B.under, u, y, 0.05, w / n - 1.8, 2, 0.12); if (!lite) for (let k = 0; k < 7; k++) S.bx(B.white, u - (w / n - 1.8) / 2 + ((k + 0.5) * (w / n - 1.8)) / 7, y, 0.12, 0.26, 2, 0.1); } S.bx(B.white, u - w / n / 2, 0, 0.15, 0.7, DT, 0.4); }
  box(B.pool, -49, DT - 0.7, 0, 23, 0.25, 6); bushes(B, lite ? 8 : 22, (i) => [-64.6 + i * (lite ? 4.6 : 1.55), 11], DT - 0.6, 1.2); palms(B, lite ? 6 : 12, (i) => [-62 + (i >> 1) * (lite ? 12 : 5.4), i % 2 ? 6 : -5], DT - 0.7, 5.2); box(B.white, -63.6, DT - 0.7, -8, 4, 3, 6);
  box(B.white, -27, 0, -3, 7, DT - 4, 14);
  // street palms, park and pergola
  pave(B, -70, 48, -18, 24); box(B.lawn, 36, 0, 0, 20, 0.2, 32); if (!lite) { for (let i = 0; i < 6; i++) for (const s of [1, -1]) box(B.white, 31 + i * 2.6, 0, 10 + s * 1.6, 0.6, 2.8, 0.6); } box(B.wood, 37.5, 2.8, 10, 16, 0.3, 4.4); palms(B, lite ? 8 : 20, (i) => [-62 + i * (lite ? 14 : 5.2), 18.5 + (i % 2) * 1.6], 0, 8.6); for (let i = 0; i < 4; i++) tree(B, 31 + (i % 2) * 10, -9 + (i >> 1) * 9, 6.5, i); return assemble(B, M, skyward(T2 + 3));
}

/* The Standard Residences, Midtown Miami (Arquitectonica). A long slab on NE 1st Avenue: four floors in a brick-red ribbed frame, parted by two dark grey portals, and above
 * them eight floors of white balcony bands beside a gridded glass corner. The back has red fins between white floors. Palms and a yellow-striped block on the roof.
 * Front (+z) is the avenue, to the east; north is at +x. */
export function createStandardMidtown({ night = false, lite = false } = {}) {
  const H = 46.2, G0 = 5.6, FB = 3.7, BT = G0 + 3 * FB, N = 8, TOP = H - 3.4, F = (TOP - BT) / N, X = 42.5, Z = 11.4, C = -32, M = {
    ...common(night), glass: glazing(night, { top: '#4f6577', bottom: '#a4b4bd', mullion: '#33383d', seed: 2521 }), edge: std({ color: 0xf5f4f1, roughness: 0.55 }), under: std({ color: 0xd8d6d1, roughness: 0.8 }), white: std({ color: 0xeceae6, roughness: 0.75 }), red: std({ color: 0xa9462c, roughness: 0.75 }), brick: std({ color: 0x8f3a25, roughness: 0.8 }), dark: std({ color: 0x4b4e53, roughness: 0.6 }), yellow: std({ color: 0xe2b93a, roughness: 0.7 }), pave: PAVE(),
  };
  const B = buffers('white', 'red', 'brick', 'dark', 'yellow', 'pave'), st = lite ? 2 : 1, A = side(0, Z, 0), K = side(0, -Z, 180), E = side(-X, 0, -90);
  wall(B.glass, rect(-X + 0.3, X - 0.3, -Z + 0.6, Z - 1.6), G0, TOP, { tileW: 12, tileH: F * 8, v0: BT }); wall(B.glow, rect(-X + 1, X - 1, -Z + 1, Z - 1.4), 0.4, G0 - 0.4); lid(B.roof, rect(-X, X, -Z, Z), TOP + 0.2);
  // white floors with balconies, side walls between homes
  const w = X - C, c = (X + C) / 2, step = w / 15; for (let f = 0; f <= N; f += st) { const y = BT + f * F; A.bx(B.edge, c, y - 0.2, -0.5, w, 0.45, 2.6); if (f === N) continue; A.bx(B.rail, c, y + 0.25, 0.72, w, lite ? 1.4 : 1.05, 0.06); if (!lite) { A.bx(B.edge, c, y + 0.2, 0.78, w, 0.32, 0.1); for (let i = 0; i < 15; i++) { A.bx(B.white, C + (i + 0.5) * step + 1.7, y + 0.2, -1.45, 1.1, F - 0.4, 0.3); if (i % 2) A.bx(B.white, C + i * step, y + 0.2, -0.6, 0.22, F - 0.4, 2); } } }
  A.bx(B.white, X - 0.4, BT, -0.6, 0.8, TOP - BT, 2.8); A.bx(B.white, C, BT, -0.6, 0.7, TOP - BT + 2, 2.8); A.bx(B.white, c, TOP - 0.2, 0.1, w, 2.4, 1.6); A.bx(B.rail, c, TOP + 2.2, 0.3, w, 1.2, 0.06);
  // the glass corner: fine dark grid on two sides
  const cw = C + X; A.bx(B.glass, (C - X) / 2, BT, -0.5, cw, TOP - BT + 1, 2); for (let i = 0; i <= (lite ? 4 : 8); i++) A.bx(B.dark, -X + (i * cw) / (lite ? 4 : 8), BT, 0.52, 0.2, TOP - BT + 1.2, 0.2); for (let f = 0; f <= N * 2; f += lite ? 4 : 1) A.bx(B.dark, (C - X) / 2, BT + (f * F) / 2, 0.52, cw, 0.14, 0.16);
  for (let f = 0; f <= N; f += st) { const y = BT + f * F; E.bx(B.edge, -3, y - 0.2, 0.7, 14, 0.42, 1.6); if (f < N) { E.bx(B.rail, -3, y + 0.2, 1.45, 14, 1.1, 0.06); if (!lite) E.bx(B.dark, 7.6, y, 0.1, 6.4, 0.16, 0.3); } } E.bx(B.white, -10.4, 0, 0, 2, TOP + 1.6, 1); if (!lite) for (let i = 0; i < 5; i++) E.bx(B.dark, 4.6 + i * 1.55, BT, 0.1, 0.16, TOP - BT, 0.3);
  wall(B.white, rect(X - 0.6, X, -Z, Z), G0, TOP + 1.6); for (let i = 0; i < 2; i++) box(B.glass, X + 0.02, BT, -3 + i * 7, 0.1, TOP - BT, 1.6);
  // brick-red frame: ribbed uprights and beams, balconies inside
  const bay = 6.1, base = (S, L: number, skip) => { const n = Math.round(L / bay), g = L / n; for (let i = 0; i <= n; i++) { const u = -L / 2 + i * g; if (skip(u)) continue; S.bx(B.red, u, 0, 1, 1, BT + 0.7, 1.1); if (!lite) for (const k of [-0.3, 0, 0.3]) S.bx(B.brick, u + k, 0, 1.58, 0.1, BT, 0.08); } for (let f = 0; f <= 3; f++) { const y = G0 + f * FB; for (let i = 0; i < n; i++) { const u = -L / 2 + (i + 0.5) * g; if (skip(u)) continue; S.bx(B.red, u, y - 0.75, 1, g, f === 3 ? 1.5 : 0.95, 1); if (!lite) { S.bx(B.brick, u, y - 0.45, 1.53, g, 0.1, 0.08); if (f < 3) { S.bx(B.dark, u, y + 1.1, 1.2, g - 1, 0.07, 0.07); for (let j = 0; j < 14; j++) S.bx(B.dark, u - g / 2 + 0.6 + j * 0.37, y + 0.2, 1.2, 0.05, 0.9, 0.05); S.bx(B.dark, u, y + 0.2, -1.3, 0.2, FB - 1, 0.3); } } } } };
  const gate = (u: number) => u > 11 && u < 19.6; base(A, 2 * X, (u) => gate(u)); base(E, 2 * Z, () => false); lid(B.deck, rect(-X, X, Z - 1.6, Z + 1.4), BT + 0.7);
  A.bx(B.dark, 15.2, BT - 0.8, 1.2, 7.2, 1.7, 1.8); for (const u of [12.1, 18.3]) A.bx(B.dark, u, 0, 1.2, 1, BT, 1.8); for (let f = 1; f < 4; f++) A.bx(B.dark, 15.2, G0 + (f - 1) * FB - 0.3, 0.2, 6, 0.5, 0.6); if (!lite) for (const u of [14.1, 16.3]) A.bx(B.dark, u, 0, 0.4, 0.25, BT, 0.3);
  A.bx(B.dark, -12, 5.6, 2.8, 25, 1.3, 5); for (const u of [-24, 0]) A.bx(B.dark, u, 0, 2.8, 1.2, 5.8, 5); if (!lite) for (let i = 0; i < 5; i++) A.bx(B.dark, -20 + i * 4, 0, 1.9, 0.25, 5.6, 0.3);
  // back: white end walls, white floors with red fins from the ground up
  const bw = 61; K.bx(B.white, -(X + bw / 2) / 2 - 2, 0, -0.6, X - bw / 2 - 4 + 3.4, TOP + 1.6, 1.4); K.bx(B.white, (X + bw / 2) / 2 + 1, 0, -0.6, X - bw / 2 - 2, TOP + 1.6, 1.4); K.bx(B.white, -1, TOP - 0.6, -0.5, bw + 3, 1.8, 1.8); K.bx(B.white, -1, 0, -0.6, bw + 3, G0 + FB, 1);
  for (let i = 0; i <= 16; i++) K.bx(B.red, -1 - bw / 2 + (i * bw) / 16, G0 + FB - 2.6, 0.7, 0.35, TOP - G0 - FB + 1.4, 1.5); for (let f = 0; f < N + 1; f += st) { const y = G0 + FB + f * ((TOP - G0 - FB) / (N + 1)); K.bx(B.edge, -1, y - 0.2, 0.6, bw + 2, 0.42, 2); K.bx(B.rail, -1, y + 0.2, 1.5, bw + 2, 1.05, 0.06); }
  // roof: striped block, pool deck, palms
  box(B.yellow, 11, TOP + 0.2, -5, 14, 4.4, 9); if (!lite) for (let i = 0; i < 9; i++) for (const s of [1, -1]) box(B.edge, 4.8 + i * 1.55, TOP + 0.2, -5 + s * 4.55, 0.75, 4.4, 0.1); box(B.white, 27, TOP + 0.2, -3, 16, 3.6, 13); box(B.dark, 34, TOP + 3.8, -3, 5, 1.2, 6); lid(B.deck, rect(C, 2, -Z + 1.6, Z - 1), TOP + 0.5); box(B.pool, -14, TOP + 0.5, 0, 19, 0.3, 5); palms(B, lite ? 5 : 12, (i) => [C + 2 + i * (lite ? 6.4 : 2.8), i % 2 ? 8.4 : -7.6], TOP + 0.5, 4.4); palms(B, 4, (i) => [22 + i * 5.4, 7.6], TOP + 0.3, 3.8);
  pave(B, -X - 5, X + 5, -Z - 5, Z + 11); palms(B, lite ? 6 : 14, (i) => [-X + 2 + i * (lite ? 16 : 6.3), Z + 8.4], 0, 9); return assemble(B, M, skyward(H));
}

/* NoMad Residences Wynwood (Arquitectonica). A bar as long as its block: tall white frames with round upper corners over a charcoal row of the same frames, balconies with blue
 * glass inside them, shops with rust-red canopies below, and an orange-lined open tower in the middle. The back steps in and out in white and charcoal blocks.
 * Front (+z) is NW 27th Street, to the south; NW 2nd Avenue is at +x. */
export function createNomadWynwood({ night = false, lite = false } = {}) {
  const H = 37.8, G0 = 5.4, F = 3.3, MID = G0 + 3 * F, TOP = MID + 4 * F + 1.6, X = 71, Z = 13.6, M = {
    ...common(night), glass: glazing(night, { top: '#46596a', bottom: '#93a3ad', mullion: '#2b2f34', seed: 2531 }), edge: std({ color: 0xf4f3f0, roughness: 0.55 }), under: std({ color: 0xc9c7c2, roughness: 0.8 }), white: std({ color: 0xf1f0ec, roughness: 0.7 }), dark: std({ color: 0x3f4146, roughness: 0.65 }), grey: std({ color: 0x8d9094, roughness: 0.75 }), rust: std({ color: 0xb8622c, roughness: 0.6, emissive: 0xb0561c, emissiveIntensity: night ? 0.6 : 0.08 }), rail: std({ color: 0x2f7fb8, roughness: 0.1, metalness: 0.15, transparent: true, opacity: 0.6 }), pave: PAVE(),
  };
  const B = buffers('white', 'dark', 'grey', 'rust', 'pave'), n = lite ? 3 : 7, st = 1, core = corners(-X, X - 1.4, -Z + 3, Z - 1.4, [2, 1, 1, 1], 3); wall(B.glass, core, G0, TOP - 0.6, { tileW: 11, tileH: F * 8, v0: G0 }); lid(B.roof, rect(-X + 0.4, X - 0.6, -Z + 0.4, Z - 0.4), TOP); wall(B.glow, grow(core, -1), 0.3, G0 - 0.6);
  // one frame: two posts, a beam and rounded corners; balconies inside
  const frame = (S, u0: number, u1: number, d: number, y0: number, y1: number, m: string, o: { post?: number; beam?: number; r?: number; open?: boolean } = {}) => {
    const { post = 1, beam: bm = 1.5, r = 2, open = true } = o, w = u1 - u0, c = (u0 + u1) / 2, b = B[m]; for (const u of [u0 + post / 2, u1 - post / 2]) S.bx(b, u, y0, d - 0.7, post, y1 - y0, 1.4); S.bx(b, c, y1 - bm, d - 0.7, w, bm, 1.4); rounds(S, b, u0 + post, u1 - post, y1 - bm, r, d - 0.01, n);
    const k = Math.round((y1 - bm - y0) / F); for (let f = 0; f < k; f += st) { const y = y0 + f * F; if (open) { S.bx(m === 'dark' ? B.grey : B.edge, c, y - 0.2, d - 0.95, w - post * 2, 0.4, 1.3); S.bx(B.rail, c, y + 0.2, d - 0.5, w - post * 2, 1.05, 0.08); if (!lite) S.bx(B.dark, c, y + 0.2, d - 1.3, 0.3, F - 0.4, 0.3); } else { S.bx(B.grey, c, y - 0.25, d - 0.9, w - post * 2, 0.5, 0.5); if (!lite) S.bx(B.grey, c, y, d - 0.9, 0.5, F, 0.5); } }
  };
  const A = side(0, Z, 0), K = side(0, -Z, 180), E = side(X, 0, 90), W = side(-X, 0, -90), tw = [-4.6, 4.6];
  // street front: eight frames each side of the open tower
  for (const s of [1, -1]) { const a = s > 0 ? tw[1] : -X, g = (X - tw[1]) / 8; for (let i = 0; i < 8; i++) { frame(A, a + i * g, a + (i + 1) * g, 0.4, MID, TOP, 'white', { r: 1.9 }); frame(A, a + i * g, a + (i + 1) * g, 0.1, G0 + 0.6, MID, 'dark', { post: 0.8, beam: 0.9, r: 1.4 }); } A.bx(B.dark, (a + a + 8 * g) / 2, G0 - 0.8, 0.2, 8 * g, 1.5, 1.4); if (!lite) for (let i = 0; i < 16; i++) { const u = a + (i + 0.5) * (g / 2); A.bx(B.rust, u, G0 - 1.8, 1, g / 2 - 0.5, 0.18, 2); A.bx(B.rust, u - g / 4, 0, 0.1, 0.3, G0 - 0.8, 0.4); } }
  // the ends
  for (const [S, two] of [[E, 2], [W, 2]] as any) { const g = (2 * Z) / 3; for (let i = 0; i < 3; i++) { frame(S, -Z + i * g, -Z + (i + 1) * g, 0.4, MID, TOP, 'white', { r: 1.9 }); frame(S, -Z + i * g, -Z + (i + 1) * g, 0.1, G0 + 0.6, MID, 'dark', { post: 0.8, beam: 0.9, r: 1.4 }); } S.bx(B.white, 0, G0 - 0.8, 0.2, 2 * Z, 1.5, 1.2); if (!lite) for (let i = 0; i < 6; i++) S.bx(B.dark, -Z + (i + 0.5) * (g / 2), 0, 0.1, 0.4, G0 - 0.8, 0.4); }
  // open tower, lined in orange, with its own round-topped frame above the roof
  for (const u of tw) { A.bx(B.dark, u, 0, 0.2, 1, H - 2, 3); A.bx(B.rust, u - Math.sign(u) * 0.55, 0.4, 0, 0.12, H - 4, 2.6); } A.bx(B.dark, 0, H - 2.2, -3.4, 10.2, 2.2, 10); rounds(A, B.dark, tw[0] + 0.5, tw[1] - 0.5, H - 2.2, 2.6, 1.6, n); lid(B.rust, rect(tw[0] + 0.5, tw[1] - 0.5, Z - 9, Z + 1.4), H - 2.24, false); A.bx(B.rust, 0, G0, -4.4, 8.6, H - G0 - 2.4, 0.3); for (let f = 0; f < 8; f++) { A.bx(B.grey, 0, G0 + f * F, -1.6, 8.4, 0.3, 5); A.bx(B.rail, 0, G0 + f * F + 0.3, 0.7, 8.4, 1.05, 0.08); if (!lite) beam(B.dark, [-3, G0 + f * F, Z - 0.6], [3, G0 + (f + 1) * F, Z - 0.6], 0.3, 0.8, [0, 0, 1]); }
  // back: blocks that come forward and step back
  const list: [number, string, number][] = [[16, 'b', 0.4], [11, 'v', 2.2], [15, 'b', -1.4], [10, 'v', 2.4], [8, 'k', -1], [11, 'v', 1.6], [16, 'b', -1.4], [9, 'v', 2.2], [17, 'b', -1], [12, 'k', -1.4], [17, 'v', 2.6]]; let u = -X; K.bx(B.white, 0, 0, 1, 2 * X, G0, 5);
  for (const [w, k, d] of list) { if (k === 'k') K.bx(B.dark, u + w / 2, G0, d - 2, w, TOP - G0 + 0.6, 4); else { const j = k === 'v' ? Math.round(w / 5.2) : 2, g = w / j; K.bx(k === 'v' ? B.white : B.glass, u + w / 2, G0, d - 3.4, w, TOP - G0 - 0.4, 4); if (k === 'v') K.bx(B.glass, u + w / 2, G0, d - 1.3, w - 0.6, TOP - G0 - 1, 0.6); for (let i = 0; i < j; i++) { frame(K, u + i * g, u + (i + 1) * g, d, MID, TOP, 'white', { open: k === 'b', r: 1.7, post: 0.9 }); frame(K, u + i * g, u + (i + 1) * g, d, G0, MID, 'dark', { open: k === 'b', r: 0.01, beam: 0.4, post: 0.9 }); } } u += w; }
  // roof garden and set-back rooms
  for (const [x, z, w, d, h, m] of [[-34, -3, 40, 11, 3.6, 'grey'], [31, -4, 34, 11, 3.6, 'grey'], [-60, -5, 7, 8, 4, 'white'], [58, -5, 9, 8, 4.2, 'white']] as any) { box(B[m], x, TOP, z, w, h, d); box(B.dark, x, TOP + h, z, w + 1.6, 0.45, d + 1.6); } wall(B.glow, rect(-52, -16, 2.7, 2.9), TOP + 0.3, TOP + 3); box(B.pool, 32, TOP, 7, 22, 0.35, 4.6); palms(B, lite ? 10 : 30, (i) => { const x = -66 + i * (lite ? 14 : 4.5); return [Math.abs(x) < 6 ? 8 : x, i % 3 ? 10 : 6]; }, TOP, 4.2); bushes(B, lite ? 12 : 44, (i) => { const x = -68 + i * (lite ? 12 : 3.1); return [Math.abs(x) < 6 ? 8 : x, 11.4]; }, TOP, 1.1);
  pave(B, -X - 4, X + 6, -Z - 7, Z + 7); palms(B, lite ? 8 : 20, (i) => [-66 + i * (lite ? 18 : 7), Z + 5], 0, 8); return assemble(B, M, skyward(H));
}

/* Onda Residences, Bay Harbor Islands (Arquitectonica). A wedge of a building with rounded corners along the bay: eight white floors whose clear-railed edges swell in soft
 * waves that move sideways from one floor to the next. An oval pool and three oval pavilions with planted roofs stand on top.
 * Front (+z) is the water, to the north-east. */
export function createOnda({ night = false, lite = false } = {}) {
  const G0 = 4.6, F = 3.35, N = 7, TOP = G0 + N * F, H = TOP + 4.2, M = {
    ...common(night), glass: glazing(night, { top: '#7f99a8', bottom: '#c4d2d6', mullion: '#f0f1f0', seed: 2541 }), edge: std({ color: 0xf8f8f6, roughness: 0.45 }), under: std({ color: 0xe4e3df, roughness: 0.7 }), white: std({ color: 0xf4f4f1, roughness: 0.6 }), wood: std({ color: 0xa87b52, roughness: 0.8 }), lawn: std({ color: 0x6d9450, roughness: 0.95 }), pave: PAVE(),
  };
  const B = buffers('white', 'wood', 'lawn', 'pave'); let P: Pt[] = ccw([[-29, 13], [-24, 20], [4, 21.4], [33, 20.6], [42.6, 16.6], [38, 3], [22, -21], [13, -31], [-3, -39], [-16, -33], [-20.6, -14]]);
  for (let k = 0; k < (lite ? 1 : 2); k++) P = P.flatMap((p, i) => { const q = P[(i + 1) % P.length]; return [[p[0] * 0.75 + q[0] * 0.25, p[1] * 0.75 + q[1] * 0.25], [p[0] * 0.25 + q[0] * 0.75, p[1] * 0.25 + q[1] * 0.75]] as Pt[]; });
  P = dense(P, lite ? 7 : 1.7); let s = 0; const L = P.map((p, i) => { const q = P[(i + 1) % P.length], a = s; s += Math.hypot(q[0] - p[0], q[1] - p[1]); return a; }), G = grow(P, -2.6), turn = 9;
  // the edge of each floor swells in waves; a whole number of them fits round the building
  const plan = (y: number) => { const f = Math.round((y - G0) / F), O = grow(P, 1); return P.map((p, i) => { const a = (L[i] / s) * Math.PI * 2 * turn, k = Math.max(0, Math.sin(a + f * 2.1)) ** 1.6 * (0.55 + 0.45 * Math.sin(f * 1.7 + a / 3)); return [p[0] + (O[i][0] - p[0]) * k * 1.5, p[1] + (O[i][1] - p[1]) * k * 1.5] as Pt; }); }, pr: Pt[] = [[-0.5, 0], [-0.05, 0.12], [0, 0.4], [-0.05, 0.78], [-0.3, 0.86]];
  for (let f = 0; f <= N; f++) { const y = G0 + f * F, Q = plan(y); sweep(B.edge, Q, y - 0.4, lite ? [[0, 0], [0, 0.85]] : pr); lid(f === N ? B.deck : B.edge, grow(Q, -0.2), y + 0.4); lid(B.under, grow(Q, -0.3), y - 0.36, false); wall(B.rail, grow(Q, -0.35), y + 0.4, y + 1.45); if (f === N) break; wall(B.glass, G, y + 0.4, y + F - 0.3, { tileW: 11, tileH: F * 8, v0: G0 }); if (!lite) posts(B.white, grow(G, 0.9), y + 0.4, y + F - 0.3, 9.4, 1.9, 0.3); if (!lite && (f === 2 || f === 5)) bushes(B, 9, (i) => { const j = Math.floor((((i / 3 | 0) * 0.33 + (i % 3) * 0.022 + f * 0.05) % 1) * P.length); return [P[j][0] * 0.985, P[j][1] * 0.97]; }, y + 0.4, 0.9); }
  wall(B.glow, grow(P, -5), 0.3, G0 - 0.4); posts(B.white, grow(P, -1.6), 0, G0 - 0.3, 7.4, 1.1, 1.1);
  // roof: oval pool, three oval pavilions, planting
  const y = TOP + 0.4; const oval = (x, z, a, c) => at(round(a, c, 2.3, lite ? 16 : 34), x, z), O = oval(8, 2, 11, 5.6); wall(B.white, grow(O, 0.8), y, y + 0.35); lid(B.white, grow(O, 0.8), y + 0.35); lid(B.pool, O, y + 0.42);
  for (const [x, z, a, c] of [[-17, 9, 7, 5], [26, 11, 8.4, 5], [0, -21, 8, 7.4]]) { const D = oval(x, z, a, c); wall(B.glass, grow(D, -1.6), y, y + 2.9, { tileW: 11, tileH: F * 8 }); posts(B.white, grow(D, -1), y, y + 2.9, 4, 0.4, 0.4); sweep(B.edge, D, y + 2.9, pr); lid(B.under, D, y + 2.92, false); lid(B.lawn, grow(D, -0.4), y + 3.7); bushes(B, lite ? 3 : 8, (i) => [x + Math.cos(i * 2.4) * a * 0.55, z + Math.sin(i * 2.4) * c * 0.55], y + 3.6, 0.8); }
  bushes(B, lite ? 12 : 40, (i) => { const j = Math.floor((i / (lite ? 12 : 40)) * P.length); return [P[j][0] * 0.93, P[j][1] * 0.92]; }, y, 1.1); palms(B, lite ? 5 : 11, (i) => { const j = Math.floor(((i + 0.3) / (lite ? 5 : 11)) * P.length); return [P[j][0] * 0.86, P[j][1] * 0.82]; }, y, 4.4);
  // garden down to the seawall and a timber dock
  const yard = grow(P, 6); lid(B.pave, yard, 0.05); wall(B.pave, yard, -0.4, 0.05); box(B.lawn, 5, 0, 27, 72, 0.2, 6); box(B.white, 5, -0.6, 30.6, 76, 1, 0.8); box(B.wood, 5, 0, 32.4, 76, 0.35, 2.6); if (!lite) for (let i = 0; i < 12; i++) box(B.wood, -31 + i * 6.6, -1, 34, 0.35, 2.4, 0.35); palms(B, lite ? 8 : 20, (i) => [-29 + i * (lite ? 9.6 : 3.6), 25.6 + (i % 3) * 1.4], 0, 6.8); bushes(B, lite ? 10 : 30, (i) => [-30 + i * (lite ? 7.4 : 2.45), 28.6], 0, 1.4); return assemble(B, M, skyward(H));
}
