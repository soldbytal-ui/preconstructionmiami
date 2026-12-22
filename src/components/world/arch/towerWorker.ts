/// <reference lib="webworker" />
/**
 * Builds tower model geometry off the main thread, so the map keeps moving while a neighbourhood fills in.
 * In: { id, profile, detail }. Out: { id, slug, detail, groups } with the arrays transferred (not copied),
 * colours already converted from sRGB to linear. On failure: { id, slug, error }.
 */
import { buildTower } from './towerGeometry';

self.onmessage = (e: MessageEvent) => {
  const { id, profile, detail } = e.data || {};
  try {
    const built = buildTower(profile, { detail });
    const transfer: ArrayBuffer[] = [];
    for (const g of Object.values(built.groups)) {
      const c = g.colors;
      for (let i = 0; i < c.length; i++) c[i] = c[i] <= 0.04045 ? c[i] / 12.92 : Math.pow((c[i] + 0.055) / 1.055, 2.4);
      transfer.push(g.positions.buffer as ArrayBuffer, g.normals.buffer as ArrayBuffer, g.colors.buffer as ArrayBuffer);
    }
    (self as unknown as Worker).postMessage({ id, slug: profile.slug, detail, groups: built.groups, storey: built.storey }, transfer);
  } catch (err) {
    (self as unknown as Worker).postMessage({ id, slug: profile?.slug, error: String(err) });
  }
};
