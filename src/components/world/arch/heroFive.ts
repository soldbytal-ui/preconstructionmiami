// @ts-nocheck
// Five hand-built towers, each built around the feature that makes the real design recognisable. Worked out from the
// developers' renderings and published descriptions; heights and floor counts come from our listing data.
// Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import * as THREE from 'three';
import { facadeTexture } from './heroKit';
import { sheetGlass, nb, rrect, grow, ccw, wall, lid, ring, sweep, bullnose, beam, box, shrub, palm, quad, tri, assemble, normals, type Pt } from './heroSurface';

// Pictures for glass are drawn once and shared: a tower is rebuilt each time it changes level of detail or day turns to night
const drawn = new Map<string, any>();
export const once = <T,>(key: string, make: () => T): T => { if (!drawn.has(key)) drawn.set(key, make()); return drawn.get(key); };
export const std = (o) => new THREE.MeshStandardMaterial(o);
export const common = (night) => ({
  rail: std({ color: 0xcfe3ee, metalness: 0.2, roughness: 0.08, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide }),
  leaf: std({ color: 0x4d7a3c, roughness: 0.85, side: THREE.DoubleSide }),
  trunk: std({ color: 0x857059, roughness: 0.9 }),
  deck: std({ color: 0xcabfae, roughness: 0.85 }),
  roof: std({ color: 0xb4b8ba, roughness: 0.9 }),
  pool: std({ color: 0x35b0d2, metalness: 0.1, roughness: 0.08, emissive: 0x1784a8, emissiveIntensity: night ? 0.9 : 0.3 }),
  glow: std({ color: 0xffdcae, roughness: 0.5, emissive: 0xffb566, emissiveIntensity: night ? 1.9 : 0.75 }),
});
export const glazing = (night, o, m = {}) => { const q = { lit: night ? 0.32 : 0.04, ...o }, t = once('f' + JSON.stringify(q), () => facadeTexture(q)); return std({ map: t.map, emissiveMap: t.emissiveMap, emissive: 0xffffff, emissiveIntensity: night ? 1.1 : 0.22, metalness: 0.5, roughness: 0.16, envMapIntensity: 1.15, vertexColors: true, ...m }); };
export const sheet = (night, o, m = {}) => { const q = { lit: night ? 0.14 : 0, ...o }, t = once('s' + JSON.stringify(q), () => sheetGlass(q)); return std({ map: t.map, emissiveMap: t.emissiveMap, emissive: 0xffffff, emissiveIntensity: night ? 1.1 : 0.2, metalness: 0.7, roughness: 0.09, envMapIntensity: 1.5, vertexColors: true, ...m }); };
export const skyward = (H) => (y) => 0.72 + 0.36 * Math.min(1, Math.max(0, y / H));

/* Mercedes-Benz Places Miami (SHoP Architects). Stacked boxes that slide past each other: a broad base, two legs with
 * daylight between them, a full-width block bridging the legs, then two unequal towers. Every floor is edged by a
 * polished metal band with rounded corners; the undersides of the overhanging boxes glow and the ledges are planted.
 * Proportions from the front rendering at 0.152 m per pixel (one storey = 22 px). */
export function createMercedesPlaces({ night = false } = {}) {
  const F = 3.34, H = 67 * F, M = {
    ...common(night), glass: glazing(night, { top: '#1a222c', bottom: '#74879a', mullion: '#0a0d12', seed: 31 }),
    chrome: std({ color: 0xd2dae2, metalness: 0.92, roughness: 0.23, envMapIntensity: 1.7 }), soffit: std({ color: 0x4b4640, roughness: 0.7, metalness: 0.2 }),
  };
  const B = { glass: nb(), chrome: nb(), soffit: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), pool: nb(), roof: nb() };
  const block = (x0, x1, z0, z1, f0, f1, r = 5) => {
    const P = rrect(x1 - x0, z1 - z0, r, 5, (x0 + x1) / 2, (z0 + z1) / 2), G = grow(P, -2.5), y0 = f0 * F, y1 = f1 * F;
    wall(B.glass, G, y0, y1, { tileH: F * 8, tileW: 26 });
    for (let f = f0; f < f1; f++) { const y = f * F; sweep(B.chrome, P, y - 0.25, bullnose(1.25, 0.75)); if (f > f0) ring(B.soffit, G, grow(P, -0.6), y - 0.22, false); ring(B.deck, G, grow(P, -0.4), y + 0.95, true); wall(B.rail, grow(P, -0.5), y + 0.95, y + 1.75); }
    if (f0 > 0) { lid(B.soffit, grow(P, -0.6), y0 - 0.24, false); sweep(B.glow, grow(P, -1.6), y0 - 0.34, [[-0.5, 0], [0, 0], [0, 0.12]]); }
    sweep(B.chrome, P, y1 - 0.25, bullnose(1.5, 0.8)); lid(B.deck, grow(P, -0.5), y1 + 0.95, true); wall(B.rail, grow(P, -0.5), y1 + 1.2, y1 + 2.4);
  };
  const L0 = -49, L1 = 5, R0 = 14, R1 = 41, MX0 = -44.5, MX1 = 49;
  block(-51, 51, -30, 30, 0, 6, 7);                 // podium
  block(MX0, MX1, -19, 21, 6, 20);                  // base block
  block(L0, L1, -21, 17, 20, 34); block(R0, R1, -21, 17, 20, 34);   // legs, with daylight between
  block(MX0, MX1, -18, 19, 34, 47);                 // bridge block
  block(L0, L1, -21, 16, 47, 63); block(R0, R1, -18, 20, 47.6, 67, 4.5);
  // the warm light that pours through the slot
  box(B.glow, (L1 + R0) / 2, 20 * F + 0.9, 0, R0 - L1 - 1, 0.25, 30); 
  // rooftop pavilion on the west tower
  const dome = rrect(38, 17, 8, 6, -21, -2); wall(B.glass, grow(dome, -1), 63 * F + 1, 63 * F + 5, { tileH: 32, tileW: 26 }); sweep(B.chrome, dome, 63 * F + 5, bullnose(1, 0.8)); lid(B.roof, dome, 63 * F + 5.8);
  const cup = rrect(20, 11, 5.4, 6, -17, -2); wall(B.glow, cup, 63 * F + 6, 63 * F + 8.4); sweep(B.chrome, grow(cup, 0.8), 63 * F + 8.3, bullnose(0.7, 0.7)); lid(B.roof, grow(cup, 0.3), 63 * F + 8.95);
  // planted ledges where the boxes slide
  const pl = (x, f, z, s, h = 4) => { const y = f * F + 1; palm(B.leaf, B.trunk, x, y, z, h + Math.abs(Math.sin(s * 3)) * 2, s); shrub(B.leaf, x + 1.6, y, z, 1.4, s); shrub(B.leaf, x - 1.5, y, z + 0.6, 1.2, s + 1); };
  [[-1, 13], [9, 12], [46, 10], [46, 2], [46, -8]].forEach(([x, z], i) => pl(x + 1, 47, z, i + 1, 4.5));
  [[45.5, 12], [45.5, 4], [45.5, -6], [9.5, 13], [9.5, 6]].forEach(([x, z], i) => pl(x, 20, z, i + 7));
  [[-46, 14], [22, 18], [33, 18]].forEach(([x, z], i) => pl(x, 34, z > 17 ? 16.2 : z, i + 13, 3));
  for (let i = 0; i < 14; i++) pl(-46 + i * 6.9, 6, 25.6 + (i % 2) * 1.6, i + 20, 4.5); 
  box(B.pool, 14, 6 * F + 0.9, 23.4, 46, 0.3, 3); 
  for (let i = 0; i < 13; i++) palm(B.leaf, B.trunk, -48 + i * 8, 0, 35 + (i % 2) * 2, 8 + (i % 3), i);
  return assemble(B, M, skyward(H));
}

/* Villa Miami (ODP Architecture). A glass "gem" held in a copper exoskeleton: each of the four sides is a flat glass
 * panel inside its own heavy copper frame with cut top corners; the corners between the frames are faceted glass.
 * Broad sides are smooth with thin copper lines, narrow sides are open balconies. A helipad sits on the roof. */
export function createVillaMiami({ night = false, site = false } = {}) {
  const H = 195.8, F = 3.5, W = 36, D = 27, CH = 3.6, TOP = H - 5.5, M = {
    ...common(night), glass: sheet(night, { top: '#9ab3ae', bottom: '#cfddd3', bays: 15, seed: 41, line: 'rgba(70,58,48,.5)' }, { metalness: 0.62 }),
    dark: glazing(night, { top: '#17211f', bottom: '#5f7472', mullion: '#20251f', seed: 43 }),
    facet: std({ color: 0xb9d0cc, metalness: 0.55, roughness: 0.1, envMapIntensity: 1.7 }),
    copper: std({ color: 0xc08a66, metalness: 0.55, roughness: 0.4, envMapIntensity: 1.1 }), line: std({ color: 0xcb9a78, metalness: 0.5, roughness: 0.35 }),
    slab: std({ color: 0x8d8a80, roughness: 0.6 }), conc: std({ color: 0xa9abaa, roughness: 0.85 }),
  };
  const B = { glass: nb(), dark: nb(), facet: nb(), copper: nb(), line: nb(), slab: nb(), rail: nb(), conc: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), pool: nb() };
  const lean = (y) => (y < 30 ? 1.9 * (1 - y / 30) : 0);                    // frames draw in toward the ground
  const core = ccw([[-W / 2 + CH, D / 2], [W / 2 - CH, D / 2], [W / 2, D / 2 - CH], [W / 2, -D / 2 + CH], [W / 2 - CH, -D / 2], [-W / 2 + CH, -D / 2], [-W / 2, -D / 2 + CH], [-W / 2, D / 2 - CH]]);
  const inner = grow(core, -0.6);
  wall(B.glass, inner, 5, TOP + 1, { tileH: F * 8, tileW: 22, pick: (nx, nz) => Math.abs(nz) > 0.95 });
  wall(B.dark, grow(core, -2.6), 5, TOP + 1, { tileH: F * 8, tileW: 22, pick: (nx, nz) => Math.abs(nx) > 0.3 });
  wall(B.glow, grow(core, -3), 0, 5); wall(B.dark, grow(core, -2.8), 0, 5, { tileH: 30 });
  // frames: two legs, a flat head, and the cut corners joining them
  const frame = (half: number, at: number, ax: 'x' | 'z', s: number) => {
    const T = 1.75, DP = 2.3, C = 3.4, pt = (u, y) => (ax === 'z' ? [u, y, s * at] : [s * at, y, u]) as any, side = (ax === 'z' ? [1, 0, 0] : [0, 0, 1]) as any;
    const path = [[-half + lean(0), 0], [-half, 30], [-half, TOP - C], [-half + C, TOP + 2.6], [half - C, TOP + 2.6], [half, TOP - C], [half, 30], [half - lean(0), 0]];
    for (let i = 0; i + 1 < path.length; i++) { const [u0, y0] = path[i], [u1, y1] = path[i + 1], flat = Math.abs(u1 - u0) > Math.abs(y1 - y0), q = 0.42 / Math.hypot(u1 - u0, y1 - y0), ex = (u1 - u0) * q, ey = (y1 - y0) * q; beam(B.copper, pt(u0 - ex, y0 - ey), pt(u1 + ex, y1 + ey), T, DP, flat ? [0, 1, 0] : side); }
  };
  for (const s of [-1, 1]) { frame(W / 2 - CH + 0.2, D / 2 + 0.1, 'z', s); frame(D / 2 - CH + 0.2, W / 2 + 0.1, 'x', s); }
  for (const s of [-1, 1]) for (const t of [-1, 1]) box(B.facet, s * (W / 2 - 1.6), 5, t * (D / 2 - CH - 0.1), 3, TOP - 5, 0.4);     // glass returns at the balcony ends
  let f = 0;
  for (let y = 5; y < TOP - 1; y += F, f++) {
    const crown = y > TOP - 9;
    for (const s of [-1, 1]) {
      // broad sides: a thin copper line at each floor; the bottom dozen floors are a deeper bronze grid
      const low = y < 48, x0 = -W / 2 + CH + 1, x1 = W / 2 - CH - 1;
      beam(low ? B.copper : B.line, [low ? x0 : x0 + (f % 2 ? 0 : 0), y, s * (D / 2 - 0.35)], [x1, y, s * (D / 2 - 0.35)], low ? 0.55 : 0.34, low ? 0.9 : 0.6, [0, 1, 0]);
      if (low) for (let i = 0; i < 9; i++) { const x = x0 + ((i + 0.5) * (x1 - x0)) / 9, q = (x1 - x0) / 18, z = s * (D / 2 - 0.5), o = s * (D / 2 + 0.25), k = i % 2 ? 1 : 0.25;      // canted glass bays
        const L = [x - q, y, z], R = [x + q, y, z], U = [x - q, y + F, z], V = [x + q, y + F, z], c0 = [x + q * (1 - 2 * k) * 0.7, y, o], c1 = [x - q * (1 - 2 * k) * 0.7, y + F, o];
        for (const [p, a, b, d, nx] of [[L, c0, c1, U, -0.5], [c0, R, V, c1, 0.5]] as any) { const n = [nx, 0.06 * (i % 2 ? 1 : -1), s * 0.86] as any; quad(B.facet, p, a, b, d, n, n, n, n); } beam(B.line, c0 as any, c1 as any, 0.16, 0.16); }
      // narrow sides: open balconies between the copper legs
      if (!crown) { const z = D / 2 - CH - 0.8; box(B.slab, s * (W / 2 - 1.5), y - 0.25, 0, 3.4, 0.5, z * 2); beam(B.rail, [s * (W / 2 + 0.1), y + 0.8, -z], [s * (W / 2 + 0.1), y + 0.8, z], 1.1, 0.06, [0, 1, 0]); }
      // corners: a glass prism whose crease flips from floor to floor, so each storey catches the sky differently
      for (const t of [-1, 1]) {
        const a = [s * (W / 2 - CH), t * D / 2], b = [s * W / 2, t * (D / 2 - CH)], m = [s * (W / 2 - CH / 2 + 0.75), t * (D / 2 - CH / 2 + 0.75)], k = f % 2 ? 1 : 0, Y = Math.min(y + F, TOP + 1);
        const o = [s * 0.7, 0, t * 0.7] as any, A0 = [a[0], y, a[1]], A1 = [a[0], Y, a[1]], B0 = [b[0], y, b[1]], B1 = [b[0], Y, b[1]], C = [m[0], k ? Y : y, m[1]];
        const fc = (p, q, r) => { const e = new THREE.Vector3().subVectors(new THREE.Vector3(...q), new THREE.Vector3(...p)).cross(new THREE.Vector3().subVectors(new THREE.Vector3(...r), new THREE.Vector3(...p))).normalize(); if (e.x * o[0] + e.z * o[2] < 0) e.negate(); const n = [e.x, e.y, e.z]; tri(B.facet, [p, q, r] as any, [n, n, n] as any); };
        fc(A0, A1, C); fc(B0, B1, C); k ? fc(A0, B0, C) : fc(A1, B1, C);
        beam(B.slab, [a[0], y, a[1]], [b[0], y, b[1]], 0.3, 0.5, [0, 1, 0]);
      }
    }
  }
  // roof: concrete core and the raised helipad
  lid(B.conc, grow(core, -1), TOP - 0.6, true); box(B.conc, 0, TOP - 0.6, 0, 17, 5.2, 11); box(B.conc, 7, TOP - 0.6, 3, 7, 6.4, 6);
  const pad = Array.from({ length: 8 }, (_, i) => [Math.cos(((i + 0.5) * Math.PI) / 4) * 10.5 - 1, Math.sin(((i + 0.5) * Math.PI) / 4) * 10.5] as Pt); const padC = ccw(pad);
  wall(B.conc, padC, H, H + 0.6); lid(B.conc, padC, H, false); lid(B.deck, padC, H + 0.6); for (const x of [-7, 5]) for (const z of [-6, 6]) box(B.conc, x, TOP - 0.6, z, 0.6, H - TOP + 0.6, 0.6);
  // garden and pool on the bay side, to the right when seen from the front (the tower's narrow end looks at the bay)
  box(B.deck, 30, 0, 0, 24, 0.5, 34); box(B.pool, 31, 0.5, 3, 7, 0.25, 18);
  for (let i = 0; i < 9; i++) { palm(B.leaf, B.trunk, 39.5 - (i % 3), 0.4, -15 + i * 3.8, 6.5 + ((i * 7) % 4), i); shrub(B.leaf, 21.5 + (i % 2), 0.4, -14 + i * 3.6, 1.8, i); }
  // the separate garage across the street at 501 NE 29th Street, at the size and place on the filed drawings (map only)
  if (site) { const gz = rrect(49.1, 27.7, 2, 4, -118.5, -48.6), GH = 34.1; for (let y = 0; y < GH - 0.5; y += 3.41) { wall(B.copper, gz, y + 0.25, y + 2.95); wall(B.line, grow(gz, -0.35), y + 2.9, y + 3.65); } lid(B.deck, gz, GH); for (let i = 0; i < 8; i++) shrub(B.leaf, -139 + i * 6, GH, -37.5, 1.9, i); }
  return assemble(B, M, skyward(H));
}

/* Aria Reserve, north tower (Arquitectonica). A calm slab of pale rounded balcony bands, with one gesture: a line of
 * white lights that zigzags from roof to garden, one lit piece per floor. */
export function createAriaReserve({ night = false } = {}) {
  const N = 62, H = 204.6, F = H / N, W = 54, D = 27, M = {
    ...common(night), glass: glazing(night, { top: '#143049', bottom: '#5f93b8', mullion: '#1b3044', seed: 51 }, { roughness: 0.12, envMapIntensity: 1.3 }),
    band: std({ color: 0x9fb6c8, metalness: 0.35, roughness: 0.36, envMapIntensity: 1.1 }), soffit: std({ color: 0x66788a, roughness: 0.8 }),
    light: std({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: night ? 2.6 : 1.5, roughness: 0.4 }),
  };
  const B = { glass: nb(), band: nb(), soffit: nb(), rail: nb(), light: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), pool: nb(), roof: nb() };
  const P = rrect(W, D, 4.6, 6), G = grow(P, -2.7), edge = bullnose(0.95, 0.55);
  // u across the front (0 left, 1 right) and v up, read off the rendering of the north tower
  const path = new THREE.CatmullRomCurve3([[0.26, 0], [0.18, 0.09], [0.24, 0.19], [0.5, 0.31], [0.76, 0.41], [0.66, 0.445], [0.2, 0.475], [0.16, 0.53], [0.4, 0.68], [0.76, 0.84], [0.7, 0.9], [0.3, 1]].map(([u, v]) => new THREE.Vector3(u, v, 0)), false, 'centripetal').getPoints(900);
  const at = (v) => path.reduce((b, p) => (Math.abs(p.y - v) < Math.abs(b.y - v) ? p : b)).x;
  wall(B.glass, G, 0, H, { tileH: F * 8, tileW: 24 }); wall(B.glow, grow(P, -4), 0.2, F * 1.6);
  for (let f = 1; f <= N; f++) {
    const y = f * F - 0.35; sweep(B.band, P, y, edge); ring(B.soffit, G, grow(P, -0.45), y + 0.02, false);
    if (f < N) { ring(B.band, G, grow(P, -0.3), y + 0.93, true); wall(B.rail, grow(P, -0.35), y + 0.93, y + 1.95);
      const v0 = at((f - 0.5) / N), v1 = at((f + 0.5) / N), x = ((v0 + v1) / 2 - 0.5) * (W - 6), w = Math.max(2.1, Math.abs(v1 - v0) * (W - 6) + 0.5);
      for (const s of [1, -1]) box(B.light, x * s, y - 0.08, s * (D / 2 - 0.15), w, 1.45, 0.9); }
  }
  lid(B.roof, grow(P, -0.5), H + 0.5); wall(B.rail, grow(P, -0.6), H + 0.5, H + 2.2); box(B.roof, 0, H + 0.4, -2, 24, 4.2, 10); box(B.pool, 14, H + 0.55, 7, 16, 0.25, 4);
  box(B.deck, 0, 0, 2, 96, 0.6, 74); wall(B.glass, grow(rrect(76, 22, 6, 5, 0, -22), -1.5), 0, 9.5, { tileH: 40, tileW: 24 }); 
  for (const y of [4.6, 9.4]) { const q = rrect(76, 22, 6, 5, 0, -22); sweep(B.band, q, y, edge); lid(B.deck, grow(q, -0.4), y + 0.93); }
  box(B.pool, 6, 0.6, 27, 38, 0.3, 9);
  for (let i = 0; i < 24; i++) { palm(B.leaf, B.trunk, -46 + i * 4, 0.5, 35 + (i % 3) * 1.4, 8 + ((i * 5) % 4), i); if (i % 2) shrub(B.leaf, -46 + i * 4, 0.5, 19, 2, i); }
  return assemble(B, M, skyward(H));
}

/* Casa Bella (Arquitectonica). Square glass wrapped in deep balconies whose edge flows in and out; the crests drift
 * sideways from floor to floor, so together they read as long folds running diagonally up the tower. */
export function createCasaBella({ night = false } = {}) {
  const N = 56, H = 187, F = H / N, W = 40, D = 31, M = {
    ...common(night), glass: glazing(night, { top: '#1d2a36', bottom: '#7f9db2', mullion: '#2c3036', seed: 61 }, { roughness: 0.14 }),
    band: std({ color: 0xe9dccf, metalness: 0.02, roughness: 0.6 }), soffit: std({ color: 0xc2a692, roughness: 0.85 }),
  };
  M.rail = std({ color: 0xa9cbe6, metalness: 0.35, roughness: 0.08, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.5 });
  const B = { glass: nb(), band: nb(), soffit: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), pool: nb(), roof: nb() };
  // evenly spaced points round a rounded rectangle
  const src = rrect(W - 5, D - 5, 4, 8), base: Pt[] = []; { const L = src.map((p, i) => { const q = src[(i + 1) % src.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]); }), T = L.reduce((a, b) => a + b, 0), n = 104; let i = 0, acc = 0; for (let k = 0; k < n; k++) { const s = (k / n) * T; while (acc + L[i] < s) acc += L[i++]; const t = (s - acc) / L[i], p = src[i], q = src[(i + 1) % src.length]; base.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }
  const n0 = normals(base), floor = (f) => base.map((p, i) => { const s = (i / base.length) * Math.PI * 2, h = f / N; const d = 2.6 + 1.75 * Math.sin(7 * s + h * 8.5) * (0.78 + 0.22 * Math.sin(2 * s - h * 5)) + 0.8 * Math.sin(3 * s - h * 9 + 1); return [p[0] + n0[i][0] * d, p[1] + n0[i][1] * d] as Pt; });
  const G = rrect(W - 7, D - 7, 1.2, 3);
  wall(B.glass, G, 0, H, { tileH: F * 8, tileW: 22 });
  const lip: Pt[] = [[-0.35, 0], [0, 0.14], [0.02, 0.84], [-0.3, 0.95]], POD = 4;
  for (let f = POD; f <= N; f++) { const P = floor(f), y = f * F - 0.4, k = base.map((p) => [p[0] * 0.8, p[1] * 0.8] as Pt); sweep(B.band, P, y, lip); ring(B.soffit, k, grow(P, -0.33), y + 0.01, false); ring(B.band, k, grow(P, -0.28), y + 0.94, true); if (f < N) wall(B.rail, grow(P, -0.22), y + 0.94, y + 1.75); }
  lid(B.roof, grow(floor(N), -0.4), H + 0.35); const cr = rrect(20, 13, 3, 4); wall(B.glass, cr, H + 0.3, H + 5, { tileH: 40 }); sweep(B.band, grow(cr, 1.4), H + 5, lip); lid(B.roof, grow(cr, 1.1), H + 5.7); box(B.pool, 0, H + 0.4, 11, 18, 0.25, 3.6);
  // garage and lobby base, edged with the same wave
  const pod = rrect(58, 46, 5, 8, 0, -3), pe = pod; for (let f = 0; f < POD; f++) { wall(f ? B.soffit : B.glow, grow(pe, -2.2), f * F, f * F + F); sweep(B.band, pe, f * F + F - 0.7, bullnose(1.3, 0.5)); } lid(B.deck, grow(pe, -0.4), POD * F + 0.55); box(B.pool, 20, POD * F + 0.6, 14, 9, 0.25, 9);
  for (let i = 0; i < 8; i++) { palm(B.leaf, B.trunk, -24 + i * 6.6, POD * F + 0.5, 17.8, 4 + (i % 3), i); palm(B.leaf, B.trunk, -26 + i * 7.4, 0, 25, 8 + (i % 3), i + 9); }
  return assemble(B, M, skyward(H));
}

/* Delano Residences Miami (Carlos Ott with Cube 3): "slim, canoe-shaped", its layers of glass "gently peeled away from
 * the top". Two mirrored glass shells meet along bright metal seams; near the top both draw in and end as separate
 * blades, the rear one taller. Terraces are cut as vertical strips beside the seams. */
export function createDelano({ night = false } = {}) {
  const H = 300, F = H / 90, A = 25, D = 18.5, TOP = { back: H, front: H * 0.95 }, M = {
    ...common(night), glass: sheet(night, { top: '#6f93ab', bottom: '#a9c2cd', bays: 10, seed: 71, line: 'rgba(30,50,66,.42)', lineH: 0.07 }, { metalness: 0.68, roughness: 0.08, side: THREE.DoubleSide }),
    crown: std({ color: 0xa9c6d6, metalness: 0.7, roughness: 0.08, transparent: true, opacity: 0.78, envMapIntensity: 1.6, side: THREE.DoubleSide, depthWrite: false }),
    metal: std({ color: 0xdfe4e6, metalness: 0.8, roughness: 0.2, envMapIntensity: 1.5 }), slab: std({ color: 0xe6e6e1, roughness: 0.55 }), dark: std({ color: 0x3f5868, metalness: 0.6, roughness: 0.2 }), fascia: std({ color: 0xb4c6d0, metalness: 0.5, roughness: 0.25 }), frame: std({ color: 0x4a4038, metalness: 0.8, roughness: 0.28 }), stone: std({ color: 0xd9d3c7, roughness: 0.75 }),
  };
  const B = { glass: nb(), crown: nb(), metal: nb(), slab: nb(), dark: nb(), fascia: nb(), frame: nb(), stone: nb(), rail: nb(), glow: nb(), leaf: nb(), trunk: nb(), deck: nb(), pool: nb(), roof: nb() };
  const ease = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
  const S0 = H * 0.7, along = (y) => (1 - 0.52 * ease((y - S0) / (H * 0.25))) * (0.9 + 0.1 * ease(y / (H * 0.45))), deep = (y) => (1 - 0.72 * ease((y - S0) / (H * 0.27))) * (0.93 + 0.07 * ease(y / (H * 0.35)));
  // the seam slides toward one end as it rises, which gives the flame its lean
  const drift = (y) => -6 * ease((y - S0) / (H * 0.26));
  const pt = (t, y, s) => { const x = Math.sin(t * Math.PI / 2), c = Math.pow(Math.max(0, 1 - Math.abs(t) ** 2.6), 0.62); const k = Math.max(0, (y - H * 0.9) / (H * 0.1)); return [x * A * along(y) + drift(y), y - t * 7 * k * k, s * (c * D * deep(y) + 0.35)] as any; };
  const nrm = (t, y, s) => { const e = 0.01, a = new THREE.Vector3(...pt(Math.max(-1, t - e), y, s)), b = new THREE.Vector3(...pt(Math.min(1, t + e), y, s)), c = new THREE.Vector3(...pt(t, y - 0.5, s)), d = new THREE.Vector3(...pt(t, y + 0.5, s)); const n = b.sub(a).cross(d.sub(c)).normalize(); if (n.z * s < 0) n.negate(); return [n.x, n.y, n.z] as any; };
  const T = Array.from({ length: 25 }, (_, i) => -1 + i / 12), strips = [[-0.62, -0.42], [0.42, 0.62]];
  const POD = 5 * F, inStrip = (t) => strips.some(([a, b]) => t > a && t < b);
  const surf = (buf, y0, y1, ts, s, dy = F * 2) => { for (let y = y0; y < y1 - 0.01; y += dy) { const Y = Math.min(y1, y + dy); for (let i = 0; i + 1 < ts.length; i++) { const a = ts[i], b = ts[i + 1], U = (t) => t * 1.6; quad(buf, pt(a, y, s), pt(b, y, s), pt(b, Y, s), pt(a, Y, s), nrm(a, y, s), nrm(b, y, s), nrm(b, Y, s), nrm(a, Y, s), [U(a), y / (F * 8)], [U(b), y / (F * 8)], [U(b), Y / (F * 8)], [U(a), Y / (F * 8)]); } } };
  const TS = [...new Set([...T, ...strips.flat()].map((t) => +t.toFixed(4)))].concat([-0.97, 0.97]).sort((a, b) => a - b);
  const cut0 = POD + F * 2, cut1 = H * 0.862;
  for (const [s, top] of [[1, TOP.front], [-1, TOP.back]] as any) {
    const solid = H * 0.89;
    // body, leaving the terrace strips open
    for (let i = 0; i + 1 < TS.length; i++) { const pair = [TS[i], TS[i + 1]]; if (inStrip((TS[i] + TS[i + 1]) / 2)) { surf(B.glass, POD, cut0, pair, s); surf(B.glass, cut1, solid, pair, s); } else surf(B.glass, POD, solid, pair, s); }
    for (const [a, b] of strips) {
      const sh = (p) => [p[0] * 0.92, p[1], p[2] * 0.8] as any;
      for (let y = cut0; y < cut1; y += F) { const Y = y + F; quad(B.dark, sh(pt(a, y, s)), sh(pt(b, y, s)), sh(pt(b, Y, s)), sh(pt(a, Y, s)), nrm(a, y, s), nrm(b, y, s), nrm(b, Y, s), nrm(a, Y, s)); const p = pt(a, y, s), q = pt(b, y, s), pi = sh(p), qi = sh(q), up = [0, 1, 0] as any, dn = [0, -1, 0] as any, lift = (v, h) => [v[0], v[1] + h, v[2]] as any; const o = nrm((a + b) / 2, y, s);
        quad(B.fascia, lift(pi, 0.4), lift(qi, 0.4), lift(q, 0.4), lift(p, 0.4), up, up, up, up); quad(B.fascia, pi, qi, q, p, dn, dn, dn, dn); quad(B.fascia, p, q, lift(q, 0.5), lift(p, 0.5), o, o, o, o); }
    }
    // crown blade: clear glass, a metal outline, and on the tall blade an open window high up
    const cy = solid, blade = TS.filter((t) => Math.abs(t) <= 0.88), hole = s < 0 ? [H * 0.93, H * 0.962] : null;
    if (hole) { surf(B.crown, cy, hole[0], blade, s); surf(B.crown, hole[1], top, blade, s); surf(B.crown, hole[0], hole[1], blade.filter((t) => t <= -0.6), s); surf(B.crown, hole[0], hole[1], blade.filter((t) => t >= 0.6), s); for (const y of hole) for (let i = 0; i + 1 < blade.length; i++) if (blade[i] >= -0.61 && blade[i + 1] <= 0.61) beam(B.metal, pt(blade[i], y, s), pt(blade[i + 1], y, s), 0.5, 0.5, [0, 1, 0]); }
    else surf(B.crown, cy, top, blade, s);
    for (let i = 0; i + 1 < blade.length; i++) beam(B.metal, pt(blade[i], top, s), pt(blade[i + 1], top, s), 0.7, 0.8, [0, 1, 0]);
    for (const t of [-0.88, 0.88]) for (let y = cy - F * 3; y < top - 0.01; y += F) beam(B.metal, pt(t, y, s), pt(t, Math.min(top, y + F), s), 0.6, 0.7);
    for (const t of [-0.35, 0, 0.35]) for (let y = cy; y < top - 0.01; y += F) if (!hole || y < hole[0] - 1 || y > hole[1] - 1) beam(B.metal, pt(t, y, s), pt(t, Math.min(top, y + F), s), 0.18, 0.18);
  }
  // the bright seams where the two shells meet, bow and stern
  for (const e of [-1, 1]) { let p = null; for (let y = POD; y <= H * 0.93; y += F) { const q = [e * A * along(y) + drift(y) + e * 0.1, y, 0]; if (p) { beam(B.metal, p, q as any, 1.1, 1.3); for (const s of [1, -1]) beam(B.frame, [p[0] - e * 0.5, p[1], s * 1.5], [q[0] - e * 0.5, q[1], s * 1.5], 0.9, 1.6); } p = q as any; } }
  // roof between the blades
  { const y = H * 0.89, r = ccw([...TS.map((t) => { const p = pt(t, y, 1); return [p[0], p[2]] as Pt; }), ...[...TS].reverse().map((t) => { const p = pt(t, y, -1); return [p[0], p[2]] as Pt; })]); lid(B.roof, r, y - 0.2); }
  // stone and glass base, pool deck
  const pod = rrect(53, 41, 3, 4); wall(B.stone, pod, F * 1.6, POD); wall(B.glow, grow(pod, -2), 0, F * 1.6); sweep(B.metal, grow(pod, 0.6), F * 1.5, bullnose(0.8, 0.5)); sweep(B.metal, grow(pod, 0.3), POD, bullnose(0.8, 0.5)); lid(B.deck, pod, POD + 0.6);
  for (let i = 0; i < 24; i++) { const x = -23.4 + (i % 12) * 4.25, z = i < 12 ? 20.6 : -20.6; beam(B.metal, [x, F * 1.9, z], [x, POD - 0.4, z], 0.5, 0.5); }
  box(B.pool, 12, POD + 0.6, 18.6, 20, 0.25, 3); for (let i = 0; i < 9; i++) { palm(B.leaf, B.trunk, -24 + i * 6, POD + 0.5, 19.6, 4.5 + (i % 3), i); palm(B.leaf, B.trunk, -26 + i * 6.5, 0, 24, 8.5 + (i % 3), i + 5); }
  return assemble(B, M, skyward(H));
}
