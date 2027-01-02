import { supabase } from '@/lib/supabase';
import { onHold } from '@/lib/on-hold';
import { getSkyline } from '@/lib/skyline';
import RENDERS from '@/lib/skyline-renders.json';
import PAIRS from '@/lib/compare-pairs.json';
import { FACTS, SRC, fromPrice } from '@/lib/sourced';
import { beforeClosing } from '@/lib/deposits';
import { stationsNear, distanceText } from '@/lib/transit';
import { STAGE_OF } from '@/lib/pipeline';
import { late, type CompareRow } from '@/components/next/CompareTable';

/** Every condo project still being sold or built, with only the facts the comparison shows. Prices come from sourced.ts through the read layer. */
export async function getCompareRows() {
  const [{ data, error }, sky] = await Promise.all([
    supabase.from('projects').select('slug, name, status, soldOut, address, estCompletion, totalUnits, floors, unitTypes, priceMin, architect, latitude, longitude, heightM, heightIsPublished, updatedAt, developer:developers(name, slug), neighborhood:neighborhoods(name, slug)').neq('status', 'COMPLETED').order('name'),
    getSkyline(),
  ]);
  const tall = new Map(sky.map((t) => [t.slug, t]));
  const rows = ((data || []) as any[]).map((p): CompareRow => {
    const f = FACTS[p.slug], s = tall.get(p.slug), r = (RENDERS as Record<string, number[]>)[p.slug];
    const h = p.heightM ? Number(p.heightM) : s?.heightM || null, src = f?.src ? SRC[f.src] : null;
    const st = stationsNear(p.latitude, p.longitude, 1)[0];
    return {
      slug: p.slug, name: p.name, area: p.neighborhood?.name || 'South Florida', areaSlug: p.neighborhood?.slug || null,
      address: p.address || null, stage: onHold(p) ? 'On hold' : p.soldOut ? 'Sold out' : STAGE_OF[p.status] || null,
      from: f?.from ?? null, price: fromPrice(p.slug), priceNote: f?.note || null, src: src ? { name: src.name, date: src.date, url: src.url } : null,
      due: p.estCompletion || null, homes: p.totalUnits || null, floors: p.floors || null, h, about: !p.heightIsPublished,
      types: p.unitTypes || null, deposits: f?.deposits ? f.deposits.plan.map(([n, w]) => `${n}% ${/^(January|Early 2026|Third)/.test(w) ? 'in ' + w : w.charAt(0).toLowerCase() + w.slice(1)}${f.from ? ` ($${Math.round((f.from * n) / 100).toLocaleString('en-US')})` : ''}`) : null,
      dev: p.developer || null, architect: p.architect || null, depositSrc: f?.deposits ? { name: f.deposits.src, date: f.deposits.date, url: f.deposits.url } : null, rail: st ? `${st.name} (${st.system}), ${distanceText(st.miles)}` : null,
      at: p.latitude && p.longitude ? [p.latitude, p.longitude] : null, art: r ? [r[0], r[2]] : null,
    };
  });
  const updated = ((data || []) as any[]).reduce((m, p) => (p.updatedAt > m ? p.updatedAt : m), '');
  return { rows, error, updated };
}

/** The comparisons that have their own page; chosen by hand among projects in the same area or price range. */
export const pairSlug = ([a, b]: string[]) => `${a}-vs-${b}`;
export const pairs = PAIRS as [string, string][];
export const findPair = (slug: string) => pairs.find((p) => pairSlug(p) === slug) || null;
export const pairsWith = (slug: string) => pairs.filter((p) => p.includes(slug));

const n = (x: number) => x.toLocaleString('en-US');
const usd = (x: number) => (x >= 1e6 ? `$${+(x / 1e6).toFixed(2)} million` : `$${n(x)}`);
/** A price for the middle of a sentence: "Over $6 million" becomes "over $6 million" */
export const low = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const year = (r: CompareRow) => Number((r.due || '').match(/20\d\d/)?.[0]) || null;
export function milesApart(a: CompareRow, b: CompareRow) {
  if (!a.at || !b.at) return null;
  const k = 69.05, dy = (a.at[0] - b.at[0]) * k, dx = (a.at[1] - b.at[1]) * k * Math.cos((a.at[0] * Math.PI) / 180);
  return Math.hypot(dx, dy);
}

/** The differences in plain sentences, each worked out from the two rows. A fact missing on either side is left out. */
export function differences(a: CompareRow, b: CompareRow): { title: string; text: string }[] {
  const out: { title: string; text: string }[] = [];
  if (a.from && b.from) {
    const [lo, hi] = a.from <= b.from ? [a, b] : [b, a], pct = Math.round((hi.from! / lo.from! - 1) * 100);
    out.push({ title: 'Price', text: pct < 1 ? `Both start at about ${usd(lo.from!)}, by the latest published prices.` : `${lo.name} starts lower: ${low(lo.price!)}, against ${low(hi.price!.replace(/^From /, ''))} at ${hi.name}. That is a difference of about ${usd(hi.from! - lo.from!)}, or ${pct}%. Starting prices can be for homes of different sizes, so compare the price per square foot of the exact homes you are offered.` });
  }
  if (a.homes && b.homes && a.floors && b.floors) {
    const [s, l] = a.homes <= b.homes ? [a, b] : [b, a], per = (r: CompareRow) => r.homes! / r.floors!, f1 = (x: number) => (x < 10 ? x.toFixed(1).replace(/\.0$/, '') : String(Math.round(x)));
    out.push({ title: 'Size of the building', text: a.homes === b.homes ? `Both plan ${n(a.homes)} homes.` : `${s.name} has ${n(s.homes!)} homes on ${s.floors} floors and ${l.name} has ${n(l.homes!)} on ${l.floors}. Spread over the whole building, that is about ${f1(per(s))} ${f1(per(s)) === '1' ? 'home' : 'homes'} per floor at ${s.name} and ${f1(per(l))} at ${l.name}.` });
  }
  if (a.h && b.h) {
    const ft = (r: CompareRow) => Math.round(r.h! * 3.28084), [hi, lo] = a.h >= b.h ? [a, b] : [b, a], d = ft(hi) - ft(lo), ab = a.about || b.about;
    out.push({ title: 'Height', text: d < 10 ? `The two are close to the same height, about ${n(ft(hi))} feet.` : `${hi.name} is taller: ${hi.about ? 'about ' : ''}${n(ft(hi))} feet against ${lo.about ? 'about ' : ''}${n(ft(lo))} feet.${ab ? ' “About” marks a height we worked out from the number of floors.' : ''}` });
  }
  const ya = year(a), yb = year(b);
  if (ya && yb) { const [e, l] = ya <= yb ? [a, b] : [b, a]; out.push({ title: 'Completion', text: late(a) && late(b) ? `Both were due by ${Math.max(ya, yb)} and neither is listed as finished yet.` : late(e) ? `${e.name} was due in ${year(e)} and is not listed as finished yet. ${l.name} is expected in ${year(l)}. Dates come from the developers and often move.` : ya === yb ? `Both are expected in ${ya}. Dates come from the developers and often move.` : `${e.name} is expected first, in ${year(e)}. ${l.name} follows in ${year(l)}. Dates come from the developers and often move.` }); }
  else if (ya || yb) { const [k, u] = ya ? [a, b] : [b, a]; out.push({ title: 'Completion', text: `${k.name} ${late(k) ? `was due in ${year(k)} and is not listed as finished yet` : `is expected in ${year(k)}`}. We have not found a published date for ${u.name}.` }); }
  const da = FACTS[a.slug]?.deposits, db = FACTS[b.slug]?.deposits;
  if (da && db) { const x = beforeClosing(da), y = beforeClosing(db), say = (r: CompareRow, v: number) => (r.from ? ` (${usd((r.from * v) / 100)} at the starting price)` : ''); out.push({ title: 'Deposits', text: `${x === y ? `Both published plans ask for ${x}% of the price before closing: ${a.name}${say(a, x)} and ${b.name}${say(b, y)}.` : `${a.name} asks for ${x}% of the price before closing${say(a, x)}, and ${b.name} asks for ${y}%${say(b, y)}.`} Plans change, so ask for the current one in writing.` }); }
  if (a.stage && b.stage) out.push({ title: 'Stage', text: a.stage === b.stage ? `Both are ${a.stage === 'Planned' ? 'planned' : a.stage.toLowerCase()}.` : `${a.name} is ${a.stage.toLowerCase()} and ${b.name} is ${b.stage.toLowerCase()}.` });
  const mi = milesApart(a, b);
  if (mi !== null) out.push({ title: 'Location', text: `${a.name} is ${a.address ? `at ${a.address.split(',')[0]}` : `in ${a.area}`}${a.area !== b.area ? ` in ${a.area}` : ''} and ${b.name} ${b.address ? `at ${b.address.split(',')[0]}` : `in ${b.area}`}${a.area !== b.area ? ` in ${b.area}` : ''}. They are ${mi < 0.1 ? `about ${Math.max(100, Math.round((mi * 5280) / 100) * 100)} feet` : `${mi.toFixed(1)} miles`} apart in a straight line.${a.rail && b.rail ? ` The nearest station is ${a.rail} away from ${a.name}, and ${b.rail} away from ${b.name}.` : ''}` });
  return out;
}
