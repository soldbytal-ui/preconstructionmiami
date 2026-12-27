// Property tax for a condo, from the 2026 adopted rates (mills: dollars per $1,000 of taxable value). Update every autumn, usually October.
// Sources: Miami-Dade "2026 Adopted Millage Rates" chart, Broward bcpa.net/millage.asp (2026), Palm Beach "2026 Final vs Proposed Millage Rates".
// `school` is the part a homestead's larger exemption does not reach. Miami-Dade's is 5.499 + 1.0 voted + 0.124 debt.
export const RATE_YEAR = 2026;
export type CityKey = keyof typeof CITY_TAX;
const MD = 6.623, BR = 6.4447, PB = 6.287;
export const CITY_TAX = {
  miami: { name: 'Miami', county: 'Miami-Dade', mills: 19.9544, school: MD, note: 'Brickell, Downtown, Edgewater, Wynwood, Midtown, Design District, Coconut Grove. Inside the Downtown Development Authority: 20.3344' },
  'miami-beach': { name: 'Miami Beach', county: 'Miami-Dade', mills: 18.6681, school: MD },
  surfside: { name: 'Surfside', county: 'Miami-Dade', mills: 18.4824, school: MD },
  'bal-harbour': { name: 'Bal Harbour', county: 'Miami-Dade', mills: 17.2213, school: MD },
  'bay-harbor-islands': { name: 'Bay Harbor Islands', county: 'Miami-Dade', mills: 18.6029, school: MD },
  'sunny-isles-beach': { name: 'Sunny Isles Beach', county: 'Miami-Dade', mills: 16.6407, school: MD },
  aventura: { name: 'Aventura', county: 'Miami-Dade', mills: 16.7154, school: MD },
  'north-miami-beach': { name: 'North Miami Beach', county: 'Miami-Dade', mills: 21.0007, school: MD },
  'north-bay-village': { name: 'North Bay Village', county: 'Miami-Dade', mills: 23.203, school: MD },
  'coral-gables': { name: 'Coral Gables', county: 'Miami-Dade', mills: 18.1518, school: MD },
  'key-biscayne': { name: 'Key Biscayne', county: 'Miami-Dade', mills: 15.4636, school: MD },
  'fisher-island': { name: 'Fisher Island', county: 'Miami-Dade', mills: 16.8983, school: MD, note: 'Taxed as unincorporated Miami-Dade' },
  'hallandale-beach': { name: 'Hallandale Beach', county: 'Broward', mills: 20.5657, school: BR },
  hollywood: { name: 'Hollywood', county: 'Broward', mills: 20.8399, school: BR, note: 'One Hollywood tax code is higher: 21.9985' },
  'fort-lauderdale': { name: 'Fort Lauderdale', county: 'Broward', mills: 18.4026, school: BR, note: 'Two other tax codes are higher: 18.5338 and 19.3865' },
  'pompano-beach': { name: 'Pompano Beach', county: 'Broward', mills: 20.168, school: BR, note: 'One other tax code is higher: 20.2992' },
  'hillsboro-beach': { name: 'Hillsboro Beach', county: 'Broward', mills: 17.6929, school: BR },
  'boca-raton': { name: 'Boca Raton', county: 'Palm Beach', mills: 15.8759, school: PB, note: 'Add 1.0331 inside the Greater Boca Raton Beach and Park District' },
  'delray-beach': { name: 'Delray Beach', county: 'Palm Beach', mills: 18.591, school: PB, note: 'Add 1.0000 inside the Downtown Development Authority' },
  'west-palm-beach': { name: 'West Palm Beach', county: 'Palm Beach', mills: 20.3456, school: PB, note: 'Add 0.9700 inside the Downtown Development Authority' },
} as const satisfies Record<string, { name: string; county: string; mills: number; school: number; note?: string }>;

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
/** Which city taxes a listing: the town in its address, else its area. Null when we have no rate, so nothing is guessed. */
export function taxCity(address?: string | null, areaSlug?: string | null): CityKey | null {
  const a = slugify((address || '').replace(/\s*\bFL\b.*$/i, '').replace(/,\s*$/, '').split(',').pop() || '');
  if (address?.includes(',') && a in CITY_TAX) return a as CityKey;
  return areaSlug && areaSlug in CITY_TAX ? (areaSlug as CityKey) : null;
}

/** Areas that are part of a larger city */
const AREA_CITY: Record<string, CityKey> = { brickell: 'miami', 'downtown-miami': 'miami', edgewater: 'miami', 'coconut-grove': 'miami', 'design-district': 'miami', 'midtown-wynwood': 'miami', 'south-beach': 'miami-beach' };
/** An area's city rate and where it stands among the cities we track, 1 being the lowest. Null when we have no rate. */
export function areaTax(slug: string) {
  const key = AREA_CITY[slug] || (slug in CITY_TAX ? (slug as CityKey) : null);
  if (!key) return null;
  const all = Object.values(CITY_TAX).map((c) => c.mills).sort((a, b) => a - b), city = CITY_TAX[key];
  return { key, ...city, note: 'note' in city && key !== 'miami' && key !== 'fisher-island' ? city.note : null, rank: all.indexOf(city.mills) + 1, of: all.length };
}

/** How the buyer will use it. Homestead amounts follow Amendment 3 (passed 3 Nov 2026), for the 2027 tax roll. */
export type Use = 'other' | 'home' | 'new-resident';
export const EXEMPT: Record<Use, { school: number; rest: number }> = { other: { school: 0, rest: 0 }, home: { school: 25_000, rest: 150_000 }, 'new-resident': { school: 25_000, rest: 50_000 } };
export function yearlyTax(value: number, city: CityKey, use: Use = 'other') {
  const { mills, school } = CITY_TAX[city], e = EXEMPT[use], on = (cut: number) => Math.max(0, value - cut) / 1000;
  return on(e.school) * school + on(e.rest) * (mills - school);
}

/** Monthly payment on a fixed-rate loan. */
export function loanPayment(loan: number, ratePct: number, years: number) {
  if (loan <= 0 || years <= 0) return 0;
  const r = ratePct / 1200, n = years * 12;
  return r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n));
}
