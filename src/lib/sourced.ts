/**
 * Prices, deposit plans and dates we have read in a published source, with where and when. The redesign shows a price
 * only when it is in this file: the starting prices stored with the listings have no source on record.
 * To add one: read the page, copy the figure as written, name the source. Never fill a gap with an estimate.
 */
import { DEPOSITS, type Plan } from './deposits';
export const CHECKED = 'December 27, 2026';
type Src = { name: string; url: string; date: string };
const CBB = 'https://www.condoblackbook.com/blog/';
export const SRC: Record<string, Src> = {
  nov: { name: 'CondoBlackBook', date: 'November 30, 2026', url: CBB + 'november-2026-miami-dade-luxury-preconstruction-condo-updates' },
  oct: { name: 'CondoBlackBook', date: 'October 16, 2026', url: CBB + 'october-2026-miami-dade-luxury-preconstruction-condo-updates' },
  sep: { name: 'CondoBlackBook', date: 'September 11, 2026', url: CBB + 'september-2026-miami-dade-luxury-preconstruction-condo-updates' },
  aug: { name: 'CondoBlackBook', date: 'August 21, 2026', url: CBB + 'august-2026-miami-dade-luxury-preconstruction-condo-updates' },
  jun: { name: 'CondoBlackBook', date: 'June 17, 2026', url: CBB + 'june-2026-miami-new-development-and-preconstruction-condo-news' },
  may: { name: 'CondoBlackBook', date: 'May 29, 2026', url: CBB + 'may-2026-miami-new-development-and-preconstruction-condo-news' },
  mar: { name: 'CondoBlackBook', date: 'April 13, 2026', url: CBB + 'march-2026-miami-new-development-and-pre-construction-condo-update' },
  jan: { name: 'CondoBlackBook', date: 'January 7, 2026', url: CBB + 'december-2025-fort-lauderdale-and-palm-beach-pre-construction-condo-news-update' },
  dec: { name: 'CondoBlackBook', date: 'December 17, 2026', url: CBB + 'december-2026-miami-dade-luxury-preconstruction-condo-updates' },
  jul: { name: 'CondoBlackBook', date: 'July 14, 2026', url: CBB + 'july-2026-miami-dade-luxury-preconstruction-condo-updates' },
  feb: { name: 'CondoBlackBook', date: 'March 16, 2026', url: CBB + 'february-2026-miami-new-development-and-pre-construction-condo-update' },
  jan26: { name: 'CondoBlackBook', date: 'February 27, 2026', url: CBB + 'january-2026-miami-new-development-and-pre-construction-condo-update' },
  dec25: { name: 'CondoBlackBook', date: 'January 12, 2026', url: CBB + 'december-2025-miami-new-development-and-pre-construction-condo-update' },
  // the same publisher, Broward and Palm Beach
  bDec: { name: 'CondoBlackBook', date: 'December 14, 2026', url: CBB + 'december-2026-broward-and-palm-beach-luxury-preconstruction-condo-updates' },
  bNov: { name: 'CondoBlackBook', date: 'November 30, 2026', url: CBB + 'november-2026-broward-and-palm-beach-luxury-preconstruction-condo-updates' },
  bSep: { name: 'CondoBlackBook', date: 'September 10, 2026', url: CBB + 'september-2026-broward-and-palm-beach-luxury-preconstruction-condo-updates' },
  bAug: { name: 'CondoBlackBook', date: 'August 13, 2026', url: CBB + 'august-2026-broward-and-palm-beach-luxury-preconstruction-condo-updates' },
  bJul: { name: 'CondoBlackBook', date: 'July 13, 2026', url: CBB + 'july-2026-broward-and-palm-beach-preconstruction-updates' },
  bJun: { name: 'CondoBlackBook', date: 'June 29, 2026', url: CBB + 'june-2026-broward-and-palm-beach-preconstruction-condo-news' },
  shore: { name: 'South Florida Agent Magazine', date: 'May 22, 2026', url: 'https://southfloridaagentmagazine.com/slideshows/related-ross-shorecrest-groundbreaking/' },
  bApr: { name: 'CondoBlackBook', date: 'May 22, 2026', url: CBB + 'april-2026-fort-lauderdale-and-palm-beach-pre-construction-condo-news' },
  bMar: { name: 'CondoBlackBook', date: 'April 15, 2026', url: CBB + 'march-2026-fort-lauderdale-and-palm-beach-pre-construction-condo-news-update' },
  bFeb: { name: 'CondoBlackBook', date: 'March 23, 2026', url: CBB + 'february-2026-fort-lauderdale-and-palm-beach-pre-construction-condo-news-update' },
  hres: { name: 'Haute Residence', date: 'December 2026', url: 'https://www.hauteresidence.com/new-developments/' },
  lux: { name: 'Miami Luxury', date: 'October 27, 2026', url: 'https://www.miami-luxury.com/miami-pre-construction-condos' },
  man: { name: 'ManhattanMiami.com', date: 'December 2026', url: 'https://www.manhattanmiami.com/fort-lauderdale-pre-construction' },
  stein: { name: 'Josh Stein Realtor', date: 'December 23, 2026', url: 'https://joshsteinrealtor.com/new-construction/' },
  steinMia: { name: 'Josh Stein Realtor', date: 'November 2, 2026', url: 'https://joshsteinrealtor.com/pre-construction/miami-pre-construction-condos-2026-pipeline/' },
  haute: { name: 'Haute Living', date: 'July 17, 2026', url: 'https://hauteliving.com/2026/07/miami-luxury-new-developments-july-2026-market-update/792612/' },
  agent: { name: 'South Florida Agent Magazine', date: 'December 17, 2026', url: 'https://southfloridaagentmagazine.com/2026/12/17/waldorf-astoria-tops-off/' },
  palma: { name: 'Commercial Observer', date: 'December 2026', url: 'https://commercialobserver.com/2026/12/lefferts-palma-miami-beach-residences/' },
  nora: { name: 'Commercial Observer', date: 'December 2026', url: 'https://commercialobserver.com/2026/12/nora-district-west-palm-beach-george-florida/' },
  broadway: { name: 'Resident', date: 'November 15, 2026', url: 'https://resident.com/real-estate/2026/11/15/ytech-75-broadway-brickell-boutique-residential-tower' },
  olin: { name: 'Fortune', date: 'December 1, 2026', url: 'https://fortune.com/2026/12/01/olin-palm-beach-first-new-condos-20-years-billionaire-vlad-doronin-aman/' },
  vistaG: { name: 'Gaby Fruch Team', date: 'read January 2, 2027', url: 'https://gabyfruchteam.com/en/preconstruction/vista-harbor-residences-yacht-club/' },
  loftyC: { name: 'Construction Owners', date: 'June 25, 2026', url: 'https://www.constructionowners.com/ca/press-release/newgard-group-and-two-roads-development-mark-major-construction-milestone-at-one-brickell-riverfront' },
  mann: { name: 'Mann Report', date: 'November 23, 2026', url: 'https://www.mannpublications.com/mannreport/2026/11/23/glass-house-boca-raton-celebrates-topping-off-marking-major-construction-milestone-in-downtown-boca-raton/' },
  rivaT: { name: 'Traded', date: 'August 5, 2025', url: 'https://traded.co/blog/fort-lauderdale-s-yacht-branded-riva-residenze-converts-to-contract/' },
  tula: { name: 'Resident', date: 'April 5, 2025', url: 'https://resident.com/real-estate-news/2025/04/05/tula-residences-launches-sales-in-north-bay-village-marking-a-defining-moment-for-south-floridas-waterfront-real-estate' },
};
export type Sourced = {
  /** Lowest starting price as a number, for sorting and sums */ from?: number;
  /** The price in the source's own words when it is not an exact figure */ words?: string;
  /** What the price covers */ note?: string;
  src?: keyof typeof SRC;
  types?: [string, number][];
  /** From deposits.ts */ deposits?: Plan;
  /** Dated steps: [when, what] */ steps?: [string, string][];
};
const D = 'https://realestate.dupontregistry.com/new-development/';
const broke = (when: string): [string, string] => [when, 'Construction begins.'];
const top = (when: string): [string, string] => [when, 'The tower reaches its full height.'];
const due = (when: string): [string, string] => [when, 'Completion is expected.'];
export const FACTS: Record<string, Sourced> = {
  '75-broadway': { from: 3000000, src: 'broadway', steps: [['November 2026', 'Sales open.'], due('Late 2029')] },
  'alchemy-wynwood-residences': { from: 515000, src: 'dec' },
  'olin-palm-beach': { from: 15000000, src: 'olin', steps: [['Fall 2026', 'Demolition of the old buildings is finished.'], ['December 2026', 'Sales open.']] },
  'tula-residences': { from: 1995000, src: 'tula', types: [['Two bedrooms', 1995000], ['Three bedrooms', 2995000], ['Five-bedroom penthouse', 5995000]],
    steps: [['2015', 'Pacific & Orient Properties buys the site for $8.3 million.'], ['2018', 'The city gives its first approvals.'], ['2023', 'Construction starts, then stalls in December.'], ['Spring 2025', 'Bayshore Grove Capital takes over. Work resumes and sales launch.'], ['December 2025', 'S3 Capital lends $67 million to finish the tower.'], ['October 2026', 'The 21-story tower reaches its full height.'], ['Q3 2027', 'Completion is expected.']] },
  'lilli-miami-edgewater': { from: 1650000, src: 'nov', steps: [['May 2026', 'Sales launch.'], ['July 2026', 'The city’s Urban Development Review Board approves the design.'], ['2027', 'Construction is planned to begin.'], due('2030')] },
  'the-residences-at-mandarin-oriental': { from: 7000000, note: 'South Tower private residences', src: 'nov', steps: [['April 2026', 'The former hotel on the site is demolished.'], broke('October 2026'), due('2030')] },
  'mandarin-oriental-north-tower': { from: 4000000, note: 'North Tower condo-hotel homes', src: 'nov', steps: [['April 2026', 'The former hotel on the site is demolished.'], broke('October 2026'), due('2030')] },
  'faena-residences-miami': { from: 6900000, note: 'remaining homes', src: 'dec', steps: [['October 2026', 'An $817 million construction loan closes.'], broke('November 2026'), due('Early 2030')] },
  'the-st-regis-residences-sunny-isles': { from: 5000000, src: 'nov', steps: [['August 2023', 'Construction of the South Tower begins.'], ['Late 2026', 'Construction of the North Tower is planned to begin.'], ['2028', 'The South Tower is expected to finish.'], ['2029', 'The North Tower is expected to finish.']] },
  'twenty-nine-indian-creek': { from: 1500000, src: 'nov', steps: [broke('November 2025'), ['November 2026', 'About a quarter of the work is done.'], due('2027')] },
  'ocean-terrace-residences': { from: 6000000, words: 'Over $6 million', src: 'nov', steps: [due('2029')] },
  'raffles-residences-coconut-grove': { from: 4500000, src: 'nov' },
  'seventeen-gables': { from: 635000, words: 'Mid-$600,000s', src: 'oct', steps: [broke('May 2026'), due('Q1 2028')] },
  'cipriani-residences-miami': { from: 1800000, src: 'oct', steps: [broke('February 2024'), top('July 2026'), due('Summer 2027')] },
  'the-rider-residences': { from: 550000, words: 'Around $550,000', src: 'oct', steps: [broke('February 2025'), top('September 2026'), due('Second half of 2027')] },
  'the-lincoln-coconut-grove': { from: 1500000, src: 'oct', steps: [broke('June 2026'), ['September 2026', 'A $58 million construction loan closes.'], due('Late 2028')] },
  'edge-house-miami': { from: 550000, words: 'The $550,000s', src: 'oct', steps: [broke('March 2025'), ['August 2026', 'The foundation is complete.'], due('Late 2028')] },
  'rivage-bal-harbour': { from: 10000000, note: 'remaining homes', src: 'aug', steps: [broke('September 2024'), due('Late 2027')] },
  'kempinski-residences-miami': { from: 3700000, src: 'aug', steps: [['July 2026', 'The sales gallery opens.'], ['February 2027', 'Construction is planned to begin.'], due('Q4 2029')] },
  '619-brickell-by-nobu': { from: 3000000, src: 'aug', steps: [['July 2026', 'The city’s Urban Development Review Board approves the design.'], ['2027', 'Construction is planned to begin.'], due('2030')] },
  '7200-collins': { from: 600000, src: 'aug', steps: [broke('March 2026'), due('Late 2027')] },
  'ziggurat': { from: 3500000, src: 'aug', steps: [broke('February 2026'), due('Early 2028')] },
  'four-seasons-private-residences-coconut-grove': { from: 6000000, words: 'Just under $6 million', src: 'aug', steps: [broke('November 2025'), due('Mid-2028')] },
  'twenty-sixth-and-2nd-wynwood': { from: 500000, src: 'aug', steps: [broke('May 2026'), ['July 2026', 'The foundation is complete.'], ['December 2026', 'The eight-story building reaches its full height.'], due('Q2 2028')] },
  'ponce-park': { from: 3100000, src: 'aug', steps: [broke('December 2025'), due('Early 2028')] },
  'the-william-residences': { from: 450000, words: 'Mid-$400,000s', src: 'aug', steps: [['2025', 'Sales launch.'], ['Early 2027', 'Construction is planned to begin.'], due('2029')] },
  'miami-design-residences': { from: 1800000, src: 'aug', steps: [['April 2026', 'Sales launch.'], ['2027', 'Construction is planned to begin.'], due('2030')] },
  'cove-miami': { from: 795000, src: 'aug', steps: [broke('March 2026'), due('2028')] },
  'nobe-parc-miami-beach': { from: 570000, src: 'jun', steps: [due('Late 2028')] },
  'palm-tree-residences-miami': { from: 500000, note: 'expected at launch', src: 'jun', steps: [['April 2027', 'Construction is planned to begin.'], due('2030')] },
  'villa-miami': { from: 5500000, src: 'jun', steps: [broke('December 2024'), ['June 2026', 'The tower reaches its 37th floor.'], top('October 2026'), due('Late 2027')] },
  'pagani-residences-miami': { from: 3900000, src: 'jun', steps: [broke('May 2026'), due('Winter 2028')] },
  'duos-wynwood': { from: 500000, words: 'The $500,000s', src: 'may', steps: [due('2028')] },
  'opus-coconut-grove': { from: 2800000, src: 'may', steps: [broke('April 2026'), due('2027')] },
  'cora': { from: 900000, words: 'The $900,000s', src: 'may', steps: [broke('April 2026'), due('2028')] },
  'parkside-brickell': { from: 400000, words: 'Low $400,000s', src: 'may', steps: [broke('April 2026'), due('Q2 2028')] },
  'jem-private-residences': { from: 600000, src: 'may', steps: [broke('April 2024'), due('Q4 2027')] },
  'colette-residences': { from: 3300000, src: 'may', steps: [due('2028')] },
  'casa-cipriani-miami-beach': { from: 25000000, src: 'may' },
  'continuum-club-and-residences': { from: 1000000, words: 'Just under $1 million', src: 'may', steps: [broke('April 2025'), ['July 2028', 'The first tower is expected to finish.']] },
  'midtown-park-residences-by-proper': { from: 600000, words: 'Low $600,000s', src: 'dec', steps: [due('2029')] },
  'the-perigon': { from: 12550000, src: 'mar', steps: [broke('April 2024'), top('March 2026'), due('2027')] },
  'ella-miami-beach': { from: 600000, src: 'mar', steps: [broke('February 2025'), due('Early 2027')] },
  'baccarat-residences-miami': { from: 1100000, src: 'mar', steps: [broke('October 2023'), ['March 2026', 'The tower reaches its 40th floor.'], ['December 2026', 'The tower tops out at 848 feet.'], due('2028')] },
  'okan-tower': { from: 750000, note: 'condo-hotel suites; condos from $3.6 million', src: 'mar', types: [['Condo-hotel suite', 750000], ['Condo', 3600000]], steps: [broke('June 2022'), ['March 2026', 'The tower nears its 50th floor.'], due('2027')] },
  'bay-harbor-towers': { from: 4500000, src: 'mar', steps: [broke('September 2024'), top('December 2025')] },
  'surf-row-residences': { from: 1400000, src: 'mar', steps: [broke('November 2025'), due('2027')] },
  'the-residences-at-six-fisher-island': { from: 15000000, src: 'haute' },
  'rosewood-residences-hillsboro-beach': { from: 5950000, src: 'haute', steps: [due('2027')] },
  'st-regis-residences-brickell': { from: 5000000, src: 'haute', steps: [due('2027')] },
  'mr-c-residences-west-palm-beach': { from: 1400000, src: 'haute', steps: [due('2027')] },
  'bentley-residences-sunny-isles': { from: 5800000, src: 'haute', steps: [due('2028')] },
  'the-ritz-carlton-residences-west-palm-beach': { from: 3000000, src: 'haute', steps: [due('2028')] },
  'ritz-carlton-residences-south-beach': { from: 4250000, src: 'haute', steps: [due('2028')] },
  'the-well-coconut-grove': { from: 1500000, src: 'haute', steps: [due('2028')] },
  'jean-georges-miami-tropic-residences': { from: 1100000, src: 'haute', steps: [due('2028')] },
  'the-ritz-carlton-residences-fort-lauderdale-beach': { from: 2500000, src: 'haute', steps: [due('2029')] },
  'mandarin-oriental-residences-west-palm-beach': { from: 3500000, src: 'haute' },
  'banyan-tree-residences-west-palm-beach': { from: 1800000, src: 'haute', steps: [due('2029')] },
  'olara-west-palm-beach': { from: 1700000, src: 'jan', steps: [broke('August 2024'), ['March 2025', 'A $380 million construction loan closes.'], due('2028')] },
  'sage-intracoastal-residences': { from: 2700000, words: 'High $2 millions', src: 'jan', steps: [broke('November 2025'), due('Q3 2027')] },
  'waldorf-astoria-residences-miami': { from: 3000000, note: 'remaining homes', src: 'agent', steps: [['December 2026', 'The tower tops out at 1,049 feet.'], due('2028')] },
  'palma-miami-beach': { from: 650000, words: 'About $650,000', src: 'palma', steps: [['December 2026', 'A $60 million construction loan is reported, with 85% of homes sold.']] },
  'nora-house': { from: 2000000, words: 'Around $2 million', src: 'nora' },
  // Added December 27, 2026. Left out because published prices disagree: 888 Brickell, South Flagler House, Edgeworth, Shore Club,
  // Lofty, E11EVEN Beyond, Sixth & Rio, 42 Pine, Ritz-Carlton Pompano Beach.
  '14roc-miami': { from: 590000, src: 'dec' },
  'edition-residences-edgewater': { from: 3700000, src: 'dec' },
  'ora-by-casa-tua': { from: 900000, src: 'dec' },
  'alhambra-parc': { from: 1100000, src: 'jul' },
  'frida-kahlo-wynwood-residences': { from: 522000, src: 'jul' },
  'the-delmore-surfside': { from: 15000000, src: 'feb' },
  'house-of-wellness': { from: 390000, src: 'feb' },
  'hq-residences-miami': { from: 850000, src: 'feb' },
  'ocean-house-surfside': { from: 5100000, note: 'homes other than the penthouses', src: 'jan26' },
  '9900-west': { from: 3200000, note: 'remaining homes', src: 'dec25' },
  'avenia-aventura-by-fendi-casa': { from: 5000000, src: 'dec25' },
  'seven-park': { from: 375000, src: 'bDec' },
  'viceroy-residences-fort-lauderdale': { from: 700000, src: 'bDec' },
  'onix-delray-beach': { from: 1500000, words: 'About $1.5 million', src: 'bNov' },
  'the-st-regis-resort-residences-bahia-mar': { from: 3000000, note: 'resort residences; private residences from $4.9 million', src: 'bNov' },
  'oasis-hallandale-east-tower': { from: 750000, src: 'bSep' },
  'ombelle-residences': { from: 500000, words: 'The $500,000s', src: 'bSep' },
  'the-berkeley-west-palm-beach': { from: 2500000, src: 'bAug' },
  'icon-beach-residences': { from: 825000, src: 'bJul' },
  'residences-at-the-boca-raton': { from: 5000000, src: 'bJun' },
  'sereno-fort-lauderdale': { from: 1400000, src: 'bJun' },
  'shorecrest-west-palm-beach': { from: 3500000, src: 'shore' },
  'the-residences-at-shell-bay': { from: 2000000, src: 'bMar' },
  'glass-house-boca-raton': { from: 3800000, note: 'three- and four-bedroom homes still for sale', src: 'mann' },
  'gaia-residences-hollywood': { from: 400000, words: 'The $400,000s', src: 'bFeb' },
  'delano-residences-miami': { from: 758900, src: 'hres' },
  'the-residences-at-1428-brickell': { from: 3800000, src: 'hres' },
  'waldorf-astoria-pompano-beach': { from: 2750000, src: 'hres' },
  'w-pompano-beach-hotel-residences': { from: 840000, words: 'About $840,000', src: 'hres' },
  'andare-residences-by-pininfarina': { from: 2216900, src: 'man' },
  'armani-casa-residences-pompano-beach': { from: 5000000, src: 'man' },
  'visions-at-brickell-station': { from: 495000, src: 'stein' },
  'vista-harbor-residences-and-yacht-club': { from: 590000, note: 'a studio', src: 'vistaG' },
  'lofty-brickell': { from: 2400000, note: 'penthouses, the only homes left from the developers', src: 'loftyC', steps: [['January 2026', 'The tower tops out.'], ['June 2026', 'The crown is added, bringing it to its full height.'], due('August 2027')] },
  'riva-residenze': { from: 3500000, src: 'rivaT' },
  'the-links-estates': { from: 34000000, src: 'stein' },
  'origin-residences': { from: 1200000, src: 'stein' },
  'shoma-bay': { from: 400000, words: 'The $400,000s', src: 'stein' },
  '72-carlyle-miami-beach': { from: 1800000, src: 'steinMia' },
  'mercedes-benz-places-miami': { from: 750000, note: 'as given at launch', src: 'lux' },
  'elle-residences-miami': { from: 600000, note: 'as given at launch', src: 'lux' },
  'anantara-miami-resort-residences': { from: 1800000, note: 'as given at launch', src: 'lux' },
  'atelier-residences-miami': { from: 416300, note: 'as given at launch', src: 'lux' },
  'the-cloud-one-hotel-and-residences': { from: 490900, note: 'as given at launch', src: 'lux' },
  'domus-brickell-center': { from: 520000, note: 'as given at launch', src: 'lux' },
  'hub-miami': { from: 510000, note: 'as given at launch', src: 'lux' },
  'melia-residences-miami': { from: 501230, note: 'as given at launch', src: 'lux' },
  'one-twenty-brickell-residences': { from: 750000, note: 'as given at launch', src: 'lux' },
  'one-twenty-brickell-signature-residences': { from: 650000, note: 'as given at launch', src: 'lux' },
  'one-w12-residences': { from: 420000, note: 'as given at launch', src: 'lux' },
  '38-west-eleventh-residences': { from: 510000, note: 'as given at launch', src: 'lux' },
  'season-one-brickell': { from: 600000, note: 'as given at launch', src: 'lux' },
  'smart-brickell-ii': { from: 612900, note: 'as given at launch', src: 'lux' },
  'smart-brickell-iii': { from: 721860, note: 'as given at launch', src: 'lux' },
  'the-standard-residences-brickell': { from: 600000, note: 'as given at launch', src: 'lux' },
  'woma-wynwood': { from: 444000, note: 'as given at launch', src: 'lux' },
};

for (const [slug, d] of Object.entries(DEPOSITS)) FACTS[slug] = { ...FACTS[slug], deposits: d };

const money = (n: number) => (n >= 1e6 ? `$${+(n / 1e6).toFixed(3)} million` : `$${n.toLocaleString('en-US')}`);
/** "From $1.8 million", or the source's own words */
export function fromPrice(slug: string): string | null { const f = FACTS[slug]; return f?.from ? (f.words || `From ${money(f.from)}`) : null; }

/** A listing row with its stored prices replaced by the sourced one, or none */
export function honest<T>(p: T): T {
  if (!p) return p;
  const r = p as any, f = r.status === 'COMPLETED' ? undefined : FACTS[r.slug];
  return { ...r, ...('priceMin' in r && { priceMin: f?.from ?? null }), ...('priceMax' in r && { priceMax: null }), ...('pricePerSqft' in r && { pricePerSqft: null }) };
}
export const honestAll = <T,>(rows: T[] | null | undefined): T[] => (rows || []).map(honest);

const sentences = (t: string, bad: RegExp) => t.split(/(\n+)/).map((l) => (/^\n+$/.test(l) ? l : l.split(/(?<=[.!?])\s+(?=[“"'A-Z0-9])/).filter((s) => !bad.test(s)).join(' '))).join('').replace(/\n{3,}/g, '\n\n').trim();
/** Leaves out sentences that quote a price: they were written from figures without a source */
export const withoutPrices = (t: string | null | undefined) => (t ? sentences(t, /\$\s?\d/) : t || '');
/** Fair housing: a place is described by what is there, never by who lives there, who it suits, its schools or its safety */
const PEOPLE = /famil(?!iar)|young professional|professionals|retiree|senior|affluent|net-worth|appeals to|attract(s|ing) (a|young|famil)|demographic|clientele|Little Moscow|Russian|multicultural|diverse|houses of worship|exclusiv|police|safety|top-rated school|highly-rated|private schools|\bK-8\b|sense of community|\$\s?[\d.,]+\+? (to|per)/i;
export const placeOnly = (t: string | null | undefined) => (t ? sentences(t, PEOPLE) : t || '');
