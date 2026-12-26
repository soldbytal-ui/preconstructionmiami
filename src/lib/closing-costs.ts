// Closing costs on a Florida condo, from published state and county rates. No estimates of lawyers' or lenders' fees: those are quotes the buyer types in.
// Deed: s. 201.02 (0.70 per $100; Miami-Dade 0.60, no surtax on a condo unit, s. 201.031). Mortgage: s. 201.08 (0.35 per $100) and s. 199.133 (2 mills).
// Title: rule 69O-186.003. Recording: s. 28.24. Any part of $100 is taxed as a full $100.
export type County = 'miami-dade' | 'other';
export const COUNTY_LABEL: Record<County, string> = { 'miami-dade': 'Miami-Dade', other: 'Broward, Palm Beach or elsewhere in Florida' };
/** Pages we assume when working out recording fees. */
export const PAGES = { deed: 3, mortgage: 20 };

const perHundred = (amount: number, rate: number) => Math.ceil(Math.max(0, amount) / 100) * rate;
export const deedTax = (price: number, county: County) => perHundred(price, county === 'miami-dade' ? 0.6 : 0.7);
export const mortgageStamps = (loan: number) => perHundred(loan, 0.35);
export const intangibleTax = (loan: number) => Math.max(0, loan) * 0.002;
export const recording = (pages: number) => (pages > 0 ? 10 + (pages - 1) * 8.5 : 0);

const BANDS: [number, number][] = [[100_000, 5.75], [1_000_000, 5], [5_000_000, 2.5], [10_000_000, 2.25], [Infinity, 2]];
/** State-set premium for an owner's title policy. */
export function titlePremium(price: number) {
  if (price <= 0) return 0;
  let sum = 0, from = 0;
  for (const [to, rate] of BANDS) { if (price <= from) break; sum += ((Math.min(price, to) - from) / 1000) * rate; from = to; }
  return Math.max(100, sum);
}

export interface Inputs {
  price: number; county: County; loan: number;
  /** The developer's closing fee as a percentage of the price, from the contract. */
  feePct: number;
  /** The contract says that fee already pays the deed tax and the owner's title policy. */
  feeCovers: boolean;
  /** Resale: the seller usually pays the deed tax. */
  sellerPaysDeed: boolean;
  monthlyFee: number; months: number; quotes: number;
}
export interface Line { key: string; label: string; amount: number; note?: string }

export function closingCosts(i: Inputs): { lines: Line[]; total: number; pct: number } {
  const covered = i.feePct > 0 && i.feeCovers, loan = Math.max(0, Math.min(i.loan, i.price)), lines: Line[] = [];
  lines.push({ key: 'deed', label: 'Deed tax (documentary stamps)', amount: covered || i.sellerPaysDeed ? 0 : deedTax(i.price, i.county), note: i.sellerPaysDeed ? 'Paid by the seller' : covered ? 'Inside the developer’s fee' : undefined });
  lines.push({ key: 'title', label: 'Owner’s title insurance', amount: covered ? 0 : titlePremium(i.price), note: covered ? 'Inside the developer’s fee' : undefined });
  if (i.feePct > 0) lines.push({ key: 'fee', label: `Developer’s closing fee (${i.feePct}%)`, amount: (i.price * i.feePct) / 100 });
  if (loan > 0) {
    lines.push({ key: 'stamps', label: 'Mortgage tax (documentary stamps)', amount: mortgageStamps(loan) });
    lines.push({ key: 'intangible', label: 'Mortgage intangible tax', amount: intangibleTax(loan) });
    lines.push({ key: 'lender', label: 'Lender’s title policy, minimum', amount: 25, note: 'Lenders usually ask for paid add-ons' });
  }
  lines.push({ key: 'recording', label: 'Recording fees', amount: recording(PAGES.deed) + (loan > 0 ? recording(PAGES.mortgage) : 0), note: `Assumes a ${PAGES.deed}-page deed${loan > 0 ? ` and a ${PAGES.mortgage}-page mortgage` : ''}` });
  if (i.monthlyFee > 0 && i.months > 0) lines.push({ key: 'association', label: `Association fees, ${i.months} month${i.months === 1 ? '' : 's'}`, amount: i.monthlyFee * i.months });
  if (i.quotes > 0) lines.push({ key: 'quotes', label: 'Your own quotes', amount: i.quotes });
  const total = lines.reduce((s, l) => s + l.amount, 0);
  return { lines, total, pct: i.price > 0 ? (total / i.price) * 100 : 0 };
}

/** The deed-tax county for a listing in our area: the Miami-Dade line runs between Aventura and Hallandale Beach. */
export const countyAt = (latitude: number): County => (latitude < 25.974 ? 'miami-dade' : 'other');
