// @ts-nocheck
// Hand-built "hero" tower models, made with the parts in heroKit.ts. Each is worked out from the developer's
// rendering and published descriptions, then checked against the rendering from a matched camera.
// Metres, y up, front facing +z. Illustrations, not surveyed geometry.
import { finishes } from './finishes.js';
import { build as buildWaldorf } from './waldorf.js';
import * as THREE from 'three';
import { roundCorners, mirrorX, offsetPlan, walls, cap, slab, newBuf, toGeometry } from './heroKit';

/* ------------------------------------------------------------------------------------------------------------
 * Faena Residences Miami (Rafael Viñoly's design for the Miami River site).
 * Two towers set at an angle to one another with a gap between, opening toward the river like a V, joined near
 * the roof by a three-storey wedge-shaped bridge with a pool terrace on top and an oculus in its underside.
 * From the front rendering at 0.205 m per pixel: 113 m across, 244 m tall, podium 26 m, lit floors at 110 m and
 * 200 m, bridge 205 to 219 m, 15 m gap. Each tower shows a narrow face to the river and a long face to the gap.
 * ---------------------------------------------------------------------------------------------------------- */
export function createFaenaModel({ night = false } = {}) {
  const H = 244,
    FLOOR = 3.45,
    PODIUM = 26,
    WAIST = 110,
    CROWN = 198,
    BR0 = 205,
    BR1 = 219;
  const GAP = 15,
    CX = 32,
    RIDGE = 0.5,
    FRONT = 19,
    NECK = -5,
    BACK = -18;
  // Left tower plan, x measured from the tower's centre (outer edge -24.5, gap edge +24.5), z toward the river.
  const PLAN: [number, number][] = [
    [-24.5, -13],
    [-20, BACK],
    [24.5, BACK],
    [24.5, NECK],
    [RIDGE, FRONT],
    [-24.5, 17],
  ];

  const std = (o) => new THREE.MeshStandardMaterial(o);
  const M = {
    glass: std({ color: 0x507286 }),
    warm: std({ color: 0xa47a59 }),
    lit: std({ color: 0xe2b07c }),
    slab: std({ color: 0xc3ccdb, metalness: 0.25, roughness: 0.42 }),
    under: std({ color: 0x3d4656, metalness: 0.1, roughness: 0.8 }),
    rail: std({
      color: 0x7d9db3,
      metalness: 0.1,
      roughness: 0.06,
      transparent: true,
      opacity: 0.13,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    soffit: std({ color: 0x23232c, metalness: 0.65, roughness: 0.36, side: THREE.DoubleSide }),
    gold: std({
      color: 0xe0ac58,
      metalness: 0.9,
      roughness: 0.22,
      emissive: 0xffa53a,
      emissiveIntensity: night ? 1.8 : 0.7,
    }),
    roof: std({ color: 0x8a94a3, metalness: 0.1, roughness: 0.8 }),
    deck: std({ color: 0xcdbfa6, roughness: 0.85 }),
    pool: std({
      color: 0x39b6d8,
      metalness: 0.1,
      roughness: 0.08,
      emissive: 0x1a8fb8,
      emissiveIntensity: 0.35,
    }),
    trunk: std({ color: 0x7a6248, roughness: 0.9 }),
    palm: std({ color: 0x3f7a3a, roughness: 0.8, side: THREE.DoubleSide }),
  };
  const B = {
    glass: newBuf(),
    warm: newBuf(),
    lit: newBuf(),
    slab: newBuf(),
    under: newBuf(),
    rail: newBuf(),
    roof: newBuf(),
  };

  for (const side of [-1, 1]) {
    const ox = side * CX,
      mir = (p) => (side < 0 ? p : mirrorX(p));
    // the long face toward the gap glows warm, as in the rendering; the rest is cool blue glass
    const isWarm = (nx: number, nz: number) => nz > 0.2 && nx * -side > 0.25;
    const slabPlan = mir(roundCorners(PLAN, 4.2, 4));
    const glassPlan = mir(offsetPlan(PLAN, 2.4)); // glass well behind the balcony edge
    const bandPlan = mir(offsetPlan(PLAN, 1.2));
    const o = { ox, v0: PODIUM };
    const section = (y0: number, y1: number) => {
      walls(B.glass, glassPlan, y0, y1, { ...o, pick: (nx, nz) => !isWarm(nx, nz) });
      walls(B.warm, glassPlan, y0, y1, { ...o, pick: isWarm });
      for (let y = y0; y < y1 - 0.5; y += FLOOR) {
        slab(B.slab, slabPlan, y, 0.7, ox, B.under);
        walls(B.rail, slabPlan, y + 0.7, y + 1.48, { ox });
      }
    };
    section(PODIUM, WAIST);
    section(WAIST + FLOOR * 2, CROWN);
    section(CROWN + FLOOR * 2, H);
    // the two lit amenity levels: two floors of glowing glass with no balconies in front
    for (const y0 of [WAIST, CROWN]) {
      walls(B.lit, bandPlan, y0, y0 + FLOOR * 2, { ox, v0: y0, tileH: FLOOR * 8, tileW: 16 });
      slab(B.slab, slabPlan, y0 - 0.2, 0.7, ox, B.under);
      slab(B.slab, slabPlan, y0 + FLOOR - 0.1, 0.45, ox, B.under);
      slab(B.slab, slabPlan, y0 + FLOOR * 2 - 0.3, 0.7, ox, B.under);
    }
    // flat roof behind a tall glass screen
    slab(B.slab, slabPlan, H - 0.4, 1.0, ox, B.under);
    cap(B.roof, glassPlan, H + 0.65, true, ox);
    walls(B.rail, mir(roundCorners(offsetPlan(PLAN, 0.5), 4, 4)), H + 0.6, H + 4.4, { ox });
  }

  const group = new THREE.Group();
  const sky = (y: number) => 0.74 + 0.34 * Math.min(1, Math.max(0, y / H)); // glass picks up more sky higher up
  for (const k of Object.keys(B)) {
    const mesh = new THREE.Mesh(toGeometry(B[k], k === 'glass' || k === 'warm' ? sky : undefined), M[k]);
    mesh.name = k;
    group.add(mesh);
  }

  // The bridge: a wedge filling the V between the towers, three lit floors behind glass, terrace and pool above,
  // and the dark underside with its gold rim and oculus.
  const inL = CX - RIDGE - 0.6,
    inN = GAP / 2 + 0.4;
  const wedge: [number, number][] = [
    [-inN, NECK - 4],
    [inN, NECK - 4],
    [inL, FRONT - 1.6],
    [-inL, FRONT - 1.6],
  ];
  const br = {
    lit: newBuf(),
    slab: newBuf(),
    under: newBuf(),
    rail: newBuf(),
    deck: newBuf(),
    soffit: newBuf(),
  };
  walls(br.lit, wedge, BR0, BR1, {
    v0: BR0,
    tileH: ((BR1 - BR0) * 8) / 3,
    tileW: 16,
    pick: (nx, nz) => Math.abs(nz) > 0.9,
  });
  const lip = offsetPlan(wedge, -0.9);
  for (let i = 0; i <= 3; i++) slab(br.slab, lip, BR0 + (i * (BR1 - BR0)) / 3 - 0.35, 0.75, 0, br.under);
  cap(br.deck, wedge, BR1 + 0.45, true);
  walls(br.rail, lip, BR1 + 0.4, BR1 + 1.8);
  cap(br.soffit, lip, BR0 - 0.4, false);
  for (const k of Object.keys(br)) group.add(new THREE.Mesh(toGeometry(br[k]), M[k]));
  // gold line round the edge of the underside
  const rim = new THREE.CatmullRomCurve3(
    lip.map(([x, z]) => new THREE.Vector3(x, BR0 - 0.45, z)),
    true,
    'catmullrom',
    0.02,
  );
  group.add(new THREE.Mesh(new THREE.TubeGeometry(rim, 48, 0.32, 4, true), M.gold));
  // the oculus: a glowing ring in the underside with a mirrored dome inside it
  const OC = new THREE.Vector3(0, BR0 - 0.5, 8.5);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(6.2, 0.7, 6, 40), M.gold);
  ring.rotation.x = Math.PI / 2;
  ring.position.copy(OC);
  group.add(ring);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(7.9, 0.22, 5, 40), M.gold);
  halo.rotation.x = Math.PI / 2;
  halo.position.copy(OC);
  group.add(halo);
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(5.6, 20, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
    std({ color: 0xa9bccd, metalness: 0.95, roughness: 0.08, side: THREE.DoubleSide }),
  );
  dome.scale.y = 0.3;
  dome.position.copy(OC);
  group.add(dome);
  const skyPool = new THREE.Mesh(new THREE.BoxGeometry(30, 0.4, 5), M.pool);
  skyPool.position.set(0, BR1 + 0.75, FRONT - 6);
  group.add(skyPool);

  // Podium: glazed base, deck with pool and palms, and the fluted silver sign panel facing the river
  const pod = newBuf(),
    podSlab = newBuf(),
    podLit = newBuf();
  const pPlan: [number, number][] = roundCorners(
    [
      [-58, -20],
      [58, -20],
      [58, 21],
      [-58, 21],
    ],
    3,
  );
  walls(pod, offsetPlan(pPlan, 1.2), 0, PODIUM - 5.3, { v0: 0 });
  walls(podLit, offsetPlan(pPlan, 1.2), PODIUM - 5.3, PODIUM, { v0: PODIUM - 5.3, tileH: FLOOR * 8 }); // the lit top level under the deck
  for (let y = 4.6; y <= PODIUM + 0.1; y += 5.35) slab(podSlab, pPlan, y - 0.35, 0.7);
  cap((br.deck = newBuf()), pPlan, PODIUM + 0.36, true);
  group.add(
    new THREE.Mesh(
      toGeometry(pod, () => 0.8),
      M.glass,
    ),
    new THREE.Mesh(toGeometry(podLit), M.lit),
    new THREE.Mesh(toGeometry(podSlab), M.slab),
    new THREE.Mesh(toGeometry(br.deck), M.deck),
  );
  // Physical mullions and silver fins replace the generated window texture.
  const post = (x, y, z, w, h, d, mat) => {
    const a = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    a.position.set(x, y + h / 2, z);
    group.add(a);
    return a;
  };
  const trim = std({ color: 0x8f999e });
  for (const side of [-1, 1]) {
    const points = side === -1 ? offsetPlan(PLAN, 2.36) : mirrorX(offsetPlan(PLAN, 2.36));
    for (let i = 0; i < points.length; i++) {
      const a = points[i],
        b = points[(i + 1) % points.length];
      const count = Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / 3.8);
      for (let j = 0; j < count; j++) {
        const t = j / count;
        post(
          side * CX + a[0] * (1 - t) + b[0] * t,
          PODIUM,
          a[1] * (1 - t) + b[1] * t,
          0.14,
          H - PODIUM,
          0.14,
          trim,
        );
      }
    }
  }
  post(0, 0.03, 0, 119, 0.13, 45, M.deck);
  for (let x = -54; x <= 54; x += 6) post(x, 0.17, 20.4, 0.58, PODIUM - 5.7, 0.65, M.slab);
  post(0, 4.36, 20.8, 26, 0.38, 4.6, M.slab);
  post(0, 0.22, 19.95, 25, 4.15, 0.16, M.lit);
  post(0, 5.15, 21.21, 66, 15.8, 0.27, trim);
  for (let i = -32; i <= 32; i++) post(i, 5.15, 21.42, 0.19, 15.8, 0.21, M.slab);
  // Letter strokes on the sign panel, drawn as geometry to keep it texture-free.
  const letters = [
    [
      [0, 0, 0, 1],
      [0, 1, 1, 1],
      [0, 0.55, 0.68, 0.55],
    ],
    [
      [0, 0, 0.5, 1],
      [0.5, 1, 1, 0],
      [0.22, 0.45, 0.78, 0.45],
    ],
    [
      [0, 0, 0, 1],
      [0, 1, 1, 1],
      [0, 0.55, 0.7, 0.55],
      [0, 0, 1, 0],
    ],
    [
      [0, 0, 0, 1],
      [0, 1, 1, 0],
      [1, 0, 1, 1],
    ],
  ];
  letters.push(letters[1]);
  letters.forEach((strokes, i) =>
    strokes.forEach(([x, y, u, v]) => {
      const a = post(
        (i - 2) * 9 + (x + u - 1) * 2.4,
        12.8 + (y + v - 1) * 3.3 - 0.2,
        21.68,
        Math.hypot((u - x) * 4.8, (v - y) * 6.6),
        0.4,
        0.16,
        M.gold,
      );
      a.rotation.z = Math.atan2((v - y) * 6.6, (u - x) * 4.8);
    }),
  );
  const pool = new THREE.Mesh(new THREE.BoxGeometry(34, 0.4, 9), M.pool);
  pool.position.set(0, PODIUM + 0.6, 14);
  group.add(pool);
  // palms: a trunk and a crown of drooping fronds
  const frond = new THREE.ConeGeometry(2.6, 1.1, 7, 1, true),
    trunkG = new THREE.CylinderGeometry(0.22, 0.3, 1, 6);
  const palmAt = (x: number, y: number, z: number, h: number) => {
    const t = new THREE.Mesh(trunkG, M.trunk);
    t.scale.y = h;
    t.position.set(x, y + h / 2, z);
    group.add(t);
    const f = new THREE.Mesh(frond, M.palm);
    f.position.set(x, y + h + 0.2, z);
    group.add(f);
  };
  for (let i = 0; i < 10; i++) palmAt(-22 + i * 4.9 + (i % 2), PODIUM + 0.4, 19 - (i % 3) * 1.2, 5 + (i % 3));
  for (let i = 0; i < 15; i++) palmAt(-54 + i * 7.7, 0, 25 + (i % 2) * 2, 9 + (i % 4));
  for (const x of [-24, -17, 17, 24]) palmAt(x, BR1 + 0.5, FRONT - 3.2, 4.5);

  // Batch repeated elements and bake their colours. This also avoids one
  // draw per fin, per frond and per letter when moving around downtown.
  const names = new Map([
    [M.glass, 'glass'],
    [M.warm, 'glass'],
    [M.lit, 'lobby'],
    [M.slab, 'slab'],
    [M.rail, 'glass'],
    [M.under, 'frame'],
    [M.roof, 'frame'],
    [M.soffit, 'frame'],
    [M.gold, 'accent'],
    [M.pool, 'accent'],
    [M.deck, 'ground'],
    [M.palm, 'ground'],
    [M.trunk, 'stone'],
    [trim, 'stone'],
  ]);
  const buffers = {},
    materials = finishes(THREE, night);
  group.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(group);
  const scale = 244.4 / bounds.max.y;
  group.traverse((o) => {
    if (!o.isMesh) return;
    const key = names.get(o.material) || 'accent';
    const b = (buffers[key] ||= { p: [], n: [], c: [] });
    const geo = o.geometry,
      attr = geo.attributes,
      mat = o.material;
    const m = o.matrixWorld.clone().premultiply(new THREE.Matrix4().makeScale(1, scale, 1));
    const normal = new THREE.Matrix3().getNormalMatrix(m),
      tmp = new THREE.Vector3();
    for (let k = 0; k < (geo.index || attr.position).count; k++) {
      const i = geo.index ? geo.index.getX(k) : k;
      tmp.fromBufferAttribute(attr.position, i).applyMatrix4(m);
      b.p.push(tmp.x, tmp.y, tmp.z);
      tmp.fromBufferAttribute(attr.normal, i).applyNormalMatrix(normal);
      b.n.push(tmp.x, tmp.y, tmp.z);
      const g = attr.color?.getX(i) ?? 1;
      b.c.push(mat.color.r * g, mat.color.g * g, mat.color.b * g);
    }
    geo.dispose();
    mat.dispose();
  });
  const merged = new THREE.Group();
  for (const [key, b] of Object.entries(buffers)) {
    const geo = new THREE.BufferGeometry();
    for (const [n, x] of [
      ['position', b.p],
      ['normal', b.n],
      ['color', b.c],
    ])
      geo.setAttribute(n, new THREE.Float32BufferAttribute(x, 3));
    const item = new THREE.Mesh(geo, materials[key]);
    item.name = key;
    merged.add(item);
  }
  return merged;
}
const waldorf = ({ night = false } = {}) => {
  const group = buildWaldorf(THREE);
  if (night)
    group.traverse((o) => {
      if (o.material?.name === 'lobby') o.material.emissiveIntensity = 1.65;
    });
  return group;
};
export const HERO_MODELS: Record<string, (o?: { night?: boolean }) => THREE.Group> = {
  'faena-residences-miami': createFaenaModel,
  'waldorf-astoria-residences-miami': waldorf,
};
// Waldorf has its surveyed orientation baked into the model.
export const HERO_FACING: Record<string, number> = {
  'faena-residences-miami': 165,
  'waldorf-astoria-residences-miami': 180,
};
