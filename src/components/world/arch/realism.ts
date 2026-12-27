/**
 * What makes a model sit in the light like a real building, added to any material of any tower: undersides and the foot of
 * walls get less sky, plaster and stone are never one flat tone, plants vary leaf by leaf, and ground floors read as lit
 * shop windows instead of a plain strip. Worked out in the shader, so it costs no geometry and no pictures.
 */
import type * as THREE from 'three';

const KIND: Record<string, 'plant' | 'shop' | 'clear' | 'glass'> = { leaf: 'plant', palm: 'plant', hedge: 'plant', green: 'plant', grass: 'plant', landscape: 'plant', glow: 'shop', lobby: 'shop', rail: 'clear', railing: 'clear', pool: 'clear', glass: 'glass', clip: 'clear' };

/** @param zUp the model's own height axis is z (generated towers); otherwise y  @param base height of the ground in the model's world */
export function addRealism(m: THREE.Material, name: string, { zUp = false }: { zUp?: boolean } = {}) {
  const any = m as any; if (any.userData.real || any.isMeshBasicMaterial) return; any.userData.real = true;
  const c = any.color, green = c && !any.map && c.g > c.r * 1.25 && c.g > c.b * 1.25 && any.metalness < 0.2;
  let kind = KIND[name]; if (!kind && green) kind = 'plant'; if (kind === 'plant' && c && !green && !any.vertexColors) kind = undefined as any;
  if (kind === 'clear') return;
  const glassy = kind === 'glass' || !!any.map;
  if (kind === 'plant' && c && !any.vertexColors) { const l = c.r * 0.3 + c.g * 0.59 + c.b * 0.11; c.setRGB(c.r + (l - c.r) * 0.3, c.g + (l - c.g) * 0.3, c.b + (l - c.b) * 0.3).multiplyScalar(0.82); }
  if (kind === 'shop') { any.metalness = 0.35; any.roughness = 0.14; any.emissiveIntensity = (any.emissiveIntensity ?? 1) > 1 ? any.emissiveIntensity : 0; }
  const H = zUp ? 'z' : 'y', A = zUp ? 'xy' : 'xz', was = m.onBeforeCompile, key = m.customProgramCacheKey;
  m.onBeforeCompile = (sh: any, r: any) => {
    was?.call(m, sh, r);
    sh.vertexShader = 'varying vec3 vRp;\nvarying vec3 vRn;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvRp = position; vRn = normal;');
    sh.fragmentShader = `varying vec3 vRp;\nvarying vec3 vRn;
      float rlH(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      float rlN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(rlH(i), rlH(i + vec2(1.0, 0.0)), f.x), mix(rlH(i + vec2(0.0, 1.0)), rlH(i + vec2(1.0, 1.0)), f.x), f.y); }\n` + sh.fragmentShader
      .replace('#include <roughnessmap_fragment>', `
        vec3 rn = normalize(vRn); float rUp = rn.${H}, rh = vRp.${H}, rAo = 1.0;
        vec2 rt = normalize(vec2(-rn.${zUp ? 'y' : 'z'}, rn.x) + 1e-5); float ru = dot(vRp.${A}, rt);
        rAo *= mix(1.0, 0.5, smoothstep(0.25, 0.95, -rUp));
        ${kind === 'plant' ? 'diffuseColor.rgb *= (0.55 + 0.85 * rlN(vRp.xz * 2.3 + vRp.y * vec2(1.7, -1.1))) * (0.8 + 0.4 * rlN(vRp.xz * 0.5 + vRp.y * vec2(0.6, -0.4))); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.35, 1.12, 0.6), 0.45 * rlN(vRp.xz * 0.23 + 7.0)); rAo *= 0.72 + 0.28 * smoothstep(-0.2, 0.7, rUp);' : ''}
        ${kind === 'shop' ? `if (abs(rUp) < 0.5) {   // storefronts: dark glass with a lit room behind, door-high panes and a transom
          float su = ru / 2.6, pw = fwidth(su), pf = clamp(1.3 - pw * 1.6, 0.0, 1.0), fu = fract(su), r1 = rlH(vec2(floor(su), floor(rh / 5.5)) + floor(atan(rn.${zUp ? 'y' : 'z'}, rn.x) * 2.0) * 13.0), r2 = rlH(vec2(floor(su / 3.0), 4.0 + floor(rh / 5.5)));
          float lw = max(0.035, pw), post = smoothstep(0.0, lw, fu) * smoothstep(1.0, 1.0 - lw, fu), fh = fract(rh / 5.2), pv = fwidth(rh / 5.2), bar = smoothstep(0.02, 0.02 + pv, abs(fh - 0.62)) * smoothstep(0.03, 0.03 + pv, fh);
          vec3 room = mix(vec3(0.05, 0.07, 0.08), vec3(0.62, 0.42, 0.22), (0.25 + 0.75 * r2) * (0.55 + 0.45 * r1) * (0.35 + 0.65 * fh));
          diffuseColor.rgb = mix(vec3(0.21, 0.17, 0.12), mix(vec3(0.03, 0.035, 0.04), room, post * bar), pf);
          totalEmissiveRadiance += room * 0.35 * mix(0.6, post * bar, pf) * (0.4 + r2);
        }` : ''}
        ${!kind ? `if (abs(rUp) < 0.6) {   // rain and sun leave plaster and stone a little uneven
          diffuseColor.rgb *= 0.965 + 0.07 * rlN(vec2(ru * 0.45, rh * 0.09)) - 0.03 * rlN(vec2(ru * 2.7, rh * 0.35));
        } else if (rUp > 0.6) { diffuseColor.rgb *= 0.9 + 0.16 * rlN(vRp.${A} * 0.35) - 0.05 * rlN(vRp.${A} * 2.1); }` : ''}
        ${kind === 'plant' ? '' : 'if (rUp < 0.5) rAo *= mix(0.74, 1.0, smoothstep(-0.5, 11.0, rh));'}
        #include <roughnessmap_fragment>`)
      // no two panes hang perfectly true, so each mirrors a slightly different piece of the city
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        ${glassy ? `{ vec2 pt = normalize(vec2(-vRn.${zUp ? 'y' : 'z'}, vRn.x) + 1e-5); vec2 pc = vec2(dot(vRp.${A}, pt) / 1.7, vRp.${H} / 3.3); float pp = max(fwidth(pc.x), fwidth(pc.y)), pk = clamp(1.2 - pp * 1.2, 0.0, 1.0) * 0.05; pc = floor(pc); normal = normalize(normal + pk * (vec3(rlH(pc + 3.1), rlH(pc * 1.3 + 17.0), rlH(pc * 0.7 + 41.0)) - 0.5)); }` : ''}`)
      .replace('#include <opaque_fragment>', `outgoingLight *= rAo;\n#include <opaque_fragment>`);
  };
  // the program must differ from the untouched one, and from other materials with another patch
  m.customProgramCacheKey = () => `${key ? key.call(m) : ''}|real:${kind || 'plain'}:${glassy}:${zUp}`;
  m.needsUpdate = true;
}
/** Every mesh of a hand-built model. */
export function realize(group: THREE.Object3D) { group.traverse((o: any) => { if (o.isMesh) for (const m of Array.isArray(o.material) ? o.material : [o.material]) addRealism(m, o.name || ''); }); return group; }
