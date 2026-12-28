// @ts-nocheck
// Twenty-first batch of hand-built towers: 75 Broadway, 38 West Eleventh, One Twenty Brickell, Continuum Club and Midtown Park by Proper.
// Worked out from the developers' published renderings, the lots, filed heights and an aerial photo; sides no picture shows are our reading.
// Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { rrect, grow, wall, lid, ring, sweep, beam, box, palm, shrub, assemble, ccw, normals, type Pt, type Buf } from './heroSurface';
import { std, common, glazing, sheet, skyward } from './heroFive';
import { flatEdge, floors, bell } from './heroBatch3';
import { buffers, slats } from './heroBatch5';

export const rect = (x0: number, x1: number, z0: number, z1: number): Pt[] => ccw([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]);
/** A rectangle whose four corners have their own radius: front right, front left, back left, back right. */
export const corners = (x0, x1, z0, z1, r: number[], seg = 6): Pt[] => {
  const o: Pt[] = []; [[x1, z1, -1, -1, 0], [x0, z1, 1, -1, 90], [x0, z0, 1, 1, 180], [x1, z0, -1, 1, 270]].forEach(([x, z, sx, sz, a0], k) => { const R = r[k], n = R > 5 ? seg * 2 : R > 0.5 ? seg : 1; for (let i = 0; i <= n; i++) { const a = ((a0 + (90 * i) / n) * Math.PI) / 180; o.push([x + sx * R + R * Math.cos(a), z + sz * R + R * Math.sin(a)]); } });
  return ccw(o);
};
/** The same outline with points no further apart than `step`, so its sides can be bent. */
export const dense = (P: Pt[], step: number): Pt[] => P.flatMap((p, i) => { const q = P[(i + 1) % P.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(L / step)); return L < 0.01 ? [] : Array.from({ length: n }, (_, k) => [p[0] + ((q[0] - p[0]) * k) / n, p[1] + ((q[1] - p[1]) * k) / n] as Pt); });
/** Uprights every `gap` metres round an outline. */
export const posts = (b: Buf, P: Pt[], y0: number, y1: number, gap: number, w: number, d: number, pick = (x: number, z: number) => true) => { let left = gap / 2; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < 0.01) continue; for (; left < L; left += gap) { const x = p[0] + ((q[0] - p[0]) * left) / L, z = p[1] + ((q[1] - p[1]) * left) / L; if (pick(x, z)) beam(b, [x, y0, z], [x, y1, z], w, d, [(q[0] - p[0]) / L, 0, (q[1] - p[1]) / L]); } left -= L; } };
export const tree = (B, x: number, z: number, h: number, s: number, y = 0, leaf = 'leaf') => { beam(B.trunk, [x, y, z], [x, y + h * 0.6, z], 0.25, 0.25); for (let i = 0; i < 4; i++) { const a = i * 1.7 + s; shrub(B[leaf], x + Math.cos(a) * h * 0.16, y + h * (0.42 + 0.1 * (i % 3)), z + Math.sin(a) * h * 0.16, h * 0.24, s + i); } };
export const pave = (B, x0, x1, z0, z1) => box(B.pave, (x0 + x1) / 2, -0.1, (z0 + z1) / 2, x1 - x0, 0.16, z1 - z0);
export const PAVE = () => std({ color: 0xc9c4ba, roughness: 0.92 });

/* 75 Broadway, Brickell (KPF). A slender bronze and glass tower in two halves, the back one several floors taller. The broad faces pinch inward down the
 * middle, where curved balconies start about eight floors up; a lower louvred block with a planted roof stands beside it and the lobby is a row of
 * fluted drums under a wide pale soffit. Front (+z) is SW 15th Road, to the south-west. */
export function create75Broadway({ night = false, lite = false } = {}) {
  const LOB = 7.2, F1 = 4.9, BASE = LOB + 7 * F1, F = 3.28, H = 187, TA = BASE + 37 * F, X = -6.5, M = {
    ...common(night), glass: glazing(night, { top: '#4c5a66', bottom: '#a9b4b8', mullion: '#4a3a2a', seed: 2101 }), clear: sheet(night, { top: '#6f8798', bottom: '#b9c7cf', bays: 16, line: 'rgba(80,58,36,.5)', seed: 2102 }),
    bronze: std({ color: 0xa88257, metalness: 0.55, roughness: 0.36 }), dark: std({ color: 0x4d3b2a, metalness: 0.5, roughness: 0.42 }), gold: std({ color: 0xbd9665, metalness: 0.4, roughness: 0.45 }), under: std({ color: 0xcfbfa8, roughness: 0.8 }), pave: PAVE(),
  };
  const B = buffers('clear', 'bronze', 'dark', 'gold', 'pave'), st = lite ? 3.4 : 1.7;
  // one half of the tower: `s` is +1 for the front half and -1 for the back one
  const half = (s: number, p: number): Pt[] => { const P = dense(rrect(27, 14.5, 3.4, lite ? 3 : 6, 0, s * 5.2), st); return ccw(P.map(([x, z]) => [x + X, s * z > 8 ? z - s * p * bell(x, 6.2) : z] as Pt)); };
  for (const [s, top] of [[1, TA], [-1, H - 4]]) {
    const E = half(s, 3), G = half(s, 5.4);
    // tall lower floors: smooth glass with fine uprights and bands that swell in the middle
    wall(B.clear, grow(E, -0.3), LOB, BASE, { tileW: 26, tileH: F1 * 8, v0: LOB }); if (!lite) posts(B.dark, E, LOB, BASE, 1.45, 0.1, 0.4);
    for (let i = 0; i <= 7; i++) { const y = LOB + i * F1; sweep(B.bronze, grow(E, 0.35), y - 0.35, [[-0.5, 0], [0, 0.1], [0.05, 0.6], [-0.5, 0.8]]); if (s > 0) for (let k = -5; k <= 5; k++) { const x = k * 1.5, h = 0.75 * bell(x, 4.5); box(B.bronze, X + x, y + 0.3, 12.3 - 3 * bell(x, 6.2), 1.6, h, 0.7); } }
    // homes: flush at the rounded ends, set back behind the balcony in the middle
    for (let y = BASE, n = 0; y < top - 1; y += F * (lite ? 2 : 1), n++) { const Y = Math.min(top, y + F * (lite ? 2 : 1)); wall(B.glass, grow(G, -0.25), y, Y, { tileW: 17, tileH: F * 8, v0: BASE }); sweep(B.bronze, grow(E, 0.3), y - 0.3, lite ? [[0, 0], [0, 0.9]] : [[-0.6, 0], [-0.05, 0.05], [0.05, 0.3], [0, 0.55], [-0.6, 0.62]]); if (lite) continue; lid(B.under, E, y - 0.28, false); lid(B.deck, E, y + 0.3); wall(B.rail, grow(E, -0.1), y + 0.3, y + 1.35, { pick: (nx, nz) => s * nz > 0.4 }); }
    if (!lite) posts(B.dark, grow(G, -0.1), BASE, top, 2.9, 0.14, 0.4);
    sweep(B.bronze, grow(E, 0.3), top - 0.3, flatEdge(0.9)); lid(B.deck, E, top + 0.4); wall(B.rail, grow(E, -0.2), top + 0.5, top + 1.9); for (let i = 0; i < 4; i++) palm(B.leaf, B.trunk, X - 10 + i * 6.4, top + 0.4, s * 9 - (i % 3) * s * 2.6, 4, i);
  }
  // the back half's top: a bronze-ribbed screen round the plant
  const T = grow(half(-1, 3), -1.8); wall(B.clear, T, H - 4, H - 0.6, { tileW: 26, tileH: 40, v0: H - 8 }); posts(B.bronze, T, H - 4, H - 0.4, lite ? 3 : 0.9, 0.3, 0.4); sweep(B.bronze, T, H - 0.7, flatEdge(0.7)); lid(B.roof, T, H - 0.2);
  // louvred block with a planted roof
  const L = rrect(15, 22, 3, lite ? 3 : 6, 15, -1), LT = LOB + 6.75 * F1; wall(B.gold, L, LOB, LT); slats(B, dense(L, 2), LOB, () => LT, lite ? 2 : 0.72, lite ? 0.7 : 0.3, () => 'gold'); for (let i = 0; i <= 7; i++) sweep(B.dark, grow(L, 0.35), Math.min(LT, LOB + i * F1) - 0.12, flatEdge(0.35)); lid(B.deck, L, LT + 0.2); for (let i = 0; i < (lite ? 6 : 16); i++) shrub(B.leaf, 9.5 + (i % 4) * 3.6, LT + 0.3, -9.5 + Math.floor(i / 4) * 5.4, 1.5, i); box(B.pool, 15, LT + 0.2, -1, 4, 0.35, 11);
  // lobby: fluted drums, pale soffit, bronze canopy edge
  const C = rrect(48, 32, 5, 6, 1.5, 0.6); lid(B.under, C, LOB - 1.3, false); sweep(B.dark, C, LOB - 1.35, [[-0.4, 0], [0.1, 0.1], [0.1, 1], [-0.5, 1.2]]); lid(B.roof, C, LOB - 0.2);
  for (const [x, z, w, d] of [[-15.5, 5, 10, 14], [-4.8, 7.5, 6.4, 8], [9, 5.5, 14, 13], [-6, -8, 26, 12], [15, -5, 13, 12]]) { const D = rrect(w, d, Math.min(w, d) * 0.42, lite ? 4 : 7, x, z); wall(B.glow, D, 0, LOB - 1.3); posts(B.bronze, grow(D, 0.1), 0, LOB - 1.3, lite ? 3 : 0.55, 0.16, 0.3); }
  pave(B, -25, 27, -19, 24); for (let i = 0; i < (lite ? 5 : 12); i++) { const x = -22 + i * (lite ? 11 : 4.1); if (Math.abs(x - 0.5) > 2) { shrub(B.leaf, x, 0, 19.4, 1.4, i); palm(B.leaf, B.trunk, x + 1, 0, 21.5 - (i % 2) * 2, 8 + (i % 3) * 1.6, i); } } for (let i = 0; i < 3; i++) tree(B, -23.4, -14 + i * 11, 8, i);
  return assemble(B, M, skyward(H));
}

/* 38 West Eleventh Residences (Sieger Suarez). A plain slab: blue-grey glass in a fine grid, one recessed strip of balconies on the front, a solid grey crown
 * and a tall podium of grey metal panels whose side toward 11th Street is glass, with a low glazed restaurant pavilion at the corner.
 * Front (+z) is taken as the east side, where the filed plan shows the low pavilion; NW 11th Street side at +x. */
export function create38WestEleventh({ night = false, lite = false } = {}) {
  const POD = 37.3, T = 126.9, H = 137.9, N = 30, F = (T - POD) / N, X = 16, Z = 21.6, M = {
    ...common(night), glass: glazing(night, { top: '#4f6f8c', bottom: '#87a3b8', mullion: '#9aa7b1', seed: 2111 }), skin: sheet(night, { top: '#4a6a88', bottom: '#7f9db4', bays: 14, seed: 2112, line: 'rgba(200,210,218,.55)', joint: 'rgba(190,202,212,.5)' }), tile: std({ color: 0xa3aab0, roughness: 0.6, metalness: 0.25 }), seam: std({ color: 0x7f878d, roughness: 0.7 }), sign: std({ color: 0x23282c, roughness: 0.5 }), dark: std({ color: 0x3a4249, roughness: 0.6 }), white: std({ color: 0xeae8e2, roughness: 0.7 }), pave: PAVE(),
  };
  const B = buffers('skin', 'tile', 'seam', 'sign', 'dark', 'white', 'pave'), a = -4.8, b = 4.6, P = ccw([[-X, -Z], [X, -Z], [X, Z], [b, Z], [b, Z - 2.6], [a, Z - 2.6], [a, Z], [-X, Z]]);
  wall(B.glass, P, POD, T, { tileW: 11, tileH: F * 8, v0: POD });
  // grid of slim grey lines, broad piers at the corners and beside the balconies
  const g = lite ? 5.4 : 2.7; for (const x of [-X + 0.9, X - 0.9, a - 0.6, b + 0.6]) box(B.tile, x, POD, Z, 1.7, T - POD, 0.5); for (const x of [-X + 0.7, X - 0.7]) box(B.tile, x, POD, -Z, 1.4, T - POD, 0.5);
  for (let i = 0; i <= N; i += lite ? 2 : 1) { const y = POD + i * F; for (const [x0, x1] of [[-X, a], [b, X]]) box(B.tile, (x0 + x1) / 2, y - 0.2, Z, x1 - x0, 0.4, 0.36); box(B.tile, 0, y - 0.2, -Z, 2 * X, 0.4, 0.36); for (const x of [-X, X]) box(B.tile, x, y - 0.2, 0, 0.36, 0.4, 2 * Z); box(B.tile, (a + b) / 2, y - 0.15, Z - 1.35, b - a, 0.3, 2.5); if (i < N && !lite) { box(B.rail, (a + b) / 2, y + 0.15, Z - 0.2, b - a, 1.1, 0.06); box(B.seam, (a + b) / 2, y + 1.22, Z - 0.2, b - a, 0.07, 0.1); } }
  for (let z = -Z + g; z < Z - 0.5; z += g) for (const x of [-X, X]) box(B.tile, x, POD, z, 0.28, T - POD, 0.16); for (const [x0, x1] of [[-X, a], [b, X]]) for (let x = x0 + g; x < x1 - 1; x += g) box(B.tile, x, POD, Z, 0.16, T - POD, 0.28); for (let x = -X + g; x < X - 1; x += g) box(B.tile, x, POD, -Z, 0.16, T - POD, 0.28); wall(B.dark, rect(a + 0.1, b - 0.1, Z - 4, Z - 2.5), POD, T, { pick: (nx, nz) => nz > 0.5 }); box(B.glass, (a + b) / 2 - 1.8, POD, Z - 2.45, 3, T - POD, 0.1); box(B.glass, (a + b) / 2 + 2, POD, Z - 2.45, 2.6, T - POD, 0.1);
  // solid crown with panel joints
  const C = rect(-X - 0.2, X + 0.2, -Z - 0.2, Z + 0.2), joints = (P: Pt[], y0, y1, sy, sx, pick = (x: number, z: number) => true) => { if (lite) return; for (let y = y0 + sy; y < y1 - 0.5; y += sy) for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; if (pick((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)) beam(B.seam, [p[0], y, p[1]], [q[0], y, q[1]], 0.09, 0.09, [0, 1, 0]); } posts(B.seam, P, y0, y1, sx, 0.07, 0.09, pick); };
  wall(B.tile, C, T, H); joints(C, T, H, 1.8, 3); lid(B.roof, C, H - 0.05); sweep(B.tile, C, H - 0.3, flatEdge(0.35)); box(B.sign, X + 0.4, H - 6.4, 11, 0.2, 2, 12); box(B.sign, X + 0.4, H - 3.6, 12.5, 0.2, 1.6, 5); box(B.pool, 0, H - 0.1, 5, 9, 0.3, 18); wall(B.rail, grow(C, -0.6), H, H + 1.2);
  // podium: panels on the front and left, glass on the right, an open lit corner at the third level
  const px = -2.9, x0 = px - 21.2, x1 = px + 21.2, zf = 30.2, Q = rect(x0, x1, -zf, zf); wall(B.tile, Q, 13, POD, { pick: (nx) => nx < 0.5 }); wall(B.skin, Q, 5.4, POD, { tileW: 30, tileH: 26, v0: 5, pick: (nx) => nx > 0.5 }); joints(Q, 13, POD, 1.75, 3.1, (x) => x < x1 - 1); sweep(B.tile, Q, POD - 0.2, flatEdge(1)); lid(B.deck, Q, POD + 0.05); lid(B.white, Q, 13, false); if (!lite) for (let y = 9; y < POD; y += 3.5) box(B.tile, x1, y, 0, 0.3, 0.22, 2 * zf); for (let z = -zf; z <= zf; z += lite ? 15.1 : 7.55) box(B.tile, x1, 0, z, 0.5, POD, 0.5);
  wall(B.tile, rect(x0, x1 - 13, -zf, zf), 0, 13); wall(B.tile, rect(x0, x1, -zf, zf - 13), 0, 5.4); wall(B.glow, rect(x0 + 2, x1 - 0.6, -zf + 1, zf - 1.5), 0.2, 5); lid(B.deck, rect(x0, x1, -zf, zf), 7.9); wall(B.glow, rect(x0 + 2, x1 - 5, 5, zf - 6), 8, 13); for (const [x, z] of [[x1 - 0.6, zf - 0.6], [x1 - 13, zf - 0.6]]) box(B.tile, x, 0, z, 1.1, 13, 1.1);
  box(B.sign, -9, 26.6, zf + 0.12, 5, 3.6, 0.2); for (const x of [-10.2, -8.4]) box(B.tile, x, 26.5, zf + 0.2, 0.5, 3.8, 0.16); box(B.sign, -9, 24.3, zf + 0.12, 13, 1.1, 0.2); box(B.sign, -9, 23, zf + 0.12, 7, 0.5, 0.2);
  // restaurant pavilion with a curved terrace
  const V = corners(1, 19.5, zf, 57, [9, 9, 0.2, 0.2], lite ? 3 : 6); wall(B.glow, grow(V, -1.6), 0.1, 6.4); posts(B.sign, grow(V, -1.5), 0, 6.4, 3.4, 0.16, 0.2); sweep(B.white, V, 6.4, [[-0.5, 0], [0, 0.2], [0.1, 0.9], [-0.4, 1.2]]); lid(B.white, V, 6.45, false); lid(B.deck, V, 7.5); wall(B.rail, grow(V, -0.3), 7.5, 8.7); for (let i = 0; i < (lite ? 4 : 10); i++) shrub(B.leaf, 2.5 + (i % 5) * 3.7, 7.6, zf + 3 + Math.floor(i / 5) * 4, 1.1, i);
  for (let i = 0; i < (lite ? 5 : 12); i++) shrub(B.leaf, x0 + 3 + (i % 6) * 7, POD + 0.2, i < 6 ? zf - 2 : -zf + 3, 1.2, i); box(B.pool, -2, POD + 0.05, 26, 16, 0.3, 4);
  pave(B, x0 - 3, 25, -zf - 2, 63); for (let i = 0; i < (lite ? 4 : 11); i++) tree(B, 23, -26 + i * (lite ? 26 : 8.2), 6.4, i); for (let i = 0; i < 4; i++) tree(B, 0 + i * 6, 60.5, 5.6, i + 3); return assemble(B, M, skyward(H));
}

/* One Twenty Brickell Residences (Sieger Suarez). Dark glass offices with thin white floor lines below, homes behind unbroken white balconies above, all
 * swept round one big corner; a narrower wing stands beside it across a dark slot, and near the top the tower opens into a planted sky terrace
 * under a crown of curved floors. Front (+z) is the end toward SW 1st Avenue, to the east; SW 7th Street is at +x. */
export function createOneTwenty({ night = false, lite = false } = {}) {
  const LOB = 7, FO = 3.75, OFF = LOB + 10 * FO, F = 3.3, RES = OFF + 17 * F, SKY = RES + 6.8, H = 118.1, seg = lite ? 3 : 7, M = {
    ...common(night), glass: glazing(night, { top: '#26303a', bottom: '#7f8f9a', mullion: '#171c20', seed: 2121 }), office: sheet(night, { top: '#1d252d', bottom: '#4a5a67', bays: 14, lit: night ? 0.35 : 0.06, seed: 2122 }), edge: std({ color: 0xf0f1ef, roughness: 0.5 }), under: std({ color: 0xc9c8c4, roughness: 0.8 }), dark: std({ color: 0x23272b, roughness: 0.55, metalness: 0.3 }), pave: PAVE(),
  };
  const B = buffers('office', 'dark', 'pave'), z0 = -26, z1 = 26, main = corners(-7.5, 21, z0, z1, [14, 1.2, 1.2, 4], seg), wing = corners(-21, -10.8, z0 + 4, z1 - 3, [0.8, 1.2, 1.2, 0.8], seg), prof: Pt[] = [[-0.4, 0], [0, 0.1], [0.03, 0.62], [-0.3, 0.72]];
  // dark slot between the two
  box(B.dark, -9.2, 0, 0, 4.4, RES - 9, 44);
  for (const [P, off, res, id] of [[main, OFF, RES, 0], [wing, OFF - 7.5, RES - 8.5, 1]] as const) {
    wall(B.office, grow(P, -0.25), LOB, off, { tileW: 24, tileH: FO * 8, v0: LOB }); for (let y = LOB; y < off - 1; y += FO) sweep(B.edge, P, y - 0.12, flatEdge(0.3));
    let from = off; if (id) { lid(B.deck, P, off); wall(B.dark, grow(P, -3), off, off + 7.5); for (let i = 0; i < 4; i++) { shrub(B.leaf, -18.5 + i * 2.2, off, z1 - 4.6, 1.3, i); if (i % 2) palm(B.leaf, B.trunk, -19 + i * 2.4, off, z1 - 5, 4.2, i); } lid(B.edge, P, off + 7.4, false); from = off + 7.5; sweep(B.edge, P, off - 0.4, flatEdge(0.7)); }
    floors(B, { plan: () => P, y0: from, y1: res, F, lite, back: 1.8, prof }); sweep(B.edge, P, res - 0.35, flatEdge(0.9)); lid(B.deck, P, res + 0.3); wall(B.rail, grow(P, -0.3), res + 0.4, res + 1.5);
  }
  for (let i = 0; i < 5; i++) { palm(B.leaf, B.trunk, -19 + (i % 2) * 5, RES - 8.2, 20 - i * 8, 5, i); if (!lite) shrub(B.leaf, -17, RES - 8.2, 21 - i * 8, 1.4, i); }
  if (!lite) for (let y = LOB; y < RES; y += 7) if (y > OFF) box(B.dark, 21 - 1.75, y, -23.5, 0.3, 7, 3);
  // sky terrace, then the crown
  const core = corners(-5, 14, z0 + 2, 13, [6, 1, 1, 2], seg); wall(B.office, core, RES, SKY, { tileW: 24, tileH: 30, v0: RES }); for (let i = 0; i < (lite ? 4 : 11); i++) { const a = -0.2 + i * (lite ? 0.55 : 0.2), x = 6 + 12.4 * Math.cos(a), z = 11 + 12.4 * Math.sin(a); shrub(B.leaf, x, RES + 0.3, z, 1.2, i); if (i % 2) palm(B.leaf, B.trunk, x, RES + 0.3, z, 4.2, i); } for (const [x, z] of [[-6, 24], [19.4, -20], [19.4, 0], [13.5, 20]]) box(B.edge, x, RES, z, 0.9, SKY - RES, 0.9);
  lid(B.edge, main, SKY - 0.35, false); floors(B, { plan: () => main, y0: SKY, y1: H - 1.2, F, lite: false, back: 1.8, prof }); sweep(B.edge, main, H - 1.4, flatEdge(1.4)); lid(B.roof, main, H - 0.4); box(B.edge, 4, H - 0.4, -8, 12, 2.6, 18);
  // tall lit lobby behind white columns
  wall(B.glow, grow(main, -3.4), 0, LOB - 0.4); wall(B.office, grow(wing, -0.4), 0, LOB, { tileW: 24, tileH: 30, v0: 0 }); lid(B.edge, main, LOB - 0.35, false); posts(B.edge, grow(main, -1), 0, LOB - 0.3, 7.4, 0.9, 0.9); sweep(B.edge, grow(corners(4, 21, 8, z1, [14, 1, 1, 1], seg), 1.6), 4.3, flatEdge(0.35));
  pave(B, -26, 26, -30, 32); for (let i = 0; i < (lite ? 5 : 14); i++) { const s = i % 2; palm(B.leaf, B.trunk, s ? 24.5 : -20 + i * 3, 0, s ? 22 - i * 3.6 : 30, 7 + (i % 3), i); shrub(B.leaf, s ? 24 : -18 + i * 3, 0, s ? 20 - i * 3.6 : 29.4, 1.1, i); } for (let i = 0; i < 3; i++) tree(B, -23.5, 22 - i * 14, 7, i);
  return assemble(B, M, skyward(H));
}

/* Continuum Club & Residences, North Bay Village (Arquitectonica). A thin white slab along the bay that ends in a full half-round, wrapped in continuous
 * terraces with a stepped rhythm on the long side, over a rounded white podium with palms, and an open white frame at the roof.
 * Front (+z) is the long side on the water, to the north; the round end at +x looks west. */
export function createContinuum({ night = false, lite = false } = {}) {
  const POD = 17.6, F = 3.02, N = 27, TOP = POD + N * F, H = 103.6, seg = lite ? 4 : 10, M = {
    ...common(night), glass: glazing(night, { top: '#6f8c9b', bottom: '#c6d0d1', mullion: '#e8e6e0', seed: 2131 }), edge: std({ color: 0xf6f2ea, roughness: 0.45 }), under: std({ color: 0xe0d8ca, roughness: 0.8 }), pave: PAVE(),
  };
  const B = buffers('pave'), S = corners(-32, 32, -12, 12, [11.9, 1.5, 1.5, 11.9], seg), prof: Pt[] = [[-0.5, 0], [-0.05, 0.12], [0, 0.4], [-0.1, 0.82], [-0.45, 0.9]];
  floors(B, { plan: () => S, y0: POD, y1: TOP, F, lite, back: 2.2, prof }); sweep(B.edge, S, TOP - 0.35, flatEdge(1.1)); lid(B.deck, S, TOP + 0.4); wall(B.rail, grow(S, -0.3), TOP + 0.6, TOP + 1.8);
  // walls between terraces, and terraces that step in and out along the straight sides
  const D = grow(S, 0.95), n = lite ? 0 : 13; for (const s of [1, -1]) { for (let i = 0; i < (lite ? 5 : 10); i++) box(B.edge, -29.5 + i * (lite ? 11 : 5), POD, s * 10.7, 0.35, TOP - POD, 1.3); for (let f = 0; f < N; f++) for (let i = 0; i < n; i++) if ((i + f * 2) % 4 < 2 && -29.5 + i * 3.8 < 18) box(B.edge, -29.5 + i * 3.8, POD + f * F - 0.3, s * 12.2, 3.6, 0.85, 1.1); }
  // roof: set-back rooms under an open frame
  wall(B.glass, grow(S, -4), TOP, H - 1.6, { tileW: 9, tileH: F * 8, v0: TOP }); lid(B.edge, grow(S, -3), H - 1.5, false); posts(B.edge, grow(S, -0.8), TOP, H - 0.8, lite ? 9 : 4.6, 0.45, 0.45); const fr = grow(S, -0.2); sweep(B.edge, fr, H - 0.9, flatEdge(0.9)); ring(B.edge, grow(S, -3), fr, H - 0.9, false); ring(B.edge, grow(S, -3), fr, H, true); lid(B.roof, grow(S, -3), H - 0.3);
  // podium: rounded white floors, planted, with the pool deck behind the slab
  const Q = corners(-44, 42, -36, 19, [11, 3, 3, 11], seg), f4 = 3.7; wall(B.glow, grow(Q, -4), 0, 4.8); for (let i = 0; i < 4; i++) { const y = 5.4 + i * f4, P = grow(Q, i === 3 ? 0.4 : i % 2 ? -0.5 : 0); if (i < 3) wall(B.glass, grow(P, -2.6), y, y + f4, { tileW: 9, tileH: f4 * 8, v0: y }); sweep(B.edge, P, y - 0.5, [[-0.6, 0], [0, 0.2], [0.05, i === 3 ? 1.5 : 1], [-0.5, i === 3 ? 1.7 : 1.15]]); ring(B.under, grow(P, -4.4), grow(P, -0.5), y - 0.48, false); ring(B.edge, grow(P, -4.4), grow(P, -0.4), y + 0.6, true); if (!lite) wall(B.rail, grow(P, -0.3), y + 0.6, y + 1.6); } posts(B.edge, grow(Q, -0.9), 0, 5, 8.2, 0.8, 0.8);
  lid(B.deck, grow(Q, 0.1), POD); box(B.pool, -4, POD, -25, 30, 0.4, 9); for (let i = 0; i < (lite ? 8 : 22); i++) { const a = i / (lite ? 7 : 21), x = -40 + a * 76; shrub(B.leaf, x, POD, 16.6, 1.3, i); if (i % 3 === 0) palm(B.leaf, B.trunk, x, POD, 15.8, 6.4, i); if (!lite && i % 2) palm(B.leaf, B.trunk, x, POD, -32, 6, i); }
  // bay walk
  pave(B, -47, 46, -40, 29); for (let i = 0; i < (lite ? 8 : 19); i++) palm(B.leaf, B.trunk, -43 + i * (lite ? 12 : 4.7), 0, 24 + (i % 2) * 2.6, 9 + (i % 3) * 1.4, i); if (!lite) for (let i = 0; i < 24; i++) shrub(B.leaf, -43 + i * 3.7, 0, 22.4, 0.8, i);
  return assemble(B, M, skyward(H));
}

/* Midtown Park Residences by Proper (Arquitectonica). White balconies that ripple across the narrow front and round the corners, swinging far out on timber-
 * coloured undersides near the planted top; a straighter rear wing across a dark slot; and a four-storey green metal and brick base with terraces.
 * Front (+z) is Midtown Boulevard, to the east; the park is at -x. */
export function createMidtownPark({ night = false, lite = false } = {}) {
  const POD = 17.4, F = 3.05, N = 23, TOP = POD + N * F, H = 90.9, st = lite ? 2.6 : 1.15, M = {
    ...common(night), glass: glazing(night, { top: '#4f6473', bottom: '#a8b7bd', mullion: '#3f474b', seed: 2141 }), edge: std({ color: 0xf4f1ea, roughness: 0.5 }), under: std({ color: 0xd5cfc4, roughness: 0.8 }), copper: std({ color: 0xc08a5e, roughness: 0.6 }), green: std({ color: 0x5b8068, roughness: 0.55, metalness: 0.2 }), brick: std({ color: 0x8d7a72, roughness: 0.9 }), slot: std({ color: 0x4a4f55, roughness: 0.6 }), pave: PAVE(), bloom: std({ color: 0xd79ac0, roughness: 0.9 }),
  };
  const B = buffers('copper', 'green', 'brick', 'slot', 'pave', 'bloom'), base = dense(corners(-14.5, 14.5, -9, 28, [5, 5, 0.6, 0.6], lite ? 3 : 6), st), nn = normals(base), run = base.reduce((a, p, i) => { a.push(i ? a[i - 1] + Math.hypot(p[0] - base[i - 1][0], p[1] - base[i - 1][1]) : 0); return a; }, []);
  /** Ripple: strongest on the front, fading out down the long sides. */
  const plan = (amp: number, ph: number): Pt[] => base.map(([x, z], i) => { const m = Math.min(1, Math.max(0, (z + 2) / 22)), d = amp * m * Math.sin(run[i] * 0.46 + ph); return [x + nn[i][0] * d, z + nn[i][1] * d]; });
  const G = grow(base, -2), prof: Pt[] = [[-0.4, 0], [0, 0.12], [0.03, 0.75], [-0.35, 0.88]]; wall(B.glass, G, POD, TOP, { tileW: 9, tileH: F * 8, v0: POD });
  for (let f = 0; f <= N; f += lite && f < N - 7 ? 2 : 1) { const y = POD + f * F, up = f > N - 8, k = Math.floor((N - f) / 2) % 2, P = up ? plan(2.3, k ? 2.6 : 0) : plan(1.25, 0), u = up ? 'copper' : 'under'; sweep(B.edge, P, y - 0.4, lite ? [[0, 0], [0, 1]] : prof); if (!lite || up) { lid(B[u], grow(P, -0.35), y - 0.38, false); lid(B.edge, grow(P, -0.3), y + 0.4); } if (!lite) wall(B.rail, grow(P, -0.25), y + 0.4, y + 1.4); }
  if (!lite) for (let i = 0; i < 3; i++) for (const s of [-1, 1]) box(B.edge, s * 13, POD, -5 + i * 9, 1.1, TOP - POD - 8 * F, 0.3);
  // rear wing across the slot, two floors lower
  box(B.slot, 0, POD, -11, 25, TOP - POD - 1, 5); const W = corners(-15.5, 14, -30, -13, [0.6, 1, 1, 1], 3), wt = TOP - 2 * F; floors(B, { plan: () => W, y0: POD, y1: wt, F, lite, back: 1.8, prof }); sweep(B.edge, W, wt - 0.4, flatEdge(1)); lid(B.deck, W, wt + 0.4);
  // planted roof
  const RT = plan(2.3, 0); wall(B.edge, corners(-9, 9, -8, 19, [5, 5, 1, 1], 4), TOP, H); lid(B.roof, corners(-9.6, 9.6, -8.6, 19.6, [5, 5, 1, 1], 4), H); for (let i = 0; i < (lite ? 6 : 16); i++) { const x = -12 + (i % 8) * 3.4, z = i < 8 ? 25.4 - (i % 3) : 21; shrub(B.leaf, x, TOP + 0.5, z, 1.2, i); if (i % 2) palm(B.leaf, B.trunk, x, TOP + 0.5, z, 4.4, i); } box(B.pool, 0, TOP + 0.4, 22, 9, 0.35, 3); for (let i = 0; i < 4; i++) { shrub(B.leaf, -12.4, TOP + 0.5, 14 - i * 6, 1.2, i); palm(B.leaf, B.trunk, -10 + i * 6, wt + 0.4, -16, 4, i); }
  // base: green frame in front of brick bays, stepped and planted
  const frame = (x0, x1, z0, z1, y0, n, k: string) => { const P = rect(x0, x1, z0, z1), h = 4.3, y1 = y0 + n * h; wall(B.glass, grow(P, -1.6), y0, y1, { tileW: 9, tileH: h * 8, v0: y0 }); lid(B.deck, P, y1); P.forEach((p, i) => { const q = P[(i + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]), m = Math.round(L / 6.4), d = [(q[0] - p[0]) / L, 0, (q[1] - p[1]) / L]; for (let f = 0; f <= n; f++) beam(B[k], [p[0], y0 + f * h - 0.1, p[1]], [q[0], y0 + f * h - 0.1, q[1]], 0.6, 0.6, [0, 1, 0]); for (let j = 0; j < m; j++) { const at = (t: number, q0: number) => [p[0] + d[0] * L * t - d[2] * q0, p[1] + d[2] * L * t + d[0] * q0], c = at(j / m, 0); box(B[k], c[0], y0, c[1], 0.85, y1 - y0 + 0.6, 0.85); if (lite) continue; for (const e of [0.22, 0.78]) { const b = at((j + e) / m, -1.2); beam(B.brick, [b[0], y0, b[1]], [b[0], y1, b[1]], 1.7, 0.8, d); } const r = at((j + 0.5) / m, -0.1); for (let f = 1; f < n; f++) beam(B.rail, [r[0], y0 + f * h + 0.2, r[1]], [r[0], y0 + f * h + 1.3, r[1]], L / m - 1, 0.06, d); const s = at((j + 0.5) / m, -1); shrub(B.leaf, s[0], y1 + 0.1, s[1], 1, i * 9 + j); } }); };
  frame(-38, 17, -34, 33, 0, 3, 'green'); wall(B.glow, rect(-36, 15.4, -32.4, 31.3), 0.1, 3.9); frame(-34, 15.5, -32, 30, 12.9, 1, 'slot'); box(B.pool, -25, 17.2, 2, 8, 0.35, 24); for (let i = 0; i < (lite ? 5 : 14); i++) { const z = 27 - i * (lite ? 12 : 4.2); palm(B.leaf, B.trunk, -31 + (i % 2) * 13, 17.3, z, 5.4, i); shrub(B.leaf, -30 + (i % 3) * 5, 17.3, z, 1.4, i); }
  pave(B, -46, 22, -37, 43); for (let i = 0; i < (lite ? 5 : 11); i++) { palm(B.leaf, B.trunk, -40 + i * (lite ? 14 : 5.7), 0, 38 + (i % 2) * 2, 9 + (i % 3), i); if (!lite) shrub(B.leaf, -38 + i * 5.4, 0, 36.6, 1, i); } for (let i = 0; i < (lite ? 3 : 7); i++) tree(B, -42.5, 30 - i * (lite ? 24 : 9.4), 7, i, 0, i % 2 ? 'leaf' : 'bloom');
  return assemble(B, M, skyward(H));
}
