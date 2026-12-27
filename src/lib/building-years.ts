import YEARS from '../../data/building-years.json';

/**
 * Year built for finished condos whose profile has none, from the county property appraisers' condo-unit records
 * (scripts/county/years). Kept as a file: the profiles in the database stay as they are, so a page with only register
 * facts and a year is still left out of Google. Server only: the file is large.
 */
const LOOKUP = ['https://www.miamidadepa.gov/', 'https://bcpa.net/', 'https://pbcpao.gov/'];
export function withYear<T extends { slug: string; yearBuilt?: number | null }>(b: T): T & { countyYear?: string } {
  const y = b.yearBuilt ? undefined : (YEARS as unknown as Record<string, [number, number]>)[b.slug];
  return y ? { ...b, yearBuilt: y[0], countyYear: LOOKUP[y[1]] } : b;
}
