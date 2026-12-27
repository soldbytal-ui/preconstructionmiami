// @ts-nocheck
// Draws one map model front-on for public/skyline. Bundled and run by render.sh.
import * as THREE from 'three';
import { buildTower } from '@/components/world/arch/builder';
import { HERO_MODELS, HERO_REFLECT } from '@/components/world/arch/heroModels';
import { towerFinish } from '@/components/world/arch/towerFinish';
import { realize } from '@/components/world/arch/realism';

const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: true, premultipliedAlpha: false });
r.setClearColor(0x000000, 0); r.toneMapping = THREE.ACESFilmicToneMapping; document.body.appendChild(r.domElement);
const finish = towerFinish(), ROT = (32 * Math.PI) / 180, EL = (6 * Math.PI) / 180;
r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
// Daylight as it really falls: the picture is the average of many exposures, each with the sun or one patch of sky as a
// lamp that casts shadows, and with the camera nudged by less than a pixel. That gives soft shadows and clean edges.
const SHOTS = 28, sumScene = new THREE.Scene(), sumCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const addMat = new THREE.ShaderMaterial({ uniforms: { t: { value: null }, k: { value: 1 / SHOTS } }, vertexShader: 'varying vec2 q; void main(){ q = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: 'uniform sampler2D t; uniform float k; varying vec2 q; void main(){ vec4 c = texture2D(t, q); gl_FragColor = vec4(min(c.rgb, vec3(6.0)) * k, c.a * k); }', transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor, depthTest: false, depthWrite: false });
const outMat = new THREE.ShaderMaterial({ uniforms: { t: { value: null } }, vertexShader: addMat.vertexShader, fragmentShader: 'uniform sampler2D t; varying vec2 q; void main(){ vec4 c = texture2D(t, q); gl_FragColor = vec4(c.a > 0.001 ? c.rgb / c.a : vec3(0.0), c.a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}', transparent: true, blending: THREE.NoBlending, depthTest: false });
const quadMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), addMat); sumScene.add(quadMesh);
(window as any).draw = (p, tall = 0) => {
  const scene = new THREE.Scene(); scene.environment = finish.env; scene.environmentIntensity = 0.3;
  const lamp = new THREE.DirectionalLight(0xffffff, 1); lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); scene.add(lamp, lamp.target);
  const model = new THREE.Group();
  if (HERO_MODELS[p.slug]) { const h = HERO_MODELS[p.slug](); if (HERO_REFLECT.has(p.slug)) h.traverse((o) => { if (o.isMesh) o.material.envMap = finish.env; }); realize(h); model.add(h); }
  else {
    const b = buildTower(p, { detail: 2 }), inner = new THREE.Group(); inner.rotation.x = -Math.PI / 2; model.add(inner);
    for (const [k, g] of Object.entries(b.groups)) {
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(g.positions, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(g.normals, 3));
      const c = g.colors; for (let i = 0; i < c.length; i++) c[i] = c[i] <= 0.04045 ? c[i] / 12.92 : Math.pow((c[i] + 0.055) / 1.055, 2.4);
      geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); finish.prepare(k, geo, b.storey, 2); inner.add(new THREE.Mesh(geo, finish.materials[k] || finish.materials.stone));
    }
  }
  model.rotation.y = ROT; scene.add(model); model.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model), ctr = box.getCenter(new THREE.Vector3()), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 20000);
  cam.position.set(ctr.x, ctr.y + Math.sin(EL) * 5000, ctr.z + Math.cos(EL) * 5000); cam.lookAt(ctr); cam.updateMatrixWorld();
  // fit to the model itself as the camera sees it, so one pixel is always 1/PX metres
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const v = new THREE.Vector3();
  model.traverse((o) => { if (!o.isMesh) return; const a = o.geometry.attributes.position; for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).applyMatrix4(cam.matrixWorldInverse); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); } });
  cam.left = x0; cam.right = x1; cam.top = y1; cam.bottom = y0; cam.updateProjectionMatrix();
  const PX = tall ? tall / (y1 - y0) : 3, W = Math.ceil((x1 - x0) * PX), Hh = Math.ceil((y1 - y0) * PX), rad = box.getSize(new THREE.Vector3()).length() / 2 + 4;
  model.traverse((o) => { if (o.isMesh) { const m = o.material; o.castShadow = !m.transparent; o.receiveShadow = true; m.shadowSide = THREE.DoubleSide; } });
  const sc = lamp.shadow.camera; sc.left = sc.bottom = -rad; sc.right = sc.top = rad; sc.near = 1; sc.far = rad * 4; sc.updateProjectionMatrix(); lamp.shadow.normalBias = Math.max(0.05, rad / 1500); lamp.shadow.bias = -0.0004;
  const one = new THREE.WebGLRenderTarget(W, Hh, { type: THREE.HalfFloatType, samples: 4 }), sum = new THREE.WebGLRenderTarget(W, Hh, { type: THREE.FloatType });
  r.setSize(W, Hh); r.setRenderTarget(sum); r.clear();
  const SUN = [-0.46, 0.72, 0.62], hal = (i, b) => { let f = 1, v = 0; while (i > 0) { f /= b; v += f * (i % b); i = Math.floor(i / b); } return v; };
  for (let s = 0; s < SHOTS; s++) {
    const sunny = s < 6; let d;   // six exposures by the sun (spread a little, so its shadows soften), the rest by the sky
    if (sunny) d = new THREE.Vector3(SUN[0] + (hal(s + 1, 2) - 0.5) * 0.05, SUN[1], SUN[2] + (hal(s + 1, 3) - 0.5) * 0.05).normalize();
    else { const u = hal(s - 5, 2), v = hal(s - 5, 3), y = 0.08 + 0.92 * Math.sqrt(u), q = Math.sqrt(1 - y * y), a = v * Math.PI * 2; d = new THREE.Vector3(Math.cos(a) * q, y, Math.sin(a) * q); }
    lamp.color.set(sunny ? 0xffe9cb : d.y > 0.5 ? 0xb9d6f5 : 0xd9e4ee); lamp.intensity = sunny ? 2.9 * (SHOTS / 6) : 1.55 * (SHOTS / (SHOTS - 6));
    lamp.position.copy(ctr).addScaledVector(d, rad * 2); lamp.target.position.copy(ctr); lamp.target.updateMatrixWorld();
    cam.setViewOffset(W, Hh, hal(s + 1, 2) - 0.5, hal(s + 1, 5) - 0.5, W, Hh);
    r.toneMapping = THREE.NoToneMapping; r.setRenderTarget(one); r.clear(); r.render(scene, cam);
    addMat.uniforms.t.value = one.texture; quadMesh.material = addMat; r.setRenderTarget(sum); r.autoClear = false; r.render(sumScene, sumCam); r.autoClear = true;
  }
  r.toneMapping = THREE.ACESFilmicToneMapping; r.setRenderTarget(null); outMat.uniforms.t.value = sum.texture; quadMesh.material = outMat; r.clear(); r.render(sumScene, sumCam); one.dispose(); sum.dispose();
  const out = { png: r.domElement.toDataURL('image/png'), m: [x1 - x0, y1 - y0, box.max.y - Math.min(0, box.min.y)].map((n) => +n.toFixed(1)) };
  model.traverse((o) => { if (o.isMesh) o.geometry.dispose(); });
  return out;
};
