import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { assemble } from '../src/components/world/arch/assemble';
import { resolveProfile } from '../src/components/world/arch/profiles';
import { buildTower } from '../src/components/world/arch/towerGeometry';

const read = (name: string) => JSON.parse(readFileSync('public/' + name + '-models.json', 'utf8')).projects;
const profiles = [...read('tower'), ...read('construction')];
const palette = new Set(['glass', 'slab', 'frame', 'accent', 'stone', 'lobby', 'ground']);
test('All tower and construction profiles build at both zoom levels', () => {
  for (const source of profiles) {
    const p = resolveProfile(source);
    for (const detail of [1, 2] as const) {
      const root = assemble(p, detail);
      let faces = 0;
      const names = new Set<string>();
      root.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        const m = object.material,
          g = object.geometry;
        assert.ok(palette.has(m.name) && !m.map, p.slug);
        names.add(m.name);
        for (const name of ['position', 'color', 'normal']) {
          const array = g.getAttribute(name).array;
          for (let i = 0; i < array.length; i++)
            if (!Number.isFinite(array[i])) assert.fail(p.slug + ' invalid ' + name);
        }
        faces +=
          ((g.index?.count ?? g.attributes.position.count) / 3) *
          (object instanceof THREE.InstancedMesh ? object.count : 1);
        g.dispose();
        m.dispose();
      });
      assert.ok(faces > 0 && faces < 40000, p.slug + ' ' + faces);
      assert.ok(names.has('glass'), p.slug);
      if (detail === 2) assert.deepEqual(names, palette, p.slug);
      const bounds = new THREE.Box3().setFromObject(root);
      assert.ok(Math.abs(bounds.max.y - p.height) < 0.5, p.slug + ' ' + bounds.max.y);
    }
  }
});
test('Project changes remain local and preserve the project catalogue', () => {
  const bySlug = (slug: string) => resolveProfile(profiles.find((x) => x.slug === slug));
  assert.equal(bySlug('ocean-house-surfside').height, 52);
  assert.equal(bySlug('waldorf-astoria-residences-miami').height, 319.74);
  assert.equal(bySlug(profiles.find((p) => p.slug.includes('huehub')).slug).towers.length, 7);
  const midtown = bySlug('midtown-park-residences-by-proper');
  assert.equal(midtown.towers.length, 1);
  const a = buildTower(midtown),
    b = buildTower(midtown);
  assert.equal(a.triangles, b.triangles);
  assert.deepEqual(a.bounds, b.bounds);
});
