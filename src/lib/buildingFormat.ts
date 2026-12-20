/** Formatting helpers shared by server pages and client components. Kept apart from lib/buildings so client
 *  bundles do not pull in the Supabase client. */
export function cityOf(address: string | null | undefined): string | null {
  const parts = (address || '').split(',').map((x) => x.trim());
  return parts.length >= 3 ? parts[parts.length - 2] : null;
}

export const feet = (m: number | null | undefined) => (m ? Math.round(m * 3.28084) : null);
