// @ts-nocheck
// Nineteenth batch of hand-built towers: Ponce Park, Seventeen Gables, Parkside Brickell, Bay Harbor Towers and 9900 West.
// Worked out from the developers' published renderings and the county's lot lines; sides no picture shows are our reading.
// Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { rrect, grow, wall, lid, sweep, beam, box, palm, assemble, ccw, type Pt, type Buf } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { flatEdge, greens } from './heroBatch3';
import { buffers } from './heroBatch5';

/** One side of a building, walked from a to b: put a block t metres along it, w wide, its middle q metres proud, d thick. */
const side = (a: Pt, b: Pt) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L;
  return { L, nx: -dz, nz: dx, put: (buf: Buf, t: number, y: number, w: number, h: number, q: number, d: number) => { const x = a[0] + dx * t - dz * q, z = a[1] + dz * t + dx * q; beam(buf, [x, y, z], [x, y + h, z], w, d, [dx, 0, dz]); } };
};
const sides = (P: Pt[]) => P.map((a, i) => side(a, P[(i + 1) % P.length]));
/** A round-headed opening drawn as a slim panel: a rectangle and a half disc. */
const arch = (B: Buf, s, t: number, y: number, w: number, h: number, q: number, lite: boolean) => { const n = lite ? 2 : 4, r = w / 2; s.put(B, t, y, w, h - r, q, 0.2); for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * (Math.PI / 2); s.put(B, t, y + h - r + (i * r) / n, w * Math.cos(a), r / n, q, 0.2); } };

/* Ponce Park, Coral Gables (Zyscovich). A cream Mediterranean block that bends round its plaza: two wings of tall windows and loggias under deep
 * brown eaves, dark iron balconies either side of a central bay that rises into an open lantern tower with a dome, and an arcaded stone base.
 * Front (+z) is University Drive and Ponce Circle, to the south-east; north-east at +x. */
export function createPoncePark({ night = false, lite = false } = {}) {
  const Y0 = 9, N = 8, F = 3.45, TOP = Y0 + N * F, PH = TOP + 5, H = 60, M = {
    ...common(night), glass: glazing(night, { top: '#5f6a70', bottom: '#b9ad97', mullion: '#4a3f36', seed: 1111 }), clip: std({ color: 0x3a3029, roughness: 0.6 }), cream: std({ color: 0xe9e1d3, roughness: 0.8 }), stone: std({ color: 0xd6c7ae, roughness: 0.9 }), eave: std({ color: 0x6b4630, roughness: 0.75 }), tile: std({ color: 0x8c5a41, roughness: 0.85 }), dome: std({ color: 0x7d5a42, roughness: 0.6 }),
  };
  const B = buffers('clip', 'cream', 'stone', 'eave', 'tile', 'dome');
  const P = ccw([[-42, 10.5], [-15, 17.5], [15, 17.5], [42, 10.5], [39, -7], [18, -17], [-18, -17], [-39, -7]] as Pt[]); wall(B.glass, grow(P, -1.1), 0, TOP, { tileW: 8, tileH: F * 8, v0: Y0 });
  for (const s of sides(P)) {
    const mid = s.nz > 0.99, m = mid ? 7 : Math.max(3, Math.round(s.L / 4.4)), w = s.L / m;
    for (let i = 0; i <= m; i++) { const e = i === 0 || i === m, p = e ? 2.1 : 1.15; s.put(B.cream, e ? (i ? s.L - 0.9 : 0.9) : i * w, Y0, p, TOP - Y0, -0.4, 1.3); s.put(B.stone, i * w, 0, p + 0.3, Y0, -0.2, 1.7); }
    // upper two floors read as one tall window, so their floor line is left out
    for (let f = 0; f <= N; f++) if (f !== N - 1) s.put(B.cream, s.L / 2, Y0 + f * F - 0.5, s.L, f === 0 || f === N - 2 ? 1 : 0.75, f === 0 || f === N - 2 ? -0.05 : -0.75, 1.1);
    s.put(B.stone, s.L / 2, 4.3, s.L, 0.9, -0.1, 1.5); s.put(B.cream, s.L / 2, TOP - 0.6, s.L, 1.1, -0.2, 1.4);
    for (let i = 0; i < m; i++) { const t = (i + 0.5) * w, iron = mid ? i !== 3 : i % 3 === 1; if (!lite) arch(B.glow, s, t, 0, w - 2.2, 4.1, 0.45, lite);
      for (let f = 0; f < N; f += lite ? 2 : 1) { if (iron) { s.put(B.clip, t, Y0 + f * F + 0.25, w - 1.1, 1, mid ? 0.15 : -0.2, 0.12); if (mid && f > N - 3) s.put(B.clip, t, Y0 + f * F + F - 0.8, w - 1.1, 0.4, 0.15, 0.2); } else if (!lite) s.put(B.clip, t, Y0 + f * F + 0.2, 0.22, F, -0.75, 0.2); }
      if (!lite && iron) for (const f of [0, 2, N - 2]) s.put(B.leaf, t, Y0 + f * F - 0.35, w - 1.4, 0.7, 0.25, 0.7); }
  }
  // brown eaves on brackets, broken in the middle; tile roofs, pergolas and the arched penthouse
  const eave = (Q: Pt[], y: number, out: number) => { sweep(B.eave, Q, y, [[-0.4, -0.2], [out, 0.35], [out, 0.75]]); sweep(B.tile, Q, y + 0.75, [[out, 0], [-2.6, 1.35]]); if (!lite) for (const s of sides(Q)) { const n = Math.round(s.L / 1.5); for (let i = 0; i < n; i++) s.put(B.eave, ((i + 0.5) * s.L) / n, y - 0.25, 0.28, 0.5, out * 0.5, out); } };
  eave(P, TOP + 0.5, 1.7); lid(B.deck, grow(P, -2.4), TOP + 1.7);
  const R = rrect(31, 21, 0.1, 1, 0, 1.5); wall(B.cream, R, TOP + 1, PH + 1.6); eave(R, PH + 1.7, 1.5); lid(B.roof, grow(R, -2.5), PH + 3.6); for (const s of sides(R)) { const m = Math.round(s.L / 2.6); for (let i = 0; i < m; i++) arch(B.glow, s, ((i + 0.5) * s.L) / m, TOP + 2.4, 1.6, 3.6, 0.02, lite); }
  for (const e of [-1, 1]) { for (let i = 0; i < (lite ? 5 : 13); i++) box(B.eave, e * (19.5 + i * (lite ? 3.6 : 1.4)), TOP + 5, 3.6 - i * 0.12, 0.2, 0.3, 9); for (const z of [-1, 7.6]) { box(B.eave, e * 28, TOP + 4.7, z, 18, 0.35, 0.35); for (const x of [20, 28, 36]) box(B.cream, e * x, TOP + 1, z, 0.7, 3.8, 0.7); } }
  greens(B, [[-38, 8], [-33, 9.4], [-26, 11], [-20, 12.6], [20, 12.6], [26, 11], [33, 9.4], [38, 8], [-30, -7], [30, -7]], TOP + 1.7, 0.8, true);
  // the central bay and its lantern: a square room, an open octagon, a dome and a finial
  box(B.cream, -3.5, Y0, 17.8, 1.7, TOP - Y0 + 3, 1.6); box(B.cream, 3.5, Y0, 17.8, 1.7, TOP - Y0 + 3, 1.6); box(B.cream, 0, TOP - 0.4, 14, 8.7, 4.2, 8.8); box(B.stone, 0, TOP + 3.6, 14, 9.6, 0.7, 9.6);
  const y1 = TOP + 4.3, T = rrect(7.2, 7.2, 0.1, 1, 0, 14); wall(B.cream, T, y1, y1 + 6); for (const s of sides(T)) arch(B.glow, s, s.L / 2, y1 + 0.7, 3.2, 4.4, 0.03, lite); box(B.stone, 0, y1 + 6, 14, 8.2, 0.6, 8.2);
  const oct = (r: number): Pt[] => ccw(Array.from({ length: 8 }, (_, i) => [Math.cos(((i + 0.5) * Math.PI) / 4) * r, 14 + Math.sin(((i + 0.5) * Math.PI) / 4) * r] as Pt)), y2 = y1 + 6.6; for (const [x, z] of oct(2.6)) box(B.cream, x, y2, z, 0.75, 5.2, 0.75); wall(B.glow, oct(1.2), y2, y2 + 5); lid(B.stone, oct(3.2), y2 + 5.8); sweep(B.stone, oct(3.2), y2 + 5.1, flatEdge(0.7)); for (const [x, z] of [[-3.4, 10.6], [3.4, 10.6], [-3.4, 17.4], [3.4, 17.4]]) box(B.stone, x, y2, z, 0.5, 1.6, 0.5);
  wall(B.cream, oct(2), y2 + 5.8, y2 + 8.4); for (let i = 0; i < 5; i++) { const a = (i * Math.PI) / 10, b = ((i + 1) * Math.PI) / 10; sweep(B.dome, oct(0.01), y2 + 8.4, [[2.3 * Math.cos(a), 2.5 * Math.sin(a)], [2.3 * Math.cos(b), 2.5 * Math.sin(b)]]); } box(B.dome, 0, y2 + 10.8, 14, 0.18, H - y2 - 10.8, 0.18);
  // plaza, fountain and palms
  const Q = ccw([[-50, 13], [-36, 21], [29, 21], [41, 17], [53, 8], [44, -9], [18, -19.5], [-22, -30], [-38, -18]] as Pt[]); lid(B.stone, Q, 0.25); box(B.pool, 0, 0.2, 25, 7, 0.5, 5); greens(B, [...Array.from({ length: 11 }, (_, i) => [-42 + i * 8.4, 24 - Math.abs(i - 5) * 0.8] as Pt)], 0, 1.3, true); if (!lite) for (let i = 0; i < 9; i++) palm(B.leaf, B.trunk, -34 + i * 8.5, 0, 26 - Math.abs(i - 4), 8.5 + (i % 3), i); return assemble(B, M, skyward(H));
}

/* Seventeen Gables, Douglas Avenue (Asprea Studio). A taupe classical block round a courtyard: a notched corner of stacked dark-framed glass, rows
 * of black iron balconies, a stone line above the fifth floor and a moulded cornice, over tall shop windows with one big arch on the side
 * street. Front (+z) is Douglas Avenue, to the west; south at +x, the side street at -x. */
export function createSeventeenGables({ night = false, lite = false } = {}) {
  const Y0 = 6.2, N = 7, F = 3.3, TOP = Y0 + N * F, H = TOP + 2.6, W = 68, D = 47, M = {
    ...common(night), glass: glazing(night, { top: '#4d565c', bottom: '#a8a193', mullion: '#1f2022', seed: 1121 }), clip: std({ color: 0x2c2c2e, roughness: 0.55, metalness: 0.2, transparent: true, opacity: 0.68 }), taupe: std({ color: 0xcdbfae, roughness: 0.85 }), pale: std({ color: 0xe0d5c6, roughness: 0.8 }), green: std({ color: 0x4e7434, roughness: 0.95 }), brick: std({ color: 0xa8674e, roughness: 0.9 }),
  };
  const B = buffers('clip', 'taupe', 'pale', 'green', 'brick'), X = W / 2, Z = D / 2, c = 5;
  // outline with a stepped notch at the street corner; the far end of the side street is two floors lower
  const P = ccw([[-X + c, Z], [X, Z], [X, -Z + 14], [-X, -Z + 14], [-X, Z - c], [-X + 1.8, Z - c], [-X + 1.8, Z - 1.8], [-X + c, Z - 1.8]] as Pt[]), LOW = TOP - 2 * F, wings: [Pt[], number][] = [[ccw([[-X + c, Z], [X, Z], [X, 9], [-X + 17, 9], [-X + 17, -Z + 13], [-X, -Z + 13], [-X, Z - c], [-X + 1.8, Z - c], [-X + 1.8, Z - 1.8], [-X + c, Z - 1.8]] as Pt[]), TOP], [rrect(17, 13, 0.05, 1, -X + 8.5, -Z + 6.5), LOW], [rrect(16, 32, 0.05, 1, X - 8, -7.4), TOP]];
  for (const [Q, top] of wings) { wall(B.taupe, Q, Y0 - 0.3, top + 1.3); wall(B.glow, grow(Q, -0.6), 0, Y0 - 0.4); lid(B.deck, Q, top + 0.4); sweep(B.pale, Q, top + 0.7, [[0, -0.5], [0.35, -0.2], [0.7, 0.35], [0.7, 0.7], [0, 0.75]]); sweep(B.pale, Q, Y0 - 0.9, [[0, 0], [0.45, 0.2], [0.45, 0.9], [0, 1]]); if (top === TOP) sweep(B.pale, Q, Y0 + 4 * F - 0.4, [[0, 0], [0.35, 0.15], [0.35, 0.6], [0, 0.7]]);
    const n = Math.round((top - Y0) / F);
    for (const s of sides(Q)) { if (s.L < 8) { if (s.L > 2) { s.put(B.glass, s.L / 2, 0.4, s.L - 1, top - 0.6, 0.02, 0.16); for (let f = 0; f <= n; f++) s.put(B.taupe, s.L / 2, Y0 + f * F - 0.55, s.L, 0.7, 0.06, 0.2); s.put(B.clip, s.L / 2, Y0, 0.16, top - Y0, 0.12, 0.12); } continue; }
      const m = Math.max(2, Math.round(s.L / 5.1)), w = s.L / m; for (let i = 0; i <= m; i++) { s.put(B.taupe, Math.min(s.L - 0.7, Math.max(0.7, i * w)), 0, 1.4, Y0, -0.1, 1); if (i && i < m && !lite) s.put(B.pale, i * w, Y0, 0.5, top - Y0, 0.06, 0.16); }
      for (let i = 0; i < m; i++) { const t = (i + 0.5) * w; s.put(B.brick, t, 0, w - 1.6, 0.7, -0.25, 0.3); for (const y of [2, 3.6]) s.put(B.clip, t, y, w - 1.4, 0.1, -0.5, 0.14);
        for (let f = 0; f < n; f++) { const y = Y0 + f * F, big = (i + 1) % 3 !== 0; s.put(B.glass, t, y + 0.25, big ? 2.9 : 1.5, 2.45, 0.03, 0.14); if (big && (!lite || f % 2 === 0)) { s.put(B.pale, t, y - 0.12, 3.7, 0.24, 0.75, 1.5); s.put(B.clip, t, y + 0.12, 3.7, 1, 1.42, 0.09); if (!lite) for (const o of [-1.8, 1.8]) s.put(B.clip, t + o, y + 0.12, 0.09, 1, 0.75, 1.4); } else if (!big) s.put(B.clip, t, y + 0.2, 1.6, 0.9, 0.16, 0.08); } } } }
  // ivy round the big arch on the side street, near the corner
  const s = side([-X, -Z + 13], [-X, Z - c]), t0 = s.L - 5, u = s.nx < 0 ? s : side([-X, Z - c], [-X, -Z + 13]), t = s.nx < 0 ? t0 : 5; u.put(B.green, t, 0, 7.4, Y0 - 0.9, 0.5, 0.5); arch(B.pale, u, t, 0, 5, 5.2, 0.72, lite); arch(B.glow, u, t, 0, 3.7, 4.5, 0.86, lite);
  box(B.pool, 5, 5, -5, 9, 0.3, 14); lid(B.deck, rrect(38, 32, 0.1, 1, 1, -7.4), 5); wall(B.taupe, rrect(38, 32, 0.1, 1, 1, -7.4), 0, 5); greens(B, [[-10, 4], [-10, -8], [-8, -19], [14, 4], [15, -8], [14, -19]], 5, 1.1, true); box(B.taupe, 6, TOP + 0.4, 16, 12, H - TOP - 0.4, 7); box(B.taupe, -27, TOP + 0.4, 4, 7, H - TOP - 0.4, 9);
  greens(B, [...Array.from({ length: 11 }, (_, i) => [-28 + i * 6, Z + 4.6] as Pt), ...Array.from({ length: 7 }, (_, i) => [-X - 4.6, 17 - i * 6] as Pt)], 1.4, 1.35, true); if (!lite) for (let i = 0; i < 18; i++) box(B.trunk, i < 11 ? -28 + i * 6 : -X - 4.6, 0, i < 11 ? Z + 4.6 : 17 - (i - 11) * 6, 0.28, 2.6, 0.28); return assemble(B, M, skyward(H));
}

/* Parkside Brickell (Kobi Karp). White frames two floors high, slipped half a bay against the pair above, hold clear balconies and taupe slatted
 * panels; the corner stands a little taller under its own hood, and the roof ends in open planted frames. Front (+z) is SW 2nd Avenue, to the
 * north-west; south-west at +x. A narrow wing runs back to SW 1st Avenue. */
export function createParkside({ night = false, lite = false } = {}) {
  const Y0 = 5, N = 7, F = 3.25, TOP = Y0 + N * F, H = TOP + 5.4, M = {
    ...common(night), glass: glazing(night, { top: '#6f7f88', bottom: '#cfc3ae', mullion: '#e9e6e0', seed: 1131 }), clip: std({ color: 0xcfe0e6, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.4 }), white: std({ color: 0xf7f5f1, roughness: 0.6 }), warm: std({ color: 0xe8e0d4, roughness: 0.75 }), slat: std({ color: 0x8a7361, roughness: 0.75 }),
  };
  const B = buffers('clip', 'white', 'warm', 'slat');
  const P = ccw([[-21, 20.5], [21, 20.5], [21, -20], [-7.8, -20], [-7.8, -65], [-21, -65]] as Pt[]), G = grow(P, -1.9); wall(B.glass, G, Y0, TOP, { tileW: 9, tileH: F * 8, v0: Y0 }); wall(B.glow, grow(P, -2.4), 0, Y0 - 0.4); lid(B.deck, P, TOP + 0.3); lid(B.warm, P, Y0 - 0.5, false);
  for (const s of sides(P)) { const m = Math.max(2, Math.round(s.L / 6.6)), w = s.L / m;
    for (let f = 0; f <= N; f++) { const y = Y0 + f * F, thick = f % 2 === 1 || f === N; s.put(B.white, s.L / 2, y - 0.3, s.L, thick ? 0.6 : 0.36, thick ? -0.8 : -1, thick ? 2.1 : 1.7); if (f < N) s.put(B.clip, s.L / 2, y + 0.15, s.L - 0.4, 1, 0.02, 0.07); }
    // uprights slip by half a bay at every second floor
    for (let r = 0; r * 2 - 1 < N; r++) { const a = Math.max(0, r * 2 - 1), b = Math.min(N, r * 2 + 1), o = r % 2 ? 0.5 : 0; for (let i = 0; i <= m; i++) { const t = (i + o) * w; if (t > s.L + 0.1) continue; const e = Math.min(s.L - 0.25, Math.max(0.25, t)); s.put(B.white, e, Y0 + a * F, 0.5, (b - a) * F, -0.75, 2.2); if (t + 1.6 < s.L && (!lite || i % 2 === 0)) { s.put(B.slat, t + 1.55, Y0 + a * F + 0.2, 2.3, (b - a) * F - 0.4, -1.5, 0.35); if (!lite) for (let j = 0; j < 4; j++) s.put(B.warm, t + 0.75 + j * 0.52, Y0 + a * F + 0.2, 0.12, (b - a) * F - 0.4, -1.28, 0.16); } } s.put(B.white, 0.25, Y0 + a * F, 0.5, (b - a) * F, -0.75, 2.2); s.put(B.white, s.L - 0.25, Y0 + a * F, 0.5, (b - a) * F, -0.75, 2.2); }
    for (let i = 0; i <= m; i++) s.put(B.white, Math.min(s.L - 0.4, Math.max(0.4, i * w)), 0, 0.8, Y0, -0.7, 0.8);
    // open frames at the roof edge, planted
    if (s.L > 25) { const big = Math.max(2, Math.round(s.L / 13)), v = s.L / big; for (let i = 0; i <= big; i++) s.put(B.white, Math.min(s.L - 0.3, Math.max(0.3, i * v)), TOP, 0.55, 3.4, -1.7, 4); s.put(B.white, s.L / 2, TOP + 3.2, s.L, 0.45, -0.2, 0.9); s.put(B.white, s.L / 2, TOP + 3.2, s.L, 0.45, -3.4, 0.6); if (!lite) for (let i = 0; i < s.L / 1.2; i++) s.put(B.white, i * 1.2 + 0.5, TOP + 3.3, 0.14, 0.25, -1.8, 3); s.put(B.clip, s.L / 2, TOP + 0.4, s.L - 1, 1, -0.2, 0.07); s.put(B.leaf, s.L / 2, TOP + 2.9, s.L - 2, 0.5, -0.3, 0.7); for (let i = 0; i < big; i++) s.put(B.leaf, (i + 0.4) * v, TOP + 0.5, v * 0.5, 1.3, -1.4, 1); } }
  // the corner block: solid white, deep balconies wrapping it, a hood standing clear on top
  const x = 17.4, z = 17.6; wall(B.white, rrect(10, 9.6, 0.05, 1, x - 0.4, z - 0.2), 0, TOP + 3); box(B.white, x - 5.6, 0, z + 0.4, 0.8, H, 10.6); box(B.white, x - 0.2, H - 0.6, z + 0.6, 11.6, 0.65, 11); box(B.white, x + 5.3, TOP, z - 4.6, 0.8, H - TOP, 0.8);
  for (let f = 0; f <= N; f++) { const y = Y0 + f * F; box(B.white, x, y - 0.3, z + 0.3, 12, 0.5, 11.4); if (f < N) { box(B.clip, x + 0.2, y + 0.2, z + 5.9, 11, 1, 0.07); box(B.clip, x + 5.9, y + 0.2, z + 0.4, 0.07, 1, 11); box(B.glass, x - 1.6, y + 0.3, z + 4.65, 5, 2.4, 0.2); box(B.glass, x + 4.65, y + 0.3, z - 1, 0.2, 2.4, 5.4); if (f % 2 === 0) { box(B.slat, x + 2.9, y + 0.2, z + 4.7, 2.6, F - 0.5, 0.3); box(B.slat, x + 4.7, y + 0.2, z + 3, 0.3, F - 0.5, 2.6); } } } greens(B, [[x + 3, z + 4.4], [x + 4.4, z + 2], [x + 4, z - 2]], TOP + 0.4, 0.7, true);
  box(B.pool, -4, TOP + 0.3, 2, 9, 0.35, 18); box(B.warm, 9, TOP + 0.3, -12, 10, 3.2, 8); box(B.warm, -14.4, TOP + 0.3, -30, 6, 3.2, 12); greens(B, [[-12, 10], [-13, 2], [-12, -7], [4, 10], [5, 0], [-3, -13], [-14, -45], [-14, -56]], TOP + 0.3, 0.9, true);
  greens(B, [...Array.from({ length: 8 }, (_, i) => [-20 + i * 5.7, 25] as Pt)], 1.8, 1.1, true); greens(B, [[25, 14], [25, 4], [25, -7], [25, -17], [-24, 10], [-24, -5]], 0, 1.3, lite); if (!lite) for (let i = 0; i < 8; i++) box(B.trunk, -20 + i * 5.7, 0, 25, 0.25, 2.4, 0.25); return assemble(B, M, skyward(H));
}

/* Bay Harbor Towers (Kobi Karp). Two long pale blocks along the water, one a step behind the other, drawn in thin dark lines: every floor a slim
 * black-edged slab with a clear rail, and a sloped crown of dark marble with a garden on it. Front (+z) is the bay, to the east; north at +x. */
export function createBayHarborTowers({ night = false, lite = false } = {}) {
  const Y0 = 2.6, N = 7, F = 3.45, TOP = Y0 + N * F, H = TOP + 4, M = {
    ...common(night), glass: glazing(night, { top: '#8b8d8a', bottom: '#d3c1a6', mullion: '#2b2a2a', seed: 1141 }), clip: std({ color: 0xd3e2e8, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.4 }), dark: std({ color: 0x33312f, roughness: 0.5, metalness: 0.1 }), marble: std({ color: 0x2b2a2c, roughness: 0.28, metalness: 0.15 }), white: std({ color: 0xefebe4, roughness: 0.7 }), wood: std({ color: 0x9c7a58, roughness: 0.8 }),
  };
  const B = buffers('clip', 'dark', 'marble', 'white', 'wood');
  // body plans: the south block stands forward, a short link, then the north block set back along the seawall
  const blocks: [Pt[], number][] = [[ccw([[-41, 14], [-4, 14], [-4, 12], [3, 12], [3, -14], [-41, -14]] as Pt[]), TOP], [ccw([[3, 8], [12, 8], [12, 11.5], [39, 9], [39, -14], [3, -14]] as Pt[]), TOP - 1.2]];
  blocks.forEach(([P, top], k) => { const G = grow(P, -0.5), n = N; wall(B.glass, G, Y0, top, { tileW: 9, tileH: F * 8, v0: Y0 }); wall(B.dark, grow(P, -1.5), 0, Y0);
    const f1 = (top - Y0) / n; for (const s of sides(P)) { const water = s.nz > 0.8, m = Math.max(1, Math.round(s.L / 5.2)), w = s.L / m; if (s.L < 3) { s.put(B.white, s.L / 2, Y0, s.L, top - Y0, -0.3, 0.7); continue; }
      for (let i = 0; i <= m; i++) s.put(B.white, Math.min(s.L - 0.8, Math.max(0.8, i * w)), Y0, i % 2 ? 1.1 : 1.9, top - Y0, -0.3, 0.7);
      for (let f = 0; f < n; f++) { const y = Y0 + f * f1; s.put(B.dark, s.L / 2, y - 0.28, s.L + 0.3, 0.32, -0.2, 0.9);
        if (water) { if (s.L < 6) continue; const o = f % 2 ? 0.4 : 0, q = 2 + o; s.put(B.dark, s.L / 2, y - 0.28, s.L + (k ? 0 : 2.6), 0.32, q / 2, q); s.put(B.white, s.L / 2, y - 0.36, s.L + (k ? -0.4 : 2.2), 0.09, q / 2 - 0.1, q - 0.4); s.put(B.clip, s.L / 2, y + 0.05, s.L + (k ? 0 : 2.4), 1.05, q - 0.12, 0.06); }
        else if (s.L > 15) for (const t of s.nz < -0.8 ? [0.12, 0.38, 0.62, 0.88] : [0.14, 0.86]) { const l = s.nz < -0.8 ? 7 : 6; s.put(B.dark, s.L * t, y - 0.28, l, 0.32, 0.9, 1.8); s.put(B.clip, s.L * t, y + 0.05, l, 1.05, 1.72, 0.06); } } }
    // crown: marble leaning outward to a sharp edge, planting behind it
    const R = grow(P, 0.4); sweep(B.marble, R, top - 0.5, [[-0.4, 0], [1.9, 0.75], [1.9, 0.95], [-0.7, 1.9]]); lid(B.deck, grow(P, -0.3), top + 1.35); });
  greens(B, [[-39, 12.6], [-33, 12.8], [-27, 12.6], [-21, 12.8], [-14, 12.6], [-7, 12.4], [-1, 11], [-39, 4], [-39, -5], [-39, -12], [-28, -12], [-16, -12], [-4, -12]], TOP + 1.3, 1, lite); greens(B, [[6, 6.6], [14, 9.6], [20, 9.2], [26, 8.6], [32, 8], [37, 7.4], [37, 0], [37, -9], [26, -12], [14, -12]], TOP, 1, lite);
  box(B.dark, -30, TOP + 1.3, -2, 8, H - TOP - 1.3, 7); box(B.pool, -13, TOP + 1.3, 3, 14, 0.35, 5); box(B.dark, 24, TOP, -4, 8, 2.8, 6);
  // garden wall, seawall walk, dock
  const Q = ccw([[-46, 21], [44, 16], [44, -20], [-46, -20]] as Pt[]); lid(B.deck, Q, 0.5); wall(B.white, Q, -0.6, 0.5); box(B.wood, 0, 0.1, 23.4, 78, 0.35, 2); for (let i = 0; i < 10; i++) box(B.trunk, -40 + i * 8.6, -1, 27, 0.45, 3.4, 0.45); for (const x of [-30, -8, 14, 34]) box(B.wood, x, 0.1, 26.5, 1.6, 0.35, 6);
  greens(B, [...Array.from({ length: 14 }, (_, i) => [-42 + i * 6.3, 18.6 - i * 0.28] as Pt), [-44, 6], [-44, -8], [-30, -18], [-14, -18], [4, -18], [22, -18], [38, -18]], 0.5, 1.25, lite); return assemble(B, M, skyward(H));
}

/* 9900 West (Frankel Benayoun). A white box over the water: six floors of broad terraces with clear rails in three bays, parted by two white
 * fins that lean the same way, a deep plain band at the top and a garden of palms on the roof. Front (+z) is the water, to the west; south at +x. */
export function create9900West({ night = false, lite = false } = {}) {
  const Y0 = 3.6, N = 6, F = 3.6, TOP = Y0 + N * F, H = TOP + 5.2, W = 37, D = 30, M = {
    ...common(night), glass: glazing(night, { top: '#a4adae', bottom: '#dccfbb', mullion: '#f1eee9', seed: 1151 }), clip: std({ color: 0xd8e6ea, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.4 }), white: std({ color: 0xf6f3f0, roughness: 0.6 }), shade: std({ color: 0xe3deda, roughness: 0.7 }), wood: std({ color: 0xa08362, roughness: 0.8 }),
  };
  const B = buffers('clip', 'white', 'shade', 'wood'), X = W / 2, Z = D / 2, P = rrect(W, D, 0.05, 1); wall(B.glass, rrect(W - 3.4, D - 5.6, 0.05, 1, 0, -0.6), Y0, TOP, { tileW: 9, tileH: F * 8, v0: Y0 }); wall(B.shade, rrect(W - 5, D - 8, 0.05, 1), 0, Y0);
  for (let f = 0; f < N; f++) { const y = Y0 + f * F; sweep(B.white, P, y - 0.45, flatEdge(0.6)); lid(B.shade, P, y - 0.45, false); lid(B.deck, P, y + 0.14); wall(B.clip, grow(P, -0.12), y + 0.15, y + 1.2); box(B.white, 3.6, y, Z - 1.2, 0.3, F, 2); if (!lite) for (const x of [-14.5, 14.5]) box(B.shade, x, y, Z - 3.2, 0.6, F, 1); }
  // two leaning fins: near the thirds at the top, further to the left at the foot
  for (const [a, b] of [[-5.6, -8.6], [8.4, 5.4]]) beam(B.white, [b, 0.5, Z - 0.5], [a, TOP + 0.4, Z - 0.5], 0.95, 2.8);
  for (const e of [-1, 1]) for (const z of [-12, -4.5, 3]) box(B.white, e * (X - 1.4), 0, z, 1.6, TOP, 2.4); for (const x of [-15, -8, 0, 8, 15]) box(B.white, x, 0, -Z + 1.6, x ? 2.2 : 4.4, TOP, 1.8);
  const R = rrect(W + 0.5, D + 0.5, 0.05, 1); sweep(B.white, R, TOP - 0.7, flatEdge(2.3)); lid(B.shade, R, TOP - 0.7, false); lid(B.deck, R, TOP + 1.3); box(B.white, 1, TOP + 1.2, -4, 13, 2.6, 9); box(B.white, 1, TOP + 3.7, -3, 15, 0.4, 13); box(B.pool, -1, TOP + 1.2, 9, 15, 0.3, 4.2);
  wall(B.leaf, rrect(W - 0.9, D - 0.9, 0.05, 1), TOP + 1.2, TOP + 2.1); greens(B, [[-16, 12.6], [-11, 12.8], [-6, 13], [0, 13], [6, 13], [11, 12.8], [16, 12.6], [-16, 4], [16, 4], [-16, -5], [16, -5], [-13, -12], [0, -12.6], [13, -12]], TOP + 1.3, 1, false);
  // arrival canopy at the back, lower garden with a pergola, seawall and docks
  box(B.white, 0, 3.6, -Z - 2.6, 12, 0.4, 6); wall(B.glow, rrect(20, 4, 0.05, 1, 0, -Z + 3.4), 0, 3.1); const Q = rrect(43, 44, 0.05, 1); lid(B.deck, Q, 0.4); wall(B.white, Q, -0.8, 0.4); for (let i = 0; i < 9; i++) box(B.wood, -6 + i * 1.6, 3, Z + 2, 0.2, 0.25, 3); for (const x of [-6, 0.4, 6.8]) box(B.wood, x, 0.4, Z + 3.4, 0.25, 2.6, 0.25);
  box(B.wood, 0, 0, 23.4, 40, 0.35, 2.2); for (const x of [-17, -8, 1, 10, 18]) { box(B.wood, x, 0, 27.4, 1.7, 0.35, 6.4); for (const z of [26, 30.4]) box(B.trunk, x + 1, -1.4, z, 0.35, 2.8, 0.35); }
  greens(B, [...Array.from({ length: 9 }, (_, i) => [-19 + i * 4.7, 19.4] as Pt), [-20, 8], [-20, -4], [-20, -14], [20, 8], [20, -4], [20, -14]], 0.4, 1.1, false); return assemble(B, M, skyward(H));
}
