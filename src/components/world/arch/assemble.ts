import * as THREE from 'three';
import { buildTower } from './towerGeometry';
import { fromBuffers } from './finishes.js';
import { HERO_MODELS, HERO_FACING } from './heroModels';

export function assemble(p: any, detail: 1 | 2 = 2, northUp = false): THREE.Group {
  const special = HERO_MODELS[p.slug];
  if (special) {
    const group = special();
    if (northUp) group.rotation.y = THREE.MathUtils.degToRad(180 - (HERO_FACING[p.slug] ?? 180));
    return group;
  }
  return fromBuffers(
    THREE,
    buildTower(p, { detail }),
    northUp ? THREE.MathUtils.degToRad(p.rotation || 0) : 0,
  );
}
