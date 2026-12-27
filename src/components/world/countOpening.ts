/** Tells our own server that the 3D city was opened, and on what kind of page, so the free monthly allowance can be watched. */
export function pageKind(path: string): string {
  if (path === '/') return 'home';
  const first = path.split('/')[1];
  if (first === 'miami-3d' || first === 'preconstruction-3d' || first === 'embed') return first;
  if (first === 'properties') return 'listing';
  if (first === 'buildings') return 'building';
  return first.startsWith('new-condos-') || first === 'areas' ? 'area' : 'other';
}
export function countOpening() {
  try { navigator.sendBeacon?.('/api/map-opened', pageKind(window.location.pathname)); } catch { /* counting must never stop the map */ }
}
