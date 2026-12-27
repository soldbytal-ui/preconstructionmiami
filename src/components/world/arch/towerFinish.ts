/**
 * The finish every generated tower wears: one set of materials shared by the 3D map, the model on each project page and
 * the skyline pictures. Windows are drawn in the glass shader, so they cost no extra geometry, and glass and metal mirror
 * a sky with a horizon, clouds and water in it instead of a flat colour. Models are in metres with z up.
 */
import * as THREE from 'three';
import { cityEnvironment } from './heroSurface';
import { addRealism } from './realism';

export type Storey = { base: number; height: number; band: number[] };
type Patch = (sh: any) => void;
export type TowerFinish = {
  materials: Record<string, THREE.MeshStandardMaterial>;
  env: THREE.DataTexture;
  setNight: (night: boolean) => void;
  /** Adds what the glass shader needs to a glass mesh: where the floors are, and on the light far-off models the colour of the slab edges, which are then drawn too. */
  prepare: (kind: string, geo: THREE.BufferGeometry, storey: Storey | undefined, detail: 1 | 2) => void;
  dispose: () => void;
};

/**
 * @param patch  extra shader change applied to every material (the map tells materials where the eye is)
 * @param zUpWorld  true on the map, whose world has z up; false where the model is turned to y up
 */
export function towerFinish({ patch, zUpWorld = false, night = false }: { patch?: Patch; zUpWorld?: boolean; night?: boolean } = {}): TowerFinish {
  const env = cityEnvironment();
  const uLit = { value: 0.012 }, uGlow = { value: 0.3 };
  const std = (o: THREE.MeshStandardMaterialParameters, mirror = 0) => {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
    if (mirror) { m.envMap = env; m.envMapIntensity = mirror; if (zUpWorld) m.envMapRotation?.set(Math.PI / 2, 0, 0); }
    if (patch) m.onBeforeCompile = patch;
    return m;
  };

  const glass = std({ metalness: 0.62, roughness: 0.07 }, 1.3);
  glass.onBeforeCompile = (sh) => {
    patch?.(sh);
    sh.uniforms.uLit = uLit; sh.uniforms.uGlow = uGlow;
    sh.vertexShader = 'attribute vec2 aStorey;\nattribute vec4 aBand;\nvarying vec2 vStorey;\nvarying vec4 vBand;\nvarying vec3 vLp;\nvarying vec3 vLn;\n' + sh.vertexShader
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLp = position; vLn = normal; vStorey = aStorey; vBand = aBand;');
    sh.fragmentShader = 'uniform float uLit;\nuniform float uGlow;\nvarying vec2 vStorey;\nvarying vec4 vBand;\nvarying vec3 vLp;\nvarying vec3 vLn;\n'
      + 'float pcmHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }\n'
      + sh.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>
          float pcmLit = 0.0, pcmMatte = 0.0;
          {
            vec3 ln = normalize(vLn);
            float luma = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
            diffuseColor.rgb = max(vec3(0.0), mix(vec3(luma), diffuseColor.rgb, 1.08)) * mix(0.8, 1.25, clamp(vLp.z / 200.0, 0.0, 1.0));
            if (abs(ln.z) < 0.5) {
              vec2 tg = normalize(vec2(-ln.y, ln.x));
              float u = dot(vLp.xy, tg) / 1.7, v = (vLp.z - vStorey.x) / vStorey.y;
              float px = max(fwidth(u), fwidth(v) * 1.3), fade = clamp(1.25 - px * 1.5, 0.0, 1.0);   // calm down before panes get smaller than a pixel
              vec2 cell = floor(vec2(u, v));
              float side = floor(atan(ln.y, ln.x) * 1.9);                                            // so faces do not repeat each other
              float h1 = pcmHash(cell + side * 17.0), h2 = pcmHash(cell * vec2(2.3, 1.7) + side * 31.0 + 5.0), room = pcmHash(floor(vec2(cell.x / 2.0 + pcmHash(cell.yy) * 3.0, cell.y)) * vec2(1.37, 2.11) + side * 7.0);
              float fv = fract(v), fu = fract(u);
              diffuseColor.rgb *= mix(1.0, (0.9 + 0.2 * h1) * (0.88 + 0.24 * (1.0 - fv)), fade);                   // pane to pane, and darker under the slab
              if (h2 > 0.84 && fv > 0.25 + 0.5 * h1) { diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.6, 0.6, 0.57), 0.14 * fade); pcmMatte = 0.35 * fade; }   // drawn blinds
              float lw = max(0.05, fwidth(u) * 1.2), line = smoothstep(0.0, lw, fu) * smoothstep(1.0, 1.0 - lw, fu);
              diffuseColor.rgb *= mix(1.0, mix(0.55, 1.0, line), fade * 0.8);
              if (room < uLit) pcmLit = (0.5 + 0.5 * h2) * line; 
              pcmLit = mix(uLit * 0.55, pcmLit, fade);
              if (vBand.w > 0.0) {   // slab edges on the light models, where they are not built
                float bw = 0.17, e = fwidth(v), far = clamp(1.4 - e * 1.6, 0.0, 1.0);
                float b = mix(bw, smoothstep(bw + e, bw, fv) + smoothstep(1.0 - e, 1.0, fv), far);
                diffuseColor.rgb = mix(diffuseColor.rgb, vBand.rgb, clamp(b, 0.0, 1.0)); pcmMatte = max(pcmMatte, clamp(b, 0.0, 1.0)); pcmLit *= 1.0 - clamp(b, 0.0, 1.0);
              }
            }
          }`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.6, pcmMatte);')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1.0, 0.72, 0.42) * pcmLit * uGlow;');
  };
  glass.customProgramCacheKey = () => 'pcm-tower-glass';

  const materials: Record<string, THREE.MeshStandardMaterial> = {
    glass,
    slab: std({ metalness: 0.06, roughness: 0.55 }),
    frame: std({ metalness: 0.45, roughness: 0.32 }, 0.7),
    lobby: std({ metalness: 0.08, roughness: 0.34, emissive: 0xffc078 }),
    ground: std({ metalness: 0, roughness: 0.92 }),
    stone: std({ metalness: 0.03, roughness: 0.78 }),
    metal: std({ metalness: 0.75, roughness: 0.25 }, 0.9),
    accent: std({ metalness: 0.5, roughness: 0.3 }, 0.8),
    railing: std({ metalness: 0.35, roughness: 0.1, transparent: true, opacity: 0.24, depthWrite: false, side: THREE.DoubleSide }, 0.8),
    lit: std({ metalness: 0.15, roughness: 0.3, emissive: 0xffb469 }),      // lobbies and amenity levels
    pool: std({ metalness: 0.1, roughness: 0.1, emissive: 0x1d8fb5 }),
    landscape: std({ metalness: 0, roughness: 1 }),
  };
  for (const [k, m] of Object.entries(materials)) addRealism(m, k === 'lit' ? 'lobby' : k, { zUp: true });
  const setNight = (n: boolean) => {
    materials.lobby.emissiveIntensity = n ? 1.05 : 0;
    materials.lit.emissiveIntensity = n ? 1.1 : 0.05;
    materials.pool.emissiveIntensity = n ? 0.7 : 0.22;
    uLit.value = n ? 0.27 : 0.012; uGlow.value = n ? 0.75 : 0.3;
    for (const [k, base] of [['glass', 1.3], ['frame', 0.7], ['metal', 0.9], ['accent', 0.8], ['railing', 0.8]] as const) materials[k].envMapIntensity = n ? base * 0.16 : base;
  };
  setNight(night);
  return {
    materials, env, setNight,
    prepare(kind, geo, storey, detail) {
      if (kind !== 'glass') return;
      const { base = 0, height = 3.4, band = [0.9, 0.9, 0.88] } = storey || {}, n = geo.attributes.position.count, at = new Float32Array(n * 2), bd = new Float32Array(n * 4);
      const lin = band.map((c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
      for (let i = 0; i < n; i++) { at[i * 2] = base; at[i * 2 + 1] = Math.max(2.4, height); bd.set([lin[0], lin[1], lin[2], detail === 1 ? 1 : 0], i * 4); }
      geo.setAttribute('aStorey', new THREE.BufferAttribute(at, 2)); geo.setAttribute('aBand', new THREE.BufferAttribute(bd, 4));
    },
    dispose() { Object.values(materials).forEach((m) => m.dispose()); env.dispose(); },
  };
}
