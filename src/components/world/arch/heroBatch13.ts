// @ts-nocheck
// Thirteenth batch of hand-built towers: W Pompano Beach, Shoma Bay, Tula, The Residences at Shell Bay and St. Regis Bahia Mar.
// Worked out from the developers' published renderings, Tula's floor plans and a Shell Bay topping-out photo; heights and storeys come
// from our listing data. Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { rrect, grow, ccw, wall, lid, ring, sweep, beam, box, palm, assemble, type Pt } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { flatEdge, greens } from './heroBatch3';
import { buffers, slats } from './heroBatch5';

const slim: Pt[] = [[-0.45, -0.15], [0, 0], [0, 0.4], [-0.3, 0.52]];
const sig = (t) => { const s = Math.max(0, Math.min(1, t)); return s * s * (3 - 2 * s); };
/** One balcony floor: slab edge, underside, top and glass rail. G is the glass line. */
export const floor = (B, P: Pt[], G: Pt[], y, lite, rail = 'clip') => {
  sweep(B.edge, P, y - 0.22, lite ? flatEdge(0.75) : slim); lid(B.edge, grow(P, -0.3), y + 0.28); lid(B.under, grow(P, -0.35), y - 0.36, false);
  if (!lite && rail) wall(B[rail], grow(P, -0.3), y + 0.3, y + 1.35);
};
/** A slab of even depth along a centre line z(x), with round ends. */
const ribbon = (z: (x: number) => number, x0, x1, half, n, k): Pt[] => {
  const at = (x, s) => { const d = (z(x + 0.05) - z(x - 0.05)) / 0.1, l = Math.hypot(1, d); return [x - (d / l) * half * s, z(x) + (half * s) / l] as Pt; }, P: Pt[] = [];
  const end = (x, s) => { const d = (z(x + 0.05) - z(x - 0.05)) / 0.1, a = Math.atan2(d, 1); for (let i = 1; i < k; i++) { const t = a + (s * Math.PI) / 2 - (i / k) * Math.PI; P.push([x + Math.cos(t) * half * 0.62, z(x) + Math.sin(t) * half]); } };
  for (let i = 0; i <= n; i++) P.push(at(x0 + ((x1 - x0) * i) / n, 1)); end(x1, 1); for (let i = n; i >= 0; i--) P.push(at(x0 + ((x1 - x0) * i) / n, -1)); end(x0, -1); return ccw(P);
};
/** Turn finished buffers about the origin and move them, then add them to another set. a: x' = x cos + z sin. */
export const join = (B, C, a, ox, oz) => { const c = Math.cos(a), s = Math.sin(a); for (const k of Object.keys(C)) { const f = C[k], t = (B[k] ||= { p: [], n: [], uv: [] }); for (let i = 0; i < f.p.length; i += 3) { t.p.push(f.p[i] * c + f.p[i + 2] * s + ox, f.p[i + 1], -f.p[i] * s + f.p[i + 2] * c + oz); t.n.push(f.n[i] * c + f.n[i + 2] * s, f.n[i + 1], -f.n[i] * s + f.n[i + 2] * c); } for (const u of f.uv) t.uv.push(u); } };

/* W Pompano Beach (Nichols Architects). A white-edged slab that sways from the road back toward the beach, with one strip of blue
 * glass from bottom to top and an open bronze-posted ring for a crown. The base has bronze slats in the middle and white ribs that
 * lean out at each end, under a garden. Front (+z) is south; the road is at -x, the ocean at +x. */
export function createWPompano({ night = false, lite = false } = {}) {
  const H = 83, POD = 15.5, N = 19, F = 3.25, Y0 = POD + 1.6, TOP = Y0 + N * F, M = {
    ...common(night), glass: glazing(night, { top: '#5a6d78', bottom: '#a3aeb0', mullion: '#c3b8a6', seed: 751 }), blue: glazing(night, { top: '#5f8db5', bottom: '#a9c6da', mullion: '#dce6ec', seed: 752 }, { roughness: 0.08, metalness: 0.55 }), edge: std({ color: 0xf6f4ef, roughness: 0.45 }), under: std({ color: 0xd9cfc0, roughness: 0.7 }), clip: std({ color: 0xdfe9ee, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.35 }), bronze: std({ color: 0xa9845e, roughness: 0.5, metalness: 0.25 }), dark: std({ color: 0x6b4d38, roughness: 0.6 }), white: std({ color: 0xf5f2ec, roughness: 0.5 }), stone: std({ color: 0xcdbca6, roughness: 0.75 }),
  };
  const B = buffers('blue', 'clip', 'bronze', 'dark', 'white', 'stone'), z = (x) => 1 - 19 * sig((x + 27) / 46), P = ribbon(z, -34, 34, 11.5, lite ? 14 : 34, lite ? 5 : 10), G = grow(P, -2.1);
  wall(B.glass, G, POD, TOP, { tileW: 15, tileH: F * 8, v0: Y0 }); for (let f = 0; f <= N; f += lite ? 2 : 1) floor(B, P, G, Y0 + f * F, lite);
  // the blue strip on the front, bronze party walls between balconies
  const on = (x, s, o) => { const d = (z(x + 0.05) - z(x - 0.05)) / 0.1, l = Math.hypot(1, d); return [x - (d / l) * (11.5 * s + o), z(x) + (11.5 * s + o) / l]; };
  const front = Array.from({ length: 6 }, (_, i) => on(-22 + i * 2.3, 1, 0.35)); wall(B.blue, ccw([...front, ...Array.from({ length: 6 }, (_, i) => on(-10.5 - i * 2.3, 1, -2.6))] as Pt[]), POD, TOP + 0.6, { tileW: 11, tileH: F * 8, v0: Y0 });
  if (!lite) for (const s of [1, -1]) for (let i = 0; i < 9; i++) { const x = -32 + i * 8; if (s > 0 && x > -24 && x < -8) continue; const p = on(x, s, -1.1); box(B.bronze, p[0], Y0, p[1], 0.35, TOP - Y0, 1.9); }
  // crown: set-back glass rooms, posts and the floating ring
  lid(B.deck, grow(P, -0.3), TOP + 0.4); wall(B.glass, grow(P, -4.5), TOP, TOP + 3); lid(B.roof, grow(P, -4.5), TOP + 3); const T = H - 1.5, Q = grow(P, -2.6); sweep(B.edge, P, T, flatEdge(1.5)); sweep(B.edge, Q, T, flatEdge(1.5)); ring(B.edge, Q, P, T + 1.5, true); ring(B.edge, Q, P, T, false);
  const step = lite ? 5 : 4, R = grow(P, -1.2); for (let i = 0; i < R.length; i += step) box(B.bronze, R[i][0], TOP, R[i][1], 0.8, T - TOP, 0.8);
  // base
  const base: Pt[] = ccw([[-50, 45], [-42, 53], [44, 53], [50, 47], [50, -30], [-46, -30], [-50, -26]]); wall(B.stone, grow(base, -0.9), 0, POD - 1, { tileW: 20, tileH: 20 }); wall(B.glow, grow(base, -0.7), 0, 4.6); sweep(B.white, base, POD - 1.4, flatEdge(1.4)); lid(B.deck, base, POD - 0.1);
  for (const y of [5, 9.7]) box(B.bronze, -2, y, 52.8, 56, 0.7, 1.2); for (let i = 0; i < 6; i++) box(B.bronze, -30 + i * 11.2, 0, 53, 0.9, POD - 1.2, 1); box(B.dark, -2, 10.4, 52.4, 56, POD - 11.8, 0.6);
  for (let i = 0; i < (lite ? 24 : 56); i++) box(B.bronze, -29.5 + (i * 55) / (lite ? 23 : 55), 5.6, 52.6, lite ? 1 : 0.5, 4.1, 0.5);
  const m = lite ? 9 : 20; for (let i = 0; i < m; i++) { const u = i / (m - 1); beam(B.white, [28 + u * 17, 4.8, 51.4], [27 + u * 20, POD - 1, 54], 0.35, 1.1, [1, 0, 0]); beam(B.white, [-49.2, 4.8, 42 - u * 34], [-51.4, POD - 1, 43 - u * 36], 0.35, 1.1, [0, 0, 1]); beam(B.white, [49.4, 4.8, 44 - u * 40], [51.6, POD - 1, 45 - u * 42], 0.35, 1.1, [0, 0, 1]); }
  box(B.pool, 22, POD, 26, 34, 0.4, 9); greens(B, [...rrect(92, 74, 6, 5, 0, 11), [-20, 30], [-12, 36], [-28, 38], [-4, 40], [4, 24]], POD, 1.3, lite); greens(B, Array.from({ length: 18 }, (_, i) => [-46 + i * 5.4, 58] as Pt), 0, 1.1, lite);
  if (!lite) for (let i = 0; i < 20; i++) palm(B.leaf, B.trunk, i < 12 ? -48 + i * 8.4 : 56, 0, i < 12 ? 61 : 50 - (i - 12) * 10, 9 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* Shoma Bay. A tall grey-white bar cut into upright zones of slightly different height: two glass strips in bronze frames, stacks of
 * dark-railed balconies and glass corners. A bronze line jumps across the middle. Beside it a long garage with brown louvres over an
 * arcade of shops, turned to follow the bend of the causeway. Front (+z) looks to the causeway; east is at -x. */
export function createShomaBay({ night = false, lite = false } = {}) {
  const H = 86.1, Y0 = 9, N = 22, F = 3.3, X = 33, Z = 14, M = {
    ...common(night), glass: glazing(night, { top: '#5d666b', bottom: '#b39c82', mullion: '#e2ddd6', seed: 761 }), strip: glazing(night, { top: '#8a7460', bottom: '#d1b48f', mullion: '#a8845f', seed: 762, lit: night ? 0.6 : 0.08 }), edge: std({ color: 0xd6d4d0, roughness: 0.6 }), under: std({ color: 0xb9aa9a, roughness: 0.7 }), wallw: std({ color: 0xe9e8e5, roughness: 0.7 }), bronze: std({ color: 0x8a6343, roughness: 0.45, metalness: 0.35 }), dark: std({ color: 0x3f342c, roughness: 0.6 }), railb: std({ color: 0x80604d, roughness: 0.4, metalness: 0.2, transparent: true, opacity: 0.75, side: 2 }), grey: std({ color: 0x9da2a6, roughness: 0.75 }), louvre: std({ color: 0x8d6a4c, roughness: 0.65 }), gold: std({ color: 0xc79a55, roughness: 0.5, emissive: 0xc98a3a, emissiveIntensity: night ? 0.9 : 0.12 }), wood: std({ color: 0xb79579, roughness: 0.6 }),
  };
  const B = buffers('strip', 'wallw', 'bronze', 'dark', 'railb', 'grey', 'louvre', 'gold', 'wood'), tops = [[-X, -15, 80.5], [-15, 5, 82.5], [5, 22, 84], [22, X, H - 1]];
  // zones, from east (-x) to west
  for (const [a, b, t] of tops) { const Q = rrect(b - a, 2 * Z - 2.4, 0.3, 1, (a + b) / 2, 0); wall(B.glass, Q, Y0 - 1, t - 2, { tileW: 11, tileH: F * 8, v0: Y0 }); wall(B.wallw, grow(Q, 0.15), t - 2.4, t); lid(B.roof, Q, t - 0.6); }
  // white piers front and back, leaving windows
  const pier = (x, w, y1) => { for (const s of [1, -1]) box(B.wallw, x, Y0 - 1, s * (Z - 1), w, y1 - Y0 + 1, 0.7); };
  for (const [x, w, t] of [[-31.8, 1.8, 80.5], [-24, 1.6, 80.5], [-16.2, 1.6, 81], [-5.6, 1.4, 82.5], [13.2, 1.8, 84], [16.4, 1.2, 84], [19.4, 2, 84], [22.4, 1.2, 84.5]]) pier(x, w, t);
  // bronze-framed glass strips rising past the roof
  for (const [x, w, t] of [[-10.8, 6.6, 83.4], [1, 6.6, 85.4]]) for (const s of [1, -1]) { const z0 = s * (Z + 0.2); wall(B.strip, rrect(w, 2.4, 0.1, 1, x, z0 - s * 1.0), Y0, t - 1, { tileW: 7, tileH: F * 8, v0: Y0 }); for (const d of [-1, 1]) box(B.bronze, x + (d * w) / 2, Y0, z0, 0.7, t - Y0, 2); box(B.bronze, x, t - 0.8, z0, w + 0.7, 0.8, 2); }
  // balcony stacks, and the round glass corners at the west end
  const st = lite ? 2 : 1; for (let f = 0; f < N; f += st) { const y = Y0 + f * F;
    for (const [x, w] of [[-28, 5.4], [-20, 5.6], [-3.6, 2.6], [8.6, 7]]) for (const s of [1, -1]) { box(B.edge, x, y - 0.2, s * (Z + 0.2), w, 0.45, 2.6); box(B.railb, x, y + 0.3, s * (Z + 1.4), w, lite ? 0.9 : 1, 0.12); }
    for (const s of [1, -1]) { const c = rrect(8.6, 8.6, 2.6, lite ? 1 : 4, X - 2.6, s * (Z - 2.6)); sweep(B.edge, c, y - 0.25, flatEdge(0.55)); lid(B.edge, c, y + 0.3); lid(B.under, c, y - 0.25, false); if (!lite) wall(B.railb, grow(c, -0.15), y + 0.3, y + 1.3, { pick: (nx, nz) => nx > 0.1 || nz * s > 0.1 }); }
    box(B.edge, -X - 0.4, y - 0.2, 0, 1.8, 0.45, 9); box(B.railb, -X - 1.3, y + 0.3, 0, 0.12, 1, 9); }
  for (const z of [-11, -5.4, 5.4, 11]) box(B.wallw, -X - 0.1, Y0, z, 0.7, 80.5 - Y0, 1.6);
  for (const s of [1, -1]) { const c = rrect(9.6, 9.6, 2.8, lite ? 2 : 4, X - 3, s * (Z - 3)); sweep(B.wallw, c, H - 1.4, flatEdge(1.4)); lid(B.wallw, c, H); lid(B.under, c, H - 1.4, false); box(B.wallw, X - 6.6, Y0, s * (Z - 0.8), 1, H - Y0 - 1, 1); }
  // the bronze line, fins on the east crown, roof plant and trees
  for (const s of [1, -1]) { const z0 = s * (Z + 1.6), y = 47; for (const [a, b, h] of [[-32, -14.4, y - 5], [4.6, 17, y], [17, X + 1.6, y + 9.5]]) box(B.bronze, (a + b) / 2, h, z0, b - a, 0.8, 1.2); box(B.bronze, 17, y, z0, 0.8, 10.2, 1.2); box(B.wood, 24.8, y + 1, z0 - s * 1.7, 14, 8.4, 0.5); for (let i = 0; i < (lite ? 9 : 18); i++) box(B.dark, -32.5 + (i * 17) / (lite ? 8 : 17), 74.5, s * (Z - 0.4), 0.45, 7, 1.3); }
  for (let i = 0; i < (lite ? 7 : 14); i++) box(B.dark, -X, 74.5, -Z + 1.5 + (i * (2 * Z - 3)) / (lite ? 6 : 13), 1.2, 7, 0.45); box(B.grey, 12, 83, 0, 12, 3, 10); greens(B, [[27, 6], [27, -6], [24, 0]], H - 1.5, 0.7, true);
  // lobby base behind slim posts
  const base = rrect(2 * X + 6, 2 * Z + 8, 1, 1, 0, 1); wall(B.glow, grow(base, -2), 0, Y0 - 3); wall(B.dark, grow(base, -1.6), Y0 - 3.4, Y0 - 1); lid(B.deck, base, Y0 - 0.9); sweep(B.wallw, base, Y0 - 1.5, flatEdge(0.8)); slats(B, grow(base, -0.3), 0, () => Y0 - 1.4, lite ? 4 : 1.8, 0.3, () => 'bronze');
  // garage wing: own axes (front +z), turned into place afterwards
  const C = buffers('strip', 'wallw', 'bronze', 'dark', 'railb', 'grey', 'louvre', 'gold', 'wood'), g = rrect(80, 44, 0.5, 1, -2, 0); wall(C.glow, grow(g, -4), 0, 6.5); wall(C.dark, grow(g, -1), 6.5, 25); lid(C.roof, g, 25); sweep(C.wallw, g, 6.3, flatEdge(0.8)); sweep(C.wallw, g, 25, flatEdge(1.2)); lid(C.under, g, 6.3, false);
  for (let f = 0; f < 5; f++) for (const s of [1, -1]) box(C.louvre, -2, 11.6 + f * 2.7, s * 21.6, 74, 1.9, 0.5); for (const x of [-41.4, 37.4]) for (let f = 0; f < 5; f++) box(C.louvre, x, 11.6 + f * 2.7, 0, 0.5, 1.9, 38);
  for (const s of [1, -1]) for (let i = 0; i < (lite ? 20 : 50); i++) box(C.gold, -38.5 + (i * 73) / (lite ? 19 : 49), 7.2, s * 21.6, lite ? 0.8 : 0.45, 3.6, 0.7); for (let i = 0; i < 9; i++) { for (const s of [1, -1]) { box(C.wallw, -40 + i * 9.5, 0, s * 21, 1, 6.4, 1); box(C.wallw, -40 + i * 9.5, 11, s * 21.8, 0.7, 14, 0.7); } }
  box(C.grey, 26, 25, -4, 22, 6.5, 30); box(C.wood, 36, 0, 14, 9, 37, 13); box(C.wallw, 36, 37, 14, 10, 1, 14); greens(C, [[20, 6], [24, 8], [29, 8], [17, -8]], 31.5, 0.8, true); join(B, C, 0.506, -89, 26);
  greens(B, Array.from({ length: 12 }, (_, i) => [-30 + i * 5.6, 22] as Pt), 0, 1.2, lite); if (!lite) for (let i = 0; i < 10; i++) palm(B.leaf, B.trunk, -28 + i * 6.6, 0, 24, 7 + (i % 3), i); return assemble(B, M, skyward(H));
}

/* Tula Residences (M77R). White balcony rings with round corners round a warm stone-coloured body cut by tall windows; in places the
 * rings swell or step. It stands at the north end of a five-storey base with the pool on the south end. Front (+z) is the bay (west);
 * south at +x. */
export function createTula({ night = false, lite = false } = {}) {
  const H = 73.4, POD = 18, N = 16, F = 3.32, TOP = POD + N * F, k = lite ? 2 : 5, M = {
    ...common(night), glass: glazing(night, { top: '#5b6468', bottom: '#a99b8a', mullion: '#6d6259', seed: 771 }), edge: std({ color: 0xf2eee7, roughness: 0.5 }), under: std({ color: 0xd3c7b8, roughness: 0.7 }), clip: std({ color: 0xd8e2e2, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.4 }), stone: std({ color: 0xc4b3a1, roughness: 0.8 }), brass: std({ color: 0xa48c64, roughness: 0.4, metalness: 0.5 }), white: std({ color: 0xece6dc, roughness: 0.6 }),
  };
  const B = buffers('clip', 'stone', 'brass', 'white'), body = rrect(30, 27, 0.2, 1, 0, 0); wall(B.glass, body, POD, TOP, { tileW: 11, tileH: F * 8, v0: POD });
  // stone piers between the windows
  for (const s of [1, -1]) { for (const x of [-14.6, -9.4, -6.2, -1.6, 1.8, 6.6, 9.8, 14.6]) box(B.stone, x, POD, s * 13.5, x % 2 ? 1.5 : 1.7, TOP - POD, 0.9); for (const z of [-13, -8, -5, -0.6, 2.6, 7.4, 13]) box(B.stone, s * 15, POD, z, 0.9, TOP - POD, 1.6); }
  // rings: straight above, with swelling corners in the lower half
  const ringAt = (f): Pt[] => { const low = f < 8, a = low ? (f % 2 ? 1.3 : 0.2) : f % 4 === 3 ? 0.8 : 0, P = rrect(35.4, 32, 3, k); if (!low && !a) return P; return ccw(rrect(35.4, 32, 3, lite ? 3 : 7).flatMap((p, i, A) => { const q = A[(i + 1) % A.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = L > 8 ? (lite ? 4 : 12) : 1; return Array.from({ length: n }, (_, j) => { const x = p[0] + ((q[0] - p[0]) * j) / n, z = p[1] + ((q[1] - p[1]) * j) / n, w = a * (sig((Math.abs(x) - 7) / 5) * sig((Math.abs(z) - 6) / 5)); return [x + Math.sign(x) * w, z + Math.sign(z) * w] as Pt; }); })); };
  for (let f = 0; f <= N; f += lite ? 2 : 1) { const y = POD + f * F, P = ringAt(f); floor(B, P, body, y, lite, f < N ? 'clip' : ''); if (!lite && f < N && f % 2) greens(B, [[16, 14.2], [-16, -14.2]], y + 0.3, 0.42, true); if (!lite && f < N) sweep(B.brass, grow(P, -0.3), y + 1.32, [[0, 0], [0, 0.09]]); }
  // roof rooms
  const top = rrect(24, 20, 1, k); wall(B.glass, top, TOP, H - 1); sweep(B.edge, grow(top, 1.6), H - 1, flatEdge(0.8)); lid(B.roof, grow(top, 1.5), H - 0.2); lid(B.under, grow(top, 1.5), H - 1, false); greens(B, [[14, 12], [-14, 12], [14, -12]], TOP + 0.3, 0.7, true);
  // base with pool deck to the south
  const base = rrect(57, 38, 1.4, k, 9.5, 0); wall(B.stone, grow(base, -0.6), 0, POD - 0.6); wall(B.glow, grow(base, -0.5), 0, 4); for (let i = 1; i < 5; i++) { const y = 1 + i * 3.4; sweep(B.white, base, y, flatEdge(0.9)); if (!lite) slats(B, grow(base, -0.35), y + 0.9, () => y + 3.4, 2.4, 0.4, () => 'white'); } sweep(B.white, base, POD - 1.1, flatEdge(1.2)); lid(B.deck, base, POD - 0.2);
  box(B.pool, 28, POD - 0.1, 3, 8, 0.35, 20); greens(B, [[36, 15], [36, 8], [36, -4], [36, -14], [22, 17], [30, 17], [24, -16], [31, -16]], POD - 0.1, 0.9, lite); greens(B, Array.from({ length: 10 }, (_, i) => [-16 + i * 5.6, 22] as Pt), 0, 1.1, lite); return assemble(B, M, skyward(H));
}

/* The Residences at Shell Bay (Kobi Karp). A white slab: deep terraces stacked on the long sides, smooth blue glass at the ends, an
 * arcade at the foot and a thin white frame floating over the roof garden. A low planted garage stands behind it. Front (+z) is the
 * north side, toward the clubhouse; west at +x. */
export function createShellBay({ night = false, lite = false } = {}) {
  const H = 68.7, Y0 = 8, N = 17, F = 3.2, TOP = Y0 + N * F, X = 30, Z = 13, k = lite ? 1 : 3, M = {
    ...common(night), glass: glazing(night, { top: '#5e7f92', bottom: '#a6bcc6', mullion: '#e3eaec', seed: 781 }, { roughness: 0.12, metalness: 0.45 }), blue: glazing(night, { top: '#4d7f9f', bottom: '#8fb7cb', mullion: '#cfdde4', seed: 782 }, { roughness: 0.08, metalness: 0.55 }), edge: std({ color: 0xfaf9f5, roughness: 0.45 }), under: std({ color: 0xe4e0d6, roughness: 0.7 }), clip: std({ color: 0xdfe9ee, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.35 }), white: std({ color: 0xf7f5f0, roughness: 0.5 }), green: glazing(night, { top: '#2f4d4c', bottom: '#547573', mullion: '#25393a', seed: 783 }), tile: std({ color: 0xc7bda9, roughness: 0.8 }),
  };
  const B = buffers('blue', 'clip', 'white', 'green', 'tile'), oz = 8, P = rrect(2 * X, 2 * Z, 0.8, k, 0, oz), G = rrect(2 * X - 2.4, 2 * Z - 5.6, 0.2, 1, 0, oz);
  wall(B.glass, G, Y0, TOP, { tileW: 14, tileH: F * 8, v0: Y0 }); for (const s of [1, -1]) wall(B.blue, rrect(1.6, 2 * Z - 7.5, 0.1, 1, s * (X - 0.9), oz), Y0, TOP, { tileW: 11, tileH: F * 8, v0: Y0 });
  for (let f = 0; f <= N; f += lite ? 2 : 1) floor(B, P, G, Y0 + f * F, lite, f < N ? 'clip' : ''); if (!lite) for (let i = 0; i < 7; i++) for (const s of [1, -1]) box(B.white, -21 + i * 7, Y0, oz + s * (Z - 1.7), 0.35, TOP - Y0, 2.2);
  // roof garden, glass rooms and the floating frame
  const room = rrect(30, 11, 0.5, 1, 0, oz); wall(B.glass, room, TOP, TOP + 3); lid(B.roof, room, TOP + 3); const T = H - 1.1, O = rrect(2 * X, 2 * Z, 0.4, 1, 0, oz), I = grow(O, -3); sweep(B.white, O, T, flatEdge(1.1)); sweep(B.white, I, T, flatEdge(1.1)); ring(B.white, I, O, T + 1.1, true); ring(B.white, I, O, T, false);
  for (const x of [-X + 1.5, -X / 3, X / 3, X - 1.5]) for (const s of [1, -1]) box(B.white, x, TOP, oz + s * (Z - 1.5), 0.6, T - TOP, 0.6); greens(B, [[-24, oz + 8], [-20, oz - 7], [-12, oz + 9], [0, oz + 9], [13, oz - 9], [21, oz + 7], [25, oz - 6]], TOP + 0.3, 1, true);
  // arcade
  wall(B.glow, grow(P, -3.5), 0, 5); wall(B.white, grow(P, 0.2), 6, Y0 - 0.2); lid(B.under, P, 6, false); slats(B, grow(P, -0.3), 0, () => 6.2, 5.2, 1.3, () => 'white'); box(B.white, 4, 4.6, oz + Z + 7, 22, 0.8, 12); for (const x of [-6, 14]) box(B.white, x, 0, oz + Z + 12, 0.8, 4.7, 0.8);
  // planted garage to the south
  const g = rrect(70, 26, 1.5, k, -4, -20); wall(B.green, g, 0, 11.6, { tileW: 14, tileH: 24 }); for (const y of [3.6, 7.4, 11.2]) sweep(B.white, grow(g, 0.25), y, flatEdge(0.5)); lid(B.deck, g, 11.7); box(B.pool, -4, 11.7, -22, 26, 0.35, 8); greens(B, [...rrect(64, 20, 2, 4, -4, -20), [-30, -20], [22, -20]], 11.7, 1.2, lite);
  greens(B, Array.from({ length: 12 }, (_, i) => [-34 + i * 6.2, oz + Z + (i > 3 && i < 9 ? 17 : 6)] as Pt), 0, 1.6, lite); if (!lite) for (let i = 0; i < 12; i++) palm(B.leaf, B.trunk, i % 2 ? -46 : 42, 0, -34 + i * 5.2, 8 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* The St. Regis Residences, Bahia Mar (Arquitectonica). Two matching towers whose floors swell at the ends and dip in the middle, with
 * white ring crowns on slender posts. One shows its broad side to the south marina, the other stands end-on beside it. Shared planted
 * base with a rounded front. Front (+z) is south; the ocean is at +x. */
export function createStRegisBahiaMar({ night = false, lite = false } = {}) {
  const H = 78.3, POD = 11, N = 19, F = 3.2, Y0 = POD + 1.4, TOP = Y0 + N * F, n = lite ? 26 : 64, M = {
    ...common(night), glass: glazing(night, { top: '#4a5b6b', bottom: '#93a2ab', mullion: '#e2ddd3', seed: 791 }, { roughness: 0.12, metalness: 0.45 }), edge: std({ color: 0xf4f1ea, roughness: 0.45 }), under: std({ color: 0xd8d1c4, roughness: 0.7 }), clip: std({ color: 0xdfe9ee, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.35 }), white: std({ color: 0xf2eee6, roughness: 0.5 }), fin: std({ color: 0xb9b3a8, roughness: 0.6 }), steel: std({ color: 0xb8b9b8, roughness: 0.35, metalness: 0.5 }),
  };
  const B = buffers('clip', 'white', 'fin', 'steel');
  // long plan: full round ends, sides that dip in the middle with a small ripple
  const plan = (s = 1): Pt[] => ccw(Array.from({ length: n }, (_, i) => { const t = (i / n) * Math.PI * 2, c = Math.cos(t), q = Math.sin(t), x = 29 * Math.sign(c) * Math.abs(c) ** 0.7, z = 14 * Math.sign(q) * Math.abs(q) ** 0.62; return [x * s, z * (0.8 + 0.2 * sig((Math.abs(x) - 3) / 17)) * s + (q > 0 ? 1 : -1) * 0.35 * Math.cos(x * 0.45) * Math.min(1, Math.abs(q) * 1.6)] as Pt; }));
  const tower = () => { const C = buffers('clip', 'white', 'fin', 'steel'), P = plan(), G = grow(P, -2.3); wall(C.glass, G, POD, TOP, { tileW: 15, tileH: F * 8, v0: Y0 }); for (let f = 0; f <= N; f += lite ? 2 : 1) floor(C, P, G, Y0 + f * F, lite);
    const S = grow(P, -2); for (let i = 0; i < (lite ? 8 : 14); i++) { const p = S[Math.floor(((i + 0.5) / (lite ? 8 : 14)) * S.length)]; box(C.white, p[0], POD, p[1], 1, TOP - POD, 1); }
    const R = grow(P, -5); wall(C.fin, R, TOP, TOP + 3.4); lid(C.roof, R, TOP + 3.4); if (!lite) slats(C, grow(R, 0.5), TOP + 0.4, () => TOP + 4, 1.6, 0.45, () => 'white'); const T = H - 1.3, I = grow(P, -2.2); sweep(C.edge, P, T, flatEdge(1.3)); sweep(C.edge, I, T, flatEdge(1.3)); ring(C.edge, I, P, T + 1.3, true); ring(C.edge, I, P, T, false);
    const O = grow(P, -1.2); for (let i = 0; i < 10; i++) { const p = O[Math.floor((i / 10) * O.length)]; box(C.steel, p[0], TOP, p[1], 0.7, T - TOP, 0.7); } return C; };
  join(B, tower(), 0.1, -36, 0); join(B, tower(), Math.PI / 2 + 0.12, 32, -13);
  // base
  const base: Pt[] = ccw([[-74, 26], [-12, 28], [18, 30], ...Array.from({ length: k7(lite) }, (_, i) => { const t = Math.PI / 2 - (i / (k7(lite) - 1)) * (Math.PI / 2); return [34 + Math.cos(t) * 24, 7 + Math.sin(t) * 24] as Pt; }), [58, -52], [-74, -40]]); wall(B.glow, grow(base, -3), 0, POD - 2.2); lid(B.under, base, POD - 2, false); sweep(B.white, base, POD - 2, flatEdge(2.2)); lid(B.deck, base, POD + 0.2); slats(B, grow(base, -2), 0, () => POD - 1.9, lite ? 14 : 8, 0.9, () => 'white');
  box(B.pool, -4, POD + 0.2, -8, 10, 0.4, 30); greens(B, [[-68, 20], [-60, 22], [-8, 20], [-2, 23], [6, 24], [52, 10], [54, -4], [54, -20], [54, -36], [10, -44], [-6, -36], [-24, -34], [-46, -34], [-66, -30], [-70, -8], [-10, 6], [6, 4], [6, -26]], POD + 0.2, 1.8, lite);
  greens(B, Array.from({ length: 22 }, (_, i) => [-72 + i * 6.2, 35 + (i % 3)] as Pt), 0, 1.5, lite); if (!lite) for (let i = 0; i < 16; i++) palm(B.leaf, B.trunk, -70 + i * 8.6, 0, 40, 9 + (i % 4), i); return assemble(B, M, skyward(H));
}
const k7 = (lite) => (lite ? 3 : 8);
