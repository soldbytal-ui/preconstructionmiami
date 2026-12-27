// @ts-nocheck
// Twentieth batch of hand-built towers: 42 Pine, OPUS Coconut Grove, WOMA Wynwood, Onix Delray Beach and Surf Row Residences.
// Worked out from the developers' published renderings, the lots and an aerial photo; sides no picture shows are our reading.
// Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { rrect, grow, wall, lid, sweep, beam, box, palm, shrub, assemble, ccw, type Pt, type Buf } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { flatEdge, greens } from './heroBatch3';
import { buffers } from './heroBatch5';

/** One side of a building, walked from a to b: put a block t metres along it, w wide, its middle q metres proud, d thick. */
const side = (a: Pt, b: Pt) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L;
  return { L, nx: -dz, nz: dx, put: (buf: Buf, t: number, y: number, w: number, h: number, q: number, d: number) => { const x = a[0] + dx * t - dz * q, z = a[1] + dz * t + dx * q; beam(buf, [x, y, z], [x, y + h, z], w, d, [dx, 0, dz]); }, at: (t: number, q: number): Pt => [a[0] + dx * t - dz * q, a[1] + dz * t + dx * q] };
};
const sides = (P: Pt[]) => P.map((a, i) => side(a, P[(i + 1) % P.length]));
const rect = (x0: number, x1: number, z0: number, z1: number): Pt[] => ccw([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]);
/** A leafy street tree: a trunk and a cluster of rounded clumps. */
const tree = (B, x: number, z: number, h: number, s: number, y = 0, leaf = 'leaf') => { beam(B.trunk, [x, y, z], [x, y + h * 0.6, z], 0.25, 0.25); for (let i = 0; i < 4; i++) { const a = i * 1.7 + s; shrub(B[leaf], x + Math.cos(a) * h * 0.16, y + h * (0.42 + 0.1 * (i % 3)), z + Math.sin(a) * h * 0.16, h * 0.24, s + i); } };
const pave = (B, x0: number, x1: number, z0: number, z1: number) => { box(B.pave, (x0 + x1) / 2, -0.1, (z0 + z1) / 2, x1 - x0, 0.16, z1 - z0); };
const PAVE = () => std({ color: 0xc9c4ba, roughness: 0.92 });

/* 42 Pine, Miami Beach (Arquitectonica). White and timber-faced boxes, two floors at a time, shifted against each other, with balconies jumping
 * out at different places, a glazed corner where the terraces wrap, tall shop windows below and trees on every setback.
 * Front (+z) is West 42nd Street, to the north; the signed corner with Sheridan Avenue is at +x. */
export function create42Pine({ night = false, lite = false } = {}) {
  const Y0 = 5.3, F = 3.08, N = 7, TOP = Y0 + N * F, H = TOP + 3.4, M = {
    ...common(night), glass: glazing(night, { top: '#46545c', bottom: '#8d9a9c', mullion: '#22282b', seed: 2001 }), white: std({ color: 0xeceae5, roughness: 0.8 }), wood: std({ color: 0x9a7a5a, roughness: 0.75 }), iron: std({ color: 0x3a3d3f, roughness: 0.5, metalness: 0.4 }), pave: PAVE(),
  };
  const B = buffers('white', 'wood', 'iron', 'pave');
  // plan of each two-floor layer: [x0, x1, z0, z1]
  const LV: [number, number, number, number, number, number][] = [[0, 2, -37, 37, -18, 18], [2, 3, -36, 38, -18, 18.8], [3, 5, -35, 36, -18, 17.4], [5, 7, -33, 31, -16, 13.2]];
  wall(B.glow, rect(-36, 35.5, -17, 16.6), 0, Y0 - 0.5); lid(B.white, rect(-37, 37, -18, 18), Y0 - 0.5, false);
  for (const s of sides(rect(-37, 37, -18, 18))) { const m = Math.round(s.L / 6.2); for (let i = 0; i <= m; i++) s.put(B.white, Math.min(s.L - 0.5, Math.max(0.5, (i * s.L) / m)), 0, 0.9, Y0, -0.5, 0.9); s.put(B.white, s.L / 2, Y0 - 1, s.L, 1.1, -0.2, 0.5); }
  LV.forEach(([f0, f1, x0, x1, z0, z1], k) => {
    const P = rect(x0, x1, z0, z1), y0 = Y0 + f0 * F, y1 = Y0 + f1 * F; wall(B.glass, grow(P, -0.35), y0, y1, { tileW: 9, tileH: F * 8, v0: Y0 }); lid(B.deck, P, y1); lid(B.white, P, y0, false); sweep(B.white, P, y1 - 0.15, flatEdge(0.75));
    for (const s of sides(P)) {
      const m = Math.max(3, Math.round(s.L / 5.2)), w = s.L / m, front = s.nz > 0.9, corner = (t: number) => k < 1 && ((front && t > s.L - 15) || (s.nx > 0.9 && t < 13));   // glazed corner at the sign
      for (let i = 0; i < m; i++) { const t = (i + 0.5) * w, open = (front && s.nx < 0.5 && k === 0 && Math.abs((front ? s.at(t, 0)[0] : 0) - 30) < 8) || (s.nx > 0.9 && k === 0 && s.at(t, 0)[1] > 5), mat = (Math.floor((i + k * 2) / 3) + k) % 2 && k < 3 && k !== 1 ? 'wood' : 'white';
        for (let f = f0; f < f1; f++) { const y = Y0 + f * F, r = (i * 7 + f * 3 + k) % 5;
          if (open) { s.put(B.white, t, y - 0.12, w, 0.32, 0.9, 2.4); s.put(B.rail, t, y + 0.2, w, 1.05, 2.05, 0.05); continue; }
          const wide = r === 0 || r === 3 ? 3.7 : 2.1, off = r === 1 ? -0.7 : r === 4 ? 0.6 : 0; if (k === 1 && front) { s.put(B[mat], t, y, w, F, 0, 0.7); if (r < 2) s.put(B.glass, t, y + 1.1, 1.8, 1.1, 0.3, 0.2); continue; }
          // wall round the window: under, over and either side
          s.put(B[mat], t, y, w, 0.5, 0, 0.7); s.put(B[mat], t, y + F - 0.45, w, 0.45, 0, 0.7); const l = (w - wide) / 2 + off, q = (w - wide) / 2 - off; s.put(B[mat], t - w / 2 + l / 2, y, l, F, 0, 0.7); s.put(B[mat], t + w / 2 - q / 2, y, q, F, 0, 0.7);
          if (!lite) s.put(B.iron, t + off, y + 0.5, 0.08, F - 0.95, -0.1, 0.12);
          if (r === 0 && (i > 0 && i < m - 1)) { s.put(B.white, t, y - 0.05, w * 0.96, 0.3, 1.25, 2.2); s.put(B.rail, t, y + 0.25, w * 0.96, 1.05, 2.3, 0.05); if (!lite) { for (const e of [-1, 1]) s.put(B.rail, t + e * w * 0.48, y + 0.25, 0.05, 1.05, 1.3, 2); s.put(B.iron, t, y + 1.28, w * 0.96, 0.07, 2.3, 0.07); if (i % 2) s.put(B.leaf, t + 1.4, y + 0.25, 1, 0.8, 1.7, 0.7); } }
        } }
    }
    if (k > 1) for (let i = 0; i < 9; i++) if (k === 3 || i % 3 !== 1) shrub(B.leaf, x0 + 3 + (i * (x1 - x0 - 6)) / 8, y1 + 0.2, z1 - 1.8, 1.25, i + k);
  });
  // roof deck: pool, stair and lift rooms, trees at the street edge
  const R = TOP + 0.05; box(B.pool, 6, R, -4, 21, 0.35, 7); box(B.white, -20, R, -6, 13, 3.3, 8); box(B.white, 24, R, -8, 7, 3.3, 7); for (const s of sides(rect(-32, 30, -15, 12.2))) s.put(B.rail, s.L / 2, R + 0.5, s.L, 1.1, 0, 0.05); for (let i = 0; i < (lite ? 5 : 11); i++) tree(B, -29 + i * (lite ? 14 : 5.8), 10.4, 4.4, i, R);
  pave(B, -42, 42, -22, 24); for (let i = 0; i < (lite ? 7 : 26); i++) shrub(B.leaf, -38 + i * (lite ? 12.6 : 3.05), 0, 21.4, 0.95, i); for (let i = 0; i < (lite ? 4 : 9); i++) tree(B, -34 + i * (lite ? 22 : 8.6), 22.8, 6.8, i + 3); if (!lite) for (let i = 0; i < 9; i++) shrub(B.leaf, 40.2, 0, 18 - i * 4, 0.95, i);
  return assemble(B, M, skyward(H));
}

/* OPUS, Coconut Grove (Kobi Karp). Four floors of full-width terraces with clear rails between thin sand-coloured slabs, over a two-storey stone base with
 * the drive, under a deep planter whose greenery hangs over the edge, and a bronze roof pavilion.
 * Front (+z) is SW 27th Avenue, to the west. */
export function createOpus({ night = false, lite = false } = {}) {
  const Y0 = 6.6, F = 3.65, N = 4, W = 27, D = 36, TOP = Y0 + N * F, H = TOP + 5.2, X = W / 2, Z = D / 2, M = {
    ...common(night), glass: glazing(night, { top: '#3d4a55', bottom: '#8593a0', mullion: '#2a2622', seed: 2011 }), sand: std({ color: 0xc7b59d, roughness: 0.8 }), bronze: std({ color: 0x5d4735, roughness: 0.5, metalness: 0.35 }), wood: std({ color: 0x8d6240, roughness: 0.75 }), pave: PAVE(),
  };
  const B = buffers('sand', 'bronze', 'wood', 'pave'), G = rrect(W - 4.4, D - 3.4, 0.4, 2), S = rrect(W, D, 0.8, 3);
  wall(B.glass, G, Y0, TOP, { tileW: 11, tileH: F * 8, v0: Y0 });
  for (let f = 0; f <= N; f++) { const y = Y0 + f * F, t = f === N ? 1.35 : 0.42; sweep(B.sand, S, y - 0.42, flatEdge(t)); lid(B.sand, S, y - 0.42, false); lid(B.deck, S, y); if (f < N) wall(B.rail, grow(S, -0.12), y, y + 1.1); }
  for (const s of sides(rect(-X + 2.2, X - 2.2, -Z + 1.7, Z - 1.7))) { const m = Math.round(s.L / 7.5); for (let i = 0; i <= m; i++) s.put(B.bronze, Math.min(s.L - 0.3, Math.max(0.3, (i * s.L) / m)), Y0, 0.55, TOP - Y0 - 0.4, 0.05, 0.35); if (Math.abs(s.nx) > 0.9) for (const t of [s.L * 0.3, s.L * 0.72]) s.put(B.sand, t, Y0, 5.2, TOP - Y0 - 0.4, 0.1, 0.4); }
  // greenery spilling over the roof planter
  for (const s of sides(rect(-X, X, -Z, Z))) for (let i = 0; i < s.L / (lite ? 3 : 1.25); i++) { const t = (i + 0.5) * (lite ? 3 : 1.25), [x, z] = s.at(t, 0.05); shrub(B.leaf, x, TOP + 0.45, z, 0.75, i); if (!lite && i % 2) s.put(B.leaf, t, TOP - 0.55 - 0.25 * (i % 3), 1.5, 1.5 + 0.25 * (i % 3), 0.18, 0.3); }
  // base: stone frame, drive entrance and lobby
  const b = rrect(W - 1.6, D - 1.4, 0.2, 1); wall(B.sand, b, 0, Y0 - 0.4); const f = side([-X + 0.8, Z - 0.7], [X - 0.8, Z - 0.7]); f.put(B.glow, 7.2, 0.1, 6.4, 3, 0.06, 0.16); f.put(B.glow, 14.6, 0.1, 3, 3.2, 0.06, 0.16); f.put(B.wood, 18.8, 0.1, 3.4, 3.2, 0.06, 0.16); f.put(B.sand, 12.7, 3.5, 25.4, 0.5, 0.5, 1); for (const [t, w] of [[5.6, 7], [14.6, 7], [21.5, 4]]) f.put(B.glow, t, 4.35, w, 1.45, 0.06, 0.16); for (let i = 0; i < 6; i++) shrub(B.leaf, -11 + i * 4.4, 4, Z - 0.1, 0.5, i);
  // roof: pool, bronze pavilion with a pergola, planting
  lid(B.deck, grow(S, -0.6), TOP + 0.5); wall(B.rail, grow(S, -1), TOP + 0.9, TOP + 1.9); box(B.bronze, 0, TOP + 0.5, 2, 9.4, 3.9, 9); box(B.glow, 0, TOP + 0.7, 6.55, 7.6, 2.7, 0.1); for (let i = 0; i < (lite ? 4 : 11); i++) box(B.bronze, -4.7 + i * (lite ? 3.1 : 0.94), TOP + 4.4, 8, 0.16, 0.3, 5.6); for (const x of [-4.6, 4.6]) { box(B.bronze, x, TOP + 0.5, 10.6, 0.3, 4, 0.3); shrub(B.leaf, x * 1.25, TOP + 0.6, 9.6, 1.4, x); } shrub(B.leaf, 1.5, TOP + 4.5, 9, 1.2, 4); shrub(B.leaf, -2, TOP + 4.5, 9.2, 1.1, 7); box(B.pool, 0, TOP + 0.5, -10, 5, 0.35, 11); palm(B.leaf, B.trunk, -10.5, TOP + 0.5, 14.5, 3.6, 2);
  pave(B, -X - 3, X + 3, -Z - 2, Z + 7); for (let i = 0; i < (lite ? 3 : 6); i++) if (lite || i !== 2) tree(B, -13.5 + i * (lite ? 13 : 5.4), Z + 4.8, 8, i); for (let i = 0; i < (lite ? 4 : 11); i++) if (i < 3 || i > 5) shrub(B.leaf, -12 + i * (lite ? 8 : 2.5), 0, Z + 1.8, 0.7, i);
  return assemble(B, M, skyward(H));
}

/* WOMA, Wynwood (MVRDV with Kobi Karp). A small street of coloured boxes pressed into one building: wine red with a pale glass top, a tall blue one with
 * upright windows, wine red set back over deep green, a gap with a red stair, and a terracotta block raised on a timber-lined arcade.
 * Front (+z) is NW 5th Avenue, to the west; NW 32nd Street is at +x. */
export function createWoma({ night = false, lite = false } = {}) {
  const H = 25, M = {
    ...common(night), glass: glazing(night, { top: '#3a464e', bottom: '#93a0a4', mullion: '#1d2326', lit: night ? 0.4 : 0.1, seed: 2021 }), wine: std({ color: 0x7d4344, roughness: 0.8 }), blue: std({ color: 0x4a7089, roughness: 0.7 }), moss: std({ color: 0x2b5852, roughness: 0.75 }), clay: std({ color: 0xa26b57, roughness: 0.8 }), ice: std({ color: 0xa9c6d3, roughness: 0.5 }), red: std({ color: 0xa3423a, roughness: 0.7 }), wood: std({ color: 0xc09a6c, roughness: 0.75 }), pave: PAVE(),
  };
  const B = buffers('wine', 'blue', 'moss', 'clay', 'ice', 'red', 'wood', 'pave');
  /** A coloured frame of piers and beams with windows set deep inside it. */
  const frame = (k: string, x0, x1, z0, z1, y0, y1, bay: number, fl: number, pier: number, open = false) => {
    const P = rect(x0, x1, z0, z1), n = Math.round((y1 - y0) / fl), h = (y1 - y0) / n; if (!open) wall(B.glass, grow(P, -0.75), y0, y1, { tileW: 10, tileH: h * 8, v0: y0 }); lid(B[k], P, y0, false); lid(B.deck, P, y1);
    for (const s of sides(P)) { const m = Math.max(2, Math.round(s.L / bay)); for (let i = 0; i <= m; i++) s.put(B[k], Math.min(s.L - pier / 2, Math.max(pier / 2, (i * s.L) / m)), y0, i === 0 || i === m ? pier * 1.3 : pier, y1 - y0, -0.4, 0.8);
      for (let f = 0; f <= n; f++) s.put(B[k], s.L / 2, y0 + f * h - (f ? 0.55 : 0), s.L, f === 0 || f === n ? 0.8 : 0.6, -0.36, 0.7);
      if (!lite && !open) for (let i = 0; i < m; i++) for (let f = 0; f < n; f++) if ((i * 5 + f * 3 + Math.round(x0)) % 4 === 0) { const t = ((i + 0.5) * s.L) / m; s.put(B[k], t, y0 + f * h, s.L / m, 0.25, 0.55, 1.3); s.put(B.rail, t, y0 + f * h + 0.25, s.L / m, 1, 1.15, 0.05); } }
  };
  wall(B.glow, rect(-26, 11, -21, 20), 0, 5); for (const s of sides(rect(-27, 11.5, -22, 21.4))) { const m = Math.round(s.L / 5); for (let i = 0; i <= m; i++) s.put(B.clay, Math.min(s.L - 0.4, Math.max(0.4, (i * s.L) / m)), 0, 0.7, 5, -0.4, 0.7); }
  frame('wine', -27, -16.5, -6, 22.5, 4.8, 15.6, 3.4, 3.6, 0.8); frame('ice', -26.6, -16.6, -5, 21.6, 15.6, 19.4, 3.2, 3.8, 0.25);
  frame('blue', -16.5, -1.5, 5, 24, 8.2, 22.4, 1.9, 3.55, 0.65);
  frame('moss', -14, 7.5, 6, 23, 1, 8.2, 3.6, 3.6, 0.75); frame('moss', -1.5, 8.5, 6, 22.2, 8.2, 11.6, 3.4, 3.4, 0.75);
  frame('wine', -1.5, 10.5, 4, 19.6, 11.6, 18.6, 3, 3.5, 0.7); frame('blue', 10.5, 13.5, -4, 10, 5, 19.4, 1.5, 3.6, 0.5);
  for (let i = 0; i < (lite ? 5 : 11); i++) box(B.red, 12, i * (lite ? 1.1 : 0.5), 21 - i * (lite ? 2 : 0.95), 2.8, 0.5, 1); box(B.red, 10.9, 5, 14, 0.4, 7, 9);
  frame('clay', 13.5, 28, -22, 23, 7.6, 18, 3.4, 3.47, 0.95); frame('clay', 13.5, 28, -22, 23, 18, 21.6, 3.4, 3.6, 0.95, true); wall(B.glass, rect(17, 27, -20, 14), 18, 21.4);
  // timber-lined arcade under the terracotta block
  wall(B.glow, rect(15.5, 27, -21, 20.4), 0, 6); lid(B.wood, rect(13.5, 28, -22, 23), 7.5, false); for (const s of sides(rect(13.5, 28, -22, 23))) { const m = Math.max(3, Math.round(s.L / 5)), w = s.L / m; s.put(B.wood, s.L / 2, 6.7, s.L, 0.95, -0.4, 0.8); for (let i = 0; i <= m; i++) { const t = Math.min(s.L - 0.4, Math.max(0.4, i * w)); s.put(B.wood, t, 0, 0.7, 7, -0.4, 0.7); if (!lite) for (let q = 0; q < 4; q++) { const a = ((q + 0.5) / 4) * (Math.PI / 2), r = w * 0.42; for (const e of [-1, 1]) { const c = t + e * r * (1 - Math.cos(a)); if (c > 0 && c < s.L) s.put(B.wood, c, 6.8 - r * 0.8 * (1 - Math.sin(a)), r / 4 + 0.2, r * 0.8 * (1 - Math.sin(a)) + 0.1, -0.4, 0.6); } } } }
  // wings round a raised court, seen from the sides and above
  frame('wine', -27, -14, -22, -6, 4.8, 18.6, 3.6, 3.45, 0.8); frame('moss', -14, 13.5, -22, -9, 4.8, 15.4, 3.6, 3.55, 0.8); lid(B.deck, rect(-16.5, 13.5, -9, 6), 5.1); box(B.pool, 0, 5.1, -2, 16, 0.3, 5);
  for (const [x0, x1, z, y] of [[-26, -17, 20.4, 19.4], [-15.5, -2.5, 22.6, 22.4], [0, 7.4, 21, 11.6], [-1, 9.5, 18.4, 18.6], [14.5, 27, 21.4, 21.6]] as number[][]) for (let i = 0; i < (lite ? 3 : 6); i++) { const x = x0 + ((x1 - x0) * i) / (lite ? 2 : 5); shrub(B.leaf, x, y, z - (i % 2) * 1.5, 1.05 + 0.3 * (i % 3), i + x); if (i % 3 === 1) palm(B.leaf, B.trunk, x, y, z - 3, 3.8, i); }
  box(B.ice, -9, 22.4, 11, 8, 2.6, 6); box(B.clay, 21, 21.6, -8, 7, 3, 9);
  pave(B, -30, 31, -25, 29); for (let i = 0; i < (lite ? 4 : 8); i++) if (lite || (i !== 3 && i !== 6)) tree(B, -26 + i * (lite ? 16 : 7.4), 27, 7.4, i); return assemble(B, M, skyward(H));
}

/* Onix, Delray Beach (Savanna). A long white building of two framed floors with timber panels between balconies, a set-back glass top floor under a thin
 * floating roof, a timber stair tower, and an inner corner of green walls at SE 3rd Street. Behind, a garden deck stands over the parking.
 * Front (+z) is SE 5th Avenue, to the east; SE 3rd Street is at +x. */
export function createOnix({ night = false, lite = false } = {}) {
  const Y0 = 4.7, F = 3.35, Y3 = Y0 + 2 * F, TOP = Y3 + 3.3, H = 17.4, zf = 15, zb = 0, M = {
    ...common(night), glass: glazing(night, { top: '#46525a', bottom: '#93a1a6', mullion: '#23282b', seed: 2031 }), white: std({ color: 0xf1f0ec, roughness: 0.75 }), wood: std({ color: 0x8b6650, roughness: 0.8 }), under: std({ color: 0x8a6a50, roughness: 0.8 }), moss: std({ color: 0x4f8a38, roughness: 0.95 }), bloom: std({ color: 0xcf97a0, roughness: 0.9 }), dark: std({ color: 0x3d342e, roughness: 0.8 }), pave: PAVE(),
  };
  const B = buffers('white', 'wood', 'moss', 'bloom', 'dark', 'pave');
  /** One wing: shops, two framed floors, set-back top floor. `faces` are the sides with balconies. */
  const wing = (x0, x1, z0, z1, faces: (s) => boolean) => {
    const P = rect(x0, x1, z0, z1); wall(B.glow, grow(P, -1.6), 0, Y0 - 0.6); wall(B.glass, grow(P, -1.9), Y0, Y3 - 0.2, { tileW: 9, tileH: F * 8, v0: Y0 });
    for (const y of [Y0 - 0.75, Y3 - 0.55]) { sweep(B.white, P, y, flatEdge(y > Y0 ? 1.5 : 1.05)); lid(B.under, P, y, false); } lid(B.deck, P, Y0 + 0.28); lid(B.deck, P, Y3 + 0.1);
    const T = grow(P, -2.6); wall(B.glass, T, Y3, TOP, { tileW: 9, tileH: 27, v0: Y3 }); const R = grow(P, -0.7); lid(B.under, R, TOP, false); sweep(B.white, R, TOP, flatEdge(0.55)); lid(B.roof, R, TOP + 0.5);
    for (const s of sides(P)) { const m = Math.max(2, Math.round(s.L / 5.4)), w = s.L / m; if (!faces(s)) { s.put(B.white, s.L / 2, Y0, s.L, Y3 - Y0, -0.6, 1); s.put(B.white, s.L / 2, 0, s.L, Y0, -0.8, 0.8); continue; }
      for (let i = 0; i <= m; i++) { const t = Math.min(s.L - 0.35, Math.max(0.35, i * w)); s.put(B.white, t, 0, 0.55, Y0, -0.5, 0.55); if (i % 3 === 0) s.put(B.white, t, Y0, 0.6, Y3 - Y0, -0.35, 0.7); }
      s.put(B.white, s.L / 2, Y0 + F - 0.2, s.L, 0.35, -0.8, 1.6); for (let f = 0; f < 2; f++) { s.put(B.rail, s.L / 2, Y0 + f * F + 0.25, s.L - 0.6, 1, -0.15, 0.05); for (let i = 0; i < m; i++) { const t = (i + 0.5) * w; if (i % 3 === 1) { if (lite) s.put(B.wood, t, Y0 + f * F, w * 0.5, F - 0.2, -1.6, 0.3); else for (let q = 0; q < 6; q++) s.put(B.wood, t - w * 0.25 + (q * w * 0.5) / 5, Y0 + f * F, 0.22, F - 0.2, -1.2, 0.35); } else if (i % 3 === 2) s.put(B.wood, t + w * 0.36, Y0 + f * F, 1.2, F - 0.2, -1.6, 0.3); } } }
  };
  const long = (s) => Math.abs(s.nz) > 0.9; wing(-45, -14, zb, zf, long); wing(-5.5, 34, zb, zf, (s) => long(s) || s.nx > 0.9); wing(34, 45, -15, 6.5, (s) => s.nx > 0.9 || s.nz < -0.9);
  // stair tower with one tall window
  for (const e of [-1, 1]) box(B.wood, -9.75 + e * 3.1, 0, 9, 2.4, H, 13.4); box(B.wood, -9.75, H - 2.6, 9, 4, 2.6, 13.4); box(B.wood, -9.75, 4.2, 14.9, 4, 0.9, 1.6); box(B.glow, -9.75, 0, 14.6, 4, 4.2, 0.3); box(B.glass, -9.75, 5, 14.5, 4, H - 7.6, 0.3); box(B.dark, -9.75, 4, 16.6, 8.8, 0.35, 3); for (const y of [8, 11.3]) box(B.dark, -9.75, y, 14.75, 4, 0.3, 0.2); box(B.roof, -9.75, H, 9, 8.4, 0.15, 13);
  // green walls either side of the inner corner, with plants above
  const a = side([34.1, 15], [34.1, 6.4]), b = side([34, 6.6], [42, 6.6]); for (const s of [a, b]) { s.put(B.moss, s.L / 2, Y0 + 0.4, s.L - 0.6, Y3 - Y0 - 0.2, 0.35, 0.5); for (let i = 0; i < (lite ? 3 : 9); i++) { const [x, z] = s.at(0.6 + (i * (s.L - 1.2)) / (lite ? 2 : 8), 0.2); shrub(B.leaf, x, Y3 + 0.7, z, 0.6, i); } } for (let i = 0; i < 6; i++) { const [x, z] = [36 + i * 1.6, 9 + (i % 3) * 2.2]; palm(B.leaf, B.trunk, x, 0, z, 7 + (i % 2) * 1.4, i); if (!lite) shrub(B.leaf, x - 0.8, 0, z + 1, 0.6, i); }
  // garden deck over the parking, on the alley side
  lid(B.deck, rect(-45, 34, -15, 0), Y0); lid(B.dark, rect(-45, 34, -15, 0), Y0 - 0.5, false); const r = side([34, -15], [-45, -15]); r.put(B.white, r.L / 2, Y0 - 0.6, r.L, 1.5, -0.2, 0.5); box(B.dark, -5.5, 0, -3, 78, 3.8, 0.3); for (let i = 0; i <= 10; i++) r.put(B.white, 0.5 + (i * (r.L - 1)) / 10, 0, 0.7, Y0 - 0.5, -0.4, 0.7); for (let i = 0; i < (lite ? 6 : 16); i++) { const x = -42 + i * (lite ? 14.6 : 4.9); shrub(B.leaf, x, Y0 + 0.4, -13.6, 0.9, i); if (i % 3 === 0) palm(B.leaf, B.trunk, x + 1.6, Y0, -11.5, 4.8, i); if (!lite && i % 2) r.put(B.leaf, 3 + i * 4.8, Y0 - 1, 3, 1.5, 0.12, 0.25); }
  box(B.white, 12, TOP + 0.5, 7, 9, 1.8, 5); box(B.pool, -30, TOP + 0.5, 7.5, 12, 0.3, 4.5); wall(B.rail, rect(-42, -17, 3, 12.6), TOP + 0.5, TOP + 1.6);
  pave(B, -47, 49, -17, 21); for (let i = 0; i < (lite ? 5 : 12); i++) { const x = -42 + i * (lite ? 17 : 6.6); if (Math.abs(x + 9.75) < 4) continue; tree(B, x, 18.8, 6 + (i % 3) * 0.7, i, 0, i % 3 === 0 ? 'bloom' : 'leaf'); } if (!lite) for (let i = 0; i < 30; i++) if (Math.abs(-43 + i * 2.7 + 9.75) > 5) shrub(B.leaf, -43 + i * 2.7, 0, 17.2, 0.55, i);
  return assemble(B, M, skyward(H));
}

/* Surf Row, Surfside (Alfonso Jurado Architecture and Boris Pena). A low, pale building of thin round-cornered slabs behind garden walls: two floors toward
 * Harding Avenue, a third over the Collins Avenue half, with long terraces and planted roofs.
 * Front (+z) is 88th Street, to the south; Collins Avenue and the ocean side are at +x. */
export function createSurfRow({ night = false, lite = false } = {}) {
  const Y1 = 4.3, F = 3.75, H = 14.2, M = {
    ...common(night), glass: glazing(night, { top: '#5d6463', bottom: '#b0ab9c', mullion: '#6a6152', lit: night ? 0.45 : 0.1, seed: 2041 }), cream: std({ color: 0xf0ece3, roughness: 0.75 }), stone: std({ color: 0xd9cfbd, roughness: 0.9 }), under: std({ color: 0xd8c7ab, roughness: 0.8 }), pave: PAVE(),
  };
  const B = buffers('cream', 'stone', 'pave'), seg = lite ? 3 : 7;
  const slab = (P: Pt[], y: number, t: number) => { sweep(B.cream, P, y, [[-0.5, 0], [-0.06, 0.06], [0, t * 0.5], [-0.06, t - 0.05], [-0.5, t]]); lid(B.under, grow(P, -0.45), y, false); lid(B.deck, grow(P, -0.45), y + t); };
  const A = rrect(70, 23, 3.2, seg), U = rrect(35, 21, 3.2, seg, 13, -0.4), g = (P: Pt[], d: number) => grow(P, -d);
  wall(B.glass, g(A, 3), 0.4, Y1, { tileW: 9, tileH: 30, v0: 0.3 }); wall(B.glass, g(A, 2.5), Y1, Y1 + F, { tileW: 9, tileH: F * 8, v0: Y1 }); wall(B.glass, g(U, 2.3), Y1 + F, Y1 + 2 * F, { tileW: 9, tileH: F * 8, v0: Y1 });
  slab(A, Y1 - 0.4, 0.75); slab(A, Y1 + F - 0.4, 0.85); slab(rrect(39, 24, 3.4, seg, 13.6, 0), Y1 + 2 * F - 0.35, 0.8); wall(B.rail, g(A, 0.5), Y1 + 0.35, Y1 + 1.35); wall(B.rail, g(U, -0.4), Y1 + F + 0.45, Y1 + F + 1.4);
  // party walls between the homes
  for (let i = 0; i <= 9; i++) { const x = -31 + i * 6.9; for (const z of [8.4, -8.4]) { box(B.cream, x, 0.3, z, 0.4, Y1 - 0.5, 3.6); box(B.cream, x, Y1 + 0.3, z, 0.35, F - 0.6, 2.8); if (x > -4 && x < 30) box(B.cream, x, Y1 + F + 0.4, z - (z > 0 ? 0.8 : -0.2), 0.35, F - 0.7, 2.6); } }
  // garden walls, planting in front, planted roofs with the pool deck on the higher part
  for (let i = 0; i < 9; i++) { const x = -31 + i * 6.9 + 3.4; if (i === 6) continue; box(B.stone, x, 0, 14.4, 5.9, 1.7, 0.4); } for (const x of [-35.5, 35.5]) box(B.stone, x, 0, 4, 0.4, 1.7, 20); box(B.cream, 14, 0, 13, 6, 0.4, 5); box(B.glow, 14, 0.3, 9.3, 4.4, 3.3, 0.2);
  const R1 = Y1 + F + 0.45, R2 = Y1 + 2 * F + 0.45; for (let i = 0; i < (lite ? 5 : 13); i++) shrub(B.leaf, -32 + i * (lite ? 6.4 : 2.2), R1, 9.4, 0.62, i); for (let i = 0; i < (lite ? 5 : 15); i++) shrub(B.leaf, -4 + i * (lite ? 8.4 : 2.4), R2, 10, 0.55, i); box(B.leaf, -20, R1 - 0.05, -1, 22, 0.25, 13); box(B.pool, 20, R2, 0, 15, 0.3, 5); box(B.cream, 3, R2, -3, 7, H - R2, 6); wall(B.rail, rect(-3, 31.5, -10, 10.8), R2, R2 + 1.05); palm(B.leaf, B.trunk, -2, R1, 8.6, 6.8, 3); palm(B.leaf, B.trunk, 29, R2, 8, 3.8, 5);
  pave(B, -38, 38, -14, 20); for (let i = 0; i < (lite ? 8 : 26); i++) { const x = -34 + i * (lite ? 9.4 : 2.7); if (Math.abs(x - 14) < 3.4) continue; shrub(B.leaf, x, 0, 15.8 + (i % 2) * 0.7, 0.9 + 0.25 * (i % 3), i); } for (let i = 0; i < (lite ? 3 : 7); i++) tree(B, -30 + i * (lite ? 27 : 9.4), 17.6, 5.4, i + 2); for (const x of [-26, 26]) palm(B.leaf, B.trunk, x, 0, 19, 12.5, x);
  return assemble(B, M, skyward(H));
}
