/**
 * Presses the photographed city flat inside the lots of planned towers, so the old building does not poke through.
 *
 * Speed: the library's own TileFlatteningPlugin redoes every loaded tile, and sends all of it to the graphics card
 * again, each time one lot is added. With 60 towers going up that was most of the loading time. Here a tile is only
 * touched when it lies over a lot, and lots are known before the towers are built, so most tiles are done once.
 */
import * as THREE from 'three';

type Lot = { rings: [number, number][][]; y: number; x: number; z: number; r: number; frame: THREE.Matrix4; ver: number; n: number; grid: Int8Array };   // grid: one-metre squares, worked out once each as they are asked for
type Known = { sphere: THREE.Sphere; sign: string; before: Map<THREE.BufferGeometry, Float32Array> };

const inside = (ring: [number, number][], x: number, z: number) => {
  let hit = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [ax, az] = ring[i], [bx, bz] = ring[j]; if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) hit = !hit; }
  return hit;
};

export class LotsPlugin {
  name = 'LOTS_PLUGIN'; priority = -100;
  private tiles: any = null; private lots = new Map<string, Lot>(); private known = new Map<any, Known>(); private dirty = new Set<Lot>();
  init(tiles: any) {
    this.tiles = tiles;
    tiles.addEventListener('update-before', () => { if (!this.dirty.size) return; const d = [...this.dirty]; this.dirty.clear(); tiles.activeTiles.forEach((t: any) => { const k = this.look(t); if (k && d.some((l) => this.over(k, l))) this.press(t, k); }); });
    tiles.addEventListener('dispose-model', ({ tile }: any) => this.known.delete(tile));
  }
  setTileActive(tile: any, active: boolean) { if (active) { const k = this.look(tile); if (k) this.press(tile, k); } }
  has(id: string) { return this.lots.has(id); }
  /** `frame` takes the tiles' own coordinates to flat ground ones (metres, y up); the rings and y are in the latter. */
  set(id: string, rings: [number, number][][], y: number, frame: THREE.Matrix4) {
    const pts = rings.flat(); if (!pts.length) return; const x = pts.reduce((s, p) => s + p[0], 0) / pts.length, z = pts.reduce((s, p) => s + p[1], 0) / pts.length;
    const lot: Lot = { rings, y, x, z, r: Math.max(...pts.map((p) => Math.hypot(p[0] - x, p[1] - z))), frame: frame.clone(), ver: 1, n: 0, grid: new Int8Array(0) };
    lot.n = Math.ceil(lot.r * 2) + 2; lot.grid = new Int8Array(lot.n * lot.n);
    this.lots.set(id, lot); this.dirty.add(lot);
  }
  remove(id: string) { const l = this.lots.get(id); if (l && this.lots.delete(id)) this.dirty.add(l); }
  private covers(l: Lot, x: number, z: number) {
    const gx = Math.floor(x - l.x + l.r) + 1, gz = Math.floor(z - l.z + l.r) + 1, i = gz * l.n + gx; if (gx < 0 || gz < 0 || gx >= l.n || gz >= l.n) return false;
    if (!l.grid[i]) { const cx = gx - 0.5 + l.x - l.r, cz = gz - 0.5 + l.z - l.r; l.grid[i] = l.rings.some((r) => inside(r, cx, cz)) ? 1 : -1; } return l.grid[i] === 1;
  }
  level(id: string, y: number) { const l = this.lots.get(id); if (l) { l.y = y; l.ver++; this.dirty.add(l); } }
  private look(tile: any): Known | null {
    let k = this.known.get(tile); if (k) return k;
    const scene = tile.engineData?.scene; if (!scene) return null;
    const box = new THREE.Box3(), m = this.local(scene); scene.updateMatrixWorld(true);
    scene.traverse((c: any) => { if (c.geometry) { c.geometry.boundingBox || c.geometry.computeBoundingBox(); box.union(c.geometry.boundingBox.clone().applyMatrix4(m(c))); } });
    k = { sphere: box.getBoundingSphere(new THREE.Sphere()), sign: '', before: new Map() }; this.known.set(tile, k); return k;
  }
  private local(scene: THREE.Object3D) { const inv = this.tiles.group.matrixWorldInverse || this.tiles.group.matrixWorld.clone().invert(); return (c: THREE.Object3D) => (scene.parent ? c.matrixWorld.clone().premultiply(inv) : c.matrixWorld.clone()); }
  private over(k: Known, l: Lot) { const p = k.sphere.center.clone().applyMatrix4(l.frame); return Math.hypot(p.x - l.x, p.z - l.z) < k.sphere.radius + l.r; }
  private press(tile: any, k: Known) {
    const mine: Lot[] = []; let sign = ''; for (const [id, l] of this.lots) if (this.over(k, l)) { mine.push(l); sign += id + l.ver + ';'; }
    if (sign === k.sign) return; k.sign = sign;
    const scene = tile.engineData.scene, m = this.local(scene); scene.updateMatrixWorld(true);
    scene.traverse((c: any) => {
      const g = c.geometry as THREE.BufferGeometry | undefined; if (!g) return; const pos = g.attributes.position as THREE.BufferAttribute, old = k.before.get(g);
      let changed = false; if (old) { (pos.array as Float32Array).set(old); changed = true; }
      const own = m(c), v = new THREE.Vector3(), full = new THREE.Matrix4(), undo = new THREE.Matrix4();
      for (const l of mine) {
        full.multiplyMatrices(l.frame, own); undo.copy(full).invert(); const r2 = l.r * l.r;
        for (let i = 0; i < pos.count; i++) {
          v.fromBufferAttribute(pos, i).applyMatrix4(full); const dx = v.x - l.x, dz = v.z - l.z;
          if (dx * dx + dz * dz > r2 || !this.covers(l, v.x, v.z)) continue;
          if (!k.before.has(g)) k.before.set(g, (pos.array as Float32Array).slice() as Float32Array);
          v.y = l.y; v.applyMatrix4(undo); pos.setXYZ(i, v.x, v.y, v.z); changed = true;
        }
      }
      if (changed) pos.needsUpdate = true;
    });
  }
  dispose() { this.known.clear(); this.lots.clear(); }
}
