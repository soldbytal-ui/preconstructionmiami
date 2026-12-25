// @ts-nocheck
// Fifteenth batch of hand-built towers: Shore Club, Raleigh, The Perigon, Aman and Ritz-Carlton South Beach, all on the Miami Beach sand.
// Worked out from the developers' published renderings; storeys and heights come from our listing data.
// Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { rrect, grow, wall, lid, sweep, beam, box, palm, assemble, type Pt } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { flatEdge, greens } from './heroBatch3';
import { buffers, slats } from './heroBatch5';
import { floor, join } from './heroBatch13';
import { clip, soft } from './heroBatch14';

/* Shore Club Private Collection (Robert A.M. Stern Architects). Cream decks with full round ends in three stacks, each a little wider or
 * narrower than the one below; plastered walls with upright windows in the middle of the long sides, open glass at the ocean end; two
 * floors lower at the back, and a colonnaded roof house. Front (+z) is the long south side; the ocean is at +x. */
export function createShoreClub({ night = false, lite = false } = {}) {
  const H = 60.6, Y0 = 7, N = 17, F = 2.9, TOP = Y0 + N * F, k = lite ? 2 : 7, M = {
    ...common(night), glass: glazing(night, { top: '#5b86a8', bottom: '#b4c3c6', mullion: '#ece4d7', seed: 851 }, { roughness: 0.1, metalness: 0.45 }), edge: std({ color: 0xf3ebde, roughness: 0.5 }), under: std({ color: 0xdccbb4, roughness: 0.7 }), clip: clip(), cream: std({ color: 0xefe6d8, roughness: 0.6 }), dark: std({ color: 0x6f8797, roughness: 0.25, metalness: 0.3 }),
  };
  const B = buffers('clip', 'cream', 'dark'), LOW = N - 3;
  const plan = (g: number, cut: boolean): Pt[] => soft(([[cut ? -21 : -31, 9], [cut ? -14 : -23, 12.6], [-12, 10.2], [3, 10], [13, 13], [25, 13.4], [32 + g, 5], [31.5 + g, -6], [24, -13.4], [10, -12.6], [-6, -10], [cut ? -14 : -22, -12.4], [cut ? -21 : -31, -7]] as Pt[]).map(([x, z]) => [x, z + Math.sign(z) * g * 0.5] as Pt), [6, 6, 5, 6, 7, 8, 9, 9, 8, 6, 5, 6, 6], k);
  const tier = (f) => (f < 5 ? 0.9 : f < 11 ? 0 : -1.2);
  for (const [a, b, cut] of [[0, LOW, false], [LOW, N, true]] as [number, number, boolean][]) { const G = grow(plan(-0.6, cut), -2.5); wall(B.glass, G, Y0 + a * F, Y0 + b * F, { tileW: 13, tileH: F * 8, v0: Y0 }); }
  for (let f = 0; f <= N; f += lite && f < N - 1 ? 2 : 1) { const P = plan(tier(f) + (f === 5 || f === 11 ? 1.3 : 0), f > LOW); floor(B, P, P, Y0 + f * F, lite); if (f === 5 || f === 11 || f === N) sweep(B.edge, grow(P, 0.05), Y0 + f * F - 0.5, flatEdge(1.2)); }
  lid(B.deck, plan(-0.6, false), Y0 + LOW * F + 0.4); greens(B, [[-28, 6], [-28, 0], [-28, -5]], Y0 + LOW * F + 0.4, 0.6, true);
  // plastered middle of each long side: piers and floor bands with dark upright windows between them
  for (const s of [1, -1]) { box(B.dark, -4.5, Y0, s * 9.3, 17, N * F, 0.6); for (let i = 0; i <= 5; i++) box(B.cream, -13 + i * 3.4, Y0, s * 9.7, i % 5 ? 1.25 : 1.9, N * F, 0.9); for (let f = 0; f <= N; f += lite ? 2 : 1) box(B.cream, -4.5, Y0 + f * F - 0.4, s * 9.72, 18, 0.75, 0.86); }
  // round columns under the lifted decks
  const base = grow(plan(0, false), -5); wall(B.glow, base, 0, Y0 - 0.6); lid(B.cream, plan(0.9, false), Y0 - 0.7, false); sweep(B.cream, plan(0.9, false), Y0 - 0.9, flatEdge(0.9)); for (const [x, z] of [[-26, 8], [-14, 8], [-2, 8], [10, 9], [21, 10], [28, 3], [28, -5], [21, -10], [10, -9], [-2, -8], [-14, -8], [-26, -7]]) wall(B.cream, rrect(1.6, 1.6, 0.7, 2, x, z), 0, Y0 - 0.6);
  // roof house behind a ring of short columns
  const R = soft([[-11, 7.5], [4, 7.4], [16, 9.2], [25, 5], [25, -5], [16, -9.2], [4, -7.4], [-11, -7.5]], [6, 5, 6, 8, 8, 6, 5, 6], k); wall(B.glass, grow(R, -2.6), TOP, TOP + 3.3, { tileW: 9, tileH: F * 8, v0: Y0 }); for (let i = 0; i < R.length; i += lite ? 3 : 5) box(B.cream, R[i][0] * 0.93, TOP, R[i][1] * 0.9, 0.8, 3.4, 0.8); lid(B.under, R, TOP + 3.3, false); sweep(B.edge, R, TOP + 3.3, flatEdge(0.95)); lid(B.roof, R, TOP + 4.2); lid(B.cream, grow(R, -4), H);
  sweep(B.cream, grow(R, -4), TOP + 4.1, flatEdge(H - TOP - 4.1));
  greens(B, Array.from({ length: 14 }, (_, i) => [-34 + i * 5.2, 18] as Pt), 0, 1.1, lite); if (!lite) for (let i = 0; i < 14; i++) palm(B.leaf, B.trunk, -34 + i * 5.4, 0, i % 2 ? 20 : -19, 7 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* The Raleigh, Rosewood Residences (Peter Marino). Two white bays of balconies with black rails toward the ocean, the north one taller
 * under an open white frame, split by a white upright; the decks step out below the ninth floor. The north side is flush blue glass in a
 * thin white grid, cut by one dark recess. Front (+z) is the ocean, to the east; north at +x. */
export function createRaleigh({ night = false, lite = false } = {}) {
  const H = 60, Y0 = 4.8, N = 16, F = 3.1, TOP = Y0 + N * F, L = N - 2, M = {
    ...common(night), glass: glazing(night, { top: '#46545f', bottom: '#8d9a9f', mullion: '#2b2e31', seed: 861 }), blue: glazing(night, { top: '#3f80b4', bottom: '#a4c8df', mullion: '#e8edf0', seed: 862 }, { roughness: 0.08, metalness: 0.55 }), edge: std({ color: 0xf5f4f0, roughness: 0.45 }), under: std({ color: 0xe0ddd6, roughness: 0.7 }), clip: clip(), white: std({ color: 0xf2f1ed, roughness: 0.5 }), black: std({ color: 0x24282b, roughness: 0.45, metalness: 0.4 }),
  };
  const B = buffers('blue', 'clip', 'white', 'black');
  // cores: south bay lower, north bay taller
  wall(B.glass, rrect(14.4, 41, 0.1, 1, -7.4, -0.5), 0.5, Y0 + L * F, { tileW: 11, tileH: F * 8, v0: Y0 }); wall(B.blue, rrect(14, 41, 0.1, 1, 6.6, -0.5), 0.5, TOP, { tileW: 9, tileH: F * 8, v0: Y0 });
  wall(B.glass, rrect(12.6, 1.6, 0.1, 1, 6.4, 19.6), 0.5, TOP, { tileW: 11, tileH: F * 8, v0: Y0 });
  for (let f = 0; f <= N; f += lite ? 2 : 1) { const y = Y0 + f * F, out = f < 9 ? 1.5 : 0;
    const bay = (a, b, z0, z1) => { const P = rrect(b - a, z1 - z0, 0.25, 1, (a + b) / 2, (z0 + z1) / 2); sweep(B.edge, P, y - 0.25, flatEdge(lite ? 0.75 : 0.55)); lid(B.edge, P, y + (lite ? 0.5 : 0.3)); lid(B.under, P, y - 0.25, false); if (f < N) { wall(B.clip, grow(P, -0.15), y + 0.3, y + 1.25); if (!lite) sweep(B.black, grow(P, -0.08), y + 1.22, flatEdge(0.16)); } };
    if (f <= L) { bay(-14.8 - (f < 9 ? 1.4 : 0), -1.2, 14, 21.6 + out); bay(-14.8 - (f < 9 ? 1.4 : 0), -1.2, -23.6, -15); } bay(0.4, 13.6, 14, 23 + out); bay(0.4, 14.6, -23.6, -13);
    // white grid lines across the flush sides
    if (f <= L) box(B.white, -14.7, y - 0.2, -0.5, 0.5, 0.4, 30); box(B.white, 13.7, y - 0.2, 5.4, 0.5, 0.45, 18); box(B.white, 13.7, y - 0.2, -9.5, 0.5, 0.45, 8); }
  box(B.black, 13.5, Y0, -4.6, 0.5, N * F - 5, 2.6); box(B.white, 13.8, Y0, -6.1, 0.7, N * F, 0.5); box(B.white, 13.8, Y0, -3.1, 0.7, N * F, 0.5); for (const z of [14.2, 9.6, 5.2, 0.8, -13]) box(B.white, 13.8, Y0, z, 0.6, N * F, 0.4); for (const z of [-12, -5, 2, 9, 14]) box(B.white, -14.8, Y0, z, 0.5, L * F, 0.4);
  // the white upright between the bays, from base to roof
  box(B.white, -0.5, 0, 20.6, 1.5, TOP + 1, 7.6); box(B.white, -0.5, 0, -21.5, 1.5, TOP + 1, 5);
  // low roof, then the open frame over the tall bay
  const y = Y0 + L * F; greens(B, [[-12, 18], [-8, 19], [-4, 18], [-12, 0], [-12, -12]], y + 0.5, 0.6, true); box(B.white, -6, y + 0.3, -4, 9, 3, 18); lid(B.roof, rrect(14, 40, 0.1, 1, 6.6, -1), TOP + 0.3); box(B.white, 5.5, TOP, -7, 8, 3.8, 14);
  for (const [x, z] of [[0.6, 22.6], [13.2, 22.6], [13.2, 9], [13.2, -5], [0.6, -5]]) box(B.white, x, TOP, z, 0.8, H - TOP, 0.8); for (const [a, b] of [[[0.6, 22.6], [13.2, 22.6]], [[13.2, 22.6], [13.2, -5]], [[13.2, -5], [0.6, -5]], [[0.6, -5], [0.6, 22.6]]]) beam(B.white, [a[0], H - 0.4, a[1]], [b[0], H - 0.4, b[1]], 0.8, 0.8, [0, 1, 0]);
  const base = rrect(33, 52, 1, 1, -0.5, 0); wall(B.glow, grow(base, -3.5), 0, Y0 - 0.4); sweep(B.white, base, Y0 - 0.8, flatEdge(0.6)); lid(B.deck, base, Y0 - 0.25); lid(B.under, base, Y0 - 0.8, false); box(B.pool, -4, 0.1, 38, 9, 0.4, 16);
  greens(B, [[-17, 30], [-10, 31], [0, 31], [8, 31], [16, 30], [18, 18], [18, 6], [18, -6], [18, -18], [-19, 16], [-19, 2], [-19, -14]], 0, 1.2, lite); if (!lite) for (let i = 0; i < 12; i++) palm(B.leaf, B.trunk, i < 7 ? -18 + i * 6 : 21, 0, i < 7 ? 33 : -20 + (i - 7) * 11, 7 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* The Perigon (OMA / Jason Long). Seven slim towers merged side by side and fanned out, so their fronts turn from the bay round to the
 * ocean; every other one has round corners. Beige walls show between them, the tops step up to the middle and the whole stands on
 * columns. Front (+z) is the south; the ocean is at +x. */
export function createPerigon({ night = false, lite = false } = {}) {
  const H = 60.5, Y0 = 8.4, F = 3, k = lite ? 2 : 5, M = {
    ...common(night), glass: glazing(night, { top: '#7d8c93', bottom: '#d8c9a8', mullion: '#efe7d8', seed: 871 }), edge: std({ color: 0xf4eee2, roughness: 0.45 }), under: std({ color: 0xd9c6a6, roughness: 0.7 }), clip: clip(), stone: std({ color: 0xb8a78d, roughness: 0.8 }), white: std({ color: 0xf0e9db, roughness: 0.6 }),
  };
  const B = buffers('clip', 'stone', 'white'), n = [12, 14, 15, 16, 15, 14, 12];
  for (let i = 0; i < 7; i++) { const t = i - 3, a = t * 0.13, C = buffers('clip', 'stone', 'white'), w = 13.4, d = 34 - Math.abs(t) * 2.2, round = i % 2 === 0, P = rrect(w, d, round ? 3.6 : 0.4, round ? k : 1), G = grow(P, -1.9), T = Y0 + n[i] * F;
    wall(C.glass, G, Y0, T, { tileW: 11, tileH: F * 8, v0: Y0 }); for (let f = 0; f <= n[i]; f += lite ? 2 : 1) floor(C, P, G, Y0 + f * F, lite); if (n[i] % 2 && lite) floor(C, P, G, T, lite);
    if (!lite) for (let f = 1; f < n[i]; f += 2) greens(C, [[(f % 3) * 3 - 3, d / 2 - 0.7], [3 - (f % 4) * 2, -d / 2 + 0.7]], Y0 + f * F + 0.3, 0.32, true);
    greens(C, [[-4, d / 2 - 1.6], [0, d / 2 - 1.4], [4, d / 2 - 1.6], [-4, 1.6 - d / 2], [4, 1.6 - d / 2]], T + 0.4, 0.5, true);
    for (const x of [-4.4, 4.4]) for (const z of [d / 2 - 2.6, 2.6 - d / 2]) wall(C.white, rrect(1.3, 1.3, 0.6, lite ? 1 : 2, x, z), 0, Y0);
    lid(C.under, P, Y0 - 0.5, false); join(B, C, a, t * 12.7, -Math.abs(t) * 2.6);
  }
  // beige walls in the seams, front and back
  for (let i = 0; i < 6; i++) { const t = i - 2.5, z = -Math.abs(t) * 2.6, C = buffers('stone'), top = Y0 + Math.min(n[i], n[i + 1]) * F + 1.6; box(C.stone, 0, Y0 - 0.4, 0, 1.7, top - Y0, 35 - Math.abs(t) * 2.2); join(B, C, t * 0.13, t * 12.7, z); }
  // canopies over the three middle towers
  for (const [t, a] of [[0, 0], [-1, -0.13], [1, 0.13]]) { const C = buffers('white'), T = Y0 + n[t + 3] * F, w = t ? 13 : 17; wall(C.glass, rrect(8, 16, 0.3, 1), T, T + 3); for (const x of [-w / 2 + 1, w / 2 - 1]) for (const z of [14, -14]) box(C.white, x, T, z, 0.6, 3.1, 0.6); const R = rrect(w, 33, 0.3, 1); sweep(C.edge, R, T + 3, flatEdge(0.5)); lid(C.roof, R, T + 3.5); lid(C.under, R, T + 3, false); join(B, C, a, t * 12.7, -Math.abs(t) * 2.6); }
  wall(B.glow, rrect(66, 18, 2, 1, 0, -4), 0, Y0 - 0.5); box(B.pool, 62, 0.2, 9, 11, 0.4, 20); lid(B.deck, rrect(30, 34, 3, 1, 63, 5), 0.25); for (let i = 0; i < 5; i++) box(B.white, 50.5, 0.2, -4 + i * 5, 3.4, 2.8, 3.8);
  greens(B, [...Array.from({ length: 15 }, (_, i) => [-46 + i * 6, 22 - Math.abs(i - 7) * 0.5] as Pt), ...Array.from({ length: 12 }, (_, i) => [-42 + i * 7.6, -26] as Pt)], 0, 1.4, lite); if (!lite) for (let i = 0; i < 16; i++) palm(B.leaf, B.trunk, i < 9 ? -46 + i * 11 : 46 + (i % 3) * 13, 0, i < 9 ? 26 : -14 + (i - 9) * 7, 7 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* Aman Miami Beach (Kengo Kuma). Thin folded decks that zigzag round an angular plan, deeper near the top, over pale screens and glass;
 * the first deck floats on columns above the garden and a small wide-brimmed roof tops it. The old Versailles hotel beside it stays and
 * is not drawn. Front (+z) is the north; the ocean is at -x. */
export function createAman({ night = false, lite = false } = {}) {
  const H = 62, Y0 = 9, N = 16, F = 3, TOP = Y0 + N * F, M = {
    ...common(night), glass: glazing(night, { top: '#5c6b74', bottom: '#b9beb9', mullion: '#e8e4dc', seed: 881 }), edge: std({ color: 0xf1ece3, roughness: 0.45 }), under: std({ color: 0xd8c0a0, roughness: 0.65 }), clip: clip(), screen: std({ color: 0xe9e6e0, roughness: 0.55 }), wood: std({ color: 0xb48f67, roughness: 0.7 }),
  };
  const B = buffers('clip', 'screen', 'wood'), V: Pt[] = [[-22, 9], [-15, 14.8], [-6, 13], [3, 15.6], [12, 13.4], [20, 14.4], [23.4, 6], [21, -2], [23, -10], [14, -15], [5, -13], [-5, -15.4], [-15, -13], [-22.6, -8], [-20.6, 1]];
  const plan = (f): Pt[] => soft(V.map(([x, z], i) => { const up = f > N - 5 ? 0.06 * (f - N + 5) * (i % 2 ? 1 : 0.35) : 0, s = 1 + 0.018 * Math.sin(f * 1.7 + i * 2.4) + up * 0.45 - (f < 1 ? 0.06 : 0); return [x * s, z * s] as Pt; }), 1.4, lite ? 1 : 3), body = grow(soft(V, 1, 1), -2.7);
  wall(B.glass, body, Y0, TOP, { tileW: 11, tileH: F * 8, v0: Y0 }); for (let f = 0; f <= N; f += lite ? 2 : 1) { const P = plan(f); floor(B, P, body, Y0 + f * F, lite); lid(B.under, grow(P, -0.12), Y0 + f * F - 0.26, false);
    if (!lite && f < N) greens(B, [P[(f * 7) % P.length], P[(f * 7 + 13) % P.length]].map(([x, z]) => [x * 0.94, z * 0.94] as Pt), Y0 + f * F + 0.3, 0.38, true); }
  // full-height pale screens in the folds
  for (const i of [1, 3, 5, 8, 10, 12]) { const [x, z] = V[i], q = 0.862; beam(B.screen, [x * q, Y0, z * (q - 0.02)], [x * q, TOP, z * (q - 0.02)], 3, 0.5, [0, 0, 1]); }
  // underside bowl, columns and garden room
  const low = grow(plan(0), -3); lid(B.under, low, Y0 - 1.9, false); sweep(B.edge, low, Y0 - 1.9, flatEdge(1.7)); wall(B.wood, rrect(20, 12, 2, lite ? 1 : 3), 0, Y0 - 1.9); for (const [x, z] of [[-15, 8], [-4, 9], [7, 10], [16, 7], [16, -7], [5, -9], [-6, -10], [-15, -7]]) box(B.screen, x, 0, z, 1.3, Y0 - 1.8, 1.3);
  // roof: set-back room under a wide brim
  greens(B, V.map(([x, z]) => [x * 0.93, z * 0.93] as Pt), TOP + 0.4, 0.6, true); const R = soft([[-15, 6], [-8, 9.6], [2, 8.4], [12, 9.6], [16, 0], [12, -9.6], [0, -8.4], [-10, -9.6]], 1.4, lite ? 1 : 3); wall(B.screen, grow(R, -2.6), TOP, TOP + 2.8); sweep(B.edge, R, TOP + 2.8, flatEdge(0.5)); lid(B.under, R, TOP + 2.8, false); lid(B.roof, R, TOP + 3.3); box(B.screen, 0, TOP + 3.3, 0, 13, H - TOP - 3.3, 7);
  greens(B, Array.from({ length: 22 }, (_, i) => { const t = (i / 22) * Math.PI * 2; return [Math.cos(t) * 29, Math.sin(t) * 21] as Pt; }), 0, 1.3, lite); if (!lite) for (let i = 0; i < 12; i++) { const t = (i / 12) * Math.PI * 2; palm(B.leaf, B.trunk, Math.cos(t) * 31, 0, Math.sin(t) * 23, 7 + (i % 4), i); } return assemble(B, M, skyward(H));
}

/* Ritz-Carlton Residences South Beach (Kobi Karp). A long white slab above the old hotels: balconies with blue glass rails on the west
 * half of the south side, a flush grid of glass on the east half, round-ended balconies toward the ocean, and a ribbed white roof drum
 * with planting. Front (+z) is the south; the ocean is at +x. */
export function createRitzSouthBeach({ night = false, lite = false } = {}) {
  const H = 54, Y0 = 13, N = 11, F = 3.3, TOP = Y0 + N * F, k = lite ? 2 : 6, M = {
    ...common(night), glass: glazing(night, { top: '#4b9ac4', bottom: '#a9d2e2', mullion: '#eef1f0', seed: 891 }, { roughness: 0.08, metalness: 0.5 }), edge: std({ color: 0xf6f3ee, roughness: 0.45 }), under: std({ color: 0xe6ddd2, roughness: 0.7 }), clip: std({ color: 0x9fd3e6, roughness: 0.08, metalness: 0.25, transparent: true, opacity: 0.5 }), white: std({ color: 0xf4f0ea, roughness: 0.5 }), dark: std({ color: 0x59656c, roughness: 0.4, metalness: 0.3 }),
  };
  const B = buffers('clip', 'white', 'dark'), body = rrect(46, 17, 0.3, 1, -2, 0); wall(B.glass, body, Y0, TOP, { tileW: 9, tileH: F * 8, v0: Y0 });
  const west = rrect(26, 22.4, 1.4, lite ? 1 : 3, -13, 0), east = soft([[16, 9.6], [22, 11.4], [28, 6], [28, -6], [22, -11.4], [16, -9.6]], [0.5, 4, 5, 5, 4, 0.5], k);
  for (let f = 0; f <= N; f += lite ? 2 : 1) { const y = Y0 + f * F; floor(B, west, body, y, lite); floor(B, east, body, y, lite); if (lite && f < N) for (const P of [west, east]) wall(B.clip, grow(P, -0.3), y + 0.5, y + 1.5); for (const s of [1, -1]) box(B.white, 8, y - 0.2, s * 8.9, 16.4, 0.45, 0.8); if (!lite && f < N) greens(B, [[-22 + ((f * 7) % 18), 9.8], [24, f % 2 ? 8 : -7]], y + 0.3, 0.36, true); }
  for (const s of [1, -1]) for (const x of [0.4, 5.6, 10.8, 16]) box(B.white, x, Y0 - 1, s * 9, x === 0.4 ? 1 : 0.6, N * F + 1, 0.9);
  const cap = rrect(53, 21.6, 6, k, 0.8, 0); sweep(B.edge, cap, TOP - 0.3, flatEdge(1.1)); lid(B.deck, cap, TOP + 0.8); lid(B.under, cap, TOP - 0.3, false); wall(B.clip, grow(cap, -0.3), TOP + 0.8, TOP + 1.9);
  const D = rrect(28, 11, 4.6, k, -4, -1); wall(B.white, grow(D, -0.3), TOP + 0.8, H - 0.3); if (!lite) slats(B, D, TOP + 1.8, () => H, 0.9, 0.35, () => 'white'); lid(B.roof, grow(D, -0.3), H - 0.3); greens(B, [[-12, 6], [-6, 6], [0, 6], [6, 6], [18, 7], [22, 3], [22, -4], [-22, 8]], TOP + 0.8, 0.8, lite);
  // white-framed base with dark glazing and a terrace
  const P1 = rrect(54, 24, 0.8, 1, -1, 0), P2 = rrect(60, 28, 0.8, 1, 1, 0); wall(B.dark, grow(P1, -1.2), 7, Y0 - 0.6); sweep(B.white, P1, Y0 - 1.6, flatEdge(1.5)); lid(B.deck, P1, Y0 - 0.15); lid(B.under, P1, Y0 - 1.6, false); for (let i = 0; i < 9; i++) for (const s of [1, -1]) box(B.white, -27 + i * 6.5, 7, s * 11.5, 0.9, 5, 0.9);
  wall(B.glow, grow(P2, -2), 0, 6); sweep(B.white, P2, 6, flatEdge(1.3)); lid(B.deck, P2, 7.2); lid(B.under, P2, 6, false); sweep(B.white, grow(P2, -0.6), 2.9, flatEdge(0.5)); for (let i = 0; i < 11; i++) for (const s of [1, -1]) box(B.white, -28 + i * 5.8, 0, s * 13.4, 0.6, 6.2, 0.6);
  greens(B, Array.from({ length: 12 }, (_, i) => [-27 + i * 5, 17] as Pt), 0, 1.2, lite); greens(B, [[-22, 12.8], [-14, 12.8], [6, 12.8], [16, 12.8], [28, 6], [28, -6]], 7.2, 0.6, true); if (!lite) for (let i = 0; i < 10; i++) palm(B.leaf, B.trunk, -27 + i * 6.2, 0, 19, 7 + (i % 4), i); return assemble(B, M, skyward(H));
}
