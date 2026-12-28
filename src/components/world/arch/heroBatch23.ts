// @ts-nocheck
// Twenty-third batch of hand-built towers: Flow House, Hyde Resort, The Crosby, ELLE Residences and Season One.
// Worked out from the developers' published pictures, press photographs and an aerial photo. Season One has only its base and its open terrace
// published, so the floors between are our reading. Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { rrect, grow, wall, lid, ring, sweep, beam, box, palm, shrub, assemble, ccw, type Pt } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { flatEdge, floors, round } from './heroBatch3';
import { buffers, slats } from './heroBatch5';
import { rect, corners, dense, posts, tree, pave, PAVE } from './heroBatch21';

/** A smooth closed curve through points; a point marked sharp keeps its corner. */
const curve = (P: [number, number, number?][], n: number): Pt[] => ccw(P.flatMap((p, i) => { const L = P.length, q = P[(i + 1) % L], a = p[2] ? p : P[(i + L - 1) % L], b = q[2] ? q : P[(i + 2) % L], len = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.max(1, Math.round(len / n)); return Array.from({ length: k }, (_, j) => { const t = j / k, t2 = t * t, t3 = t2 * t, f = (c: 0 | 1) => 0.5 * (2 * p[c] + (q[c] - a[c]) * t + (2 * a[c] - 5 * p[c] + 4 * q[c] - b[c]) * t2 + (3 * p[c] - a[c] - 3 * q[c] + b[c]) * t3); return [f(0), f(1)] as Pt; }); }));

/* Flow House, Miami Worldcenter (Cohen Freedman Encinosa). A white tower of tall narrow piers and dark windows, charcoal at the south corner, on a taller
 * gridded base with a colonnade; a dark glass oval with a white rim rides on the roof and a long pool deck runs back from it.
 * Front (+z) is North Miami Avenue, to the west; the railway side is at +x. */
export function createFlowHouse({ night = false, lite = false } = {}) {
  const H = 143.6, B0 = 28, TOP = H - 8, N = 34, F = (TOP - B0) / N, X = 22, Z = 16, M = {
    ...common(night), glass: glazing(night, { top: '#333d47', bottom: '#74818a', mullion: '#d9d9d4', seed: 2301 }), white: std({ color: 0xeeede8, roughness: 0.65 }), char: std({ color: 0x4b5057, roughness: 0.7 }), under: std({ color: 0xcfcdc7, roughness: 0.8 }), dark: std({ color: 0x2c3238, roughness: 0.4, metalness: 0.2 }), pave: PAVE(),
  };
  const B = buffers('white', 'char', 'dark', 'pave'), P = rect(-X, X, -Z, Z); wall(B.glass, P, B0, TOP, { tileW: 11, tileH: F * 8, v0: B0 });
  // piers and floor strips; the last bay toward the railway is charcoal
  const pier = (x, z, w, d, c = 'white') => box(B[c], x, B0, z, w, TOP - B0, d); const nx = lite ? 7 : 13; for (const s of [1, -1]) { for (let i = 0; i <= nx; i++) { const x = -X + (i * 2 * X) / nx; pier(x, s * Z, i % 2 || lite ? 1.5 : 1, 0.8, x > X - 7 ? 'char' : 'white'); } const nz = lite ? 4 : 9; for (let i = 0; i <= nz; i++) pier(s * X, -Z + (i * 2 * Z) / nz, 0.8, i % 2 || lite ? 1.5 : 1, s > 0 ? 'char' : 'white'); }
  for (let f = 0; f <= N; f += lite ? 2 : 1) { const y = B0 + f * F - 0.45; for (const s of [1, -1]) { box(B.white, -3.4, y, s * (Z + 0.05), 2 * X - 7, 0.9, 0.5); box(B.char, X - 3.4, y, s * (Z + 0.05), 6.8, 0.9, 0.5); box(s > 0 ? B.char : B.white, s * (X + 0.05), y, 0, 0.5, 0.9, 2 * Z); } if (lite) continue; for (const x of [-15.2, -8.5, 8.5]) { box(B.white, x, y + 0.2, Z + 0.9, 2.6, 0.25, 1.5); box(B.rail, x, y + 0.45, Z + 1.6, 2.6, 1.05, 0.05); } }
  // roof: parapet and the glass oval
  sweep(B.white, P, TOP - 0.4, flatEdge(1.6)); lid(B.deck, P, TOP + 0.3); const O = round(17.5, 12.6, 2.2, lite ? 20 : 44).map(([x, z]) => [x + 1, z] as Pt); wall(B.dark, O, TOP, H - 1.2); if (!lite) posts(B.char, grow(O, 0.1), TOP, H - 1.2, 1.6, 0.14, 0.25); sweep(B.white, O, H - 1.4, flatEdge(1.4)); lid(B.roof, O, H - 0.6);
  // base: tall windows in a white frame over an open ground floor
  const Q = rect(-X - 1.4, X + 1.4, -Z, Z + 1.4); wall(B.glass, grow(Q, -0.7), 7.4, B0, { tileW: 11, tileH: 28, v0: 7 }); for (const y of [6.6, 17, B0 - 1]) sweep(B.white, Q, y, flatEdge(y > 20 ? 2.2 : 1)); posts(B.white, grow(Q, -0.2), 7, B0, lite ? 6.6 : 3.3, 1, 0.7); posts(B.white, grow(Q, -0.6), 0, 7, 6.6, 1.2, 1.2); wall(B.glow, grow(Q, -4), 0, 6.8); lid(B.under, Q, 6.7, false); lid(B.deck, Q, B0 + 1.2);
  // podium with the pool deck, a white wing along its north side
  const D = rect(-X, X, -78, -Z), DH = 24; wall(B.white, D, 0, DH); lid(B.deck, D, DH); for (let i = 0; i < (lite ? 12 : 46); i++) { const k = i * 7919 % 97; box(B.char, X + 0.05, 5 + (k % 9) * 2, -19 - (i * (lite ? 4.7 : 1.24)) % 57, 0.12, 1.8, 1.1); } box(B.pool, 5, DH, -46, 14, 0.4, 40); wall(B.white, rect(-X, -8, -72, -30), DH, DH + 9); lid(B.roof, rect(-X, -8, -72, -30), DH + 9); wall(B.glass, rect(-X + 1, -7.9, -71, -31), DH + 1, DH + 7.6, { tileW: 11, tileH: 28, v0: 24 }); wall(B.rail, grow(D, -0.3), DH, DH + 1.3); for (let i = 0; i < (lite ? 6 : 16); i++) { palm(B.leaf, B.trunk, i % 2 ? 16 : -4, DH, -20 - i * (lite ? 9 : 3.5), 5.4, i); if (!lite) shrub(B.leaf, 18.5, DH, -20 - i * 3.5, 1.3, i); }
  pave(B, -28, 28, -80, 29); for (let i = 0; i < (lite ? 5 : 10); i++) { palm(B.leaf, B.trunk, -24 + i * (lite ? 12 : 5.3), 0, 25, 8 + (i % 3), i); if (!lite) shrub(B.leaf, -22 + i * 5.3, 0, 23.4, 1, i); } return assemble(B, M, skyward(H));
}

/* Hyde Resort & Residences, Hollywood (Cohen Freedman Encinosa). A long slab bent into a slow S, wrapped in white balconies between regular fins, with a
 * plain cream end wall carrying two strips of windows; its roof line climbs toward that end. Beside it a podium with a green louvred screen, a big
 * coloured mural and pools on top. Front (+z) is the south side over the pools; the ocean is at +x. */
export function createHyde({ night = false, lite = false } = {}) {
  const H = 137.3, B0 = 34, N = 31, TOP = H - 6.5, F = (TOP - B0) / N, M = {
    ...common(night), glass: glazing(night, { top: '#4b5f6c', bottom: '#a3b2b8', mullion: '#e3ded2', seed: 2311 }), edge: std({ color: 0xf1ece0, roughness: 0.55 }), under: std({ color: 0xd8d0c0, roughness: 0.8 }), cream: std({ color: 0xe9dcc2, roughness: 0.7 }), olive: std({ color: 0x5f6138, roughness: 0.7 }), moss: std({ color: 0x47553f, roughness: 0.8 }), blue: std({ color: 0x2f7f9c, roughness: 0.7 }), gold: std({ color: 0xd9b43c, roughness: 0.7 }), teal: std({ color: 0x5fb0a4, roughness: 0.7 }), sign: std({ color: 0xf2ecdd, emissive: 0xfff0cc, emissiveIntensity: night ? 1.2 : 0.1 }), pave: PAVE(),
  };
  const B = buffers('cream', 'olive', 'moss', 'blue', 'gold', 'teal', 'sign', 'pave'), S = curve([[-41, -1.6, 1], [-30, -0.4], [-18, 0.6], [-6, 3.6], [14, 4.8], [32, 3.4], [45, 0.6, 1], [46, -22, 1], [28, -21], [6, -17.8], [-20, -18.8], [-41, -17.8, 1]], lite ? 9 : 3);
  floors(B, { plan: () => S, y0: B0, y1: TOP, F, lite, back: 1.9, prof: [[-0.4, 0], [0, 0.08], [0.02, 0.6], [-0.35, 0.68]], tileW: 9 });
  // fins between the balconies and the plain end wall
  posts(B.edge, grow(S, -0.55), B0, TOP, lite ? 7.6 : 3.8, 0.34, 1.7, (x) => x > -39); box(B.cream, -41.2, 0, -9.7, 1.6, TOP + 1, 17); for (const z of [-13, -6.4]) for (let y = 8, i = 0; y < TOP - 3; y += F * (lite ? 3 : 1), i++) box(B.glass, -42.05, y, z, 0.12, F * (lite ? 2.2 : 0.62), 2.7); if (!lite) for (const z of [-14.7, -4.7]) box(B.edge, -42.1, 6, z, 0.3, TOP - 8, 0.35);
  // roof line rising toward the plain end
  const h = (x: number) => TOP + 1.4 + (H - TOP - 1.4) * Math.min(1, Math.max(0, (20 - x) / 58)) ** 1.5; lid(B.roof, S, TOP + 0.3); for (let i = 0; i < S.length; i++) { const p = S[i], q = S[(i + 1) % S.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), y = h((p[0] + q[0]) / 2); beam(B.edge, [(p[0] + q[0]) / 2, TOP - 0.2, (p[1] + q[1]) / 2], [(p[0] + q[0]) / 2, y, (p[1] + q[1]) / 2], L * 1.02, 0.4, [(q[0] - p[0]) / L, 0, (q[1] - p[1]) / L]); } for (const [x, w] of [[-26, 18], [16, 20]]) box(B.edge, x, TOP + 0.3, -9, w, 3.4, 8);
  wall(B.cream, grow(S, -1), 0, B0);
  // podium: screen toward the avenue, mural on the south side, pools on top
  const D = corners(-46, 40, -1.4, 27, [4, 0.4, 0.4, 0.4], 4); wall(B.moss, D, 7, B0); wall(B.cream, D, 0, 7); lid(B.deck, D, B0); sweep(B.edge, D, B0 - 0.5, flatEdge(1.2)); wall(B.rail, grow(D, -0.3), B0 + 0.7, B0 + 1.9); box(B.olive, -46.2, 8, 8, 0.4, B0 - 9, 17); if (!lite) { for (let y = 9; y < B0 - 1; y += 1.3) box(B.gold, -46.45, y, 8, 0.1, 0.16, 17); for (let z = 0; z < 17; z += 1.9) box(B.olive, -46.5, 8, z, 0.2, B0 - 9, 0.3); }
  for (const z of [6.2, 9.8]) box(B.sign, -46.7, B0 - 14, z, 0.3, 7, 1.1); box(B.sign, -46.7, B0 - 11.2, 8, 0.3, 1.2, 3); box(B.sign, -46.7, B0 - 17, 8, 0.3, 1.4, 7);
  [[14, 'teal'], [11.6, 'blue'], [8.6, 'gold'], [6.4, 'blue'], [3.2, 'teal']].forEach(([r, c], k) => { const n = lite ? 16 : 36; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, w = (2 * Math.PI * (r as number)) / n * 1.1, x = -22 + (r as number) * 1.5 * Math.cos(a), y = 20 + (r as number) * 0.92 * Math.sin(a); if (y < 7.4 || y > B0 - 1) continue; box(B[c as string], x, y - 1, 27.05 + k * 0.05, w * 1.5, 2.2, 0.16); } });
  floors(B, { plan: () => corners(14, 41, -1, 27.6, [3, 0.4, 0.4, 0.4], 3), y0: 8, y1: B0 - 1, F: 3.7, lite, back: 1.4, tileW: 9 });
  box(B.pool, -14, B0, 17, 26, 0.45, 9); box(B.pool, 20, B0, 16, 14, 0.45, 8); for (let i = 0; i < (lite ? 7 : 18); i++) { palm(B.leaf, B.trunk, -42 + i * (lite ? 12 : 4.6), B0, i % 2 ? 24.6 : 9.4, 5.6, i); if (!lite) shrub(B.leaf, -40 + i * 4.6, B0, 25, 1.3, i); }
  pave(B, -52, 50, -26, 36); for (let i = 0; i < (lite ? 5 : 12); i++) { palm(B.leaf, B.trunk, -49.5, 0, -20 + i * (lite ? 11 : 4.6), 8 + (i % 3), i); if (!lite) palm(B.leaf, B.trunk, -38 + i * 7, 0, 32.4, 8 + (i % 2), i + 5); } return assemble(B, M, skyward(H));
}

/* The Crosby, Miami Worldcenter (CFE Architects). A white frame of close-set piers with small turquoise glass balconies in every bay, wider ones stacked at the
 * corners; a broad white band carries the roof terrace and palms, and a plain white block with one dark window strip stands on the north half.
 * Front (+z) is North Miami Avenue, to the west; NE 6th Street is at +x. */
export function createCrosby({ night = false, lite = false } = {}) {
  const H = 111.8, B0 = 9, TOP = H - 11.6, N = 30, F = (TOP - B0 - 3) / N, X = 15.2, Z = 23.8, M = {
    ...common(night), glass: glazing(night, { top: '#28323c', bottom: '#6a7883', mullion: '#c9ccca', seed: 2321 }), white: std({ color: 0xefeeea, roughness: 0.65 }), under: std({ color: 0xcfcdc7, roughness: 0.8 }), dark: std({ color: 0x343b43, roughness: 0.6 }), rail: std({ color: 0x4fb3cf, roughness: 0.15, metalness: 0.05, transparent: true, opacity: 0.72 }), pave: PAVE(),
  };
  const B = buffers('white', 'dark', 'pave'), P = rect(-X, X, -Z, Z); wall(B.glass, P, B0, TOP - 3, { tileW: 9, tileH: F * 8, v0: B0 });
  const bay = (side: 'x' | 'z', s: number, c: number, w: number, out = 1.2) => { for (let f = 0; f < N; f += lite ? 2 : 1) { const y = B0 + f * F; if (side === 'z') { box(B.white, c, y, s * (Z + out / 2), w, 0.3, out); box(B.rail, c, y + 0.3, s * (Z + out), w, lite ? 1.5 : 1.1, 0.07); } else { box(B.white, s * (X + out / 2), y, c, out, 0.3, w); box(B.rail, s * (X + out), y + 0.3, c, 0.07, lite ? 1.5 : 1.1, w); } } };
  const pier = (x, z, w, d) => box(B.white, x, 0, z, w, TOP - 3, d);
  // west and east ends: corner stacks, a white wall with windows, a second stack
  for (const s of [1, -1]) { for (const [x, w] of [[-X + 0.5, 1], [-10.4, 1.1], [-7.6, 0.8], [-4.8, 0.8], [-2, 0.8], [2.6, 0.9], [5.4, 0.7], [9.6, 1.1], [X - 0.5, 1]]) pier(x, s * Z, w, 0.9); if (!lite) for (let f = 0; f < N; f++) for (const x of [-6.2, -3.4]) box(B.dark, x, B0 + f * F + 0.2, s * (Z + 0.06), 1.9, 0.8, 0.12); bay('z', s, -12.8, 4.4, 1.7); bay('z', s, 0.3, 3.4); bay('z', s, 12.4, 4.4, 1.5);
    // long sides: ten equal bays
    const n = 10, w = (2 * Z) / n; for (let i = 0; i <= n; i++) pier(s * X, -Z + i * w, 0.9, 1); for (let i = 0; i < n; i++) { const c = -Z + (i + 0.5) * w; if (!lite) pier(s * X, c + w * 0.24, 0.5, 0.45); bay('x', s, c - (lite ? 0 : 0.7), lite ? 3.4 : 2.7); } }
  // white band, dark lounge floor, terrace and the block on the north half
  wall(B.dark, grow(P, -0.5), TOP - 3, TOP - 0.4); const T = grow(P, 1.3); lid(B.white, T, TOP - 1, false); sweep(B.white, T, TOP - 1, flatEdge(2)); lid(B.deck, T, TOP + 0.5); wall(B.rail, grow(T, -0.2), TOP + 1, TOP + 2.2); const K = rect(-X - 0.4, 0.6, -Z - 0.4, Z + 0.4); wall(B.white, K, TOP, H); wall(B.dark, grow(K, 0.08), TOP + 1, TOP + 3.6); lid(B.roof, K, H - 0.1); if (!lite) posts(B.white, grow(K, 0.1), TOP + 1, TOP + 3.6, 2.4, 0.2, 0.2);
  box(B.pool, 9, TOP + 0.5, -2, 7, 0.4, 22); for (let i = 0; i < 4; i++) box(B.dark, 5 + i * 2.6, TOP + 4, 15, 0.25, 0.25, 9); for (const [x, z] of [[4, 11], [13, 11], [4, 19], [13, 19]]) box(B.dark, x, TOP + 0.5, z, 0.25, 3.6, 0.25); for (let i = 0; i < (lite ? 5 : 11); i++) { palm(B.leaf, B.trunk, i % 2 ? 13.6 : 4, TOP + 0.5, 21 - i * (lite ? 9 : 4), 4.8, i); shrub(B.leaf, 14.6, TOP + 0.5, 20 - i * (lite ? 9 : 4), 1.1, i); }
  wall(B.glow, grow(P, -2.6), 0, B0 - 1); lid(B.under, P, B0 - 0.6, false); box(B.white, 0, B0 - 1.3, Z + 1.4, 2 * X + 1, 0.8, 4); wall(B.white, rect(-X, X, -Z, 4), 0, B0);
  pave(B, -21, 22, -29, 33); for (let i = 0; i < (lite ? 4 : 9); i++) { tree(B, 19.6, 26 - i * (lite ? 14 : 6.2), 6.4, i); if (!lite) palm(B.leaf, B.trunk, -17 + i * 4.2, 0, 30, 8, i); } return assemble(B, M, skyward(H));
}

/* ELLE Residences, Edgewater (Behar Font). Pale floors with rounded corners and a double white line, balconies all the way round, a recessed grey seam near
 * the front corner, and a wide flaring roof on the terrace. It stands clear of a rounded grey podium with patterned screens.
 * Front (+z) is NE 36th Street, to the south. */
export function createElle({ night = false, lite = false } = {}) {
  const H = 87.9, POD = 17, OPEN = 4.6, F = 3.16, N = 20, y0 = POD + OPEN, TOP = y0 + N * F, X = 13.5, Z = 17.5, M = {
    ...common(night), glass: glazing(night, { top: '#8b9a9e', bottom: '#cdd3d1', mullion: '#eceae4', seed: 2331 }), edge: std({ color: 0xf4f1ea, roughness: 0.5 }), under: std({ color: 0xd9d4c9, roughness: 0.8 }), grey: std({ color: 0xbdb9b4, roughness: 0.75 }), screen: std({ color: 0x8f8a86, roughness: 0.8 }), seam: std({ color: 0x77797b, roughness: 0.6 }), sign: std({ color: 0x2e3436, roughness: 0.5 }), pave: PAVE(),
  };
  const B = buffers('grey', 'screen', 'seam', 'sign', 'pave'), P = rrect(2 * X, 2 * Z, 3.2, lite ? 3 : 7);
  floors(B, { plan: () => P, y0, y1: TOP, F, lite, back: 1.9, prof: [[-0.5, 0], [0, 0.06], [0, 0.34], [-0.22, 0.4], [-0.22, 0.56], [0, 0.62], [0, 0.9], [-0.4, 0.96]] });
  for (const [x, z, w, d] of [[-X + 5.4, Z - 1, 1.6, 1.8], [X - 5.4, Z - 1, 1.6, 1.8], [-X + 1, Z - 7, 1.8, 1.6], [X - 1, Z - 7, 1.8, 1.6], [-X + 1, -Z + 7, 1.8, 1.6], [X - 1, -Z + 7, 1.8, 1.6]]) box(B.seam, x, y0, z, w, TOP - y0, d);
  // terrace under a wide roof that flares upward
  sweep(B.edge, grow(P, 0.4), TOP - 0.3, flatEdge(1)); lid(B.deck, P, TOP + 0.6); wall(B.rail, grow(P, -0.1), TOP + 0.7, TOP + 1.9); wall(B.glass, grow(P, -4), TOP, H - 1.2, { tileW: 9, tileH: 24, v0: TOP }); const R = grow(P, 1.7), I = grow(P, -4); for (let i = 0; i < 1; i++) { ring(B.under, I, R, H - 1.6, false); sweep(B.edge, R, H - 1.6, [[-1.4, -0.4], [0.3, 0.5], [0.3, 1.1], [-1, 1.2]]); lid(B.edge, R, H - 0.45); } for (const [x, z] of [[-9, 14.5], [9, 14.5], [-11.4, 4], [11.4, 4], [-11.4, -8], [11.4, -8], [-9, -14.5], [9, -14.5]]) beam(B.edge, [x * 0.92, TOP, z * 0.92], [x * 1.06, H - 1.5, z * 1.06], 0.35, 0.35); box(B.grey, 1, H - 0.5, -5, 11, 1.6, 12); for (let i = 0; i < 6; i++) shrub(B.leaf, -10 + i * 4, TOP + 0.6, 16.2, 0.9, i);
  // open level, then the podium with its screens and sign
  wall(B.glow, grow(P, -4.5), POD, y0 - 0.3); posts(B.edge, grow(P, -2.4), POD, y0, 7, 0.9, 0.9); lid(B.under, P, y0 - 0.2, false); const Q = corners(-17, 17, -31, 26, [6, 6, 1, 1], lite ? 3 : 8); wall(B.grey, Q, 5.4, POD); lid(B.deck, Q, POD); sweep(B.edge, Q, POD - 0.5, flatEdge(1.3)); sweep(B.grey, grow(Q, 0.3), 5.2, flatEdge(0.8)); lid(B.under, Q, 5.2, false); wall(B.rail, grow(Q, -0.4), POD + 0.8, POD + 2); for (const s of [1, -1]) { for (const y of [7.4, 11.6]) for (let k = 0; k < (lite ? 10 : 44); k++) box(B.screen, s * 17.1, y, 17 - k * (lite ? 4.2 : 0.98), 0.25, 3.1, lite ? 2.6 : 0.5); }
  box(B.sign, 5, 11, 26.15, 5.6, 0.25, 0.1); for (let i = 0; i < 4; i++) box(B.sign, 3 + i * 1.35, 12, 26.15, 0.35, 1.9, 0.12); for (let i = 0; i < 4; i++) for (const y of i % 3 ? [12] : [12, 12.8, 13.6]) box(B.sign, 3.45 + i * 1.35, y, 26.15, 0.7, 0.3, 0.12);
  wall(B.glow, grow(Q, -2.6), 0, 5.2); posts(B.edge, grow(Q, -0.9), 0, 5.2, 7.4, 0.9, 0.9); box(B.pool, 0, POD, -24.5, 17, 0.4, 7); for (let i = 0; i < (lite ? 6 : 16); i++) { palm(B.leaf, B.trunk, i % 2 ? 15 : -15, POD, 21 - i * (lite ? 9 : 3.2), 5, i); if (!lite) shrub(B.leaf, i % 2 ? 15.4 : -15.4, POD, 22 - i * 3.2, 1.1, i); }
  pave(B, -21, 21, -35, 34); for (let i = 0; i < (lite ? 5 : 12); i++) { palm(B.leaf, B.trunk, -18 + i * (lite ? 9 : 3.3), 0, 30 + (i % 2) * 2, 8.4 + (i % 3), i); if (!lite) shrub(B.leaf, i % 2 ? 19.4 : -19.4, 0, 24 - i * 4.6, 1.4, i); } return assemble(B, M, skyward(H));
}

/* Season One, Brickell (Kobi Karp). A tall base wrapped in standing bronze fins that round the street corner over a glass ground floor, dark slab balconies above
 * it, and near the top a round-cornered open terrace on stone columns under a timber ceiling, edged with the same fins. The floors between
 * have not been published. Front (+z) is SW 12th Street, to the north; the corner with SW 2nd Avenue is at -x. */
export function createSeasonOne({ night = false, lite = false } = {}) {
  const H = 75.1, G0 = 6.2, POD = 22, TER = H - 12.4, F = 3.1, N = 13, y0 = TER - N * F, M = {
    ...common(night), glass: glazing(night, { top: '#3d474b', bottom: '#8c8f88', mullion: '#6d5a40', seed: 2341 }), edge: std({ color: 0x8f877a, roughness: 0.7 }), under: std({ color: 0xa8855a, roughness: 0.75 }), fin: std({ color: 0x8a6238, roughness: 0.45, metalness: 0.4, emissive: 0xc07a2c, emissiveIntensity: night ? 0.5 : 0.02 }), back: std({ color: 0x4a3825, roughness: 0.8 }), stone: std({ color: 0xb5aa99, roughness: 0.85 }), timber: std({ color: 0xa9733f, roughness: 0.65 }), pave: PAVE(),
  };
  const B = buffers('fin', 'back', 'stone', 'timber', 'pave'), Q = corners(-20, 20, -13, 13, [2, 7, 1, 1], lite ? 4 : 8), P = corners(-18, 14, -11.5, 11.5, [2, 6, 1, 1], lite ? 4 : 8), prof: Pt[] = [[-0.4, 0], [0, 0.08], [0.02, 0.62], [-0.35, 0.7]];
  wall(B.back, grow(Q, -0.5), G0, POD); posts(B.fin, Q, G0 - 0.6, POD + 0.9, lite ? 2 : 0.72, 0.24, 0.75); sweep(B.edge, grow(Q, -0.2), POD - 0.5, flatEdge(0.7)); lid(B.deck, Q, POD + 0.1); lid(B.timber, Q, G0 - 0.3, false); wall(B.glow, grow(Q, -1.4), 0, G0 - 0.4); posts(B.fin, grow(Q, -1.2), 0, G0 - 0.3, lite ? 6 : 3, 0.3, 0.3); posts(B.stone, grow(Q, -0.9), 0, G0, 9, 1.2, 1.2);
  floors(B, { plan: () => P, y0, y1: TER, F, lite, back: 1.8, prof }); if (y0 > POD) { wall(B.glass, grow(P, -2.4), POD, y0, { tileW: 9, tileH: 24, v0: POD }); } for (const [x, z] of [[-6, 10.4], [4, 10.4], [-6, -10.4], [4, -10.4]]) box(B.stone, x, POD, z, 0.7, TER - POD, 2);
  // band of fins, open terrace on stone columns, roof
  posts(B.fin, grow(P, 0.5), TER - 2.6, TER + 0.2, lite ? 2 : 0.72, 0.24, 0.6); sweep(B.edge, grow(P, 0.3), TER, flatEdge(1)); lid(B.deck, P, TER + 0.6); wall(B.rail, grow(P, -0.2), TER + 1, TER + 2.2); wall(B.glass, corners(-7, 12, -10, 6, [1, 1, 1, 1], 2), TER, TER + 6.4, { tileW: 9, tileH: 24, v0: TER }); posts(B.stone, grow(P, -2.4), TER, TER + 6.4, 8.6, 1.3, 1.3); lid(B.timber, grow(P, 0.4), TER + 6.3, false); sweep(B.edge, grow(P, 0.4), TER + 6.3, flatEdge(1.5)); lid(B.deck, grow(P, 0.4), TER + 7.6); box(B.pool, -5, TER + 7.6, 5, 13, 0.4, 5); box(B.edge, 5, TER + 7.6, -4, 15, H - TER - 7.6, 10); for (let i = 0; i < 6; i++) { shrub(B.leaf, -15 + i * 4.8, TER + 7.6, 10, 1, i); palm(B.leaf, B.trunk, -14 + i * 4.8, TER + 7.6, i % 2 ? 9 : -9, 3.6, i); }
  for (let i = 0; i < 5; i++) shrub(B.leaf, 17, POD + 0.1, -9 + i * 4.4, 1.2, i); pave(B, -26, 24, -17, 21); for (let i = 0; i < (lite ? 4 : 8); i++) palm(B.leaf, B.trunk, -21 + i * (lite ? 12 : 5.4), 0, 17.6, 8.4 + (i % 3), i); return assemble(B, M, skyward(H));
}
