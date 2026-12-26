// @ts-nocheck
// Draws one map model front-on for public/skyline. Bundled and run by render.sh.
import * as THREE from 'three';
import { buildTower } from '@/components/world/arch/towerGeometry';
import { HERO_MODELS, HERO_REFLECT } from '@/components/world/arch/heroModels';
import { towerFinish } from '@/components/world/arch/towerFinish';

const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: true });
r.setClearColor(0x000000, 0); r.toneMapping = THREE.ACESFilmicToneMapping; document.body.appendChild(r.domElement);
const finish = towerFinish(), ROT = (32 * Math.PI) / 180, EL = (6 * Math.PI) / 180;
(window as any).draw = (p, tall = 0) => {
  const scene = new THREE.Scene(); scene.environment = finish.env; scene.environmentIntensity = 0.55;
  scene.add(new THREE.HemisphereLight(0xd8ecff, 0x9c9078, 1.2));
  const sun = new THREE.DirectionalLight(0xffedd3, 2.8); sun.position.set(-200, 420, 260); scene.add(sun);
  const model = new THREE.Group();
  if (HERO_MODELS[p.slug]) { const h = HERO_MODELS[p.slug](); if (HERO_REFLECT.has(p.slug)) h.traverse((o) => { if (o.isMesh) o.material.envMap = finish.env; }); model.add(h); }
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
  const PX = tall ? tall / (y1 - y0) : 3;
  r.setSize(Math.ceil((x1 - x0) * PX), Math.ceil((y1 - y0) * PX)); r.render(scene, cam);
  const out = { png: r.domElement.toDataURL('image/png'), m: [x1 - x0, y1 - y0, box.max.y - Math.min(0, box.min.y)].map((n) => +n.toFixed(1)) };
  model.traverse((o) => { if (o.isMesh) o.geometry.dispose(); });
  return out;
};
