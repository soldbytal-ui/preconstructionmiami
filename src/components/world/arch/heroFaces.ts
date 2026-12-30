// @ts-nocheck
// Small helpers shared by the hand-built towers from batch 25 on.
import { beam, tri, palm, shrub, type Pt } from './heroSurface';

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
