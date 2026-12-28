// @ts-nocheck
// Twenty-second batch of hand-built towers: E11EVEN, Five Park, Una, Viceroy Brickell, 501 First and 1250 West Avenue.
// Worked out from the developers' published pictures, press photographs of the finished or rising buildings and an aerial photo that also
// gives where each tower stands on its lot. Sides no picture shows are our reading. Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { rrect, grow, wall, lid, ring, sweep, beam, box, palm, shrub, assemble, ccw, type Pt } from './heroSurface';
import { std, common, glazing, sheet, skyward } from './heroFive';
import { flatEdge, floors, round } from './heroBatch3';
import { buffers, slats } from './heroBatch5';
import { rect, corners, dense, posts, tree, pave, PAVE } from './heroBatch21';

/** Turns metres east and north of the listing point into the model's own x and z, for a front that faces `bearing`. */
const local = (bearing: number) => { const r = (bearing * Math.PI) / 180, s = Math.sin(r), c = Math.cos(r); return (e: number, n: number): Pt => [-e * c + n * s, e * s + n * c]; };
const shift = (P: Pt[], dx: number, dz: number): Pt[] => P.map(([x, z]) => [x + dx, z + dz] as Pt);

/* E11EVEN Hotel & Residences, Park West (Sieger Suarez). A dark glass slab between broad concrete piers: a blank concrete wall wraps the front
 * corner from the base to above the roof, the name glows on a pale panel at the top, and the tower's back corner leans out over a terrace above a
 * pale base of screens and tall lit glass. Front (+z) is the west end with the name; its sister tower stands to the north, at -x. */
export function createEleven({ night = false, lite = false } = {}) {
  const H = 215.2, POD = 38.1, X = 15, z0 = -19.5, z1 = 19.5, F = 3.12, TOP = H - 5.6, M = {
    ...common(night), glass: glazing(night, { top: '#232b38', bottom: '#4d5a6b', mullion: '#6b6c6a', lit: night ? 0.45 : 0.05, seed: 2201 }), stone: std({ color: 0xaaa79f, roughness: 0.85 }), pale: std({ color: 0xd9cfba, roughness: 0.75 }), joint: std({ color: 0x8b8982, roughness: 0.9 }), slab: std({ color: 0xbdbbb4, roughness: 0.7 }), letters: std({ color: 0xfff6e0, emissive: 0xffe9b8, emissiveIntensity: night ? 1.6 : 0.35 }), screen: std({ color: 0xc9c4b8, roughness: 0.8 }), pave: PAVE(),
  };
  const B = buffers('stone', 'pale', 'joint', 'slab', 'letters', 'screen', 'pave');
  wall(B.glass, rect(-X, X, z0, z1), POD, TOP, { tileW: 11, tileH: F * 8, v0: POD }); lid(B.roof, rect(-X, X, z0, z1), TOP);
  // front: three bays between concrete piers, a pale panel with the name
  for (const [x, w] of [[-X + 0.6, 1.2], [-5, 1], [5, 1], [X - 0.6, 1.2]]) box(B.stone, x, 0, z1 + 0.1, w, TOP, 0.9); if (!lite) for (const x of [-10, 0, 10]) box(B.stone, x, POD, z1, 0.4, TOP - POD, 0.4);
  box(B.pale, 0, TOP - 2, z1 + 0.05, 2 * X, H - TOP + 1.2, 1); box(B.stone, 0, H - 1.1, z1 + 0.1, 2 * X + 0.4, 1.1, 1.3);
  const bar = (x0: number, y0: number, x1: number, y1: number) => beam(B.letters, [x0, H - 5.4 + y0, z1 + 0.7], [x1, H - 5.4 + y1, z1 + 0.7], 0.4, 0.25, [1, 0, 0]), flat = (x: number, y: number) => box(B.letters, x + 0.75, H - 5.4 + y, z1 + 0.7, 1.5, 0.4, 0.25);
  [...'E11EVEN'].forEach((c, i) => { const x = -9.6 + i * 2.9; if (c === 'V') { bar(x, 3.4, x + 0.9, 0); bar(x + 1.8, 3.4, x + 0.9, 0); return; } bar(x + (c === '1' ? 0.7 : 0), 0, x + (c === '1' ? 0.7 : 0), 3.4); if (c === 'E') for (const y of [0, 1.5, 3]) flat(x, y); if (c === 'N') { bar(x + 1.7, 0, x + 1.7, 3.4); bar(x, 3.4, x + 1.7, 0); } });
  // the blank concrete wall round the front corner, taller than the roof
  box(B.stone, X + 0.25, 0, z1 - 5.6, 1, H + 1.4, 12.2); box(B.stone, X - 5, TOP, z1 - 5.6, 10, H - TOP - 1.5, 10); if (!lite) for (let y = 4; y < H; y += 4.2) box(B.joint, X + 0.77, y, z1 - 5.6, 0.03, 0.09, 12.2); if (!lite) box(B.joint, X + 0.77, 0, z1 - 5.6, 0.03, H, 0.09);
  // sides and back: piers, floor lines, and balconies toward the back
  for (const z of [7.2, 0, -7.4, z0 + 0.5]) { box(B.stone, X, z < -8 ? POD : 0, z, 0.9, TOP - (z < -8 ? POD : 0), 0.9); box(B.stone, -X, 0, z, 0.9, TOP, 0.9); } box(B.stone, -X, 0, z1 - 1, 0.9, TOP, 2.6); for (const x of [-X + 0.6, -5, 5, X - 0.6]) box(B.stone, x, 0, z0, 1, TOP, 0.9);
  for (let y = POD, i = 0; y < TOP - 1; y += F * (lite ? 2 : 1), i++) { for (const s of [1, -1]) { box(B.slab, s * (X + 0.7), y, -13.4, 2.2, 0.35, 11.4); if (!lite) box(B.rail, s * (X + 1.75), y + 0.35, -13.4, 0.06, 1.1, 11.4); } box(B.slab, 0, y, z0 - 0.7, 29, 0.35, 2.2); if (!lite) { box(B.rail, 0, y + 0.35, z0 - 1.75, 29, 1.1, 0.06); box(B.joint, 0, y, z1 + 0.05, 29, 0.28, 0.2); box(B.joint, X + 0.05, y, 0.4, 0.2, 0.28, 14.6); } }
  for (const [x0, x1, y] of [[-9.6, -5.2, 168], [-4.6, 4.6, 186]]) for (let k = 0; k < 2; k++) box(B.slab, (x0 + x1) / 2, y + k * F, z1 + 1, x1 - x0, 0.45, 2.4);
  // the lean at the bottom of the back corner: an upside-down wedge over the terrace
  for (let k = 0; k < 6; k++) { const t = k / 6, w = 5.6 * (1 - t) ** 1; box(B.stone, X + 0.6 + (5.6 - w) * 0.1, POD + k * 2.1, -13.2 + t * 1.6, 1.2 + w * 0, 2.15, 12.2 - t * 6); }
  lid(B.deck, rect(X - 2, X + 9, z0 - 2, 6), POD + 0.05); for (let i = 0; i < 5; i++) palm(B.leaf, B.trunk, X + 5.5, POD, 3 - i * 4.6, 6, i);
  // base: screens over tall lit glass
  const P = rect(-20.5, X + 9.5, z0 - 2.4, z1 - 1); wall(B.screen, grow(P, -0.3), 12, POD); slats(B, dense(P, 2), 12, () => POD, lite ? 3.4 : 1.7, 0.45, () => 'pale'); if (!lite) posts(B.pale, P, 12, POD, 2.6, 0.3, 0.4); wall(B.glow, grow(P, -1.6), 0, 11.6); lid(B.pale, P, 11.8, false); lid(B.deck, P, POD); sweep(B.pale, P, POD - 0.4, flatEdge(1.3)); posts(B.stone, grow(P, -0.5), 0, 12, 7.2, 1, 1);
  wall(B.glass, rect(-X, X, 0, z1 - 0.1), 7, POD, { tileW: 11, tileH: 30, v0: 7 }); box(B.pale, 0, 6.2, z1 + 2, 26, 0.7, 5); box(B.pool, -17.8, POD, 0, 3.4, 0.35, 22);
  pave(B, -27, 30, -26, 29); for (let i = 0; i < (lite ? 5 : 12); i++) { palm(B.leaf, B.trunk, -23 + i * (lite ? 11 : 4.4), 0, 25.5, 8 + (i % 3), i); if (!lite) { shrub(B.leaf, -22 + i * 4.4, 0, 24, 0.9, i); palm(B.leaf, B.trunk, 27, 0, 18 - i * 3.6, 8 + (i % 2), i + 4); } }
  return assemble(B, M, skyward(H));
}

/* Five Park, Miami Beach (Arquitectonica). An oval of bronze-grey glass ringed by a thin white line at every floor, with an open white ring on columns
 * round the roof terrace, rising from the north end of a planted, curving podium with pools. Front (+z) looks south-west over the pools. */
export function createFivePark({ night = false, lite = false } = {}) {
  const H = 153.6, POD = 21, N = 43, TOP = H - 7.2, F = (TOP - POD) / N, at = local(231), [cx, cz] = at(5, 20), n = lite ? 26 : 56, M = {
    ...common(night), glass: glazing(night, { top: '#3f4b54', bottom: '#8d9a9c', mullion: '#c9cfcd', seed: 2211 }), edge: std({ color: 0xf2f2ee, roughness: 0.5 }), under: std({ color: 0xd2d2cc, roughness: 0.8 }), pave: PAVE(),
  };
  const B = buffers('pave'), E = shift(round(26.5, 17.5, 2.15, n), cx, cz), prof: Pt[] = [[-0.35, 0], [0, 0.08], [0, 0.42], [-0.35, 0.5]];
  floors(B, { plan: () => E, y0: POD, y1: TOP, F, lite, back: 1.5, prof, tileW: 13 }); sweep(B.edge, grow(E, 0.5), TOP - 0.4, flatEdge(1.5)); lid(B.deck, E, TOP + 0.4);
  // roof ring on columns round set-back rooms
  const top = grow(E, 0.4); wall(B.glass, grow(E, -6), TOP, H - 2.4, { tileW: 13, tileH: 26, v0: TOP }); lid(B.roof, grow(E, -5.5), H - 2.4); posts(B.edge, grow(E, -0.9), TOP, H - 1, lite ? 13 : 6.4, 0.7, 0.7); ring(B.edge, grow(E, -3.4), top, H, true); ring(B.edge, grow(E, -3.4), top, H - 1.1, false); sweep(B.edge, top, H - 1.1, flatEdge(1.1)); wall(B.edge, ccw(grow(E, -3.4)), H - 1.1, H); box(B.edge, cx, H - 2.4, cz, 17, 3.6, 9); wall(B.rail, grow(E, -0.2), TOP + 1, TOP + 2.2);
  // podium: a long rounded block laid out north to south
  const Q = ccw(dense(rrect(66, 106, 26, lite ? 4 : 9), lite ? 12 : 5).map(([x, z]) => at(x - 1, -z - 1))); wall(B.glow, grow(Q, -4), 0, 5); for (let i = 0; i < 4; i++) { const P = grow(Q, [0, -1.4, 0.4, -0.8][i]), y = 5.2 + i * 4.6; if (i < 3) wall(B.glass, grow(P, -2.4), y, y + 4.6, { tileW: 9, tileH: 36, v0: y }); sweep(B.edge, P, y - 0.5, [[-0.6, 0], [0, 0.2], [0.05, 1.5], [-0.5, 1.7]]); ring(B.under, grow(P, -4), grow(P, -0.5), y - 0.48, false); ring(B.edge, grow(P, -4), grow(P, -0.4), y + 1, true); if (!lite) for (let k = 0; k < P.length; k += 2) shrub(B.leaf, P[k][0] * 0.975, y + 1, P[k][1] * 0.975, 0.9, k + i); }
  const DK = 20; lid(B.deck, grow(Q, -0.4), DK); wall(B.glass, grow(E, -1.5), DK, POD, { tileW: 13, tileH: 26, v0: DK }); const pool = (e, no, w, d) => { const P = ccw(rrect(w, d, Math.min(w, d) * 0.3, 4).map(([x, z]) => at(e + x, no - z))); wall(B.edge, P, DK, DK + 0.5); lid(B.pool, P, DK + 0.5); }; pool(6, -16, 15, 21); pool(-20, 17, 13, 17); pool(-19, -2, 5, 5);
  for (let i = 0; i < (lite ? 12 : 34); i++) { const a = (i / (lite ? 12 : 34)) * 6.283, [x, z] = at(-1 + 29 * Math.cos(a), -1 - 48 * Math.sin(a)); if (Math.hypot(x - cx, z - cz) < 26) continue; if (i % 3) shrub(B.leaf, x, DK, z, 2, i); else palm(B.leaf, B.trunk, x, DK, z, 6, i); }
  const G = ccw(rrect(78, 118, 28, 5).map(([x, z]) => at(x - 1, -z - 1))); lid(B.pave, G, 0.06); for (let i = 0; i < (lite ? 8 : 22); i++) { const a = (i / (lite ? 8 : 22)) * 6.283, [x, z] = at(-1 + 36.5 * Math.cos(a), -1 - 56 * Math.sin(a)); palm(B.leaf, B.trunk, x, 0, z, 9 + (i % 3), i); }
  return assemble(B, M, skyward(H));
}

/* Una Residences, Brickell (Adrian Smith + Gordon Gill). A smooth tower of pale blue-green glass, wider above than below: about a quarter of the way up its
 * east side swings outward. Slim balconies stack at both ends, a fine seam runs up the face toward the bay, and the glass carries on past the roof.
 * Front (+z) is the bay, to the south-east. */
export function createUna({ night = false, lite = false } = {}) {
  const H = 156.6, N = 46, B0 = 6.4, F = (H - 6 - B0) / N, TOP = H - 6, X0 = 6, n = lite ? 26 : 52, M = {
    ...common(night), glass: glazing(night, { top: '#3a86a6', bottom: '#a5d3da', mullion: '#d6e8ea', seed: 2221 }), skin: sheet(night, { top: '#3b8fb4', bottom: '#8cc9d6', bays: 18, seed: 2222, line: 'rgba(225,242,246,.45)', joint: 'rgba(225,242,246,.35)' }), edge: std({ color: 0xe9f1f1, roughness: 0.4 }), under: std({ color: 0xc6d2d2, roughness: 0.8 }), sand: std({ color: 0xd9c5a0, roughness: 0.6 }), seam: std({ color: 0x4f7f90, roughness: 0.4, metalness: 0.3 }), pave: PAVE(),
  };
  const B = buffers('skin', 'sand', 'seam', 'pave'), base = round(20, 15.5, 2.5, n), ease = (t: number) => { const u = Math.min(1, Math.max(0, t)); return u * u * (3 - 2 * u); };
  /** Full width above; below the bend the +x end sits further in. */
  const plan = (y: number): Pt[] => { const k = 5.6 * (1 - ease((y - 33) / 9)); return base.map(([x, z]) => [X0 + (x > 0 ? x * (1 - k / 20) : x), z * (1 - k * 0.012)] as Pt); };
  for (let f = 0; f < N; f += lite ? 2 : 1) { const y = B0 + f * F, Y = y + F * (lite ? 2 : 1), P = plan(y), G = P.map(([x, z]) => [X0 + (x - X0) * 0.9, z * 0.985] as Pt); wall(B.skin, G, y, Y, { tileW: 24, tileH: F * 14, v0: 0 });
    // the slab is flush on the broad faces and a balcony at the two ends
    sweep(B.edge, P, y - 0.15, lite ? [[0, 0], [0, 0.5]] : [[-0.12, 0], [0, 0.04], [0, 0.3], [-0.12, 0.34]]); if (lite) continue; ring(B.under, G, P, y - 0.12, false); ring(B.edge, G, P, y + 0.18, true); wall(B.rail, grow(P, -0.1), y + 0.2, y + 1.25, { pick: (nx) => Math.abs(nx) > 0.45 }); }
  // the seam toward the bay, warm stone beside it below the bend
  beam(B.seam, [X0 + 1.4, B0, 15.35], [X0 + 1.4, TOP, 15.5], 0.7, 0.35); box(B.sand, X0 + 4.4, 0, 14.9, 4.6, 36, 0.6); box(B.sand, X0 + 1, 0, -15, 9, 40, 0.8);
  // glass carried up past the roof, lower in the middle
  const T = plan(H), h = (x: number) => H - 2.6 * Math.exp(-(((x - X0) / 7) ** 2)); lid(B.deck, T, TOP); for (let i = 0; i < T.length; i++) { const p = T[i], q = T[(i + 1) % T.length], m = (p[0] + q[0]) / 2, L = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / L, 0, (q[1] - p[1]) / L], y1 = h(m); beam(B.skin, [m, TOP - 0.3, (p[1] + q[1]) / 2], [m, y1, (p[1] + q[1]) / 2], L * 1.03, 0.12, d); beam(B.edge, [p[0], h(p[0]), p[1]], [q[0], h(q[0]), q[1]], 0.25, 0.3, [0, 1, 0]); } wall(B.skin, rrect(18, 12, 4, 4, X0, 0), TOP, H - 1.8, { tileW: 24, tileH: 40, v0: 0 }); lid(B.roof, rrect(18, 12, 4, 4, X0, 0), H - 1.8);
  // lobby on round columns under a wide curved roof, pool deck behind it
  wall(B.glow, grow(plan(0), -4), 0, B0 - 0.6); const C = shift(round(25, 21, 2.3, n), X0 - 1, 1); lid(B.under, C, B0 - 1.2, false); sweep(B.edge, C, B0 - 1.2, [[-0.6, 0], [0, 0.3], [0, 0.9], [-0.5, 1.2]]); lid(B.edge, C, B0 - 0.1); for (let i = 0; i < 10; i++) { const a = i * 0.628; beam(B.edge, [X0 - 1 + 21 * Math.cos(a), 0, 1 + 17 * Math.sin(a)], [X0 - 1 + 21 * Math.cos(a), B0 - 1, 1 + 17 * Math.sin(a)], 1.2, 1.2); }
  const D = corners(-26, 30, -58, -20, [8, 8, 3, 3], 5); wall(B.edge, D, 0, 9.4); lid(B.deck, D, 9.4); wall(B.rail, grow(D, -0.3), 9.4, 10.6); slats(B, dense(D, 4), 1, () => 9, lite ? 3 : 1.4, 0.4, () => 'under'); box(B.pool, 2, 9.4, -52, 40, 0.4, 7); box(B.pool, -10, 9.4, -36, 12, 0.4, 10); box(B.pool, 14, 9.4, -36, 11, 0.4, 9); for (let i = 0; i < (lite ? 5 : 14); i++) { shrub(B.leaf, -22 + (i % 7) * 8, 9.4, i < 7 ? -44 : -27, 1.7, i); if (i % 2) palm(B.leaf, B.trunk, -20 + (i % 7) * 8, 9.4, i < 7 ? -44 : -27, 5, i); }
  pave(B, -28, 32, -60, 32); box(B.pool, -8, 0, 25, 14, 0.4, 6); for (let i = 0; i < (lite ? 6 : 15); i++) { palm(B.leaf, B.trunk, -26 + i * (lite ? 11 : 4), 0, 30 - (i % 2) * 2.4, 8 + (i % 3), i); if (!lite) shrub(B.leaf, -25 + i * 4, 0, 28, 1.1, i); } return assemble(B, M, skyward(H));
}

/* Viceroy Brickell Residences (Arquitectonica). A broad white slab whose long sides fold in and out in a row of slanted balconies, with nearly blank scored end
 * walls carrying one slim line of windows; a rounded concrete garage with open ribbon floors stands behind its west end under the pool gardens.
 * Front (+z) is SE 5th Street, to the south; the west end is at -x. */
export function createViceroy({ night = false, lite = false } = {}) {
  const H = 153.3, N = 43, B0 = 7.4, TOP = H - 5, F = (TOP - B0) / N, [ox, oz] = local(194)(19, -7.7), L = 28.5, M = {
    ...common(night), glass: glazing(night, { top: '#5d7480', bottom: '#aebdc2', mullion: '#c9ccca', seed: 2231 }), edge: std({ color: 0xefeeea, roughness: 0.55 }), under: std({ color: 0xcfcdc6, roughness: 0.8 }), stucco: std({ color: 0xcdd0d0, roughness: 0.85 }), joint: std({ color: 0xa9adae, roughness: 0.9 }), dark: std({ color: 0x4a4e50, roughness: 0.9 }), conc: std({ color: 0xbfbfba, roughness: 0.85 }), pave: PAVE(), bloom: std({ color: 0xdf9fb4, roughness: 0.9 }),
  };
  const B = buffers('stucco', 'joint', 'dark', 'conc', 'pave', 'bloom');
  /** One long side as slanted steps: each balcony starts shallow and ends deep. `s` is the side, `m` mirrors it. */
  const side = (s: number, m: boolean): Pt[] => { const o: Pt[] = [], w = (2 * L - 3) / 6; for (let i = 0; i < 6; i++) { const a = -L + 1.5 + i * w, up = (i < 3) !== m; o.push([a, s * (10.4 + (up ? 0.3 : 3)) ], [a + w * 0.94, s * (10.4 + (up ? 3 : 0.3))]); } return o; };
  const body = (m: boolean): Pt[] => shift(ccw([...side(1, m), ...side(-1, m).reverse()]), ox, oz), core = shift(rect(-L + 0.4, L - 0.4, -10, 10), ox, oz);
  wall(B.glass, core, B0, TOP, { tileW: 11, tileH: F * 8, v0: B0, pick: (nx) => Math.abs(nx) < 0.5 });
  for (let f = 0; f <= N; f += lite ? 2 : 1) { const y = B0 + f * F, P = body(f % 4 > 1); sweep(B.edge, P, y - 0.3, lite ? [[0, 0], [0, 0.7]] : [[-0.1, 0], [0, 0.04], [0, 0.44], [-0.1, 0.48]]); if (lite) { if (f % 4 === 0) lid(B.edge, P, y + 0.4); continue; } lid(B.under, P, y - 0.28, false); lid(B.edge, P, y + 0.17); wall(B.rail, grow(P, -0.1), y + 0.2, y + 1.25, { pick: (nx, nz) => Math.abs(nz) > 0.5 }); }
  for (const s of [1, -1]) { for (let i = 0; i <= 6; i++) box(B.stucco, ox - L + 1.5 + (i * (2 * L - 3)) / 6, B0, oz + s * 10.9, 0.5, TOP - B0, 2); if (!lite) for (let i = 0; i < 6; i++) box(B.stucco, ox - L + 6 + i * 9, B0, oz + s * 10.1, 2.4, TOP - B0, 0.4);
    // end walls: scored plaster and one line of small windows
    box(B.stucco, ox + s * L, 0, oz, 1.2, TOP + 1.2, 23); if (!lite) for (let y = 40; y < TOP; y += F) box(B.joint, ox + s * (L + 0.62), y, oz, 0.04, 0.12, 23); for (const z of [-2.2, 1.6]) box(B.glass, ox + s * (L + 0.63), s < 0 ? 42 : B0, oz + z, 0.06, TOP - (s < 0 ? 44 : B0 + 2), 1.3); }
  lid(B.roof, core, TOP + 0.2); for (const [x, w, h, d] of [[-9, 24, 5, 12], [12, 13, 3.6, 10]]) box(B.stucco, ox + x, TOP + 0.2, oz, w, h - 0.2, d); wall(B.rail, shift(rect(-L, L, -11, 11), ox, oz), TOP + 0.3, TOP + 1.6);
  wall(B.glow, grow(core, -0.8), 0, B0 - 0.6); for (let i = 0; i < 7; i++) box(B.edge, ox - 27 + i * 9, 0, oz + 10.6, 1.2, B0, 1.2); box(B.edge, ox + 8, B0 - 2, oz + 14, 22, 0.6, 7);
  // garage: concrete ribbons with open dark gaps, gardens and pools on the roof
  const G = shift(corners(-L - 7, L + 2, -48, 3, [0.5, 9, 3, 3], lite ? 4 : 8), ox, oz), Gz = shift(corners(-L - 7, L + 2, -48, -11, [0.5, 4, 3, 3], 5), ox, oz), GT = 38; wall(B.dark, grow(G, -1.4), 0, GT); wall(B.conc, G, 0.1, 9.6); for (let i = 0; i < 9; i++) sweep(B.conc, G, 11.4 + i * 3.1, flatEdge(1.35)); if (!lite) posts(B.conc, grow(G, -0.6), 9, GT, 8, 0.7, 0.7); lid(B.deck, G, GT); sweep(B.conc, G, GT - 0.6, flatEdge(1.6));
  box(B.pool, ox - 4, GT, oz - 40, 36, 0.4, 9); box(B.pool, ox + 8, GT, oz - 24, 24, 0.4, 6); box(B.leaf, ox - 14, GT, oz - 27, 14, 0.25, 7); for (let i = 0; i < (lite ? 6 : 18); i++) tree(B, ox - 30 + (i % 9) * 7, oz + (i < 9 ? -31.5 : -17.5), 4.8, i, GT, i % 4 ? 'leaf' : 'bloom');
  pave(B, ox - 40, ox + 34, oz - 50, oz + 19); for (let i = 0; i < (lite ? 5 : 11); i++) palm(B.leaf, B.trunk, ox - 34 + i * (lite ? 14 : 6.2), 0, oz + 16.6, 7.6 + (i % 3), i); return assemble(B, M, skyward(H));
}

/* 501 First Residences, downtown Miami (Revuelta). A charcoal block drawn in pale lines: a band every second floor, a frame round each stack of recessed
 * balconies, and rounded glass corners with curved balconies, over a folded pale canopy with a dark ribbed underside. Front (+z) is NE 5th Street, to the
 * south; the rounded corner toward NE 1st Avenue is at -x. */
export function create501First({ night = false, lite = false } = {}) {
  const H = 140.4, B0 = 13.4, TOP = H - 1.6, N = 38, F = (TOP - B0) / N, [ox, oz] = local(178)(16.5, 3.8), X = 16.5, Z = 20.5, R = 6, M = {
    ...common(night), glass: glazing(night, { top: '#3a444c', bottom: '#8b979c', mullion: '#2b2f33', lit: night ? 0.5 : 0.08, seed: 2241 }), char: std({ color: 0x54575c, roughness: 0.8 }), line: std({ color: 0xc9c5bd, roughness: 0.6 }), black: std({ color: 0x2a2c2f, roughness: 0.6 }), under: std({ color: 0x8c8a85, roughness: 0.8 }), pave: PAVE(), bloom: std({ color: 0xd98aa6, roughness: 0.9 }),
  };
  const B = buffers('char', 'line', 'black', 'under', 'pave', 'bloom'), P = shift(corners(-X, X, -Z, Z, [0.4, R, R, 0.4], lite ? 4 : 8), ox, oz);
  wall(B.char, P, B0, TOP); lid(B.roof, P, TOP); sweep(B.line, P, TOP - 0.6, flatEdge(1.6)); wall(B.rail, grow(P, -0.4), H - 0.6, H + 0.8);
  // glass corners and their curved balconies
  const arcs = [[-X + R, Z - R, 90, 180], [-X + R, -Z + R, 180, 270]] as const; for (const [cx, cz, a0, a1] of arcs) { const arc = (r: number): Pt[] => Array.from({ length: lite ? 5 : 11 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / (lite ? 4 : 10)) * Math.PI) / 180; return [ox + cx + r * Math.cos(a), oz + cz + r * Math.sin(a)] as Pt; }), G = ccw([...arc(R + 0.06), [ox + cx, oz + cz]]), S = ccw([...arc(R + 1.5), [ox + cx, oz + cz]]); wall(B.glass, G, 5, TOP - 0.8, { tileW: 9, tileH: F * 8, v0: B0 }); for (let f = 0; f < N; f += lite ? 2 : 1) { const y = B0 + f * F; sweep(B.line, S, y - 0.2, lite ? [[0, 0], [0, 0.8]] : flatEdge(0.42)); lid(B.under, S, y - 0.2, false); lid(B.line, S, y + 0.2); if (!lite) { wall(B.rail, grow(S, -0.1), y + 0.2, y + 1.25); sweep(B.black, grow(S, -0.05), y + 1.22, flatEdge(0.08)); } } }
  // pale line every second floor
  for (let f = 0; f <= N; f += 2) sweep(B.line, grow(P, 0.12), B0 + f * F - 0.25, flatEdge(0.5));
  /** One face: `k` stacks of recessed balconies in pale frames with window columns between them. */
  const face = (along: 'x' | 'z', s: number, a0: number, a1: number, k: number) => { const w = (a1 - a0) / k, put = (b, a, y, wid, h, out, dep) => (along === 'x' ? box(b, ox + a, y, oz + s * (Z + out), wid, h, dep) : box(b, ox + s * (X + out), y, oz + a, dep, h, wid)); for (let i = 0; i < k; i++) { const c = a0 + w * (i + 0.5), bw = w * 0.62; put(B.glass, c, B0, bw, TOP - B0 - 1, 0.05, 0.16); for (const e of [-1, 0, 1]) put(e ? B.line : B.char, c + (e * bw) / 2, B0, e ? 0.42 : 0.3, TOP - B0, 0.55, 1.1); put(B.glass, a0 + w * (i + 0.02) + 0.6, B0 + 0.4, 1.3, TOP - B0 - 2, 0.02, 0.08); for (let f = 0; f < N; f += lite ? 2 : 1) { const y = B0 + f * F; put(B.char, c, y - 0.2, bw, 0.35, 0.6, 1.2); put(B.char, a0 + w * (i + 0.02) + 0.6, y + 2.2, 1.5, 1.4, 0.06, 0.1); if (!lite) { put(B.black, c, y + 1.2, bw, 0.1, 1.15, 0.1); put(B.rail, c, y + 0.15, bw, 1.05, 1.15, 0.05); } } } };
  face('x', 1, -X + R + 1.4, X - 0.6, 3); face('x', -1, -X + R + 1.4, X - 0.6, 3); face('z', -1, -Z + R + 1.4, Z - R - 1.4, 3); face('z', 1, -Z + 1, Z - 1, 4);
  // base: lit shops, dark ribbed soffit, folded canopy, garage behind
  const Q = shift(corners(-X - 0.5, X + 5, -Z - 2, Z + 0.5, [0.4, R, R, 0.4], 5), ox, oz); wall(B.glow, grow(Q, -2.4), 0.1, 6); wall(B.black, grow(Q, -2.3), 6, B0 - 0.6); slats(B, dense(grow(Q, -2.2), 3), 6, () => B0 - 0.6, lite ? 2.4 : 0.8, 0.25, () => 'char'); lid(B.black, Q, B0 - 2.2, false); wall(B.char, shift(rect(X - 1, X + 5, -Z - 2, Z - 6), ox, oz), 0, 24); lid(B.deck, shift(rect(X - 1, X + 5, -Z - 2, Z - 6), ox, oz), 24); for (let i = 0; i < (lite ? 6 : 12); i++) box(B.black, ox + X + 5.05, 8 + i * (lite ? 2.6 : 1.3), oz - 6, 0.1, 0.5, 18); posts(B.char, grow(Q, -1.2), 0, B0 - 2, 8, 1.1, 1.1);
  for (const [x0, x1, z0, z1] of [[-X + R, X + 2, Z, Z + 3.4]] as const) { const m = ox + x0 + 4; beam(B.line, [ox + x0 - 1, B0 - 3, oz + z1], [m, B0 - 0.6, oz + z1], 0.5, 1.5, [0, 0, 1]); beam(B.line, [m, B0 - 0.6, oz + z1], [ox + x1, B0 - 1.6, oz + z1], 0.5, 1.5, [0, 0, 1]); box(B.black, ox + (x0 + x1) / 2, B0 - 1.9, oz + (z0 + z1) / 2, x1 - x0, 0.4, z1 - z0); } box(B.line, ox - X - 1.6, B0 - 1.6, oz, 3.4, 1.3, 28); box(B.black, ox - X - 1.5, B0 - 1.9, oz, 3.2, 0.3, 27.6);
  box(B.pool, ox + 2, TOP + 0.1, oz + 4, 9, 0.4, 18); box(B.char, ox + 6, TOP, oz - 12, 14, 4.2, 10);
  pave(B, ox - 24, ox + 25, oz - 25, oz + 30); for (let i = 0; i < (lite ? 5 : 13); i++) { const s = i % 2; tree(B, ox + (s ? -21.5 : -14 + i * 3), oz + (s ? 20 - i * 3.4 : 27), 6.4, i, 0, i % 3 ? 'leaf' : 'bloom'); if (!lite) shrub(B[i % 2 ? 'bloom' : 'leaf'], ox - 15 + i * 3, 0, oz + 27.6, 0.8, i); } return assemble(B, M, skyward(H));
}

/* 1250 West Avenue, Miami Beach. Wide, knife-thin champagne floors stacked clear of warm timber-toned walls, with a few tall dividing walls that shift
 * sideways as they go up, a planted roof, and a low timber pavilion among gardens on the street. Front (+z) is Biscayne Bay, to the west. */
export function create1250West({ night = false, lite = false } = {}) {
  const H = 98, N = 27, B0 = 8, TOP = H - 1.6, F = (TOP - B0) / N, W = 46, D = 31, cz = 4, M = {
    ...common(night), glass: glazing(night, { top: '#8a7a62', bottom: '#cdbb98', mullion: '#a98a5c', seed: 2251 }), edge: std({ color: 0xe6d8b8, roughness: 0.5 }), under: std({ color: 0xb99a6c, roughness: 0.75 }), warm: std({ color: 0xbd9566, roughness: 0.6 }), dark: std({ color: 0x4f3c28, roughness: 0.6 }), pave: PAVE(),
  };
  const B = buffers('warm', 'dark', 'pave'), P = (f: number) => rrect(W + (f % 2 ? 0.8 : 0), D + (f % 2 ? 0.8 : 0), 1.2, 2, 0, cz), G = rrect(W - 7, D - 7, 0.6, 1, 0, cz);
  wall(B.glass, G, B0, TOP, { tileW: 13, tileH: F * 8, v0: B0 }); if (!lite) posts(B.warm, grow(G, 0.1), B0, TOP, 5.6, 1.5, 0.3);
  for (let f = 0; f <= N; f += lite ? 2 : 1) { const y = B0 + f * F, Q = P(f); sweep(B.edge, Q, y - 0.3, lite ? [[0, 0], [0, 0.75]] : [[-2.2, -0.12], [-0.05, 0.08], [0, 0.18], [0, 0.42], [-0.2, 0.46]]); lid(B.under, grow(Q, lite ? 0 : -2.1), y - (lite ? 0.3 : 0.42), false); lid(B.edge, grow(Q, -0.2), y + (lite ? 0.45 : 0.15)); if (!lite && f < N) wall(B.rail, grow(Q, -0.5), y + 0.16, y + 1.2); }
  // dividing walls that move sideways up the building
  const div = (x: number, f0: number, f1: number) => { for (const s of [1, -1]) box(B.edge, s * x, B0 + f0 * F, cz + s * (D / 2 - 2), 0.4, (f1 - f0) * F, 3.2); }; div(-3.2, 24, 27); div(-7.6, 0, 24); div(4.4, 11, 24); div(7.6, 0, 11); for (const s of [1, -1]) for (const z of [-8, 7]) box(B.edge, s * (W / 2 - 2), B0, cz + z, 3.2, TOP - B0, 0.4);
  for (let i = 0; i < (lite ? 10 : 30); i++) shrub(B.leaf, -20 + (i % 10) * 4.4, TOP + 0.2, cz + [13.4, -13.4, 0][Math.floor(i / 10)], 1.2, i); box(B.warm, 0, TOP, cz, 16, 1.6, 9); box(B.pool, -13, TOP, cz + 6, 9, 0.4, 5);
  // ground floor, gardens on the bay, timber pavilion and drive toward the street
  wall(B.warm, grow(G, 1), 0, B0 - 0.3); wall(B.glow, rrect(W - 12, D - 3.4, 0.6, 1, 0, cz), 0.2, 5.4); lid(B.under, P(0), B0 - 0.6, false);
  box(B.warm, -9, 0, -34, 30, 6, 16); box(B.dark, -9, 1.6, -42.1, 21, 2.6, 0.2); box(B.edge, 1, 6, -33, 52, 0.7, 20); box(B.warm, 26, 0, -33, 0.8, 6, 20); box(B.pool, 0, 0, 29, 30, 0.45, 7);
  pave(B, -27, 28, -56, 40); for (let i = 0; i < (lite ? 8 : 24); i++) { palm(B.leaf, B.trunk, -25 + (i % 12) * 4.5, 0, i < 12 ? 36.4 - (i % 3) * 2 : -48 - (i % 2) * 3, 8.6 + (i % 4), i); shrub(B.leaf, -24 + (i % 12) * 4.3, 0, i < 12 ? 24 : -45.6, 1.6, i); } return assemble(B, M, skyward(H));
}
