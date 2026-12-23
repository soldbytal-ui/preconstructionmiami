// @ts-nocheck
// Eighth batch of hand-built towers: Cove Miami, Icon Beach, HQ Residences, Domus Brickell Center and Sage Intracoastal. Worked out
// from the architects' and developers' published renderings and, for HQ, the outlines on record with the county; heights and storeys
// come from our listing data. Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { rrect, grow, ccw, wall, lid, ring, sweep, beam, box, palm, assemble, type Pt } from './heroSurface';
import { std, common, glazing, sheet, skyward } from './heroFive';
import { flatEdge, floors, cap, greens } from './heroBatch3';
import { buffers, strip, slats } from './heroBatch5';

type V = [number, number, number];
const slim: Pt[] = [[-0.5, 0], [0, 0.1], [0, 0.55], [-0.35, 0.65]];
/** Rounds the corners of a plan; each point carries its own radius. */
const fillet = (P: [number, number, number][], n: number): Pt[] => ccw(P.flatMap(([x, z, r], i) => {
  const a = P[(i + P.length - 1) % P.length], b = P[(i + 1) % P.length]; if (!r) return [[x, z] as Pt];
  const la = Math.hypot(a[0] - x, a[1] - z), lb = Math.hypot(b[0] - x, b[1] - z), ka = Math.min(r, la * 0.48) / la, kb = Math.min(r, lb * 0.48) / lb, p = [x + (a[0] - x) * ka, z + (a[1] - z) * ka], q = [x + (b[0] - x) * kb, z + (b[1] - z) * kb];
  return Array.from({ length: n + 1 }, (_, k) => { const t = k / n, s = 1 - t; return [p[0] * s * s + 2 * x * s * t + q[0] * t * t, p[1] * s * s + 2 * z * s * t + q[1] * t * t] as Pt; });
}));

/* Cove Miami (Kobi Karp with Dieguez Fridman). A slab with knife-sharp corners: every balcony edge is folded in shallow pleats that
 * drift sideways as they climb, over copper-coloured soffits. One end of the roof is higher, joined by a slope. The base is wrapped in
 * planted bands of red timber, with a tall glass room under a folded white frame between it and the homes. */
export function createCove({ night = false, lite = false } = {}) {
  const H = 135.8, POD = 24, BASE = 35, TOP = 128, N = 29, F = (TOP - BASE) / N, m = lite ? 7 : 13, M = {
    ...common(night), glass: glazing(night, { top: '#8c9fae', bottom: '#dccfc2', mullion: '#efe3d6', seed: 451 }), edge: std({ color: 0xf3e2d3, roughness: 0.45 }), under: std({ color: 0xc87343, roughness: 0.55, emissive: 0x8a3f1c, emissiveIntensity: 0.35 }), white: std({ color: 0xf8f1e9, roughness: 0.42 }), wood: std({ color: 0xa65c44, roughness: 0.7 }), red: std({ color: 0x8a4736, roughness: 0.75 }), clear: sheet(night, { top: '#a8bcc4', bottom: '#f0dcc4', bays: 14, seed: 452 }),
  };
  const B = buffers('white', 'wood', 'red', 'clear'), X = 22, Z = 11.4;
  const fold = (x, y, s) => { const u = (x * s) / 14.5 + 0.22 * Math.sin((y - BASE) / 17) + 0.3, t = Math.abs((((u % 1) + 1) % 1) * 2 - 1); return 3.4 * t * Math.min(1, (X + 1 - Math.abs(x)) / 5 + 0.15); };
  const plan = (y): Pt[] => { const out: Pt[] = [[X + 1.6, Z + 1.9]]; for (let i = 1; i < m; i++) { const x = X - (2 * X * i) / m; out.push([x, Z + fold(x, y, 1)]); } out.push([-X - 0.8, Z + 1], [-X - 1.6, -Z - 1.9]); for (let i = 1; i < m; i++) { const x = -X + (2 * X * i) / m; out.push([x, -Z - fold(x, y, -1)]); } out.push([X + 0.8, -Z - 1]); return ccw(out); };
  const core = rrect(2 * X - 1.4, 2 * Z - 1.6, 0.2, 1); wall(B.glass, core, BASE, TOP, { tileW: 20, tileH: F * 8, v0: BASE });
  for (let f = 0; f <= N; f += lite ? 2 : 1) { const y = BASE + f * F, P = plan(y); sweep(B.edge, P, y - 0.35, lite ? flatEdge(1) : [[-0.9, -0.25], [0, 0.15], [0, 0.75], [-0.3, 0.85]]); lid(B.edge, grow(P, -0.3), y + 0.45); lid(B.under, P, y - 0.36, false); if (!lite && f < N) wall(B.rail, grow(P, -0.15), y + 0.5, y + 1.5); }
  // the high end of the roof, and the slope down from it
  const x0 = -5, hi = (d): Pt[] => ccw([[X + 1.6 + d, Z + 1.9 + d], [x0, Z + 1.2 + d], [x0, -Z - 1.2 - d], [X + 0.8 + d, -Z - 1 - d]]); wall(B.glass, hi(-3), TOP, H - 1.6, { tileH: 28, tileW: 20 }); sweep(B.white, hi(0), H - 1.7, flatEdge(1.7)); lid(B.under, hi(-0.1), H - 1.65, false); lid(B.roof, hi(-0.3), H - 0.5);
  for (const z of [Z + 0.8, -Z - 0.8]) strip(B.white, [[x0 + 0.4, H - 0.9, z], [-X - 1, TOP + 0.6, z]], 1.6, 0.9, [0, 0, 1]); if (!lite) for (let i = 1; i < 6; i++) beam(B.white, [x0 - i * 2.9, TOP + 7 - i * 1.17, Z], [x0 - i * 2.9, TOP + 7 - i * 1.17, -Z], 0.3, 0.3); wall(B.clear, rrect(14, 15, 0.3, 1, -12, 0), TOP, TOP + 2.6); lid(B.roof, rrect(14, 15, 0.3, 1, -12, 0), TOP + 2.6); box(B.pool, -14, TOP + 0.3, 8, 11, 0.3, 3);
  // the tall glass room and its folded frame
  const am: Pt[] = ccw([[X + 4, Z + 4], [-X + 1, Z + 1.5], [-X + 1, -Z - 1.5], [X + 4, -Z - 4]]); wall(B.clear, grow(am, -1), POD, BASE - 0.4, { tileW: 20 }); wall(B.glow, grow(am, -2.4), POD, BASE - 1); sweep(B.white, am, BASE - 1.1, flatEdge(1.1)); lid(B.deck, am, BASE - 0.1); lid(B.under, am, BASE - 1.05, false);
  strip(B.white, [[-X - 2, POD + 0.8, Z + 4.6], [-9, POD + 0.8, Z + 5], [-3, POD + 6.4, Z + 5], [3, POD + 6.4, Z + 5], [9, POD + 2.2, Z + 5], [X + 4.4, POD + 2.2, Z + 5]], 1.5, 1, [0, 0, 1]); strip(B.white, [[-17, POD + 1, Z + 3], [-9, BASE - 0.8, Z + 3.6]], 1.5, 1, [0, 0, 1]); if (!lite) slats(B, grow(am, -0.4), POD, () => BASE - 0.8, 3.2, 0.16, () => 'white');
  // the timber base in three planted bands
  const bands = [[6.2, 11.6, 0], [12.4, 17.4, 1.2], [18.2, POD - 0.6, 0.3]]; for (const [a, b, d] of bands) { const P: Pt[] = ccw([[31 + d, 21 + d], [2, 23.5 + d], [-29 - d, 20 + d], [-29 - d, -20 - d], [31 + d, -20 - d]]); wall(B.red, grow(P, -0.4), a, b); if (!lite) slats(B, P, a, () => b, 1.15, 0.5, (i) => (i % 5 ? 'wood' : 'red')); else wall(B.wood, P, a, b); sweep(B.white, grow(P, 0.35), a - 0.7, flatEdge(0.7)); lid(B.white, grow(P, 0.2), a - 0.65, false); lid(B.deck, P, b); greens(B, grow(P, -0.4), b, lite ? 1 : 0.7, true); if (!lite) for (let i = 0; i < 15; i++) greens(B, [[-26 + i * 3.8, 19.6 + d + (i > 7 ? (15 - i) * 0.35 : i * 0.35)]], b, 0.55 + (i % 3) * 0.1, true); }
  const g: Pt[] = rrect(52, 34, 0.5, 1); wall(B.glow, g, 0, 5.6); slats(B, rrect(57, 38, 0.4, 1), 0, () => 5.6, lite ? 9 : 2.4, 0.4, () => 'white'); if (!lite) for (let i = 0; i < 13; i++) palm(B.leaf, B.trunk, -33 + i * 5.6, 0, 28 + (i % 3) * 2, 8 + (i % 4), i); greens(B, rrect(68, 48, 4, 3), 0, 1.6, lite); return assemble(B, M, skyward(H));
}

/* Icon Beach (Cohen Freedman Encinosa). A broad tower with soft corners, wrapped in pale ribbons and glass, ruled by slim bronze piers;
 * a heavier ribbon marks every eighth floor. On top a thick cream ring, and a dark roof that floats out over the edge. A low white
 * building of townhouses and a planted deck lie between it and the water. */
export function createIconBeach({ night = false, lite = false } = {}) {
  const H = 129.4, BASE = 12, TOP = 118, N = 33, F = (TOP - BASE) / N, n = lite ? 3 : 8, M = {
    ...common(night), glass: glazing(night, { top: '#5f7a8c', bottom: '#c9cfca', mullion: '#c8b89f', seed: 461 }), edge: std({ color: 0xf1ebe0, roughness: 0.42 }), under: std({ color: 0xc9b596, roughness: 0.7 }), cream: std({ color: 0xf5ead9, roughness: 0.42 }), pier: std({ color: 0xa8967c, metalness: 0.15, roughness: 0.55 }), dark: std({ color: 0x4b4640, metalness: 0.2, roughness: 0.55 }), white: std({ color: 0xf7f4ee, roughness: 0.45 }), tan: std({ color: 0xb08c6c, roughness: 0.7 }), low: glazing(night, { top: '#6d7f88', bottom: '#d7d2c4', mullion: '#f2eee6', seed: 462, lit: night ? 0.6 : 0.15 }),
  };
  const B = buffers('cream', 'pier', 'dark', 'white', 'tan', 'low'), P = rrect(54, 31, 6.4, n), step = lite ? 2 : 1; wall(B.glass, grow(P, -2), BASE, TOP, { tileW: 18, tileH: F * 8, v0: BASE });
  for (let f = 0; f <= N; f += step) { const y = BASE + f * F, big = f % 8 === 1 && f > 1, Q = grow(P, big ? 0.3 : 0); sweep(big ? B.cream : B.edge, Q, y - 0.3, big ? [[-0.6, 0], [0, 0.2], [0, 1.3], [-0.4, 1.5]] : lite ? flatEdge(0.75) : slim); lid(B.edge, grow(Q, -0.3), y + 0.3); lid(B.under, Q, y - 0.28, false); if (!lite && f < N) wall(B.rail, grow(P, -0.15), y + 0.35, y + 1.4); }
  for (const s of [1, -1]) { for (const x of [-20.6, -10.3, 0, 10.3, 20.6]) box(B.pier, x, 0, s * 14.3, 0.7, TOP, 2.2); for (const z of [-9, 0, 9]) box(B.pier, s * 25.8, 0, z, 2.2, TOP, 0.7); }
  // cream ring, recessed top floor, and the floating roof
  sweep(B.cream, grow(P, 0.7), TOP - 0.2, [[-1.4, 0], [-0.2, 0.7], [0, 1.6], [-0.3, 2.5], [-1.2, 3]]); lid(B.cream, grow(P, 0.1), TOP - 0.1, false); lid(B.deck, grow(P, -0.5), TOP + 2.7); const T = rrect(45, 23, 5, n); wall(B.glass, T, TOP + 2.7, H - 2.4, { tileH: 28, tileW: 18 }); for (const y of [TOP + 5.6, TOP + 7.6]) sweep(B.cream, grow(T, 0.7), y, flatEdge(0.6)); const R = rrect(51, 29, 6, n); sweep(B.dark, R, H - 2.5, [[-3.4, 0], [-0.2, 1.7], [0, 2.1], [-0.4, 2.5]]); lid(B.dark, grow(R, -3.2), H - 2.45, false); lid(B.dark, grow(R, -0.3), H); greens(B, grow(P, -2.2), TOP + 2.7, 0.8, true);
  // the deck, garden and townhouses in front
  const D = rrect(78, 52, 3, 3, 6, 9); wall(B.tan, D, 0, 7.4); lid(B.deck, D, 7.4); sweep(B.white, grow(D, 0.1), 6.9, flatEdge(0.7)); wall(B.glow, grow(P, -3), 7.4, BASE); lid(B.under, P, BASE - 0.36, false); box(B.pool, 6, 7.4, 22.6, 26, 0.3, 6.4);
  const lx = 14, lz = 35.6, L = rrect(62, 9, 0.3, 1, lx, lz); wall(B.low, grow(L, -1.2), 0, 10, { tileH: 28, tileW: 20 }); for (const y of [3.2, 6.6, 9.8]) { sweep(B.white, L, y - 0.3, flatEdge(0.9)); lid(B.white, L, y + 0.6); lid(B.white, L, y - 0.28, false); } for (let i = 0; i <= 8; i++) box(B.white, lx - 30.6 + i * 7.65, 0, lz, 0.8, 10.4, 9); wall(B.low, rrect(20, 8, 0.4, 1, lx + 19, lz - 1), 10.4, 14, { tileH: 28, tileW: 20 }); sweep(B.white, rrect(26, 12, 1, 2, lx + 19, lz - 1), 14, flatEdge(0.7)); lid(B.white, rrect(26, 12, 1, 2, lx + 19, lz - 1), 14.7); lid(B.under, rrect(26, 12, 1, 2, lx + 19, lz - 1), 14, false);
  greens(B, grow(D, -2.4), 7.4, 1.3, lite); if (!lite) for (let i = 0; i < 16; i++) palm(B.leaf, B.trunk, -28 + i * 4.6, 7.4, i % 2 ? 18.4 : 27.4, 7 + (i % 4), i); greens(B, rrect(84, 60, 4, 4, 6, 12), 0, 1.7, lite); return assemble(B, M, skyward(H));
}

/* HQ Residences Miami (Edgewater). A compact glass tower caged in a net of slim white diagonals that swells out and draws in again as it
 * climbs, standing on a tall blank box of pale stone creased like folded paper. Sizes of tower and box: county filing. */
export function createHQ({ night = false, lite = false } = {}) {
  const H = 123.6, POD = 32.6, TOP = 112.5, W = 33, D = 28, N = 24, F = (TOP - POD - 1) / N, M = {
    ...common(night), glass: glazing(night, { top: '#46525a', bottom: '#8b9aa0', mullion: '#b9c2c4', seed: 471 }), edge: std({ color: 0xe9ecec, roughness: 0.45 }), under: std({ color: 0xaeb2b1, roughness: 0.75 }), white: std({ color: 0xf6f8f8, metalness: 0.08, roughness: 0.38 }), stone: std({ color: 0xe9e8e3, roughness: 0.6 }), crease: std({ color: 0x8c8a84, roughness: 0.8 }), dark: std({ color: 0x3f474b, metalness: 0.2, roughness: 0.5 }),
  };
  const B = buffers('white', 'stone', 'crease', 'dark'), P = rrect(W, D, 0.8, lite ? 1 : 3);
  floors(B, { plan: () => P, y0: POD + 1, y1: TOP, F, lite, back: 1.5, tileW: 18, prof: lite ? flatEdge(0.8) : slim }); cap(B, P, TOP, 0.2); const T = rrect(W - 5, D - 6, 0.6, 1, 1.5, -1.5); wall(B.glass, T, TOP, H - 3.4, { tileH: 28, tileW: 18 }); for (const y of [TOP + 3.6, H - 3.6]) { sweep(B.edge, grow(T, 1), y, flatEdge(0.6)); lid(B.edge, grow(T, 0.9), y + 0.6); } wall(B.dark, grow(T, -4), H - 3, H - 0.4); lid(B.roof, grow(T, -4), H - 0.4); greens(B, grow(P, -1.6), TOP + 0.3, 0.8, lite);
  // the net: nodes sit alternately close to the floors and well clear of them
  const K = 6, h = (H - 0.5 - POD) / K, out = (k) => (k % 2 ? 1.9 : 0.35), S: [Pt, Pt, Pt, number][] = [[[-1, 1], [1, 1], [0, 1], 4], [[1, 1], [1, -1], [1, 0], 3], [[1, -1], [-1, -1], [0, -1], 4], [[-1, -1], [-1, 1], [-1, 0], 3]];
  for (const [a, b, nrm, c] of S) { const at = (u, k): V => { const o = out(k), t = u / c, X = W / 2 + o, Z = D / 2 + o; return [nrm[0] ? nrm[0] * X : (a[0] + (b[0] - a[0]) * t) * X, POD + 0.4 + k * h, nrm[1] ? nrm[1] * Z : (a[1] + (b[1] - a[1]) * t) * Z]; }, sd: V = nrm[0] ? [0, 0, 1] : [1, 0, 0], w = lite ? 0.85 : 0.62;
    for (let k = 0; k < K; k++) for (let i = 0; i < c; i++) { const odd = k % 2, lo = (q) => at(q, k), up = (q) => at(q, k + 1); if (!odd) { beam(B.white, lo(i), up(i + 0.5), w, w, sd); beam(B.white, lo(i + 1), up(i + 0.5), w, w, sd); } else { beam(B.white, lo(i + 0.5), up(i), w, w, sd); beam(B.white, lo(i + 0.5), up(i + 1), w, w, sd); } }
    beam(B.white, at(0, K), at(c, K), 1, 0.8, [nrm[0], 0, nrm[1]]); }
  // the stone box on its posts; it reaches further back than the tower
  const cx = 4.6, cz = -12.3, w = 57.8, d = 54.8, pod = rrect(w, d, 0.3, 1, cx, cz); wall(B.stone, pod, 6, POD); lid(B.deck, pod, POD - 0.4); ring(B.stone, grow(pod, -0.6), pod, POD, true); lid(B.under, pod, 6, false); wall(B.glow, grow(pod, -3.5), 0, 6); for (let i = 0; i < 9; i++) { const x = cx - w / 2 + 1 + (i * (w - 2)) / 8; for (const s of [1, -1]) box(B.dark, x, 0, cz + s * (d / 2 - 0.8), 0.7, 6, 0.7); }
  for (const [s, L, n] of [[1, w, 6], [-1, w, 6]] as const) for (let i = 1; i < n; i++) { const x = cx - L / 2 + (L * i) / n + (i % 2 ? 1.2 : -0.8), z = cz + s * (d / 2 + 0.03), v = i % 2 ? 1.9 : -1.6; strip(B.crease, [[x, 30, z], [x + v, 18.6, z], [x - 0.3, 8, z]], 0.42, 0.12, [1, 0, 0]); }
  for (const s of [1, -1]) for (let i = 1; i < 6; i++) { const z = cz - d / 2 + (d * i) / 6 + (i % 2 ? 1 : -1), x = cx + s * (w / 2 + 0.03), v = i % 2 ? 1.9 : -1.6; strip(B.crease, [[x, 30, z], [x, 18.6, z + v], [x, 8, z - 0.3]], 0.42, 0.12, [0, 0, 1]); }
  box(B.pool, cx, POD - 0.3, -32, 30, 0.3, 7); greens(B, grow(pod, -2.4).filter(([, z]) => z < -10), POD - 0.3, 1.2, lite); if (!lite) for (let i = 0; i < 9; i++) palm(B.leaf, B.trunk, -18 + i * 5.6, POD - 0.3, i % 2 ? -25 : -37, 5 + (i % 3), i); greens(B, grow(pod, 5), 0, 1.7, lite); return assemble(B, M, skyward(H));
}

/* Domus Brickell Center (MC+G). A slim charcoal tower with columns of little white balconies, and one bright white line that steps up it
 * like a staircase, four floors at a time, on every side; an open white frame with a garden inside stands on the roof. */
export function createDomusBrickellCenter({ night = false, lite = false } = {}) {
  const H = 121.3, BASE = 9, TOP = 110.5, W = 28, D = 25.5, F = 3.17, N = 32, S = 4, M = {
    ...common(night), glass: glazing(night, { top: '#3a4652', bottom: '#8d99a3', mullion: '#2b3036', seed: 481, lit: night ? 0.5 : 0.08 }), char: std({ color: 0x494b57, roughness: 0.7 }), white: std({ color: 0xf5f3f1, roughness: 0.42 }), lit: std({ color: 0xfff4de, roughness: 0.4, emissive: 0xffd596, emissiveIntensity: night ? 1.7 : 0.35 }), bal: std({ color: 0xd9dade, roughness: 0.5 }), dark: std({ color: 0x2f3138, roughness: 0.65 }),
  };
  const B = buffers('char', 'white', 'lit', 'bal', 'dark'), P = rrect(W, D, 0.2, 1); wall(B.glass, grow(P, -0.7), BASE, TOP, { tileW: 20, tileH: F * 8, v0: BASE }); if (!lite) for (let f = 0; f <= N; f++) sweep(B.dark, grow(P, -0.35), BASE + f * F - 0.25, flatEdge(0.5));
  for (const [nx, nz, L, dep] of [[0, 1, W, D / 2], [1, 0, D, W / 2], [0, -1, W, D / 2], [-1, 0, D, W / 2]] as const) {
    const at = (u, y, o): V => [nx * (dep + o) + nz * u, y, nz * (dep + o) - nx * u], sd: V = [nz, 0, -nx], nm: V = [nx, 0, nz], h = L / 2;
    for (const u of [-0.47, -0.27, -0.06, 0.06, 0.27, 0.47]) beam(B.char, at(u * L, BASE, -0.45), at(u * L, TOP, -0.45), Math.abs(u) > 0.4 ? 1.7 : 1.9, 1, sd);
    const cols = [-0.37, -0.165, 0.165, 0.37], st = lite ? 2 : 1; for (let f = 0; f < N; f += st) for (const u of cols) beam(B.bal, at(u * L - 1.75, BASE + f * F + 0.55, 0.25), at(u * L + 1.75, BASE + f * F + 0.55, 0.25), 1.5, lite ? 1.5 : 0.95, nm);
    // the stair line
    const q = [-0.27, 0, 0.27, 0.5], K = N / S, z = 0.95, y = (k) => BASE + k * S * F; for (let k = 0; k < K; k++) for (let c = 0; c < 3; c++) { if ((k + c) % 2) continue; const u = q[c] * L; beam(B.lit, at(u, y(k), z), at(u, y(k + 1), z), 0.62, 0.9, sd); beam(B.white, at(c ? q[c - 1] * L : -h - 0.3, y(k + 1), z - 0.2), at(u + 0.3, y(k + 1), z - 0.2), 1.3, 0.75, nm); if (c === 2) beam(B.white, at(u, y(k), z - 0.2), at(h + 0.3, y(k), z - 0.2), 1.3, 0.75, nm); }
    // open frame on the roof
    beam(B.white, at(-h - 0.4, TOP + 0.6, -0.1), at(h + 0.4, TOP + 0.6, -0.1), 1.7, 1.5, nm); beam(B.white, at(-h - 0.4, H - 0.8, -0.1), at(h + 0.4, H - 0.8, -0.1), 1.7, 1.6, nm); beam(B.lit, at(-h, H - 1.75, -0.1), at(h, H - 1.75, -0.1), 1, 0.3, nm); for (let i = 0; i <= 5; i++) beam(B.white, at(-h + 0.4 + (i * (L - 0.8)) / 5, TOP + 1, -0.1), at(-h + 0.4 + (i * (L - 0.8)) / 5, H - 1.2, -0.1), 0.85, 0.85, sd);
    beam(B.white, at(-h - 1.2, BASE - 0.6, 0.5), at(h + 1.2, BASE - 0.6, 0.5), 2.4, 1.2, nm); for (let i = 0; i <= (lite ? 4 : 8); i++) beam(B.dark, at(-h + (i * L) / (lite ? 4 : 8), 0, -0.2), at(-h + (i * L) / (lite ? 4 : 8), BASE - 1, -0.2), 0.5, 0.5, sd);
  }
  lid(B.deck, P, TOP + 1); wall(B.white, rrect(11, 9, 0.3, 1, 3, -4), TOP + 1, H - 2.2); lid(B.roof, rrect(11, 9, 0.3, 1, 3, -4), H - 2.2); greens(B, grow(P, -2.6), TOP + 1, 1.1, true); if (!lite) for (let i = 0; i < 6; i++) palm(B.leaf, B.trunk, -10 + i * 4, TOP + 1, 8 - (i % 2) * 2, 4.4 + (i % 2), i); wall(B.glow, grow(P, -1), 0, BASE - 0.8); lid(B.white, grow(P, 1), BASE - 1.1, false);
  greens(B, grow(P, 4.6), 0, 1.6, lite); return assemble(B, M, skyward(H));
}

/* Sage Intracoastal (FSMY). Two rounded stacks of deep white balconies, swept back toward each other and split by one tan seam from top
 * to bottom, standing on a wide box of copper fins raised over a lit ground floor by the water. */
export function createSage({ night = false, lite = false } = {}) {
  const H = 95.8, G = 5, POD = 16.5, BASE = 21, TOP = 93, N = 21, F = (TOP - BASE) / N, n = lite ? 2 : 6, M = {
    ...common(night), glass: glazing(night, { top: '#6f8796', bottom: '#cdc8bc', mullion: '#cbb8a2', seed: 491 }), edge: std({ color: 0xf6f5f2, roughness: 0.4 }), under: std({ color: 0xa9a6a3, roughness: 0.7 }), tan: std({ color: 0xa8907c, metalness: 0.12, roughness: 0.5 }), copper: std({ color: 0xb0694c, metalness: 0.2, roughness: 0.5 }), rust: std({ color: 0x7c4431, roughness: 0.7 }), white: std({ color: 0xf4f1ec, roughness: 0.45 }),
  };
  const B = buffers('tan', 'copper', 'rust', 'white'), lobe = (s): Pt[] => fillet([[s * 1.6, 9.2, 2.6], [s * 15.6, 14.6, 5.6], [s * 15.2, -13.6, 4.6], [s * 1.6, -9.6, 2.6]], n), prof: Pt[] = lite ? [[0, 0], [0, 1.6]] : [[-1.6, -0.35], [-0.2, 0.15], [0, 0.7], [0, 1.45], [-0.3, 1.6]];
  const core = rrect(27, 20, 1.2, 2, 0, -0.4); wall(B.glass, core, BASE, TOP, { tileW: 18, tileH: F * 8, v0: BASE }); box(B.tan, 0, POD, -0.2, 2.9, H - POD - 0.4, 19.8); if (!lite) for (const x of [-1.1, 1.1]) for (const s of [1, -1]) box(B.white, x, POD, s * 9.8, 0.22, H - POD - 0.8, 0.5);
  for (let f = 0; f <= N; f += lite ? 2 : 1) { const y = BASE + f * F; for (const s of [1, -1]) { const P = lobe(s); sweep(B.edge, P, y - 0.45, prof); lid(B.edge, grow(P, -0.35), y + 1.1); lid(B.under, grow(P, -1.5), y - 0.8, false); if (!lite) wall(B.rail, grow(P, -0.25), y + 1.1, y + 1.9); } }
  for (const s of [1, -1]) { lid(B.deck, grow(lobe(s), -0.4), TOP + 0.5); greens(B, grow(lobe(s), -2.4), TOP + 0.5, 0.6, true); } wall(B.tan, rrect(15, 9, 0.5, 1, 0, -2), TOP, H); lid(B.roof, rrect(15, 9, 0.5, 1, 0, -2), H);
  // garden floor, copper box, open ground floor
  wall(B.glow, rrect(26, 18, 1.5, 2), POD, BASE - 0.4); slats(B, rrect(27, 19.4, 0.4, 1), POD, () => BASE - 0.4, 6.6, 0.8, () => 'white'); const pod = rrect(55, 44, 0.8, 2, 0, -3); wall(B.rust, grow(pod, -0.5), G, POD); lid(B.white, pod, G, false); lid(B.deck, pod, POD + 0.2); slats(B, pod, G + 0.4, () => POD - 0.3, lite ? 3 : 1.05, lite ? 1.7 : 0.42, () => 'copper'); for (const y of [G - 0.1, 11, POD - 0.4]) sweep(y === 11 ? B.rust : B.white, grow(pod, 0.3), y, flatEdge(y === 11 ? 0.3 : 0.7)); wall(B.rail, grow(pod, -0.3), POD + 0.4, POD + 1.6);
  wall(B.glow, grow(pod, -5), 0, G); slats(B, grow(pod, -1), 0, () => G, 6.4, 0.7, () => 'tan'); box(B.pool, 0, POD + 0.2, -20, 20, 0.3, 5); for (const s of [1, -1]) greens(B, [[s * 24, 14], [s * 20.5, 16], [s * 24, 8], [s * 18, 12], [s * 24, -6], [s * 24, -14], [s * 23, -21]], POD + 0.3, 1.7, true);
  if (!lite) for (let i = 0; i < 12; i++) palm(B.leaf, B.trunk, (i % 2 ? 1 : -1) * (29 + (i % 3) * 2), 0, 18 - i * 3.4, 8 + (i % 3), i); greens(B, grow(pod, 5).filter(([, z]) => z < 20), 0, 1.7, lite); return assemble(B, M, skyward(H));
}
