// @ts-nocheck
// Twenty-seventh batch of hand-built towers: Alina in Boca Raton.
// Worked out from published views of each building and an aerial photo of its lot. Metres, y up, front toward +z. Illustrations, not surveyed geometry.
import { grow, wall, lid, box, assemble } from './heroSurface';
import { std, common, glazing, skyward } from './heroFive';
import { floors } from './heroBatch3';
import { buffers } from './heroBatch5';
import { rect, posts, tree, pave, PAVE } from './heroBatch21';
import { palms, bushes, side, hip } from './heroFaces';

/* Alina Residences, Boca Raton (Garcia Stromberg). A campus of nine-floor buildings round a garden, between Mizner Boulevard and a golf course. White slabs with glass
 * railings wrap each one; upright bays in cream stone break them up, with windows in tall narrow strips and a low tiled roof on dark brackets above. Lower wings carry
 * planted roof terraces under timber pergolas, the first floors stand between grey stone piers, and glass canopies cover the drives.
 * Front (+z) is the boulevard, to the west; north is at -x. */
export function createAlina({ night = false, lite = false } = {}) {
  const F = 3.4, M = {
    ...common(night), glass: glazing(night, { top: '#3f4d55', bottom: '#a7b1b3', mullion: '#e6e2da', seed: 2701 }), edge: std({ color: 0xf6f3ec, roughness: 0.6 }), under: std({ color: 0xe0dacd, roughness: 0.8 }), white: std({ color: 0xf3f0e9, roughness: 0.75 }), stone: std({ color: 0xe2d2bd, roughness: 0.8 }), pier: std({ color: 0xaaa196, roughness: 0.9 }), wood: std({ color: 0x5b3d2c, roughness: 0.8 }), tile: std({ color: 0xb9ad9d, roughness: 0.85 }), pane: std({ color: 0x46545b, roughness: 0.22, metalness: 0.35 }), veil: std({ color: 0xa9c6bd, roughness: 0.25, transparent: true, opacity: 0.8 }), pave: PAVE(), lawn: std({ color: 0x6f9450, roughness: 0.95 }),
  };
  const B = buffers('white', 'stone', 'pier', 'wood', 'tile', 'pane', 'veil', 'pave', 'lawn');
  /** Timber beams on posts over a terrace. */
  const pergola = (x: number, z: number, w: number, d: number, y: number) => { for (const s of [1, -1]) { box(B.wood, x, y + 2.7, z + s * (d / 2 - 0.3), w, 0.3, 0.3); for (const t of [1, -1]) box(B.wood, x + t * (w / 2 - 0.4), y, z + s * (d / 2 - 0.3), 0.35, 2.7, 0.35); } const k = lite ? 4 : Math.round(w / 0.9); for (let i = 0; i <= k; i++) box(B.wood, x - w / 2 + (i * w) / k, y + 3, z, 0.16, 0.24, d + 0.8); };
  /** An upright bay on a face: stone, three strips of windows, and a tiled roof when it is a tall one. */
  const bay = (S, u: number, w: number, n: number, stone: boolean, tall: boolean) => { const b = stone ? B.stone : B.white, H = F * n + (tall ? 3.8 : 1), k = Math.max(2, Math.round(w / 3.4)); S.bx(b, u, 0, -1.6, w, H, 3.6); for (let i = 0; i < k; i++) { const v = u - w / 2 + ((i + 0.5) * w) / k; S.bx(B.pane, v, F * 1.2, 0.16, w / k - 1.3, H - F * 1.2 - 1.2, 0.2); if (!lite) for (let f = 2; f <= n; f++) S.bx(B.white, v, f * F - 0.5, 0.24, w / k - 1.3, 0.9, 0.16); }
    if (tall) { const [x, , z] = S.p(u, 0, -3.2), q = Math.abs(S.n[2]) > 0.5; hip(B, x, z, q ? w + 2.6 : 9.6, q ? 9.6 : w + 2.6, H, 1.8, 3.6); for (const t of [1, -1]) S.bx(B.pier, u + t * (w / 2 + 0.9), F * n, -5, 1.7, 6.2, 1.7); } };
  /** One building: wrapped slabs, stone piers below, bays on each face [face, place, width, stone, tall], rooms and pergolas on the roof. */
  const block = (x0: number, x1: number, z0: number, z1: number, n: number, bays: any[], top = true) => { const P = rect(x0, x1, z0, z1), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, y = n * F, w = x1 - x0, d = z1 - z0, S = { f: side(cx, z1, 0), b: side(cx, z0, 180), r: side(x1, cz, 90), l: side(x0, cz, -90) };
    floors(B, { plan: () => P, y0: F, y1: y, F, lite, back: 2.3, tileW: 11 }); wall(B.glow, grow(P, -2.6), 0.2, F); lid(B.edge, P, y + 0.45); lid(B.under, P, y - 0.1, false); wall(B.edge, P, y - 0.1, y + 0.45); lid(B.deck, grow(P, -0.4), y + 0.5); wall(B.rail, grow(P, -0.5), y + 0.5, y + 1.6);
    wall(B.white, grow(P, -2.25), F, y, { pick: () => false }); posts(B.pier, grow(P, 0.25), 0, F * 2 + 1.2, 6.4, 1.2, 1.2); if (!lite) posts(B.white, grow(P, -2.1), F, y, 5.2, 1.5, 0.4); for (const [s, u, bw, st, t] of bays) bay(S[s], u, bw, n, st, t);
    if (top) { const a = w > d, rw = a ? w * 0.62 : w * 0.46, rd = a ? d * 0.46 : d * 0.62; box(B.white, cx, y + 0.5, cz, rw, 3.2, rd); hip(B, cx + (a ? -w * 0.2 : 0), cz + (a ? 0 : -d * 0.2), a ? w * 0.26 : w * 0.56, a ? d * 0.56 : d * 0.26, y + 3.9, 1.6, 3); if (!lite) for (let i = 0; i < 7; i++) box(i % 2 ? B.pier : B.edge, cx + (((i * 37) % 10) / 10 - 0.45) * rw * 0.8, y + 3.7, cz + (((i * 53) % 10) / 10 - 0.45) * rd * 0.8, 2.4, 1.3, 1.8); }
    return y; };
  // north building: a long wing toward the golf course and a lower one along the boulevard, with the pool deck at its end
  block(-135, -102, -34, 58, 9, [['f', 0, 15, true, true], ['l', -26, 13, true, false], ['l', 6, 16, false, false], ['l', 32, 12, true, true], ['b', 0, 12, true, true], ['r', 30, 11, true, false], ['r', 2, 10, false, false]]);
  block(-102, -57, 6, 50, 9, [['f', -10, 13, true, true], ['f', 13, 10, true, false], ['r', 0, 13, true, true], ['b', 6, 12, false, false]]);
  let y = block(-57, -42, 2, 46, 2, [], false); box(B.pool, -49, y + 0.5, 14, 7, 0.4, 15); palms(B, lite ? 4 : 9, (i) => [i % 2 ? -44 : -54, 5 + i * (lite ? 10 : 4.4)], y + 0.5, 4); pergola(-49, 34, 9, 9, y + 0.5);
  // the end-on building of the garden's north side
  block(-20, 12, -60, 10, 9, [['f', 0, 12.5, true, true], ['l', -18, 12, true, false], ['l', 12, 12, false, true], ['r', 16, 12, true, false], ['r', -14, 12, true, true], ['b', 0, 11, true, false]]);
  // the building along the boulevard: seven floors with a planted roof toward its neighbour, nine behind
  y = block(40, 66, 6, 50, 7, [['l', 8, 11, false, false], ['f', 2, 9, true, false], ['b', 0, 10, true, false]], false); pergola(47, 40, 9, 12, y + 0.5); pergola(47, 18, 9, 13, y + 0.5); bushes(B, lite ? 6 : 22, (i) => [42, 8 + i * (lite ? 7 : 1.9)], y + 0.5, 1.2); palms(B, lite ? 4 : 9, (i) => [i % 2 ? 56 : 60, 10 + i * (lite ? 10 : 4.4)], y + 0.5, 4.2);
  block(66, 117, 3, 52, 9, [['l', 12, 12, true, true], ['l', -12, 11, true, false], ['f', -13, 11, true, false], ['f', 11, 14, true, true], ['r', 0, 14, true, true], ['b', 10, 12, true, false], ['b', -12, 10, false, false]]);
  // the southern building
  block(86, 122, -82, -12, 9, [['l', -18, 12, true, true], ['l', 14, 12, true, false], ['f', 0, 12, true, true], ['b', 0, 12, true, true], ['r', 18, 12, true, false], ['r', -14, 12, false, false]]);
  // drives, glass canopies, garden
  for (const [x, z, w, d] of [[-26, 30, 13, 17], [-4, 15.5, 13, 10], [33, 30, 13, 17], [76, -4, 13, 12]]) { box(B.veil, x, 5.2, z, w, 0.25, d); for (const s of [1, -1]) for (const t of [1, -1]) box(B.pier, x + s * (w / 2 - 0.8), 0, z + t * (d / 2 - 0.8), 1, 5.2, 1); }
  pave(B, -140, 128, -86, 64); for (const [x, z, w, d] of [[45, -36, 58, 66], [-60, -28, 66, 54], [-0, 40, 22, 14]]) box(B.lawn, x, 0, z, w, 0.25, d); box(B.pool, 45, 0.2, -50, 13, 0.2, 24); box(B.pave, 45, 0.2, -22, 50, 0.12, 3); box(B.pave, -60, 0.2, -28, 3, 0.12, 50);
  bushes(B, lite ? 14 : 90, (i) => [-134 + ((i * 67.7) % 258), 59 + ((i * 7.3) % 4)], 0, 1.4); bushes(B, lite ? 12 : 80, (i) => (i % 2 ? [18 + ((i * 11.3) % 54), -67 + ((i * 17.9) % 60)] : [-91 + ((i * 13.1) % 62), -53 + ((i * 9.7) % 46)]), 0.2, 1.7);
  palms(B, lite ? 12 : 34, (i) => [-132 + i * (lite ? 23 : 7.8), 61], 0, 9); palms(B, lite ? 8 : 26, (i) => (i % 2 ? [20 + ((i * 11.3) % 50), -66 + ((i * 23.9) % 58)] : [-90 + ((i * 13.1) % 60), -52 + ((i * 9.7) % 44)]), 0.2, 8); if (!lite) for (let i = 0; i < 16; i++) tree(B, -128 + i * 16.6, 56.5 + (i % 2) * 3, 8, i);
  return assemble(B, M, skyward(F * 9 + 6));
}
