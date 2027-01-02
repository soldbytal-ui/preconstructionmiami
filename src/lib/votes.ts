/**
 * City decisions on large South Florida projects: what is still to be voted on, and what was decided lately.
 * Every line needs a source that was read. `date` only when an official calendar or agenda gives the day; otherwise `when` says so in words.
 * A dated line drops off the page by itself once the day has passed: then find the result and move it to DECIDED.
 */
export const VOTES_CHECKED = 'January 2, 2027';
export type Source = { name: string; date: string; url: string };
export type Vote = { name: string; href?: string; area: string; who: string; date?: string; when: string; what: string; src: Source[] };
export type Decision = { name: string; href?: string; area: string; date: string; who: string; result: string; src: Source[] };

const haute = (date: string, path: string): Source => ({ name: 'Haute Residence', date, url: `https://www.hauteresidence.com/news/${path}/` });
const ziegel: Source = { name: 'Ziegelbaum Group, citing city records', date: 'December 2026', url: 'https://ziegelbaumgroup.com/fort-lauderdale-development-tracker/' };
const fall = haute('read January 2, 2027', 'south-florida-luxury-condo-projects-approved-this-fall-by-approval-date');

export const VOTES: Vote[] = [
  {
    name: 'Homes on two school sites', href: '/news/miami-dade-schools-housing-little-river-north-bay-village', area: 'Little River and North Bay Village', who: 'Miami-Dade School Board',
    date: '2027-01-13', when: 'January 13', what: 'Whether to start talks on 99-year leases for 338 homes in Little River and 840 in North Bay Village. District staff back only the first.',
    src: [{ name: 'Miami Herald via Yahoo News', date: 'December 29, 2026', url: 'https://www.yahoo.com/news/us/articles/developers-offer-millions-lease-redevelop-102500032.html' }],
  },
  {
    name: 'The Raleigh', href: '/properties/raleigh-at-rosewood-residences', area: 'Miami Beach', who: 'Miami Beach City Commission',
    date: '2027-02-03', when: 'February 3, the first commission meeting of 2027', what: 'Final vote on a rule change that would allow a larger building. It passed a first vote in October. In December the final vote was moved to the first meeting of 2027. The historic preservation board must also approve the design.',
    src: [haute('December 11, 2026', 'miami-beach-hotels-giving-way-to-condos-by-residence-count'), { name: 'City of Miami Beach, meeting dates', date: 'read January 2, 2027', url: 'https://www.miamibeachfl.gov/city-hall/city-clerk/city-commission-meeting-dates/' }],
  },
  {
    name: 'The Stanton Residences', href: '/construction/the-stanton-residences-161-ocean-drive', area: 'South Beach, 161 Ocean Drive', who: 'Miami Beach Historic Preservation Board',
    date: '2027-02-09', when: 'Expected February 9. It is on the January 12 agenda, where city staff recommend moving it.', what: 'Whether to let Key International replace the 10-story Stanton hotel with 27 condos. In December the board asked for clearer plans.',
    src: [{ name: 'Miami Beach Agendas', date: 'January 12, 2027 agenda', url: 'https://miamibeachagenda.com/hpb/january/12/2027' }, { name: 'Bisnow', date: 'December 15, 2026', url: 'https://www.bisnow.com/news/south-florida/hotel/miami-beach-key-international-stanton-hotel-condos' }],
  },
  {
    name: 'Taller buildings on Aragon Avenue', area: 'Coral Gables', who: 'Coral Gables City Commission', when: 'Second vote, no date set',
    what: 'Raising the height limit on the south side of the 300 block from 97 to 190.5 feet. The first vote, on December 15, was 5-0. No building has been proposed.',
    src: [{ name: 'Coral Gables Today', date: 'December 18, 2026', url: 'https://coralgablestoday.com/coral-gables-aragon-avenue-taller-buildings/' }],
  },
  {
    name: 'B Residences Miami', href: '/construction/b-residences-miami-brickell', area: 'Brickell, 11 SW 7th Street', who: 'City of Miami planning director', when: 'No date given',
    what: 'The final design decision on a 369-home tower. The city’s design review board backed it 5-0 on November 18, but that vote is only advice.',
    src: [fall, { name: 'Echo Fine Properties', date: 'December 2, 2026', url: 'https://www.echofineproperties.com/b-residences-miami-breitling-branded-tower-proposed-for-brickell/' }],
  },
  {
    name: '49-story tower at The Wharf', href: '/news/las-olas-riverfront-49-story-tower-wharf-fort-lauderdale', area: 'Fort Lauderdale, 20 W Las Olas Boulevard', who: 'Fort Lauderdale City Commission', when: 'No date given',
    what: 'City departments sent their comments on the plan on December 22. The commission makes the final decision.', src: [ziegel],
  },
  {
    name: 'The St. Regis, Bahia Mar', href: '/properties/the-st-regis-resort-residences-bahia-mar', area: 'Fort Lauderdale', who: 'City of Fort Lauderdale', when: 'In review, no date given',
    what: 'A change to the plan already approved for the site.', src: [ziegel],
  },
  {
    name: '9301 East Bay Harbor Drive', href: '/properties/9301-east-bay-harbor-drive', area: 'Bay Harbor Islands', who: 'Town of Bay Harbor Islands', when: 'No date given',
    what: 'A public hearing and a design review. The town’s review committee approved the site plan with conditions in September.',
    src: [{ name: 'Citizen Portal', date: 'September 10, 2026', url: 'https://citizenportal.ai/articles/10523021/Florida/Miami-Dade-County/Bay-Harbor-Islands/DRC-approves-32unit-East-Bay-Harbor-Drive-development-with-staff-conditions' }],
  },
  {
    name: '36-story tower at the Mondrian', href: '/news/mondrian-south-beach-36-story-tower-proposal', area: 'South Beach, 1100 West Avenue', who: 'City of Miami Beach', when: 'Filed December 29, no date given',
    what: 'An early application under the state’s Live Local housing law. The city has not approved it.',
    src: [{ name: 'Florida YIMBY', date: 'December 2026', url: 'https://floridayimby.com/2026/12/36-story-tower-proposed-to-replace-mondrian-south-beach-at-1100-west-avenue-in-miami-beach.html' }],
  },
];

export const DECIDED: Decision[] = [
  { name: 'Miami Seaquarium site', href: '/news/virginia-key-seaquarium-lease-signed', area: 'Virginia Key', date: '2026-12-08', who: 'Miami-Dade County Commission', result: 'New 99-year lease approved, 9-2. A lawsuit is pending.', src: [{ name: 'NBC 6 Miami', date: 'December 8, 2026', url: 'https://www.nbcmiami.com/news/local/miami-dade-approves-99-year-lease-to-redevelop-former-miami-seaquarium/3897818/' }] },
  { name: 'Midtown Park', href: '/properties/midtown-park-residences-by-proper', area: 'Midtown Miami', date: '2026-11-19', who: 'Miami City Commission', result: 'Approved.', src: [fall] },
  { name: '619 Brickell by Nobu', href: '/properties/619-brickell-by-nobu', area: 'Brickell', date: '2026-11-03', who: 'Miami historic preservation board', result: 'Protected area around the church made smaller, 6-1, after a court ordered a new hearing. Neighbors had 60 days to appeal; we have found no report of one.', src: [{ name: 'Miami Herald via Yahoo News', date: 'November 7, 2026', url: 'https://www.yahoo.com/news/us/articles/luxury-condos-clear-historic-church-100500702.html' }] },
  { name: 'Mr. C Residences Boca Raton', href: '/construction/mr-c-residences-boca-raton', area: 'Boca Raton, 14 SE 4th Street', date: '2026-10-26', who: 'Boca Raton City Council', result: '12 stories and 133 condos approved.', src: [{ name: 'The Coastal Star', date: 'November 4, 2026', url: 'https://thecoastalstar.com/profiles/blogs/boca-raton-12-story-mr-c-condo-building-gets-green-light' }] },
  { name: 'Portofino Hollywood', href: '/construction/portofino-hollywood', area: 'Hollywood', date: '2026-10-07', who: 'Hollywood City Commission', result: 'Height and site plan approved 6-1, and the lease of city land 5-2.', src: [fall] },
];

/** Dated first, soonest at the top; then the ones without a date. Passed dates are left out. `today` is YYYY-MM-DD in Miami. */
export function upcomingVotes(today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' })) {
  const dated = VOTES.filter((v) => v.date && v.date >= today).sort((a, b) => a.date!.localeCompare(b.date!));
  return [...dated, ...VOTES.filter((v) => !v.date)];
}
