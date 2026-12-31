/** Sun direction for a place and time (standard low-precision solar formulas). */
export function sunAt(lat: number, lng: number, date: Date): { alt: number; az: number } {
  const rad = Math.PI / 180;
  const d = date.getTime() / 86400000 + 2440587.5 - 2451545; // days since J2000
  const g = (357.529 + 0.98560028 * d) * rad;
  const q = 280.459 + 0.98564736 * d;
  const L = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad;
  const e = (23.439 - 0.00000036 * d) * rad;
  const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L));
  const dec = Math.asin(Math.sin(e) * Math.sin(L));
  const gmst = (18.697374558 + 24.06570982441908 * d) % 24;
  const ha = ((gmst * 15 + lng) * rad - ra);
  const la = lat * rad;
  const alt = Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha));
  const az = Math.atan2(-Math.sin(ha), Math.tan(dec) * Math.cos(la) - Math.sin(la) * Math.cos(ha));
  return { alt: alt / rad, az: ((az / rad) % 360 + 360) % 360 };
}

/** Hours of direct sun on a facade facing `bearing`, before any shading by other buildings. */
export function sunHours(lat: number, lng: number, bearing: number, month: number): number {
  let minutes = 0;
  for (let m = 0; m < 1440; m += 10) {
    const s = sunAt(lat, lng, new Date(Date.UTC(2026, month, 21, 0, m)));
    if (s.alt <= 2) continue;
    const diff = Math.abs(((s.az - bearing + 540) % 360) - 180);
    if (diff < 80) minutes += 10;
  }
  return Math.round((minutes / 60) * 2) / 2;
}

/** Something tall near by: which way it stands, how far, how wide (half) and how high above the street, in metres and degrees. */
export type Tall = { bearing: number; distance: number; half: number; top: number };
const near = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);
export function tallAround(at: { lat: number; lng: number }, all: { lat: number; lng: number; top: number }[], reach = 1200, half = 16): Tall[] {
  return all.map((x) => { const e = (x.lng - at.lng) * 100200, n = (x.lat - at.lat) * 110900; return { bearing: ((Math.atan2(e, n) * 180) / Math.PI + 360) % 360, distance: Math.hypot(e, n), half, top: x.top }; })
    .filter((x) => x.distance > half * 2 && x.distance < reach && x.top > 0);
}
/** Is the sun behind one of them, seen from `eye` metres above the street? */
export const shaded = (s: { alt: number; az: number }, eye: number, tall: Tall[]) => tall.some((t) => near(s.az, t.bearing) < (Math.asin(Math.min(1, t.half / t.distance)) * 180) / Math.PI && eye + t.distance * Math.tan((s.alt * Math.PI) / 180) < t.top);

/** Direct sun on one side of a building at one height, on the 21st of a month: hours, and the first and last minute of it by the Miami clock. */
export function sunOnSide(lat: number, lng: number, bearing: number, month: number, eye = 0, tall: Tall[] = []): { open: number; hours: number; from: number; to: number } {
  const zone = month > 2 && month < 10 ? 4 : 5; let open = 0, lit = 0, from = -1, to = -1;
  for (let m = 300; m < 1260; m += 5) {   // 5 am to 9 pm
    const s = sunAt(lat, lng, new Date(Date.UTC(2026, month, 21, zone, m))); if (s.alt <= 2 || near(s.az, bearing) >= 80) continue;
    open += 5; if (shaded(s, eye, tall)) continue; lit += 5; if (from < 0) from = m; to = m + 5;
  }
  return { open: open / 60, hours: lit / 60, from, to };
}
export const clock = (m: number) => { const r = Math.round(m / 10) * 10, h = Math.floor(r / 60); return `${((h + 11) % 12) + 1}:${String(r % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };
/** "about 5 hours, 6:40 am to 11:50 am" */
export const saySun = (s: { hours: number; from: number; to: number }) => { const h = Math.round(s.hours * 2) / 2; return s.hours < 0.25 ? 'none' : `about ${h === 0.5 ? 'half an hour' : `${h % 1 ? `${Math.floor(h)}½` : h} ${h === 1 ? 'hour' : 'hours'}`}, ${s.to - s.from > s.hours * 60 + 20 ? 'on and off from ' : ''}${clock(s.from)} to ${clock(s.to)}`; };
