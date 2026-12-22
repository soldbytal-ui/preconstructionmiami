// @ts-nocheck
// Third batch of hand-built towers: 1428 Brickell, 619 Brickell by Nobu, the two Mandarin Oriental towers on Brickell Key,
// Baccarat and Miami Beach Club. Worked out from the architects' published renderings and, for Miami Beach Club, the approved
// elevations; heights and storeys come from our listing data. Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import * as THREE from 'three';
import { nb, rrect, grow, ccw, wall, lid, ring, sweep, beam, box, shrub, palm, quad, assemble, normals, type Pt, type Buf } from './heroSurface';
import { std, common, glazing, sheet, skyward } from './heroFive';

export const flatEdge = (h: number): Pt[] => [[-0.3, 0], [0, 0.02], [0, h - 0.02], [-0.3, h]];
export const lip: Pt[] = [[-0.5, 0], [0, 0.16], [0, 0.55], [-0.35, 0.7]];
export const bell = (x: number, w: number) => Math.exp(-((x / w) ** 2));
/** A rounded box as evenly spaced points, so it can be pinched and rippled. e: 2 is an ellipse, higher is squarer. */
export const round = (A: number, C: number, e: number, n: number): Pt[] => ccw(Array.from({ length: n }, (_, i) => {
  // points spread by distance along the outline rather than by angle, so flat sides get their share
  const t = ((i + 0.5) / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), k = (Math.abs(c / A) ** e + Math.abs(s / C) ** e) ** (-1 / e); return [c * k, s * k] as Pt;
}));
/** Balcony floors whose outline changes with height: glass set back, a slab edge, its underside, its top and a glass rail. */
export function floors(B: Record<string, Buf>, o: { plan: (y: number) => Pt[]; y0: number; y1: number; F: number; lite: boolean; back?: number; glass?: string; edge?: string; under?: string; tileW?: number; prof?: Pt[]; rail?: boolean; pick?: any }) {
  const { plan, y0, y1, F, lite, back = 2, glass = 'glass', edge = 'edge', under = 'under', tileW = 22, prof = lip, rail = true, pick } = o, step = lite ? 2 : 1;
  for (let y = y0; y < y1 - F * 0.4; y += F * step) {
    const P = ccw(plan(y)), G = grow(P, -back), Y = Math.min(y1, y + F * step); wall(B[glass], G, y, Y, { tileH: F * 8, tileW, v0: 0, pick });
    sweep(B[edge], P, y - 0.35, lite ? [[0, 0], [0, 1.15]] : prof); if (lite) continue;
    ring(B[under], G, grow(P, -0.45), y - 0.33, false); ring(B[edge], G, grow(P, -0.3), y + 0.33, true); if (rail) wall(B.rail, grow(P, -0.25), y + 0.33, y + 1.4);
  }
}
export const cap = (B, P0: Pt[], y: number, over = 0.4) => { const P = ccw(P0); sweep(B.edge, grow(P, over), y - 0.35, lip); lid(B.deck, grow(P, over - 0.3), y + 0.3); };
export const greens = (B, pts: Pt[], y: number, k = 1, lite = false) => pts.forEach(([x, z], i) => { shrub(B.leaf, x, y, z, 1.5 * k, i); if (!lite && i % 2) palm(B.leaf, B.trunk, x, y, z, 4.2 * k + (i % 3), i); });

/* The Residences at 1428 Brickell (ACPV Architects, Arquitectonica). The avenue side ripples: soft bulges that swell toward the
 * top, die away around the middle and return lower down; the top leans back. The west side is a flat glass wall that carries the
 * solar panels. It stands on a tall base of pale vertical ribs with a garden on top. */
export function create1428({ night = false, lite = false } = {}) {
  const H = 262.4, N = 70, F = H / N, W = 50, D = 32, BASE = 38, n = lite ? 34 : 64, M = {
    ...common(night), glass: glazing(night, { top: '#3f5668', bottom: '#b3cbd8', mullion: '#dfe3e2', seed: 141 }), west: sheet(night, { top: '#24394b', bottom: '#5f86a3', bays: 14, seed: 142 }),
    edge: std({ color: 0xf0e9dc, roughness: 0.5 }), under: std({ color: 0xc3b7a4, roughness: 0.85 }), rib: std({ color: 0xe9e2d5, roughness: 0.6 }), gap: std({ color: 0x9a9184, roughness: 0.9 }), warm: std({ color: 0xc39a6c, roughness: 0.55 }),
  };
  const B = { glass: nb(), west: nb(), edge: nb(), under: nb(), rib: nb(), gap: nb(), warm: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), roof: nb(), pool: nb() };
  const base = round(W / 2, D / 2, 5, n), plan = (y) => {
    const t = (y - BASE) / (H - BASE), swell = 3.3 * bell(t - 0.92, 0.36) + 2.4 * bell(t - 0.04, 0.2) + 0.35, lean = 8 * Math.max(0, (t - 0.7) / 0.3) ** 2.1, drift = 0.6 * Math.sin(t * 9);
    return base.map(([x, z]) => { const f = Math.max(0, z) / (D / 2), r = Math.cos((x / W) * Math.PI * 4 + drift) * swell; return [x * (1 + 0.018 * swell * Math.cos((z / D) * 7 + t * 4)), z + f * (r - lean)] as Pt; });
  };
  const flat = (nx, nz) => nz < -0.75; floors(B, { plan, y0: BASE + 3, y1: H - F, F, lite, back: 2.1, pick: (nx, nz) => !flat(nx, nz) });
  { const P = ccw(base.map(([x, z]) => [x, Math.min(z, 0)] as Pt)); wall(B.west, grow(P, 0.06), BASE + 3, H - 1, { tileH: F * 8, tileW: 20, pick: flat }); }
  cap(B, plan(H - F), H - F); { const P = plan(H - F), q = grow(P, -5); wall(B.edge, q, H - F, H); lid(B.roof, q, H); }
  // base: pale ribs of uneven width, planted roof, a wide curved canopy over the entrance
  const pod = rrect(66, 46, 3, 3, 0, 1), P = grow(pod, -0.8); wall(B.gap, P, 7, BASE); wall(B.glow, grow(pod, -4), 0, 7); lid(B.under, grow(pod, -0.6), 7, false); lid(B.deck, grow(pod, -0.4), BASE); sweep(B.rib, pod, BASE - 0.6, flatEdge(1.4));
  for (let s = 0, i = 0; i < pod.length; i++) { const a = pod[i], b = pod[(i + 1) % pod.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 4) continue; const m = Math.round(L / (lite ? 3 : 1.7)); for (let k = 0; k < m; k++, s++) { const t = (k + 0.5) / m, w = (L / m) * (0.5 + 0.28 * Math.sin(s * 2.4)); beam(B.rib, [a[0] + (b[0] - a[0]) * t, 7, a[1] + (b[1] - a[1]) * t], [a[0] + (b[0] - a[0]) * t, BASE, a[1] + (b[1] - a[1]) * t], w, 1.2, [(b[0] - a[0]) / L, 0, (b[1] - a[1]) / L]); } }
  sweep(B.edge, round(13, 8, 3, 20).map(([x, z]) => [x - 8, z + 27] as Pt), 6, flatEdge(1.5)); lid(B.edge, round(13, 8, 3, 20).map(([x, z]) => [x - 8, z + 27] as Pt), 7.4); lid(B.warm, round(13, 8, 3, 20).map(([x, z]) => [x - 8, z + 27] as Pt), 6.1, false);
  wall(B.glow, grow(base, -4), BASE, BASE + 3); box(B.pool, 0, BASE + 0.1, 20, 30, 0.25, 4); greens(B, grow(pod, -2).filter((_, i) => i % 2 === 0).concat(Array.from({ length: 16 }, (_, i) => [-30 + i * 4, 23] as Pt)), BASE, 1.1, lite);
  if (!lite) for (let i = 0; i < 9; i++) palm(B.leaf, B.trunk, -30 + i * 7.4, 0, 36 + (i % 2) * 3, 8 + (i % 3), i);
  return assemble(B, M, skyward(H));
}

/* 619 Brickell, Nobu Residences (Foster + Partners). Five stacked volumes, each turned a little toward the bay, twelve degrees
 * in all, with a planted break between them. Deep rounded terraces with pale edges, a flat bay of glass on the short sides, and
 * round glass pavilions standing on columns at the water. The bay is on the +x side. */
export function create619({ night = false, lite = false } = {}) {
  const H = 262.1, N = 75, F = H / N, BASE = 30, n = lite ? 34 : 60, M = {
    ...common(night), glass: glazing(night, { top: '#4d6478', bottom: '#b4c9d8', mullion: '#d9d3c8', seed: 151 }), bay: sheet(night, { top: '#6d8ba8', bottom: '#b2cbe0', bays: 14, seed: 152 }, { metalness: 0.55 }),
    edge: std({ color: 0xe9e3d8, metalness: 0.1, roughness: 0.42 }), under: std({ color: 0xcdb99c, roughness: 0.75 }), stone: std({ color: 0xdccfb8, roughness: 0.7 }), screen: std({ color: 0xb79a79, metalness: 0.4, roughness: 0.45 }),
  };
  const B = { glass: nb(), bay: nb(), edge: nb(), under: nb(), stone: nb(), screen: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), roof: nb(), pool: nb() };
  const base = round(20.4, 22.6, 3.1, n), turn = (P: Pt[], deg, k = 1) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return P.map(([x, z]) => [(x * c - z * s) * k, (x * s + z * c) * k] as Pt); };
  const cuts = [BASE, 82, 126, 170, 214, H - 9], isBay = (nx, nz) => Math.abs(nz) > 0.93;
  for (let v = 0; v < 5; v++) {
    const a = cuts[v] + (v ? F * 1.7 : 0), b = cuts[v + 1], deg = -12 + v * 3, k = [1, 0.985, 0.965, 0.945, 0.9][v];
    // each side has two soft lobes with a shallow dip between them; the dip slides along from volume to volume
    const plan = (y) => turn(base.map(([x, z]) => { const w = Math.max(0, Math.abs(x) / 20.4 - 0.55) / 0.45; return [x * (1 - 0.1 * w * bell(z - 3 + v * 1.5, 6)), z] as Pt; }), deg, k * (1 + 0.012 * Math.sin((y / H) * 40)));
    floors(B, { plan, y0: a, y1: b, F, lite, back: 2.5, tileW: 20 });
    // flat glass bay on the two short sides
    for (const s of [-1, 1]) { const L = turn([[-6.2, s * 22.3], [6.2, s * 22.3], [6.2, s * 19], [-6.2, s * 19]], deg, k); wall(B.bay, ccw(L), a, b - 0.4, { tileH: F * 8, tileW: 14 }); }
    cap(B, plan(b), b, 0.5); if (v) { const under = turn(base, deg, k); lid(B.under, grow(under, -0.2), a - 0.3, false); }
    if (v < 4) { const I = turn(base, deg, k * 0.84); wall(B.screen, I, b, b + F * 1.7); greens(B, turn(base, deg, k * 0.93).filter((_, i) => i % (lite ? 5 : 4) === 0), b + 0.3, 1.15, lite); }
  }
  { const T = turn(base, 0, 0.76); wall(B.screen, T, H - 9, H, {}); sweep(B.edge, grow(T, 0.5), H - 0.6, flatEdge(0.8)); lid(B.roof, T, H - 1); for (let i = 0; i < T.length; i += lite ? 3 : 1) beam(B.edge, [T[i][0] * 1.02, H - 9, T[i][1] * 1.02], [T[i][0] * 1.02, H, T[i][1] * 1.02], 0.3, 0.5); }
  // at the water: columns, round glass pavilions on two levels, terraces; behind it the garage named in the filed plans
  const disc = (cx, cz, r, m = lite ? 16 : 28) => round(r, r, 2, m).map(([x, z]) => [x + cx, z + cz] as Pt), pav = (cx, cz, r, y0, y1) => { const P = ccw(disc(cx, cz, r)); wall(B.glow, grow(P, -1.2), y0 + 0.6, y1); sweep(B.edge, P, y0, flatEdge(0.9)); lid(B.deck, grow(P, -0.3), y0 + 0.8); lid(B.under, grow(P, -0.3), y0, false); sweep(B.edge, grow(P, 0.6), y1, flatEdge(1.1)); lid(B.deck, grow(P, 0.3), y1 + 1); lid(B.under, grow(P, 0.3), y1, false); };
  pav(20, -9, 13, 0, 11); pav(21, 13, 11, 0, 11); pav(27, 6, 10.5, 16, 23); wall(B.stone, ccw(turn(base, -12, 0.55)), 0, BASE); for (const [x, z] of [[14, -14], [17, 0], [14, 14], [3, -18], [3, 18]]) box(B.stone, x, 0, z, 2.2, BASE, 2.2); lid(B.under, turn(base, -12, 1), BASE - 0.3, false);
  greens(B, disc(24, 0, 21, 14).filter(([x]) => x > 18), 12, 1.2, lite); if (!lite) for (let i = 0; i < 9; i++) palm(B.leaf, B.trunk, 42 + (i % 2) * 3, 0, -28 + i * 7, 7 + (i % 3), i);
  const pod = rrect(76, 46, 5, 4, -52, 1); wall(B.stone, pod, 0, 32); sweep(B.edge, grow(pod, 0.4), 31.4, flatEdge(1.3)); lid(B.deck, pod, 32.5); for (let i = 0; i < (lite ? 24 : 46); i++) for (const s of [-1, 1]) box(B.edge, -87 + i * (lite ? 3.1 : 1.6), 5, 1 + s * 23.2, 0.55, 26, 0.7); box(B.pool, -52, 32.6, 12, 44, 0.3, 7); greens(B, Array.from({ length: 14 }, (_, i) => [-84 + i * 5, -14] as Pt), 32.5, 1.2, lite);
  return assemble(B, M, skyward(H));
}

/* The Residences at Mandarin Oriental, Brickell Key (Kohn Pedersen Fox). A pair with the same skin: champagne floor edges and
 * columns outside deep-set glass. The south tower is four rounded lobes with a strip of clear glass in the fold of each side, a
 * dark open band where a bridge crosses two thirds of the way up, and a crown of flared petals. The north one is a single
 * rounded block that widens toward its curved, sloping crown. */
function mandarin(south: boolean, { night = false, lite = false } = {}) {
  const H = south ? 259 : 110.3, N = south ? 66 : 33, F = H / N, A = south ? 20 : 25, C = south ? 19 : 15.5, BASE = south ? 9 : 12, n = lite ? 40 : 72, TOP = H - (south ? 13 : 6.5), M = {
    ...common(night), glass: glazing(night, { top: '#5d6468', bottom: '#cfc8b9', mullion: '#a08a68', seed: 161 }), clear: sheet(night, { top: '#3f6277', bottom: '#93b6c6', bays: 6, seed: 162 }),
    edge: std({ color: 0xeedfc6, metalness: 0.15, roughness: 0.45 }), under: std({ color: 0xc4ab84, metalness: 0.1, roughness: 0.6 }), bronze: std({ color: 0xc2a171, metalness: 0.45, roughness: 0.4 }), dark: std({ color: 0x2c2c2a, metalness: 0.4, roughness: 0.4 }),
    crown: std({ color: 0xe8dac2, metalness: 0.2, roughness: 0.45, side: THREE.DoubleSide }),
  };
  const B = { glass: nb(), clear: nb(), edge: nb(), under: nb(), bronze: nb(), dark: nb(), crown: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), roof: nb(), pool: nb() };
  const base = round(A, C, south ? 5 : 4, n), fold = south ? 4.2 : 1.1;
  const plan = (y) => { const t = y / H, k = south ? 1 + 0.1 * (1 - t) ** 5 + 0.03 * t ** 8 : 0.96 + 0.1 * t ** 2.4; return base.map(([x, z]) => { const px = 1 - (fold / C) * bell(x, 3.4) * (Math.abs(z) > C * 0.6 ? 1 : 0), pz = south ? 1 - (fold / A) * bell(z, 3.4) * (Math.abs(x) > A * 0.6 ? 1 : 0) : 1; return [x * k * pz, z * k * px] as Pt; }); };
  const b0 = H * 0.68, b1 = b0 + F * 2.2;
  floors(B, { plan, y0: BASE, y1: south ? b0 : TOP, F, lite, back: 2.4, tileW: 18 }); if (south) { floors(B, { plan, y0: b1, y1: TOP, F, lite, back: 2.4, tileW: 18 }); wall(B.dark, grow(ccw(plan(b0)), -4), b0, b1); cap(B, plan(b0), b0); lid(B.under, grow(ccw(plan(b1)), -0.3), b1 - 0.3, false); }
  // the clear strip in each fold
  if (south) for (const [x, z, w, d] of [[0, C - fold - 0.4, 6.4, 1.2], [0, -C + fold + 0.4, 6.4, 1.2], [A - fold - 0.4, 0, 1.2, 6.4], [-A + fold + 0.4, 0, 1.2, 6.4]]) wall(B.clear, rrect(w, d, 0.1, 1, x, z), BASE, H - 5, { tileH: F * 8, tileW: 9 });
  // columns standing just outside the glass, following the outline
  const cols = lite ? 14 : 26; for (let i = 0; i < cols; i++) { const k = Math.round((i * n) / cols) % n; let p = null; for (let y = 0; y <= TOP; y += TOP / (lite ? 4 : 9)) { const q = grow(ccw(plan(y)), -1)[k]; if (p) beam(B.bronze, p, [q[0], y, q[1]], 0.45, 0.5); p = [q[0], y, q[1]] as any; } }
  cap(B, plan(TOP), TOP, 0.6); { const I = grow(ccw(plan(TOP)), -3.5); wall(B.clear, I, TOP, H - 3, { tileH: F * 8, tileW: 9 }); lid(B.roof, I, H - 3); }
  // crown: the outline flares out and its rim rises and falls
  const P = ccw(plan(TOP)), No = normals(P), rim = P.map(([x, z]) => { const c = south ? Math.min(1, (Math.abs(x) / A) * (Math.abs(z) / C) * 1.35) : 0.5 + 0.5 * Math.cos((x / A) * 3.4); return south ? 0.35 + 0.65 * c : 0.55 + 0.45 * c + 0.12 * (x / A); }), hC = south ? 7.5 : 3.8, y0 = TOP + (south ? 5 : 2.6), seg = lite ? 2 : 5;
  const Q = (i, s) => { const j = i % P.length, out = 0.3 + (south ? 3 : 2.6) * s ** 2 * (0.5 + 0.5 * rim[j]); return [P[j][0] + No[j][0] * out, y0 + hC * rim[j] * s, P[j][1] + No[j][1] * out] as any; };
  for (let i = 0; i < P.length; i++) for (let s = 0; s < seg; s++) { const a = [...[No[i][0], 0.25, No[i][1]]] as any, b = [No[(i + 1) % P.length][0], 0.25, No[(i + 1) % P.length][1]] as any; quad(B.crown, Q(i, s / seg), Q(i + 1, s / seg), Q(i + 1, (s + 1) / seg), Q(i, (s + 1) / seg), a, b, b, a); }
  // terraced garden podium
  for (const [k, y] of [[1.75, 0], [1.5, BASE / 2]] as const) { const p = ccw(round(A * k, C * k, 3, lite ? 24 : 44)); wall(B.glow, grow(p, -2), y, y + BASE / 2); sweep(B.edge, p, y + BASE / 2 - 0.5, flatEdge(1.1)); lid(B.deck, grow(p, -0.3), y + BASE / 2 + 0.5); lid(B.under, grow(p, -0.3), y + BASE / 2 - 0.4, false); greens(B, grow(p, -2).filter((_, i) => i % 3 === 0), y + BASE / 2 + 0.5, 1.2, lite); }
  if (!south) box(B.pool, 0, BASE + 0.6, C * 1.2, 30, 0.25, 4.5);
  if (!lite) for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; palm(B.leaf, B.trunk, Math.cos(a) * A * 1.95, 0, Math.sin(a) * C * 1.95, 7 + (i % 3), i); }
  return assemble(B, M, skyward(H));
}
export const createMandarinSouth = (o) => mandarin(true, o);
export const createMandarinNorth = (o) => mandarin(false, o);

/* Baccarat Residences Miami (Arquitectonica). Three rounded bays side by side, each a little further forward and a little taller
 * than the last, the tallest at the river end (+x). White floor edges and glass rails run round them without a break. */
export function createBaccarat({ night = false, lite = false } = {}) {
  const H = 254.5, N = 75, F = H / N, BASE = 28, M = {
    ...common(night), glass: glazing(night, { top: '#2c3f50', bottom: '#8aa6ba', mullion: '#1c2730', seed: 171 }), edge: std({ color: 0xe6e9ea, metalness: 0.1, roughness: 0.4 }), under: std({ color: 0x8d949a, roughness: 0.8 }),
    crown: std({ color: 0xb9d2de, metalness: 0.5, roughness: 0.12, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false }), stone: std({ color: 0xd9d6cf, roughness: 0.65 }),
  };
  const B = { glass: nb(), edge: nb(), under: nb(), crown: nb(), stone: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), roof: nb(), pool: nb() };
  // one outline for the floors where all three bays exist, then fewer bays as the lower ones stop
  const bays = [{ x: -16, w: 20, z: 11, top: H - 22 }, { x: 0, w: 20, z: 14, top: H - 11 }, { x: 16.5, w: 21, z: 17.5, top: H - 5 }], q = lite ? 5 : 11;
  const outline = (from) => { const o: Pt[] = [], L = bays.slice(from), last = L.length - 1; L.forEach((b, i) => { for (let k = i ? 1 : 0; k <= q; k++) { const t = k / q, a = (t - 0.5) * 2; o.push([b.x + (a * b.w) / 2 + (i === last && t > 0.85 ? -0.6 : 0), b.z + 2.6 * Math.cos((a * Math.PI) / 2) - (i === last ? 3 * Math.max(0, (t - 0.7) / 0.3) ** 2 : 0) - (i === 0 ? 3 * Math.max(0, (0.3 - t) / 0.3) ** 2 : 0)]); } }); const back = [...o].reverse().map(([x, z]) => [x, -z * 0.92 - 0.5] as Pt); return ccw([...o, ...back]); };
  let y = BASE; bays.forEach((b, i) => { const P = outline(i), y1 = y + Math.round((b.top - y) / F) * F; floors(B, { plan: () => P, y0: y, y1, F, lite, back: 1.9 }); const C = outline(i); cap(B, C, y1, 0.3); const only = rrect(b.w - 4, b.z * 1.7, 5, 4, b.x, 0); wall(B.crown, only, y1, y1 + 5); lid(B.roof, grow(only, -1.5), y1 + 0.5); if (i < 2) greens(B, [[b.x - 6, b.z - 2], [b.x, b.z], [b.x + 5, b.z - 1], [b.x - 5, -b.z + 3], [b.x + 3, -b.z + 3]], y1 + 0.3, 1, lite); y = y1; });
  // base: curved river-front floors with lit glass, garden and pool on the roof
  const pod = ccw(rrect(88, 50, 9, lite ? 4 : 8).map(([x, z]) => [x, z + (z > 0 ? 1.6 * Math.sin(x / 9) : 0)] as Pt)); wall(B.glow, grow(pod, -2), 0, 6); for (let f = 1; f < 7; f++) { const Y = f * (BASE / 7) + 0.6; wall(f % 2 ? B.glass : B.stone, grow(pod, -1), Y, Y + BASE / 7, { tileW: 24 }); sweep(B.edge, pod, Y - 0.3, flatEdge(0.9)); } sweep(B.edge, grow(pod, 0.4), BASE - 0.6, flatEdge(1.1)); lid(B.deck, pod, BASE + 0.4);
  box(B.pool, -34, BASE + 0.5, 4, 9, 0.3, 28); greens(B, Array.from({ length: 20 }, (_, i) => [-40 + i * 4.2, i % 2 ? 22 : -21] as Pt), BASE + 0.4, 1.2, lite); if (!lite) for (let i = 0; i < 11; i++) palm(B.leaf, B.trunk, -42 + i * 8.4, 0, 31 + (i % 2) * 2, 8 + (i % 3), i);
  return assemble(B, M, skyward(H));
}

/* Miami Beach Club, Sunny Isles Beach (approved elevations and renderings). A broad slab with rounded ends and a shallow fold down
 * the middle of the ocean side, cut into three by open double-height gardens, under a stepped dome. */
export function createMiamiBeachClub({ night = false, lite = false } = {}) {
  const H = 249.9, N = 62, F = H / N, A = 21.5, C = 15.5, BASE = 15, D0 = H * 0.905, n = lite ? 34 : 64, M = {
    ...common(night), glass: glazing(night, { top: '#456877', bottom: '#b1cdd6', mullion: '#e4dfd3', seed: 181 }), edge: std({ color: 0xf1e8d6, metalness: 0.1, roughness: 0.42 }), under: std({ color: 0xd4c19d, roughness: 0.7 }), frame: std({ color: 0xf5f1e8, roughness: 0.5 }), stone: std({ color: 0xe4dcca, roughness: 0.7 }), warm: std({ color: 0xc6a271, metalness: 0.3, roughness: 0.45 }),
  };
  const B = { glass: nb(), edge: nb(), under: nb(), frame: nb(), stone: nb(), warm: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), roof: nb(), pool: nb() };
  const base = round(A, C, 3.4, n), plan = (k = 1) => () => base.map(([x, z]) => [x * k, (z > 0 ? z - 2.1 * bell(x, 4) * (z / C) + 0.9 * bell(Math.abs(x) - 11, 5) * (z / C) : z) * k] as Pt), cuts = [BASE, H * 0.395, H * 0.68, D0];
  for (let i = 0; i < 3; i++) {
    const y0 = cuts[i] + (i ? F * 2 : 0), y1 = cuts[i + 1]; floors(B, { plan: plan(), y0, y1, F, lite, back: 2 }); cap(B, plan()(), y1, i < 2 ? 0.9 : 0.5);
    if (i < 2) { wall(B.warm, grow(ccw(base), -5), y1, y1 + F * 2); lid(B.under, grow(ccw(plan()()), -0.2), y1 + F * 2 - 0.35, false); greens(B, grow(ccw(base), -2.5).filter((_, k) => k % 4 === 0), y1 + 0.3, 1.1, lite); for (const x of [-15, -6, 6, 15]) for (const z of [-9, 9]) box(B.frame, x, y1, z, 1.2, F * 2, 1.2); }
    // the pale upright frame on the city side
    const a = y0 + 3, b = y1 - 3; for (const x of [-3.2, 3.2]) beam(B.frame, [x, a, -C - 0.3], [x, b, -C - 0.3], 0.7, 0.8); for (const y of [a, b]) beam(B.frame, [-3.4, y, -C - 0.3], [3.4, y, -C - 0.3], 0.8, 0.8, [0, 1, 0]);
  }
  const st = 6; for (let i = 0; i < st; i++) { const k = Math.sqrt(1 - ((i + 0.6) / (st + 0.9)) ** 2) * 0.97, y = D0 + (i * (H - D0)) / st, Y = y + (H - D0) / st, P = ccw(plan(k)()); wall(B.glass, grow(P, -1.4), y, Y, { tileH: F * 8, tileW: 22 }); sweep(B.edge, P, Y - 0.6, lite ? flatEdge(1) : [[-0.5, 0], [0, 0.2], [0, 0.8], [-0.4, 1]]); lid(B.deck, grow(P, -0.4), Y + 0.3); if (!lite) wall(B.rail, grow(P, -0.3), Y + 0.3, Y + 1.4); }
  // base: garden over parking, a glass lobby and a wide fluted canopy on the city side
  const pod = rrect(62, 74, 6, lite ? 3 : 6, 0, 4); wall(B.stone, pod, 0, 6.4); sweep(B.edge, grow(pod, 0.3), 6, flatEdge(0.8)); lid(B.deck, pod, 6.8); wall(B.glow, grow(ccw(base), -1), 6.8, BASE); lid(B.under, grow(ccw(plan()()), -0.2), BASE - 0.35, false); box(B.pool, 0, 6.9, 32, 36, 0.3, 8);
  sweep(B.frame, round(17, 9, 3.4, 26).map(([x, z]) => [x, z - 24] as Pt), 12, [[-0.6, 0], [0, 0.2], [0, 0.9], [0.5, 1], [0.5, 1.8], [-0.2, 2]]); lid(B.warm, round(17, 9, 3.4, 26).map(([x, z]) => [x, z - 24] as Pt), 12.1, false); lid(B.frame, round(17, 9, 3.4, 26).map(([x, z]) => [x, z - 24] as Pt), 13.9); for (const x of [-13, 13]) box(B.frame, x, 6.8, -28, 2.4, 5.4, 2.4);
  greens(B, Array.from({ length: lite ? 14 : 30 }, (_, i) => { const a = (i / (lite ? 14 : 30)) * Math.PI * 2; return [Math.cos(a) * 27, 4 + Math.sin(a) * 33] as Pt; }), 6.8, 1.3, lite);
  return assemble(B, M, skyward(H));
}
