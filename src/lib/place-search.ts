/**
 * Finding a building on the maps by name or by street address, however it is typed: words in any order, "Avenue" or "Ave",
 * "Northeast" or "NE", "33rd" or "33", a house number inside a building's range, and one slip of the finger when nothing else fits.
 * Everything it needs is already on the page, so a search downloads nothing.
 */
const SHORT: Record<string, string> = { street: 'st', avenue: 'ave', av: 'ave', boulevard: 'blvd', drive: 'dr', road: 'rd', court: 'ct', place: 'pl', lane: 'ln', terrace: 'ter', terr: 'ter', highway: 'hwy', parkway: 'pkwy', circle: 'cir', causeway: 'cswy', square: 'sq', northeast: 'ne', northwest: 'nw', southeast: 'se', southwest: 'sw', north: 'n', south: 's', east: 'e', west: 'w' };
export const fold = (x: string) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/['’.]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const short = (folded: string) => folded.replace(/\b(n|s) ?(e|w)\b(?= \d)/g, '$1$2').split(' ').map((w) => SHORT[w] || w.replace(/^(\d+)(st|nd|rd|th)$/, '$1')).join(' ');

type Known = { name: string; words: string[]; street: string[]; line: string[]; lo: number; hi: number };
const seen = new Map<string, Known>();
const known = (name: string, address: string): Known => {
  const key = name + '|' + address; let k = seen.get(key);
  if (!k) {
    const n = fold(name), line = address.split(',')[0], m = line.match(/^\s*(\d+)(?:\s*(?:-|–|to|through)\s*(\d+)(?=\s))?/), lo = m ? +m[1] : 0, hi = m?.[2] && +m[2] > lo && +m[2] - lo < 400 ? +m[2] : lo;
    k = { name: n, words: short(n).split(' '), street: short(fold(address)).split(' '), line: short(fold(line)).split(' ').slice(1), lo, hi }; seen.set(key, k);
  }
  return k;
};
/** One letter wrong, missing, added or swapped with its neighbour. */
const slip = (a: string, b: string) => {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  let x = a.length, y = b.length; while (x > i && y > i && a[x - 1] === b[y - 1]) { x--; y--; }
  return (x - i <= 1 && y - i <= 1) || (x - i === 2 && y - i === 2 && a[i] === b[i + 1] && a[i + 1] === b[i]);
};

export type Match = { score: number; byAddress: boolean };
/** Prepares one search. `loose` also forgives a slip; use it only when the strict search found nothing. */
export function matcher(query: string, loose = false) {
  const t = fold(query), w = short(t).split(' '), no = /^\d+$/.test(w[0]) ? +w[0] : 0;
  return (name: string, address?: string | null): Match | null => {
    if (t.length < 2) return null;
    const k = known(name, address || ''), hit = (score: number, byAddress = false) => ({ score, byAddress });
    if (loose) return w.some((q) => q.length >= 5) && w.every((q) => k.words.some((x) => x.startsWith(q) || (q.length >= 5 && !/\d/.test(q) && (slip(q, x) || slip(q, x.slice(0, q.length)))))) ? hit(1) : null;
    if (k.name === t) return hit(4);
    if (k.name.startsWith(t)) return hit(3);
    if ((' ' + k.name).includes(' ' + t)) return hit(2);
    const all = w.every((q) => k.words.some((x) => x.startsWith(q)));
    if (all) return hit(1.5);
    if (address && w.length > 1 && no) {
      const inRange = no === k.lo || (no > k.lo && no <= k.hi && (no - k.lo) % 2 === 0), rest = w.slice(1), on = rest.find((q) => q.length > 2 || /^\d+$/.test(q)) || rest[0];
      if (inRange && k.line.some((x) => (/^\d+$/.test(on) ? x === on : x.startsWith(on))) && rest.every((q) => k.street.slice(1).some((x) => (/^\d+$/.test(q) ? x === q : x.startsWith(q))))) return hit(no === k.lo ? 3.5 : 2.5, true);
    } else if (address && w.length > 1 && w.every((q) => k.line.some((x) => (/^\d+$/.test(q) ? x === q : x.startsWith(q))))) return hit(0.9, true);   // a street without a number
    else if (address && no > 99 && w.length === 1 && no === k.lo) return hit(1.2, true);
    return k.name.includes(t) ? hit(1) : null;
  };
}
/** Runs `find` strictly, and once more forgiving a slip when that finds nothing. */
export const search = <T,>(query: string, find: (rank: ReturnType<typeof matcher>) => T[]): T[] => { const a = find(matcher(query)); return a.length ? a : find(matcher(query, true)); };
