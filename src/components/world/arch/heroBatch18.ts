// @ts-nocheck
// Eighteenth batch of hand-built towers: PALMA, Glass House Boca Raton, Six Fisher Island, Cassia and Bungalow East.
// Worked out from the developers' published renderings and the shape of each lot; sides no picture shows are our reading.
// Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { rrect, grow, wall, lid, sweep, beam, box, palm, assemble, ccw, type Pt } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { flatEdge, greens } from './heroBatch3';
import { buffers, slats } from './heroBatch5';
import { floor } from './heroBatch13';
import { clip, soft } from './heroBatch14';

/* PALMA, Miami Beach (Built Form). A slim white slab with a sharp flat roof that sails past every side, stacks of clear balconies in deep
 * white frames along Byron Avenue, one full-height strip of glass at the 71st Street corner, and a low base that fills the wedge-shaped
 * lot with a pool on top. Front (+z) is 71st Street, to the north; Byron Avenue is at -x, the pool and the creek at +x. */
export function createPalma({ night = false, lite = false } = {}) {
  const Y0 = 11.4, N = 11, F = 3.12, TOP = Y0 + N * F, H = TOP + 1.6, W = 18, D = 54, M = {
    ...common(night), glass: glazing(night, { top: '#5b7f97', bottom: '#a9c0c8', mullion: '#e6e8e6', seed: 1011 }), clip: std({ color: 0xa9cfe2, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.45 }), white: std({ color: 0xf3f2ee, roughness: 0.6 }), grey: std({ color: 0xbdbcb8, roughness: 0.7 }), wood: std({ color: 0x8d6a4c, roughness: 0.75 }), check: std({ color: 0xe5ddcb, roughness: 0.85 }),
  };
  const B = buffers('clip', 'white', 'grey', 'wood', 'check'), P = rrect(W, D, 0.1, 1); wall(B.glass, P, Y0, TOP, { tileW: 8, tileH: F * 8, v0: Y0 });
  // long sides: three groups of balconies between white fins, white wall between the windows
  for (const s of [-1, 1]) for (const [z, d] of [[17, 13.4], [0, 16], [-18, 15]]) { for (const e of [-1, 1]) box(B.white, s * (W / 2 + 0.5), Y0, z + (e * d) / 2, 1.6, TOP - Y0, 1.1); for (let f = 0; f < N; f += lite ? 2 : 1) { const y = Y0 + f * F; box(B.white, s * (W / 2 + 1.1), y - 0.35, z, 2.9, 0.5, d + 0.6); box(B.clip, s * (W / 2 + 2.5), y + 0.15, z, 0.08, 1.05, d + 0.5); } for (const o of [-0.26, 0.26]) box(B.white, s * (W / 2 + 0.05), Y0, z + o * d, 0.4, TOP - Y0, 0.9); }
  // north end: the glass strip at the street corner, a plain white pier, balconies at the far side; the south end mirrors it
  for (const e of [-1, 1]) { const z = (e * D) / 2; box(B.white, -W / 2 + 0.7, 0, z + 0.2, 1.4, TOP, 1.4); box(B.white, 1.1, Y0, z + 0.15, 7.2, TOP - Y0, 0.9); for (let f = 1; f < N; f++) box(B.white, -4.6, Y0 + f * F - 0.12, z + 0.1, 6.2, 0.24, 0.3); box(B.white, -4.6, Y0, z + 0.12, 0.35, TOP - Y0, 0.35);
    for (let f = 0; f < N; f += lite ? 2 : 1) { const y = Y0 + f * F; box(B.white, 7.4, y - 0.35, z + 1, 6.4, 0.5, 2.8); box(B.clip, 7.4, y + 0.15, z + 2.35, 6.4, 1.05, 0.08); } }
  const R = rrect(W + 5.4, D + 5, 0.1, 1); sweep(B.white, R, TOP, flatEdge(1.1)); lid(B.grey, R, TOP, false); lid(B.roof, R, TOP + 1.05); box(B.grey, 1, TOP + 1, -4, 8, H - TOP - 0.5, 18);
  // base: glass shops, a white band, louvres on the garage floors, garden and pool on top
  const Q: Pt[] = [[-11, 31], [44, 31], [38, 20], [6, -32], [-11, -32]]; wall(B.glow, grow(Q, -1.8), 0, 4.8); lid(B.grey, Q, 4.8, false); wall(B.grey, grow(Q, -0.4), 4.8, Y0 - 0.8); sweep(B.white, Q, 4.7, flatEdge(0.9)); sweep(B.white, grow(Q, 0.2), Y0 - 1.3, flatEdge(1.4)); lid(B.check, Q, Y0);
  if (!lite) slats(B, Q, 5.6, () => Y0 - 1.2, 0.9, 0.34, () => 'white'); for (let i = 0; i < 9; i++) box(B.white, -10.5 + i * 6.6, 0, 30.6, 1, Y0 - 1, 0.9); for (let i = 0; i < 10; i++) box(B.white, -10.8, 0, 28 - i * 6.6, 0.9, Y0 - 1, 1);
  wall(B.clip, grow(Q, -0.3), Y0 + 0.1, Y0 + 1.2); box(B.pool, 24, Y0, 17, 16, 0.25, 7); box(B.wood, 19, Y0 + 3, 26.5, 26, 0.35, 3.6); for (let i = 0; i < 6; i++) box(B.wood, 7 + i * 4.8, Y0, 26.5, 0.4, 3, 0.4); greens(B, [[14, 8], [17, 12], [35, 24], [38, 28], [14, -8], [13, 0], [13, 22], [33, 14], [13, -15]], Y0, 1, lite);
  greens(B, [...Array.from({ length: 8 }, (_, i) => [-5 + i * 6.4, 36] as Pt), ...Array.from({ length: 8 }, (_, i) => [-15.5, 26 - i * 7.6] as Pt)], 0, 1.35, true); if (!lite) for (let i = 0; i < 6; i++) palm(B.leaf, B.trunk, -2 + i * 8, 0, 38.5, 8 + (i % 3), i); return assemble(B, M, skyward(H));
}

/* Glass House, Boca Raton (Garcia Stromberg). Broad white terraces on round columns wrap the street end under a timber-lined roof, with grey
 * glass rails and a palm garden on top; behind it a white body with tall slot windows and small balconies steps back and down a little.
 * Front (+z) is Palmetto Park Road, to the north; west at +x. */
export function createGlassHouse({ night = false, lite = false } = {}) {
  const Y0 = 5, N = 9, F = 3.35, TOP = Y0 + N * F, H = TOP + 3.6, M = {
    ...common(night), glass: glazing(night, { top: '#6d5f55', bottom: '#bfa68b', mullion: '#5b4436', seed: 1021 }), edge: std({ color: 0xf6f3ee, roughness: 0.5 }), under: std({ color: 0xe8e2d8, roughness: 0.65 }), clip: std({ color: 0x8295a3, roughness: 0.08, metalness: 0.25, transparent: true, opacity: 0.5 }), white: std({ color: 0xf5f3ef, roughness: 0.55 }), wood: std({ color: 0xa66f42, roughness: 0.7 }), bronze: std({ color: 0x5e4a3d, roughness: 0.5, metalness: 0.3 }),
  };
  const B = buffers('clip', 'white', 'wood', 'bronze'), k = lite ? 2 : 5;
  // street block with terraces on three sides
  const P = soft([[-12.5, 31], [12.5, 31], [12.5, 9], [-12.5, 9]], [1.6, 1.6, 0.2, 0.2], k), G: Pt[] = [[-9.6, 27.4], [9.6, 27.4], [9.6, 9], [-9.6, 9]]; wall(B.glass, G, Y0, TOP, { tileW: 9, tileH: F * 8, v0: Y0 });
  for (let f = 0; f <= N; f += lite && f < N - 1 ? 2 : 1) floor(B, P, G, Y0 + f * F, lite);
  for (const [x, z] of [[-11, 29.4], [-3.7, 29.4], [3.7, 29.4], [11, 29.4], [-11, 19], [11, 19], [-11, 11], [11, 11]] as Pt[]) for (const o of [0]) { wall(B.white, rrect(0.95, 0.95, 0.45, lite ? 1 : 3, x, z + o), 0, TOP); }
  // two-storey glazed boxes set into the lower terraces
  for (const f of [1, 3]) { const y = Y0 + f * F; wall(B.glass, rrect(8.4, 4, 0.05, 1, -5.2, 28.6), y, y + F * 2 - 0.4, { tileW: 9, tileH: F * 8, v0: Y0 }); for (const x of [-9.6, -0.9]) box(B.white, x, y - 0.2, 30.4, 0.7, F * 2, 1.2); }
  const R = soft([[-14, 32.8], [14, 32.8], [14, 8.4], [-14, 8.4]], [2.6, 2.6, 0.2, 0.2], k); sweep(B.edge, R, TOP - 0.1, flatEdge(0.8)); lid(B.wood, R, TOP - 0.1, false); lid(B.deck, R, TOP + 0.7); wall(B.clip, grow(R, -0.5), TOP + 0.75, TOP + 2); greens(B, [[-10, 29], [-4, 30], [4, 29], [10, 30], [-11, 20], [11, 18]], TOP + 0.7, 0.95, lite);
  // body behind
  const T2 = TOP - 0.6, C = rrect(22, 42, 0.2, 1, 0, -12); wall(B.white, C, 0, T2); lid(B.deck, C, T2 + 0.3); sweep(B.edge, grow(C, 1.1), T2 - 0.4, flatEdge(0.8)); lid(B.wood, grow(C, 1.1), T2 - 0.4, false); wall(B.clip, grow(C, 0.7), T2 + 0.4, T2 + 1.5);
  for (const s of [-1, 1]) { for (const z of [3, -7, -17, -27]) { box(B.bronze, s * 11.02, Y0, z, 0.2, T2 - Y0 - 1.2, 4.6); for (let f = 0; f < N; f += lite ? 2 : 1) { const y = Y0 + f * F; box(B.white, s * 11.9, y - 0.25, z, 2, 0.4, 5.6); box(B.clip, s * 12.8, y + 0.15, z, 0.08, 1.05, 5.6); box(B.white, s * 11.1, y + 2.85, z, 0.3, 0.5, 4.8); } } for (const z of [-2, -12, -22]) for (const o of [-1.2, 1.2]) for (let f = 0; f < N; f++) box(B.bronze, s * 11.02, Y0 + f * F + 0.3, z + o, 0.25, 2.4, 1); }
  for (let f = 0; f < N; f += lite ? 2 : 1) { box(B.bronze, 0, Y0 + f * F + 0.2, -33.02, 15, 2.6, 0.25); box(B.white, 0, Y0 + f * F - 0.25, -34, 17, 0.4, 2.2); box(B.clip, 0, Y0 + f * F + 0.15, -35, 17, 1.05, 0.08); }
  box(B.white, 0, T2 + 0.3, -18, 9, H - T2 - 0.3, 14); box(B.pool, 0, T2 + 0.3, -4, 7, 0.3, 12); greens(B, [[-9, -2], [9, -6], [-9, -14], [9, -20], [-8, -29], [8, -30]], T2 + 0.3, 0.9, lite);
  wall(B.glow, rrect(20, 14, 0.2, 1, 0, 19), 0, Y0 - 0.4); greens(B, [...Array.from({ length: 9 }, (_, i) => [-15, 28 - i * 8] as Pt), ...Array.from({ length: 9 }, (_, i) => [15, 28 - i * 8] as Pt), [-8, 35.5], [0, 36], [8, 35.5]], 0, 1.2, lite); return assemble(B, M, skyward(H));
}

/* The Residences at Six Fisher Island (Kobi Karp). One long building that bends with the seawall: deep terraces in sandstone frames, tall
 * bays of glass standing between them, a projecting cornice and a roof full of palms, over a planted terrace with the pool by the water.
 * Front (+z) is Government Cut, to the north; west at +x. */
export function createSixFisher({ night = false, lite = false } = {}) {
  const Y0 = 6.4, N = 9, F = 3.65, TOP = Y0 + N * F, H = TOP + 4.6, DEP = 25, M = {
    ...common(night), glass: glazing(night, { top: '#4f5f69', bottom: '#8c8a7e', mullion: '#8a705a', seed: 1031 }), clip: std({ color: 0xb4d0d8, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.45 }), sand: std({ color: 0xbb9c80, roughness: 0.75 }), sky: glazing(night, { top: '#86b2d3', bottom: '#d5e4ea', mullion: '#9c8069', seed: 1033 }), pale: std({ color: 0xd2b89c, roughness: 0.7 }), dark: std({ color: 0x8b6d54, roughness: 0.75 }), stone: std({ color: 0xe4d9c6, roughness: 0.85 }),
  };
  const B = buffers('clip', 'sand', 'pale', 'dark', 'stone', 'sky');
  // the bend: three points along the front, and the same line set back by the depth
  const A: Pt[] = [[60, 26], [-4, 26], [-54, 2]], dir = (a: Pt, b: Pt): Pt => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  const u2 = dir(A[1], A[2]), n2: Pt = [-u2[1], u2[0]], k = Math.tan(Math.acos(-u2[0]) / 2) * DEP; // depth direction and corner of the bent wing
  const P = ccw([...A, [A[2][0] + n2[0] * DEP, A[2][1] + n2[1] * DEP], [A[1][0] + k, 26 - DEP], [60, 26 - DEP]] as Pt[]); const G = grow(P, -2.6); wall(B.glass, G, Y0, TOP, { tileW: 11, tileH: F * 8, v0: Y0 });
  for (let f = 0; f <= N; f += lite && f < N - 1 ? 2 : 1) { const y = Y0 + f * F; sweep(B.pale, P, y - 0.5, flatEdge(0.6)); lid(B.pale, P, y - 0.5, false); lid(B.deck, P, y + 0.1); if (f < N) wall(B.clip, grow(P, -0.25), y + 0.12, y + 1.15); }
  // frames along every side: heavy uprights, and glass bays two windows wide between terraces
  P.forEach((a, i) => { const b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = dir(a, b), o: Pt = [-d[1], d[0]], m = Math.max(2, Math.round(L / 10.5)), at = (t: number, q: number): Pt => [a[0] + d[0] * t + o[0] * q, a[1] + d[1] * t + o[1] * q];
    for (let j = 0; j <= m; j++) { const p = at((L * j) / m, -0.2); beam(B.sand, [p[0], 0, p[1]], [p[0], TOP - F + 0.4, p[1]], 1.25, 1.5, [d[0], 0, d[1]]); const q = at((L * j) / m, -1.4); beam(B.sand, [q[0], TOP - F, q[1]], [q[0], TOP, q[1]], 0.8, 0.8, [d[0], 0, d[1]]); }
    if (L > 30) for (let j = 1; j < m - 1; j += 3) { const t0 = (L * j) / m + 0.6, w = L / m - 1.2, y1 = TOP + 0.9, c = [at(t0, 0.7), at(t0 + w, 0.7), at(t0 + w, -3.2), at(t0, -3.2)]; wall(B.sky, c, Y0 - 0.4, TOP, { tileW: 9, tileH: F * 8, v0: Y0 }); wall(B.sky, [...c].reverse(), Y0 - 0.4, TOP, { tileW: 9, tileH: F * 8, v0: Y0 });
      for (const r of [0, 0.5, 1]) { const p = at(t0 + w * r, 0.75); beam(B.sand, [p[0], Y0 - 0.4, p[1]], [p[0], y1, p[1]], r === 0.5 ? 0.5 : 1, 0.7, [d[0], 0, d[1]]); } const mid = at(t0 + w / 2, 0.75); for (let f = 0; f <= N; f += lite ? 3 : 1) { const s = at(t0, 0.75), e = at(t0 + w, 0.75), y = Y0 + f * F - 0.25; beam(B.sand, [s[0], y, s[1]], [e[0], y, e[1]], 0.45, 0.6, [0, 1, 0]); } } });
  // cornice, roof garden, penthouse
  const R = grow(P, 1.5); sweep(B.dark, R, TOP + 0.1, [[-0.9, 0], [-0.4, 0.35], [0, 0.5], [0, 1], [-0.4, 1]]); lid(B.dark, R, TOP + 0.1, false); lid(B.deck, R, TOP + 1.05); wall(B.clip, grow(P, -0.6), TOP + 1.1, TOP + 2.1); box(B.pale, 30, TOP + 1, 13, 26, H - TOP - 1, 9); box(B.pale, -2, TOP + 1, 12, 9, H - TOP - 1, 10);
  greens(B, [[55, 22], [47, 23], [38, 23], [25, 23], [16, 22], [8, 23], [-3, 22], [-14, 17], [-24, 12], [-34, 7], [-44, 2], [54, 5], [40, 4], [20, 4], [-30, -8], [-42, -14]], TOP + 1, 1.15, lite);
  // terrace, pool and seawall planting
  const S = ccw([[68, 54], [-38, 54], [-76, 34], [-60, -28], [-40, -40], [68, -24]] as Pt[]); wall(B.stone, S, 0, 2.6); lid(B.stone, S, 2.6); wall(B.glow, grow(P, -3.4), 2.6, Y0 - 0.5); box(B.pool, 18, 2.6, 43, 34, 0.25, 9); box(B.pool, -22, 2.6, 36, 14, 0.25, 7);
  greens(B, [...Array.from({ length: 14 }, (_, i) => [62 - i * 7.4, 51.5] as Pt), [-46, 44], [-56, 40], [-66, 34], [52, 38], [42, 34], [-6, 34], [-34, 26], [-48, 18], [64, 10], [64, -6], [50, -16], [30, -14], [10, -14], [-14, -22]], 2.6, 1.6, lite); return assemble(B, M, skyward(H));
}

/* Cassia, Coral Gables (Behar Font & Partners). An L of crisp white grids with recessed balconies meeting in a taller corner tower with its
 * own stack of balconies under a flat hood; a white base with green walls, and a palm court with the pool in the angle at the back.
 * Front (+z) is the south side, by the park; Salzedo Street, to the east, is at +x. The logo corner is the south-west one. */
export function createCassia({ night = false, lite = false } = {}) {
  const Y0 = 13.2, N = 9, F = 3.15, TOP = Y0 + N * F, H = TOP + 6, M = {
    ...common(night), glass: glazing(night, { top: '#3f4a54', bottom: '#aab2b4', mullion: '#20242a', seed: 1041 }), clip: std({ color: 0xcfe0e6, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.4 }), white: std({ color: 0xf8f6f2, roughness: 0.6 }), shade: std({ color: 0xe3e0da, roughness: 0.7 }), green: std({ color: 0x5c8a35, roughness: 0.95 }), dark: std({ color: 0x4d4238, roughness: 0.7 }), pink: std({ color: 0xe0a3bd, roughness: 0.9 }),
  };
  const B = buffers('clip', 'white', 'shade', 'green', 'dark', 'pink');
  // arms: x0, z0, x1, z1. South arm along the park, west arm along the side street
  const arms = [[-22, 19, 32, 37], [-33, -7, -15, 26]] as const;
  for (const [x0, z0, x1, z1] of arms) { const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; wall(B.glass, rrect(w - 2.6, d - 2.6, 0.05, 1, cx, cz), Y0, TOP, { tileW: 9, tileH: F * 8, v0: Y0 });
    const along = (len: number, put: (t: number, bw: number) => void) => { const m = Math.round(len / 4.6); for (let i = 0; i <= m; i++) put(-len / 2 + (len * i) / m, i % m ? 0.75 : 1.5); };
    // white egg-crate: uprights and floor bands stand 1.5 m proud, glass and rails sit inside
    for (const s of [-1, 1]) { along(w - 1, (t, bw) => box(B.white, cx + t, Y0 - 0.2, cz + s * (d / 2 - 0.7), bw, TOP - Y0 + 0.6, 1.8)); along(d - 1, (t, bw) => box(B.white, cx + s * (w / 2 - 0.7), Y0 - 0.2, cz + t, 1.8, TOP - Y0 + 0.6, bw)); }
    for (let f = 0; f <= N; f += lite && f < N - 1 ? 2 : 1) { const y = Y0 + f * F, h = f === N ? 1.1 : 0.55; for (const s of [-1, 1]) { box(B.white, cx, y - 0.45, cz + s * (d / 2 - 0.75), w - 0.4, h, 1.6); box(B.white, cx + s * (w / 2 - 0.75), y - 0.45, cz, 1.6, h, d - 0.4); if (f < N) { box(B.clip, cx, y + 0.1, cz + s * (d / 2 - 0.2), w - 1, 1, 0.07); box(B.clip, cx + s * (w / 2 - 0.2), y + 0.1, cz, 0.07, 1, d - 1); } } }
    lid(B.deck, rrect(w - 1, d - 1, 0.05, 1, cx, cz), TOP + 0.5); wall(B.glass, rrect(w - 7, d - 6, 0.05, 1, cx, cz), TOP + 0.5, TOP + 3.1, { tileW: 9, tileH: F * 8 }); lid(B.white, rrect(w - 4.6, d - 3.6, 0.05, 1, cx, cz), TOP + 3.5); sweep(B.white, rrect(w - 4.6, d - 3.6, 0.05, 1, cx, cz), TOP + 3.05, flatEdge(0.5)); lid(B.shade, rrect(w - 4.6, d - 3.6, 0.05, 1, cx, cz), TOP + 3.05, false); }
  // corner tower: solid white with tall dark window strips either side of the balconies
  const T = 13.5, tx = -28.2, tz = 32.2; wall(B.white, rrect(T, T, 0.05, 1, tx, tz), 0, H - 1.6); box(B.white, tx, H - 1.6, tz, T + 0.4, 1.2, T + 0.4); lid(B.roof, rrect(T, T, 0.05, 1, tx, tz), H - 0.4);
  for (const o of [2.4, 4.9]) { box(B.dark, tx + o, Y0 + 0.3, tz + T / 2, 1.25, TOP - Y0 - 0.2, 0.16); box(B.dark, tx - T / 2, Y0 + 0.3, tz - o, 0.16, TOP - Y0 - 0.2, 1.25); for (let f = 1; f <= N; f++) { box(B.white, tx + o, Y0 + f * F - 0.3, tz + T / 2 + 0.05, 1.4, 0.4, 0.2); box(B.white, tx - T / 2 - 0.05, Y0 + f * F - 0.3, tz - o, 0.2, 0.4, 1.4); } }
  const qx = tx - T / 2, qz = tz + T / 2; box(B.dark, qx + 2.6, Y0, qz, 4.8, TOP - Y0 + 1.6, 0.14); box(B.dark, qx, Y0, qz - 2.6, 0.14, TOP - Y0 + 1.6, 4.8); for (let f = 0; f < N; f += lite ? 2 : 1) { const y = Y0 + f * F; box(B.white, qx + 2, y - 0.4, qz - 2, 6.8, 0.5, 6.8); box(B.clip, qx + 2, y + 0.1, qz + 1.35, 6.7, 1.05, 0.07); box(B.clip, qx - 1.35, y + 0.1, qz - 2, 0.07, 1.05, 6.7); }
  box(B.white, qx + 2, TOP + 2.2, qz - 2, 7.4, 1, 7.4);
  // base over the whole L-shaped lot
  const Q: Pt[] = [[-36.5, 40.5], [34, 40.5], [34, -42], [-6, -42], [-6, -10], [-36.5, -10]]; wall(B.glow, grow(Q, -1.5), 0, 4.8); lid(B.shade, Q, 4.8, false); wall(B.white, grow(Q, -0.2), 4.8, Y0 - 0.2); sweep(B.white, Q, 4.6, flatEdge(0.9)); sweep(B.white, grow(Q, 0.3), Y0 - 1, flatEdge(1)); lid(B.deck, Q, Y0); wall(B.clip, grow(Q, -0.4), Y0, Y0 + 1.1);
  for (let i = 0; i < 12; i++) { box(B.white, -35 + i * 6.2, 0, 40, 1.1, 5, 1.1); if (i < 7) box(B.white, 33.5, 0, 38 - i * 13, 1.1, 5, 1.1); if (i < 8) box(B.white, -36, 0, 38 - i * 6.6, 1.1, 5, 1.1); }
  // green walls between dark slats, street sides
  for (const [x, w] of [[-14, 9], [-3, 7], [8, 9], [21, 13]]) { box(B.green, x, 6, 40.5, w, 5.6, 0.5); box(B.dark, x + w / 2 + 0.9, 6, 40.5, 1.1, 5.6, 0.4); } for (const [z, d] of [[22, 9], [10, 8], [-1, 9]]) { box(B.green, -36.6, 6, z, 0.5, 5.6, d); box(B.dark, -36.6, 6, z - d / 2 - 0.9, 0.4, 5.6, 1.1); } for (const [z, d] of [[-30, 14], [6, 18]]) box(B.green, 34, 6, z, 0.5, 5.4, d); for (let i = 0; i < 5; i++) { box(B.dark, 34, 6, 20 + i * 4, 0.4, 5.4, 1.5); box(B.dark, 34, 6, -21 + i * 3.6, 0.4, 5.4, 1.3); box(B.dark, -2 + i * 7.6, 6, -42, 2.6, 5.4, 0.4); }
  box(B.pool, 14, Y0, -14, 9, 0.3, 26); greens(B, [[4, 4], [4, -6], [4, -16], [4, -26], [4, -36], [24, 6], [24, -4], [24, -14], [24, -24], [24, -34], [14, -36], [14, 8]], Y0, 1.25, lite);
  // pink street trees, as drawn
  for (const [x, z] of [[-26, 46], [-12, 46], [2, 46], [16, 46], [30, 46], [-42, 26], [-42, 12], [39, 30], [39, 14], [39, -4], [39, -22]] as Pt[]) { box(B.trunk, x, 0, z, 0.3, 3.2, 0.3); greens({ leaf: B.pink, trunk: B.trunk }, [[x, z], [x + 1.2, z - 0.8]], 2.2, 1.35, true); } return assemble(B, M, skyward(H));
}

/* Bungalow East, Fort Lauderdale Beach (Swedroe). Thick white terraces with big round corners, pinched half-way along every side so each home
 * holds its own corner, a round-edged crown on top, and a white base with dark louvres and planters. Front (+z) is Birch Road, to the west;
 * north, toward the side street, at -x. */
export function createBungalowEast({ night = false, lite = false } = {}) {
  const Y0 = 11.6, N = 10, F = 3.35, TOP = Y0 + N * F, H = TOP + 4.4, k = lite ? 2 : 7, M = {
    ...common(night), glass: glazing(night, { top: '#40444a', bottom: '#a98f76', mullion: '#33291f', seed: 1051 }), edge: std({ color: 0xfaf6ef, roughness: 0.5 }), under: std({ color: 0xeee6d9, roughness: 0.65 }), clip: std({ color: 0x9fb3b8, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.35 }), white: std({ color: 0xf6f1e8, roughness: 0.6 }), dark: std({ color: 0x4f4038, roughness: 0.7 }), stone: std({ color: 0xe7ddcc, roughness: 0.8 }),
  };
  const B = buffers('clip', 'white', 'dark', 'stone');
  const shape = (w: number, d: number, i: number, r: number) => soft([[-w, d], [-2.4, d], [0, d - i], [2.4, d], [w, d], [w, 2.4], [w - i, 0], [w, -2.4], [w, -d], [2.4, -d], [0, -d + i], [-2.4, -d], [-w, -d], [-w, -2.4], [-w + i, 0], [-w, 2.4]], [r, 2, 1.4, 2, r, 2, 1.4, 2, r, 2, 1.4, 2, r, 2, 1.4, 2], k);
  const P = shape(14.4, 19, 3.4, 5.4), G = shape(11, 15.4, 1.4, 1.2); wall(B.glass, G, Y0, TOP, { tileW: 9, tileH: F * 8, v0: Y0 });
  // white walls between the windows
  for (const s of [-1, 1]) { for (const z of [-15.2, -9, -1.2, 1.2, 9, 15.2]) box(B.white, s * 11, Y0, z, 0.7, TOP - Y0, Math.abs(z) < 2 ? 1.9 : 1.2); for (const x of [-10.8, -5.6, -1.2, 1.2, 5.6, 10.8]) box(B.white, x, Y0, s * 15.4, Math.abs(x) < 2 ? 1.9 : 1.2, TOP - Y0, 0.7); }
  for (let f = 0; f < N; f += lite && f < N - 2 ? 2 : 1) { const y = Y0 + f * F, q = f === N - 1 ? shape(13.2, 17.6, 3.4, 5.4) : P; sweep(B.edge, q, y - 0.55, [[-0.9, 0], [-0.15, 0.12], [0, 0.4], [0, 0.95], [-0.25, 1.05]]); lid(B.under, grow(q, -0.4), y - 0.55, false); lid(B.deck, grow(q, -0.2), y); wall(B.clip, grow(q, -0.3), y + 0.4, y + 1.15); if (!lite) greens(B, [[-11.4, f % 2 ? 15 : -15], [11.4, f % 2 ? -15 : 15]], y, 0.5, true); }
  sweep(B.edge, shape(13.6, 18, 3, 5.4), TOP - 0.3, [[-0.9, 0], [0, 0.35], [0, 0.95], [-0.25, 1.05]]); lid(B.under, shape(13.2, 17.6, 3, 5.4), TOP - 0.3, false); lid(B.deck, shape(13.4, 17.8, 3, 5.4), TOP + 0.6); wall(B.clip, shape(13, 17.4, 3, 5.2), TOP + 0.6, TOP + 1.8);
  // roof room under a round-edged canopy at the street end
  wall(B.glass, rrect(11, 15, 3, k, 0, 6), TOP + 0.6, H - 0.7, { tileW: 9, tileH: F * 8 }); const C = rrect(18, 23, 7, k + 1, 0, 6); sweep(B.edge, C, H - 0.8, [[-0.9, 0], [0, 0.3], [0, 0.6], [-0.4, 0.8]]); lid(B.under, C, H - 0.8, false); lid(B.roof, grow(C, -0.3), H); box(B.white, 0, TOP + 0.6, -9, 8, 3, 8); greens(B, [[-10, 13], [10, 13], [-10, -10], [10, -12], [-9, 0], [9, 1]], TOP + 0.6, 0.85, lite);
  // base: rounded at the street corner, louvred garage floors, planters round the pool deck
  const Q = soft([[-17, 23], [17, 23], [17, -23], [-17, -23]], [6, 3, 1, 1], k); wall(B.glow, grow(Q, -2.2), 0, 3.6); lid(B.under, Q, 3.6, false); wall(B.white, grow(Q, -0.1), 3.6, Y0 - 0.2); for (const y of [3.4, 7.2, Y0 - 0.9]) sweep(B.edge, grow(Q, 0.35), y, flatEdge(1.1)); lid(B.stone, Q, Y0 - 0.1);
  for (const y of [4.7, 8.5]) { for (const s of [-1, 1]) { for (const z of [-15, -5, 5, 14]) { box(B.dark, s * 17, y, z, 0.35, 2.3, 7.6); if (!lite) for (let i = 0; i < 9; i++) box(B.white, s * 17.2, y, z - 3.6 + i * 0.9, 0.12, 2.3, 0.14); } } for (const x of [-6, 3, 11]) box(B.dark, x, y, 23, 6.4, 2.3, 0.35); for (const x of [-10, 0, 10]) box(B.dark, x, y, -23, 7.6, 2.3, 0.35); }
  for (const [x, z] of [[-14, 19], [-15.5, 0], [-15.5, -14], [15.5, 14], [15.5, 0], [0, 21.8], [9, 21.8]] as Pt[]) box(B.white, x, 0, z, 1.1, 3.6, 1.1); wall(B.clip, grow(Q, -0.4), Y0, Y0 + 1.1);
  greens(B, [...Array.from({ length: 6 }, (_, i) => [-16, 14 - i * 7] as Pt), ...Array.from({ length: 6 }, (_, i) => [16, 16 - i * 7] as Pt), [-8, 22], [0, 22], [8, 22]], Y0, 0.6, true); greens(B, [...Array.from({ length: 8 }, (_, i) => [-21.5, 24 - i * 6.6] as Pt), ...Array.from({ length: 6 }, (_, i) => [-13 + i * 5.6, 27.5] as Pt), [21, 18], [21, 4], [21, -12]], 0, 1.3, lite); if (!lite) for (let i = 0; i < 6; i++) palm(B.leaf, B.trunk, i % 2 ? -21 : -12 + i * 5, 0, i % 2 ? 22 - i * 7 : 28.5, 8 + (i % 3), i); return assemble(B, M, skyward(H));
}
