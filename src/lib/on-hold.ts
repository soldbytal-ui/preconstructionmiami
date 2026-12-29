/**
 * Projects whose building work has stopped, or that lost their site before it began, by published reports (sources: listing-details.ts and data/corrections).
 * Remove the entry when a restart is reported. Checked together with every project on 28 Dec 2026; look again monthly.
 */
export const ON_HOLD: Record<string, string> = { 'legacy-at-miami-worldcenter': 'Work stopped in March 2024',
  'natiivo-fort-lauderdale': 'Construction never started, and a lender won foreclosure of the site in January 2026' };
const NEVER_STARTED = new Set(['natiivo-fort-lauderdale']);
export const holdWord = (slug: string) => (NEVER_STARTED.has(slug) ? 'planned but stalled' : 'unfinished');
/** Sales stopped by the developer, building not begun */
export const SALES_PAUSED: Record<string, string> = { 'mandarin-oriental-residences-west-palm-beach': 'Pre-sales were reported paused in November 2026' };
export const onHold = (p: { slug?: string | null }) => Boolean(p.slug && ON_HOLD[p.slug]);
