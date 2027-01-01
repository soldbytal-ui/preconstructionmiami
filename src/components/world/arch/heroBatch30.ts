// @ts-nocheck
// Thirtieth batch of hand-built buildings: Ziggurat, Coconut Grove.
// Worked out from the developer's published views and an aerial photo of the lot. Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { grow, wall, lid, sweep, ring, box, assemble, ccw, type Pt } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { buffers } from './heroBatch5';
import { rect, tree, pave, PAVE } from './heroBatch21';
import { palms, bushes } from './heroFaces';
import { shrub } from './plants';

/* Ziggurat (Oppenheim Architecture, for Allen Morris). Two buildings on the block between Grand Avenue, Matilda Street and Florida Avenue, round a garden court. At the Grand Avenue corner a
 * five-story office block of rough coral-stone piers, set out of line with each other, with planted terraces that step back toward the west and a timber canopy on top. Along Florida Avenue, facing Kirk
 * Munroe Park, the three-story house of 18 homes under wide flat timber roofs. Front (+z) is Matilda Street, to the east; Florida Avenue, to the north, is at +x. */
export function createZiggurat({ night = false, lite = false } = {}) {
  const H0 = 6.4, F = 4.3, TOP = H0 + 4 * F, M = {
    ...common(night), glass: glazing(night, { top: '#2c3330', bottom: '#8a7a5c', mullion: '#6d4b33', seed: 3001 }), edge: std({ color: 0xb9ab98, roughness: 0.95 }), under: std({ color: 0x8d5d3c, roughness: 0.8 }), stone: std({ color: 0xc2b4a0, roughness: 1 }), rough: std({ color: 0xa99a86, roughness: 1 }),
    wood: std({ color: 0x7f5a40, roughness: 0.75 }), pave: PAVE(), lawn: std({ color: 0x5f8a45, roughness: 1 }), vine: std({ color: 0x3f6133, roughness: 1 }),
  };
  const B = buffers('stone', 'rough', 'wood', 'pave', 'lawn', 'vine'); let seed = 1;
  const along = (P: Pt[], step: number, f: (x: number, z: number, n: Pt, i: number) => void) => { let i = 0; P.forEach((p, k) => { const q = P[(k + 1) % P.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(L / step)), N: Pt = [(q[1] - p[1]) / L, -(q[0] - p[0]) / L]; for (let j = 0; j < n; j++) { const t = (j + 0.5) / n; f(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, N, i++); } }); };
  // plants in the trough at a slab's edge: a broken row of trailing green and low shrubs above it
  const planted = (P: Pt[], y: number, k = 1) => { along(grow(P, 0.06), lite ? 7 : 2.3, (x, z, n, i) => { const r = Math.abs(Math.sin(seed * 12.9 + i * 7.3)), w = lite ? 5.4 : 1.5 + r, d = 0.5; seed += 0.37; if (r > 0.18) box(B.vine, x, y - (0.25 + r * 1.1) * k, z, Math.abs(n[1]) > 0.5 ? w : d, (0.9 + r * 1.1) * k, Math.abs(n[1]) > 0.5 ? d : w); }); if (!lite) along(grow(P, -0.5), 4.2, (x, z, n, i) => shrub(B.leaf, x, y + 0.45, z, (0.6 + 0.5 * Math.abs(Math.sin(i * 3.7 + seed))) * k, i + seed)); };
  const plan = (f: number): Pt[] => rect(-45 + (f > 3 ? 0.8 : 0), -5 - 1.5 * Math.max(0, f - 1), -19 + 3.9 * f, 31);
  // the office block
  for (let f = 0; f <= 4; f++) {
    const y = f ? H0 + (f - 1) * F : 0, P = plan(f), h = f ? F : H0; wall(B.glass, grow(P, f ? -2.6 : -2), y, y + h, { tileW: 12, tileH: F * 8, v0: y });
    const S = plan(Math.max(0, f)), yt = y + h; sweep(B.edge, S, yt - 0.55, [[-0.2, 0], [0, 0.05], [0, 1.1], [-0.35, 1.15]]); ring(B.under, grow(S, -2.8), grow(S, -0.2), yt - 0.5, false); lid(f === 4 ? B.deck : B.edge, grow(S, -0.3), yt + 0.45); planted(S, yt + 0.5, f === 4 ? 1.15 : 1);
    // piers of coral stone in steady lines up the building; on each floor they stand a little further out or in. The street corner itself stays open.
    const [x0, x1, z0, z1] = [-45 + (f > 3 ? 0.8 : 0), -5 - 1.5 * Math.max(0, f - 1), -19 + 3.9 * f, 31], pier = (X: number, Z: number, nx: number, nz: number, i: number) => { const r = ((i * 5 + f * 3) % 4) / 3, out = -1.1 + r * 1.1, w = 2.9 + (i % 2) * 0.5; box((i * 2 + f) % 3 ? B.stone : B.rough, X + nx * out, y, Z + nz * out, nz ? w : 2.4, h + (r > 0.6 ? 0.9 : 0), nz ? 2.4 : w); };
    [-36.5, -27.5, -18, -9].forEach((x, i) => { if (x < x1 - 1) { pier(x, z1, 0, 1, i); pier(x, z0, 0, -1, i + 2); } }); [22.5, 13, 3.5, -6, -15].forEach((z, i) => { if (z > z0 + 1) { pier(x0, z, -1, 0, i + 1); pier(x1, z, 1, 0, i + 3); } });
  }
  // timber shopfronts along the street floor, and the restaurant under its canopy on the roof
  along(grow(plan(0), -1.5), 9, (x, z, n, i) => { const tx = Math.abs(n[1]) > 0.5; if (i % 2) box(B.wood, x + (tx ? 4.5 : 0), 0, z + (tx ? 0 : 4.5), tx ? 4.6 : 0.3, H0 - 0.6, tx ? 0.3 : 4.6); });
  wall(B.glow, rect(-41, -33, 8, 26), TOP + 0.4, TOP + 3.4); box(B.wood, -36.6, TOP + 3.4, 18, 14, 0.5, 24); box(B.rough, -19, TOP + 0.4, 8, 6, 3.4, 8); bushes(B, lite ? 14 : 46, (i) => [i % 3 ? -29 + ((i * 7.7) % 18) : -43 + ((i * 3.1) % 30), i % 3 ? -1 + ((i * 11.3) % 30) : 29 - (i % 4) * 0.7], TOP + 0.4, 1.35);
  // the homes: three floors in a wide U, open to the court, each under a timber roof that reaches out
  const U = (a: number): Pt[] => ccw([[12 + a, -31 + a], [44 - a, -31 + a], [44 - a, 31 - a], [12 + a, 31 - a], [12 + a, 13 + a], [21 + a, 13 + a], [21 + a, -13 - a], [12 + a, -13 - a]]), h1 = 4.6, h2 = 3.9;
  [[0, 0, h1], [0.6, h1, h2], [3, h1 + h2, h2]].forEach(([a, y, h], f) => { const P = U(a), yt = y + h; wall(B.glass, grow(P, -2), y, yt, { tileW: 12, tileH: h2 * 8, v0: y }); if (f < 2) { sweep(B.edge, P, yt - 0.45, [[-0.2, 0], [0, 0.05], [0, 0.95], [-0.3, 1]]); ring(B.under, grow(P, -2.2), grow(P, -0.2), yt - 0.42, false); lid(B.edge, grow(P, -0.3), yt + 0.4); planted(P, yt + 0.45, 0.85); }
    along(P, 7.4, (x, z, n, i) => { const tx = Math.abs(n[1]) > 0.5; if (f < 2 || i % 2) box(f === 2 ? B.wood : i % 2 ? B.stone : B.rough, x - n[0] * 0.9, y, z - n[1] * 0.9, tx ? 1.5 : 1.3, h, tx ? 1.3 : 1.5); }); });
  const R = h1 + 2 * h2, O = U(1.2); sweep(B.wood, O, R, [[-0.1, 0], [0, 0.04], [0, 0.55], [-0.2, 0.6]]); lid(B.under, O, R + 0.01, false); lid(B.deck, grow(O, -0.15), R + 0.58); bushes(B, lite ? 12 : 44, (i) => [i % 3 ? 24 + ((i * 5.3) % 17) : 41.5, -27 + ((i * 11.9) % 54)], R + 0.5, 1.15);
  for (const z of [-19, 1, 20]) { wall(B.glass, rect(27, 37, z - 5, z + 5), R + 0.5, R + 3.4, { tileW: 10, tileH: h2 * 8 }); box(B.wood, 32, R + 3.4, z, 13, 0.5, 13); box(B.pool, 32, R + 0.5, z + 8.4, 6, 0.25, 2.4); }
  // the garden court and the streets
  pave(B, -50, 49, -35, 37); for (const [x, z, w, d] of [[6, 2, 9, 20], [4, -24, 12, 12], [16, 0, 7, 18]]) box(B.lawn, x, 0, z, w, 0.3, d); box(B.pool, 4, 0.1, 18, 7, 0.3, 6);
  palms(B, lite ? 4 : 12, (i) => [2 + ((i * 5.1) % 14), -28 + i * (lite ? 16 : 5.2)], 0, 11); for (let i = 0; i < (lite ? 8 : 22); i++) { const t = (i + 0.5) / (lite ? 8 : 22), L = 84 + 66 + 66, s = t * L; const [x, z] = s < 84 ? [-42 + s, 35] : s < 150 ? [47.5, 33 - (s - 84)] : [-48.5, 33 - (s - 150)]; tree(B, x, z, 7 + (i % 3), i); }
  return assemble(B, M, skyward(TOP + 4));
}
