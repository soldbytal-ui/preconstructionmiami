/**
 * Which Miami condo buildings allow short stays, monthly leases or six-month leases.
 * The data (data/rental-policies.json) is compiled from published building-by-building lists and building
 * profiles, each named on the page. A building is placed in a group only when every source that covers it
 * agrees; where they disagree it is listed separately with each claim. Compile script and raw lists:
 * /home/claude/work/rentals (compile.py). Nothing here comes from an association's own documents.
 */
import raw from '../../data/rental-policies.json';

export type RentalCategory = 'short-term' | 'monthly' | 'three-month' | 'six-month' | 'disputed';
export type RentalClaim = { source: string; rule: string; category: Exclude<RentalCategory, 'disputed'>; perYear: number | null; url?: string };
export type RentalBuilding = {
  name: string; area: string; kind: 'new' | 'existing'; category: RentalCategory; sources: number;
  claims: RentalClaim[]; href?: string; address?: string;
};
export type RentalSource = { name: string; url: string; date: string };

export const rentalSources = raw.sources as Record<string, RentalSource>;
export const rentalChecked = raw.checked as string;
export const rentalBuildings = raw.buildings as RentalBuilding[];

const MIN: Record<Exclude<RentalCategory, 'disputed'>, string> = {
  'short-term': 'Nightly stays',
  monthly: '30-day minimum',
  'three-month': '3-month minimum',
  'six-month': '6-month minimum',
};

/** One plain line for a building's rule, built from what the sources state. */
export function ruleSummary(b: RentalBuilding): string {
  if (b.category === 'disputed') return 'Sources disagree';
  let min = MIN[b.category];
  if (b.category === 'short-term' && b.claims.some((c) => /3[- ](days|night)/i.test(c.rule))) min = '3-night minimum';
  if (b.category === 'three-month' && b.claims.every((c) => /4[- ]month|120 days/i.test(c.rule))) min = '4-month minimum';
  if (b.category === 'short-term') return min;
  const counts = Array.from(new Set(b.claims.map((c) => c.perYear).filter((n): n is number => !!n && n < 300))).sort((x, y) => x - y);
  if (!counts.length) return min;
  const times = (n: number) => (n === 1 ? 'one lease a year' : `up to ${n} leases a year`);
  return counts.length === 1 ? `${min}, ${times(counts[0])}` : `${min}; sources give ${counts[0]} to ${counts[counts.length - 1]} leases a year`;
}

/** The rental rule published for the building at this page path (for example "/buildings/the-decoplage"), if any. */
export function rentalForPath(path: string): RentalBuilding | null {
  return rentalBuildings.find((b) => b.href === path) || null;
}

export const RENTAL_GROUP_LABEL: Record<RentalCategory, string> = {
  'short-term': 'Short stays allowed',
  monthly: 'Monthly rentals allowed',
  'three-month': 'Three-month minimum',
  'six-month': 'Six-month minimum',
  disputed: 'Published sources disagree',
};
