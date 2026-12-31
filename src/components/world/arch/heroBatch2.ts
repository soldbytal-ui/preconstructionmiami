// @ts-nocheck
// Second batch of hand-built towers: 888 Brickell, ORA, 130 Biscayne, Cipriani and Okan. Worked out from the architects' and
// developers' published renderings; heights, storeys and footprints come from our listing data and the filed drawings.
// Metres, y up, front toward +z. Illustrations, not surveyed geometry. `lite` is the version drawn far from the camera.
import * as THREE from 'three';
import { nb, rrect, grow, ccw, wall, lid, ring, sweep, bullnose, beam, box, shrub, palm, quad, assemble, type Pt } from './heroSurface';
import { once, std, common, glazing, sheet, skyward } from './heroFive';

const flatEdge = (h: number): Pt[] => [[-0.3, 0], [0, 0.02], [0, h - 0.02], [-0.3, h]];
/** A repeating dot screen: gold lattice, perforated metal, punched concrete. */
const screenTex = (bg: string, fg: string, n = 12, r = 0.33) => once(['d', bg, fg, n, r].join(), () => {
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), u = S / n; g.fillStyle = bg; g.fillRect(0, 0, S, S); g.fillStyle = fg;
  for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) for (const k of [0, 0.5]) { g.beginPath(); g.arc((i + k) * u, (j + k) * u, u * r, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
});
/** One face of a building at a time: side 0 front, 1 right, 2 back, 3 left. u runs along the face, out is away from it. */
const facePt = (s: number, W: number, D: number) => (u: number, y: number, out: number) => (s === 0 ? [u, y, D / 2 + out] : s === 2 ? [-u, y, -D / 2 - out] : s === 1 ? [W / 2 + out, y, -u] : [-W / 2 - out, y, u]) as any;
const along = (s: number) => (s % 2 ? [0, 0, 1] : [1, 0, 0]) as any;

/* 888 Brickell by Dolce & Gabbana (Studio Sofield). Five bays a side between pairs of black steel fins on travertine piers;
 * travertine floor edges that step out at the corners; a gold lattice base and the same gold lattice as its crown. */
export function create888({ night = false, lite = false } = {}) {
  const H = 319.7, N = 81, F = H / N, W = 30, D = 32, BASE = 46, TOP = H - 11.5, gold = screenTex('#2a1c0c', '#e2a544', 26, 0.3), M = {
    ...common(night), glass: glazing(night, { top: '#1f2529', bottom: '#8d959a', mullion: '#15171a', seed: 81 }), stone: std({ color: 0xd9cdb9, roughness: 0.7 }),
    black: std({ color: 0x2a211a, metalness: 0.75, roughness: 0.28, envMapIntensity: 1.2 }), bronze: std({ color: 0x8a5f2c, metalness: 0.85, roughness: 0.3 }),
    gold: std({ map: gold, metalness: 0.6, roughness: 0.38, emissive: 0xffffff, emissiveMap: gold, emissiveIntensity: night ? 0.95 : 0.22 }), solid: std({ color: 0xd9a044, metalness: 0.9, roughness: 0.26 }),
  };
  const B = { glass: nb(), stone: nb(), black: nb(), bronze: nb(), gold: nb(), solid: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb() };
  const body = rrect(W, D, 0.3, 1), pier = [-0.29, -0.095, 0.095, 0.29];
  wall(B.glass, grow(body, -1.7), BASE, TOP, { tileH: F * 8, tileW: 22 });
  const step = lite ? 2 : 1;
  for (let y = BASE + 4; y < TOP; y += F * step) {
    sweep(B.stone, grow(body, -0.5), y - 0.3, flatEdge(0.55 * step));
    if (!lite) ring(B.stone, grow(body, -1.7), grow(body, -0.8), y + 0.24, true);
    for (const s of [0, 1, 2, 3]) for (const e of [-1, 1]) { const L = s % 2 ? D : W, P = facePt(s, W, D); beam(B.stone, P(e * L * 0.305, y, 0.25), P(e * L * 0.5, y, 0.25), 0.55 * step, 1.7, [0, 1, 0]); if (!lite) beam(B.rail, P(e * L * 0.305, y + 0.85, 1), P(e * L * 0.5, y + 0.85, 1), 1.1, 0.06, [0, 1, 0]); }
  }
  for (const s of [0, 1, 2, 3]) {
    const L = s % 2 ? D : W, P = facePt(s, W, D), a = along(s);
    for (const f of pier) {
      const u = f * L; beam(B.stone, P(u, BASE, -0.7), P(u, TOP, -0.7), 2.3, 1.7, a); beam(B.bronze, P(u, 14, 0.45), P(u, TOP + 1, 0.45), 0.36, 0.5, a);
      for (const e of [-0.6, 0.6]) beam(B.black, P(u + e, 0, 0.55), P(u + e, H + 0.6, 0.55), 0.26, 1.1, a);
    }
    for (const e of [-1, 1]) beam(B.stone, P(e * (L / 2 - 0.5), BASE, -0.6), P(e * (L / 2 - 0.5), TOP, -0.6), 1.1, 1.2, a);
  }
  // a heavier floor two thirds of the way up, then the crown: gold lattice between the fins, gold figures at the corners
  sweep(B.stone, grow(body, 0.6), BASE + (TOP - BASE) * 0.68, flatEdge(1.5)); sweep(B.stone, grow(body, 0.9), TOP - 0.6, flatEdge(1.2)); lid(B.deck, grow(body, 0.7), TOP + 0.6);
  wall(B.gold, grow(body, -0.7), TOP + 0.6, H, { tileH: 9, tileW: 9 }); lid(B.bronze, grow(body, -0.7), H);
  for (const x of [-1, 1]) for (const z of [-1, 1]) { const X = x * (W / 2 + 0.3), Z = z * (D / 2 + 0.3); box(B.solid, X, TOP + 0.8, Z, 1.5, 4.4, 1.5); box(B.solid, X + x * 0.5, TOP + 5, Z + z * 0.5, 2.3, 3.2, 2.3); box(B.solid, X, TOP + 8, Z, 1.3, 2.6, 1.3); }
  // base: glass entrance, gold lattice, travertine panels, then a stone slab reaching out over them
  const pod = rrect(W + 3, D + 3, 0.3, 1); wall(B.glow, grow(pod, -2.4), 0, 14); wall(B.gold, grow(pod, -0.4), 14, 33, { tileH: 9, tileW: 9 }); wall(B.stone, grow(pod, -0.2), 33, BASE - 4); sweep(B.stone, grow(pod, 0.6), 12.6, flatEdge(1.6)); sweep(B.stone, grow(pod, 2), BASE - 4, flatEdge(1.6)); lid(B.stone, grow(pod, 1.8), BASE - 2.4); lid(B.stone, grow(pod, 1.8), BASE - 4, false);
  for (const s of [0, 1, 2, 3]) { const L = s % 2 ? D : W, P = facePt(s, W, D), a = along(s); for (const f of pier) for (const e of [-0.95, 0, 0.95]) beam(B.black, P(f * L + e, 0, 2), P(f * L + e, BASE - 4.2, 2), 0.36, 1.1, a); }
  box(B.stone, 0, 5.4, D / 2 + 6, 20, 1.2, 9); for (const x of [-9, 9]) box(B.stone, x, 0, D / 2 + 9.6, 1.4, 5.4, 1.4);
  if (!lite) for (let i = 0; i < 8; i++) palm(B.leaf, B.trunk, -21 + i * 6, 0, D / 2 + 13 + (i % 2) * 2, 8 + (i % 3), i);
  return assemble(B, M, skyward(H));
}

/* ORA by Casa Tua (Arquitectonica). Two tall frames, one standing on the other, with a three-storey garden in the gap. The
 * solid end walls bow inward, the open sides are balconies either side of a strip of clear glass; a planted, rounded base. */
export function createOra({ night = false, lite = false } = {}) {
  const H = 318.2, N = 78, F = H / N, W = 44, D = 31, BASE = 43, G0 = 178, G1 = 190, M = {
    ...common(night), glass: glazing(night, { top: '#263a4b', bottom: '#8fabbd', mullion: '#26313a', seed: 91 }), clear: sheet(night, { top: '#5e88a8', bottom: '#a9c8dc', bays: 8, seed: 92 }),
    frame: std({ color: 0xd8cbb8, metalness: 0.15, roughness: 0.5 }), wallc: std({ color: 0xe0d3c0, roughness: 0.7 }), slab: std({ color: 0xeeeae2, roughness: 0.55 }), green: std({ color: 0x5d7d3a, roughness: 0.95 }), wood: std({ color: 0xb08a5a, roughness: 0.6 }),
  };
  const B = { glass: nb(), clear: nb(), frame: nb(), wallc: nb(), slab: nb(), green: nb(), wood: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), roof: nb() };
  const step = lite ? 2 : 1;
  const block = (y0, y1) => {
    const h = y1 - y0, half = (y) => W / 2 - 2.5 * Math.sin(Math.PI * Math.min(1, Math.max(0, (y - y0) / h))), n = lite ? 8 : 18, dz = D / 2;
    for (let i = 0; i < n; i++) {
      const a = y0 + (h * i) / n, b = y0 + (h * (i + 1)) / n, A = half(a), C = half(b);
      for (const s of [-1, 1]) {
        const nx = [s, 0, 0]; quad(B.wallc, [s * A, a, -dz], [s * A, a, dz], [s * C, b, dz], [s * C, b, -dz], nx, nx, nx, nx);         // solid end wall
        for (const z of [-1, 1]) beam(B.frame, [s * A, a, z * dz], [s * C, b, z * dz], 1.3, 2.4);                                     // its light edge, part of the frame
      }
    }
    for (const z of [-1, 1]) for (const y of [y0 + 0.5, y1 - 0.6]) beam(B.frame, [-half(y), y, z * dz], [half(y), y, z * dz], 1.5, 2.4, [0, 1, 0]);
    for (const y of [y0, y1]) lid(y === y0 ? B.wood : B.roof, rrect(2 * half(y), D, 0.2, 1), y, y !== y0);
    const CB = 5.2;                                                                                                                    // half width of the clear strip
    for (let y = y0 + 1.2; y < y1 - F * 0.6; y += F * step) {
      const w = half(y) - 0.6, Y = Math.min(y1 - 1.2, y + F * step);
      for (const z of [-1, 1]) {
        const nz = [0, 0, z], zi = z * (dz - 2.6), zc = z * (dz - 0.7);
        for (const s of [-1, 1]) {
          quad(B.glass, [s * CB, y, zi], [s * w, y, zi], [s * w, Y, zi], [s * CB, Y, zi], nz, nz, nz, nz, [CB / 24, y / (F * 8)], [w / 24, y / (F * 8)], [w / 24, Y / (F * 8)], [CB / 24, Y / (F * 8)]);
          const m = (s * (CB + w)) / 2; box(B.slab, m, y - 0.25, z * (dz - 1.4), w - CB, 0.5 * step, 2.8); if (!lite) box(B.rail, m, y + 0.25, z * (dz - 0.05), w - CB, 1.05, 0.05);
        }
        quad(B.clear, [-CB, y, zc], [CB, y, zc], [CB, Y, zc], [-CB, Y, zc], nz, nz, nz, nz, [0, y / (F * 8)], [0.45, y / (F * 8)], [0.45, Y / (F * 8)], [0, Y / (F * 8)]);
      }
    }
  };
  block(BASE + 4, G0); block(G1, H - 9);
  // the garden in the gap, and the open rooftop garden under its pergola
  const core = (y0, y1) => wall(B.clear, rrect(12, D - 6, 0.3, 1), y0, y1, { tileH: F * 8 }), W2 = W / 2;
  core(G0, G1); for (const x of [-W2 + 2.5, W2 - 2.5]) for (const z of [-1, 1]) box(B.frame, x, G0, z * (D / 2 - 2), 1.4, G1 - G0, 1.4);
  core(H - 9, H - 1.5); for (const x of [-1, 1]) for (const z of [-1, 1]) beam(B.frame, [x * W2, H - 9, z * D / 2], [x * W2, H, z * D / 2], 1.3, 2);
  for (const z of [-1, 1]) beam(B.frame, [-W2, H - 0.6, z * D / 2], [W2, H - 0.6, z * D / 2], 1.2, 2, [0, 1, 0]); for (const x of [-1, 1]) beam(B.frame, [x * W2, H - 0.6, -D / 2], [x * W2, H - 0.6, D / 2], 1.2, 2, [0, 1, 0]);
  for (let i = 1; i < 10; i++) box(B.wood, -W2 + i * (W / 10), H - 0.9, 0, 0.5, 0.7, D);
  for (const y of [G0, H - 9]) for (let i = 0; i < 10; i++) for (const z of [-1, 1]) { const x = -W2 + 4 + i * ((W - 8) / 9); if (Math.abs(x) < 7) continue; shrub(B.leaf, x, y, z * (D / 2 - 2.6), 1.9, i); if (!lite && i % 2) palm(B.leaf, B.trunk, x, y, z * (D / 2 - 4), 6, i); }
  // planted base: rounded floors with greenery trailing over the edges, and a roof garden the tower rises from
  const pod = rrect(54, 46, 8, lite ? 3 : 7), FP = BASE / 10; for (let f = 0; f < 10; f++) { wall(f ? B.glass : B.glow, grow(pod, -1.8), f * FP, (f + 1) * FP, { tileH: 34, tileW: 24 }); sweep(B.wood, pod, (f + 1) * FP - 0.7, flatEdge(0.7)); sweep(B.green, grow(pod, 0.25), (f + 1) * FP - 0.9 + (f % 2) * 0.25, [[-0.3, 0], [0.05, 0.3], [0, 0.8], [-0.5, 1]]); if (!lite) ring(B.wood, grow(pod, -1.8), grow(pod, -0.2), (f + 1) * FP - 0.72, false); }
  lid(B.green, grow(pod, -0.3), BASE); wall(B.glow, rrect(W - 8, D - 6, 1, 2), BASE, BASE + 4);
  for (let i = 0; i < (lite ? 10 : 22); i++) { const a = (i / (lite ? 10 : 22)) * Math.PI * 2; palm(B.leaf, B.trunk, Math.cos(a) * 24, BASE, Math.sin(a) * 20.5, 5 + (i % 3), i); shrub(B.leaf, Math.cos(a + 0.14) * 24, BASE, Math.sin(a + 0.14) * 20.5, 2.2, i); }
  return assemble(B, M, skyward(H));
}

/* 130 Biscayne (Foster + Partners). One straight slab from ground to crown: "a uniform grid of recessed bays that function as
 * covered terraces" between tall piers, lifted on a colonnade over the sidewalk. The published views are uncoloured models, so
 * the pale stone and bronze glass here are our choice. */
export function create130Biscayne({ night = false, lite = false } = {}) {
  const H = 304.5, N = 87, F = H / N, W = 44, D = 32, BASE = 15, TOP = H - 10, M = {
    ...common(night), glass: glazing(night, { top: '#26323a', bottom: '#8c9ca4', mullion: '#1c2226', seed: 101 }), panel: sheet(night, { top: '#8296a0', bottom: '#b4c4ca', bays: 26, seed: 102, line: 'rgba(230,224,212,.75)', lineH: 0.12 }, { metalness: 0.45, roughness: 0.2 }),
    stone: std({ color: 0xe6dfd2, roughness: 0.6 }), shade: std({ color: 0x8d8577, roughness: 0.9 }), crown: std({ color: 0xc3d6da, metalness: 0.5, roughness: 0.12, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false }),
  };
  const B = { glass: nb(), panel: nb(), stone: nb(), shade: nb(), rail: nb(), crown: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), roof: nb(), pool: nb() };
  const body = rrect(W, D, 0.4, 1), step = lite ? 2 : 1; wall(B.glass, grow(body, -2.8), BASE, TOP, { tileH: F * 8, tileW: 24 });
  for (const s of [0, 1, 2, 3]) {
    const L = s % 2 ? D : W, P = facePt(s, W, D), a = along(s), bays = s % 2 ? 2 : 3, side = L * 0.17, inner = L - side * 2, bw = inner / bays, n = [[0, 0, 1], [1, 0, 0], [0, 0, -1], [-1, 0, 0]][s] as any;
    for (const e of [-1, 1]) {                                                                                      // flush glazed ends
      const u0 = e * (L / 2 - side), u1 = e * L / 2; quad(B.panel, P(u0, BASE, 0), P(u1, BASE, 0), P(u1, TOP, 0), P(u0, TOP, 0), n, n, n, n, [0, 0], [0.35, 0], [0.35, (TOP - BASE) / (F * 8)], [0, (TOP - BASE) / (F * 8)]);
      quad(B.shade, P(u0, BASE, 0), P(u0, BASE, -2.8), P(u0, TOP, -2.8), P(u0, TOP, 0), ...Array(4).fill([-a[0] * e, 0, -a[2] * e]) as any);
      beam(B.stone, P(u1 - e * 0.45, BASE, 0.05), P(u1 - e * 0.45, TOP, 0.05), 0.9, 0.5, a);
    }
    for (let i = 0; i <= bays; i++) beam(B.stone, P(-inner / 2 + i * bw, 0, 0.35), P(-inner / 2 + i * bw, TOP + 1.2, 0.35), 1.5, 1.6, a);
    for (let y = BASE; y < TOP; y += F * step) for (let i = 0; i < bays; i++) {
      const u0 = -inner / 2 + i * bw + 0.75, u1 = u0 + bw - 1.5, big = Math.round((y - BASE) / F) % 12 === 0;
      beam(B.stone, P(u0, y + 0.35, big ? 0.3 : -0.35), P(u1, y + 0.35, big ? 0.3 : -0.35), big ? 1.6 : 1.15, 0.45, [0, 1, 0]); if (!lite) beam(B.shade, P(u0, y - 0.1, -1.6), P(u1, y - 0.1, -1.6), 0.25, 2.4, [0, 1, 0]);
    }
  }
  sweep(B.stone, body, TOP - 0.4, flatEdge(1.4)); lid(B.roof, body, TOP + 0.9); wall(B.crown, grow(body, -1.2), TOP + 0.9, H); box(B.pool, 0, TOP + 1, 8, 24, 0.3, 6); box(B.roof, 0, TOP + 0.9, -4, 22, 6, 9);
  for (const s of [0, 1, 2, 3]) { const L = s % 2 ? D : W, P = facePt(s, W, D); for (let i = 0; i <= 12; i++) beam(B.stone, P(-L / 2 + 1.2 + (i * (L - 2.4)) / 12, TOP, -1.1), P(-L / 2 + 1.2 + (i * (L - 2.4)) / 12, H, -1.1), 0.35, 0.6, along(s)); }
  // colonnade: the piers run to the sidewalk in front of a glass lobby
  lid(B.stone, body, BASE - 1, false); sweep(B.stone, grow(body, 0.3), BASE - 1.2, flatEdge(1.6)); wall(B.glow, grow(body, -5), 0, BASE - 1); for (const x of [-1, 1]) for (const z of [-1, 1]) box(B.stone, x * (W / 2 - 0.9), 0, z * (D / 2 - 0.9), 1.6, BASE, 1.6);
  if (!lite) for (let i = 0; i < 9; i++) palm(B.leaf, B.trunk, -26 + i * 6.5, 0, D / 2 + 7 + (i % 2) * 2, 9 + (i % 3), i);
  return assemble(B, M, skyward(H));
}

/* Cipriani Residences Miami (Arquitectonica). A rounded tower whose long sides draw in at the waist, wrapped in white balcony
 * ribbons. Near the top the floors step back twice, each time on the bay side, with warm soffits under the wide overhangs. */
export function createCipriani({ night = false, lite = false } = {}) {
  const H = 289.6, N = 80, F = H / N, A = 18.8, C = 27, BASE = 31.3, M = {
    ...common(night), glass: glazing(night, { top: '#33485a', bottom: '#a3bccb', mullion: '#e2e4e2', seed: 111 }), band: std({ color: 0xf1ede4, roughness: 0.5 }), soffit: std({ color: 0xb9b2a6, roughness: 0.85 }), warm: std({ color: 0xc88a55, roughness: 0.55 }),
    screen: std({ color: 0xc79b7c, metalness: 0.25, roughness: 0.5, emissive: 0xff9a50, emissiveIntensity: night ? 0.55 : 0.06 }),
  };
  const B = { glass: nb(), band: nb(), soffit: nb(), warm: nb(), screen: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), pool: nb(), roof: nb() };
  const n = lite ? 36 : 60, plan = ccw(Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / 2.9, x = A * Math.sign(c) * Math.abs(c) ** e, z = C * Math.sign(s) * Math.abs(s) ** e;
    return [x * (1 - 0.13 * Math.exp(-(((z + 4) / 8) ** 2))) * (z < 0 ? 0.94 : 1), z] as Pt;
  }));
  const tier = (k) => plan.map(([x, z]) => [(x + A * 0.85) * k - A * 0.85, (z + C * 0.85) * k - C * 0.85] as Pt);     // set back toward the north-west, away from the bay
  const lip: Pt[] = [[-0.5, 0], [0, 0.16], [0, 0.5], [-0.35, 0.62]], f0 = Math.round(BASE / F), step = lite ? 2 : 1;
  const stack = (P, a, b, over, warm) => {
    const G = grow(P, -2.3); wall(B.glass, G, a * F, b * F, { tileH: F * 8, tileW: 22 });
    for (let f = a; f < b; f += step) { const y = f * F, E = grow(P, f === a ? 0 : over); sweep(B.band, E, y - 0.35, lite ? [[0, 0], [0, 1.1]] : lip); if (!lite) { ring(warm ? B.warm : B.soffit, G, grow(E, -0.45), y - 0.33, false); ring(B.band, G, grow(E, -0.3), y + 0.26, true); wall(B.rail, grow(E, -0.3), y + 0.26, y + 1.35); } }
    const T = grow(P, over + 0.9); sweep(B.band, T, b * F - 0.35, lip); lid(warm ? B.warm : B.soffit, grow(T, -0.4), b * F - 0.34, false); lid(B.deck, grow(T, -0.3), b * F + 0.26); wall(B.rail, grow(T, -0.4), b * F + 0.26, b * F + 1.4);
  };
  stack(plan, f0, 71, 0, false); stack(tier(0.82), 71, 75, 0.5, true); stack(tier(0.63), 75, N - 1, 0.6, true);
  { const P = grow(tier(0.63), -3); wall(B.band, P, (N - 1) * F, H - 0.4); lid(B.roof, P, H - 0.4); }
  if (!lite) for (const [k, f] of [[0.96, 71], [0.79, 75]] as const) for (let i = 0; i < n; i += 5) { const p = tier(k)[i]; if (p[0] + p[1] > 8) (i % 2 ? shrub(B.leaf, p[0] * 0.95, f * F + 0.3, p[1] * 0.95, 1.3, i) : palm(B.leaf, B.trunk, p[0] * 0.93, f * F + 0.3, p[1] * 0.93, 3.6, i)); }
  // base: rounded garage in warm screens, pool deck on top (size and place from the filed drawings)
  const pod = rrect(81.6, 83.7, 16, lite ? 4 : 9, 9.9, -7.3), FP = BASE / 8; wall(B.glow, grow(pod, -2.5), 0, FP); for (let f = 1; f < 8; f++) wall(B.screen, pod, f * FP + 0.5, (f + 1) * FP - 0.3); for (let f = 1; f <= 8; f++) sweep(B.band, grow(pod, 0.5), f * FP - 0.4, flatEdge(0.9)); lid(B.deck, pod, BASE + 0.1);
  box(B.pool, 33, BASE + 0.2, -4, 13, 0.3, 42); for (let i = 0; i < (lite ? 8 : 20); i++) { const z = -42 + i * (lite ? 9 : 3.7); palm(B.leaf, B.trunk, 43 + (i % 2) * 2, BASE, z, 5 + (i % 3), i); shrub(B.leaf, 24, BASE, z, 1.8, i); }
  return assemble(B, M, skyward(H));
}

/* Okan Tower (Behar Font & Partners). A tulip: straight for two thirds of its height, then both sides sweep in to a rounded
 * point. Two pale arches, one over each long face, run from the ground over the top; a smaller pointed arch opens the crown. */
export function createOkan({ night = false, lite = false } = {}) {
  const H = 275.2, N = 72, F = H / N, HW = 21, D = 30, BASE = 32, Y0 = H * 0.6, screen = screenTex('#edf0f1', '#9fb4c2', 16, 0.27), M = {
    ...common(night), glass: glazing(night, { top: '#5c7890', bottom: '#c3d5e1', mullion: '#e4eaee', seed: 121 }), blue: glazing(night, { top: '#34526e', bottom: '#8fb2cd', mullion: '#c3d0da', seed: 122 }), dark: std({ color: 0x1f2b37, metalness: 0.5, roughness: 0.25 }),
    white: std({ color: 0xe9ecee, metalness: 0.15, roughness: 0.42 }), slab: std({ color: 0xdfe4e7, roughness: 0.5 }), screen: std({ map: screen, metalness: 0.2, roughness: 0.4, transparent: true, opacity: 0.86, side: THREE.DoubleSide }), pod: std({ map: screenTex('#d7dadb', '#8b969d', 10, 0.24), roughness: 0.6 }),
  };
  const B = { glass: nb(), blue: nb(), dark: nb(), white: nb(), slab: nb(), screen: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), pool: nb(), pod: nb(), roof: nb() };
  const half = (y) => (y <= Y0 ? HW : HW * Math.pow(Math.max(0, 1 - ((y - Y0) / (H - Y0)) ** 2.25), 0.62)), zAt = (x, out = 0) => D / 2 - 3.2 * (x / HW) ** 2 + out;
  const n = lite ? 6 : 12, plan = (w, d) => ccw([...Array.from({ length: n + 1 }, (_, i) => { const x = -w + (2 * w * i) / n; return [x, zAt(x, d)] as Pt; }), ...Array.from({ length: n + 1 }, (_, i) => { const x = w - (2 * w * i) / n; return [x, -zAt(x, d)] as Pt; })]);
  const step = lite ? 2 : 1, scr = H * 0.865, mid = H * 0.42;
  for (let y = BASE; y < H - F * 2.2; y += F * step) {
    const Y = Math.min(H - 1, y + F * step), w = half(y + F * step * 0.5), hotel = y < mid, top = y >= scr;
    if (top) { for (const s of [1, -1]) for (let i = 0; i < n; i++) { const a = -half(y) + (2 * half(y) * i) / n, b = -half(y) + (2 * half(y) * (i + 1)) / n, a1 = -half(Y) + (2 * half(Y) * i) / n, b1 = -half(Y) + (2 * half(Y) * (i + 1)) / n, no = [0, 0, s] as any; quad(B.screen, [a, y, s * zAt(a)], [b, y, s * zAt(b)], [b1, Y, s * zAt(b1)], [a1, Y, s * zAt(a1)], no, no, no, no, [a / 8, y / 8], [b / 8, y / 8], [b1 / 8, Y / 8], [a1 / 8, Y / 8]); } if (y + F * 5 < H) sweep(B.white, plan(w, 0.05), y, flatEdge(0.3)); continue; }
    wall(hotel ? B.blue : B.glass, plan(w - 0.7, hotel ? -0.3 : -1.7), y, Y, { tileH: F * 8, tileW: 22, v0: 0 });
    if (hotel) { sweep(B.slab, plan(w - 0.6, 0), y - 0.15, flatEdge(0.32)); continue; }
    const P = plan(w - 0.3, 0.15); sweep(B.slab, P, y - 0.2, flatEdge(lite ? 0.9 : 0.5)); if (!lite) { ring(B.slab, plan(w - 0.7, -1.7), grow(P, -0.3), y + 0.28, true); wall(B.rail, grow(P, -0.1), y + 0.3, y + 1.35); }
  }
  lid(B.roof, plan(half(scr) - 0.8, -0.5), scr + 0.1);
  // the arches, front and back, with the curved side wall between them
  const ys = [0]; for (let y = 20; y < Y0; y += 20) ys.push(y); const k = lite ? 14 : 40; for (let i = 0; i <= k; i++) ys.push(Y0 + (H - Y0) * Math.sin((i / k) * Math.PI / 2));
  for (let i = 0; i + 1 < ys.length; i++) for (const s of [-1, 1]) {
    const a = half(ys[i]), b = half(ys[i + 1]); for (const z of [-1, 1]) beam(B.white, [s * a, ys[i], z * zAt(a, 0.5)], [s * b, ys[i + 1], z * zAt(b, 0.5)], 1.7, 2, [0, 0, 1]);
    if (ys[i] >= scr) { const no = new THREE.Vector3(s * (ys[i + 1] - ys[i]), a - b, 0).normalize().toArray() as any; quad(B.screen, [s * a, ys[i], -zAt(a)], [s * a, ys[i], zAt(a)], [s * b, ys[i + 1], zAt(b)], [s * b, ys[i + 1], -zAt(b)], no, no, no, no, [-1.8, i], [1.8, i], [1.8, i + 1], [-1.8, i + 1]); }
  }
  // the recessed seam down the middle of each long face, and the pointed arch above it
  const AR = 5.6, a0 = H * 0.765, a1 = H * 0.925, q = lite ? 6 : 14;
  for (const z of [-1, 1]) {
    box(B.dark, 0, BASE, z * (D / 2 - 0.45), 2, a0 - BASE, 1.3);
    for (const s of [-1, 1]) for (let i = 0; i < q; i++) { const p = (t) => [s * AR * Math.pow(1 - t ** 1.7, 0.75), a0 + (a1 - a0) * t, z * (D / 2 + 0.7)] as any; beam(B.white, p(i / q), p((i + 1) / q), 1.1, 1.1, [0, 0, 1]); }
    for (let i = 0; i < q; i++) { const w0 = AR * Math.pow(1 - (i / q) ** 1.7, 0.75), w1 = AR * Math.pow(1 - ((i + 1) / q) ** 1.7, 0.75), y0 = a0 + ((a1 - a0) * i) / q, y1 = a0 + ((a1 - a0) * (i + 1)) / q, zz = z * (D / 2 + 0.35), no = [0, 0, z] as any; quad(B.blue, [-w0, y0, zz], [w0, y0, zz], [w1, y1, zz], [-w1, y1, zz], no, no, no, no, [0, y0 / 30], [0.4, y0 / 30], [0.4, y1 / 30], [0, y1 / 30]); }
  }
  // base: screened garage with a pool deck beside the tower
  const pod = rrect(54, 44, 2, 3, 0, 0); wall(B.glow, grow(pod, -2), 0, 6); wall(B.pod, pod, 7, BASE - 1, { tileH: 12, tileW: 12 }); sweep(B.white, grow(pod, 0.4), 5.6, flatEdge(1.4)); sweep(B.white, grow(pod, 0.3), BASE - 1.2, flatEdge(1.6)); lid(B.deck, pod, BASE + 0.2); box(B.pool, 0, BASE + 0.3, 18.6, 22, 0.25, 3.6);
  if (!lite) for (let i = 0; i < 9; i++) { palm(B.leaf, B.trunk, -25 + i * 6.2, BASE, 20.6, 4 + (i % 3), i); palm(B.leaf, B.trunk, -26 + i * 6.5, 0, 26, 8 + (i % 3), i + 4); }
  return assemble(B, M, skyward(H));
}
