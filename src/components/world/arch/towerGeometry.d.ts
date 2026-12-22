export type TowerGroup = { positions: Float32Array; normals: Float32Array; colors: Float32Array };
export function buildTower(profile: any, opts?: { detail?: 1 | 2 }): {
  groups: Record<string, TowerGroup>;
  /** Where the floors are (metres) and the slab-edge colour (sRGB 0–1), for the window shader in towerFinish.ts. */
  storey: { base: number; height: number; band: number[] };
  triangles: number;
  bounds: { min: number[]; max: number[] };
  proxy: any[];
};
