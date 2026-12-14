/* Architectural massing in local metres: X east, Y north, Z up.
 * The same deterministic mesh is used in the map, model inspector and CPU previews.
 * Profiles are reference-derived approximations, never BIM/survey data. */
import { revised } from './revisions.js';
import earcut from './earcut.js';

const PI = Math.PI,
  TAU = PI * 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const mix = (a, b, t) => a + (b - a) * t;
const hex = (s) => {
  s = (s || '#b9c4c8').replace('#', '');
  if (s.length === 3) s = [...s].map((c) => c + c).join('');
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16) / 255);
};
const tint = (c, v) => c.map((x) => clamp(x * v, 0, 1));
const hash = (s) => {
  let n = 2166136261;
  for (const c of String(s)) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
  return n >>> 0;
};
const rand = (n) => {
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
};
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const sub = (a, b) => a.map((v, i) => v - b[i]);

function outline(shape, w, d, r = 0.13, detail = 1) {
  let pts = [];
  const n = detail > 1 ? 20 : 10;
  if (shape === 'ellipse' || shape === 'lens') {
    for (let i = 0; i < n; i++) {
      const a = (TAU * i) / n;
      pts.push([
        (Math.cos(a) * w) / 2,
        ((Math.sin(a) * d) / 2) * (shape === 'lens' ? 0.72 + 0.28 * Math.abs(Math.sin(a)) : 1),
      ]);
    }
  } else if (shape === 'triangle') {
    const corners = [
      [0, d * 0.58],
      [-w / 2, -d * 0.42],
      [w / 2, -d * 0.42],
    ];
    for (let i = 0; i < 3; i++) {
      const a = corners[(i + 2) % 3],
        b = corners[i],
        c = corners[(i + 1) % 3];
      for (let j = 0; j <= 5; j++) {
        const t = j / 5,
          rr = clamp(r, 0.06, 0.24),
          p = [mix(b[0], a[0], rr), mix(b[1], a[1], rr)],
          q = [mix(b[0], c[0], rr), mix(b[1], c[1], rr)];
        pts.push([
          mix(mix(p[0], b[0], t), mix(b[0], q[0], t), t),
          mix(mix(p[1], b[1], t), mix(b[1], q[1], t), t),
        ]);
      }
    }
  } else if (shape === 'lshape')
    pts = [
      [-w / 2, -d / 2],
      [w / 2, -d / 2],
      [w / 2, -d * 0.14],
      [-w * 0.12, -d * 0.14],
      [-w * 0.12, d / 2],
      [-w / 2, d / 2],
    ];
  else if (shape === 'ushape')
    pts = [
      [-w / 2, -d / 2],
      [w / 2, -d / 2],
      [w / 2, d / 2],
      [w * 0.22, d / 2],
      [w * 0.22, -d * 0.12],
      [-w * 0.22, -d * 0.12],
      [-w * 0.22, d / 2],
      [-w / 2, d / 2],
    ];
  else if (shape === 'rect')
    pts = [
      [-w / 2, -d / 2],
      [w / 2, -d / 2],
      [w / 2, d / 2],
      [-w / 2, d / 2],
    ];
  else {
    const radius = shape === 'capsule' ? Math.min(w, d) / 2 : Math.min(w, d) * clamp(r, 0, 0.48),
      steps = detail > 1 ? 3 : 1;
    const centers = [
      [w / 2 - radius, d / 2 - radius],
      [-w / 2 + radius, d / 2 - radius],
      [-w / 2 + radius, -d / 2 + radius],
      [w / 2 - radius, -d / 2 + radius],
    ];
    for (let k = 0; k < 4; k++)
      for (let i = 0; i <= steps; i++) {
        const a = ((k + i / steps) * PI) / 2;
        pts.push([centers[k][0] + radius * Math.cos(a), centers[k][1] + radius * Math.sin(a)]);
      }
  }
  return pts;
}
function resample(points, max = 5) {
  const result = [];
  for (let i = 0; i < points.length; i++) {
    const a = points[i],
      b = points[(i + 1) % points.length],
      dist = Math.hypot(b[0] - a[0], b[1] - a[1]),
      steps = Math.max(1, Math.ceil(dist / max));
    for (let j = 0; j < steps; j++) result.push([mix(a[0], b[0], j / steps), mix(a[1], b[1], j / steps)]);
  }
  return result;
}
function ring(p, z, w, d, { x = 0, y = 0, rotation = 0, detail = 1 } = {}) {
  const c = Math.cos(rotation),
    s = Math.sin(rotation);
  const bw = p.widthM || w,
    bd = p.depthM || d;
  const pts = outline(p.shape, bw, bd, p.cornerRadius, detail);
  return (
    p.planWave || p.form === 'wave' || p.sawtooth || p.planNotch || p.curve || p.chevron || p.diagrid
      ? resample(pts, detail > 1 ? 6 : 12)
      : pts
  ).map(([aa, bb]) => {
    let a = (aa * w) / bw,
      b = (bb * d) / bd;
    if (p.planNotch) b *= 1 - p.planNotch * Math.exp(-Math.pow(a / (w * 0.19), 2));
    if (p.curve) b += Math.pow(a / w, 2) * p.curve * 4;
    if (p.chevron) b += Math.abs(a / w) * d * 0.32;
    if (p.planWave) b += Math.sin((a / w) * PI * 3) * d * p.planWave;
    return [a * c - b * s + x, a * s + b * c + y, z];
  });
}

class Builder {
  constructor(profile) {
    this.groups = {};
    this.profile = profile;
    this.proxy = [];
  }
  tri(bucket, a, b, c, color) {
    const n = cross(sub(b, a), sub(c, a)),
      len = Math.hypot(...n);
    if (len < 1e-7) return;
    const g = this.groups[bucket] || (this.groups[bucket] = { positions: [], normals: [], colors: [] });
    for (const v of [a, b, c]) {
      g.positions.push(...v);
      g.normals.push(...n.map((x) => x / len));
      g.colors.push(...color);
    }
  }
  quad(bucket, a, b, c, d, color) {
    this.tri(bucket, a, b, c, color);
    this.tri(bucket, a, c, d, color);
  }
  cap(bucket, pts, color, reverse = false) {
    const flat = pts.flatMap((p) => p.slice(0, 2)),
      idx = earcut(flat);
    for (let i = 0; i < idx.length; i += 3) {
      const vs = [pts[idx[i]], pts[idx[i + 1]], pts[idx[i + 2]]];
      if (reverse) vs.reverse();
      this.tri(bucket, ...vs, color);
    }
  }
  loft(bucket, a, b, color, caps = true, variation = 0) {
    if (a.length !== b.length) throw Error('Ring vertex count mismatch');
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length;
      this.quad(
        bucket,
        a[i],
        a[j],
        b[j],
        b[i],
        variation ? tint(color, 1 + (rand(i * 1237 + variation) - 0.5) * 0.16) : color,
      );
    }
    if (caps) {
      this.cap(bucket, a, color, true);
      this.cap(bucket, b, color);
    }
  }
  prism(bucket, pts, z0, z1, color) {
    this.loft(
      bucket,
      pts.map((v) => [...v.slice(0, 2), z0]),
      pts.map((v) => [...v.slice(0, 2), z1]),
      color,
    );
  }
  box(bucket, x, y, z, w, d, h, color, rot = 0) {
    const p = outline('rect', w, d).map(([a, b]) => [
      a * Math.cos(rot) - b * Math.sin(rot) + x,
      a * Math.sin(rot) + b * Math.cos(rot) + y,
    ]);
    this.prism(bucket, p, z, z + h, color);
  }
  beam(bucket, a, b, width, color) {
    const v = sub(b, a),
      length = Math.hypot(...v);
    if (length < 0.001) return;
    let n = cross(v, Math.abs(v[2]) / length < 0.95 ? [0, 0, 1] : [0, 1, 0]);
    n = n.map((x) => ((x / Math.hypot(...n)) * width) / 2);
    let t = cross(v, n);
    t = t.map((x) => ((x / Math.hypot(...t)) * width) / 2);
    const corners = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([s, q]) => n.map((x, i) => x * s + t[i] * q));
    const ra = corners.map((c) => a.map((x, i) => x + c[i])),
      rb = corners.map((c) => b.map((x, i) => x + c[i]));
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      this.quad(bucket, ra[i], ra[j], rb[j], rb[i], color);
    }
    this.cap(bucket, ra, color, true);
    this.cap(bucket, rb, color);
  }
  shaded(kind, a, b, c, d, low, high) {
    const g = this.groups[kind],
      start = g?.colors.length || 0;
    this.quad(kind, a, b, c, d, low);
    const colors = this.groups[kind]?.colors;
    if (colors?.length === start + 18)
      for (const v of [2, 4, 5]) for (let i = 0; i < 3; i++) colors[start + 3 * v + i] = high[i];
  }
  proxyPart(pts, base, height, color) {
    this.proxy.push({ ring: pts.map((p) => p.slice(0, 2)), base, height, color });
  }
}

function floorTransform(p, t, w, d) {
  let sx = 1,
    sy = 1,
    x = 0,
    y = 0,
    rotation = 0;
  const f = p.form,
    start = p.taperStart ?? 0.1,
    progress = clamp((t - start) / (1 - start), 0, 1),
    top = p.topScale ?? 0.8;
  if (f === 'taper') {
    sx = sy = mix(1, top, progress);
  }
  if (f === 'flare') {
    sx = mix(1, p.topScale > 1 ? p.topScale : 1.2, Math.sin((progress * PI) / 2));
    sy = mix(1, 1.05, progress);
  }
  if (f === 'wave') {
    sx = 1;
    sy = 1;
  }
  if (f === 'twist')
    rotation =
      (((p.twistDegrees || 18) * PI) / 180) *
      (p.slug === '619-brickell-by-nobu' ? Math.min(4, Math.floor(t * 5)) / 4 : t);
  if (f === 'setbacks') {
    const q = t > 0.9 ? 3 : t > 0.72 ? 2 : t > 0.43 ? 1 : 0;
    sx = 1 - (q * (1 - top)) / 3;
    sy = 1 - (q * (1 - top) * 0.7) / 3;
    y = q * d * 0.018;
  }
  if (f === 'terraced') {
    const q = Math.floor(t * Math.min(7, p.floors || 7)),
      k = q / Math.min(7, p.floors || 7);
    sy = 1 - k * 0.48;
    sx = 1 - k * 0.17;
    y = -d * k * 0.24;
  }
  if (f === 'sail') {
    sx = 0.82 + 0.33 * Math.sin(t * PI * 0.8);
    sy = 0.88 + 0.16 * Math.sin(t * PI * 0.72);
    x = w * 0.1 * t * t;
  }

  if (p.slug === 'una-residences') {
    sx = 0.85 + 0.27 * Math.sin(t * PI * 0.63);
    sy = 0.9 + 0.1 * t;
    x = w * 0.06 * t * t;
  }
  if (p.slug === 'okan-tower') {
    sx = 0.94 + 0.06 * Math.sin(t * PI);
    sy = 1;
    x = 0;
  }
  if (p.slug === 'st-regis-residences-brickell') {
    sx = 0.89 + 0.12 * Math.sin(t * PI * 0.8);
    y = d * 0.08 * Math.sin(t * PI);
  }
  if (p.slug === 'jem-private-residences') {
    const k = clamp((t - 0.6) / 0.06, 0, 1);
    sx = 1 - k * 0.28;
    x = -w * k * 0.11;
    sy = 1 - k * 0.1;
  } // official hero: the lower mass stops about three-fifths up; the upper mass is a little over two-thirds as wide
  if (p.slug === 'miami-beach-club') {
    const k = Math.floor(clamp((t - 0.78) / 0.22, 0, 1) * 7);
    sx = 1 - k * 0.065;
    sy = 1 - k * 0.065;
  }
  if (p.slug === 'e11even-hotel-and-residences' && t < 0.22) {
    const k = 1 - t / 0.22;
    sx = 1 - k * 0.26;
    x = w * k * 0.13;
  }
  if (p.slug === 'the-st-regis-residences-sunny-isles') {
    const k = clamp((t - 0.78) / 0.22, 0, 1);
    sx = 0.87 + 0.13 * Math.sin(t * PI * 0.8) - k * 0.35;
    sy = 1 - k * 0.3;
    x = 0;
  }
  if (p.slug === 'four-seasons-fort-lauderdale') {
    sx = sy = 1;
    x = y = 0;
  }
  if (p.form === 'wedge') {
    const u = clamp(t, 0, 1);
    sx = 1 - (1 - (p.topScale || 0.35)) * u;
    sy = 1;
    x = (((1 - sx) * w) / 2) * (p.wedgeSide || 1);
  } // Calle 8 rendering: one face stays vertical, the opposite face slopes in toward the top
  if (p.form === 'vase') {
    const u = clamp(t, 0, 1),
      k = clamp((u - 0.92) / 0.08, 0, 1);
    sx = sy = 0.64 + 0.36 * Math.pow(u, 2) - 0.1 * k * k;
  } // One Bayfront Plaza rendering: base about 64% of the top width, widening most in the upper half, rounding in at the crown
  if (p.slug === 'ziggurat') {
    const k = Math.floor(t * 4);
    sx = 1 - k * 0.055;
    sy = 1 - k * 0.075;
    y = 0;
  }
  return { w: w * sx, d: d * sy, x, y, rotation };
}

function regularTower(b, p, tower, detail) {
  const floors = Math.max(2, Math.round((p.floors || Math.round(p.height / 3.5)) * (tower.heightRatio || 1))),
    h = p.height * (tower.heightRatio || 1),
    w = tower.widthM || p.widthM,
    d = tower.depthM || p.depthM;
  const podiumH = Math.min(h * 0.78, baseHeight(p)),
    crownH = Math.max(0, h * (p.crownRatio ?? 0.025)),
    bodyH = h - podiumH - crownH;
  const bodyFloors = Math.max(1, floors - (p.podiumFloors || 0)),
    fh = bodyH / bodyFloors;
  const origin = { x: tower.x || 0, y: tower.y || 0 },
    rot = ((tower.rotation || 0) * PI) / 180;
  const glass = hex(p.glass),
    slab = hex(p.slab),
    frame = hex(p.frame),
    accent = hex(p.accent);
  const seed = hash(p.slug);
  // zi: the floor whose height the ring sits at, when it differs from the floor whose plan it takes (stepped forms)
  const level = (i, inset = 0, zi = i) => {
    const t = clamp(i / bodyFloors, 0, 1),
      q = floorTransform(p, t, w, d);
    if (p.slug === 'ombelle-residences') q.x += Math.sign(origin.x) * w * 0.15 * t * t;
    const local = ring(p, podiumH + zi * fh, Math.max(2, q.w - inset * 2), Math.max(2, q.d - inset * 2), {
      detail: p.economy ? 1 : detail,
    });
    return local.map(([xx, yy, zz]) => {
      let a = xx,
        bv = yy;
      if (inset === 0 && p.form === 'wave') {
        const amp = (p.waveAmplitude || 0.035) * d,
          fac = p.slug === 'the-residences-at-1428-brickell' ? 0.5 + t * 1.3 : 1;
        bv +=
          amp * fac * Math.sin((xx / w) * PI * 3.5 + t * PI * 2.3) * Math.min(1, Math.abs(yy) / (d * 0.28));
      }
      if (p.slug === 'four-seasons-fort-lauderdale') {
        const cut = Math.floor(clamp(t - 0.28 - (xx / w + 0.5) * 0.65, 0, 0.8) * 10) / 10;
        bv += d * 0.7 * cut * Math.max(0, (-yy / d) * 2);
      }
      if (p.sawtooth && inset === 0) bv += (Math.abs(((a / w) * 8) % 1) - 0.5) * 1.8 * Math.sign(bv);
      const rr = rot + q.rotation;
      return [
        a * Math.cos(rr) - bv * Math.sin(rr) + origin.x + q.x * Math.cos(rot) - q.y * Math.sin(rot),
        a * Math.sin(rr) + bv * Math.cos(rr) + origin.y + q.x * Math.sin(rot) + q.y * Math.cos(rot),
        zz,
      ];
    });
  };
  // Use a single continuous sheet behind each slab. Vertex shading describes
  // sky reflection and contact shadow without adding separate window meshes.
  const balcony = clamp(p.balconyDepth ?? 1.2, 0, Math.min(5, d * 0.19, w * 0.19));
  const stepped = ['setbacks', 'terraced'].includes(p.form) || p.slug === '619-brickell-by-nobu';
  const near = detail === 2,
    fine = near && !p.economy;
  const edge = clamp(fh * (balcony > 0.45 ? 0.089 : 0.048), 0.115, 0.34);
  const fascia = p.band ? hex(p.band) : slab;
  const stick = !!p.verticalFins;
  const stride = near ? 1 : Math.max(1, Math.ceil(bodyFloors / (p.economy ? 10 : 22)));
  const varying =
    ['taper', 'flare', 'sail', 'vase', 'wedge', 'twist'].includes(p.form) ||
    [
      'jem-private-residences',
      'una-residences',
      'ombelle-residences',
      'st-regis-residences-brickell',
      'miami-beach-club',
      'four-seasons-fort-lauderdale',
    ].includes(p.slug);
  const glassAt = (j, zi, extra = 0) => level(j, balcony + extra, zi);
  const trim = (bucket, lo, hi, col) => {
    for (let k = 0; k < lo.length; k++) {
      const m = (k + 1) % lo.length;
      b.quad(bucket, lo[k], lo[m], hi[m], hi[k], col);
    }
  };
  const floorLine = (a, lift) => a.map(([x, y, z]) => [x, y, z + lift]);
  const fullGlaze = (a, z, i) => {
    const gain = 0.76 + (0.36 * (i + 0.5)) / bodyFloors;
    for (let k = 0; k < a.length; k++) {
      const m = (k + 1) % a.length;
      const normalX = (a[m][1] - a[k][1]) / Math.max(0.01, Math.hypot(a[m][0] - a[k][0], a[m][1] - a[k][1]));
      const shade = gain * (0.98 - 0.135 * normalX + 0.043 * Math.cos(k * 1.95 + seed));
      const col = tint(glass, shade),
        head = tint(col, near ? (balcony > 0.5 ? 0.71 : 0.88) : 1);
      b.shaded('glass', a[k], a[m], z[m], z[k], col, head);
    }
  };
  // Group the vertical fins into runs that stop at each step. The previous
  // mesh generated closed rods at every bay of every single floor.
  function fins(a, z) {
    if (!near && !stick) return;
    const pitch = (p.mullionSpacing || 3.8) * (near ? (p.economy ? 2.2 : 1) : 3.8);
    for (let k = 0; k < a.length; k++) {
      const m = (k + 1) % a.length,
        u = a[k],
        v = a[m],
        length = Math.hypot(v[0] - u[0], v[1] - u[1]);
      if (length < 0.85) continue;
      const count = Math.max(1, Math.round(length / pitch));
      const nx = (v[1] - u[1]) / length,
        ny = (u[0] - v[0]) / length;
      const point = (ring, t, delta) => [
        mix(ring[k][0], ring[m][0], t) + nx * delta,
        mix(ring[k][1], ring[m][1], t) + ny * delta,
        ring[k][2],
      ];
      for (let n = 0; n < count; n++) {
        const t = (n + 0.5) / count,
          margin = (stick ? 0.145 : 0.058) / length;
        const extension = stick ? 0.27 : 0.046;
        const A = point(a, t - margin, extension),
          B = point(a, t + margin, extension);
        const C = point(z, t + margin, extension),
          D = point(z, t - margin, extension);
        b.quad(stick ? 'accent' : 'metal', A, B, C, D, stick ? accent : frame);
        if (stick && fine) {
          b.quad('metal', point(a, t - margin, 0), A, D, point(z, t - margin, 0), frame);
          b.quad('metal', B, point(a, t + margin, 0), point(z, t + margin, 0), C, frame);
        }
      }
    }
  }
  let run = 0;
  for (let i = 0; i < bodyFloors; ) {
    let j = Math.min(bodyFloors, i + stride);
    const ledge = (k) => {
      if (!stepped || k <= 0 || k >= bodyFloors) return false;
      const before = floorTransform(p, (k - 1) / bodyFloors, w, d);
      const after = floorTransform(p, k / bodyFloors, w, d);
      return (
        before.w !== after.w ||
        before.d !== after.d ||
        before.rotation !== after.rotation ||
        before.x !== after.x ||
        before.y !== after.y
      );
    };
    for (let k = i + 1; k < j; k++)
      if (ledge(k)) {
        j = k;
        break;
      }
    const outer = level(i),
      A = glassAt(i, i),
      Z = glassAt(stepped ? i : j, j);
    const band = (p.skyBands || []).some((t) => t * bodyFloors >= i - 0.5 && t * bodyFloors < j - 0.5);
    if (band) {
      const below = glassAt(i, i, 1.15),
        above = glassAt(i, j, 1.15);
      trim('glass', below, above, hex(p.bandColor || '#394954'));
      b.cap('metal', above, frame, true);
      if (!p.bandColor)
        for (let k = 0; k < A.length; k += Math.max(1, Math.floor(A.length / 9)))
          b.beam('stone', A[k], Z[k], 0.52, slab);
    } else {
      fullGlaze(A, Z, i);
      if (i === 0) b.cap('metal', A, tint(frame, 0.6), true);
    }
    const step = ledge(j);
    if (step || j === bodyFloors || (varying && j - run >= Math.max(2, Math.ceil(bodyFloors / 9))) || band) {
      if (!band) fins(glassAt(run, run), Z);
      run = j;
    }
    // Thin exposed slab edge, soffit, terrace and a narrow glass balustrade.
    // One continuous mass remains at low zoom, with no holes between floors.
    if (i % Math.max(1, p.slabEvery || 1) === 0 || (i > 0 && ledge(i))) {
      const top = floorLine(outer, edge);
      trim('slab', outer, top, tint(fascia, near ? 1 : 0.95));
      if (i > 0 && ledge(i)) {
        b.cap('slab', outer, fascia, true);
        b.cap('slab', top, fascia);
      } else if (balcony > 0.05) {
        if (near) trim('slab', A, outer, tint(slab, 0.56));
        trim('slab', top, floorLine(A, edge), tint(slab, 0.87));
      }
      if (near && balcony > 0.45) {
        const sill = floorLine(outer, edge + 0.045);
        const rail = floorLine(outer, edge + Math.min(1.03, fh * 0.31));
        trim('railing', sill, rail, tint(glass, 0.87 + (0.21 * i) / bodyFloors));
        if (fine) trim('metal', rail, floorLine(rail, 0.062), tint(frame, 1.08));
      }
    }
    if (step) b.cap('slab', level(i, 0, j), tint(slab, 0.85));
    b.proxyPart(outer, podiumH + i * fh, podiumH + j * fh, p.glass);
    i = j;
  }
  const topRing = level(stepped ? bodyFloors - 1 : bodyFloors, 0, bodyFloors);
  b.loft('accent', floorLine(topRing, -0.26), topRing, slab);
  if (p.plantedSteps && detail === 2) {
    for (let j = 1; j < bodyFloors; j++) {
      const ledge = level(j - 1, 0, j);
      for (let k = 0; k < ledge.length; k++) {
        const a = ledge[k],
          c = ledge[(k + 1) % ledge.length],
          n = Math.floor(Math.hypot(a[0] - c[0], a[1] - c[1]) / 3.8);
        for (let s = 0; s < n; s++) {
          const u = (s + 0.5) / n;
          b.box(
            'landscape',
            mix(a[0], c[0], u),
            mix(a[1], c[1], u),
            a[2],
            2.2,
            1.65,
            0.72,
            hex('#547454'),
            Math.atan2(c[1] - a[1], c[0] - a[0]),
          );
        }
      }
    }
  }
  if (p.greenEnd) {
    b.box('landscape', origin.x - w * 0.49, origin.y, podiumH, 0.65, d * 0.91, bodyH, hex('#425d43'));
  }
  if (p.goldCrown) {
    const ratio = 0.86;
    for (const sign of [-1, 1])
      for (let x = -w * 0.415; x < w * 0.425; x += 1.7)
        b.box('accent', x, (sign * d * ratio) / 2, podiumH + bodyH, 0.32, 0.48, crownH, accent);
  }
  // Diagonal exoskeleton (Santander Tower rendering): long diamonds over the whole shaft, drawn at both detail levels so it reads at map zoom
  if (p.diagrid) {
    const g = p.diagrid,
      rows = Math.max(1, Math.round(bodyFloors / (g.floors || 6))),
      off = 1.012;
    const lift = (r) => {
      const cx = r.reduce((a, v) => a + v[0], 0) / r.length,
        cy = r.reduce((a, v) => a + v[1], 0) / r.length;
      return r.map((v) => [cx + (v[0] - cx) * off, cy + (v[1] - cy) * off, v[2]]);
    };
    for (let j = 0; j < rows; j++) {
      const A = lift(level(Math.round((j * bodyFloors) / rows))),
        B = lift(level(Math.round(((j + 1) * bodyFloors) / rows))),
        n = A.length,
        st = Math.max(1, Math.round(n / (g.bays || 14)));
      for (let k = 0; k < n; k += st) {
        b.beam('accent', A[k], B[(k + st) % n], g.width || 0.55, hex(g.color || '#f2f2ef'));
        b.beam('accent', A[k], B[(k - st + n) % n], g.width || 0.55, hex(g.color || '#f2f2ef'));
      }
    }
  }
  const q = floorTransform(p, 1, w, d),
    roofZ = podiumH + bodyH;
  const crown = { ...p, shape: p.shape };
  if (crownH > 0.3 && !p.openCrown && !p.canopy) {
    if (p.slug === 'okan-tower') {
      for (let k = 0; k < 16; k++) {
        const t0 = k / 16,
          t1 = (k + 1) / 16,
          ww0 = q.w * Math.max(0.025, Math.sqrt(1 - t0 * t0)),
          ww1 = q.w * Math.max(0.025, Math.sqrt(1 - t1 * t1)),
          a = ring(p, roofZ + crownH * t0, ww0, q.d * 0.98, { ...origin, rotation: rot, detail }),
          z = ring(p, roofZ + crownH * t1, ww1, q.d * 0.98, { ...origin, rotation: rot, detail });
        b.loft('glass', a, z, glass, k === 15);
      }
      for (const yy of [-d * 0.325, d * 0.325])
        for (let k = 0; k < 32; k++) {
          const a = (PI * k) / 32,
            c = (PI * (k + 1)) / 32;
          b.beam(
            'metal',
            [origin.x + q.w * 0.354 * Math.cos(a), origin.y + yy, roofZ + crownH * Math.sin(a)],
            [origin.x + q.w * 0.354 * Math.cos(c), origin.y + yy, roofZ + crownH * Math.sin(c)],
            0.7,
            frame,
          );
        }
    } else if (p.roof === 'hipped') {
      const a = ring({ ...p, shape: 'rect' }, roofZ, q.w * 1.04, q.d * 1.04, {
        ...origin,
        rotation: rot,
        detail,
      });
      const z = ring({ ...p, shape: 'rect' }, h, q.w * 0.63, Math.max(1, q.d * 0.09), {
        ...origin,
        rotation: rot,
        detail,
      });
      b.loft('accent', a, z, hex('#a56b46'));
    } else if (p.roof === 'sloped' || p.roof === 'sail' || p.form === 'sail') {
      const base = ring(crown, roofZ, q.w * 0.99, q.d * 0.99, {
        x: origin.x + q.x,
        y: origin.y + q.y,
        rotation: rot + q.rotation,
        detail,
      });
      const top = base.map(([x, y, z]) => [
        x,
        y,
        z +
          crownH *
            (0.12 +
              0.88 *
                clamp(
                  p.crownSlopeAxis === 'y'
                    ? (y - origin.y) / Math.max(1, q.d) + 0.5
                    : (x - origin.x) / Math.max(1, q.w) + 0.5,
                  0,
                  1,
                )),
      ]);
      b.loft('glass', base, top, glass);
      b.cap('metal', top, frame);
      if (p.slug === 'hub-miami')
        for (let k = 0; k < top.length; k++) b.beam('stone', top[k], top[(k + 1) % top.length], 0.75, slab);
      if (detail > 1) {
        for (let k = 0; k < base.length; k++) b.beam('metal', base[k], top[k], 0.12, frame);
      }
    } else if (p.roof === 'disc') {
      // A broad round crown cantilevered past the shaft on a short neck (Citadel HQ rendering)
      const o = { x: origin.x + q.x, y: origin.y + q.y, rotation: rot + q.rotation, detail },
        ds = p.discScale || 1.3;
      const r0 = ring(p, roofZ, q.w * 0.82, q.d * 0.82, o),
        r1 = ring(p, roofZ + crownH * 0.3, q.w * 0.82, q.d * 0.82, o),
        r2 = ring(p, roofZ + crownH * 0.62, q.w * ds, q.d * ds, o),
        r3 = ring(p, h, q.w * ds * 0.97, q.d * ds * 0.97, o);
      b.loft('glass', r0, r1, glass, false);
      b.loft('accent', r1, r2, accent, false);
      b.loft('stone', r2, r3, slab, false);
      b.cap('stone', r3, slab);
    } else if (p.roof === 'band') {
      // A solid signage band at the top with a coloured strip under it (Santander Tower rendering)
      const o = { x: origin.x + q.x, y: origin.y + q.y, rotation: rot + q.rotation, detail };
      const r0 = ring(p, roofZ, q.w * 1.01, q.d * 1.01, o),
        r1 = ring(p, roofZ + crownH * 0.28, q.w * 1.01, q.d * 1.01, o),
        r2 = ring(p, h, q.w * 1.01, q.d * 1.01, o);
      b.loft('accent', r0, r1, accent, false);
      b.loft('stone', r1, r2, slab, false);
      b.cap('stone', r2, slab);
    } else if (p.roof === 'spire') {
      const r0 = ring(p, roofZ, q.w * 0.7, q.d * 0.7, { ...origin, rotation: rot, detail }),
        r1 = ring(p, roofZ + crownH * 0.58, q.w * 0.45, q.d * 0.45, { ...origin, rotation: rot, detail });
      b.loft('glass', r0, r1, glass);
      b.beam('metal', [origin.x, origin.y, roofZ + crownH * 0.5], [origin.x, origin.y, h], 0.5, frame);
    } else {
      const steps = p.roof === 'stepped' ? 3 : 1;
      for (let k = 0; k < steps; k++) {
        const a = 1 - (k + 1) * 0.15,
          low = roofZ + (crownH * k) / steps,
          high = roofZ + (crownH * (k + 1)) / steps;
        const r = ring(p, low, q.w * a, q.d * a, {
          x: origin.x + q.x,
          y: origin.y + q.y,
          rotation: rot + q.rotation,
          detail,
        });
        const plain = p.roof !== 'lantern' && (steps === 1 || k === steps - 1) && high - low > 2.2;
        if (plain) {
          // An inset screen below a coping. Pools only go on identified decks.
          const col = hex(p.screen || p.frame),
            roof = tint(slab, 0.74);
          const z = high - 0.24,
            lowR = r.map((v) => [v[0], v[1], low]),
            hiR = r.map((v) => [v[0], v[1], z]);
          trim('metal', lowR, hiR, tint(col, 0.82));
          const stripes = near ? Math.min(12, Math.ceil((high - low) / 0.72)) : 2;
          for (let m = 1; m < stripes; m++) {
            const a = r.map(([x, y]) => [x, y, low + ((z - low) * m) / stripes]);
            trim('slab', a, floorLine(a, 0.1), roof);
          }
          b.loft('slab', hiR, floorLine(hiR, 0.24), roof);
          if (
            p.terraceGarden &&
            near &&
            p.shape !== 'ushape' &&
            p.shape !== 'lshape' &&
            !p.poolDeck &&
            Math.min(w, d) > 14
          ) {
            const drawer = (xx) =>
              b.box(
                'landscape',
                origin.x + q.x + xx,
                origin.y + q.y,
                high,
                Math.min(5, w * 0.13),
                Math.min(d * 0.32, 8),
                0.64,
                hex('#506b4b'),
                rot + q.rotation,
              );
            drawer(-w * 0.17);
            drawer(w * 0.17);
          }
          if (p.poolDeck === 'roof' && Math.min(q.w, q.d) > 12 && p.shape !== 'ushape') {
            const len = Math.min(20, q.w * 0.48),
              depth = Math.min(6, q.d * 0.26);
            const xx = origin.x + q.x,
              yy = origin.y + q.y;
            b.box('stone', xx, yy, high, len + 1.6, depth + 1.6, 0.09, hex('#d3c9b7'), rot + q.rotation);
            b.box('pool', xx, yy, high + 0.09, len, depth, 0.06, hex('#48b0c5'), rot + q.rotation);
          }
          continue;
        }
        b.loft(
          p.roof === 'lantern' ? 'glass' : 'stone',
          r,
          r.map((v) => [v[0], v[1], high]),
          p.roof === 'lantern' ? tint(glass, 1.25) : slab,
        );
        if (p.roof === 'lantern' && detail > 1)
          for (let k = 0; k < r.length; k += 2)
            b.beam('accent', r[k], [r[k][0], r[k][1], high], 0.15, accent);
      }
    }
  }
  if (p.terraceGarden && p.openCrown && detail > 1)
    garden(b, origin.x, origin.y, roofZ + 0.03, q.w * 0.59, q.d * 0.48, seed);
  architecturalDetails(
    b,
    p,
    tower,
    { w, d, h, podiumH, bodyH, roofZ, crownH, rot, origin, level, bodyFloors },
    detail,
  );
  // Project-specific exoskeletons and architectural features, observed in references.
  if (p.slug === 'bentley-residences-sunny-isles' && detail > 1) {
    const count = 12,
      steps = 8;
    for (let j = 0; j < steps; j++)
      for (let k = 0; k < count; k++) {
        const a = (TAU * k) / count,
          aa = a + PI / count;
        const z0 = podiumH + (bodyH * j) / steps,
          z1 = podiumH + (bodyH * (j + 0.5)) / steps,
          z2 = podiumH + (bodyH * (j + 1)) / steps;
        const v = (t, z) => {
          const q = floorTransform(p, (z - podiumH) / bodyH, w, d);
          return [origin.x + Math.cos(t) * q.w * 0.51, origin.y + Math.sin(t) * q.d * 0.51];
        };
        for (const sign of [-1, 1]) {
          const mid = a + (sign * PI) / count;
          b.beam('metal', [...v(a, z0), z0], [...v(mid, z1), z1], 0.36, frame);
          b.beam('metal', [...v(mid, z1), z1], [...v(a + (sign * TAU) / count, z2), z2], 0.36, frame);
        }
      }
  }
  if (p.slug === 'hub-miami') {
    // Official exterior: a white frame around each narrow end with a zigzag brace across it
    const zt = roofZ + crownH * 0.5,
      zm = podiumH + bodyH * 0.45,
      white = hex('#eef0ea');
    for (const sx of [-1, 1]) {
      const x = origin.x + sx * w * 0.512,
        y0 = origin.y - d * 0.5,
        y1 = origin.y + d * 0.5;
      b.beam('stone', [x, y0, podiumH], [x, y0, zt], 0.9, white);
      b.beam('stone', [x, y1, podiumH], [x, y1, zt], 0.9, white);
      b.beam('stone', [x, y0, podiumH], [x, y1, zm], 0.8, white);
      b.beam('stone', [x, y1, zm], [x, y0, zt], 0.8, white);
    }
  }
  if (p.slug === 'villa-miami') {
    for (let k = 0; k < 6; k++) {
      const a = (k * TAU) / 6;
      const r = level(0),
        top = level(bodyFloors);
      b.beam(
        'accent',
        [origin.x + Math.cos(a) * w * 0.51, origin.y + Math.sin(a) * d * 0.51, podiumH],
        [origin.x + Math.cos(a) * q.w * 0.51, origin.y + Math.sin(a) * q.d * 0.51, roofZ + crownH],
        0.5,
        accent,
      );
    }
    const helipad = outline('ellipse', w * 0.72, w * 0.72, 0.1, 2).map(([x, y]) => [
      x + origin.x,
      y + origin.y,
    ]);
    b.prism('metal', helipad, h - 0.4, h, hex('#a1adae'));
  }
  if (p.slug === '888-brickell-by-dolce-gabbana') {
    for (let k = 0; k < 4; k++) {
      const x = origin.x + (-0.45 + 0.3 * k) * w;
      b.beam(
        'accent',
        [x, origin.y - d * 0.51, podiumH],
        [x, origin.y - d * 0.51, roofZ + crownH],
        0.35,
        accent,
      );
    }
    for (let i = 0; i < 5; i++)
      b.box('accent', origin.x, origin.y, roofZ + (crownH * i) / 5, w * 1.04, d * 1.04, 0.25, accent, rot);
  }
}

function architecturalDetails(b, p, t, c, detail) {
  const { w, d, h, podiumH, bodyH, roofZ, crownH, rot, origin, level, bodyFloors } = c,
    slab = hex(p.slab),
    frame = hex(p.frame),
    accent = hex(p.accent);
  const xyz = (x, y, z) => [
    origin.x + x * Math.cos(rot) - y * Math.sin(rot),
    origin.y + x * Math.sin(rot) + y * Math.cos(rot),
    z,
  ];
  const beam = (x, y, z, X, Y, Z, width, color = slab, bucket = 'stone') =>
    b.beam(bucket, xyz(x, y, z), xyz(X, Y, Z), width, color);
  const box = (x, y, z, ww, dd, hh, color = slab, bucket = 'stone') => {
    const v = xyz(x, y, z);
    b.box(bucket, v[0], v[1], z, ww, dd, hh, color, rot);
  };
  // Open rooftop portals are actual voids rather than an opaque cap.
  if (p.openCrown || p.canopy) {
    const z = roofZ,
      top = h,
      ww = w * (p.crownOverhang || 1.02),
      dd = d * (p.crownOverhang || 1.02),
      col = p.canopy ? frame : slab;
    const base = ring(
      { ...p, shape: p.crownShape || (p.shape === 'ellipse' ? 'ellipse' : 'rounded') },
      z,
      ww,
      dd,
      { ...origin, rotation: rot, detail },
    );
    for (let i = 0; i < base.length; i += Math.max(1, Math.floor(base.length / 8)))
      b.beam('stone', base[i], [base[i][0], base[i][1], top], p.canopy ? 0.45 : 0.9, col);
    const upper = base.map((v) => [v[0], v[1], top]);
    for (let i = 0; i < upper.length; i++)
      b.beam('stone', upper[i], upper[(i + 1) % upper.length], p.crownBeamM || (p.canopy ? 0.5 : 1.2), col);
    if (p.canopy)
      b.loft(
        'metal',
        upper,
        upper.map((v) => [v[0], v[1], v[2] + 0.35]),
        col,
      );
    if (p.pergola && detail > 1)
      for (let x = -ww * 0.45; x < ww * 0.48; x += 3)
        beam(x, -dd / 2, top, x, dd / 2, top, 0.22, accent, 'accent');
  }
  if ((p.grid || p.masonry) && (!p.economy || p.masonry) && detail === 2) {
    const step = p.grid || 5.5,
      thick = p.masonry ? Math.min(1.7, step * 0.26) : 0.6,
      z0 = podiumH;
    if (['setbacks', 'terraced'].includes(p.form)) {
      for (let f = 0; f < bodyFloors; f++) {
        const a = level(f, 0.1),
          z = level(f, 0.1, f + 1),
          skip = Math.max(1, Math.round(a.length / Math.max(8, ((w + d) / step) * 2)));
        for (let k = 0; k < a.length; k += skip) b.beam('stone', a[k], z[k], thick, slab);
        if (!p.economy)
          for (let k = 0; k < a.length; k++)
            b.beam('stone', a[k], a[(k + 1) % a.length], p.masonry ? 0.75 : 0.32, slab);
      }
    } else
      for (const side of [-1, 1]) {
        for (let x = -w / 2 + 0.5; x < w / 2; x += step)
          beam(x, side * d * 0.502, z0, x, side * d * 0.502, roofZ, thick);
        for (let y = -d / 2 + 0.5; y < d / 2; y += step)
          beam(side * w * 0.502, y, z0, side * w * 0.502, y, roofZ, thick);
        for (let f = 0; f <= bodyFloors; f++) {
          const z = z0 + (bodyH * f) / bodyFloors;
          beam(-w / 2, side * d * 0.502, z, w / 2, side * d * 0.502, z, p.masonry ? 0.85 : 0.32);
          beam(side * w * 0.502, -d / 2, z, side * w * 0.502, d / 2, z, p.masonry ? 0.85 : 0.32);
        }
      }
  }
  if (p.fullRibs) {
    for (let i = 0; i <= p.fullRibs; i++) {
      const x = -w * 0.48 + (w * 0.96 * i) / p.fullRibs;
      for (const side of [-1, 1])
        beam(x, side * d * 0.49, podiumH, x, side * d * 0.49, h, 0.75, p.ribColor ? hex(p.ribColor) : slab);
    }
  }
  if (p.facadePortals) {
    const n = p.facadePortals,
      bay = p.cornerArch ? w * 0.22 : w / n,
      z0 = p.portalBase ?? podiumH,
      top = p.portalTop ?? roofZ;
    for (let i = 0; i < n; i++) {
      const x = -w / 2 + bay * (i + 0.5),
        ww = bay * 0.85,
        r = ww * 0.2;
      for (const side of p.cornerArch ? [-1] : [-1, 1]) {
        // portalFlat: square-headed frames (posts and a straight lintel) where the design has no arches
        if (p.portalFlat) {
          beam(x - ww / 2, side * d * 0.51, z0, x - ww / 2, side * d * 0.51, top, 0.8);
          beam(x + ww / 2, side * d * 0.51, z0, x + ww / 2, side * d * 0.51, top, 0.8);
          beam(x - ww / 2, side * d * 0.51, top, x + ww / 2, side * d * 0.51, top, 0.8);
          continue;
        }
        beam(x - ww / 2, side * d * 0.51, z0, x - ww / 2, side * d * 0.51, top - r, 0.8);
        beam(x + ww / 2, side * d * 0.51, z0, x + ww / 2, side * d * 0.51, top - r, 0.8);
        for (let j = 0; j < 8; j++) {
          const a = (PI * j) / 8,
            aa = (PI * (j + 1)) / 8;
          beam(
            x + (ww / 2) * Math.cos(a),
            side * d * 0.51,
            top - r + r * Math.sin(a),
            x + (ww / 2) * Math.cos(aa),
            side * d * 0.51,
            top - r + r * Math.sin(aa),
            0.8,
          );
        }
      }
    }
  }
  if (p.slug === 'hq-residences-miami') {
    const steps = Math.max(3, Math.round(bodyFloors / 7)),
      count = 8;
    for (let j = 0; j < steps; j++)
      for (let k = 0; k < count; k++)
        for (const sign of [-1, 1]) {
          const a = (TAU * k) / count,
            aa = a + (sign * TAU) / count,
            z0 = podiumH + (bodyH * j) / steps,
            z1 = podiumH + (bodyH * (j + 1)) / steps;
          const edge = (a, z) => xyz(Math.cos(a) * w * 0.54, Math.sin(a) * d * 0.54, z);
          b.beam('stone', edge(a, z0), edge(aa, z1), 1.05, slab);
        }
  }
  if (p.slug === 'hub-miami') {
    const x = w * 0.515;
    beam(x, -d * 0.47, podiumH, x, d * 0.47, h * 0.55, 1.5);
    beam(x, d * 0.47, h * 0.55, x, -d * 0.47, h * 0.92, 1.5);
  }
  // (Lofty Brickell's facade oval removed 3 Dec 2026: neither its design note nor the published descriptions mention one; its rooftop halo is the open crown)
  if (p.slug === 'villa-miami') {
    for (const side of [-1, 1]) {
      beam(-w * 0.48, side * d * 0.48, podiumH, -w * 0.3, side * d * 0.3, h * 0.18, 1, accent, 'accent');
      beam(w * 0.48, side * d * 0.48, podiumH, w * 0.3, side * d * 0.3, h * 0.18, 1, accent, 'accent');
    }
    const rr = ring(p, h - 0.7, w * 1.04, d * 1.04, { ...origin, rotation: rot, detail });
    for (let i = 0; i < rr.length; i++) b.beam('accent', rr[i], rr[(i + 1) % rr.length], 1.8, accent);
  }
  if (p.slug === 'st-regis-residences-brickell')
    beam(w * 0.25, 0, h * 0.95, w * 0.25, 0, h * 1.045, 0.35, frame, 'metal');
  if (p.slug === 'e11even-residences-beyond') {
    const r = ring({ shape: 'ellipse' }, h + 0.3, w * 0.6, w * 0.6, { ...origin, detail });
    b.loft(
      'metal',
      r,
      r.map((v) => [v[0], v[1], v[2] + 0.3]),
      frame,
    );
  }
  if (p.slug === 'duos-wynwood' && detail > 1) {
    const bay = w / 5,
      fh = bodyH / bodyFloors;
    for (let k = 0; k < 5; k++)
      for (let f = k % 3; f < bodyFloors; f += 3) {
        const x = -w / 2 + bay * k,
          y = -d * 0.53,
          z = podiumH + f * fh,
          top = Math.min(roofZ, z + fh * (2 + (k % 2)));
        beam(x, y, z, x, y, top, 0.65);
        beam(x + bay, y, z, x + bay, y, top, 0.65);
        beam(x, y, z, x + bay, y, z, 0.65);
        beam(x, y, top, x + bay, y, top, 0.65);
      }
  }
  if (p.slug === '619-brickell-by-nobu')
    for (let k = 1; k < 5; k++) {
      const z = podiumH + (bodyH * k) / 5;
      garden(b, origin.x, origin.y, z, w * 0.28, d * 0.25, hash(p.slug) + k);
    }
  // Extend roof silhouettes into the low-detail fallback geometry too.
  if (crownH > 0.3 && !p.openCrown && !p.canopy) b.proxyPart(level(bodyFloors), roofZ, h, p.slab);
}
function townhomes(b, p, detail) {
  const count = p.slug === 'bay-villas' ? 10 : 5;
  for (const row of p.towers) {
    const alongY = p.slug === 'bay-villas',
      unit = (alongY ? row.depthM : row.widthM) / count;
    for (let i = 0; i < count; i++) {
      const x = row.x + (alongY ? 0 : -row.widthM / 2 + unit * (i + 0.5)),
        y = row.y + (alongY ? -row.depthM / 2 + unit * (i + 0.5) : 0),
        w = alongY ? row.widthM : unit - 0.18,
        d = alongY ? unit - 0.18 : row.depthM;
      const q = {
        ...p,
        shape: 'rect',
        form: 'straight',
        podiumFloors: 1,
        widthM: w,
        depthM: d,
        grid: 3.5,
        openCrown: true,
        canopy: false,
        pergola: true,
        crownRatio: 0.17,
        roof: 'flat',
        masonry: true,
        balconyDepth: 0.4,
        fullRibs: 0,
      };
      podium(
        b,
        {
          ...q,
          podiumX: x,
          podiumY: y,
          podiumShape: 'rect',
          podiumWidthM: w,
          podiumDepthM: d,
          entry: false,
          planting: false,
        },
        detail,
      );
      regularTower(b, q, { x, y, widthM: w, depthM: d, heightRatio: 1 }, detail);
      const outside = alongY ? Math.sign(row.x) : Math.sign(row.y);
      if (alongY)
        b.box(
          'accent',
          x + outside * w * 0.505,
          y - d * 0.25,
          0.2,
          0.2,
          d * 0.35,
          p.height * 0.79,
          hex(p.accent),
        );
      else
        b.box(
          'accent',
          x - w * 0.25,
          y + outside * d * 0.505,
          0.2,
          w * 0.35,
          0.2,
          p.height * 0.79,
          hex(p.accent),
        );
    }
  }
}

function delano(b, p, detail) {
  // The ends converge into the asymmetrical split crown. The former two
  // rooftop volumes left daylight between the top storeys and the cap.
  podium(b, p, detail);
  const base = {
    ...p,
    height: p.height * 0.825,
    floors: Math.round(p.floors * 0.825),
    roof: 'flat',
    crownRatio: 0,
    form: 'sail',
  };
  regularTower(b, base, { x: 0, y: 0, widthM: p.widthM, depthM: p.depthM }, detail);
  const count = 16;
  const loop = (i, side) => {
    const u = i / count,
      k = side < 0 ? 0.175 : 0.113,
      span = p.widthM * (0.52 - 0.28 * u * u);
    const xx = p.widthM * (side * (0.235 + 0.035 * u) + 0.096 - 0.092 * u);
    return ring(p, p.height * (0.825 + k * u), span, p.depthM * (0.92 - 0.62 * u), { x: xx, detail });
  };
  for (const side of [-1, 1]) {
    for (let i = 0; i < count; i++) {
      const A = loop(i, side),
        Z = loop(i + 1, side);
      b.loft('glass', A, Z, hex(p.glass), false);
      if (detail === 2 || i % 2 === 0)
        b.loft(
          'slab',
          A,
          A.map(([x, y, z]) => [x, y, z + 0.14]),
          hex(p.slab),
          false,
        );
      if (i === count - 1) b.cap('accent', Z, hex(p.accent));
    }
  }
  b.box(
    'glass',
    p.widthM * 0.08,
    0,
    p.height * 0.855,
    p.widthM * 0.45,
    p.depthM * 0.55,
    p.height * 0.021,
    hex(p.glass),
  );
}
function mercedes(b, p, detail) {
  podium(b, { ...p, podiumWidthM: 105, podiumDepthM: 55 }, detail);
  const parts = [
    [-24, 0, 0, 50, 36, 0.43],
    [28, 0, 0, 37, 36, 0.43],
    [0, 0, 0.43, 100, 37, 0.22],
    [-23, 0, 0.65, 51, 36, 0.3],
    [29, 0, 0.65, 37, 32, 0.35],
  ];
  for (const [x, y, z, w, d, f] of parts) {
    const q = {
      ...p,
      form: 'straight',
      roof: 'flat',
      crownRatio: 0,
      height: p.height * f,
      floors: Math.max(3, Math.round(p.floors * f)),
      podiumFloors: z === 0 ? p.podiumFloors : 0,
      podiumH: z === 0 ? baseHeight(p) : 0,
      widthM: w,
      depthM: d,
    };
    const part = new Builder(q);
    regularTower(part, q, { x, y, widthM: w, depthM: d }, detail);
    mergeBuilder(b, part, p.height * z);
  }
}
function mergeBuilder(b, part, dz = 0) {
  for (const [k, g] of Object.entries(part.groups)) {
    const target = b.groups[k] || (b.groups[k] = { positions: [], normals: [], colors: [] });
    for (let i = 0; i < g.positions.length; i++)
      target.positions.push(g.positions[i] + (i % 3 === 2 ? dz : 0));
    for (const n of g.normals) target.normals.push(n);
    for (const n of g.colors) target.colors.push(n);
  }
  for (const q of part.proxy) b.proxy.push({ ...q, base: q.base + dz, height: q.height + dz });
}
function offsetBlocks(b, p, detail) {
  const n = p.slug === '42-pine' ? 4 : 3,
    ww = p.widthM / n,
    fh = p.height / Math.max(2, p.floors);
  for (let i = 0; i < n; i++) {
    const t = {
      x: -p.widthM / 2 + ww * (i + 0.5),
      y: (i % 2 ? 1 : -1) * p.depthM * 0.07,
      widthM: ww * 1.05,
      depthM: p.depthM * (i % 2 ? 0.9 : 1),
      heightRatio: i % 2 ? 0.9 : 1,
    };
    const h = p.slug === '42-pine' ? 1 : Math.max(p.podiumFloors, 1);
    if (!i) podium(b, { ...p, podiumFloors: h }, detail);
    regularTower(
      b,
      {
        ...p,
        form: 'setbacks',
        podiumFloors: h,
        masonry: false,
        grid: ww * 0.5,
        balconyDepth: 2.2,
        roof: 'flat',
      },
      t,
      detail,
    );
  }
}
function projectExtras(b, p, detail) {
  const ts = p.towers || [],
    slab = hex(p.slab),
    glass = hex(p.glass),
    accent = hex(p.accent);
  if (['the-delmore-surfside', 'la-baia-bay-harbor'].includes(p.slug) && ts.length > 1) {
    const a = ts[0],
      c = ts[1],
      z = p.height * 0.94,
      x = (a.x + c.x) / 2,
      y = (a.y + c.y) / 2,
      w = Math.abs(c.x - a.x),
      d = 6;
    b.box('glass', x, y, z, w, d, 2, hex('#4c9eae'));
    b.box('stone', x, y, z - 0.35, w, d, 0.35, slab);
  }
  if (p.slug === 'the-residences-at-1428-brickell' && detail > 1) {
    const h = (p.podiumFloors * p.height) / p.floors,
      w = p.podiumWidthM || p.widthM * p.podiumWidthFactor,
      d = p.podiumDepthM || p.depthM * p.podiumDepthFactor;
    for (let x = -w / 2; x < w / 2; x += 1.2)
      for (const sign of [-1, 1])
        b.beam('stone', [x, sign * d * 0.505, 0], [x, sign * d * 0.505, h], 0.45, slab);
  }
  if (p.slug === '888-brickell-by-dolce-gabbana') {
    const h = Math.min(baseHeight(p), (p.podiumFloors * p.height) / p.floors),
      w = p.widthM * p.podiumWidthFactor,
      d = p.depthM * p.podiumDepthFactor;
    for (let x = -w / 2 + 1; x < w / 2; x += 5)
      for (const side of [-1, 1]) b.box('accent', x, side * d * 0.505, 0, 1.7, 0.8, h * 0.95, accent);
    for (let x = -p.widthM * 0.5; x <= p.widthM * 0.51; x += 3)
      for (const side of [-1, 1])
        b.beam(
          'metal',
          [x, side * p.depthM * 0.5, p.height * 0.975],
          [x, side * p.depthM * 0.5, p.height],
          0.38,
          hex('#343a39'),
        );
  }
  if (p.slug === 'natiivo-fort-lauderdale') {
    const h = (p.podiumFloors * p.height) / p.floors,
      w = p.widthM * p.podiumWidthFactor,
      d = p.depthM * p.podiumDepthFactor,
      bay = 7;
    for (let x = -w / 2 + bay / 2; x < w / 2; x += bay) {
      for (const side of [-1, 1]) {
        const y = side * d * 0.506;
        for (const xx of [x - bay * 0.4, x + bay * 0.4])
          b.beam('stone', [xx, y, 0], [xx, y, h * 0.7], 0.8, slab);
        for (let j = 0; j < 16; j++) {
          const a = (PI * j) / 16,
            c = (PI * (j + 1)) / 16;
          b.beam(
            'stone',
            [x + bay * 0.4 * Math.cos(a), y, h * 0.7 + bay * 0.4 * Math.sin(a)],
            [x + bay * 0.4 * Math.cos(c), y, h * 0.7 + bay * 0.4 * Math.sin(c)],
            0.8,
            slab,
          );
        }
      }
    }
  }
  if (p.slug === 'ponce-park') {
    b.box('stone', 0, 0, p.height, p.widthM * 0.1, p.depthM * 0.16, p.height * 0.12, slab);
  }
  if (p.slug === 'anantara-miami-resort-residences') {
    const h = (p.podiumFloors * p.height) / p.floors,
      w = p.widthM * p.podiumWidthFactor,
      d = p.depthM * p.podiumDepthFactor;
    for (let x = -w / 2; x < w / 2; x += 6)
      for (const sign of [-1, 1])
        b.beam(
          'accent',
          [x, -d * 0.51, 0],
          [clamp(x + sign * 12, -w / 2, w / 2), -d * 0.51, h],
          0.35,
          accent,
        );
    const r = ring({ shape: 'ellipse' }, p.height, p.widthM * 0.6, p.widthM * 0.6, { detail });
    b.loft(
      'metal',
      r,
      r.map((v) => [v[0], v[1], v[2] + 0.3]),
      accent,
    );
  }
  if (p.slug === 'the-perigon') {
    // Lift sculpted volumes over a light colonnade without altering their roof heights.
    for (const t of ts)
      for (const x of [-0.3, 0.3])
        for (const y of [-0.3, 0.3])
          b.beam(
            'stone',
            [t.x + x * t.widthM, t.y + y * t.depthM, 0],
            [t.x + x * t.widthM, t.y + y * t.depthM, 5],
            0.55,
            slab,
          );
  }
}

function garden(b, x, y, z, w, d, seed) {
  b.box('landscape', x, y, z, w, d, 0.18, hex('#5b7562'));
  for (let k = 0; k < 8; k++) {
    const xx = x + (rand(seed + k * 93) - 0.5) * w * 0.85,
      yy = y + (rand(seed + k * 97) - 0.5) * d * 0.85,
      rr = 0.7 + rand(seed + k * 111) * 0.7;
    b.box('stone', xx, yy, z, rr * 2.2, rr * 2.2, 0.6, hex('#b7b7a5'));
    const pts = outline('ellipse', rr * 2, rr * 2, 0.1, 0);
    b.loft(
      'landscape',
      pts.map((p) => [p[0] + xx, p[1] + yy, z + 0.6]),
      pts.map((p) => [p[0] * 0.45 + xx, p[1] * 0.45 + yy, z + 2.2]),
      hex('#456c52'),
    );
  }
}

// Recess the glazed wall inside the column line. Use only the residual area
// outside the occupied plates for a deck. Site furnishings are schematic.
function palm(b, x, y, z, h, seed) {
  const tx = x + 0.19,
    ty = y + 0.25;
  b.beam('stone', [x, y, z], [tx, ty, z + h], 0.23, hex('#836e58'));
  for (let j = 0; j < 8; j++) {
    const a = j * 2.399 + seed,
      L = h * (0.28 + 0.17 * rand(seed + j)),
      u = Math.cos(a),
      v = Math.sin(a);
    const tip = [tx + u * L, ty + v * L, z + h - 0.16 * L],
      root = [tx, ty, z + h],
      k = 0.54 * L;
    const P = (s) => [tx + u * k - v * s, ty + v * k + u * s, z + h + L * 0.22];
    const green = hex(j % 2 ? '#4c7350' : '#638759');
    for (const s of [-0.15, 0.15]) {
      const m = P(s * L),
        c = P(0);
      c[2] += 0.13;
      const face = (a, b1, c1) =>
        s < 0 ? b.tri('landscape', a, b1, c1, green) : b.tri('landscape', a, c1, b1, green);
      face(root, m, c);
      face(c, m, tip);
    }
  }
}
function baseHeight(p) {
  const f = p.floors || Math.round(p.height / 3.5);
  return Math.max(
    p.openGround || 0,
    Math.min(0.48 * p.height, p.podiumH ?? ((p.podiumFloors || 0) * p.height) / Math.max(f, 2)),
  );
}
function podium(b, p, detail) {
  const z = baseHeight(p);
  if (z < 1) return;
  if (p.curve) {
    const ringAt = (scale, h) => ring(p, h, p.widthM * scale, p.depthM * scale, { detail });
    b.cap('landscape', ringAt(1.022, 0.035), hex('#c5bfb1'));
    b.loft('lit', ringAt(0.978, 0), ringAt(0.978, z - 0.3), hex('#d0b590'));
    b.loft('stone', ringAt(1, z - 0.3), ringAt(1, z), hex(p.slab));
    return;
  }
  const w = p.podiumWidthM || p.widthM * (p.podiumWidthFactor || 1.35);
  const d = p.podiumDepthM || p.depthM * (p.podiumDepthFactor || 1.3);
  const x = p.podiumX || 0,
    y = p.podiumY || 0,
    slab = hex(p.slab),
    frame = hex(p.frame);
  const shape =
    p.podiumShape || (p.shape === 'ushape' ? 'ushape' : p.shape === 'ellipse' ? 'ellipse' : 'rounded');
  const plan = outline(shape, w, d, Math.min(p.cornerRadius || 0.06, 0.095), detail);
  const band = (along, zz) =>
    plan.map(([u, v]) => [x + u * (1 + (2 * along) / w), y + v * (1 + (2 * along) / d), zz]);
  const n = Math.max(1, p.podiumFloors || 1),
    lobby = Math.min(z, Math.max(3.45, Math.min(6.2, (z / n) * 1.45)));
  const deep = Math.min(1.85, Math.min(w, d) * 0.075),
    stone = tint(slab, 0.85);
  const run = (mat, a, h0, h1, col, caps = false) => {
    if (h1 - h0 > 0.001) b.loft(mat, band(a, h0), band(a, h1), col, caps);
  };
  b.proxyPart(band(0, 0), 0, z, p.slab);
  // Shaded paving and stone sill. The curb traces the plan, not its bounding box.
  if (!p.annex) {
    b.cap('landscape', band(0.95, 0.03), hex('#c5bfb1'));
    b.cap('landscape', band(0.26, 0.06), hex('#8a857a'));
    b.cap('landscape', band(-0.44, 0.08), hex('#66635f'));
  }
  run('stone', -deep + 0.12, 0.07, 0.37, tint(stone, 0.71), true);
  run('lit', -deep, 0.36, lobby - 0.36, hex(p.lobbyTone || '#d9bb95'));
  run('metal', -deep, lobby - 0.36, lobby - 0.25, tint(frame, 0.5));
  run('stone', 0.13, lobby - 0.25, lobby, slab, true);
  if (detail === 2) {
    const perimeter = band(-0.25, 0),
      line = band(-deep + 0.05, 0);
    let front = null;
    for (let i = 0; i < plan.length; i++) {
      const a = perimeter[i],
        k = (i + 1) % plan.length,
        c = perimeter[k],
        len = Math.hypot(a[0] - c[0], a[1] - c[1]);
      if (len < 2.9) continue;
      const bays = Math.max(1, Math.round(len / 6.2)),
        angle = Math.atan2(c[1] - a[1], c[0] - a[0]);
      for (let m = 0; m < bays; m++) {
        const t = (m + 0.5) / bays;
        b.box('stone', mix(a[0], c[0], t), mix(a[1], c[1], t), 0.08, 0.48, 0.49, lobby - 0.31, stone, angle);
        if (!p.economy)
          for (let j = 0; j < 2; j++) {
            const f = (m + j * 0.5) / bays;
            b.box(
              'metal',
              mix(line[i][0], line[k][0], f),
              mix(line[i][1], line[k][1], f),
              0.35,
              0.1,
              0.13,
              lobby - 0.65,
              tint(frame, 0.64),
              angle,
            );
          }
      }
      if (!front || a[1] + c[1] - len * 0.17 < front.sy - front.len * 0.17)
        front = { a, c, angle, len, sy: a[1] + c[1] };
    }
    if (front && !p.annex && Math.min(w, d) > 10) {
      const { a, c, angle, len } = front,
        xx = (a[0] + c[0]) / 2,
        yy = (a[1] + c[1]) / 2;
      const L = Math.min(11, len * 0.67);
      if (len > 7 && p.entry !== false) {
        b.box('metal', xx, yy, lobby - 0.94, L, 3, 0.16, tint(frame, 0.65), angle);
        b.box('stone', xx, yy, lobby - 0.78, L, 3, 0.12, slab, angle);
      }
      if (len > 13 && p.planting !== false) {
        for (const sign of [-1, 1]) {
          const px = xx + sign * len * 0.365,
            py = yy - 0.45;
          b.box('stone', px, py, 0.06, 3.8, 1.35, 0.46, stone, angle);
          b.box('landscape', px, py, 0.52, 3.64, 1.19, 0.38, hex('#527254'), angle);
          if (!p.economy) palm(b, px, py, 0.8, Math.min(7.1, z * 0.52 + 3.6), sign * 3);
        }
      }
    }
  }
  if (z > lobby + 0.05) {
    const baseTone = hex(p.screen || p.slab),
      dark = tint(baseTone, 0.43);
    const count = Math.max(1, n - 1),
      fh = (z - lobby) / count;
    for (let i = 0; i < count; i++) {
      const h = lobby + fh * i;
      const amenity = i === count - 1 && n >= 5 && !p.annex;
      run(
        amenity ? 'glass' : 'stone',
        -0.11,
        h,
        h + fh * 0.84,
        amenity ? hex(p.glass) : tint(baseTone, 0.81),
      );
      run('metal', -0.11, h + fh * 0.84, h + fh * 0.91, dark);
      run('slab', p.waveBase ? 0.24 * Math.sin(i) : 0, h + fh * 0.91, h + fh, slab);
      if (p.greenBase) run('landscape', 0.06, h + 0.25, h + Math.min(1.22, fh * 0.56), hex('#546d4c'));
      if (!amenity && detail === 2 && !p.economy)
        for (const r of [0.22, 0.45, 0.68])
          run('stone', -0.072, h + r * fh, h + r * fh + 0.095, tint(baseTone, 0.96));
    }
    if (detail === 2) {
      const rim = band(0.015, lobby),
        top = z - lobby;
      for (let i = 0; i < rim.length; i++) {
        const [a, b0] = rim[i],
          [c, e] = rim[(i + 1) % rim.length];
        const len = Math.hypot(a - c, b0 - e);
        if (len < 1) continue;
        const count = Math.ceil(len / (p.economy ? 5.5 : 2.35));
        for (let j = 0; j < count; j++) {
          const pilaster = j % 4 === 0;
          b.box(
            'stone',
            mix(a, c, j / count),
            mix(b0, e, j / count),
            lobby,
            pilaster ? 0.46 : 0.18,
            pilaster ? 0.48 : 0.3,
            top,
            pilaster ? slab : tint(stone, 0.86),
            Math.atan2(e - b0, c - a),
          );
        }
      }
    }
  }
  run('slab', 0.18, z - 0.18, z, slab, true);
  b.cap('landscape', band(-0.2, z + 0.035), hex('#cabda6'));
  if (p.annex || shape === 'ushape') return;
  if (detail === 2 && n > 1) {
    run('glass', -0.19, z + 0.04, z + 0.85, tint(hex(p.glass), 1.02));
    run('metal', -0.19, z + 0.85, z + 0.93, tint(frame, 0.94));
  }
  const plates = p.towers?.length ? p.towers : [{ x: 0, y: 0, widthM: p.widthM, depthM: p.depthM }];
  const sides = [];
  for (const axis of [0, 1])
    for (const sign of [-1, 1]) {
      const edge = Math.max(
        ...plates.map((t) => {
          const ang = ((t.rotation || 0) * PI) / 180;
          const a = axis ? t.depthM : t.widthM,
            c = axis ? t.widthM : t.depthM;
          return (
            sign * (axis ? t.y : t.x) + 0.5 * (Math.abs(a * Math.cos(ang)) + Math.abs(c * Math.sin(ang)))
          );
        }),
      );
      const room = sign * (axis ? y : x) + (axis ? d : w) / 2 - edge;
      sides.push({ axis, room, mid: sign * (edge + 0.5 * room), span: axis ? w : d });
    }
  const { room, mid, axis, span } = sides.sort((a, b) => b.room - a.room)[0];
  if (room > 5 && span > 10 && shape !== 'ellipse') {
    const xx = axis ? x : mid,
      yy = axis ? mid : y,
      l = Math.min(span * 0.42, 26),
      r = Math.min(7, room * 0.45);
    if (p.poolDeck === 'podium' && room > 7) {
      b.box('stone', xx, yy, z + 0.055, axis ? l + 1 : r + 1, axis ? r + 1 : l + 1, 0.12, slab);
      b.box('pool', xx, yy, z + 0.18, axis ? l : r, axis ? r : l, 0.08, hex('#3aabc4'));
    }
    if (detail === 2 && (p.terraceGarden || p.poolDeck === 'podium')) {
      for (const s of [-1, 1]) {
        const u = xx + (axis ? s * 0.32 * span : 0),
          v = yy + (axis ? 0 : s * 0.32 * span);
        b.box('landscape', u, v, z + 0.05, 3, 3, 0.55, hex('#547854'));
        palm(b, u, v, z + 0.52, 4.5, s + 8);
      }
    }
  }
}
function cubes(b, p, detail) {
  const w = p.widthM,
    d = p.depthM,
    glass = hex(p.glass),
    frame = hex(p.frame),
    slab = hex(p.slab);
  const total = p.slug === 'waldorf-astoria-residences-miami' ? 9 : 5,
    h = p.height / total;
  const offsets =
    p.slug === 'waldorf-astoria-residences-miami'
      ? [
          [0, 0],
          [-0.1, 0.03],
          [0.05, 0.04],
          [-0.12, 0],
          [0.08, -0.04],
          [0.18, 0.01],
          [0.04, 0.08],
          [0.16, 0.1],
          [0.01, 0.05],
        ]
      : [
          [0, 0],
          [0.12, 0.02],
          [-0.08, -0.05],
          [0.05, 0.06],
          [-0.12, 0],
        ];
  for (let i = 0; i < total; i++) {
    const [ox, oy] = offsets[i],
      x = w * ox,
      y = d * oy,
      ww = w * (i < 2 ? 1.08 : 1),
      dd = d * (i < 2 ? 1.05 : 1),
      z = i * h;
    b.box('glass', x, y, z + 0.35, ww, dd, h - 0.7, glass);
    b.box('metal', x, y, z, ww + 0.3, dd + 0.3, 0.35, frame);
    b.box('metal', x, y, z + h - 0.35, ww + 0.3, dd + 0.3, 0.35, frame);
    const levels = Math.max(3, Math.round((p.floors || 90) / total)),
      fh = (h - 0.7) / levels;
    for (let f = 1; f < levels; f++)
      b.box('metal', x, y, z + 0.35 + f * fh, ww + 0.12, dd + 0.12, 0.12, tint(frame, 0.8));
    if (detail > 1) {
      for (let k = 0; k <= Math.round(ww / 3); k++) {
        const xx = x - ww / 2 + (k * ww) / Math.round(ww / 3);
        for (const yy of [y - dd / 2, y + dd / 2])
          b.beam('metal', [xx, yy, z + 0.35], [xx, yy, z + h - 0.35], 0.09, frame);
      }
      for (let k = 0; k <= Math.round(dd / 3); k++) {
        const yy = y - dd / 2 + (k * dd) / Math.round(dd / 3);
        for (const xx of [x - ww / 2, x + ww / 2])
          b.beam('metal', [xx, yy, z + 0.35], [xx, yy, z + h - 0.35], 0.09, frame);
      }
    }
    b.proxyPart(
      outline('rect', ww, dd).map(([a, c]) => [a + x, c + y]),
      z,
      z + h,
      p.glass,
    );
  }
}

function compose(profile, detail, economy) {
  const p = {
    shape: 'rounded',
    form: 'straight',
    widthM: 36,
    depthM: 30,
    height: 100,
    floors: 28,
    cornerRadius: 0.14,
    glass: '#779ca8',
    slab: '#e8e7e0',
    frame: '#bcc6c8',
    accent: '#b1a28a',
    ...profile,
    economy,
  };
  if (!p.podiumFloors && !p.openGround && !['bay-villas', 'villa17', '42-pine'].includes(p.slug)) {
    p.podiumFloors = 1;
    p.podiumWidthFactor = p.podiumDepthFactor = 1;
    p.podiumShape = p.shape;
  }
  if (p.towers?.length > 1 && !p.filed && !p.noBase && !p.podiumWidthM) {
    const bounds = (axis) => {
      const pts = p.towers.flatMap((t) => {
        const angle = (t.rotation * PI) / 180 || 0;
        const half =
          (Math.abs(Math.cos(angle)) * (axis ? t.depthM : t.widthM) +
            Math.abs(Math.sin(angle)) * (axis ? t.widthM : t.depthM)) *
          0.5;
        const centre = (axis ? t.y : t.x) || 0;
        return [centre - half, centre + half];
      });
      return [(Math.max(...pts) + Math.min(...pts)) / 2, Math.max(...pts) - Math.min(...pts)];
    };
    const [x, w] = bounds(0),
      [y, d] = bounds(1);
    p.podiumX = x;
    p.podiumY = y;
    p.podiumWidthM = Math.max(w + 0.7, p.widthM * (p.podiumWidthFactor || 1));
    p.podiumDepthM = Math.max(d + 0.7, p.depthM * (p.podiumDepthFactor || 1));
  }
  const b = new Builder(p);
  if (p.slug === 'waldorf-astoria-residences-miami') cubes(b, p, detail);
  else if (['bay-villas', 'villa17'].includes(p.slug)) townhomes(b, p, detail);
  else if (p.slug === 'delano-residences-miami') delano(b, p, detail);
  else if (p.slug === 'mercedes-benz-places-miami') mercedes(b, p, detail);
  else if (['42-pine', 'alchemy-wynwood-residences'].includes(p.slug)) offsetBlocks(b, p, detail);
  else {
    if (!p.noBase && !p.separate) podium(b, p, detail);
    // low buildings the filed drawings show standing apart from the tower (a detached garage, say)
    for (const a of p.annexes || [])
      podium(
        b,
        {
          ...p,
          widthM: a.w,
          depthM: a.d,
          annex: true,
          podiumH: a.h,
          terraceGarden: false,
          podiumShape: 'rounded',
          podiumFloors: Math.max(
            1,
            Math.round(a.h / (p.height / Math.max(2, p.floors || Math.round(p.height / 3.5)))),
          ),
          podiumWidthM: a.w,
          podiumDepthM: a.d,
          podiumX: a.x,
          podiumY: a.y,
        },
        detail,
      );
    let towers = p.towers?.length
      ? p.towers
      : [{ x: 0, y: 0, widthM: p.widthM, depthM: p.depthM, heightRatio: 1 }];
    if (p.form === 'pinwheel' && towers.length === 1)
      towers = [
        {
          x: -p.widthM * 0.35,
          y: -p.depthM * 0.25,
          widthM: p.widthM * 0.58,
          depthM: p.depthM * 0.6,
          heightRatio: 0.82,
          rotation: -25,
        },
        {
          x: p.widthM * 0.28,
          y: -p.depthM * 0.1,
          widthM: p.widthM * 0.6,
          depthM: p.depthM * 0.6,
          heightRatio: 1,
          rotation: 25,
        },
        {
          x: 0,
          y: p.depthM * 0.36,
          widthM: p.widthM * 0.58,
          depthM: p.depthM * 0.6,
          heightRatio: 0.9,
          rotation: -25,
        },
      ];
    for (let i = 0; i < towers.length; i++) {
      const t = towers[i],
        override = { ...(t.profile || {}) };
      if (p.separate)
        podium(
          b,
          { ...p, podiumX: t.x, podiumY: t.y, podiumWidthM: t.widthM + 1, podiumDepthM: t.depthM + 1 },
          detail,
        );
      if (p.slug === 'woma-wynwood') {
        override.slab = ['#b8543e', '#243b49', '#bb8a36'][i];
        override.frame = override.slab;
        override.masonry = true;
        override.grid = 4;
        override.form = 'straight';
      }
      regularTower(b, { ...p, ...override }, t, detail);
    }
    if (p.slug === 'faena-residences-miami' && towers.length > 1) {
      const a = towers[0],
        c = towers[1],
        z = p.height * 0.86,
        w = Math.abs(c.x - a.x) + (a.widthM + c.widthM) * 0.38;
      for (let i = 0; i < 3; i++)
        b.box(
          i === 1 ? 'glass' : 'accent',
          (a.x + c.x) / 2,
          (a.y + c.y) / 2,
          z + i * p.height * 0.018,
          w,
          Math.min(a.depthM, c.depthM) * 0.7,
          p.height * 0.018,
          i === 1 ? hex(p.glass) : hex(p.accent),
        );
    }
  }
  projectExtras(b, p, detail);
  // Enforce the specified overall height after the crown and trim are in place.
  let maximum = 0;
  for (const { positions } of Object.values(b.groups))
    for (let j = 2; j < positions.length; j += 3) maximum = Math.max(maximum, positions[j]);
  if (maximum > 0 && Math.abs(p.height - maximum) > 0.001) {
    const ratio = p.height / maximum;
    for (const { positions, normals } of Object.values(b.groups))
      for (let j = 2; j < positions.length; j += 3) {
        positions[j] *= ratio;
        normals[j] /= ratio;
        const len = Math.hypot(normals[j - 2], normals[j - 1], normals[j]);
        for (let k = j - 2; k <= j; k++) normals[k] /= len;
      }
    for (const part of b.proxy) {
      part.base *= ratio;
      part.height *= ratio;
    }
  }
  const channels = { metal: 'frame', railing: 'glass', lit: 'lobby', landscape: 'ground', pool: 'accent' };
  const grouped = {};
  for (const [kind, source] of Object.entries(b.groups)) {
    const key = channels[kind] || kind;
    if (!grouped[key]) {
      grouped[key] = source;
      continue;
    }
    for (const attr of ['positions', 'normals', 'colors'])
      for (const v of source[attr]) grouped[key][attr].push(v);
  }
  const groups = Object.fromEntries(
    Object.entries(grouped).map(([k, g]) => [
      k,
      {
        positions: new Float32Array(g.positions),
        normals: new Float32Array(g.normals),
        colors: new Float32Array(g.colors),
      },
    ]),
  );
  let triangles = 0;
  const min = [Infinity, Infinity, Infinity],
    max = [-Infinity, -Infinity, -Infinity];
  for (const g of Object.values(groups)) {
    triangles += g.positions.length / 9;
    for (let i = 0; i < g.positions.length; i++) {
      const a = i % 3;
      min[a] = Math.min(min[a], g.positions[i]);
      max[a] = Math.max(max[a], g.positions[i]);
    }
  }
  return { groups, triangles, bounds: { min, max }, proxy: b.proxy };
}

// Preserve all floors on the close mesh. Complex campuses share one budget.
export function buildTower(profile, { detail = 2 } = {}) {
  profile = revised(profile);
  const complexity = (profile.towers?.length || 1) * profile.floors;
  let economy = detail === 1 || complexity > 105 || profile.slug === 'mercedes-benz-places-miami';
  const mesh = compose(profile, detail, economy);
  if (detail === 2 && mesh.triangles >= 40000 && !economy) return compose(profile, 2, true);
  return mesh;
}
export function serializeTower(model) {
  return {
    ...model,
    groups: Object.fromEntries(
      Object.entries(model.groups).map(([key, g]) => [
        key,
        Object.fromEntries(Object.entries(g).map(([k, a]) => [k, Array.from(a)])),
      ]),
    ),
  };
}
