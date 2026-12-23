/** Opening views of the city map. `from` is the compass bearing the camera stands on, mostly over the water; dist and up in metres. */
export type Area = { name: string; lat: number; lng: number; from: number; dist: number; up: number };
export const CITY_AREAS: Area[] = [
  { name: 'Brickell & Downtown', lat: 25.7695, lng: -80.1905, from: 105, dist: 1700, up: 560 },
  { name: 'Edgewater', lat: 25.8037, lng: -80.1885, from: 100, dist: 1300, up: 430 },
  { name: 'Midtown & Wynwood', lat: 25.8034, lng: -80.1977, from: 125, dist: 1000, up: 400 },
  { name: 'Design District', lat: 25.813, lng: -80.1919, from: 125, dist: 850, up: 360 },
  { name: 'South Beach', lat: 25.7935, lng: -80.1295, from: 80, dist: 950, up: 330 },
  { name: 'North Beach', lat: 25.856, lng: -80.1232, from: 85, dist: 850, up: 300 },
  { name: 'Surfside & Bal Harbour', lat: 25.879, lng: -80.1218, from: 85, dist: 1000, up: 340 },
  { name: 'Bay Harbor Islands', lat: 25.8878, lng: -80.131, from: 200, dist: 750, up: 300 },
  { name: 'North Bay Village', lat: 25.8461, lng: -80.1545, from: 150, dist: 900, up: 330 },
  { name: 'Sunny Isles Beach', lat: 25.9498, lng: -80.1199, from: 80, dist: 1000, up: 380 },
  { name: 'Aventura', lat: 25.9597, lng: -80.1375, from: 120, dist: 1100, up: 420 },
  { name: 'Hallandale Beach', lat: 25.9836, lng: -80.1368, from: 100, dist: 1100, up: 400 },
  { name: 'Hollywood', lat: 26.0025, lng: -80.1313, from: 100, dist: 1500, up: 480 },
  { name: 'Fort Lauderdale', lat: 26.1215, lng: -80.137, from: 110, dist: 1300, up: 440 },
  { name: 'Pompano Beach', lat: 26.232, lng: -80.0905, from: 85, dist: 1200, up: 400 },
  { name: 'Boca Raton', lat: 26.351, lng: -80.0855, from: 110, dist: 1200, up: 420 },
  { name: 'West Palm Beach', lat: 26.7085, lng: -80.0515, from: 90, dist: 1200, up: 400 },
  { name: 'Coconut Grove', lat: 25.7293, lng: -80.238, from: 140, dist: 950, up: 340 },
  { name: 'Coral Gables', lat: 25.7495, lng: -80.2595, from: 140, dist: 950, up: 380 },
  { name: 'Key Biscayne', lat: 25.6956, lng: -80.1571, from: 90, dist: 900, up: 330 },
  { name: 'Fisher Island', lat: 25.7623, lng: -80.1452, from: 120, dist: 850, up: 320 },
];
/** The view for a neighbourhood page: the listed one when there is one close by, otherwise a general one over its middle. */
export function viewNear(lat: number, lng: number): Area {
  let best: Area | null = null, d = 2500;
  for (const a of CITY_AREAS) { const m = Math.hypot((a.lng - lng) * 100200, (a.lat - lat) * 110900); if (m < d) { d = m; best = a; } }
  return best || { name: '', lat, lng, from: 100, dist: 1200, up: 420 };
}
/** The area the menu should name for a point: always the closest one, however far. */
export function nearestArea(lat: number, lng: number): number {
  let best = 0, d = Infinity;
  CITY_AREAS.forEach((a, i) => { const m = Math.hypot((a.lng - lng) * 100200, (a.lat - lat) * 110900); if (m < d) { d = m; best = i; } });
  return best;
}
