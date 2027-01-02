/**
 * Deposit plans as published by a named source, with the day it was written or the day we read it.
 * Steps are copied in plain words and must add up to 100. Where a source lists only the deposits, the last step is the rest of the price.
 * Left out on purpose: plans on which two sources disagree and neither is clearly newer (Atelier, Frida Kahlo), and buildings whose work has stopped.
 */
export type Plan = { plan: [number, string][]; src: string; url: string; /** when written, or "read ..." */ date: string; note?: string };
const DP = 'https://realestate.dupontregistry.com/new-development/', GF = 'https://gabyfruchteam.com/en/preconstruction/', READ = 'read January 2, 2027';
const dupont = (page: string, ...plan: [number, string][]): Plan => ({ plan, src: 'duPont Registry Realty', url: DP + page, date: READ });
const gaby = (page: string, date: string, ...plan: [number, string][]): Plan => ({ plan, src: 'Gaby Fruch Team', url: `${GF}${page}/`, date });
const page = (src: string, url: string, ...plan: [number, string][]): Plan => ({ plan, src, url, date: READ });
const C = 'At contract', G = 'At groundbreaking', T = 'At topping off', R = 'At reservation', E = 'At closing';

export const DEPOSITS: Record<string, Plan> = {
  'tula-residences': { plan: [[20, C], [10, 'Six months later'], [70, E]], src: 'duPont Registry Realty and Miami Residential', url: 'https://miamiresidential.com/', date: 'read December 2026' },
  'cipriani-residences-miami': { plan: [[20, C], [10, 'Within 90 days'], [10, 'When the roof is reached'], [60, E]], src: 'duPont Registry Realty', url: DP + 'cipriani-residences--brickell', date: 'read December 2026' },
  'bentley-residences-sunny-isles': { plan: [[10, R], [10, C], [10, G], [10, 'Mid-construction'], [10, T], [50, 'At delivery']], src: 'duPont Registry Realty', url: DP + 'bentley-residences', date: 'read December 2026' },
  'cove-miami': dupont('cove-miami', [20, C], [10, '90 days later'], [10, 'At topping off, planned for early 2027'], [60, E]),
  'domus-brickell-center': dupont('domus-brickell-center', [10, C], [10, G], [5, 'Two months after groundbreaking'], [5, 'Four months after groundbreaking'], [5, 'Six months after groundbreaking'], [65, E]),
  '14roc-miami': dupont('14-roc', [10, R], [10, C], [10, G], [10, 'At the 15th floor'], [10, T], [50, E]),
  'the-well-coconut-grove': dupont('the-well-coconut-grove', [10, R], [10, G], [10, 'When the frame starts to rise'], [10, '90 days after that'], [10, T], [50, E]),
  'cora': dupont('cora', [3, R], [17, C], [20, G], [10, T], [50, E]),
  'bungalow-east-residences': dupont('bungalow-east', [20, C], [10, G], [5, T], [65, E]),
  'w-pompano-beach-hotel-residences': dupont('w-pompano-beach-hotel-and-residences', [15, C], [15, G], [5, T], [65, E]),
  'waldorf-astoria-pompano-beach': dupont('waldorf-astoria-pompano-beach', [20, C], [10, G], [5, T], [65, E]),
  'shoma-bay': dupont('shoma-bay', [30, C], [10, 'At the amenity deck'], [10, T], [50, E]),
  'cassia-residences': dupont('cassia-residences', [10, C], [10, '60 days after contract'], [10, '120 days after contract'], [70, E]),
  'gaia-residences-hollywood': dupont('gaia-residences', [5, R], [5, '45 days later'], [10, C], [10, G], [10, T], [60, E]),
  'vista-harbor-residences-and-yacht-club': gaby('vista-harbor-residences-yacht-club', READ, [5, R], [5, C], [10, G], [10, 'When the structure is complete'], [70, E]),
  'nobe-parc-miami-beach': gaby('nobe-parc-miami-beach', 'July 20, 2026', [20, C], [10, G], [10, T], [60, E]),
  'one-twenty-brickell-signature-residences': gaby('one-twenty-brickell-signature', 'June 16, 2026', [10, C], [10, '90 days after contract'], [10, G], [10, 'One year later'], [60, E]),
  'house-of-wellness': gaby('house-of-wellness-brickell-residences-wellness-from-386900', 'March 6, 2026', [10, C], [5, 'Two months after contract'], [5, 'Four months after contract'], [5, 'Six months after contract'], [15, G], [60, E]),
  'seventeen-gables': gaby('seventeen-gables-luxury-condos-in-coral-gables-starting-at-634k', 'March 4, 2026', [10, C], [10, '90 days after contract'], [10, '180 days after contract'], [10, T], [60, E]),
  'hq-residences-miami': gaby('hq-residences-miami', 'March 4, 2026', [10, R], [10, C], [10, G], [10, 'When the podium is complete'], [10, T], [50, E]),
  'the-william-residences': gaby('the-william-residences-units-from-380k-usd-in-north-miami', 'March 5, 2026', [10, R], [10, C], [10, G], [10, T], [60, E]),
  'millux-place-miami': gaby('millux-place-condos-from-500k-us-in-brickell', 'March 5, 2026', [20, C], [10, G], [10, 'At the fourth floor'], [10, T], [50, E]),
  'seven-park': gaby('seven-park-residences-aventura-best-price-per-square-foot-in-all-of-hallandele-aventura', 'March 5, 2026', [20, C], [10, G], [10, 'At the fourth floor'], [10, T], [50, E]),
  '7200-collins': gaby('7200-collins-airbnb-legal-in-miami-beach-from-600k-usd', 'March 5, 2026', [20, C], [10, G], [10, T], [60, E]),
  'twenty-sixth-and-2nd-wynwood': gaby('twenty-sixth-2nd-wynwood-residences-photos-and-plans', 'October 17, 2026', [10, C], [10, 'Early 2026'], [10, 'Third quarter of 2026'], [10, 'Third quarter of 2027'], [60, E]),
  'continuum-club-and-residences': gaby('continuum-club-residences-floor-plans-and-photos', 'March 6, 2026', [20, C], [10, G], [10, 'When construction is complete'], [60, E]),
  'midtown-park-residences-by-proper': gaby('midtown-park-by-proper-images-and-plans', 'March 6, 2026', [20, C], [10, G], [10, 'Six months after groundbreaking'], [10, 'At the end of construction'], [50, E]),
  'palm-tree-residences-miami': gaby('palm-tree-residences-miami', 'July 19, 2026', [10, C], [10, 'Six months after contract'], [10, 'At groundbreaking, planned for April 2027'], [10, 'One year after groundbreaking'], [60, E]),
  'faena-residences-miami': gaby('faena-residences-miami-amenities-and-payment-plan', 'March 2, 2026', [5, R], [5, '45 days after contract'], [10, '120 days after contract'], [10, G], [10, 'One year after groundbreaking'], [10, 'When the structure is complete'], [50, E]),
  'delano-residences-miami': { plan: [[10, C], [10, 'January 2027'], [10, 'At groundbreaking, planned for June 2027'], [10, 'One year after groundbreaking'], [60, E]], src: 'WIRE Miami', url: 'https://delanoresidencesdowntown.com/pricing/', date: 'September 24, 2026' },
  '619-brickell-by-nobu': { plan: [[10, C], [5, '90 days after contract'], [15, 'At groundbreaking, planned for May 2027'], [10, T], [60, E]], src: 'WIRE Miami', url: 'https://619brickellav.com/pricing/', date: READ, note: 'Another broker listed 15% at contract and 15% at groundbreaking in July 2026. Both plans ask for 40% before closing.' },
  'jean-georges-miami-tropic-residences': { plan: [[10, C], [10, 'At groundbreaking, expected early 2027'], [10, '180 days after groundbreaking'], [10, 'At topping off, expected mid-2028'], [60, E]], src: 'WIRE Miami', url: 'https://miamitropicjg.com/', date: READ, note: 'Another broker listed 30% before closing in July 2026 and called it preliminary.' },
  'ora-by-casa-tua': { plan: [[10, R], [10, C], [20, G], [10, T], [50, E]], src: 'In Miami Real Estate', url: 'https://inmiamire.com/building/ora-by-casa-tua/', date: READ },
  'ombelle-residences': { plan: [[20, C], [5, 'At the amenity deck'], [5, T], [70, E]], src: 'The Alvarez Group', url: 'https://alvarezgroup.com/developments/ombelle', date: 'November 1, 2026' },
  'olara-west-palm-beach': { plan: [[20, C], [10, 'At the sixth floor'], [10, T], [60, E]], src: 'Luxury Folio', url: 'https://www.theluxuryfolio.com/developments/olara-residences-west-palm-beach/', date: 'July 9, 2026', note: 'Another broker listed 50% before closing in November 2026.' },
  'the-rider-residences': { plan: [[20, C], [10, 'During construction'], [10, 'Later in construction'], [60, E]], src: 'South Florida Agent Magazine', url: 'https://southfloridaagentmagazine.com/2024/11/04/the-rider-sales-contracts/', date: 'November 4, 2024' },
  // Added January 2, 2027, second batch. Left out: Smart Brickell (the page does not say which tower).
  'edge-house-miami': { plan: [[5, C], [5, '15 days after contract'], [10, '45 days after contract'], [10, '90 days after contract'], [10, 'At the 25th floor, expected late 2026'], [10, 'At topping off, expected late 2027'], [50, E]], src: 'the developer’s fact sheet', url: 'https://edgehousemiami.com/wp-content/uploads/2025/08/English-Fact-Sheet.pdf', date: 'August 2025' },
  'ponce-park': gaby('ponce-park-coral-gables-photos-and-payment-plan', 'March 8, 2026', [10, R], [20, C], [10, G], [10, 'When the building reaches your floor'], [50, E]),
  'the-standard-residences-brickell': gaby('the-standard-residences-photos-and-floor-plans', 'March 6, 2026', [20, C], [5, '90 days after contract'], [10, '120 days after contract'], [65, E]),
  'viceroy-residences-aventura': gaby('viceroy-residences-aventura-prices-photos-floor-plans-and-payment-plans', 'March 8, 2026', [10, R], [10, C], [10, G], [10, T], [60, E]),
  'palma-miami-beach': gaby('palma-miami-beach-payment-plan-and-photos', 'March 9, 2026', [10, R], [10, C], [10, G], [10, 'At the pool level'], [10, 'When construction is complete'], [50, E]),
  'ella-miami-beach': gaby('ella-miami-beach-images-and-amenities', 'March 9, 2026', [20, C], [20, G], [10, 'When construction is complete'], [50, E]),
  'jem-private-residences': gaby('jem-private-residences-photos-and-floor-plans', 'March 9, 2026', [10, R], [10, C], [10, G], [10, T], [60, E]),
  'the-residences-at-1428-brickell': { ...gaby('1428-brickell-plans-photos-and-videos', 'March 9, 2026', [20, C], [10, G], [10, 'When construction is complete'], [60, E]), note: 'A second broker puts the last deposit at topping off, and a third lists 50% before closing.' },
  'st-regis-residences-brickell': gaby('the-st-regis-residences-photos-and-videos', 'March 9, 2026', [20, C], [10, G], [10, 'When construction is complete'], [60, E]),
  'parkside-brickell': gaby('parkside-images-plans-and-videos', 'March 9, 2026', [20, C], [10, G], [10, 'At the fourth floor'], [10, 'When construction is complete'], [50, E]),
  'one-w12-residences': gaby('one-west-twelve-photos-and-videos', 'March 9, 2026', [10, R], [10, C], [20, 'During construction'], [60, E]),
  'baccarat-residences-miami': page('Musa Realty', 'https://www.musarealty.com/new-development/baccarat-residences', [10, C], [10, '60 days after contract'], [10, G], [10, T], [60, E]),
  'pagani-residences-miami': page('Musa Realty', 'https://www.musarealty.com/new-development/pagani-residences', [20, C], [10, G], [10, 'At the amenity deck'], [10, T], [50, E]),
  'the-residences-at-mandarin-oriental': page('Camporesi Papeo Group', 'https://camporesipapeogroup.com/developments/mandarin-oriental-brickell-key', [5, R], [5, C], [10, '90 days after contract'], [10, G], [10, T], [60, E]),
  'rivage-bal-harbour': page('Camporesi Papeo Group', 'https://camporesipapeogroup.com/developments/rivage', [20, C], [10, G], [10, T], [60, E]),
  'south-flagler-house': page('Camporesi Papeo Group', 'https://camporesipapeogroup.com/developments/south-flagler-house', [20, C], [10, G], [10, 'When the building reaches your floor'], [60, E]),
  'four-seasons-private-residences-coconut-grove': page('Santiago Ferreira, ONE Sotheby’s International Realty', 'https://ferreirare.com/developments/four-seasons-coconut-grove', [20, C], [20, G], [60, E]),
  'mandarin-oriental-residences-west-palm-beach': { ...page('Santiago Ferreira, ONE Sotheby’s International Realty', 'https://ferreirare.com/developments/mandarin-oriental', [20, C], [10, G], [70, E]), note: 'The same page lists $100,000 to reserve a home.' },
  'armani-casa-residences-pompano-beach': page('Santiago Ferreira, ONE Sotheby’s International Realty', 'https://ferreirare.com/developments/armani-casa-pompano', [5, R], [15, C], [10, G], [10, T], [60, E]),
  'mr-c-residences-west-palm-beach': page('Santiago Ferreira, ONE Sotheby’s International Realty', 'https://ferreirare.com/developments/mr-c-residences-west-palm-beach', [10, C], [10, '120 days after contract'], [10, G], [10, 'Six months after groundbreaking'], [10, T], [50, E]),
  'andare-residences-by-pininfarina': page('The Alvarez Group', 'https://alvarezgroup.com/developments/andare-residence', [15, C], [15, G], [10, T], [60, E]),
  'viceroy-residences-fort-lauderdale': page('The Alvarez Group', 'https://alvarezgroup.com/developments/viceroy-residence', [10, C], [10, '120 days after contract'], [10, G], [10, T], [60, E]),
};
/** Percent of the price paid before closing */
export const beforeClosing = (p: Plan) => 100 - p.plan[p.plan.length - 1][0];
/** Paid to sign: the reservation and contract steps together */
export const toSign = (p: Plan) => p.plan.filter(([, w]) => w === R || w === C).reduce((s, [n]) => s + n, 0);
