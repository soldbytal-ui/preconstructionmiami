/**
 * Planting for every tower model: palms with arched, folded fronds and rounded hedges. No three.js in here, so the
 * background worker can use it too. Metres, y up.
 */
type V = [number, number, number];
export type PlantBuf = { p: number[]; n: number[]; uv: number[] };

/** One triangle, turned so that it faces the way of its normals. */
function tri(b: PlantBuf, A: V, B: V, C: V, nA: V, nB: V, nC: V) {
  const e = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], f = [C[0] - A[0], C[1] - A[1], C[2] - A[2]];
  const g = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], s = g[0] * (nA[0] + nB[0] + nC[0]) + g[1] * (nA[1] + nB[1] + nC[1]) + g[2] * (nA[2] + nB[2] + nC[2]);
  for (const [P, N] of s < 0 ? [[A, nA], [C, nC], [B, nB]] : [[A, nA], [B, nB], [C, nC]]) { b.p.push(P[0], P[1], P[2]); b.n.push(N[0], N[1], N[2]); b.uv.push(0, 0); }
}
const unit = (v: V): V => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

/** A clipped, slightly uneven shrub: a dome with smooth shading, never a cone. */
export function shrub(b: PlantBuf, x: number, y: number, z: number, r: number, seed = 1) {
  const n = 7, rows: [number, number][] = [[0.86, 0], [1, 0.5], [0.72, 1.02]], P: V[][] = rows.map(([k, h], j) => Array.from({ length: n }, (_, i) => { const a = ((i + j * 0.5) / n) * Math.PI * 2 + seed, q = r * k * (0.84 + 0.3 * rnd(seed * 3.1 + i * 1.7 + j * 9)); return [x + Math.cos(a) * q, y + r * h * (0.9 + 0.22 * rnd(seed + i + j * 5)), z + Math.sin(a) * q] as V; }));
  const top: V = [x, y + r * 1.28, z], N = (p: V): V => unit([p[0] - x, (p[1] - y - r * 0.3) * 0.9 + r * 0.12, p[2] - z]);
  for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) { const k = (i + 1) % n, A = P[j][i], B = P[j][k], C = P[j + 1][i], D = P[j + 1][(i + n - 1) % n]; tri(b, A, B, C, N(A), N(B), N(C)); tri(b, A, C, D, N(A), N(C), N(D)); }
  for (let i = 0; i < n; i++) { const A = P[2][i], B = P[2][(i + 1) % n]; tri(b, A, B, top, N(A), N(B), [0, 1, 0]); }
}

/** A coconut or royal palm: a leaning, tapering trunk and a full crown of arched fronds folded along the middle. */
export function palm(leaf: PlantBuf, trunk: PlantBuf, x: number, y: number, z: number, h: number, seed = 1, /** Seen from far off: fewer, plainer fronds */ far = false) {
  const lean = 0.05 + 0.05 * rnd(seed + 2), at = (t: number): V => [x + Math.sin(seed) * h * lean * t * t, y + h * t, z + Math.cos(seed) * h * lean * t * t], R = [0.3, 0.2, 0.15], S = far ? 3 : 5;
  for (let k = 0; k < (far ? 1 : 2); k++) { const p = at(far ? 0 : k / 2), q = at(far ? 1 : (k + 1) / 2); for (let i = 0; i < S; i++) { const a = (i / S) * Math.PI * 2, c = ((i + 1) / S) * Math.PI * 2, na: V = [Math.cos(a), 0, Math.sin(a)], nc: V = [Math.cos(c), 0, Math.sin(c)], on = (o: V, n: V, r: number): V => [o[0] + n[0] * r, o[1], o[2] + n[2] * r]; tri(trunk, on(p, na, R[k]), on(p, nc, R[k]), on(q, nc, R[k + 1]), na, nc, nc); tri(trunk, on(p, na, R[k]), on(q, nc, R[k + 1]), on(q, na, R[k + 1]), na, nc, na); } }
  const [X, Y, Z] = at(1), n = far ? 7 : 15, L = Math.min(4.4, Math.max(1.6, h * 0.4));
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 * 2.618 + seed, dx = Math.cos(a), dz = Math.sin(a), old = i / n, rise = 0.75 - old * 0.75, l = L * (0.82 + 0.3 * rnd(seed * 5 + i)), side: V = [-dz, 0, dx];
    // along the rib: out and up, then over and down; the leaflets hang either side
    const rib = [0, 0.36, 0.72, 1].map((t) => [X + dx * l * t * (1 - 0.12 * t), Y + l * (rise * t - (0.55 + 0.45 * old) * t * t), Z + dz * l * t * (1 - 0.12 * t)] as V), W = [0.08, 0.5, 0.42, 0.03];
    if (far) { const w = L * 0.2, m = unit([dx * 0.3, 0.9, dz * 0.3]), e = (g: number): V => [rib[1][0] + side[0] * w * g, rib[1][1], rib[1][2] + side[2] * w * g]; tri(leaf, rib[0], e(1), e(-1), m, m, m); tri(leaf, e(1), rib[3], e(-1), m, m, m); continue; }
    for (const e of [-1, 1]) {
      const rim = rib.map((p, k) => { const w = W[k] * (L / 4); return [p[0] + side[0] * w * e, p[1] - w * 0.62, p[2] + side[2] * w * e] as V; }), m = unit([side[0] * e * 0.55 + dx * 0.2, 0.8, side[2] * e * 0.55 + dz * 0.2]);
      for (let k = 0; k < 3; k++) { tri(leaf, rib[k], rib[k + 1], rim[k + 1], m, m, m); if (k) tri(leaf, rib[k], rim[k + 1], rim[k], m, m, m); }
    }
  }
}
