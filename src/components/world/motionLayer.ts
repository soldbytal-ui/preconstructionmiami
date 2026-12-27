/**
 * Simulated city motion on the 3D map: cars on the county's road network, boats on Biscayne Bay and the Miami River,
 * Metrorail and Metromover trains on their real lines, and aircraft on the approach to Miami International.
 * Idea and look from GPT's "Motion" handoff (14 Dec 2026), rebuilt for this map: its prototype was a 2D canvas over
 * fixed artwork, this is three.js in the same metre world as the tower models (archLayer.ts).
 *
 * It is an illustration: counts, speeds and paths are made up from the road classes, not traffic data. The panel says so.
 * Data: public/motion/roads.json and water.json (scripts/motion), public/transit.json (Miami-Dade County Open Data).
 * Instanced meshes, one clock, paused when the tab is hidden; nothing here is pickable, so it never blocks a tower tap.
 */
import * as THREE from 'three';
import mapboxgl from 'mapbox-gl';

export type Traffic = 'off' | 'light' | 'normal' | 'rush';
type Path = { pts: Float32Array; cum: Float32Array; len: number };

export function createMotionLayer(layerId: string, opts: { night: boolean; mobile: boolean; traffic: Traffic }) {
  const origin = mapboxgl.MercatorCoordinate.fromLngLat([-80.191, 25.772], 0);
  const scale = origin.meterInMercatorCoordinateUnits();
  const root = new THREE.Matrix4().makeTranslation(origin.x, origin.y, origin.z || 0).scale(new THREE.Vector3(scale, scale, scale));
  const toLocal = (lng: number, lat: number): [number, number] => {
    const m = mapboxgl.MercatorCoordinate.fromLngLat([lng, lat], 0);
    return [(m.x - origin.x) / scale, (m.y - origin.y) / scale];   // metres east, metres SOUTH
  };
  const scene = new THREE.Scene(), camera = new THREE.Camera(), full = new THREE.Matrix4();
  const hemi = new THREE.HemisphereLight(0xdfeeff, 0x8f8a7a, 1.6); hemi.position.set(0, 0, 1); scene.add(hemi);
  const sunL = new THREE.DirectionalLight(0xffffff, 1.2); sunL.position.set(0.4, 0.6, 1); scene.add(sunL);

  let map: mapboxgl.Map | null = null, renderer: THREE.WebGLRenderer | null = null;
  let night = opts.night, traffic: Traffic = opts.traffic, paused = false, last = 0, clock = 0;

  function makePath(coords: [number, number][]): Path | null {
    if (coords.length < 2) return null;
    const pts = new Float32Array(coords.length * 2), cum = new Float32Array(coords.length);
    let L = 0;
    coords.forEach(([lng, lat], i) => {
      const [x, y] = toLocal(lng, lat); pts[i * 2] = x; pts[i * 2 + 1] = y;
      if (i) L += Math.hypot(x - pts[i * 2 - 2], y - pts[i * 2 - 1]);
      cum[i] = L;
    });
    return L > 1 ? { pts, cum, len: L } : null;
  }
  /** Point and heading at distance s along a path (s clamped). */
  const at = (p: Path, s: number, out: { x: number; y: number; h: number }) => {
    s = Math.max(0, Math.min(p.len, s));
    let lo = 0, hi = p.cum.length - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (p.cum[mid] <= s) lo = mid; else hi = mid; }
    const seg = p.cum[hi] - p.cum[lo] || 1, k = (s - p.cum[lo]) / seg;
    const ax = p.pts[lo * 2], ay = p.pts[lo * 2 + 1], bx = p.pts[hi * 2], by = p.pts[hi * 2 + 1];
    out.x = ax + (bx - ax) * k; out.y = ay + (by - ay) * k; out.h = Math.atan2(by - ay, bx - ax);
    return out;
  };

  // ---------- roads and cars ----------
  let edges: { path: Path; a: number; b: number; kind: number }[] = [];
  let adj: number[][] = [];   // node -> edge indices
  const CAR_PALETTE = [0xf4f4f2, 0x15171a, 0x8e949a, 0x3c434b, 0x1f4f9c, 0xb3221f, 0x2f6b45, 0xe0b23a, 0x15171a, 0x6d7780];
  // Vehicles are drawn larger when zoomed out so they read at map scale; true size from zoom 18.5 in
  let boost = 1;
  let cars: { e: number; fwd: boolean; s: number; v: number; vmax: number }[] = [];
  let carBody: THREE.InstancedMesh | null = null, carHead: THREE.InstancedMesh | null = null, carTail: THREE.InstancedMesh | null = null;
  const tmp = new THREE.Object3D(), pt = { x: 0, y: 0, h: 0 };

  function spawnCars() {
    for (const m of [carBody, carHead, carTail]) if (m) { scene.remove(m); m.geometry.dispose(); }
    cars = [];
    if (traffic === 'off' || !edges.length) { carBody = carHead = carTail = null; return; }
    const per = { light: 0.5, normal: 1, rush: 1.9 }[traffic];
    const cap = opts.mobile ? 1200 : 3600;
    const pool: number[] = [];
    edges.forEach((ed, i) => { const n = (ed.path.len / (ed.kind === 0 ? 70 : 140)) * per; for (let k = 0; k < Math.floor(n) + (Math.random() < n % 1 ? 1 : 0); k++) pool.push(i); });
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const slow = traffic === 'rush' ? 0.55 : 1;
    for (const e of pool.slice(0, cap)) {
      const vmax = (edges[e].kind === 0 ? 26 : 13) * slow * (0.8 + Math.random() * 0.4);
      cars.push({ e, fwd: Math.random() < 0.5, s: Math.random() * edges[e].path.len, v: vmax, vmax });
    }
    const n = cars.length;
    carBody = new THREE.InstancedMesh(new THREE.BoxGeometry(4.6, 1.9, 1.45), new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide }), n);
    const c = new THREE.Color();
    cars.forEach((_, i) => carBody!.setColorAt(i, c.setHex(CAR_PALETTE[i % CAR_PALETTE.length])));
    carHead = new THREE.InstancedMesh(new THREE.BoxGeometry(0.25, 1.7, 0.35), new THREE.MeshBasicMaterial({ color: 0xfff1c8, side: THREE.DoubleSide }), n);
    carTail = new THREE.InstancedMesh(new THREE.BoxGeometry(0.25, 1.7, 0.35), new THREE.MeshBasicMaterial({ color: 0xff2a1a, side: THREE.DoubleSide }), n);
    for (const m of [carBody, carHead, carTail]) { m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); }
    carHead.visible = carTail.visible = night;
  }

  function nextEdge(car: (typeof cars)[number]) {
    const ed = edges[car.e], node = car.fwd ? ed.b : ed.a;
    const opts2 = (adj[node] || []).filter((i) => i !== car.e);
    if (!opts2.length) { car.fwd = !car.fwd; return; }                 // dead end: turn round
    const same = opts2.filter((i) => edges[i].kind === ed.kind);
    const pickFrom = same.length && Math.random() < 0.8 ? same : opts2;
    const ni = pickFrom[Math.floor(Math.random() * pickFrom.length)];
    car.e = ni; car.fwd = edges[ni].a === node; car.s = car.fwd ? 0 : edges[ni].path.len;
  }

  function stepCars(dt: number) {
    if (!carBody) return;
    const lane = 2.3 * Math.min(boost, 2.2);
    for (let i = 0; i < cars.length; i++) {
      const car = cars[i];
      // gentle speed wander, with an occasional stop as at a light
      const t = clock * 0.37 + i * 1.7;
      const stop = traffic !== 'light' && edges[car.e].kind === 1 && Math.sin(t * 0.21) > 0.93;
      const target = stop ? 0 : car.vmax * (0.85 + 0.15 * Math.sin(t));
      car.v += (target - car.v) * Math.min(1, dt * (stop ? 1.6 : 0.6));
      car.s += (car.fwd ? 1 : -1) * car.v * dt;
      const L = edges[car.e].path.len;
      if (car.s > L || car.s < 0) nextEdge(car);
      at(edges[car.e].path, car.s, pt);
      const h = car.fwd ? pt.h : pt.h + Math.PI;
      // keep right: the world is y-south (mirrored), so the right-hand normal is (-sin h, cos h) here
      const ox = -Math.sin(h) * lane, oy = Math.cos(h) * lane;
      const x = pt.x + ox, y = pt.y + oy;
      tmp.position.set(x, y, 0.9 * boost); tmp.rotation.set(0, 0, h); tmp.scale.setScalar(boost); tmp.updateMatrix();
      carBody.setMatrixAt(i, tmp.matrix);
      if (night) {
        tmp.position.set(x + Math.cos(h) * 2.35 * boost, y + Math.sin(h) * 2.35 * boost, 0.75 * boost); tmp.updateMatrix(); carHead!.setMatrixAt(i, tmp.matrix);
        tmp.position.set(x - Math.cos(h) * 2.35 * boost, y - Math.sin(h) * 2.35 * boost, 0.85 * boost); tmp.updateMatrix(); carTail!.setMatrixAt(i, tmp.matrix);
      }
    }
    tmp.scale.setScalar(1);
    carBody.instanceMatrix.needsUpdate = true;
    if (night) { carHead!.instanceMatrix.needsUpdate = true; carTail!.instanceMatrix.needsUpdate = true; }
  }

  // ---------- boats ----------
  let boatPaths: Path[] = [];
  let boats: { p: number; s: number; dir: number; v: number; big: boolean }[] = [];
  let hull: THREE.InstancedMesh | null = null, cabin: THREE.InstancedMesh | null = null, wake: THREE.InstancedMesh | null = null;
  function spawnBoats() {
    boats = [];
    boatPaths.forEach((p, i) => { const n = Math.max(2, Math.round(p.len / 900)); for (let k = 0; k < n; k++) boats.push({ p: i, s: Math.random() * p.len, dir: Math.random() < 0.5 ? 1 : -1, v: 5 + Math.random() * 7, big: Math.random() < 0.3 }); });
    const n = boats.length;
    hull = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: 0xf7f7f4, side: THREE.DoubleSide }), n);
    cabin = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: 0x24333d, side: THREE.DoubleSide }), n);
    wake = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }), n);
    for (const m of [hull, cabin, wake]) { m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); }
  }
  function stepBoats(dt: number) {
    if (!hull) return;
    boats.forEach((b, i) => {
      const p = boatPaths[b.p];
      b.s += b.dir * b.v * dt;
      if (b.s > p.len) { b.s = p.len; b.dir = -1; } else if (b.s < 0) { b.s = 0; b.dir = 1; }
      at(p, b.s, pt);
      const bb = Math.min(boost, 2.5), h = b.dir > 0 ? pt.h : pt.h + Math.PI, L = (b.big ? 34 : 11) * bb, W = (b.big ? 7.5 : 3.4) * bb;
      tmp.rotation.set(0, 0, h);
      tmp.position.set(pt.x, pt.y, 0.6); tmp.scale.set(L, W, b.big ? 2.6 : 1.3); tmp.updateMatrix(); hull!.setMatrixAt(i, tmp.matrix);
      tmp.position.set(pt.x - Math.cos(h) * L * 0.08, pt.y - Math.sin(h) * L * 0.08, b.big ? 3.6 : 1.9); tmp.scale.set(L * 0.45, W * 0.75, b.big ? 2.6 : 1.1); tmp.updateMatrix(); cabin!.setMatrixAt(i, tmp.matrix);
      const wl = 8 + b.v * 5;
      tmp.position.set(pt.x - Math.cos(h) * (L / 2 + wl / 2), pt.y - Math.sin(h) * (L / 2 + wl / 2), 0.08); tmp.scale.set(wl, W * 2.2, 1); tmp.updateMatrix(); wake!.setMatrixAt(i, tmp.matrix);
    });
    tmp.scale.set(1, 1, 1);
    hull.instanceMatrix.needsUpdate = cabin!.instanceMatrix.needsUpdate = wake!.instanceMatrix.needsUpdate = true;
  }

  // ---------- trains ----------
  let railPaths: { path: Path; z: number; cars: number }[] = [];
  let trains: { r: number; s: number; dir: number; v: number }[] = [];
  let trainMesh: THREE.InstancedMesh | null = null, trainGlow: THREE.InstancedMesh | null = null;
  const TRAIN_CAR = 22;
  function spawnTrains() {
    trains = [];
    railPaths.forEach((r, i) => { const n = Math.max(1, Math.round(r.path.len / 6000)); for (let k = 0; k < n; k++) trains.push({ r: i, s: Math.random() * r.path.len, dir: k % 2 ? -1 : 1, v: r.cars > 2 ? 18 : 9 }); });
    const n = trains.reduce((a, t) => a + railPaths[t.r].cars, 0);
    trainMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(TRAIN_CAR - 1, 3.1, 3.6), new THREE.MeshLambertMaterial({ color: 0xdfe3e6, side: THREE.DoubleSide }), n);
    trainGlow = new THREE.InstancedMesh(new THREE.BoxGeometry(TRAIN_CAR - 2, 3.2, 1), new THREE.MeshBasicMaterial({ color: 0xffd79a, side: THREE.DoubleSide }), n);
    for (const m of [trainMesh, trainGlow]) { m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); }
    trainGlow.visible = night;
  }
  function stepTrains(dt: number) {
    if (!trainMesh) return;
    let k = 0;
    for (const t of trains) {
      const r = railPaths[t.r];
      t.s += t.dir * t.v * dt;
      if (t.s > r.path.len) { t.s = r.path.len; t.dir = -1; } else if (t.s < 0) { t.s = 0; t.dir = 1; }
      for (let c = 0; c < r.cars; c++) {
        at(r.path, t.s - t.dir * c * TRAIN_CAR, pt);
        tmp.position.set(pt.x, pt.y, r.z); tmp.rotation.set(0, 0, pt.h); tmp.updateMatrix();
        trainMesh.setMatrixAt(k, tmp.matrix);
        if (night) { tmp.position.z = r.z + 0.4; tmp.updateMatrix(); trainGlow!.setMatrixAt(k, tmp.matrix); }
        k++;
      }
    }
    trainMesh.instanceMatrix.needsUpdate = true;
    if (night) trainGlow!.instanceMatrix.needsUpdate = true;
  }

  // ---------- aircraft (illustrative approach and departure lines toward Miami International) ----------
  const MIA = toLocal(-80.2870, 25.7959);
  const flights = [
    { from: toLocal(-79.95, 25.805), z0: 1500, z1: 260, v: 75, t: 0 },     // arriving from the east over the bay
    { from: toLocal(-80.05, 25.70), z0: 1200, z1: 300, v: 72, t: 0.5 },
  ];
  let plane: THREE.Group[] = [];
  function makePlane() {
    const g = new THREE.Group(), white = new THREE.MeshLambertMaterial({ color: 0xf4f6f8, side: THREE.DoubleSide });
    const body = new THREE.Mesh(new THREE.BoxGeometry(40, 4.2, 4.2), white);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(7, 36, 0.7), white); wing.position.set(1, 0, -0.5);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(5, 13, 0.6), white); tail.position.set(-17, 0, 0.8);
    const fin = new THREE.Mesh(new THREE.BoxGeometry(5, 0.6, 7), white); fin.position.set(-17, 0, 4);
    const red = new THREE.Mesh(new THREE.SphereGeometry(1.4, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2020, side: THREE.DoubleSide })); red.position.set(1, -18, -0.5);
    const green = new THREE.Mesh(new THREE.SphereGeometry(1.4, 8, 6), new THREE.MeshBasicMaterial({ color: 0x20ff60, side: THREE.DoubleSide })); green.position.set(1, 18, -0.5);
    const strobe = new THREE.Mesh(new THREE.SphereGeometry(1.8, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })); strobe.position.set(-19, 0, 2); strobe.name = 'strobe';
    g.add(body, wing, tail, fin, red, green, strobe);
    return g;
  }
  function stepPlanes() {
    flights.forEach((f, i) => {
      const g = plane[i]; if (!g) return;
      const dx = MIA[0] - f.from[0], dy = MIA[1] - f.from[1], L = Math.hypot(dx, dy);
      const k = ((clock * f.v) / L + f.t) % 1;
      const visible = k < 0.82;                       // a gap between flights, then it starts again over the water
      g.visible = visible;
      g.position.set(f.from[0] + dx * k, f.from[1] + dy * k, f.z0 + (f.z1 - f.z0) * k);
      g.rotation.set(0, 0, Math.atan2(dy, dx));
      const s = g.getObjectByName('strobe'); if (s) s.visible = Math.floor(clock * 1.2) % 2 === 0 && (clock * 1.2) % 1 < 0.15;
    });
  }

  async function load() {
    const [roads, water, transit] = await Promise.all(['/motion/roads.json', '/motion/water.json', '/transit.json'].map((u) => fetch(u).then((r) => (r.ok ? r.json() : null)).catch(() => null)));
    if (roads) {
      adj = roads.nodes.map(() => []);
      edges = [];
      for (const [a, b, kind, mid] of roads.edges as [number, number, number, number[]][]) {
        const coords: [number, number][] = [roads.nodes[a]];
        for (let i = 0; i < mid.length; i += 2) coords.push([mid[i], mid[i + 1]]);
        coords.push(roads.nodes[b]);
        const path = makePath(coords); if (!path) continue;
        const idx = edges.push({ path, a, b, kind }) - 1; adj[a].push(idx); adj[b].push(idx);
      }
    }
    if (water) boatPaths = Object.values(water.routes as Record<string, [number, number][]>).map((r) => makePath(r)).filter(Boolean) as Path[];
    if (transit) {
      for (const f of transit.features as any[]) {
        const kind = f.properties.kind; if (kind !== 'metrorail' && kind !== 'metromover') continue;
        const lines = f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates;
        for (const ln of lines) { const p = makePath(ln); if (p && p.len > 300) railPaths.push({ path: p, z: kind === 'metrorail' ? 13 : 11, cars: kind === 'metrorail' ? 4 : 2 }); }
      }
    }
    spawnCars(); spawnBoats(); spawnTrains();
    plane = flights.map(() => { const g = makePlane(); scene.add(g); return g; });
    map?.triggerRepaint();
  }

  function applyNight() {
    hemi.intensity = night ? 0.35 : 1.6; sunL.intensity = night ? 0.15 : 1.2;
    if (carHead) carHead.visible = carTail!.visible = night && traffic !== 'off';
    if (trainGlow) trainGlow.visible = night;
  }

  const onVis = () => { last = 0; map?.triggerRepaint(); };
  const layer: mapboxgl.CustomLayerInterface = {
    id: layerId, type: 'custom', renderingMode: '3d',
    onAdd(m, gl) {
      map = m;
      renderer = new THREE.WebGLRenderer({ canvas: m.getCanvas(), context: gl as WebGLRenderingContext, antialias: true });
      renderer.autoClear = false;
      applyNight();
      document.addEventListener('visibilitychange', onVis);
      load();
    },
    render(_gl, matrix) {
      if (!renderer) return;
      const now = performance.now();
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
      const run = !paused && !document.hidden;
      if (map) boost = Math.max(1, Math.min(3.2, Math.pow(2, (18.5 - map.getZoom()) * 0.55)));
      if (run && dt) { clock += dt; stepCars(dt); stepBoats(dt); stepTrains(dt); stepPlanes(); }
      full.fromArray(matrix as unknown as number[]).multiply(root);
      camera.projectionMatrix.copy(full);
      renderer.resetState();
      renderer.render(scene, camera);
      renderer.resetState();
      if (run) map?.triggerRepaint();
    },
    onRemove() {
      document.removeEventListener('visibilitychange', onVis);
      scene.traverse((o: any) => { if (o.isMesh) { o.geometry.dispose(); (Array.isArray(o.material) ? o.material : [o.material]).forEach((mm: THREE.Material) => mm.dispose()); } });
      renderer?.resetState(); renderer = null; map = null;
    },
  };

  return {
    layer,
    setNight(v: boolean) { night = v; applyNight(); map?.triggerRepaint(); },
    setTraffic(t: Traffic) { if (t === traffic) return; traffic = t; spawnCars(); applyNight(); map?.triggerRepaint(); },
    setPaused(p: boolean) { if (p === paused) return; paused = p; last = 0; map?.triggerRepaint(); },
    stats: () => ({ edges: edges.length, cars: cars.length, boats: boats.length, trains: trains.length, clock, first: carBody ? (() => { const m = new THREE.Matrix4(); carBody!.getMatrixAt(0, m); return new THREE.Vector3().setFromMatrixPosition(m).toArray().map(Math.round); })() : null }),
  };
}
