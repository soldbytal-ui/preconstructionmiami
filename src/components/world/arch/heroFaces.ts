// @ts-nocheck
// Small helpers shared by the hand-built towers from batch 25 on.
import { beam, tri, quad, wall, lid, sweep, palm, shrub, type Pt } from './heroSurface';
import { flatEdge } from './heroBatch3';
import { rect } from './heroBatch21';

export const at = (P: Pt[], x: number, z: number): Pt[] => P.map(([a, b]) => [a + x, b + z] as Pt);
export const palms = (B, n: number, f: (i: number) => [number, number], y: number, h: number) => { for (let i = 0; i < n; i++) { const [x, z] = f(i); palm(B.leaf, B.trunk, x, y, z, h + (i % 3) * 0.6, i); } };
export const bushes = (B, n: number, f: (i: number) => [number, number], y: number, h: number) => { for (let i = 0; i < n; i++) { const [x, z] = f(i); shrub(B.leaf, x, y, z, h, i); } };
/** One upright face of a building: `u` runs to the viewer's right along it, `d` out of it. */
export const side = (x: number, z: number, deg: number) => {
  const a = (deg * Math.PI) / 180, U = [Math.cos(a), -Math.sin(a)], N = [Math.sin(a), Math.cos(a)], p = (u: number, y: number, d: number) => [x + U[0] * u + N[0] * d, y, z + U[1] * u + N[1] * d] as any;
  return { p, n: [N[0], 0, N[1]] as any, bx: (b, u: number, y0: number, d: number, w: number, h: number, t: number) => beam(b, p(u, y0, d), p(u, y0 + h, d), w, t, [U[0], 0, U[1]]) };
};
/** Fills the two upper corners of an opening so that they read as round. */
export const rounds = (S, b, u0: number, u1: number, y: number, r: number, d: number, n: number) => { for (const s of [1, -1]) { const c = s > 0 ? u1 : u0, q = (k: number) => { const a = (k / n) * Math.PI / 2; return [c - s * r + s * r * Math.sin(a), y - r + r * Math.cos(a)]; }; for (let k = 0; k < n; k++) { const [a, e] = q(k), [f, g] = q(k + 1); tri(b, [S.p(c, y, d), S.p(a, e, d), S.p(f, g, d)], [S.n, S.n, S.n]); } } };
/** A four-sided tiled roof with a flat top and a timber underside. */
export const hip = (B, x: number, z: number, w: number, d: number, y: number, h: number, run: number) => {
  const a = [x - w / 2, x + w / 2, z - d / 2, z + d / 2], c = [a[0] + run, a[1] - run, a[2] + run, a[3] - run], l = Math.hypot(run, h), o = h / l, up = run / l;
  const f = (p, q, r, s, n) => quad(B.tile, p, q, r, s, n, n, n, n); f([a[0], y, a[3]], [a[1], y, a[3]], [c[1], y + h, c[3]], [c[0], y + h, c[3]], [0, up, o]); f([a[1], y, a[2]], [a[0], y, a[2]], [c[0], y + h, c[2]], [c[1], y + h, c[2]], [0, up, -o]); f([a[1], y, a[3]], [a[1], y, a[2]], [c[1], y + h, c[2]], [c[1], y + h, c[3]], [o, up, 0]); f([a[0], y, a[2]], [a[0], y, a[3]], [c[0], y + h, c[3]], [c[0], y + h, c[2]], [-o, up, 0]);
  lid(B.tile, rect(c[0], c[1], c[2], c[3]), y + h); sweep(B.wood, rect(a[0], a[1], a[2], a[3]), y - 0.3, flatEdge(0.32)); lid(B.wood, rect(a[0], a[1], a[2], a[3]), y - 0.3, false);
};
