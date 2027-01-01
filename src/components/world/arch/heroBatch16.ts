// @ts-nocheck
// Sixteenth batch of hand-built towers: Ritz-Carlton Fort Lauderdale Beach, The Delmore, The Rider, Surf House and 7200 Collins.
// Worked out from the developers' published renderings; storeys and heights come from our listing data.
// Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { rrect, grow, wall, lid, sweep, beam, box, palm, assemble, type Pt } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { flatEdge, greens } from './heroBatch3';
import { buffers, slats } from './heroBatch5';
import { floor, join } from './heroBatch13';
import { clip, soft } from './heroBatch14';

/** Points on a circular arc, for curved brackets and loops. */
const arc = (cx, cy, rx, ry, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });

/* The Ritz-Carlton Residences, Fort Lauderdale Beach (Garcia Stromberg). Twin towers on one long ribbed base beside the Intracoastal:
 * white slabs, dark corner balconies and white-framed glass bays that slide left and right from floor to floor, garden pergolas on top
 * and a pool deck between. Front (+z) is the water, to the west; south at +x. */
export function createRitzLauderdale({ night = false, lite = false } = {}) {
  const Y0 = 11, N = 10, F = 3.3, TOP = Y0 + N * F, H = TOP + 5, M = {
    ...common(night), glass: glazing(night, { top: '#1f3340', bottom: '#40606f', mullion: '#171d21', seed: 901 }, { roughness: 0.1, metalness: 0.45 }), blue: glazing(night, { top: '#4f8fc0', bottom: '#b7d5e6', mullion: '#eef2f2', seed: 902 }, { roughness: 0.08, metalness: 0.5 }), edge: std({ color: 0xf5f3ee, roughness: 0.45 }), under: std({ color: 0xd8d2c8, roughness: 0.7 }), clip: std({ color: 0x3f7ea6, roughness: 0.1, metalness: 0.3, transparent: true, opacity: 0.55 }), white: std({ color: 0xf0eeea, roughness: 0.55 }), rib: std({ color: 0xc9c8c3, roughness: 0.55, metalness: 0.15 }),
  };
  const B = buffers('blue', 'clip', 'white', 'rib');
  for (const s of [-1, 1]) { const C = buffers('blue', 'clip', 'white', 'rib');
    // inner corners cut back; s mirrors the tower
    const P: Pt[] = soft([[-17 * s, 15], [11 * s, 15], [17 * s, 9], [17 * s, -11], [13 * s, -15], [-17 * s, -15]], 0.8, lite ? 1 : 2), G = grow(P, -2.6); wall(C.glass, G, Y0, TOP, { tileW: 11, tileH: F * 8, v0: Y0 });
    for (let f = 0; f <= N; f += lite ? 2 : 1) floor(C, P, G, Y0 + f * F, lite);
    for (let f = 0; f < N; f++) { const x = (f % 2 ? 1.6 : -5.2) * s, y = Y0 + f * F, W = f % 2 ? 15 : 17; wall(C.blue, rrect(W, 3, 0.05, 1, x, 13.3), y + 0.45, y + F - 0.45, { tileW: 9, tileH: F * 8, v0: Y0 }); box(C.white, x, y + F - 0.45, 13.3, W + 0.5, 0.3, 3.5); box(C.white, x, y + 0.2, 13.3, W + 0.5, 0.28, 3.5); for (const e of [-1, 1]) box(C.white, x + e * (W / 2 + 0.15), y + 0.2, 13.3, 0.32, F - 0.4, 3.5); }
    // plain white walls in the middle of the flanks
    for (const e of [-1, 1]) { box(C.white, e * 15.6, Y0 - 1, -1, 1.6, N * F + 1, 9.5); box(C.glass, e * 16.42, Y0, -1, 0.1, N * F - 1, 2.6); }
    lid(C.deck, grow(P, -0.4), TOP + 0.35); box(C.white, 1 * s, TOP, -4, 14, 3.4, 9);
    for (let i = 0; i <= 4; i++) for (const z of [2, 11]) box(C.white, -9 * s + i * 4.4 * s, TOP, z, 0.4, 3.8, 0.4); for (let i = 0; i < 9; i++) box(C.white, -9 * s + i * 2.2 * s, TOP + 3.7, 6.5, 0.35, 0.4, 11); greens(C, [[-9, 3], [-4, 11], [0, 3], [4, 11], [8, 4], [-9, 10]].map(([x, z]) => [x * s, z] as Pt), TOP + 3.6, 0.75, true); greens(C, [[-15, 13], [-15, 0], [-15, -12], [13, -12], [14, 8], [0, 13.6]].map(([x, z]) => [x * s, z] as Pt), TOP + 0.3, 0.55, true);
    join(B, C, 0, s * 27, 0); }
  // the base: a glassy ground floor, a ribbed band above it, the pool deck on top
  const base = soft([[-54, 18], [52, 18], [55, 8], [55, -21], [-54, -21]], [2, 6, 4, 2, 2], lite ? 2 : 5); wall(B.glow, grow(base, -2.4), 0, 4.6); lid(B.under, base, 4.6, false); wall(B.rib, base, 4.6, Y0 - 1); if (!lite) slats(B, grow(base, 0.12), 4.9, () => Y0 - 1.3, 1.3, 0.45, () => 'white'); sweep(B.edge, grow(base, 0.4), Y0 - 1, flatEdge(0.9)); lid(B.deck, base, Y0 - 0.1); sweep(B.edge, grow(base, 0.3), 4.2, flatEdge(0.7));
  box(B.pool, 0, Y0 - 0.05, 6, 11, 0.25, 7); box(B.pool, 49, Y0 - 0.05, 6, 5, 0.25, 12); greens(B, [[-7, 14], [7, 14], [-7, -4], [7, -8], [0, -14], [50, -8], [-50, 12], [-50, -8]], Y0, 0.8, lite);
  for (let i = 0; i < 12; i++) box(B.white, -48 + i * 8.8, 0, 17, 0.7, 4.6, 0.7); greens(B, Array.from({ length: 16 }, (_, i) => [-54 + i * 7.2, 23] as Pt), 0, 1.1, lite); if (!lite) for (let i = 0; i < 16; i++) palm(B.leaf, B.trunk, -52 + i * 7, 0, 26 + (i % 2) * 2, 7 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* The Delmore, Surfside (Zaha Hadid Architects). Two terraced wings with a deep cleft between them and a glass-bottomed pool across the
 * top. Bronze decks with full round ends step back as they rise and curl into one another in loops near the cleft; open tilted frames
 * crown both wings. Front (+z) is the ocean, to the east; north at +x. */
export function createDelmore({ night = false, lite = false } = {}) {
  const Y0 = 4.4, N = 10, F = 3.35, TOP = Y0 + N * F, H = TOP + 6.1, k = lite ? 3 : 7, M = {
    ...common(night), glass: glazing(night, { top: '#6d7475', bottom: '#c4b69f', mullion: '#8a7565', seed: 911 }), edge: std({ color: 0xbd9880, roughness: 0.42, metalness: 0.2 }), under: std({ color: 0xa88670, roughness: 0.6 }), clip: std({ color: 0xdcebf1, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.5 }), rib: std({ color: 0x7d6558, roughness: 0.6, metalness: 0.2 }), aqua: std({ color: 0x45c4d2, roughness: 0.1, metalness: 0.2, emissive: 0x1a7f90, emissiveIntensity: night ? 0.7 : 0.15 }),
  };
  const B = buffers('clip', 'rib', 'aqua');
  for (const s of [-1, 1]) { const plan = (f): Pt[] => { const t = f / N, X = 24.5 - 7 * Math.pow(t, 1.35), w = X - 4; return rrect(w, 75 - 9 * t, Math.min(5, w / 2 - 0.5), k, s * (4 + w / 2), 0); };
    for (let f = 0; f <= N; f += lite ? 2 : 1) { const y = Y0 + f * F, P = plan(f), G = grow(P, -2.5); floor(B, P, G, y, lite); sweep(B.edge, P, y - 0.45, flatEdge(0.95)); lid(B.under, grow(P, -0.1), y - 0.44, false); if (f < N) wall(B.glass, grow(plan(Math.min(N, f + (lite ? 2 : 1))), -2.4), y, Math.min(TOP, y + F * (lite ? 2 : 1)), { tileW: 12, tileH: F * 8, v0: Y0 }); if (!lite && f % 3 === 1) greens(B, [[s * (P.reduce((m, p) => Math.max(m, Math.abs(p[0])), 0) - 1.3), ((f * 13) % 50) - 25]], y + 0.4, 0.45, true); }
    wall(B.glow, grow(plan(0), -4), 0, Y0 - 0.4);
    // frames beside the cleft, and loops that tie pairs of decks together, on both ends
    for (const e of [-1, 1]) for (const [a, b] of [[0, 3], [3, 7], [7, 10]]) { const z = e * (34.4 - 4.5 * (b / N)), y0 = Y0 + a * F, y1 = Y0 + b * F, q = lite ? 2 : 5, side = [0, 0, 1];
      const L = [...arc(s * 7, y0 + 2.2, -s * 2.8, 2.2, 270, 360, q).reverse().map(([x, y]) => [x, y]), ...arc(s * 7, y1 - 2.2, -s * 2.8, 2.2, 0, 90, q)].sort((m, n) => m[1] - n[1]); for (let i = 0; i + 1 < L.length; i++) beam(B.edge, [L[i][0], L[i][1], z], [L[i + 1][0], L[i + 1][1], z], 5.4, 0.95, side); }
    for (const e of [-1, 1]) for (let f = e > 0 ? 0 : 1; f < N - 1; f += 2) { const x = s * ((f >> 1) % 2 ? 12.4 : 9.4), y = Y0 + (f + 0.5) * F, n = lite ? 4 : 8, zf = 34.9 - 4.5 * ((f + 1) / N), A = arc(x, y, -s * F * 0.55, F * 0.5, -90, 90, n); for (let i = 0; i < n; i++) beam(B.edge, [A[i][0], A[i][1], e * zf], [A[i + 1][0], A[i + 1][1], e * zf], 5.2, 0.85, [0, 0, 1]); }
    // tilted open frames on the roof
    const x0 = s * 5, x1 = s * 17; for (const e of [-1, 1]) { const lo = TOP + 2.8, hi = TOP + 5.6, za = e * 9, zb = e * 32.5; beam(B.edge, [x0, lo, za], [x0, hi, zb], 2, 0.9, [1, 0, 0]); beam(B.edge, [x1, lo, za], [x1, hi, zb], 2, 0.9, [1, 0, 0]); beam(B.edge, [x0 - s, hi, zb], [x1 + s, hi, zb], 2.4, 0.9, [0, 0, 1]); beam(B.edge, [x0 - s, lo, za], [x1 + s, lo, za], 2.4, 0.9, [0, 0, 1]); for (const x of [x0 + s * 1.5, x1 - s * 1.5]) beam(B.edge, [x, TOP, e * 22], [x, TOP + 4.3, e * 23.5], 1, 0.7, [1, 0, 0]); box(B.glass, s * 11, TOP, e * 17, 9, 2.6, 13); }
    greens(B, [[s * 14, 2], [s * 7, -3], [s * 15, -10]], TOP + 0.4, 0.6, true); }
  // the cleft: glass at the back, small balconies, ribs over the entrance and the pool across the top
  box(B.glass, 0, Y0, 0, 8, TOP - Y0 - 2, 50); for (let f = 1; f < N; f += lite ? 2 : 1) for (const e of [-1, 1]) box(B.edge, 0, Y0 + f * F - 0.2, e * 27, 5.6, 0.5, 5); box(B.edge, 0, TOP - 1.9, 0, 9, 1.6, 24); box(B.aqua, 0, TOP - 0.3, 0, 7.4, 0.45, 23); box(B.aqua, 0, TOP - 2, 0, 6, 0.12, 22);
  for (let i = 0; i < (lite ? 4 : 9); i++) box(B.rib, -3.6 + i * (lite ? 2.4 : 0.9), 0, 35, 0.3, 6.4 + 2 * Math.sin((i / 8) * Math.PI), 3);
  box(B.pool, 0, 0.1, 50, 26, 0.35, 8); greens(B, [...Array.from({ length: 9 }, (_, i) => [-26 + i * 6.6, 42] as Pt), ...Array.from({ length: 9 }, (_, i) => [-26 + i * 6.6, -43] as Pt)], 0, 1.4, lite); if (!lite) for (let i = 0; i < 14; i++) palm(B.leaf, B.trunk, i % 2 ? 29 : -29, 0, -38 + i * 6, 7 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* The Rider Residences, Wynwood (Deforma Studio). A dark brick grid with paired windows and staggered small balconies; the top three
 * floors and the open roof frame are paler metal under trailing plants, picture panels run above the shops, and a tall rust-coloured
 * fin marks the step down to a lower wing over a rust-slatted base. Front (+z) is NE 29th Street, to the north; the railway (east) is at -x. */
export function createRider({ night = false, lite = false } = {}) {
  const Y0 = 9.6, N = 10, F = 3.1, TOP = Y0 + N * F, H = 47.5, LOW = Y0 + 6 * F, M = {
    ...common(night), glass: glazing(night, { top: '#56626b', bottom: '#b0a59a', mullion: '#2b2928', seed: 921 }), edge: std({ color: 0x3a3735, roughness: 0.6 }), under: std({ color: 0x4a4644, roughness: 0.7 }), clip: clip(), brick: std({ color: 0x6f6662, roughness: 0.85 }), pale: std({ color: 0xb3a8a5, roughness: 0.55, metalness: 0.15 }), rust: std({ color: 0xa65a36, roughness: 0.65, metalness: 0.15 }), dark: std({ color: 0x2f2e2f, roughness: 0.6 }), panel: std({ color: 0xe9e6e0, roughness: 0.5, emissive: 0xffffff, emissiveIntensity: night ? 0.35 : 0 }), sign: std({ color: 0xc96f3f, roughness: 0.5, emissive: 0xc96f3f, emissiveIntensity: night ? 0.7 : 0.1 }),
  };
  const B = buffers('clip', 'brick', 'pale', 'rust', 'dark', 'panel', 'sign');
  // main bar along the street: z 8..32; lower wing behind: z -32..8
  wall(B.glass, rrect(48.6, 22.6, 0.1, 1, 0, 20), Y0, TOP, { tileW: 12, tileH: F * 8, v0: Y0 }); wall(B.glass, rrect(43.6, 40, 0.1, 1, 1.5, -11.4), Y0, LOW, { tileW: 12, tileH: F * 8, v0: Y0 }); lid(B.dark, rrect(48.6, 22.6, 0.1, 1, 0, 20), TOP); lid(B.deck, rrect(43.6, 40, 0.1, 1, 1.5, -11.4), LOW + 0.1);
  const piers = [-24.4, -16.6, -8.6, 0, 8.2, 16.4, 24.4], mids = [-20.5, -12.6, -4.3, 4.1, 12.3, 20.4];
  for (const [z, d] of [[31.6, 1], [8.7, 1]]) { for (const x of piers) { box(B.brick, x, Y0 - 1, z, 1.7, 7 * F + 1, d); box(B.pale, x, Y0 + 7 * F, z, 1.5, H - Y0 - 7 * F - 1.2, d); } for (const x of mids) { box(B.brick, x, Y0 - 1, z - Math.sign(z - 20) * 0.1, 0.9, 7 * F + 1, d); box(B.pale, x, Y0 + 7 * F, z - Math.sign(z - 20) * 0.1, 0.5, 3 * F, d); } for (const f of [0, 3.5, 7]) box(B.brick, 0, Y0 + f * F - 0.7, z, 50, 1.2, d); box(B.dark, 0, TOP - 0.3, z, 48, 2.1, d * 0.8); }
  for (const x of [-24.4, 24.4]) { for (const z of [12.5, 17.5, 22.5, 27.5]) { box(B.brick, x, Y0 - 1, z, 1, 7 * F + 1, 1.6); box(B.pale, x, Y0 + 7 * F, z, 1, 3 * F, 1.2); } for (const f of [0, 3.5, 7]) box(B.brick, x, Y0 + f * F - 0.7, 20, 1, 1.2, 23); box(B.dark, x, TOP - 0.3, 20, 0.8, 2.1, 22); }
  // balconies, alternating beside each middle upright
  if (!lite) for (let f = 0; f < N; f++) for (let i = 0; i < 6; i++) { const o = i === 0 || i === 2 ? -1 : 1, x = mids[i] + o * 2.05, y = Y0 + f * F; box(B.edge, x, y, 32.6, 3.6, 0.3, 1.9); box(B.clip, x, y + 0.3, 33.45, 3.6, 1, 0.08); if (i % 2) { box(B.edge, x, y, 7.6, 3.4, 0.3, 1.8); box(B.clip, x, y + 0.3, 6.8, 3.4, 1, 0.08); } }
  else for (let f = 0; f < N; f += 2) for (let i = 0; i < 6; i++) box(B.dark, mids[i] + (i === 0 || i === 2 ? -2 : 2), Y0 + f * F, 32.4, 3.4, 0.7, 1.4);
  // open roof frame with plants
  box(B.pale, 0, H - 1.3, 31.6, 50, 1.2, 1.2); for (const x of [-24.4, 24.4]) { box(B.pale, x, H - 1.3, 20, 1.2, 1.2, 23); box(B.pale, x, TOP + 1.8, 9, 1.4, H - TOP - 3, 1.2); } box(B.dark, 6, TOP, 15, 26, 4.2, 10); greens(B, Array.from({ length: 13 }, (_, i) => [-25 + i * 3.4, 31.8] as Pt), H - 0.6, 0.55, true); box(B.sign, 19.5, H, 31.5, 8, 2.6, 0.6);
  // lower wing
  for (const x of [-20.4, -13, -5.6, 1.8, 9.2, 16.6, 23.4]) box(B.brick, x, Y0 - 1, -31.6, 1.8, 6 * F + 1.6, 1.2); for (const x of [-20.4, 23.4]) for (const z of [-26, -18.5, -11, -3.5, 4]) box(B.brick, x, Y0 - 1, z, 1.2, 6 * F + 1.6, 1.8); for (const f of [0, 3, 6]) { box(B.brick, 1.5, Y0 + f * F - 0.6, -31.6, 45, 1.2, 1.2); for (const x of [-20.4, 23.4]) box(B.brick, x, Y0 + f * F - 0.6, -12, 1.2, 1.2, 40); }
  if (!lite) for (let f = 0; f < 6; f++) { const y = Y0 + f * F; for (const x of [-15, -1.8, 12.8]) { box(B.edge, x, y, -32.6, 3.2, 0.3, 1.8); box(B.clip, x, y + 0.3, -33.4, 3.2, 1, 0.08); } for (const z of [-22, -7]) for (const s of [-1, 1]) { const x = 1.5 + s * 22.9; box(B.edge, x, y, z, 1.8, 0.3, 3.2); box(B.clip, x + s * 0.8, y + 0.3, z, 0.08, 1, 3.2); } }
  wall(B.clip, rrect(43, 39, 0.1, 1, 1.5, -11.6), LOW + 0.6, LOW + 1.7); greens(B, [[-17, -28], [-6, -29], [6, -28], [19, -29], [20, -16], [-18, -14], [18, -2]], LOW + 0.3, 0.75, lite);
  // rust fin where the two meet, on the railway side
  box(B.rust, -24.2, 0, 6.2, 2.2, H - 1, 4.4);
  // base: shops and picture panels on the street, rust slats round the back
  box(B.glow, 0, 0, 20, 48, 5.2, 22); box(B.brick, 0, 5, 20, 50, Y0 - 5, 24.4); for (const x of piers) box(B.brick, x, 0, 32, 1.6, 5.2, 1); box(B.rust, 0, 4.3, 32.8, 50, 0.9, 2); for (const [x, w] of [[-20.6, 6], [-14.4, 2.8], [-10.8, 2.6], [-4.3, 6.4], [4, 6.4], [10.4, 2.6], [14.2, 2.8], [20.4, 6.2]]) box(B.panel, x, 5.9, 32.25, w, 3, 0.15);
  const back = rrect(48, 41, 0.4, 1, 0, -12.6); wall(B.dark, back, 0, 3.2); wall(B.rust, grow(back, 0.4), 3, Y0 + 0.4); if (!lite) slats(B, grow(back, 0.6), 3, () => Y0 + 0.5, 1.1, 0.5, () => 'sign'); lid(B.deck, back, Y0 + 0.1); greens(B, Array.from({ length: 10 }, (_, i) => [-6 + i * 3, 33.4] as Pt), 5.1, 0.45, true);
  if (!lite) for (let i = 0; i < 14; i++) palm(B.leaf, B.trunk, i < 7 ? -24 + i * 8 : -28, 0, i < 7 ? 38 : -30 + (i - 7) * 8, 6 + (i % 3), i); return assemble(B, M, skyward(H));
}

/* Surf House at The Surf Club, Surfside (Kobi Karp, Joseph Dirand). Ten thin sand-coloured decks held on columns that open into arches
 * toward the road, the ocean and the ends of the long sides, set-back glass, and a heavy planted slab for a roof.
 * Front (+z) is the long south side; the ocean is at +x. */
export function createSurfHouse({ night = false, lite = false } = {}) {
  const Y0 = 4.6, N = 10, F = 3.55, TOP = Y0 + N * F, H = TOP + 4.4, M = {
    ...common(night), glass: glazing(night, { top: '#5c5a55', bottom: '#b0946c', mullion: '#bfa587', seed: 931 }), edge: std({ color: 0xe6d3bf, roughness: 0.6 }), under: std({ color: 0xcbaa88, roughness: 0.75 }), clip: clip(), stone: std({ color: 0xdcc2a6, roughness: 0.75 }), wood: std({ color: 0xa98662, roughness: 0.75 }),
  };
  const B = buffers('clip', 'stone', 'wood'), P = rrect(54, 23, 1.2, lite ? 1 : 3), G = rrect(48, 17, 0.6, lite ? 1 : 3); wall(B.glass, G, Y0, TOP, { tileW: 12, tileH: F * 8, v0: Y0 });
  for (let f = 0; f <= N; f += lite ? 2 : 1) floor(B, P, G, Y0 + f * F, lite);
  // columns that flare into the deck above: a post and a curved bracket reaching out and sideways
  const posts: [number, number, number, number][] = [...[-8, -2.7, 2.7, 8].flatMap((z) => [[-25.2, z, -1, 0], [25.2, z, 1, 0]]), ...[-18, -12, -6, 6, 12, 18].flatMap((x) => [[x, 9.8, 0, 1], [x, -9.8, 0, -1]])] as any;
  for (const [x, z] of posts) box(B.stone, x, Y0, z, 0.95, N * F, 0.95);
  for (let f = lite ? 1 : 0; f < N; f += lite ? 2 : 1) { const y = Y0 + f * F, n = lite ? 2 : 4, r = 1.6; for (const [x, z, ox, oz] of posts) { const out = arc(r, F - 0.3 - r, r, r, 180, 90, n); for (let i = 0; i < n; i++) beam(B.stone, [x + ox * out[i][0], y + out[i][1], z + oz * out[i][0]], [x + ox * out[i + 1][0], y + out[i + 1][1], z + oz * out[i + 1][0]], 0.8, 0.5, [oz ? 1 : 0, 0, ox ? 1 : 0]); { const m = lite ? 2 : 4, R = 2.75, q = arc(R, F - 0.25 - R, R, R, 180, 90, m); for (const e of [-1, 1]) for (let i = 0; i < m; i++) beam(B.stone, [x + oz * e * q[i][0], y + q[i][1], z + ox * e * q[i][0]], [x + oz * e * q[i + 1][0], y + q[i + 1][1], z + ox * e * q[i + 1][0]], 0.7, 0.5, [ox, 0, oz]); } } }
  // solid sand-coloured middle on the long sides
  for (const s of [-1, 1]) box(B.stone, 0, Y0, s * 8.7, 6.4, N * F, 0.7);
  // roof: arches carry a thick slab with planting along its edge
  const R = rrect(51.2, 20.2, 1.6, lite ? 1 : 3); wall(B.glass, rrect(44, 13, 0.5, 1), TOP, TOP + 2.6, { tileW: 12, tileH: F * 8 }); sweep(B.stone, R, TOP + 2.4, [[-0.9, 0], [0, 1.9], [-0.2, 1.9]]); lid(B.under, grow(R, -0.9), TOP + 2.4, false); lid(B.roof, R, TOP + 4.2); for (const [x, z] of posts) box(B.stone, x * 0.93, TOP, z * 0.9, 1.1, 2.6, 1.1); greens(B, [...Array.from({ length: 11 }, (_, i) => [-23 + i * 4.6, 8.8] as Pt), ...Array.from({ length: 11 }, (_, i) => [-23 + i * 4.6, -8.8] as Pt), [-24, 0], [24, 0]], TOP + 4.1, 0.5, true); box(B.stone, 0, TOP + 4.1, 0, 16, 1.6, 6);
  wall(B.glow, rrect(46, 15, 0.5, 1), 0, Y0); box(B.wood, 0, 0, 0, 40, Y0 - 0.5, 14); for (const [x, z] of posts) box(B.stone, x, 0, z, 1.1, Y0, 1.1); box(B.pool, 40, 0.1, 0, 14, 0.35, 6);
  greens(B, [...Array.from({ length: 10 }, (_, i) => [-27 + i * 6, 15] as Pt), ...Array.from({ length: 10 }, (_, i) => [-27 + i * 6, -15] as Pt)], 0, 1.2, lite); if (!lite) for (let i = 0; i < 12; i++) palm(B.leaf, B.trunk, i < 5 ? -32 : 30 + (i % 3) * 7, 0, i < 5 ? -12 + i * 6 : -13 + (i - 5) * 4.4, 8 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* 7200 Collins, Miami Beach (Revuelta Architecture International). A white corner block along 72nd Street: a big round corner toward Collins
 * Avenue and the ocean, deck bands with glass rails, white upright walls dividing the bays, small half-round balconies on the avenue
 * side and a thin curved canopy over the roof terrace. Front (+z) is 72nd Street, to the north; the ocean is at -x.
 * The west half and the back are our reading: no published picture shows them. */
export function create7200Collins({ night = false, lite = false } = {}) {
  const Y0 = 5.4, N = 11, F = 3.15, TOP = Y0 + N * F, H = TOP + 4.6, k = lite ? 4 : 10, M = {
    ...common(night), glass: glazing(night, { top: '#7fa9b4', bottom: '#d3dcd6', mullion: '#e9efee', seed: 941 }, { roughness: 0.1, metalness: 0.4 }), edge: std({ color: 0xfaf8f5, roughness: 0.45 }), under: std({ color: 0xe6e3dd, roughness: 0.7 }), clip: std({ color: 0xa9d2d0, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.45 }), white: std({ color: 0xf6f3ef, roughness: 0.55 }), wood: std({ color: 0xb99a78, roughness: 0.7 }), beige: std({ color: 0xcdbdac, roughness: 0.75 }),
  };
  const B = buffers('clip', 'white', 'wood', 'beige'), P = soft([[-34, 13], [36.5, 13], [36.5, -13], [-34, -13]], [13, 7, 1, 1], k), G = grow(P, -1.9); wall(B.glass, G, Y0, TOP, { tileW: 12, tileH: F * 8, v0: Y0 });
  for (let f = 0; f <= N; f += lite && f < N - 1 ? 2 : 1) { const y = Y0 + f * F; floor(B, P, G, y, lite); if (f === N) sweep(B.edge, grow(P, 0.05), y - 0.8, flatEdge(1.7)); }
  // white dividing walls on the long sides and warm timber strips behind the round corner
  for (const x of [-17, -4, 9, 22]) for (const s of [1, -1]) box(B.white, x, Y0 - 0.5, s * 11.9, 0.9, N * F + 0.5, 2.6); for (const x of [2.5, 15.5]) for (const s of [1, -1]) box(B.white, x, Y0 - 0.5, s * 11.6, 3, N * F + 0.5, 1.6); for (const [x, z] of [[-26, 9.2], [-31, 5]]) box(B.wood, x, Y0, z, 1, N * F - 0.6, 1);
  // avenue side: a tall white fin and a slimmer bay, one floor lower, with half-round balconies
  box(B.white, -34.6, 0, -1.5, 3, TOP - F + 0.6, 1.4); box(B.white, -35.4, Y0, -7.5, 3, (N - 1) * F, 10.6); for (let f = 0; f < N; f += lite ? 2 : 1) { const Q = rrect(5.2, 7.6, 2.5, lite ? 2 : 5, -37.6, -6.8), y = Y0 + f * F; sweep(B.edge, Q, y - 0.35, flatEdge(0.75)); lid(B.edge, Q, y + 0.4); lid(B.under, Q, y - 0.35, false); wall(B.clip, grow(Q, -0.15), y + 0.4, y + 1.4); if (f < N - 1) box(B.glass, -36.95, y + 0.4, -6.8, 0.15, F - 0.8, 5.4); }
  // roof terrace, rooms and the thin curved canopy
  lid(B.deck, grow(P, -0.3), TOP + 0.95); wall(B.clip, grow(P, -0.25), TOP + 0.9, TOP + 2); box(B.beige, -25, TOP + 0.9, -2, 9, 2.8, 8); box(B.white, -12, TOP + 0.9, -4, 15, 3, 9); box(B.white, 15, TOP + 0.9, -4, 24, 3.4, 11); const C = soft([[-34, 12.8], [4, 12.8], [4, 7], [-22, 2], [-25, -12], [-34, -12.8]], [13, 2, 1, 6, 1, 1], k); sweep(B.edge, C, H - 0.75, flatEdge(0.5)); lid(B.edge, C, H - 0.25); lid(B.under, C, H - 0.75, false); for (const [x, z] of [[-30.6, -10], [-31.4, 2], [-26, 9.4], [-14, 11.4], [-2, 11.4]]) box(B.white, x, TOP + 0.9, z, 0.5, H - TOP - 1.6, 0.5); greens(B, [[-20, 6], [-8, 7], [8, 9], [18, 9], [28, 8], [32, -4], [-29, 4]], TOP + 1, 0.7, lite);
  // shops
  wall(B.glow, grow(P, -2.6), 0, Y0 - 0.5); sweep(B.white, P, Y0 - 1.3, flatEdge(1.1)); lid(B.under, P, Y0 - 1.3, false); for (let i = 0; i < 9; i++) for (const s of [1, -1]) box(B.white, -24 + i * 7.2, 0, s * 11.8, 0.9, Y0 - 1.2, 0.9);
  greens(B, Array.from({ length: 10 }, (_, i) => [-28 + i * 7, 17] as Pt), 0, 0.8, lite); if (!lite) for (let i = 0; i < 9; i++) palm(B.leaf, B.trunk, -32 + i * 8.4, 0, 18, 7 + (i % 3), i); return assemble(B, M, skyward(H));
}
