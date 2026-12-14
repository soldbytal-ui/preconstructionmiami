/**
 * Where a project has a model read from filed city drawings (see detailTower.ts), the drawings win on size and
 * position. This fits the illustrative profile to them: tower footprint, tower positions, podium footprint and
 * height all come from the filed volumes; the profile keeps only what the drawings do not say (the style: glass,
 * balconies, crown, form). The result is drawn by the same builder as every other tower.
 */
type Vol = { ring: number[][]; baseM: number; topM: number; kind: string };
type Box = { x0: number; y0: number; x1: number; y1: number; base: number; top: number };

export function fitToFiled<T extends Record<string, any>>(profile: T, filed: { center: number[]; volumes: Vol[] }, o: { baseOnly?: boolean } = {}): T & { latitude: number; longitude: number; filed: true } {
  const [lng0, lat0] = filed.center, kx = Math.cos((lat0 * Math.PI) / 180) * 111320, ky = 110574;
  const a = ((profile.rotation || 0) * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
  // metres in the profile's own frame: x along its width, y along its depth
  const box = (v: Vol): Box => {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const [lng, lat] of v.ring) { const X = (lng - lng0) * kx, Y = (lat - lat0) * ky, x = X * ca + Y * sa, y = -X * sa + Y * ca; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    return { x0, y0, x1, y1, base: v.baseM, top: v.topM };
  };
  const join = (p: Box, q: Box): Box => ({ x0: Math.min(p.x0, q.x0), y0: Math.min(p.y0, q.y0), x1: Math.max(p.x1, q.x1), y1: Math.max(p.y1, q.y1), base: Math.min(p.base, q.base), top: Math.max(p.top, q.top) });
  const overlap = (p: Box, q: Box, pad = 0) => p.x0 - pad < q.x1 && q.x0 - pad < p.x1 && p.y0 - pad < q.y1 && q.y0 - pad < p.y1;
  const mid = (p: Box) => [(p.x0 + p.x1) / 2, (p.y0 + p.y1) / 2];

  // Towers: stacked volumes on (nearly) the same footprint are one tower
  const towers: Box[] = [];
  for (const v of filed.volumes.filter((v) => v.kind === 'tower').map(box).sort((p, q) => p.base - q.base)) {
    const [mx, my] = mid(v);
    const same = towers.find((t) => { const [tx, ty] = mid(t); return Math.hypot(tx - mx, ty - my) < Math.max(6, 0.2 * Math.min(t.x1 - t.x0, t.y1 - t.y0)) && v.base >= t.top - 1; });
    if (same) Object.assign(same, join(same, v)); else towers.push(v);
  }
  if (!towers.length) return { ...profile, latitude: lat0, longitude: lng0, filed: true };
  // a tower the builder stacks and shifts itself (stacked cubes, offset blocks) takes its size from the lowest volume only
  const all = o.baseOnly ? { ...towers[0], top: Math.max(...towers.map((t) => t.top)) } : towers.reduce(join);
  if (o.baseOnly) towers.length = 1;
  const [ox, oy] = mid(all), H = profile.height || all.top;
  const out: Record<string, any> = { ...profile, widthM: +(all.x1 - all.x0).toFixed(1), depthM: +(all.y1 - all.y0).toFixed(1) };
  if (towers.length > 1) {
    out.towers = towers.map((t) => { const [mx, my] = mid(t); return { x: +(mx - ox).toFixed(1), y: +(my - oy).toFixed(1), widthM: +(t.x1 - t.x0).toFixed(1), depthM: +(t.y1 - t.y0).toFixed(1), heightRatio: +Math.min(1, t.top / H).toFixed(3) }; });
  } else delete out.towers;

  // Podium: the ground-level volumes under or against the towers; anything standing apart is a separate building
  const ground = filed.volumes.filter((v) => v.kind === 'podium' && v.baseM < 1 && v.topM >= 5).map(box);
  const pods = ground.filter((p) => overlap(p, all, 6));
  // ground-level buildings standing apart from the towers are kept as low blocks of their own
  const apart = ground.filter((p) => !overlap(p, all, 6));
  if (apart.length) out.annexes = apart.map((p) => { const [mx, my] = mid(p); return { x: +(mx - ox).toFixed(1), y: +(my - oy).toFixed(1), w: +(p.x1 - p.x0).toFixed(1), d: +(p.y1 - p.y0).toFixed(1), h: +p.top.toFixed(1) }; });
  if (pods.length) {
    const tall = pods.reduce((p, q) => ((q.x1 - q.x0) * (q.y1 - q.y0) * q.top > (p.x1 - p.x0) * (p.y1 - p.y0) * p.top ? q : p));
    const pb = pods.filter((p) => p.top >= tall.top * 0.6).reduce(join, all.base < 1 ? all : tall);
    const [px, py] = mid(pb), floorH = H / Math.max(2, profile.floors || Math.round(H / 3.5));
    out.podiumH = tall.top;
    out.podiumFloors = Math.max(1, Math.round(tall.top / floorH));
    out.podiumWidthM = +(pb.x1 - pb.x0).toFixed(1); out.podiumDepthM = +(pb.y1 - pb.y0).toFixed(1);
    out.podiumX = +(px - ox).toFixed(1); out.podiumY = +(py - oy).toFixed(1);
  } else out.podiumFloors = 0;

  // the towers' centre, back in longitude and latitude
  const X = ox * ca - oy * sa, Y = ox * sa + oy * ca;
  return { ...(out as T), latitude: lat0 + Y / ky, longitude: lng0 + X / kx, filed: true };
}
