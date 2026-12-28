import FILINGS from '../../data/sirs-filings.json';

/**
 * Finished condos whose reserve study (SIRS) is in the State of Florida's public database, matched by exact name and ZIP
 * (scripts/county/sirs). Only a confirmed filing is ever shown: a missing one can be a different spelling or a building
 * under three storeys, so never write that a building has not filed. Server only.
 */
export const SIRS_CHECKED = 'December 27, 2026';
export const SIRS_URL = 'https://www2.myfloridalicense.com/condos-timeshares-mobile-homes/condominiums-and-cooperatives-sirs-reporting/';
/** 2 = reported in July 2025 or later, 1 = before */
export const sirsPeriod = (slug: string): number | null => (FILINGS as Record<string, number>)[slug] ?? null;
export function sirsFiled(slug: string): string | null {
  const f = sirsPeriod(slug);
  return f ? (f === 2 ? 'reported in July 2025 or later' : 'reported before July 2025') : null;
}
