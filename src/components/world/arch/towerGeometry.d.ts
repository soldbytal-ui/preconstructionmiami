export type TowerGroup = { positions: Float32Array; normals: Float32Array; colors: Float32Array };
export function buildTower(profile: any, opts?: { detail?: 1 | 2 }): {
  groups: Record<string, TowerGroup>;
  triangles: number;
  bounds: { min: number[]; max: number[] };
  proxy: any[];
};
