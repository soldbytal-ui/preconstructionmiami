/**
 * The buyer guides that are lists ("All 26 compared", "Under $500K", "Finishing in 2026") are written here from the live
 * listings every time the page is built, so a project that finishes, sells out or changes price is right in them at once.
 * The text stored with the post is only used when the listings cannot be read.
 */
import { formatPrice } from '@/lib/utils';
import { onHold } from '@/lib/on-hold';
export type GuideProject = {
  slug: string; name: string; status: string; estCompletion: string | null; floors: number | null; totalUnits: number | null; priceMin: number | null;
  heightM?: number | string | null; heightIsPublished?: boolean | null; soldOut?: boolean | null; mainImageUrl?: string | null; updatedAt?: string | null;
  neighborhood?: { name: string; slug: string } | null; developer?: { name: string } | null;
};
export const GUIDE_FIELDS = 'slug, name, status, estCompletion, floors, totalUnits, priceMin, heightM, heightIsPublished, soldOut, mainImageUrl, updatedAt, neighborhood:neighborhoods(name, slug), developer:developers(name)';

const AREAS: Record<string, string> = { 'bay-harbor-islands': 'Bay Harbor Islands', brickell: 'Brickell', 'downtown-miami': 'Downtown Miami', edgewater: 'Edgewater', 'fort-lauderdale': 'Fort Lauderdale', 'miami-beach': 'Miami Beach', 'west-palm-beach': 'West Palm Beach' };
/** Projects that carry the name of a hotel, fashion, car or lifestyle brand. A new one is added here by hand. */
const BRANDED = new Set(['ora-by-casa-tua', 'waldorf-astoria-residences-miami', 'delano-residences-miami', 'cipriani-residences-miami', 'baccarat-residences-miami', 'faena-residences-miami', 'mercedes-benz-places-miami', 'bentley-residences-sunny-isles', 'anantara-miami-resort-residences', 'jean-georges-miami-tropic-residences', 'palm-tree-residences-miami', 'the-ritz-carlton-residences-pompano-beach', 'mandarin-oriental-residences-west-palm-beach', 'mr-c-residences-west-palm-beach', 'the-ritz-carlton-residences-west-palm-beach', 'banyan-tree-residences-west-palm-beach', 'w-pompano-beach-hotel-residences', 'kempinski-residences-miami', 'the-st-regis-resort-residences-bahia-mar', 'armani-casa-residences-pompano-beach', 'the-ritz-carlton-residences-fort-lauderdale-beach', 'the-well-coconut-grove', 'viceroy-residences-aventura', 'the-standard-residences-brickell', 'elle-residences-miami', 'raffles-residences-coconut-grove', 'mandarin-oriental-north-tower', 'the-residences-at-mandarin-oriental', 'ritz-carlton-residences-south-beach', 'midtown-park-residences-by-proper', 'viceroy-residences-fort-lauderdale', 'waldorf-astoria-pompano-beach', '888-brickell-by-dolce-gabbana', 'the-cloud-one-hotel-and-residences', 'miami-design-residences', 'e11even-residences-beyond', 'aman-residences-miami-beach', '619-brickell-by-nobu', 'st-regis-residences-brickell', 'four-seasons-private-residences-coconut-grove', 'pagani-residences-miami', 'casa-cipriani-miami-beach', 'edition-residences-edgewater', 'melia-residences-miami', 'rosewood-residences-hillsboro-beach', 'the-st-regis-residences-sunny-isles', 'andare-residences-by-pininfarina', 'raleigh-at-rosewood-residences', 'avenia-aventura-by-fendi-casa']);

const year = (p: GuideProject) => { const m = (p.estCompletion || '').match(/20\d\d/); return m ? Number(m[0]) : null; };
const feet = (p: GuideProject) => (p.heightIsPublished && Number(p.heightM) > 0 ? Math.round(Number(p.heightM) * 3.28084) : 0);
const open = (p: GuideProject) => p.status !== 'COMPLETED';
const rising = (p: GuideProject) => !onHold(p) && (p.status === 'UNDER_CONSTRUCTION' || p.status === 'NEAR_COMPLETION');
const stage = (p: GuideProject) => (p.status === 'COMPLETED' ? 'Finished' : onHold(p) ? 'On hold' : p.soldOut ? 'Sold out' : p.status === 'NEAR_COMPLETION' ? 'Nearly finished' : p.status === 'UNDER_CONSTRUCTION' ? 'Under construction' : 'Pre-construction');
const link = (p: GuideProject) => `[${p.name}](/properties/${p.slug})`;
const price = (p: GuideProject) => (p.priceMin && !p.soldOut ? formatPrice(p.priceMin) : null);
const taller = (a: GuideProject, b: GuideProject) => (b.floors || 0) - (a.floors || 0) || feet(b) - feet(a) || a.name.localeCompare(b.name);
const cheaper = (a: GuideProject, b: GuideProject) => (a.priceMin || 0) - (b.priceMin || 0) || a.name.localeCompare(b.name);
const many = (n: number, one: string, more = `${one}s`) => `${n.toLocaleString('en-US')} ${n === 1 ? one : more}`;
const list = (xs: string[]) => (xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

type Col = 'area' | 'dev' | 'floors' | 'height' | 'homes' | 'price' | 'done' | 'stage';
const HEAD: Record<Col, string> = { area: 'Area', dev: 'Developer', floors: 'Stories', height: 'Height', homes: 'Residences', price: 'Priced from', done: 'Completion', stage: 'Stage' };
const ALL: Col[] = ['area', 'floors', 'homes', 'price', 'done', 'stage', 'dev'];
type Guide = { pick: (p: GuideProject) => boolean; sort: (a: GuideProject, b: GuideProject) => number; top?: number; sorted: string; cols: Col[]; many: string;
  title: (n: number) => string; desc: (n: number) => string; quick: (f: Facts) => string; intro: (f: Facts) => string };
type Facts = { n: number; homes: string; low: string; high: string; rising: number; rows: GuideProject[]; thisYear: number };

const prices = (f: Facts) => (f.low ? ` Published starting prices run from ${f.low} to ${f.high}.` : '');
function guideFor(slug: string, thisYear: number): Guide | null {
  const area = AREAS[slug.match(/^best-new-condos-(.+)-2027$/)?.[1] || ''], aslug = slug.match(/^best-new-condos-(.+)-2027$/)?.[1];
  if (area) return {
    pick: (p) => open(p) && p.neighborhood?.slug === aslug, sort: taller, sorted: 'Sorted tallest first.', cols: ALL.slice(1), many: `new condos in ${area}`,
    title: (n) => `Best New Condos in ${area} for 2027: All ${n} Compared`, desc: (n) => `All ${n} unfinished condo projects in ${area}, compared by height, size, starting price, completion date and stage.`,
    quick: (f) => `${area} has ${many(f.n, 'new condo project')} with about ${f.homes} residences. ${f.rising} ${f.rising === 1 ? 'is' : 'are'} under construction.${prices(f)}`,
    intro: (f) => `${area} has ${many(f.n, 'new condo project')} planned or under construction. Rather than pick favorites, this page puts all of them side by side on the facts that matter: height, size, price, timing and how far along they are. Finished buildings are left out.`,
  };
  const due = Number(slug.match(/^(?:top-new-miami-condos|new-miami-condos-completing)-(\d{4})$/)?.[1]);
  if (due) {
    const past = due < thisYear, left = due <= 2026;
    return {
      pick: (p) => open(p) && (left ? (year(p) || 9999) <= due : year(p) === due), sort: taller, sorted: 'Sorted tallest first.', cols: left ? ALL : ALL.filter((c) => c !== 'done'), many: `new Miami condos due in ${due}`,
      title: () => (left ? `New Miami Condos in ${due}: What Finished and What Is Left` : due === 2027 ? 'Top New Miami Condos for 2027: Every Tower, Compared' : `New Miami Condos Completing in ${due}: The Full List`),
      desc: (n) => (left ? `Which South Florida condo projects were finished in ${due}, and the ${n} due by then that are not listed as finished yet, compared by size, price and stage.` : `All ${n} new South Florida condo projects due in ${due}, compared by height, size, starting price and construction stage.`),
      quick: (f) => (left ? `${many(f.n, 'new condo project')} in South Florida ${f.n === 1 ? 'was' : 'were'} due by the end of ${due} and ${f.n === 1 ? 'is' : 'are'} not listed as finished yet, with about ${f.homes} residences.${prices(f)}` : `${many(f.n, 'new condo project')} in South Florida ${f.n === 1 ? 'is' : 'are'} due to complete in ${due}, with about ${f.homes} residences. ${f.rising} ${f.rising === 1 ? 'is' : 'are'} already under construction.${prices(f)}`),
      intro: (f) => (left ? `This page follows the class of ${due}: the projects that were finished, further down, and first the ${f.n} whose developers gave ${due} or earlier as the date and that we do not list as finished yet.` : `${many(f.n, 'new condo project')} across South Florida ${past ? 'were' : f.n === 1 ? 'is' : 'are'} scheduled to finish in ${due}. This page lists every one of them with the same facts side by side.`),
    };
  }
  const cap = slug === 'new-miami-condos-under-500k' ? 500_000 : slug === 'new-miami-condos-under-1-million' ? 1_000_000 : 0;
  if (cap) {
    const word = cap === 500_000 ? '$500,000' : '$1 million', short = cap === 500_000 ? '$500K' : '$1 Million';
    return {
      pick: (p) => open(p) && !p.soldOut && !!p.priceMin && p.priceMin < cap, sort: cheaper, sorted: 'Sorted by starting price, lowest first.', cols: ALL, many: `new Miami condos under ${short.replace('Million', 'million')}`,
      title: () => (cap === 500_000 ? 'New Miami Condos Under $500K: Every Project (2027)' : 'New Miami Condos Under $1 Million (2027 List)'),
      desc: (n) => `${n} unfinished South Florida condo projects with published starting prices under ${word}, cheapest first, with size, completion date and stage.`,
      quick: (f) => `${many(f.n, 'new condo project')} in South Florida ${f.n === 1 ? 'publishes' : 'publish'} starting prices under ${word}, from ${f.low}.`,
      intro: (f) => `${many(f.n, 'project')} that ${f.n === 1 ? 'is' : 'are'} planned or under construction ${f.n === 1 ? 'publishes' : 'publish'} a starting price under ${word}. The starting price is for the smallest home. Sold-out projects and finished buildings are left out.`,
    };
  }
  if (slug === 'most-expensive-new-condos-miami') return {
    pick: (p) => open(p) && !p.soldOut && (p.priceMin || 0) >= 5_000_000, sort: (a, b) => cheaper(b, a), sorted: 'Sorted by starting price, highest first.', cols: ALL, many: 'new condos from $5 million',
    title: () => 'The Most Expensive New Condos in Miami (2027)', desc: (n) => `The ${n} unfinished South Florida condo projects where prices start at $5 million or more, ranked by starting price.`,
    quick: (f) => `${many(f.n, 'new condo project')} in South Florida ${f.n === 1 ? 'starts' : 'start'} at $5 million or more. The highest published starting price is ${f.high}.`,
    intro: (f) => `At the top of the market, ${many(f.n, 'South Florida project')} that ${f.n === 1 ? 'is' : 'are'} planned or under construction ${f.n === 1 ? 'has' : 'have'} a published starting price of $5 million or more.`,
  };
  if (slug === 'branded-residences-miami-2027') return {
    pick: (p) => open(p) && BRANDED.has(p.slug), sort: taller, sorted: 'Sorted tallest first.', cols: ALL, many: 'branded residences',
    title: () => 'Branded Residences in Miami: The Full 2027 List', desc: (n) => `All ${n} branded condo residences planned or under construction in South Florida, compared by height, size, price and stage.`,
    quick: (f) => `There are ${many(f.n, 'branded residence project')} planned or under construction in South Florida, with about ${f.homes} residences.${prices(f)}`,
    intro: (f) => `Branded residences are condos that carry the name, and usually the service, of a hotel, fashion or car brand. We track ${f.n} of them in South Florida that are planned or under construction now.`,
  };
  if (slug === 'tallest-new-towers-miami-2027') return {
    pick: (p) => open(p) && feet(p) > 0, sort: (a, b) => feet(b) - feet(a) || taller(a, b), top: 20, sorted: 'Ranked by published height.', cols: ['height', 'floors', 'area', 'homes', 'done', 'stage', 'dev'], many: 'of the tallest new towers',
    title: (n) => `The ${n} Tallest New Towers Coming to Miami (2027)`, desc: (n) => `The ${n} tallest condo towers planned or under construction in South Florida, ranked by published height.`,
    quick: (f) => { const t = f.rows.filter((p) => feet(p) === feet(f.rows[0])); return `${t.length > 1 ? `The tallest new condo towers coming to Miami are ${list(t.map((p) => p.name))}, tied at` : `The tallest new condo tower coming to Miami is ${t[0].name}, at`} ${feet(t[0]).toLocaleString('en-US')} ft. ${f.rising} of the ${f.n} tallest are already under construction.`; },
    intro: (f) => `These are the ${f.n} tallest condo towers that are planned or under construction in South Florida, by published height. Finished towers, and projects without a published height, are left out.`,
  };
  return null;
}

const cell: Record<Col, (p: GuideProject) => string> = {
  area: (p) => p.neighborhood?.name || '-', dev: (p) => p.developer?.name || '-', floors: (p) => String(p.floors || '-'), height: (p) => (feet(p) ? `${feet(p).toLocaleString('en-US')} ft` : '-'), homes: (p) => String(p.totalUnits || '-'),
  price: (p) => price(p) || '-', done: (p) => (year(p) ? String(year(p)) : 'Not announced'), stage,
};
const table = (rows: GuideProject[], cols: Col[]) => [`| Project | ${cols.map((c) => HEAD[c]).join(' | ')} |`, `|${'---|'.repeat(cols.length + 1)}`, ...rows.map((p) => `| ${link(p)} | ${cols.map((c) => cell[c](p).replace(/\|/g, '/')).join(' | ')} |`)].join('\n');

export const isLiveGuide = (slug: string) => !!guideFor(slug, 2027);

/** The post with its title, summary, text and dates brought up to the present listings. Any other post comes back as it is. */
export function liveGuide<T extends { slug: string; title: string; updatedAt?: any }>(post: T, projects: GuideProject[] | null | undefined, now = new Date()): T {
  const thisYear = now.getFullYear(), g = guideFor(post.slug, thisYear); if (!g || !projects?.length) return post;
  const rows = projects.filter(g.pick).sort(g.sort).slice(0, g.top || 999); if (rows.length < 2) return post;
  const priced = rows.filter(price).sort(cheaper), low = priced[0], high = priced[priced.length - 1], up = rows.filter(rising).length, homes = rows.reduce((s, p) => s + (p.totalUnits || 0), 0);
  const f: Facts = { n: rows.length, homes: homes.toLocaleString('en-US'), low: price(low || rows[0]) && low ? formatPrice(low.priceMin) : '', high: high ? formatPrice(high.priceMin) : '', rising: up, rows, thisYear };
  const timing = (p: GuideProject) => { const y = year(p), s = stage(p); return !y ? `${s}, with no completion date announced.` : y < thisYear ? `${s}; the developer's date was ${y}.` : `${s}, with completion expected in ${y}.`; };
  const where = (p: GuideProject) => (p.neighborhood && !post.slug.startsWith('best-new-condos') ? `, in ${p.neighborhood.name}` : ''), by = (p: GuideProject) => (p.developer ? `, by ${p.developer.name}` : '');
  const out: string[] = [], add = (...s: string[]) => out.push(...s, '');

  const face = rows.find((p) => (p as any).mainImageUrl && (post as any).featuredImage?.includes(`/projects/${p.slug}/`)) || rows.find((p) => p.mainImageUrl?.includes('/listing-media/'));
  const image = face ? ((post as any).featuredImage?.includes(`/projects/${face.slug}/`) ? (post as any).featuredImage : face.mainImageUrl) : null;
  if (face) add(`![${face.name}${face.neighborhood ? `, ${face.neighborhood.name}` : ''} (rendering)](${image})`, '', `*Pictured: ${link(face)}${face.neighborhood ? `, ${face.neighborhood.name}` : ''}. Rendering.*`);
  add(`> **Quick answer:** ${g.quick(f)}`); add(g.intro(f));

  add('## At a glance'); const plan = rows.length - up, spots = new Map<string, number>(); for (const p of rows) if (p.neighborhood) spots.set(p.neighborhood.name, (spots.get(p.neighborhood.name) || 0) + 1);
  const busiest = [...spots].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 3);
  add([`- **${many(rows.length, 'project')}** on this list, with about **${many(homes, 'residence')}** between them.`,
    priced.length > 1 ? `- Published starting prices run from **${f.low}** to **${f.high}**${priced.length < rows.length ? ` (${priced.length} of ${rows.length} projects have one and are still selling)` : ''}.` : '',
    !plan ? '- **All of them** are already under construction.' : `- **${up}** ${up === 1 ? 'is' : 'are'} already under construction; the other ${plan} ${plan === 1 ? 'is' : 'are'} still in pre-construction.`,
    spots.size > 2 ? `- Most are in ${list(busiest.map(([a, k]) => `${a} (${k})`))}.` : ''].filter(Boolean).join('\n'));

  add('## The standouts'); add('These are picked by measurable facts, not opinion: height, size and published price.');
  const crown = [...rows].sort(g.top ? g.sort : taller), top = crown[0], tie = crown.filter((p) => (g.top ? feet(p) === feet(top) : p.floors === top.floors)), size = (p: GuideProject) => `${p.floors || '?'} stories${feet(p) ? ` and ${feet(p).toLocaleString('en-US')} ft` : ''}`;
  if (tie.length > 1 && tie.length < 5) { add(`### Tallest: ${list(tie.map((p) => p.name))}, tied`); add(tie.map((p) => `${link(p)} has ${size(p)}${by(p)}. ${timing(p)}`).join(' ')); }
  else if (tie.length === 1 && top.floors) { add(`### Tallest: ${top.name}`); add(`${link(top)} is the tallest on this list, at ${size(top)}${where(top)}${by(top)}. ${timing(top)}`); }
  const big = [...rows].sort((a, b) => (b.totalUnits || 0) - (a.totalUnits || 0))[0]; if (big.totalUnits) { add(`### Largest: ${big.name}`); add(`${link(big)} has the most homes, with ${many(big.totalUnits, 'residence')}${big.floors ? ` across ${big.floors} stories` : ''}. ${timing(big)}`); }
  if (priced.length > 2) for (const [label, p, end] of [['Lowest', low, true], ['Highest', high, false]] as const) { const same = priced.filter((q) => formatPrice(q.priceMin) === formatPrice(p.priceMin)); if (same.length > 3) continue; add(`### ${label} starting price: ${list(same.map((q) => q.name))}`); add(same.length > 1 ? `${list(same.map(link))} have the ${end ? 'lowest' : 'highest'} published starting price, from ${formatPrice(p.priceMin)}.` : `${link(p)} has the ${end ? 'lowest' : 'highest'} published starting price, from ${formatPrice(p.priceMin)}${where(p)}. ${timing(p)}`); }
  const few = [...rows].filter((p) => p.totalUnits).sort((a, b) => a.totalUnits! - b.totalUnits!)[0]; if (few && few !== big && few.totalUnits! <= 60) { add(`### Most private: ${few.name}`); add(`${link(few)} is the smallest project here, with only ${many(few.totalUnits!, 'residence')}. ${timing(few)}`); }

  const due = Number(post.slug.match(/completing-(\d{4})$/)?.[1]), done = due && due <= 2026 ? projects.filter((p) => !open(p) && year(p) === due).sort(taller) : [];
  add(done.length ? '## What is left' : '## The full list'); add(g.sorted); add(table(rows, g.cols));
  if (done.length) { add(`## Finished in ${due}`); add(`${many(done.length, 'project')} on our list ${done.length === 1 ? 'was' : 'were'} finished in ${due}. Homes there are now ready to live in; see [move-in ready condos](/new-condos/move-in-ready).`); add(table(done, ['area', 'floors', 'homes', 'dev'])); }

  add('## How to read this list');
  add(['- **Figures are as published** by developers and in the press. Stories, residence counts, prices and dates can change.', "- **Completion dates slip.** Treat the year as the developer's target, not a promise. A project already under construction is a safer bet on timing than one that has not started.",
    '- **Starting prices are for the smallest available home.** They move as homes sell, and some projects do not publish one.', '- **"Sold out" means the developer has no homes left;** resales may still come up.'].join('\n'));

  add('## Common questions'); add(`### How many ${g.many} are there?`.replace('many of the', 'of the')); add(`We track ${rows.length} that ${rows.length === 1 ? 'is' : 'are'} not finished yet, with about ${many(homes, 'residence')} in total. ${up} ${up === 1 ? 'is' : 'are'} under construction.`);
  if (priced.length > 2) { add('### What do they cost?'); add(`Published starting prices run from ${f.low} to ${f.high}. The lowest is ${low.name}; the highest is ${high.name}.`); }
  if (g.cols.includes('done')) { const ys = new Map<number, number>(); let none = 0, late = 0; for (const p of rows) { const y = year(p); if (!y) none++; else if (y < thisYear) late++; else ys.set(y, (ys.get(y) || 0) + 1); }
    const parts = [...ys].sort((a, b) => a[0] - b[0]).map(([y, k]) => `${k} in ${y}`); add('### When will they be finished?'); add(`${parts.length ? `By the developers' own dates: ${list(parts)}.` : ''}${late ? ` ${late} ${late === 1 ? 'has' : 'have'} passed the date the developer gave.` : ''}${none ? ` ${none} ${none === 1 ? 'has' : 'have'} no date announced.` : ''}`.trim()); }
  add('### Where can I see these buildings on a map?'); add('Every project here is on our [3D map of Miami](/miami-3d), and the [condo pipeline page](/miami-condo-pipeline) has the full dataset to download.');
  const nb = post.slug.match(/^best-new-condos-(.+)-2027$/)?.[1]; if (nb) add(`For the neighborhood itself, see our [${AREAS[nb]} area page](/new-condos-${nb}).`);
  if (g.top) add('See the full ranking, including finished towers, on our [tallest buildings page](/tallest-buildings).');

  const newest = [...rows, ...done].reduce((m, p) => ((p.updatedAt || '') > m ? p.updatedAt! : m), String(post.updatedAt || ''));
  const day = new Date(newest.replace(' ', 'T').replace(/(Z|[+-]\d\d(:?\d\d)?)?$/, 'Z')); if (!isNaN(+day)) add(`*This page is written from our listings and changes with them. Newest change on this list: ${day.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' })}.*`);
  const title = g.title(rows.length), desc = g.desc(rows.length);
  return { ...post, title, metaTitle: title, excerpt: desc, metaDescription: desc, content: out.join('\n').trim(), updatedAt: newest, ...(image ? { featuredImage: image } : {}) };
}

/** Older guides keep their own words and place live tables with [[projects:<area slug>]], [[projects:branded]], [[areas:a,b]] or [[developers]]. Finished projects are left out; prices too, as few are sourced. */
export const hasLiveTables = (text?: string | null) => /\[\[(projects|areas|developers)\b/.test(text || '');

/** One name for a developer that the listings write in more than one way */
const SAME: Record<string, string> = { 'Property Markets Group (PMG)': 'PMG', 'Fortune International': 'Fortune International Group', 'Terra Group': 'Terra', Witkoff: 'Witkoff Group', 'Boschetti Group': 'The Boschetti Group' };
const partners = (name?: string | null) => (name || '').split(/, | & /).map((n) => n.trim()).filter(Boolean).map((n) => SAME[n] || n);

/** The developers with the most unfinished projects, counting shared projects for each partner */
function developerTable(projects: GuideProject[], top = 10): string {
  const by = new Map<string, GuideProject[]>();
  for (const p of projects.filter(open)) for (const d of new Set(partners(p.developer?.name))) by.set(d, [...(by.get(d) || []), p]);
  const homes = (ps: GuideProject[]) => ps.reduce((n, p) => n + (p.totalUnits || 0), 0);
  const rows = [...by].filter(([, ps]) => ps.length > 1).sort((a, b) => b[1].length - a[1].length || homes(b[1]) - homes(a[1]) || a[0].localeCompare(b[0])).slice(0, top);
  if (!rows.length) return 'See [every developer we track](/developers).';
  return ['| Developer | Unfinished projects | Homes | Under construction | Largest one |', '|---|---|---|---|---|', ...rows.map(([d, ps]) => `| **${d}** | ${ps.length} | ${homes(ps).toLocaleString('en-US')} | ${ps.filter(rising).length} | ${[...ps].sort((a, b) => (b.totalUnits || 0) - (a.totalUnits || 0)).slice(0, 1).map(link).join('')} |`)].join('\n');
}

/** Areas side by side: how much is being built in each */
function areaTable(projects: GuideProject[], slugs: string[]): string {
  const rows = slugs.map((s) => projects.filter((p) => open(p) && p.neighborhood?.slug === s)).filter((ps) => ps.length);
  if (!rows.length) return 'See [new condos by area](/areas).';
  return ['| Area | Unfinished projects | Homes | Under construction | Tallest |', '|---|---|---|---|---|', ...rows.map((ps) => { const t = [...ps].sort(taller)[0]; return `| [${ps[0].neighborhood!.name}](/new-condos-${ps[0].neighborhood!.slug}) | ${ps.length} | ${ps.reduce((n, p) => n + (p.totalUnits || 0), 0).toLocaleString('en-US')} | ${ps.filter(rising).length} | ${link(t)}, ${t.floors} stories |`; })].join('\n');
}

export function fillTables(text: string, projects: GuideProject[] | null | undefined): string {
  return text.replace(/\[\[developers\]\]/g, () => developerTable(projects || [])).replace(/\[\[areas:([a-z,-]+)\]\]/g, (_, keys: string) => areaTable(projects || [], keys.split(','))).replace(/\[\[projects:([a-z-]+)\]\]/g, (_, key: string) => {
    const rows = (projects || []).filter((p) => open(p) && (key === 'branded' ? BRANDED.has(p.slug) : p.neighborhood?.slug === key)).sort(taller);
    if (!rows.length) return key === 'branded' ? 'See the [full list of branded residences](/blog/branded-residences-miami-2027).' : `See the [projects in this area](/new-condos-${key}).`;
    return table(rows, key === 'branded' ? ['area', 'floors', 'homes', 'done', 'stage'] : ['floors', 'homes', 'done', 'stage', 'dev']);
  });
}
