/**
 * Two listings that turned out to be one building. The row stays in the database, but every public read leaves it out
 * (src/lib/supabase.ts and saved-copy.ts) and next.config.js sends its address to the listing that stays.
 */
export const MERGED: Record<string, string> = { 'visions-at-brickell-station': 'melia-residences-miami' };   // renamed, October 2025
/** Adds the filter to a question about projects */
export function withoutMerged(url: string): string {
  return /\/rest\/v1\/projects\?/.test(url) ? `${url}&slug=not.in.(${Object.keys(MERGED).join(',')})` : url;
}
