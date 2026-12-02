/**
 * Project towers drawn as individual architectural models (shapes by profile: stacked cubes, twin towers with a bridge,
 * waved balconies, lattices, townhouse rows) instead of plain extrusions.
 * The profiles and the geometry builder in ./arch come from the ChatGPT Sites redesign Tal supplied on 29 Nov 2026.
 * They are illustrations read from each project's exterior rendering, not surveyed or filed geometry.
 *
 * Nearby towers get the fine model, the rest a light one, and only a bounded number are kept in memory.
 */
import * as THREE from 'three';
import mapboxgl from 'mapbox-gl';
import { buildTower } from './arch/towerGeometry';

export type ArchProfile = { slug: string; id: string; latitude: number; longitude: number; rotation?: number; height: number; [k: string]: any };
type Sun = { alt: number; az: number };
type Rec = { group: THREE.Group; detail: 1 | 2 };

export function createArchLayer(layerId: string, profiles: ArchProfile[], opts: { night: boolean; sun: Sun; mobile: boolean; onShown: (ids: string[]) => void }) {
  const origin = mapboxgl.MercatorCoordinate.fromLngLat([-80.191, 25.772], 0);
  const scale = origin.meterInMercatorCoordinateUnits();
  // World here is metres with x east, y SOUTH, z up (the map's own handedness); each model is mirrored into it,
  // so three.js knows about the flip and keeps faces and lighting the right way round.
  const root = new THREE.Matrix4().makeTranslation(origin.x, origin.y, origin.z || 0).scale(new THREE.Vector3(scale, scale, scale));
  const scene = new THREE.Scene(), camera = new THREE.Camera();
  const full = new THREE.Matrix4(), inv = new THREE.Matrix4();
  const uEye = { value: new THREE.Vector3(0, 0, 2000) };
  // The camera object stays at the origin (the map supplies one combined matrix), so materials are told the real eye position
  const eyed = <T extends THREE.Material>(m: T): T => {
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uEye = uEye;
      sh.vertexShader = 'uniform vec3 uEye;\n' + sh.vertexShader.replace('vViewPosition = - mvPosition.xyz;', 'vViewPosition = uEye - (modelMatrix * vec4( transformed, 1.0 )).xyz;');
    };
    return m;
  };
  const uLit = { value: 0.05 }, uGlow = { value: 0.25 };
  /**
   * Glazing for every generated model, drawn in the shader so it costs no extra geometry: deeper, more saturated
   * glass that lightens with height, window bays with mullion lines, the odd drawn blind, and lit windows
   * (a few by day, many at night). Fades out with distance so far towers do not shimmer.
   */
  const glazed = <T extends THREE.Material>(m: T): T => {
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uEye = uEye; sh.uniforms.uLit = uLit; sh.uniforms.uGlow = uGlow;
      sh.vertexShader = 'uniform vec3 uEye;\nvarying vec3 vLp;\nvarying vec3 vLn;\n' + sh.vertexShader
        .replace('vViewPosition = - mvPosition.xyz;', 'vViewPosition = uEye - (modelMatrix * vec4( transformed, 1.0 )).xyz;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLp = position; vLn = normal;');
      sh.fragmentShader = 'uniform float uLit;\nuniform float uGlow;\nvarying vec3 vLp;\nvarying vec3 vLn;\n' + sh.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>
          float pcmLit = 0.0;
          {
            vec3 ln = normalize(vLn);
            float luma = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
            diffuseColor.rgb = mix(vec3(luma), diffuseColor.rgb, 1.5) * 0.5 * mix(0.84, 1.14, clamp(vLp.z / 220.0, 0.0, 1.0));
            if (abs(ln.z) < 0.5) {
              vec2 tg = normalize(vec2(-ln.y, ln.x));
              float u = dot(vLp.xy, tg) / 1.75, v = vLp.z / 3.4;
              float fade = clamp(1.0 - fwidth(u) * 1.6, 0.0, 1.0);
              vec2 cell = floor(vec2(u, v));
              float h1 = fract(sin(cell.x * 127.1) * 43758.5453), h2 = fract(sin(dot(cell, vec2(269.5, 183.3))) * 43758.5453);
              diffuseColor.rgb *= mix(1.0, 0.93 + 0.14 * h1, fade);
              if (h2 > 0.88) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.77, 0.8), 0.2 * fade);
              float fu = fract(u), lw = max(0.035, fwidth(u));
              float line = smoothstep(0.0, lw, fu) * smoothstep(1.0, 1.0 - lw, fu);
              diffuseColor.rgb *= mix(1.0, mix(0.5, 1.0, line), fade);
              if (h2 < uLit) pcmLit = (0.45 + 0.55 * h1) * mix(0.35, 1.0, fade);
            }
          }`)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1.0, 0.74, 0.45) * pcmLit * uGlow;');
    };
    return m;
  };
  const materials: Record<string, THREE.MeshStandardMaterial> = {
    // ?glazing=0 on the map's address shows the plain glass, for before-and-after comparisons
    glass: (typeof location !== 'undefined' && /[?&]glazing=0/.test(location.search) ? eyed : glazed)(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.42, roughness: 0.24 })),
    stone: eyed(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.03, roughness: 0.78 })),
    metal: eyed(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.55, roughness: 0.3 })),
    accent: eyed(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.45, roughness: 0.4 })),
    railing: eyed(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.25, roughness: 0.2, transparent: true, opacity: (typeof location !== 'undefined' && /[?&]glazing=0/.test(location.search)) ? 0.48 : 0.2, depthWrite: false, side: THREE.DoubleSide })),
    landscape: eyed(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0, roughness: 1 })),
  };
  const hemi = new THREE.HemisphereLight(0xd8ecff, 0x9c9078, 1.15); hemi.position.set(0, 0, 1);
  const sunLight = new THREE.DirectionalLight(0xffedd3, 2.9);
  const fill = new THREE.DirectionalLight(0xa9d4ef, 0.45);
  scene.add(hemi, sunLight, sunLight.target, fill, fill.target);
  scene.environment = skyEnvironment(); scene.environmentIntensity = 0.55;
  (scene as any).environmentRotation?.set(Math.PI / 2, 0, 0);   // the sky picture is y-up, this world is z-up

  let night = opts.night;
  function setSun(sun: Sun, isNight: boolean) {
    night = isNight;
    const alt = (Math.max(8, sun.alt) * Math.PI) / 180, az = (sun.az * Math.PI) / 180;
    // east, south, up
    const d = new THREE.Vector3(Math.sin(az) * Math.cos(alt), -Math.cos(az) * Math.cos(alt), Math.sin(alt));
    sunLight.position.copy(d).multiplyScalar(1000);
    fill.position.set(-d.x * 600, -d.y * 600, 500);
    hemi.intensity = night ? 0.3 : 1.15; sunLight.intensity = night ? 0.35 : 2.9; fill.intensity = night ? 0.5 : 0.45;
    sunLight.color.set(night ? 0x92b9e5 : sun.alt < 14 ? 0xffd2a0 : 0xffedd3);
    uLit.value = night ? 0.3 : 0.05; uGlow.value = night ? 1.1 : 0.22;
    for (const [k, m] of Object.entries(materials)) { m.emissive.set(k === 'glass' && night ? 0x18384b : 0x000000); m.emissiveIntensity = night ? 0.22 : 0; }
  }
  setSun(opts.sun, opts.night);

  const bySlug = new Map(profiles.map((p) => [p.slug, p]));
  const cache = new Map<string, Rec>();
  let active = new Set(profiles.map((p) => p.slug));
  let selected: string | null = null;
  let renderer: THREE.WebGLRenderer | null = null, map: mapboxgl.Map | null = null;
  let wanted: { p: ArchProfile; detail: 1 | 2 }[] = [];   // models still to build, nearest first
  let desired = new Map<string, 1 | 2>();                   // what the current view should show, by slug
  // Geometry is built in a background worker when the browser allows it; otherwise one model per frame here
  let worker: Worker | null = null, nextJob = 0;
  const inFlight = new Map<number, { p: ArchProfile; detail: 1 | 2 }>();
  try {
    worker = new Worker(new URL('./arch/towerWorker.ts', import.meta.url));
    worker.onmessage = (e: MessageEvent) => {
      const job = inFlight.get(e.data.id); inFlight.delete(e.data.id);
      if (!job || !map) return;
      if (e.data.error) { console.warn('tower model', job.p.slug, e.data.error); active.delete(job.p.slug); return; }
      place(job.p, job.detail, e.data.groups);
      pump();
    };
    worker.onerror = () => { worker?.terminate(); worker = null; for (const j of inFlight.values()) wanted.unshift(j); inFlight.clear(); map?.triggerRepaint(); };
  } catch { worker = null; }
  let shownKey = '';

  /** Turn built geometry into a placed group. `ready` comes from the worker with colours already linear; without it we build here. */
  function make(p: ArchProfile, detail: 1 | 2, ready?: Record<string, { positions: Float32Array; normals: Float32Array; colors: Float32Array }>): THREE.Group {
    let groups = ready;
    if (!groups) {
      groups = buildTower(p, { detail }).groups;
      for (const g of Object.values(groups)) {   // profile colours are sRGB; lighting works in linear
        const c = g.colors;
        for (let i = 0; i < c.length; i++) c[i] = c[i] <= 0.04045 ? c[i] / 12.92 : Math.pow((c[i] + 0.055) / 1.055, 2.4);
      }
    }
    const group = new THREE.Group();
    for (const [kind, g] of Object.entries(groups)) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(g.positions, 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(g.normals, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(g.colors, 3));
      geo.computeBoundingSphere();
      const mesh = new THREE.Mesh(geo, materials[kind] || materials.stone);
      mesh.userData = { slug: p.slug, kind }; mesh.frustumCulled = false;
      group.add(mesh);
    }
    const m = mapboxgl.MercatorCoordinate.fromLngLat([p.longitude, p.latitude], 0);
    const k = m.meterInMercatorCoordinateUnits() / scale;
    group.position.set((m.x - origin.x) / scale, (m.y - origin.y) / scale, 0);
    group.scale.set(k, -k, k);                                   // north in the model is -y here
    group.rotation.z = -((p.rotation || 0) * Math.PI) / 180;
    group.updateMatrixWorld(true);
    return group;
  }
  function drop(slug: string) { const r = cache.get(slug); if (!r) return; scene.remove(r.group); r.group.traverse((o: any) => o.geometry?.dispose()); cache.delete(slug); }

  function report() {
    const ids: string[] = [];
    for (const [slug, r] of cache) if (r.group.visible) ids.push(bySlug.get(slug)!.id);
    const key = ids.sort().join(',');
    if (key !== shownKey) { shownKey = key; opts.onShown(ids); }
  }

  /** Decide which towers are drawn as models from where the camera is, and queue any that still need building. */
  function update() {
    if (!map) return;
    const zoom = map.getZoom(), center = map.getCenter();
    for (const r of cache.values()) r.group.visible = false;
    wanted = []; desired = new Map();
    if (zoom >= 12.2) {
      const b = map.getBounds()!;
      const pad = 0.004;
      const near = profiles
        .filter((p) => active.has(p.slug) && p.longitude > b.getWest() - pad && p.longitude < b.getEast() + pad && p.latitude > b.getSouth() - pad && p.latitude < b.getNorth() + pad)
        .map((p) => ({ p, d: Math.hypot((p.longitude - center.lng) * Math.cos((center.lat * Math.PI) / 180), p.latitude - center.lat) }))
        .sort((a, c) => (a.p.slug === selected ? -1 : c.p.slug === selected ? 1 : a.d - c.d))
        .slice(0, opts.mobile ? 50 : 110);
      const fine = zoom >= 15.6 ? (opts.mobile ? 2 : 6) : zoom >= 14.7 ? (opts.mobile ? 1 : 3) : 0;
      near.forEach(({ p }, i) => {
        const detail: 1 | 2 = p.slug === selected && zoom >= 14 ? 2 : i < fine ? 2 : 1;
        desired.set(p.slug, detail);
        const r = cache.get(p.slug);
        if (r && r.detail === detail) r.group.visible = true;
        else { if (r) r.group.visible = true; wanted.push({ p, detail }); }   // keep showing the old level until the new one is ready
      });
      const limit = opts.mobile ? 60 : 130;
      if (cache.size > limit) for (const [slug, r] of cache) { if (cache.size <= limit) break; if (!r.group.visible && slug !== selected) drop(slug); }
    }
    report();
    map.triggerRepaint();
  }
  /** Build at most one model per frame, so the map never freezes while a neighbourhood fills in. */
  function place(p: ArchProfile, detail: 1 | 2, ready?: Parameters<typeof make>[2]) {
    try {
      const group = make(p, detail, ready);
      drop(p.slug);
      group.visible = desired.get(p.slug) !== undefined;   // the view may have moved on while it was being built
      cache.set(p.slug, { group, detail }); scene.add(group);
    } catch (e) { console.warn('tower model', p.slug, e); active.delete(p.slug); }
    report();
    map?.triggerRepaint();
  }
  /** Hand queued models to the worker (a few at a time, nearest first), or build one here when there is no worker. */
  function pump() {
    if (!worker) { const next = wanted.shift(); if (next) place(next.p, next.detail); return; }
    while (inFlight.size < 3 && wanted.length) {
      const job = wanted.shift()!;
      if ([...inFlight.values()].some((j) => j.p.slug === job.p.slug && j.detail === job.detail)) continue;
      const id = ++nextJob; inFlight.set(id, job);
      worker.postMessage({ id, profile: job.p, detail: job.detail });
    }
  }

  const layer: mapboxgl.CustomLayerInterface = {
    id: layerId, type: 'custom', renderingMode: '3d',
    onAdd(m, gl) {
      map = m;
      renderer = new THREE.WebGLRenderer({ canvas: m.getCanvas(), context: gl as WebGLRenderingContext, antialias: true });
      renderer.autoClear = false;
      renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92;
      m.on('moveend', update);
      update();
      renderer.resetState();
    },
    render(_gl, matrix) {
      if (!renderer) return;
      if (wanted.length) pump();
      full.fromArray(matrix as unknown as number[]).multiply(root);
      const e = new THREE.Vector4(0, 0, 1, 0).applyMatrix4(inv.copy(full).invert());
      uEye.value.set(e.x / e.w, e.y / e.w, e.z / e.w);
      camera.projectionMatrix.copy(full);
      camera.projectionMatrixInverse.copy(inv);
      renderer.resetState();
      renderer.render(scene, camera);
      renderer.resetState();
    },
    onRemove() {
      map?.off('moveend', update);
      worker?.terminate(); worker = null; inFlight.clear();
      for (const slug of [...cache.keys()]) drop(slug);
      Object.values(materials).forEach((m) => m.dispose());
      scene.environment?.dispose();
      renderer?.resetState();
      renderer = null; map = null;
    },
  };

  let lastPick = { t: 0, x: -1, y: -1, id: null as string | null };
  /** Which project's model is under this screen point (CSS pixels from the map's top left)? */
  function pick(x: number, y: number): string | null {
    if (!map || !cache.size) return null;
    const now = performance.now();
    if (now - lastPick.t < 60 && Math.abs(x - lastPick.x) < 3 && Math.abs(y - lastPick.y) < 3) return lastPick.id;
    const c = map.getCanvas();
    const i = full.clone().invert();
    const nx = (x / c.clientWidth) * 2 - 1, ny = 1 - (y / c.clientHeight) * 2;
    const a = new THREE.Vector3(nx, ny, -1).applyMatrix4(i), b = new THREE.Vector3(nx, ny, 1).applyMatrix4(i);
    const ray = new THREE.Raycaster(a, b.sub(a).normalize());
    const meshes: THREE.Object3D[] = [];
    for (const r of cache.values()) if (r.group.visible) for (const m of r.group.children) if (m.userData.kind !== 'railing') meshes.push(m);
    const hit = ray.intersectObjects(meshes, false)[0];
    const id = hit ? bySlug.get(hit.object.userData.slug)?.id || null : null;
    lastPick = { t: now, x, y, id };
    return id;
  }

  return {
    layer, pick,
    setActive(slugs: string[]) { active = new Set(slugs); update(); },
    setSelected(slug: string | null) { selected = slug; update(); },
    setSun(sun: Sun, isNight: boolean) { setSun(sun, isNight); map?.triggerRepaint(); },
    /** For checks: which models are drawn, at what level, and how many are still queued. */
    state: () => ({ shown: [...cache].filter(([, r]) => r.group.visible).map(([slug, r]) => `${slug}:${r.detail}`), queued: wanted.length, building: inFlight.size, worker: !!worker, selected }),
  };
}

/** A plain sky for the glass to reflect: deeper blue overhead, pale at the horizon, grey-green below. */
function skyEnvironment(): THREE.DataTexture {
  const W = 256, H = 128, px = new Uint8Array(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const t = 1 - y / (H - 1) /* row 0 of a data texture is the bottom of the picture */, sky = t < 0.5, a = sky ? t * 2 : (t - 0.5) * 2;
    const horizon = [217, 229, 232], zenith = [93, 147, 180], ground = [115, 126, 128], base = sky ? zenith : ground;
    const k = sky ? Math.pow(a, 0.6) : Math.pow(1 - a, 2);
    const cloud = sky ? Math.max(0, Math.sin(x * 0.078 + y * 0.16) + Math.sin(x * 0.034 - y * 0.09) - 0.75) * 12 : 0;
    const i = (y * W + x) * 4;
    for (let c = 0; c < 3; c++) px[i + c] = Math.min(255, base[c] + (horizon[c] - base[c]) * k + cloud);
    px[i + 3] = 255;
  }
  const tex = new THREE.DataTexture(px, W, H, THREE.RGBAFormat);
  tex.mapping = THREE.EquirectangularReflectionMapping; tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true;
  return tex;
}
