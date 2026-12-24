// @ts-nocheck
// Eleventh batch of hand-built towers: Olara, the Oasis Hallandale pair, Miami Design Residences, The William and South Flagler
// House. Worked out from the developers' published renderings; heights and storeys come from our listing data. Metres, y up, front
// toward +z. Illustrations, not surveyed geometry.
import { quad, tri, rrect, grow, ccw, wall, lid, ring, sweep, beam, box, palm, assemble, type Pt } from './heroSurface';
import { std, common, glazing, sheet, skyward } from './heroFive';
import { flatEdge, floors, cap, greens } from './heroBatch3';
import { buffers, strip, slats } from './heroBatch5';

type V = [number, number, number];
const slim: Pt[] = [[-0.5, 0], [0, 0.1], [0, 0.55], [-0.35, 0.65]];
const fillet = (P: [number, number, number][], n: number): Pt[] => ccw(P.flatMap(([x, z, r], i) => {
  const a = P[(i + P.length - 1) % P.length], b = P[(i + 1) % P.length], la = Math.hypot(a[0] - x, a[1] - z), lb = Math.hypot(b[0] - x, b[1] - z), ka = Math.min(r, la * 0.48) / la, kb = Math.min(r, lb * 0.48) / lb, p = [x + (a[0] - x) * ka, z + (a[1] - z) * ka], q = [x + (b[0] - x) * kb, z + (b[1] - z) * kb];
  return Array.from({ length: n + 1 }, (_, k) => { const t = k / n, s = 1 - t; return [p[0] * s * s + 2 * x * s * t + q[0] * t * t, p[1] * s * s + 2 * z * s * t + q[1] * t * t] as Pt; });
}));
const flat = (b, a: V, c: V, d: V, e: V) => { const u = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], w = [e[0] - a[0], e[1] - a[1], e[2] - a[2]], n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], L = Math.hypot(...n) || 1, m = n.map((v) => v / L) as V; quad(b, a, c, d, e, m, m, m, m); };

/** A block ruled by stone columns and floor edges with the glass set back behind them. */
const framed = (B, x0, x1, z0, z1, y0, n, F, bay, lite, k = {}) => {
  const { col = 0.85, slab = 0.55, back = 1.9, stone = 'edge', rail = 'rail', glass = 'glass' } = k as any, P: Pt[] = ccw([[x0, z1], [x1, z1], [x1, z0], [x0, z0]]), top = y0 + n * F;
  wall(B[glass], grow(P, -back), y0, top, { tileW: 15, tileH: F * 8, v0: y0 });
  for (let f = 0; f <= n; f += lite ? 2 : 1) { const y = y0 + f * F; sweep(B[stone], P, y - slab / 2, flatEdge(lite ? slab * 1.6 : slab)); lid(B[stone], P, y + slab / 2); lid(B.under, P, y - slab / 2, false); if (!lite && f < n) wall(B[rail], grow(P, -0.35), y + slab / 2, y + 1.15); }
  const nx = Math.max(1, Math.round((x1 - x0) / (lite ? bay * 1.7 : bay))), nz = Math.max(1, Math.round((z1 - z0) / (lite ? bay * 1.7 : bay)));
  for (let i = 0; i <= nx; i++) for (const z of [z0 + 0.3, z1 - 0.3]) box(B[stone], x0 + 0.35 + (i * (x1 - x0 - 0.7)) / nx, y0, z, col, top - y0, col); for (let i = 1; i < nz; i++) for (const x of [x0 + 0.3, x1 - 0.3]) box(B[stone], x, y0, z0 + (i * (z1 - z0)) / nz, col, top - y0, col);
  return P;
};

/* Olara (Arquitectonica). Rounded blocks of thin terraces with warm copper soffits, folded around a copper-screened recess; the end
 * toward Pine Street is one flat sheet of glass. White terraced base on the lagoon, a bronze-louvred garage behind, and a second
 * tower inland. Front (+z) is the lagoon side; the garage and the second tower stand behind. */
export function createOlara({ night = false, lite = false } = {}) {
  const H = 89.4, POD = 17, TOP = 86, N = 21, F = (TOP - POD) / N, n = lite ? 2 : 7, M = {
    ...common(night), glass: glazing(night, { top: '#5f7885', bottom: '#b3b6ae', mullion: '#8b8f90', seed: 601 }), edge: std({ color: 0xf1ede6, roughness: 0.4 }), under: std({ color: 0xb98a63, roughness: 0.55 }), clip: glazing(night, { top: '#b4c8d2', bottom: '#dae4e6', mullion: '#cfdbe0', seed: 602 }), sheer: glazing(night, { top: '#8fb0c2', bottom: '#cfdde2', mullion: '#e5edf0', seed: 603 }, { roughness: 0.1, metalness: 0.55 }), copper: std({ color: 0x9a6c4a, metalness: 0.25, roughness: 0.5 }), bronze: std({ color: 0x9c8a70, metalness: 0.25, roughness: 0.5 }), white: std({ color: 0xf7f4ee, roughness: 0.45 }),
  };
  const B = buffers('clip', 'sheer', 'copper', 'bronze', 'white');
  const block = (P: Pt[], y0, top) => { wall(B.glass, grow(P, -2.4), y0 - 4, top, { tileW: 18, tileH: F * 8, v0: y0 }); for (let y = y0, f = 0; y < top + 0.1; y += F * (lite ? 2 : 1), f++) { sweep(B.edge, P, y - 0.3, lite ? flatEdge(0.95) : [[-0.7, -0.15], [0, 0.05], [0, 0.45], [-0.25, 0.55]]); lid(B.edge, grow(P, -0.15), y + 0.24); lid(B.under, grow(P, -0.6), y - 0.44, false); if (y < top - 1) wall(B.clip, grow(P, -0.22), y + 0.24, y + 1.35); } sweep(B.edge, grow(P, 0.3), top + 0.4, flatEdge(1.3)); lid(B.deck, grow(P, 0), top + 1); };
  const south: Pt[] = fillet([[-29, 45, 8], [9, 45, 9], [9, -13, 5], [-29, -13, 7]], n), north: Pt[] = fillet([[17, -4, 6], [36, -1.5, 14], [57, -5, 9], [57, -47, 9], [17, -47, 6]], n);
  block(south, POD, TOP); block(north, POD, TOP); const mid = rrect(11, 42, 0.1, 1, 12.5, -13); wall(B.glass, mid, POD - 4, TOP - 1, { tileW: 12, tileH: F * 8, v0: POD }); lid(B.deck, mid, TOP - 1); for (let f = 0; f <= N; f += lite ? 3 : 1) sweep(B.copper, grow(mid, 0.3), POD + f * F - 0.4 - (f === N ? 1 : 0), flatEdge(lite ? 1.8 : 1.1));
  if (!lite) for (let i = 0; i < 8; i++) box(B.copper, 8.6 + i * 1.2, POD, 8.5, 0.28, TOP - POD - 1, 0.6);
  const sg = rrect(2.6, 27, 0.05, 1, -28.3, 16); wall(B.sheer, sg, POD - 1, TOP + 1.2, { tileW: 21, tileH: F * 8, v0: POD }); lid(B.edge, sg, TOP + 1.2); // the flat glass end
  // oval white trellis on the roof
  const oval = (cx, cz, a, b, y) => { const O: Pt[] = ccw(Array.from({ length: lite ? 12 : 26 }, (_, i) => { const t = (i / (lite ? 12 : 26)) * Math.PI * 2; return [cx + Math.cos(t) * a, cz + Math.sin(t) * b] as Pt; })); sweep(B.white, O, y - 0.6, flatEdge(0.8)); sweep(B.white, grow(O, -3), y - 0.6, flatEdge(0.6)); if (!lite) O.forEach(([x, z]) => beam(B.white, [x, y - 0.2, z], [cx + (x - cx) * 0.72, y, cz + (z - cz) * 0.72], 0.25, 0.3, [0, 1, 0])); for (let i = 0; i < 6; i++) { const t = (i / 6) * Math.PI * 2; box(B.white, cx + Math.cos(t) * a * 0.93, TOP, cz + Math.sin(t) * b * 0.93, 0.35, y - TOP, 0.35); } }; oval(-10, 10, 11, 19, H); oval(37, -27, 11, 15, H);
  block(fillet([[8, -97, 6], [52, -97, 8], [52, -128, 8], [8, -128, 6]], n), POD, TOP - 2); box(B.white, 30, TOP - 2, -112, 14, 4, 12);
  // the white terraced base at the water, the garage inland
  const base: Pt[] = fillet([[-31, 50, 7], [14, 50, 8], [15, 4, 1], [59, 4, 6], [59, -66, 1], [-31, -66, 1]], lite ? 2 : 5); wall(B.glow, grow(base, -4), 0, POD - 3.4); for (let i = 0; i < 4; i++) { const y = 4.6 + i * 3.1, Q = grow(base, i % 2 ? 0.8 : -0.4); sweep(B.white, Q, y - 0.4, flatEdge(1.7)); lid(B.deck, grow(Q, -0.4), y + 0.4); lid(B.under, Q, y - 0.38, false); wall(B.glass, grow(base, -3.4), y, y + 3.1); }
  const g: Pt[] = ccw([[-31, -66], [59, -66], [59, -133], [13, -133], [13, -117], [-31, -117]]); wall(B.glow, grow(g, -2), 0, 4.8); wall(B.bronze, g, 4.8, POD - 3); lid(B.deck, g, POD - 2.9); sweep(B.white, grow(g, 0.4), POD - 3.6, flatEdge(1.3)); sweep(B.white, grow(g, 0.4), 4.2, flatEdge(1)); if (!lite) for (let i = 0; i < 9; i++) sweep(B.copper, grow(g, 0.25), 6 + i * 0.95, flatEdge(0.32));
  for (const z of [-66, -91, -116]) box(B.white, -31.3, 4.2, z, 0.8, POD - 6.6, 2.6);
  box(B.pool, -14, POD - 2.8, -42, 9, 0.4, 24); greens(B, Array.from({ length: 26 }, (_, i) => [-26 + (i % 5) * 9, -28 - Math.floor(i / 5) * 16] as Pt), POD - 2.8, 1.5, lite); greens(B, Array.from({ length: 16 }, (_, i) => [-34 + i * 6, 58 - (i > 7 ? 46 : 0)] as Pt), 0, 1.7, lite);
  if (!lite) for (let i = 0; i < 20; i++) palm(B.leaf, B.trunk, -36 + i * 5, 0, (i > 9 ? 13 : 57) + (i % 3) * 2, 9 + (i % 4), i); return assemble(B, M, skyward(H));
}

/* Oasis Hallandale (Arquitectonica). A pair of long slabs wrapped in fritted white balcony ribbons; on each broad side one sweeping
 * curve divides the deep ribbons from a darker, quieter field of glass. */
const oasis = (west, H, { night = false, lite = false } = {}) => {
  const POD = 9, TOP = H - 3.6, N = 23, F = (TOP - POD) / N, hw = 32, hz = 12.6, M = {
    ...common(night), glass: glazing(night, { top: '#5b7486', bottom: '#93a8b2', mullion: '#c4d0d6', seed: 611 }), edge: std({ color: 0xf3f7f8, roughness: 0.35 }), under: std({ color: 0xcfd7da, roughness: 0.65 }), clip: glazing(night, { top: '#aebfc8', bottom: '#cddae0', mullion: '#c6d2d8', seed: 612 }), white: std({ color: 0xf7f9f9, roughness: 0.4 }), screen: std({ color: 0xb9bec0, roughness: 0.7 }),
  };
  const B = buffers('clip', 'white', 'screen'), plan = (d): Pt[] => ccw([...Array.from({ length: 9 }, (_, i) => { const x = -hw + (i * 2 * hw) / 8; return [x, hz + d + 1.3 * (1 - (x / hw) ** 2)] as Pt; }), ...Array.from({ length: 9 }, (_, i) => { const x = hw - (i * 2 * hw) / 8; return [x, -hz - d - 1.3 * (1 - (x / hw) ** 2)] as Pt; })]);
  wall(B.glass, plan(0), 0, TOP, { tileW: 18, tileH: F * 8, v0: POD });
  const zAt = (x) => hz + 1.3 * (1 - (x / hw) ** 2);
  for (let f = 0; f <= N; f += lite ? 2 : 1) {
    const y = POD + f * F, t = f / N, S = grow(plan(0), 1.5); sweep(B.edge, S, y - 0.2, lite ? flatEdge(0.6) : slim); lid(B.edge, grow(S, -0.2), y + 0.25); lid(B.under, S, y - 0.18, false); if (!lite && f < N) wall(B.clip, grow(S, -0.15), y + 0.3, y + 1.2);
    if (f === N) continue;
    // where the sweep crosses this floor
    const xb = west ? -hw + 2 * hw * (0.95 - 0.34 * t ** 1.5) : -hw + 2 * hw * (0.86 - 0.2 * Math.sin(Math.PI * t * 0.95));
    for (const s of [1, -1]) { const m = lite ? 5 : 12, a = -hw - 1.8, len = xb - a; const pts = Array.from({ length: m + 1 }, (_, i) => { const u = i / m, x = a + len * u, ease = Math.min(1, (1 - u) * 5); return [x * s, y + 0.35, s * (zAt(Math.max(-hw, Math.min(hw, x))) + 1.5 + 1.7 * ease)] as V; }); strip(B.white, pts, lite ? 0.5 : 0.35, lite ? 1.7 : 1.35, [0, 0, 1]); if (!lite) for (let i = 0; i < m; i += 1) { const p = pts[i], q = pts[i + 1]; box(B.edge, (p[0] + q[0]) / 2, y - 0.2, ((p[2] + q[2]) / 2) - s * 0.95, Math.abs(q[0] - p[0]) + 0.1, 0.35, 1.9); } }
    for (const s of [1, -1]) box(B.white, s * (hw + 1.5), y - 0.1, 0, 0.35, 1.2, hz * 1.5);
  }
  const cr = grow(plan(0), 2.4); sweep(B.white, cr, TOP + 2.4, [[-1, 0], [0, 0.3], [0, 1], [-0.6, 1.3]]); lid(B.white, grow(cr, -0.5), H - 0.1); lid(B.under, cr, TOP + 2.45, false); wall(B.glass, grow(plan(0), -2), TOP, TOP + 2.5); lid(B.deck, plan(0), TOP);
  // glass lobby, garage with its pool deck behind, and the drive
  wall(B.glow, grow(plan(0), 0.3), 0, 5); slats(B, grow(plan(0), 1.6), 0, () => POD - 0.2, lite ? 15 : 7.5, 0.8, () => 'white'); const G = rrect(66, 30, 0.3, 1, 0, -32); wall(B.screen, G, 0, 15); lid(B.deck, G, 15); sweep(B.white, G, 14.5, flatEdge(1.2)); if (!lite) for (let i = 0; i < 10; i++) sweep(B.edge, grow(G, 0.2), 2 + i * 1.2, flatEdge(0.3)); box(B.pool, 0, 15.1, -34, 30, 0.35, 9); greens(B, rrect(58, 24, 1, 3, 0, -32), 15.1, 1.1, lite);
  box(B.white, 0, 5.4, hz + 7, 20, 0.6, 9); for (const x of [-8.5, 8.5]) box(B.white, x, 0, hz + 10.6, 0.5, 5.4, 0.5); greens(B, Array.from({ length: 14 }, (_, i) => [-37 + i * 5.7, hz + 13 + (i % 2) * 2] as Pt), 0, 1.5, lite); if (!lite) for (let i = 0; i < 12; i++) palm(B.leaf, B.trunk, -35 + i * 6.4, 0, hz + 16, 8 + (i % 3), i); return assemble(B, M, skyward(H));
};
export const createOasisWest = (o) => oasis(true, 86.2, o);
export const createOasisEast = (o) => oasis(false, 80, o);

/* Miami Design Residences (David Chipperfield Architects). A calm frame of pale stone columns and floor edges, the glass set deep
 * behind it; a stepped tower with a raised middle, a lower block at the corner, and a colonnade of shops under both. */
export function createMiamiDesignResidences({ night = false, lite = false } = {}) {
  const H = 89.4, F = 3.35, POD = 13.6, M = {
    ...common(night), glass: glazing(night, { top: '#5a6060', bottom: '#a99a80', mullion: '#a08f70', seed: 621, lit: night ? 0.5 : 0.1 }), edge: std({ color: 0xe6ddca, roughness: 0.7 }), under: std({ color: 0xc9bda5, roughness: 0.75 }), rail: std({ color: 0xcdbf9f, roughness: 0.6, transparent: true, opacity: 0.55 }), shop: glazing(night, { top: '#c9a878', bottom: '#ecd2a0', mullion: '#b39a72', seed: 622, lit: night ? 0.9 : 0.35 }), gold: std({ color: 0xc8b083, metalness: 0.3, roughness: 0.5 }),
  };
  const B = buffers('shop', 'gold'), o = { back: 2 };
  // podium of three tall floors
  framed(B, -52, 52, -26, 26, 0, 1, 6.8, 6.6, lite, { back: 3.4, glass: 'shop', col: 1.3, slab: 0.9 }); framed(B, -52, 52, -26, 26, 6.8, 2, 3.4, 6.6, lite, { back: 3, col: 1, slab: 0.6 });
  // the tower: broad body, a taller middle, terraced ends
  framed(B, -49, -1, -23, 8, POD, 20, F, 5.3, lite, o); framed(B, -34, -13, -24.4, 10.2, POD, 22, F, 5.2, lite, { ...o, col: 1.05 }); framed(B, -45, -6, -20, 5, POD + 20 * F, 1, 3.6, 5.6, lite, { back: 3 });
  const top = POD + 22 * F; framed(B, -33, -14, -23, 9, top, 1, H - top - 0.7, 4.8, lite, { back: 4, slab: 1.1 }); box(B.edge, -23.5, H - 0.9, -7, 24, 0.9, 37); greens(B, [[-47, 6], [-41, 6], [-47, -4], [-47, -14], [-4, 6], [-9, 6], [-3, -6], [-3, -18]], POD + 20 * F + 0.3, 1, lite);
  // the lower block on the corner, its roof garden and pergola
  framed(B, 8, 51, -10, 25.4, POD, 9, F, 4.8, lite, o); const y2 = POD + 9 * F; framed(B, 15, 45, -4, 18, y2, 1, 3.8, 5, lite, { back: 3.5, slab: 0.7 }); if (!lite) for (let i = 0; i < 16; i++) box(B.gold, 12.5 + i * 2.3, y2 + 4.2, 7, 0.3, 0.5, 26); greens(B, rrect(39, 31, 0.5, 3, 29.5, 7.7), y2 + 0.4, 1.1, true); box(B.pool, 29, y2 + 0.35, 21.6, 20, 0.4, 4);
  // garden on the podium, bronze porch, street trees
  greens(B, Array.from({ length: 21 }, (_, i) => [-48 + (i % 7) * 7.4, 13 + Math.floor(i / 7) * 5] as Pt), POD + 0.3, 1.2, lite); box(B.gold, -28, 5.2, 29, 14, 0.5, 6); if (!lite) for (let i = 0; i < 9; i++) box(B.gold, -34 + i * 1.5, 5.6, 29, 0.25, 0.45, 6.6);
  if (!lite) for (let i = 0; i < 16; i++) palm(B.leaf, B.trunk, -52 + i * 7, 0, 31 + (i % 2), 7 + (i % 3), i); greens(B, Array.from({ length: 13 }, (_, i) => [-50 + i * 8.4, 33] as Pt), 0, 1.2, true); return assemble(B, M, skyward(H));
}

/* The William (Carlos Ott with Behar Font). A dense weave of white floors, shallow balconies and copper-coloured panels, over a tall
 * base that is woven on the street side and a dark, louvred garage on the others; the pool lies along the edge of the step. */
export function createWilliam({ night = false, lite = false } = {}) {
  const H = 92.5, POD = 25, TOP = 87.6, F = (TOP - POD) / 18, PF = 3.3, M = {
    ...common(night), glass: glazing(night, { top: '#46525a', bottom: '#8c9596', mullion: '#a79a88', seed: 631 }), edge: std({ color: 0xefebe3, roughness: 0.5 }), under: std({ color: 0xb9ab98, roughness: 0.7 }), copper: std({ color: 0xb87440, metalness: 0.2, roughness: 0.55 }), tan: std({ color: 0xd2a374, metalness: 0.12, roughness: 0.6 }), dark: std({ color: 0x5b5752, roughness: 0.7 }), clip: glazing(night, { top: '#9fb0b6', bottom: '#c3cdcf', mullion: '#a8b2b5', seed: 632 }), roof: std({ color: 0xc08b5e, roughness: 0.7 }),
  };
  const B = buffers('copper', 'tan', 'dark', 'clip');
  // woven walls: floor edges, balconies and panels that shift from storey to storey
  const weave = (P: Pt[], y0, n, f0, sides, seed) => {
    wall(B.glass, P, y0, y0 + n * f0, { tileW: 14, tileH: f0 * 8, v0: y0 });
    const x0 = Math.min(...P.map((p) => p[0])), x1 = Math.max(...P.map((p) => p[0])), z0 = Math.min(...P.map((p) => p[1])), z1 = Math.max(...P.map((p) => p[1]));
    for (let f = 0; f <= n; f += lite ? 2 : 1) { const y = y0 + f * f0; sweep(B.edge, grow(P, 0.35), y - 0.25, flatEdge(lite ? 0.8 : 0.5)); if (f === n) { lid(B.deck, P, y); continue; }
      for (const s of sides) { const L = s === 'S' || s === 'N' ? x1 - x0 : z1 - z0, m = Math.floor(L / 4.1), g = L / m; for (let i = 0; i < m; i++) { const k = Math.floor((Math.abs(Math.sin(f * 12.9 + i * 78.2 + seed * 3.7)) * 437.5) % 6), c = (i + 0.5) * g, put = (b, off, w, yy, h, d) => { if (s === 'S') box(b, x0 + c + off, yy, z1 + d / 2, w, h, d); else if (s === 'N') box(b, x0 + c + off, yy, z0 - d / 2, w, h, d); else if (s === 'E') box(b, x1 + d / 2, yy, z0 + c + off, d, h, w); else box(b, x0 - d / 2, yy, z0 + c + off, d, h, w); };
        put(k < 3 ? B.copper : k === 5 ? B.dark : B.tan, g * (k % 2 ? 0.36 : -0.36), g * (k === 0 ? 0.3 : 0.2), y + 0.25, f0 * (lite ? 2 : 1) - 0.4, 0.55); if (k !== 2 && k !== 5 && (!lite || i % 2)) { put(B.edge, 0, g * 0.74, y - 0.25, 0.45, 1.6); if (!lite) put(B.clip, 0, g * 0.72, y + 0.2, 1, 1.5); } } } }
  };
  const base = rrect(56, 66, 0.05, 1, 0, -3), tower = rrect(51, 44, 0.05, 1, -1.5, -12); weave(base, 5, 6, PF, ['S', 'E'], 1); weave(tower, POD, 18, F, ['S', 'E', 'N', 'W'], 3);
  // dark garage walls on the west and north with scattered copper fins
  box(B.dark, -28.1, 3, -3, 0.7, POD - 2.6, 66.4); box(B.dark, 0, 3, -36.1, 56.6, POD - 2.6, 0.7); if (!lite) for (let i = 0; i < 30; i++) { const h = 4 + ((i * 7) % 12), y = 4 + ((i * 5) % 8); box(i % 3 ? B.copper : B.tan, -28.6, y, -34 + i * 2.15, 0.3, h, 0.7); if (i < 25) box(i % 3 ? B.tan : B.copper, -27 + i * 2.2, y, -36.6, 0.7, h, 0.3); }
  // pool terrace on the step
  lid(B.deck, base, POD - 0.1); box(B.pool, 4, POD, 25.2, 32, 0.4, 5.2); sweep(B.edge, base, POD - 0.6, flatEdge(1.3)); greens(B, Array.from({ length: 12 }, (_, i) => [-26 + i * 4.7, 14.5 + (i % 2)] as Pt), POD, 0.9, true); if (!lite) for (let i = 0; i < 6; i++) palm(B.leaf, B.trunk, -25 + i * 3 + (i > 2 ? 38 : 0), POD, 27, 4.5, i);
  // roof: copper decks, a planted rim, a thin canopy
  sweep(B.copper, grow(tower, 0.7), TOP, flatEdge(1.3)); lid(B.roof, grow(tower, 0.3), TOP + 1.1); box(B.copper, 7, TOP, -20, 20, H - TOP - 0.8, 16); box(B.copper, 7, H - 0.8, -18, 28, 0.6, 24); box(B.tan, -16, TOP, -22, 12, 3.2, 12); greens(B, rrect(47, 40, 0.5, 3, -1.5, -12), TOP + 1.2, 1, true);
  // street level: glass lobby, wood porch, trees
  wall(B.glow, grow(base, -4), 0, 5); lid(B.under, base, 4.9, false); slats(B, grow(base, -1), 0, () => 5, lite ? 14 : 8, 1.1, () => 'tan'); box(B.copper, -8, 4.4, 33, 16, 0.6, 6); greens(B, rrect(70, 78, 4, 4, 0, -2), 0, 1.7, lite); if (!lite) for (let i = 0; i < 10; i++) palm(B.leaf, B.trunk, -30 + i * 6.6, 0, 36.5, 8 + (i % 3), i); return assemble(B, M, skyward(H));
}

/* South Flagler House (Robert A.M. Stern Architects). Twin limestone towers in the pre-war manner: ruled windows, bays and iron
 * balconies below, then terrace upon terrace of setbacks to an attic opened by tall square columns; a long stone base joins them. */
export function createSouthFlaglerHouse({ night = false, lite = false } = {}) {
  const H = 89.6, POD = 15, M = {
    ...common(night), glass: glazing(night, { top: '#46525a', bottom: '#7d8b90', mullion: '#6a6358', seed: 641 }), edge: std({ color: 0xe3d9c5, roughness: 0.8 }), under: std({ color: 0xb7aa92, roughness: 0.8 }), stone: std({ color: 0xddd2bc, roughness: 0.85 }), iron: std({ color: 0x3d3a37, roughness: 0.6 }), win: std({ color: 0x4b5a62, roughness: 0.25, metalness: 0.3 }), bay: std({ color: 0xa59478, metalness: 0.2, roughness: 0.6 }),
  };
  const B = buffers('stone', 'iron', 'bay', 'win'), F = 3.42;
  // a stone storey block with windows between piers and spandrels
  const stone = (x0, x1, z0, z1, y0, y1, bay = 3.7) => {
    const P = ccw([[x0, z1], [x1, z1], [x1, z0], [x0, z0]] as Pt[]), nx = Math.max(2, Math.round((x1 - x0) / (lite ? bay * 1.8 : bay))), nz = Math.max(2, Math.round((z1 - z0) / (lite ? bay * 1.8 : bay))); wall(B.glass, grow(P, -0.45), y0, y1, { tileW: 13, tileH: F * 8, v0: y0 });
    const pw = (i, m) => (i === 0 || i === m ? 2.6 : i % 2 ? 1.25 : 1.75); for (let i = 0; i <= nx; i++) for (const z of [z0, z1]) box(B.stone, Math.min(x1 - 1.3, Math.max(x0 + 1.3, x0 + (i * (x1 - x0)) / nx)), y0, z + (z === z0 ? 0.4 : -0.4), pw(i, nx) * (lite ? 1.4 : 1), y1 - y0, 0.8); for (let i = 0; i <= nz; i++) for (const x of [x0, x1]) box(B.stone, x + (x === x0 ? 0.4 : -0.4), y0, Math.min(z1 - 1.3, Math.max(z0 + 1.3, z0 + (i * (z1 - z0)) / nz)), 0.8, y1 - y0, pw(i, nz) * (lite ? 1.4 : 1));
    for (let y = y0; y < y1 - 0.5; y += F * (lite ? 2 : 1)) sweep(B.stone, grow(P, -0.08), y - 0.45, flatEdge(lite ? 1.8 : 1.25)); sweep(B.edge, grow(P, 0.35), y1 - 0.7, [[-0.4, 0], [0, 0.3], [0, 0.9], [-0.3, 1.3]]); lid(B.deck, P, y1 + 0.2); return P;
  };
  const terrace = (P: Pt[], y) => { if (!lite) wall(B.iron, grow(P, -0.25), y + 1.35, y + 1.5); if (!lite) slats(B, grow(P, -0.25), y + 0.5, () => y + 1.5, 2.2, 0.12, () => 'iron'); greens(B, P.map(([x, z]) => [x * 0.94 + cxNow * 0.06, z * 0.9] as Pt), y + 0.4, 0.8, true); }; let cxNow = 0;
  const tower = (cx, m) => { cxNow = cx; const X = (a) => cx + m * a, S = (a, b, z0, z1, y0, y1) => stone(Math.min(X(a), X(b)), Math.max(X(a), X(b)), z0, z1, y0, y1);
    const y1 = POD + 14 * F, y2 = POD + 16 * F, y3 = POD + 18 * F; terrace(S(-19, 19, -17, 17, POD - 1, y1), y1); terrace(S(-16.5, 17, -14.5, 15, y1, y2), y2); terrace(S(-13.5, 15.2, -12, 13.2, y2, y3), y3);
    // projecting end wings and metal bays on the shaft
    S(-20.6, -9, -18.4, 18.4, POD - 1, POD + 11 * F); S(9, 20.6, -18.4, 18.4, POD - 1, POD + 12 * F); if (!lite) for (const s of [1, -1]) for (const a of [-14.8, 14.8]) { box(B.bay, X(a), POD + F, s * 18.9, 3.6, 9 * F, 1.5); for (let f = 1; f < 10; f++) box(B.win, X(a), POD + f * F + 0.8, s * 19.7, 2.8, 2, 0.1); }
    if (!lite) for (const s of [1, -1]) for (let f = 1; f < 14; f++) { box(B.edge, X(0), POD + f * F - 0.3, s * 17.9, 9, 0.35, 1.9); box(B.iron, X(0), POD + f * F + 0.05, s * 18.75, 9, 0.95, 0.1); }
    // attic: solid stone with a corner loggia toward the water
    const a0 = y3 + 0.2, aT = H - 2.4; S(-11.5, 4, -10.5, 11.5, y3, aT); const lx = X(8.7); lid(B.edge, rrect(10.4, 23, 0.1, 1, lx, 0.5), a0 + 0.1); wall(B.glass, rrect(5.4, 17, 0.1, 1, X(6.6), 0), a0, aT); for (const z of [-10.4, -3.4, 3.8, 11]) box(B.stone, X(12.9), a0, z, 1.7, aT - a0, 1.7); for (const a of [5.2, 9]) for (const z of [-10.4, 11]) box(B.stone, X(a), a0, z, 1.6, aT - a0, 1.7);
    box(B.stone, X(0.9), aT - 2.8, 0.4, 26, 4.6, 24.2); box(B.edge, X(0.9), aT + 1.7, 0.4, 24, 0.7, 22.2); box(B.stone, X(-1), aT + 1.8, 0, 15, H - aT - 1.8, 13); };
  tower(40, 1); tower(-38, -1);
  // the long base with its gate, garden court and pool
  stone(-76, 76, -20.5, 20.5, 0, POD, 4.4); for (const s of [1, -1]) { box(B.stone, 0, 0, s * 21.4, 20, POD + 2, 2.4); box(B.glow, 0, 0.6, s * 22.7, 9, 7.5, 0.2); box(B.edge, 0, 9.5, s * 22.8, 15, 0.7, 1.6); } box(B.pool, 1, POD + 0.4, 6, 24, 0.4, 7); greens(B, Array.from({ length: 14 }, (_, i) => [-15 + (i % 7) * 5, i < 7 ? -12 : 15] as Pt), POD + 0.3, 1.2, lite); greens(B, [[-70, 14], [-70, 0], [-70, -14], [-63, 16], [-63, -16], [70, 14], [70, 0], [70, -14], [65, 16], [65, -16]], POD + 0.3, 1.1, lite);
  greens(B, Array.from({ length: 26 }, (_, i) => [-78 + i * 6.2, 26] as Pt), 0, 1.5, true); if (!lite) for (let i = 0; i < 24; i++) palm(B.leaf, B.trunk, i < 19 ? -76 + i * 8.4 : 84, 0, i < 19 ? 28 : -20 + (i - 19) * 10, 9 + (i % 4), i); return assemble(B, M, skyward(H));
}
