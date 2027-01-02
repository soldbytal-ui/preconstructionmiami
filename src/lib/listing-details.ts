/**
 * What a listing's homes and building are like, read in a published source and written in our own words. Shown on the listing with
 * the source and its date, and used by the chat. To add one: read the page, keep to what it says, name it. Never fill a gap with a guess,
 * describe the place and never who lives there. A price here carries its month in the sentence.
 */
export type Detail = { /** For the facts table, as published */ sizes?: string; text: string[]; src: { name: string; date: string; url: string }[] };
const R = 'https://resident.com/';
export const DETAILS: Record<string, Detail> = {
  'una-residences': {
    sizes: '1,100 to 4,786 sq ft; penthouses about 7,089 sq ft',
    text: [
      'The City of Miami issued the tower’s temporary certificate of occupancy in February 2026, and closings followed. The developers called it Brickell’s first new waterfront residential building in more than a decade. Over 90% of the homes were sold by then; the remaining ones were priced from $6.2 million to $10.8 million at that time.',
      'Homes have two to five bedrooms and run from about 1,100 to 4,786 square feet. Two three-level penthouses sit at the top, each with about 7,089 square feet inside, another 2,871 square feet of terrace and rooftop, two private pools, a summer kitchen, a sauna and a steam room. They were priced at $17.75 million each.',
      'Shared spaces include three pools, a children’s splash pad and playroom, a media lounge, a spa with steam room, and a fitness center with yoga and training areas. A house car runs daily.',
    ],
    src: [{ name: 'Cain International', date: 'February 27, 2026', url: 'https://cainint.com/news-and-insights/oko-group-and-cain-achieve-delivery-milestone-at-una-residences-in-miamis-brickell-district/' }, { name: 'Florida YIMBY', date: 'February 26, 2026', url: 'https://floridayimby.com/?p=38347' }],
  },
  'vita-at-grove-isle': {
    text: [
      'Vita is three curved buildings, named Mare, Luce and Sole, that follow the shoreline of Grove Isle, a gated 20-acre private island reached by its own bridge from Coconut Grove. Sales and construction both began in 2023. By December 2025 the building had its temporary certificate of occupancy, closings had begun and most homes were sold; what was left started at $6.5 million.',
      'Each home has a private elevator foyer, ceilings of at least 10 feet, an Italian kitchen with concealed Miele appliances, and built-in controls for light, climate and air and water filtering. Twelve homes are two-story penthouses with 11-foot ceilings and a private roof terrace that has a full-size pool and a summer kitchen.',
      'CallisonRTKL designed the project with S&E Architects as local architect. Brothers Carlo and Paolo Colombo of A++ Architecture worked on the interiors. The island’s racquet and yacht club has its own pool, bar and lit tennis courts, and an Italian restaurant, La Sponda, was announced for 2026.',
    ],
    src: [{ name: 'CMC Group, in Resident', date: 'December 25, 2025', url: R + 'press-releases/2025/12/25/ugo-colombos-cmc-group-completes-vita-at-grove-isle-in-miamis-coconut-grove-neighborhood' }],
  },
  '42-pine': {
    sizes: 'About 783 to 1,881 sq ft inside, by floor plan',
    text: [
      '42 Pine reached its full height in June 2023, when completion was planned for early 2024. It has taken longer: The Real Deal described it as nearly completed in July 2025, and as of late September 2026 no completion announcement had been found. Ask for the current closing date before you plan around it.',
      'The eight-story building has 50 homes, eight of them penthouses. The published floor plans run from about 783 to 1,881 square feet inside, plus terraces.',
      'The roof has a 52-foot pool with cabanas, a heated spa pool, a lawn for yoga, two summer kitchens and a lounge. Inside are a fitness center, spa room, club room, media lounge, children’s game room, and bicycle and stroller storage, with a doorman and valet.',
    ],
    src: [{ name: 'CondoBlackBook', date: 'read December 28, 2026', url: 'https://www.condoblackbook.com/south-beach/42-pine/' }, { name: 'Josh Stein Realtor', date: 'September 25, 2026', url: 'https://joshsteinrealtor.com/new-construction/42-pine/' }],
  },
  ziggurat: {
    sizes: '1,254 to over 5,000 sq ft',
    text: [
      'Ziggurat covers 1.7 acres at Grand Avenue, Matilda Street and Florida Avenue. The 18 condos are in their own three-story building; beside it is a five-story office building of 100,000 square feet, with about 45,000 square feet of shops and restaurants on the ground floor. Walkways lead through to a planted courtyard, and a rooftop restaurant and lounge looks toward Biscayne Bay.',
      'Homes run from 1,254 to more than 5,000 square feet and overlook Kirk Munroe Park, which the developer and the City of Miami plan to renovate. Prices were announced at $3.5 million to $15 million in December 2025.',
      'Allen Morris Company closed a $138.5 million construction loan in December 2025 from BDT & MSD Partners and BHI, the U.S. arm of Bank Hapoalim. The Espinosa family, whose laundry has been on the site since 1961, is a partner in the project.',
    ],
    src: [{ name: 'Allen Morris Company, in Resident', date: 'December 6, 2025', url: R + 'press-releases/2025/12/06/allen-morris-co-secures-1385m-loan-for-landmark-ziggurat-development-in-coconut-grove' }],
  },
  'gaia-residences-hollywood': {
    sizes: '564 to 1,300 sq ft',
    text: [
      'Gaia is planned across the street from the Hollywood Beach Golf Club, which is going through a $15 million renovation. Homes run from studios to three bedrooms, 564 to 1,300 square feet, and can be bought furnished by RH. CFE Architects designed the tower and ID & Design International the interiors. Sales opened in September 2025.',
      'About 72,000 square feet is set aside for shared spaces: a gym with indoor and outdoor areas and studios for yoga, barre and Pilates; a spa with steam rooms, saunas, plunge pools and treatment rooms; a sky lounge with a heated spa pool; and terraces with cabanas, grills and hammock gardens. There are co-working areas, meeting rooms and call booths by the lobby.',
      'The developer says golf club membership and a beach area for residents are included. Ask for both in writing, with the terms and how long they last.',
    ],
    src: [{ name: 'Community Newspapers', date: 'September 18, 2025', url: 'https://communitynewspapers.com/broward/alta-developers-introduces-gaia-residences-hollywoods-newest-luxury-condominium-a-wellness-sanctuary-offering-panoramic-views-unparalleled-amenities-spanning-roughly-2-acres' }],
  },
  'nora-house': {
    sizes: 'About 1,500 to over 2,900 sq ft',
    text: [
      'Nora House is the first building of homes for sale in the Nora District, a new walkable neighborhood of shops and restaurants in West Palm Beach. Homes have two to four bedrooms and about 1,500 to more than 2,900 square feet under air; some on the fourth floor reach 6,700 square feet with their terraces. About 18,900 square feet at street level is for shops.',
      'The fourth floor has a planted courtyard with a lap pool, a spa pool, grills and six guest suites. The roof has a second pool, an outdoor bar, a fire pit, a yoga lawn and two pickleball courts, with a gym, a spa, a two-lane bowling alley, a golf simulator and a games lounge indoors.',
      'Swedroe Architecture designed the building and Lillian Wu Studio the interiors. The Ronto Group is building it with NDT Development, Place Projects and Wheelock Street Capital, and expects to break ground in mid-2027.',
    ],
    src: [{ name: 'The Ronto Group, in Resident', date: 'March 28, 2026', url: R + 'press-releases/2026/03/28/the-ronto-group-launches-sales-for-nora-house-marking-the-first-residential-launch-within-the-nora-district' }],
  },
  'mandarin-oriental-residences-west-palm-beach': {
    text: [
      'This is Mandarin Oriental’s first South Florida building with homes only and no hotel. Moshe Safdie’s firm, Safdie Architects, designed the tower on the Intracoastal Waterway, Studio Munge the interiors and ENEA the landscape.',
      'Homes have two to four bedrooms, each with private elevator access and a balcony that wraps round the corner toward the water. Two multi-level villas and a full-floor penthouse complete the 87.',
      'The roof has a pool, cabanas, a lounge, a spa and a fitness center. At ground level are a second pool with a bar, a sandy area by the water, a garden lounge and a pickleball court.',
      'In November 2026 the developer, Great Gulf, was reported to have paused its pre-sales and dropped the sales gallery planned on the site. Private presentations were said to continue, and no restart date was given. The 2031 completion date was announced before the pause. If you want a home here, ask in writing whether contracts are being signed and how any deposit is held.',
    ],
    src: [{ name: 'Discover South Florida', date: 'November 24, 2026', url: 'https://www.discoversouthflorida.com/blog/why-mandarin-oriental-west-palm-beach-paused-pre-sales' }, { name: 'Great Gulf, in Resident', date: 'March 7, 2026', url: R + 'press-releases/2026/03/07/mandarin-oriental-unveils-first-standalone-residences-in-south-florida-with-great-gulf' }],
  },
  'raffles-residences-coconut-grove': {
    text: [
      'Raffles, the hotel brand that began in Singapore in 1887, announced this building in October 2026. It is the first anywhere to carry the Raffles name as homes alone, without a hotel. Mast Capital is developing it with BH Group on South Bayshore Drive.',
      'The 35 homes have two to four and a half bedrooms, with a small number of penthouses on top. Brandon Haw, the architect, spent 26 years at Foster + Partners before opening his own practice in 2014.',
      'Owners get the Accor group’s ownership benefits: Elite status in its loyalty program and preferred rates at more than 5,800 hotels. Home sizes and the full list of shared spaces have not been published yet.',
    ],
    src: [{ name: 'Resident', date: 'November 2, 2026', url: R + 'real-estate-news/2026/11/02/raffles-chooses-coconut-grove-for-its-first-standalone-branded-residences' }],
  },
  'edgeworth-west-palm-beach': {
    text: [
      'Edgeworth is two curved towers of 28 stories each, designed by Kohn Pedersen Fox and faced in split limestone, bronze and terrazzo. It stands on the Flagler Drive waterfront next door to South Flagler House, by the same developer.',
      'The 168 homes have one to five bedrooms, each with a private elevator and balcony, and nine are penthouses. March and White Design drew the interiors. Prices were announced from $2.5 million to $35.5 million in March 2026.',
      'More than 90,000 square feet is planned for shared spaces, with a spa and fitness program at the center, and a planted private arrival court. The developer had not yet published the full list.',
    ],
    src: [{ name: 'Related Ross', date: 'March 16, 2026', url: 'https://www.relatedross.com/press-releases/2026-03-16/related-ross-debuts-edgeworth-new-ultra-luxury-condominium-along' }],
  },
  'botanic-residences': {
    text: [
      'Botanic reached its full height in February 2026. The eight-story building has 51 homes with one to three bedrooms, sold fully furnished, with keyless entry and built-in lighting. It stands in West Brickell, near the Miami River.',
      'Shared spaces are a pool, a fitness center, a co-working lounge, a library and private meeting rooms. Forth Development is building it with MICL.',
      'The developer says owners may rent by the day, month, season or longer. Check that in the condo documents before you sign, and check the city’s own rules for short stays.',
    ],
    src: [{ name: 'Traded', date: 'February 24, 2026', url: 'https://traded.co/blog/forth-development-tops-off-51-unit-botanic-residences-in-west-brickell/' }],
  },
  'duos-wynwood': {
    sizes: '400 to 900 sq ft',
    text: [
      'DUOS has five kinds of home, three sizes of studio suite plus one- and two-bedroom suites, from 400 to 900 square feet. MKDA designed the building and AvroKO the interiors. Prices were announced from $500,000 to more than $1 million in April 2026.',
      'It is a small building on a 7,250-square-foot lot, with a coffee bar, a fitness center and co-working space, and 3,000 square feet for shops on the ground floor.',
      'The developers say owners may rent by the night, for one to 30 days. They hoped to start construction by the end of 2026. Check the condo documents and the city’s own rules for short stays before you count on rent.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'April 20, 2026', url: 'https://floridayimby.com/2026/04/duos-wynwood-set-for-2028-unveiling-at-335-northwest-28th-street-miami-florida.html' }],
  },
  'millux-place-miami': {
    sizes: 'About 428 to 905 sq ft',
    text: [
      'Millux Place has studios and one- and two-bedroom homes, sold finished and furnished, from about 428 to 905 square feet. Each has a washer and dryer, impact-resistant floor-to-ceiling windows and a glass-railed balcony.',
      'The roof has a pool deck with cabanas, a summer kitchen and bar, and a fitness center. A restaurant is planned at street level, along with a lounge, co-working areas, a package room, EV charging and valet parking.',
      'The project is presented as approved for daily and short-term rental with on-site management. Check that in the condo documents before you sign.',
    ],
    src: [{ name: 'CondoBlackBook', date: 'read December 28, 2026', url: 'https://www.condoblackbook.com/brickell/millux-place' }],
  },
  'residences-at-the-boca-raton': {
    text: [
      'These homes are planned on just over five acres inside The Boca Raton, the 337-acre resort whose first hotel was designed by Addison Mizner and opened in 1926. Hart Howerton is the architect and Pembrooke & Ives designs the interiors. Homes have two to five bedrooms, with penthouses on top.',
      'The Boca Raton city council approved the land-use change for the project in March 2026. Prices were announced at $5 million to $15 million in May 2026.',
      'The resort around it has two 18-hole golf courses, a 32-slip marina, a beach club, tennis and pickleball courts and 20 restaurants, bars and cafes. Ask which of these come with a home and which need a separate club membership; the published material does not say.',
    ],
    src: [{ name: 'The Real Deal', date: 'May 20, 2026', url: 'https://therealdeal.com/miami/2026/05/20/byron-trott-michael-dells-bank-taps-elliman-for-boca-condos/' }, { name: 'The Boca Raton', date: 'read December 28, 2026', url: 'https://www.thebocaraton.com/the-residences/' }],
  },
  'silver-sands-residences': {
    text: [
      'Silver Sands would replace the 56-room beach motel of the same name on 3.8 oceanfront acres. Terra and Fortune International Group bought the site for $205 million in April 2025, after Key Biscayne had approved the plan.',
      'The approved building has about 288,000 square feet, 56 condos and 221 parking spaces below ground. Touzet Studio is the architect and Raymond Jungles designs the gardens. It would be the island’s first new condo building in more than ten years.',
      'Construction was expected to begin in late 2026. Home sizes, prices and shared spaces were not part of the announcement.',
    ],
    src: [{ name: 'Commercial Observer', date: 'April 10, 2025', url: 'https://commercialobserver.com/2025/04/terra-fortune-miami-key-biscayne-condo-development/' }],
  },
  'nobe-parc-miami-beach': {
    text: [
      'NoBe PARC has studios, junior one-bedrooms and homes of one to three bedrooms with a den, all delivered furnished. Venus Williams’ studio, V Starr, designed the interiors, with furniture by Crate & Barrel. Robert Finvarb Companies is the developer. Prices were announced from about $570,000 to $2 million in June 2026.',
      'The fifth floor has the pool deck with a spa pool, sauna, steam room, treatment room and cold plunge, and co-working areas, lounges, summer kitchens and a children’s playroom. The roof has cabanas, a yoga area and lounges. The building stands near the Miami Beach Bandshell and North Beach Oceanside Park.',
      'The developer says owners may live in, lease or use their homes by season, with short-term rentals allowed. Miami Beach has strict rules of its own for short stays, so check both the condo documents and the city.',
    ],
    src: [{ name: 'Resident', date: 'June 15, 2026', url: R + 'real-estate-news/2026/06/15/nobe-parc-miami-beach-north-beach-sales-launch' }],
  },
  'the-william-residences': {
    sizes: '552 to 1,412 sq ft',
    text: [
      'The William has studios to three-bedroom homes of 552 to 1,412 square feet, each with a balcony and floor-to-ceiling windows. Kitchens are by Italkraft with Bosch appliances. Urban Robot designed the interiors.',
      'More than 40,000 square feet is set aside for shared spaces. The ninth floor has a pool and sun deck, a fitness center and yoga studio, spa treatment rooms, a co-working lounge and library, a cafe and a children’s playroom. The roof has a pickleball court, a hammock garden, a summer kitchen and a dog run.',
      'There are seven levels of parking with EV charging. The name comes from William H. Fulford, whose 160-acre homestead once covered this land.',
    ],
    src: [{ name: 'Resident', date: 'November 5, 2025', url: R + 'real-estate/2025/11/05/the-william-launches-sales-in-north-miami-beach' }],
  },
  'woma-wynwood': {
    text: [
      'WOMA is drawn as a pile of small blocks in blue, green, orange, red and silver, with patterns taken from woven cloth. The blocks step back from the street, and wide stairs run up between them to a raised plaza meant for exhibitions, shows and neighborhood events.',
      'The 163 homes run from micro-studios to three bedrooms. Four live-work apartments face the plaza with double-height windows. The project also has offices, a co-working center, shops and cultural space, on the site of a former coffee roasting company beside the Bakehouse Art Complex.',
      'The roof has a pool, a sports terrace, a pet park and gardens. Uribe Schwarzkopf, a developer from Quito, Ecuador, is building it. Home sizes and prices were not part of the announcement.',
    ],
    src: [{ name: 'ArchDaily', date: 'September 2, 2026', url: 'https://www.archdaily.com/1184417/mvrdv-reveals-woma-mixed-use-development-in-miamis-wynwood-norte' }],
  },
  'palm-tree-residences-miami': {
    text: [
      'This is the first building to carry the name of Palm Tree Crew, the events company founded by the music producer Kygo and Myles Shear. Kobi Karp designed it. Homes run from junior suites to three bedrooms and are delivered furnished, with Italkraft cabinets and Miele appliances.',
      'Three levels of shared space include a rooftop pool over downtown, a padel court, a climbing wall, a fitness center, a yoga studio, and a wellness center with cold plunge pools and saunas. The ground floor is planned as a Palm Tree Crew restaurant and nightlife venue; ask how sound from it will be handled.',
      'Short-term rentals are allowed, according to the developers: Property Markets Group, Lion Development Group, EDEN Residential and Sterling Equities. Check the condo documents and the city’s rules before you count on that. Sales were due to open in June 2026.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'May 20, 2026', url: 'https://floridayimby.com/?p=40067' }],
  },
  'hq-residences-miami': {
    text: [
      'HQ Residences has one- to three-bedroom homes and eight penthouses in a 35-story tower. Prices were announced from $850,000 when sales opened in November 2025. It is the first residential tower by HQ Hotels & Residences, the hotel company of Sam Nazarian.',
      'The 34th floor has an outdoor pool facing the city, a yoga studio, open-air training terraces, a sauna and plunge pools. Another floor has a social club, a library, a cafe, a food counter called TOMA Gourmet and a speakeasy bar.',
      'Black Salmon, The Boschetti Group and Constellation Group are developing it.',
    ],
    src: [{ name: 'South Florida Agent Magazine', date: 'November 13, 2025', url: 'https://southfloridaagentmagazine.com/2025/11/13/hq-residences-miami/' }],
  },
  'lilli-miami-edgewater': {
    text: [
      'LILLI has only two or three homes on each floor, with one to four bedrooms, plus a full-floor penthouse and a garden home at the base. Adrian Smith + Gordon Gill designed the outside and the inside as one project, so the curve of the glass carries on into rounded walls and fluted wood. Prices were announced from $1.65 million in October 2026.',
      'Each home has its own elevator access, floor-to-ceiling windows and balconies. Kitchens have marble surfaces and Gaggenau appliances.',
      'More than 22,000 square feet goes to wellness. The third floor has a fitness center, a movement studio and spas with infrared and traditional saunas, hot tubs and cold plunge pools. The 53rd floor has a 40-foot saltwater pool, a club lounge, a private dining room and a garden. The site opens onto the Baywalk.',
    ],
    src: [{ name: 'Resident', date: 'October 30, 2026', url: R + 'real-estate-news/2026/10/30/lilli-edgewater-interiors-first-look' }],
  },
  'banyan-tree-residences-west-palm-beach': {
    text: [
      'Every home here is a corner home with a terrace that wraps around it, because OMA, the firm of Rem Koolhaas, split the tower into two joined forms. Homes have one to four bedrooms, and most open directly from a private elevator. Prices were announced from $1.9 million in March 2026.',
      'Yabu Pushelberg designed the interiors and Enzo Enea the landscape. Shared spaces include a pool, social rooms, and a spa with treatment rooms, a hammam, cryotherapy and meditation areas.',
      'It is the first building in the United States for Banyan Group, the Singapore hotel company. Mast Capital and Curated JCZM are developing it one block from CityPlace. Owners get preferred access to the group’s hotels and spas in more than 20 countries.',
    ],
    src: [{ name: 'Banyan Group, in Resident', date: 'March 29, 2026', url: R + 'press-releases/2026/03/29/banyan-group-enters-the-united-states-with-banyan-tree-residences-west-palm-beach' }],
  },
  'the-ritz-carlton-residences-west-palm-beach': {
    sizes: 'About 1,500 to over 3,000 sq ft',
    text: [
      'Construction had started by February 2026, when the developers said more than 70% of the homes were sold. Homes have two to four bedrooms and about 1,500 to more than 3,000 square feet. All of them face east, each with its own elevator access and entry foyer.',
      'Rockwell Group designed the interiors, with Italian cabinets and Sub-Zero and Wolf appliances in the kitchens.',
      'Shared spaces include a pool deck by the water with cabanas and summer kitchens, a fitness center, a spa with steam and sauna, co-working rooms, a children’s room, a lounge with a golf simulator and two guest suites. Membership in the Cove Club in West Palm Beach is part of the published offer; ask for its terms and length in writing.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'February 24, 2026', url: 'https://floridayimby.com/2026/02/related-group-and-bh-group-break-ground-on-the-ritz-carlton-residences-west-palm-beach.html' }],
  },
  'legacy-at-miami-worldcenter': {
    text: [
      'Work on Legacy stopped in March 2024 at about the 16th of 50 floors. The developer, Royal Palm Companies, said plumbing and electrical openings had been put in the wrong places and drawings had to be redone. Contractors filed liens and lawsuits over unpaid work.',
      'In June 2025 Monarch Alternative Capital took over the construction loan, and in July 2025 it filed to foreclose. The developer countersued. In October 2025 Monarch told the court that a $32 million bond had not been posted on time. We found no report of a restart, a sale or a new completion date as of late October 2026.',
      'The plan was 310 condos, a hotel of about 219 rooms and a medical and wellness center. The condos were reported sold out before the stop. If you hold a contract here, or are offered one, have a Florida attorney read it and the court file first.',
    ],
    src: [{ name: 'The Real Deal', date: 'October 1, 2025', url: 'https://therealdeal.com/miami/2025/10/01/kodsi-misses-deadline-in-legacy-miami-worldcenter-foreclosure/' }, { name: 'Bisnow', date: 'July 7, 2025', url: 'https://www.bisnow.com/south-florida/news/multifamily/developer-lender-trade-lawsuits-for-control-over-planned-50-story-miami-tower-130051' }, { name: 'RehubMiami', date: 'October 27, 2026', url: 'https://www.rehubmiami.com/blog/legacy-residences-miami-worldcenter-guide' }],
  },
  'one-twenty-brickell-residences': {
    sizes: '451 to 1,395 sq ft, as announced in 2024',
    text: [
      'Every home here comes with its own office suite in the same building, on floors 2 to 12, with separate elevators, a staffed reception and a meeting room that can be booked. The office is deeded with the home. Homes run from studios to three bedrooms and are delivered furnished, with Italkraft cabinets and Waterworks bathroom fittings.',
      'Ground was broken on April 30, 2025, after PMG closed a $413 million construction loan for two towers on one shared base. This first tower was reported sold out in September 2025, with completion expected in 2028. It was announced in 2024 with 34 floors and 240 homes; later reports give 37 floors and 266 homes.',
      'More than 60,000 square feet of shared space was announced: an infinity-edge pool, a pickleball court, a sky lounge, a children’s club, a dog run, and a wellness floor with steam, sauna, treatment rooms and a yoga lawn.',
    ],
    src: [{ name: 'South Florida Agent Magazine', date: 'September 3, 2025', url: 'https://southfloridaagentmagazine.com/2025/09/03/one-twenty-brickell-residences/' }, { name: 'Juneau Construction, on PRWeb', date: 'May 2, 2025', url: 'https://www.prweb.com/releases/juneau-construction-company-and-pmg-celebrate-breaking-ground-on-one-twenty-brickell-residences-in-miami-302444760.html' }, { name: 'SFBW', date: 'April 11, 2024', url: 'https://sfbwmag.com/pmg-unveils-one-twenty-brickell-residences/' }],
  },
  'one-twenty-brickell-signature-residences': {
    text: [
      'This is the second One Twenty condo tower. PMG opened sales in April 2026, after the first tower sold out. All 467 homes are sold furnished, from studios to three bedrooms.',
      'As in the first tower, each home comes with a deeded office suite, set on separate floors. About 50,000 square feet of shared space was announced, with a residents’ lounge, fitness center, spa, pool, and a cafe and juice bar.',
      'Sieger Suarez Architects designed it. The 2025 plan for this block had rental apartments in the second tower, so older articles describe a different building. No completion date or home sizes were given at launch; ask for both in writing.',
    ],
    src: [{ name: 'The Real Deal', date: 'April 24, 2026', url: 'https://therealdeal.com/miami/2026/04/24/pmg-launches-sales-for-40-story-brickell-condo-tower/' }],
  },
  'oasis-hallandale-east-tower': {
    sizes: '900 to 4,750 sq ft',
    text: [
      'The East Tower reached its full 25 floors in spring 2026 and is expected to open in 2027. Homes have one to three or more bedrooms and 900 to 4,750 square feet, and some are on two floors. Prices were announced from $750,000 to $5.02 million when sales opened in February 2025.',
      'Homes have floor-to-ceiling glass, balconies, Italian cabinets and tile, and stainless-steel appliances.',
      'The two towers share a six-level amenity deck of 70,000 square feet with pools, a cold plunge, a yoga lawn, a spa and fitness center, co-working rooms, pool tables, and indoor and outdoor theaters. The 10-acre site also has 60,000 square feet of shops and restaurants, some already open, and 35,000 square feet of offices.',
    ],
    src: [{ name: 'South Florida Agent Magazine', date: 'April 10, 2026', url: 'https://southfloridaagentmagazine.com/2026/04/10/oasis-hallandale-tops-off/' }, { name: 'citybiz', date: 'February 4, 2025', url: 'https://www.citybiz.co/article/657157/oasis-hallandale-launches-sales-for-east-tower-residences/' }],
  },
  'anantara-miami-resort-residences': {
    text: [
      'Anantara, the Thai hotel brand, chose this 650-foot tower for its first address in the United States. It is planned with 100 private homes, 120 resort homes and 50 hotel suites. Owners of the resort homes can offer them to hotel guests; ask which kind you are looking at, because the rules differ. Check the condo documents and the city’s rules before you count on rental income.',
      'Kohn Pedersen Fox designed the tower with ODP Architecture & Design. The interiors are the first homes in the country by the designer Patricia Urquiola.',
      'The plan includes a center for movement, nutrition and recovery, programs drawn from Thai healing traditions, and a private rooftop helipad. One Thousand Group is the developer and Minor Hotels will run it. Opening is expected in 2030.',
    ],
    src: [{ name: 'Minor Hotels', date: 'April 23, 2026', url: 'https://media.minorhotels.com/en-GLO/264707-minor-hotels-to-debut-anantara-in-the-united-states-with-flagship-miami-development/' }],
  },
  'ritz-carlton-residences-south-beach': {
    sizes: 'Up to 8,104 sq ft, indoor and outdoor space together',
    text: [
      'Thirty homes are planned beside the Ritz-Carlton hotel at the end of Lincoln Road, with one to five bedrooms. Some have a private elevator and terraces on more than one side. Two duplex penthouses have their own rooftop pools and outdoor kitchens. The largest home counts up to 8,104 square feet, but that figure adds terraces to the inside space, so ask for the two separately.',
      'Residents can use the hotel’s services as well as their own rooftop pool with cabanas, a Technogym fitness center with treatment rooms, a sculpture garden, a lounge and beach service. The chef José Andrés is named for the food program. Alessandro Munge of Studio Munge designed the interiors.',
      'Sales opened in February 2025 from $4.25 million, with move-in then planned for 2027. A July 2026 report gives 2028.',
    ],
    src: [{ name: 'PRWeb', date: 'February 24, 2025', url: 'https://www.prweb.com/releases/the-ritz-carlton-residences-south-beach-launches-sales-on-miamis-last-strip-of-billionaires-beach-ahead-of-2027-opening-302383573.html' }, { name: 'Haute Living', date: 'July 17, 2026', url: 'https://hauteliving.com/2026/07/miami-luxury-new-developments-july-2026-market-update/792612/' }],
  },
  'the-standard-residences-midtown': {
    text: [
      'The building received its temporary certificate of occupancy and closings began in April 2026, when it was described as nearly sold out. It is the first building by The Standard, the hotel brand, that has homes and no hotel.',
      'More than 34,000 square feet is shared space. The roof has a 60-foot pool and Solana, a restaurant and bar run by Juvia Group. Inside are a fitness center, yoga and stretch studios, an infrared sauna, co-working lounges, a screening room, karaoke, and a pickleball court that turns into a disco.',
      'Downstairs are Mannarino, Sushi Garage, Rosetta Bakery and a speakeasy bar. Urban Robot designed the interiors with The Standard’s own team. With restaurants on the roof and at the street, ask how late they run and which homes are closest.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'April 22, 2026', url: 'https://floridayimby.com/2026/04/the-standard-residences-midtown-miami-now-complete-closings-commence.html' }, { name: 'Hospitality Net', date: 'June 19, 2026', url: 'https://www.hospitalitynet.org/announcement/41014632/the-standard-residences-debuts-in-midtown-miami-as-brands-first-ever-standalone-residential-project-worldwide' }],
  },
  'arbor-coconut-grove': {
    text: [
      'Arbor received its temporary certificate of occupancy in March 2026, with move-ins planned for that spring. More than 70% of the 45 homes were sold by then, and the remaining ones started at $1.7 million.',
      'The project has a history worth knowing. Isaac Kodsi of Ark Capital Group bought it out of foreclosure in 2023 and restarted the work. After he died in August 2025, his daughter Camilla Kodsi saw it through to the end.',
      'The available homes at that point were two bedrooms with a den, or three bedrooms, with high ceilings, floor-to-ceiling windows, wood finishes and Bosch appliances. The building has a rooftop terrace, a pool deck, a fitness center, a 24-hour concierge and valet parking, close to CocoWalk.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'March 24, 2026', url: 'https://floridayimby.com/2026/03/arbor-residences-achieves-tco-in-coconut-grove-move-ins-set-for-early-spring-2026.html' }],
  },
  'villa-valencia': {
    text: [
      'Construction took four years. By July 2022, when it finished, 95% of the 39 homes were sold, at an average of about $1,100 per square foot. The last homes then included a penthouse at $14.9 million. Those are 2022 figures; today’s prices come from owners reselling.',
      'Each home has a private elevator foyer, 10-foot ceilings and sliding doors, European wood doors, porcelain floors and two assigned parking spaces. Most have a terrace with a summer kitchen.',
      'Shared spaces include a 78-foot pool with a lap lane, a spa with a steam room, saunas and plunge pools, a fitness center, billiards and a golf simulator, a library, a tea room, and a kitchen and bar that open to the pool deck. The site has its own 10,000-square-foot garden and a dog run.',
    ],
    src: [{ name: 'Miami Condo Investments', date: 'July 5, 2022', url: 'https://miamicondoinvestments.com/coral-gables/villa-valencia-condos-in-coral-gables-has-officially-completed-construction-and-sells-out-at-95' }],
  },
  'arte-surfside': {
    text: [
      'Arte was the first building in the United States by the Italian architect Antonio Citterio, with his partner Patricia Viel. Glass and concrete floors step in toward the top, a shape one critic compared to a pagoda. Kobi Karp worked on it in Miami and Enzo Enea designed the gardens.',
      'There are only 16 homes on about an acre of oceanfront. The builder, Americaribe, delivered them fully equipped in 2019.',
      'Residents have an indoor and an outdoor pool and a spa. A second building next door, for residents only, holds the parking, a tennis court and a golf simulator.',
    ],
    src: [{ name: 'Bouygues Construction', date: 'read December 28, 2026', url: 'https://www.bouygues-construction.com/en/activities/luxury/luxury-residential/arte-surfside' }, { name: 'Wallpaper', date: 'December 1, 2016', url: 'https://wallpaper.com/architecture/antonio-citterio-takes-miami-with-arte-luxury-residences' }],
  },
  'mercedes-benz-places-miami': {
    text: [
      'The plan is 791 condos, a 174-room hotel, about 200,000 square feet of offices, a garage and more than 130,000 square feet of shared space, with a rebuilt Southside Park beside it. SHoP Architects designed it. Sales opened in 2024.',
      'The project has a money dispute that buyers should know about. In spring 2026 an affiliate of Cottonwood Group sued to foreclose on a land loan, claiming about $100 million. Contractors have filed liens over work they say was not paid for. The developer, JDS, called it a routine loan maturity and said it was working to replace the loan.',
      'Fontainebleau Development has since joined as a partner. In September 2026 term sheets were signed for $1.11 billion of new financing, including an $860 million construction loan led by J.P. Morgan. It had not closed then, and was expected to by the end of the year. We have not found a report that it did.',
      'The first completion date, 2027, has slipped; an April 2026 report gives 2028. Before you sign or pay a deposit, ask whether the construction loan has closed, and have a Florida attorney look at the foreclosure case.',
    ],
    src: [{ name: 'Commercial Observer', date: 'September 30, 2026', url: 'https://commercialobserver.com/2026/09/mercedes-benz-miami-construction-jpmorgan/' }, { name: 'The Real Deal', date: 'April 6, 2026', url: 'https://therealdeal.com/miami/2026/04/06/jds-mercedes-benz-miami-condo-project-facing-foreclosure/' }, { name: 'Bisnow', date: 'April 6, 2026', url: 'https://www.bisnow.com/news/south-florida/multifamily/lender-moves-to-foreclose-on-mercedes-benz-branded-condo-site-133977' }],
  },
  'natiivo-fort-lauderdale': {
    text: [
      'Do not count on this project being built as planned. Newgard bought the site in December 2023 with a loan from the seller, Kushner Companies. The loan came due in June 2025 and was not repaid. In January 2026 a court gave Kushner a foreclosure judgment of about $25.7 million, and the site was set for auction on March 11, 2026. Construction had not started.',
      'In February 2026 the developer, Harvey Hernandez, said buyers’ deposits were being returned while he kept working on an agreement with the lender. We have not found a report on the auction result or a new start.',
      'The plan was 384 furnished condos for short stays, about 50,000 square feet of offices and close to 16,000 square feet of shops. If you paid a deposit and have not had it back, speak to a Florida attorney.',
    ],
    src: [{ name: 'The Real Deal', date: 'February 26, 2026', url: 'https://therealdeal.com/miami/2026/02/26/kushner-wins-26-million-south-florida-dev-site-foreclosure/' }, { name: 'South Florida Business Journal', date: 'February 25, 2026', url: 'https://www.bizjournals.com/southflorida/news/2026/02/25/fort-lauderdale-condo-loses-foreclosure-judgment.html' }, { name: 'CondoBlackBook', date: 'February 2026', url: 'https://www.condoblackbook.com/blog/february-2026-fort-lauderdale-and-palm-beach-pre-construction-condo-news-update' }],
  },
  'w-pompano-beach-hotel-residences': {
    text: [
      'Related Group and BH Group announced the start of construction in December 2026. The $1 billion tower has two kinds of homes: 77 private residences and 296 furnished condo-hotel suites under the W name. They are bought and used differently, so check which one a price refers to.',
      'The private residences have two to four bedrooms and private elevator entries. Nine are penthouses of about 3,250 to more than 6,200 square feet, and three of those have roof terraces with their own pools. Meyer Davis designed the interiors.',
      'The W’s pool deck covers 60,000 square feet, with cabanas and pickleball and padel courts. There is also a spa of 6,800 square feet, a fitness center, a restaurant and a lounge. Owners of the private residences have a separate lobby, lounge and gym, and a pool deck of 12,000 square feet.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'December 9, 2026', url: 'https://floridayimby.com/2026/12/the-related-group-and-bh-group-break-ground-on-w-pompano-beach-hotel-residences.html' }],
  },
  'mr-c-residences-west-palm-beach': {
    sizes: 'About 830 to 2,700 sq ft',
    text: [
      'There are 146 homes and 110 hotel rooms in the tower. Broker materials divide the homes in two: 57 furnished Resort Residences on floors 2 to 8, and 89 Tower Residences on floors 9 to 20. They describe different rental rules for each, with a six-month minimum for the Tower Residences. Check the condo documents before you rely on either.',
      'Ground was broken in August 2025, with a $285 million construction loan. The frame had reached about the 16th floor in early August 2026, and the developers said in July that more than 85% was sold.',
      'Homes have 10-foot ceilings, terrazzo counters, Italian cabinets, and Wolf and Sub-Zero appliances. Shared spaces include a lap pool with cabanas, a spa, a fitness center, a library, an outdoor cinema and a bocce court. The rooftop lounge is a private members’ club and does not come with the home.',
    ],
    src: [{ name: 'Haute Residence', date: 'November 20, 2026', url: 'https://www.hauteresidence.com/news/mr-c-residences-west-palm-beach-the-complete-2026-guide/' }],
  },
  'the-st-regis-resort-residences-bahia-mar': {
    sizes: 'About 2,600 to 3,550 sq ft inside (private residences)',
    text: [
      'The plan has three towers beside the Bahia Mar marina. Two hold 160 Private Residences, with three or four bedrooms and a den. The third has 79 furnished Resort Residences above a St. Regis hotel of about 200 rooms, with two to four bedrooms.',
      'Work had not started when we read the latest reports, in autumn 2026. One gave late 2026 or early 2027 for the start, another 2030 for completion. The developer has not published a date.',
      'Residents would share two resort pools, a beach club, a spa and a fitness center, plus a residents-only club with tennis and padel courts and a lap pool. The marina has 250 slips for yachts up to 350 feet. It is run by a separate company, and a slip is not part of the home price.',
    ],
    src: [{ name: 'Haute Residence', date: 'November 20, 2026', url: 'https://www.hauteresidence.com/news/inside-st-regis-bahia-mar-fort-lauderdale/' }],
  },
  'the-ritz-carlton-residences-fort-lauderdale-beach': {
    sizes: 'About 1,550 to 3,480 sq ft',
    text: [
      'Two linked 13-story buildings are planned between the beach and the Intracoastal Waterway. The 83 homes have two or three bedrooms and a den, and six are penthouses with ceilings up to 11 feet. Some penthouses add a roof terrace and a plunge pool.',
      'Dan Fink Studio designed the interiors, with white oak floors, Shaker-style cabinets, Sub-Zero and Wolf appliances and Waterworks fittings. Some homes have a private elevator lobby.',
      'There is a lap pool and a separate leisure pool, cabanas, gardens, a lounge with a kitchen, a screening room, a sports simulator and a fitness center. The number of dock slips is limited, so ask whether one is available and at what price.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'July 8, 2026', url: 'https://floridayimby.com/2026/07/new-interior-renderings-revealed-for-the-ritz-carlton-residences-fort-lauderdale-beach-at-551-bayshore-drive.html' }],
  },
  'armani-casa-residences-pompano-beach': {
    sizes: 'About 3,500 sq ft inside, plus 1,300 to 1,625 sq ft of terrace',
    text: [
      'Each floor of the two towers is a single home, so there are only 28 in all. The standard plans have three bedrooms and four and a half bathrooms, and those in the west tower add a den. Homes start on the fifth floor. Penthouses are larger, up to 6,800 square feet.',
      'Every home has a private foyer, 10-foot ceilings, wraparound terraces with a summer kitchen, Armani/Casa cabinets and Molteni closets. Two parking spaces come with a home and three with a penthouse.',
      'Shared spaces include a pool with cabanas, a 45-foot lap pool on the ocean side, a spa with sauna, steam room and cold plunge, a Technogym fitness center and a golf simulator. The Dutch firm West 8 designed the landscape.',
    ],
    src: [{ name: 'CondoBlackBook', date: 'read December 29, 2026', url: 'https://www.condoblackbook.com/pompano-beach/armani-casa-residences' }, { name: 'The Real Deal', date: 'November 18, 2024', url: 'https://therealdeal.com/miami/2024/11/18/two-tower-armani-casa-condo-project-planned-in-pompano-beach' }],
  },
  'domus-brickell-center': {
    sizes: 'About 400 to just over 1,000 sq ft',
    text: [
      'All 579 homes are studios, one-bedrooms and two-bedrooms, sold furnished. They have 9-foot ceilings, a balcony, Bosch appliances and a washer and dryer. Ground was broken in September 2025.',
      'The building is sold as open to short stays, with bookings handled through the developer’s own app and rental company. Check the condo documents and the city’s rules before you count on rental income, and ask what the rental company charges.',
      'On the roof are a pool, a hot tub and a yoga deck. Lower down are co-working rooms, a fitness center, a 4,000-square-foot lounge called the Cypress Room, and a cafe and wine bar with a small market.',
    ],
    src: [{ name: 'Traded', date: 'September 15, 2025', url: 'https://traded.co/blog/north-development-breaks-ground-on-579-unit-short-term-rental-domus-brickell-center-project/' }, { name: 'Florida YIMBY', date: 'July 5, 2025', url: 'https://floridayimby.com/2025/07/domus-brickell-center-secures-utilities-agreement-35-story-tower-with-579-units-set-to-break-ground.html' }],
  },
  'the-ritz-carlton-residences-pompano-beach': {
    text: [
      'The 205 homes are in two buildings. The ocean tower has 32 floors and 117 homes. The one on the Intracoastal Waterway has 14 floors and 88 homes. Check which building a home is in, because the view and the walk to the sand differ.',
      'In May 2026 the glass was in, the cranes were down, and painting and planting had begun. Completion was then given as 2026.',
      'Residents of both buildings share more than 35,000 square feet: a pool on each side, a private marina, a beach club, a spa with sauna, a fitness center, pickleball courts and private dining rooms. The penthouses have their own pools.',
    ],
    src: [{ name: 'Discover South Florida', date: 'May 14, 2026', url: 'https://www.discoversouthflorida.com/blog/ritz-carlton-residences-pompano-beach-construction-update/' }],
  },
  'olara-west-palm-beach': {
    sizes: 'About 1,500 to 4,200 sq ft',
    text: [
      'The condo tower had reached the 11th of its 26 floors in May 2026. Completion was first given as 2026, then 2027, and is now 2028. A rental building of about 170 apartments shares the site.',
      'Homes have two to four bedrooms, each with a den. Two-bedroom homes on the market in October 2026 measured about 1,480 to 1,910 square feet, and three-bedroom homes about 2,360 to 3,290. Gabellini Sheppard designed the interiors.',
      'More than 80,000 square feet is shared, including a 13,000-square-foot fitness center, a spa with an onsen and cold plunge, an Olympic-length lap pool and a private marina 192 feet long. A restaurant by José Andrés Group is planned on the ground floor, and a generator is sized to back up every home.',
    ],
    src: [{ name: 'RehubMiami', date: 'October 20, 2026', url: 'https://www.rehubmiami.com/blog/olara-west-palm-beach-guide' }],
  },
  'st-regis-residences-brickell': {
    text: [
      'The tower reached its full 50 floors in December 2026, with more than 80% of its 152 homes under contract. Delivery is expected in 2027. Robert A.M. Stern Architects shaped it after the golden age of ocean liners, with curved corners and floors that step back.',
      'Besides the regular homes there are seven larger ones: two Garden Villas with their own roofs and pools, three Sky Villas, and two penthouses that each take a full floor, with nearly 10,000 square feet inside.',
      'Residents share more than 50,000 square feet, with a private marina, a pool on the bay, a salt spa, an indoor lap pool and a pickleball court. Rockwell Group designed the lobby, library, bar and tea room. The chef Fabio Trabocchi leads the residents’ restaurant.',
    ],
    src: [{ name: 'Off the MRKT', date: 'December 9, 2026', url: 'https://www.offthemrkt.com/blogs/st-regis-residences-miami-tops-off-50-stories-biscayne-bay' }],
  },
  'five-park-miami-beach': {
    text: [
      'At 48 floors this is the tallest building in Miami Beach. It was finished in November 2024 with 227 condos in two groups: 132 on floors 8 to 25, called The Park, and 95 from floor 26 up, called the Canopy Residences.',
      'Everyone uses the sixth floor, with a pool deck, spa, fitness center, cafe, screening room and co-working space. The 26th floor is a separate club for owners of the upper homes only, so check which group a home belongs to.',
      'The three-acre Canopy Park next door is public, with a playground, dog park, lawn and botanical garden. A footbridge with colored glass panels by the French artist Daniel Buren crosses toward South Pointe Park. The building is not on the beach; it runs its own small car there.',
    ],
    src: [{ name: 'The Real Deal', date: 'November 27, 2024', url: 'https://therealdeal.com/miami/2024/11/27/david-martin-russell-galbut-complete-five-park-miami-beach' }, { name: 'Terra', date: 'read December 29, 2026', url: 'https://terragroup.com/projects/five-park' }, { name: 'Florida YIMBY', date: 'November 25, 2024', url: 'https://floridayimby.com/2024/11/five-park-miami-beachs-tallest-tower-is-now-complete-at-500-alton-road.html' }],
  },
  'melia-residences-miami': {
    sizes: '490 to 675 sq ft',
    text: [
      'This is the building first sold as Visions at Brickell Station. Meliá Hotels joined in October 2025 and the name changed, so older plans and prices carry the old one. Some papers give the address as 1120 SW 3rd Avenue and others as 1136; it is one site.',
      'The 110 furnished studios and one-bedroom homes are sold as condo-hotel units. Check the condo documents and the city’s rules before you count on rental income, and ask what the hotel company keeps.',
      'Ground was broken in May 2025. By October 2025, 58 homes were presold and a $30 million construction loan was in place, with completion about 20 months away.',
    ],
    src: [{ name: 'The Real Deal', date: 'October 14, 2025', url: 'https://therealdeal.com/miami/2025/10/14/brickell-condo-hotel-rebrands-offers-higher-commissions/' }, { name: 'Florida YIMBY', date: 'June 2025', url: 'https://floridayimby.com/2025/06/construction-starts-on-visions-at-brickell-station-at-1120-sw-3rd-avenue-miami-fl-33130.html' }, { name: 'Josh Stein Realtor', date: 'read December 29, 2026', url: 'https://joshsteinrealtor.com/new-construction/visions-at-brickell-station/' }],
  },
  'e11even-residences-beyond': {
    sizes: 'About 400 to 2,700 sq ft',
    text: [
      'This is the second of two 65-floor towers side by side. The first, E11EVEN Hotel & Residences, has the hotel. Work here began in June 2023, the structure had reached floor 62 in March 2026, and in May the contractor said it was near full height. Delivery was last given as May 2027.',
      'The number of homes differs by source: 449 on the developer’s own page, 456 from the contractor, and 461 when sales began, which is the figure we use. The recorded condo declaration will settle it. Homes are sold furnished, from studios to two bedrooms.',
      'Launch papers set a minimum stay of 30 days for rentals here, while the first tower was sold with daily rentals. Check the condo documents and the city’s rules before you count on rental income.',
    ],
    src: [{ name: 'JM&A (contractor)', date: 'May 20, 2026', url: 'https://www.jm-a.com/about/news/e11even-beyond-topping-out/' }, { name: 'Florida YIMBY', date: 'March 18, 2026', url: 'https://floridayimby.com/2026/03/construction-nears-topping-out-on-e11even-club-residences-beyond-in-downtown-miami.html' }, { name: 'RehubMiami', date: 'October 27, 2026', url: 'https://www.rehubmiami.com/blog/e11even-residences-beyond-guide' }],
  },
  'the-standard-residences-brickell': {
    sizes: 'About 500 to 1,100 sq ft',
    text: [
      'The tower reached its full 46 floors in the first half of 2026. It was announced with 45. It stands beside LOFTY Brickell, a 44-floor tower by the same developers, and both are expected to be finished in August 2027. One $513 million loan pays for the two.',
      'All 422 homes are sold furnished: studios, one-bedroom and two-bedroom homes.',
      'Shared spaces include a rooftop pool, a spa with a hammam on the tenth floor, a restaurant on the ninth, a bowling alley and a screening room. We found no published rental rules, so ask for them before you sign if you plan to rent.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'June 24, 2026', url: 'https://floridayimby.com/2026/06/lofty-brickell-and-the-standard-residences-brickell-reach-full-architectural-height-at-one-brickell-riverfront.html' }, { name: 'RehubMiami', date: 'October 27, 2026', url: 'https://www.rehubmiami.com/blog/standard-residences-brickell-miami-guide' }],
  },
  'ocean-terrace-residences': {
    text: [
      'The 76 homes are of two kinds. The 20-floor tower has 52 residences, from one bedroom with a den to five bedrooms. Another 24 are furnished resort residences. A 42-room hotel shares the site, so check which kind of home a price is for.',
      'Robert A.M. Stern Architects designed the interiors and Enea the gardens. A public park by Raymond Jungles is part of the plan. The spa belongs to a private members’ club, so ask whether membership comes with a home.',
      'We found no report that building has begun. A demolition permit was issued in January 2026, and a permit for the new building followed in October. Completion is given as 2029.',
    ],
    src: [{ name: 'Josh Stein Realtor', date: 'checked December 27, 2026', url: 'https://joshsteinrealtor.com/new-construction/ocean-terrace-residences/' }],
  },
  'the-cloud-one-hotel-and-residences': {
    sizes: 'About 450 to 2,200 sq ft',
    text: [
      'The 85 homes fill the top three of eight floors, above a hotel run by the German brand The Cloud One. Fifteen of them are two-level penthouses with ceilings up to 22 feet.',
      'Sales began in June 2025. Building was due to start later that year and finish in late 2027. We found no report of a start, so ask about it before you rely on that date.',
      'MAWD designed the interiors. Residents and hotel guests get a rooftop pool, a restaurant, a fitness center and a sauna.',
    ],
    src: [{ name: 'PROFILE Miami', date: 'June 10, 2025', url: 'https://profilemiami.com/miamirealestate/2025/6/10/german-based-lifestyle-brand-the-cloud-one-hotels-launches-sales-of-the-cloud-one-hotel-amp-residences-wynwood' }],
  },
  'atelier-residences-miami': {
    sizes: 'About 360 to 1,500 sq ft',
    text: [
      'Most of this building is studios: 118 of the 146 homes. There are also 12 one-bedroom homes, 12 with two bedrooms, and four villas. The sizes above come from the 2024 plan, which had 148 homes, so check them against the current floor plan.',
      'The developer reported a groundbreaking in August 2026. The 2027 completion date of the earlier plans has not been confirmed since, so we show no date.',
      'Homes come furnished, with interiors by Pfeifer Haus, and owners can join a rental program if they wish. Check the condo documents and the city’s rules before you count on rental income.',
    ],
    src: [{ name: 'RehubMiami', date: 'October 27, 2026', url: 'https://www.rehubmiami.com/blog/atelier-residences-miami-guide' }],
  },
  '72-carlyle-miami-beach': {
    text: [
      'The building is in North Beach, not on the ocean itself. Owners get beach service through a club run by Boucher Brothers.',
      'The 134 homes have one to three bedrooms, plus penthouses, with 10-foot ceilings and Gaggenau kitchens. Arquitectonica is the architect, and Piero Lissoni designed the interiors.',
      'More than 35,000 square feet is shared, with a pool, a padel court, a spa and a music room. Short-term rentals are not allowed. Completion is given as late 2028, and we found no report yet that building has begun.',
    ],
    src: [{ name: 'RehubMiami', date: 'October 21, 2026', url: 'https://www.rehubmiami.com/blog/72-carlyle-north-beach-guide' }],
  },
  'alhambra-parc': {
    sizes: 'About 860 to 2,800 sq ft',
    text: [
      'The project closed a construction loan of about $100 million in June 2026. At that point 22 of the 74 homes were presold, and building was due to begin in the fall. We found no report that it has. Delivery is now given as 2028; earlier papers said 2027.',
      'The loan announcement describes 74 homes on eight floors. The project’s own site has also shown 78 homes on nine. We use the first, so ask which plan is in the contract.',
      'Owners may rent a home once a year, on a long lease. That rules out short stays. Residents share rooftop pools, a garden with outdoor kitchens and a gym with Technogym equipment.',
    ],
    src: [{ name: 'The Real Deal', date: 'June 5, 2026', url: 'https://therealdeal.com/miami/2026/06/05/mg-developer-vertical-developments-nab-alhambra-parc-loan/' }, { name: 'OFTMW', date: 'read December 29, 2026', url: 'https://www.oftmw.com/projects/alhambra-parc/' }, { name: 'citybiz', date: 'June 8, 2026', url: 'https://www.citybiz.co/article/856928/berkadia-arranges-100m-construction-loan-for-luxury-mixed-use-condominium-development-in-coral-gables-florida/' }, { name: 'RehubMiami', date: 'read December 29, 2026', url: 'https://www.rehubmiami.com/blog/alhambra-parc-coral-gables-guide' }],
  },
  'frida-kahlo-wynwood-residences': {
    sizes: 'About 400 to 1,170 sq ft',
    text: [
      'The 244 homes are in two connected buildings on NW 29th Street, one of 8 floors and one of 14. Many have a separate office space. The drawings show the painter’s likeness on one of the walls.',
      'PMG and LNDMRK Development bought the one-acre site for $20 million in 2023. Building was expected to begin in November 2026. We have not seen a report that it did. Completion is given as 2029.',
      'The plan includes a 5,000-square-foot health center by Baker Health. The project is sold as open to short-term rentals. Check the condo documents and the city’s rules before you count on rental income.',
    ],
    src: [{ name: 'Mason Real Estate', date: 'January 27, 2026', url: 'https://masonre.com/pmg-lndmrk-launch-frida-kahlo-branded-condos-in-wynwood/' }, { name: 'OFTMW', date: 'verified November 9, 2026', url: 'https://www.oftmw.com/projects/frida-kahlo-wynwood-residences/' }],
  },
  'vista-harbor-residences-and-yacht-club': {
    sizes: 'About 500 to 930 sq ft',
    text: [
      'The plan has changed several times. In November 2025 it had 234 homes on 12 floors, in March 2026 it had 242, and a project page read in November 2026 gives 253 homes and 15 floors. We show the first figures until the final plan is filed, so ask which one the contract uses.',
      'The site has 650 feet along the Miami River. A private marina is planned for yachts up to 250 feet, with a boardwalk along the water. About 37,000 square feet is shared, including a rooftop pool, a fitness center and two pickleball courts.',
      'The two towers have their own lobbies, and at launch only the west tower was sold with stays from seven days. Check the condo documents and the city’s rules before you count on rental income. Building is expected to begin in 2027 and finish in 2029.',
    ],
    src: [{ name: 'Florida Condo News', date: 'March 25, 2026', url: 'https://floridacondonews.com/vista-harbor-residences-yacht-club-sales/' }, { name: 'OFTMW', date: 'November 13, 2026', url: 'https://www.oftmw.com/projects/vista-harbor-residences/' }],
  },
  'seven-park': {
    sizes: 'About 500 to 1,650 sq ft',
    text: [
      'Ground was broken in November 2025. By November 2026 more than 65% of the deep foundation work was done. A $32.5 million loan covers the foundation stage. The structure is planned to top out, and the building to be finished, in 2027.',
      'Homes range from studios to three bedrooms. Reports give 121 or 124 homes. The building stands across from Peter Bluesten Park, and has shops at street level.',
      'About 30,000 square feet is shared, with a pool, two hot tubs, a sauna and a cold plunge. Sales papers say short-term rentals are allowed. Check the condo documents and the city’s rules before you count on rental income.',
    ],
    src: [{ name: 'Discover South Florida', date: 'December 17, 2026', url: 'https://www.discoversouthflorida.com/blog/seven-park-lands-a-32m-loan-for-small-hallandale-condos' }, { name: 'Florida YIMBY', date: 'November 2025', url: 'https://floridayimby.com/2025/11/seven-park-residences-breaks-ground-at-218-to-220-se-seventh-street-in-hallandale-beach.html' }],
  },
  'hub-miami': {
    text: [
      'The project was launched in November 2023 with building due to start in early 2024. We found no report of a start, a construction loan or any progress since, and one brokerage page now lists it as halted. The 2027 date given at launch is no longer realistic, so we show none.',
      'The plan is 306 homes, from studios to two bedrooms, above about 245,000 square feet of offices, next to the Brightline station. The shared floors would be the 22nd, with a gym, a spa and work rooms, and the roof, with a pool and a bar.',
      'Before you pay a deposit, ask the sales team in writing whether contracts are being signed, when work will begin and how your deposit is held.',
    ],
    src: [{ name: 'Miami Condo Investments', date: 'updated December 5, 2026', url: 'https://www.miamicondoinvestments.com/hub-miami-condos' }, { name: 'JMC Real Estate', date: 'November 4, 2026', url: 'https://jmc.realestate/neighborhoods/overtown/condominiums/hub-miami-residences/' }],
  },
  'season-one-brickell': {
    sizes: '432 to 1,017 sq ft',
    text: [
      'The plan puts 88 homes and 60 hotel rooms in one tower. Some pages say 80 homes and 21 floors; the count here follows the plan reported in March 2025.',
      'Homes are sold furnished. There is a pool deck on the eighth floor, a bar on the roof, a gym, and a restaurant and shops at street level.',
      'In late 2026 it was still taking reservations, which is a step before contracts. An office building from 1950 stood on the site when the plan was reported, and we found no report that work has begun. Completion is given as 2028.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'March 2025', url: 'https://floridayimby.com/2025/03/season-one-brickell-planned-for-1200-sw-2nd-avenue-miami-fl.html' }, { name: 'Miami Condo Lifestyle', date: 'read December 29, 2026', url: 'https://www.miamicondolifestyle.com/season-one-brickell.php' }],
  },
  'bentley-residences-sunny-isles': {
    text: [
      'You drive into a lift, and it carries you and the car up to your own garage beside your home. The developer calls this patented lift the Dezervator. The garages hold three or four cars.',
      'Homes have three to five bedrooms. Each comes with a terrace with a summer kitchen, a private pool and an outdoor shower, and the main bathroom has a sauna and a soaking tub.',
      'Residents share more than 20,000 square feet: a restaurant by chef Todd English that is only for them, a spa, a gym, a cinema, a whiskey bar, a cigar lounge and a beach club. In early June 2026 the structure stood seven levels above the ground and was adding about a floor every five to six working days.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'June 4, 2026', url: 'https://floridayimby.com/?p=40286' }, { name: 'Dezeen', date: 'October 9, 2023', url: 'https://www.dezeen.com/2023/10/09/bentley-branded-residences-miami-patented-car-elevator/' }],
  },
  'waldorf-astoria-residences-miami': {
    text: [
      'The tower is nine glass cubes stacked slightly out of line. A 205-room Waldorf Astoria hotel and shared spaces fill the first three, with most of the bottom cube used for parking, and the condos start in the fourth.',
      'At 1,049 feet it is about as tall as buildings can go on this site, because of the flight paths of Miami International Airport. The site is about one acre, across the street from Bayside Marketplace.',
      'Owners have their own lobby, lounge, kids’ club and raised pool deck. A second pool deck with cabanas, a spa, a gym and a restaurant are shared with the hotel. The top four floors form one penthouse with a private gym, cinema and spa. It was listed at $50 million in 2023.',
    ],
    src: [{ name: 'WLRN', date: 'November 9, 2026', url: 'https://www.wlrn.org/light/business/2026-11-09/miami-waldorf-astoria-supertall-building-condo' }, { name: 'Florida YIMBY', date: 'December 2025', url: 'https://floridayimby.com/2025/12/waldorf-astoria-hotel-residences-miami-reaches-construction-milestone-as-superstructure-passes-the-50th-floor.html' }, { name: 'Dezeen', date: 'December 17, 2026', url: 'https://dezeen.com/2026/12/17/waldorf-astoria-miami-supertall-tops-out' }],
  },
  'cipriani-residences-miami': {
    text: [
      'Homes have one to four bedrooms. The highest ones are sold as the Canaletto Collection, priced from $4.1 million in April 2026.',
      'There are more than 50,000 square feet of shared space. It includes a restaurant only for residents, private dining rooms, a speakeasy on the 37th floor and a pool deck with cabanas. Cipriani also offers dining at home and a concierge.',
      'The tower reached its full height of 950 feet in July 2026. More than 80% of the homes were sold by then, a spokesperson told Newsweek, and the building was expected to be ready by summer 2027.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'April 21, 2026', url: 'https://floridayimby.com/2026/04/cipriani-residences-miami-reaches-872-feet-becomes-miamis-tallest-residential-tower.html' }, { name: 'Newsweek', date: 'July 17, 2026', url: 'https://www.newsweek.com/miami-tallest-residential-tower-south-nyc-reaches-milestone-full-height-12211931' }],
  },
  'baccarat-residences-miami': {
    text: [
      'The tower has 324 homes with one to four bedrooms. Another 28 flats and duplexes sit along the river, and eight penthouses are at the top. Homes have private elevator entrances and terraces 8 feet deep.',
      'The largest penthouse has nearly 12,000 square feet, six bedrooms, its own cinema and a roof terrace of about 1,400 square feet with a pool. Two duplex penthouses went on sale around the time the tower reached its full height.',
      'In December 2026 the developers said 98% of the 324 tower homes were under contract. Residents will have a marina with more than 300 feet of dock space, a shared yacht and use of the beach club at 1 Hotel South Beach. Starwood Hotels will manage the services.',
    ],
    src: [{ name: 'Traded', date: 'December 16, 2026', url: 'https://traded.co/blog/baccarat-residences-miami-tops-out-at-848-feet-as-1-billion-brickell-development-nears-2028-completion/' }],
  },
  'the-perigon': {
    text: [
      'Homes have two to four bedrooms. The largest regular homes, called the 01 Collection, start at 4,869 square feet inside, with another 1,512 square feet of terraces.',
      'The upper penthouse went on sale in December 2026 for $78 million. It has 8,700 square feet inside, 10,129 square feet of planted terraces, a wine cellar for more than 700 bottles and a four-car garage.',
      'Services include a butler, a house car, and pool and beach attendants. Homes still for sale started at $12.55 million, and move-ins are planned for summer 2027.',
    ],
    src: [{ name: 'Resident', date: 'December 7, 2026', url: 'https://resident.com/real-estate/2026/12/07/the-perigon-78-million-upper-penthouse-miami-beach' }, { name: 'Florida YIMBY', date: 'March 6, 2026', url: 'https://floridayimby.com/2026/03/the-perigon-miami-beach-tops-out-at-5333-collins-avenue-in-mid-beach.html' }],
  },
  'the-residences-at-1428-brickell': {
    text: [
      'About 500 windows on the west side also work as solar panels. They cover nearly 20,000 square feet and could make up to about 175,000 kilowatt-hours a year, which goes to the shared parts of the building.',
      'Homes have two to four bedrooms and fill floors 10 to 65. The lobby and some shared rooms are below them. More shared space and a rooftop observatory are above.',
      'Shared space adds up to more than 80,000 square feet, with several pools, private dining rooms and guest suites. Work on the building started in November 2024.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'September 3, 2026', url: 'https://floridayimby.com/?p=41865' }, { name: 'Dezeen', date: 'March 24, 2025', url: 'https://www.dezeen.com/2025/03/24/residences-1428-skyscraper-acpv-architects-under-construction-miami/' }],
  },
  'aman-residences-miami-beach': {
    text: [
      'All 22 homes sold in 2021, at an average of about $5,000 per square foot. A home here can now only come up as a resale.',
      'Kengo Kuma’s tower steps back in curved tiers so that every home looks at the ocean. Beside it, the historic Versailles hotel is being rebuilt as an Aman hotel with 55 or 56 rooms. Jean-Michel Gathy of Denniston is designing it.',
      'The date has moved from 2024 to 2026 and then 2027 because of difficult site work. In August 2025 the two-story underground garage was finished and the tower had started to rise.',
    ],
    src: [{ name: 'The Real Deal', date: 'August 14, 2025', url: 'https://therealdeal.com/miami/2025/08/14/doronin-blavatniks-aman-miami-beach-progressing' }, { name: 'OKO Group', date: 'read December 31, 2026', url: 'https://okogroup.com/portfolio/aman-miami-beach' }],
  },
  'the-residences-at-mandarin-oriental': {
    text: [
      'This is the taller of two towers going up on Brickell Key, where the first Mandarin Oriental hotel in Miami stood for 25 years. Its 228 homes are all private residences. Most have two to five bedrooms and about 2,300 to more than 5,800 square feet.',
      'Tristan Auer designed the interiors. The two towers share a base with 100,000 square feet of pools, gardens and dining rooms.',
      'Work officially started in October 2026. The developer, Swire Properties, said then that sales in the two towers had passed $1.7 billion.',
    ],
    src: [{ name: 'Hotel Online', date: 'October 6, 2026', url: 'https://www.hotel-online.com/news/mandarin-oriental-celebrates-groundbreaking-of-mandarin-oriental-miami-hotel-and-residences' }, { name: 'CoStar', date: 'May 21, 2025', url: 'https://www.costar.com/article/1127668286/condo-sales-at-mandarin-orientals-miami-redevelopment-hit-1-billion' }],
  },
  'mandarin-oriental-north-tower': {
    text: [
      'The new Mandarin Oriental hotel will be in this tower. It will have 121 guest rooms, 28 furnished hotel residences and 70 private homes.',
      'Laura Gonzalez designed the private homes. Residents share a 100,000 square foot base of pools, gardens and dining rooms with the taller South Tower next door.',
      'The tower will be 426 feet tall. Work officially started in October 2026, and both towers are expected in 2030.',
    ],
    src: [{ name: 'Hotel Online', date: 'October 6, 2026', url: 'https://www.hotel-online.com/news/mandarin-oriental-celebrates-groundbreaking-of-mandarin-oriental-miami-hotel-and-residences' }, { name: 'CoStar', date: 'May 21, 2025', url: 'https://www.costar.com/article/1127668286/condo-sales-at-mandarin-orientals-miami-redevelopment-hit-1-billion' }],
  },
  'the-residences-at-shell-bay': {
    text: [
      'The tower stands on a private 150-acre golf property. Its homes have one to four bedrooms, ceilings of 10 feet or more and wraparound terraces. Some penthouses have plunge pools.',
      'Greg Norman designed the 7,250-yard course. There is also a nine-hole par-3 course and a 12-acre practice area.',
      'Homes can be rented, but the developer’s fact sheet sets a minimum stay of 180 days. Check the current condo documents before buying, because rental rules can change.',
    ],
    src: [{ name: 'Developer’s fact sheet', date: 'read December 31, 2026', url: 'https://issuu.com/miltiadiskastanispa/docs/shellbay_factsheet' }],
  },
  '888-brickell-by-dolce-gabbana': {
    text: [
      'Homes have one to four bedrooms, with interiors by the fashion house. They are planned so that an owner can split one into separate suites, each with its own entrance, for guests or for hotel use.',
      'The front is ivory travertine with black steel beams and a bronze cap. At 1,049 feet the tower would match the Waldorf Astoria, now the tallest building in Miami.',
      'Hotel guests and owners would share a pool club, a lounge and a ballroom, and owners would also have rooms of their own.',
    ],
    src: [{ name: 'JDS Development Group', date: 'read December 31, 2026', url: 'https://jdsdevelopment.com/portfolio/888-brickell-avenue' }, { name: 'Dezeen', date: 'April 3, 2024', url: 'https://www.dezeen.com/2024/04/03/dolce-gabbana-first-branded-supertall-hotel-miami/amp/' }],
  },
  'the-st-regis-residences-sunny-isles': {
    text: [
      'There are two towers, each 62 stories and 750 feet tall. The South Tower, built first, has 170 homes. The North Tower will have 150.',
      'The site has 435 feet of oceanfront. The developers say that is the longest of any luxury condo now being built in South Florida.',
      'The South Tower’s foundation was poured over three days in July 2026. It took about 10,000 cubic yards of concrete and is 13 feet thick. The North Tower was due to start late in 2026.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'August 2026', url: 'https://floridayimby.com/2026/08/foundation-work-completed-for-south-tower-of-the-st-regis-residences-sunny-isles-beach-at-18801-collins-avenue.html' }],
  },
  'rivage-bal-harbour': {
    text: [
      'This is a small building for its size: 56 homes on 24 floors. They have three to eight bedrooms and about 3,300 to 13,000 square feet.',
      'The floors curve so that more rooms face the water and neighbors see less of each other. The garden has one pool placed for sunrise and one for sunset, a sculpture garden and two pavilions, one for fitness and one for dining.',
      'Reports differ slightly on the number of homes. The architects, SOM, list 61, while sales reports say 56.',
    ],
    src: [{ name: 'CondoBlackBook', date: 'August 2026', url: 'https://www.condoblackbook.com/blog/august-2026-miami-dade-luxury-preconstruction-condo-updates' }, { name: 'SOM', date: 'read December 31, 2026', url: 'https://www.som.com/projects/rivage-bal-harbour/' }, { name: 'Florida YIMBY', date: 'November 24, 2024', url: 'https://floridayimby.com/?p=30188' }],
  },
  'the-residences-at-six-fisher-island': {
    sizes: '3,872 to 15,000 sq ft',
    text: [
      'Fisher Island is a private 216-acre island, and the developer calls this its last building site. Homes have three to eight bedrooms and run from 3,872 to 15,000 square feet. Some have a private pool and an outdoor kitchen.',
      'The building has two pool decks with cabanas, a spa, a wellness center, a virtual reality game room and a playground. The golf course, tennis courts and yacht marina belong to the Fisher Island Club, not to the building, so ask what membership costs and whether it is separate.',
      'Construction began in September 2024 with a 2026 finish in mind. By September 2026 the balcony glass was going in and the finish was given as late 2026 to 2027. Two penthouses had recently sold for a combined $150 million, and the homes left started at $15 million at that time.',
    ],
    src: [{ name: 'CondoBlackBook', date: 'September 2026', url: 'https://www.condoblackbook.com/blog/september-2026-miami-dade-luxury-preconstruction-condo-updates' }, { name: 'Florida YIMBY', date: 'September 13, 2024', url: 'https://floridayimby.com/2024/09/residences-at-six-fisher-island-breaks-ground-expected-to-complete-in-2026.html' }],
  },
  'the-delmore-surfside': {
    sizes: 'Average over 7,000 sq ft',
    text: [
      'The plan is for 37 homes that each take half a floor or a whole one, with an average of more than 7,000 square feet. They would be sold fully furnished.',
      'The building has two wings, joined near the roof by a 75-foot clear-bottomed pool about 125 feet above the ground. The plan also has an indoor lap pool, a restaurant for residents only and a 20,000-square-foot garden by the beach.',
      'Check the status before anything else. In June 2026 Insurance Business reported that work had been halted since February, because the developer could not get construction insurance, and that no homes had been sold. The developer said it hoped to restart sales toward the end of 2026, once it had a partner, insurance and permits in place.',
    ],
    src: [{ name: 'Insurance Business', date: 'June 23, 2026', url: 'https://www.insurancebusinessmag.com/us/news/property/no-cover-no-buyers-the-insurance-gap-that-stopped-a-1-6bn-surfside-tower-in-its-tracks-580008.aspx' }, { name: 'Florida YIMBY', date: 'February 18, 2026', url: 'https://floridayimby.com/?p=38179' }, { name: 'Architectural Record', date: 'August 19, 2025', url: 'https://www.architecturalrecord.com/articles/17706-zaha-hadid-architects-luxury-development-in-surfside-reaches-critical-milestone' }],
  },
  'south-flagler-house': {
    text: [
      'South Flagler House is two matching 28-story towers on the West Palm Beach waterfront, facing Palm Beach island and the ocean beyond it. The 105 homes have two to five bedrooms.',
      'Both towers reached their full height in November 2025. The interiors are by Pembrooke & Ives. About 50,000 square feet is shared space, including a pool deck, an indoor pickleball court, a theater, a library and card room, private dining rooms and three places to eat.',
      'In September 2025 The Real Deal reported that close to half the homes were presold, according to its sources; the developer would not comment. Prices then ran from $7.9 million to $73 million.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'November 22, 2025', url: 'https://floridayimby.com/?p=36695' }, { name: 'CoStar', date: 'November 24, 2025', url: 'https://www.costar.com/article/2096495808/related-ross-wraps-up-vertical-construction-on-its-first-south-florida-condo-project' }, { name: 'The Real Deal', date: 'September 4, 2025', url: 'https://therealdeal.com/miami/2025/09/04/here-is-west-palm-beachs-condo-pipeline/' }],
  },
  'shore-club-private-collection': {
    sizes: 'About 1,900 to more than 10,000 sq ft in the tower',
    text: [
      'The 49 homes are in three places on one oceanfront site: a new tower, the restored Cromwell building, and a separate beach house of about 8,000 square feet with its own entrance and pool. Homes in the tower have two to six bedrooms.',
      'The tower reached its full height by December 2026. A penthouse there went under contract in 2024 for more than $120 million. It has about 10,500 square feet inside, 7,500 square feet of terraces and a pool on the roof. A contract is not yet a completed sale.',
      'The original 1949 Shore Club beside it becomes a hotel run by Auberge. Owners have their own gym, library, lounge and pool, and can use the hotel’s restaurant and other facilities.',
    ],
    src: [{ name: 'Traded', date: 'December 1, 2026', url: 'https://traded.co/blog/witkoff-and-monroe-capital-top-off-120m-penthouse-project-at-miami-beach-s-shore-club/' }, { name: 'Hospitality Design', date: 'April 1, 2024', url: 'https://hospitalitydesign.com/news/shore-club-resort-residences-auberge-miami-beach/161488' }],
  },
  'four-seasons-private-residences-coconut-grove': {
    sizes: '2,025 to 3,975 sq ft; penthouses up to about 9,690 sq ft',
    text: [
      'This is a Four Seasons building with homes only and no hotel, the first of its kind in Florida. Staff from the brand run it, with housekeeping, butler service, valet and dining at home.',
      'Homes have two to four bedrooms, a private elevator entry and ceilings of 10 to 11 feet. Michele Bönan designed the interiors, with Molteni kitchens and Miele appliances. The four penthouses are far larger, at about 6,430 to 9,690 square feet.',
      'The spa has a cold plunge, a hydromassage pool and saunas. There is also a restaurant, a library, a pool deck and a children’s area. A $323.8 million construction loan was in place in 2026, and in July the structure was starting to rise above the ground floor.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'July 2, 2026', url: 'https://floridayimby.com/?p=40795' }, { name: 'Four Seasons', date: 'April 23, 2024', url: 'https://press.fourseasons.com/news-releases/2024/new-four-seasons-private-residences-in-coconut-grove' }],
  },
  'villa-miami': {
    text: [
      'Every home takes half a floor or a whole one, so there are at most two on each level. Half-floor homes have three or four bedrooms and full-floor homes have four or five. All have terraces on both the sunrise and the sunset side.',
      'The outside is finished in copper. Mario Carbone of Major Food Group designed the kitchens, and the group is to run a restaurant by the water where residents get priority. The sales brochure also shows a boat dock, a floating pool and a rooftop helipad, and says that these still needed permits and might not be built. Ask which are now approved.',
      'The top three floors are a single furnished home with five bedrooms and 12,752 square feet inside. It was priced at $55 million in December 2025.',
    ],
    src: [{ name: 'Villa Miami, in Resident', date: 'December 11, 2025', url: R + 'press-releases/2025/12/11/three-story-estate-in-the-sky-unveiled-at-villa-miami-in-edgewater' }, { name: 'Traded', date: 'May 12, 2026', url: 'https://traded.co/blog/villa-miami-reaches-37th-floor-in-edgewater/' }, { name: 'Developer’s fact sheet', date: '2023', url: 'https://www.miamicondoinvestments.com/wp-content/uploads/2023/04/Villa-Miami-Fact-Sheet-English.pdf' }],
  },
  'surf-house-at-the-surf-club': {
    sizes: '2,262 to 7,780 sq ft',
    text: [
      'Surf House has only 17 homes on 11 floors, with two to five bedrooms. It comes from Fort Partners, the developer of the Four Seasons hotel and homes at The Surf Club, and Four Seasons is to manage it.',
      'Jerome Engelking designed the building, with Kobi Karp as architect of record. Fabrizio Casiraghi is doing the interiors and Peter Wirtz the gardens. The plan has a rooftop pool, a spa with a steam room and sauna, a residents’ club room and a garden with an outdoor kitchen.',
      'Owners are expected to have use of the pools, spa and restaurants at the Four Seasons resort. The exact rights and fees depend on the condo documents, so read that part before you sign.',
    ],
    src: [{ name: 'ManhattanMiami', date: 'read January 1, 2027', url: 'https://www.manhattanmiami.com/miami-pre-construction/surf-house' }],
  },
  'casa-cipriani-miami-beach': {
    text: [
      'The plan for 3611 Collins Avenue joins three things on one oceanfront site: 23 homes, a hotel with 40 suites and a private members club. The Cipriani family is doing it with 13th Floor Investments and Midtown Equities, and Brandon Haw is the architect.',
      'Residents are to have private dining from Cipriani’s chefs, catering at home, a fitness center, a spa and a pool with service. Ask whether club membership comes with a home or costs extra.',
      'The site is now the Westgate South Beach timeshare resort, which the developer’s group bought for $73 million in 2023. When the plan was announced in March 2025, prices were expected to start at about $25 million but were not final.',
    ],
    src: [{ name: 'The Real Deal', date: 'March 25, 2025', url: 'https://therealdeal.com/miami/2025/03/25/13th-floor-midtown-equities-cipriani-plan-miami-beach-tower' }, { name: 'Traded', date: 'March 25, 2025', url: 'https://traded.co/blog/casa-cipriani-lands-on-miami-beach-with-condo-hotel-priced-at-25m/' }],
  },
  'ocean-house-surfside': {
    sizes: '2,100 to 6,300 sq ft; penthouse about 9,476 sq ft',
    text: [
      'Ocean House has 25 homes on 12 floors, right on the beach. They have two to five bedrooms. Arquitectonica designed the building and Carla Guilhem the interiors.',
      'The penthouse covers the whole top floor and has its own roof above it. It has about 9,476 square feet inside and 5,051 square feet of terraces, and was priced at $70 million in January 2026.',
      'Shared spaces include a rooftop pool with a summer kitchen, a spa, a gym with a private training room, a cinema and a game room with a bar. Two buildings from 1951 stood here before. They were emptied as unsafe in 2021.',
    ],
    src: [{ name: 'Ocean House, in Resident', date: 'January 18, 2026', url: 'https://resident.com/amp/story/press-releases/2026/01/18/ocean-house-unveils-70-million-penthouse-in-surfside' }, { name: 'The Real Deal', date: 'August 15, 2024', url: 'https://therealdeal.com/miami/2024/08/15/multiplan-launches-sales-for-oceanfront-surfside-condos' }],
  },
  'surf-row-residences': {
    text: [
      'Surf Row is a low building with 24 homes of one to three bedrooms. Some homes can be joined into a larger one, and some come with a small plunge pool and a summer kitchen. Finished, furnished homes are also offered.',
      'The shared space is over 6,400 square feet. It has a rooftop pool deck with an ocean view, a fire pit, a spa with a sauna and cold plunge, a fitness studio, shared work space and beach service.',
      'A $30.5 million construction loan from Maxim Capital Group was announced in March 2026. Prices started at $1.4 million at that time.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'March 25, 2026', url: 'https://floridayimby.com/?p=38900' }],
  },
  'kempinski-residences-miami': {
    sizes: 'About 2,100 to 3,100 sq ft inside',
    text: [
      'The plan is two 23-story towers joined by a sky bridge on the fourth floor, with 128 homes of two to four bedrooms. There are also six townhomes, and 18 guest suites that only residents can buy. Arquitectonica designed the building and Rockwell Group the interiors.',
      'There are two pool decks, a lap pool, saunas, a cold plunge and a padel court. Indoors there is a restaurant, a library, a screening room, golf and racing simulators, and playrooms for children.',
      'The developer began turning reservations into contracts in September 2026, with 10 percent due at signing and prices from about $3.7 million. Reports differ on the finish: the end of 2029, or early 2030 on the project’s own website.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'July 17, 2026', url: 'https://floridayimby.com/2026/07/41096.html' }, { name: 'Traded', date: 'September 28, 2026', url: 'https://traded.co/blog/dagrosa-s-kempinski-residences-miami-converts-reservations-to-contracts/' }],
  },
  'faena-residences-miami': {
    text: [
      'Faena Residences is two 68-story towers on the Miami River, each about 800 feet tall, with 434 homes between them. They have one to four bedrooms, plus penthouses. The late Rafael Viñoly designed the towers.',
      'A raised bridge joins the two and holds Faena Rose, a private club of about 45,000 square feet. It has an infinity-edge pool over the river, a restaurant and bar, a library, a screening room and a billiards room. At the river there is more than 300 feet of private dock. Ask what the club costs owners.',
      'Work began in November 2026 after an $817 million construction loan closed. About 45 percent of the homes were reported sold at that time, and the finish is planned for 2030.',
    ],
    src: [{ name: 'Traded', date: 'November 13, 2026', url: 'https://traded.co/blog/fortune-international-group-and-kar-properties-break-ground-on-817m-faena-residences-miami-twin-towers/' }, { name: 'The Real Deal', date: 'November 18, 2025', url: 'https://therealdeal.com/miami/2025/11/18/kar-fortune-launch-sales-of-faena-residences-on-miami-river/' }],
  },
  'pagani-residences-miami': {
    sizes: 'About 2,000 to 3,300 sq ft inside',
    text: [
      'There are four homes on most floors, and every one of the 70 is a corner home. They have two to four bedrooms, with water-facing terraces of over 800 square feet. Most ceilings are 11 feet high, and the penthouses have 13-foot ceilings and private pools.',
      'The car maker’s founder, Horacio Pagani, and its design arm worked on the building with the architects A++. It has a rooftop pool, a private marina and a 240-foot boardwalk along the bay. Near the top there is a wellness floor with a gym, a sauna and steam rooms.',
      'A car service run by Prestige Imports is to store, service and deliver owners’ cars, and private garages are sold separately. Work began in May 2026, when prices started at $3.9 million.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'May 16, 2026', url: 'https://floridayimby.com/2026/05/construction-begins-on-30-story-pagani-residences-at-7940-west-drive-in-north-bay-village.html' }, { name: 'CondoBlackBook', date: 'read January 1, 2027', url: 'https://www.condoblackbook.com/north-bay-village/pagani-residences' }],
  },
  'rosewood-residences-hillsboro-beach': {
    sizes: 'About 2,800 to 6,400 sq ft',
    text: [
      'The 12-acre site runs from the ocean to the Intracoastal Waterway, so the property has a beach on one side and a marina with 14 boat slips on the other. Arquitectonica designed the 10-story building and Studio Piet Boon the interiors.',
      'There is a pool on each side, one facing the ocean and one facing the sunset. The wellness center has a spa, a hammam, saunas and cold plunge pools, and there are courts for tennis, paddle tennis, pickleball and bocce. Owners also get guest suites, a cocktail bar and a breakfast bar.',
      'Rosewood is to run the building, with a butler and concierge, a house car, and dining at home. Prices started at $5.95 million in February 2026, when the building reached its full height.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'February 9, 2026', url: 'https://floridayimby.com/2026/02/vertical-construction-tops-out-at-rosewood-residences-hillsboro-beach.html' }],
  },
  'raleigh-at-rosewood-residences': {
    text: [
      'The plan for this three-acre oceanfront site joins the old Raleigh hotel and its two neighbors with a new condo tower. Nahla Capital bought the site for $270 million in October 2025, after the previous developer’s project stalled.',
      'Nahla plans 52 homes, a hotel with fewer than 80 rooms and a private members club. The previous owner had planned 44 homes. A change in the building rules would add two floors to the tower and about 66,000 square feet. The city commission still has to take its final vote on it.',
      'This is an early project. The preservation board still had to approve the design when we last checked, and the developer’s target is to finish by the end of 2031. Older plans and prices from the previous developer no longer apply, so ask for the current ones.',
    ],
    src: [{ name: 'Haute Residence', date: 'November 6, 2026', url: 'https://www.hauteresidence.com/news/miami-beach-commission-gives-first-reading-approval-to-nahla-capitals-raleigh-plans/' }, { name: 'The Real Deal', date: 'March 11, 2026', url: 'https://therealdeal.com/miami/2026/03/11/phil-freedman-joins-compass-for-raleigh-miami-beach-sales' }],
  },
  'waldorf-astoria-pompano-beach': {
    sizes: '2,100 to 6,100 sq ft',
    text: [
      'This is the first Waldorf Astoria building with homes only and no hotel. The 92 homes have two to five bedrooms, each with a private elevator entry, and look over the ocean and the Intracoastal Waterway.',
      'The property has 200 feet of beach and its own marina for nearly two dozen boats. There is a 20,000-square-foot pool deck by the ocean, a spa with sauna and steam rooms, a fitness center, a billiards lounge and a sports simulator.',
      'More than 85 percent of the homes were reported sold in June 2026, and prices started at $2.65 million. The penthouses were $16 million to $20 million. The finish was planned for summer 2027.',
    ],
    src: [{ name: 'Building Design + Construction', date: 'June 2, 2026', url: 'https://www.bdcnetwork.com/building-sector-reports/multifamily-housing/article/55381573/waldorf-astoria-residences-pompano-beach-tops-off' }, { name: 'Hilton', date: 'April 16, 2025', url: 'https://stories.hilton.com/releases/related-group-merrimac-ventures-break-ground-on-waldorf-astoria-residences-pompano-beach' }],
  },
  'andare-residences-by-pininfarina': {
    sizes: '1,800 to over 4,300 sq ft; penthouse about 6,000 sq ft',
    text: [
      'Andare is a 46-story tower on East Las Olas Boulevard, more than 540 feet tall. Pininfarina, the Italian car design house, shaped the building. Homes have wraparound balconies, Italian cabinets, and Sub-Zero and Wolf appliances.',
      'Shared space fills three levels and more than 35,000 square feet. The 10th floor has the gym, a pickleball court and a spa with hot and cold pools. The 11th has dining rooms, a lounge and meeting rooms. Two pools and cabanas are on the roof.',
      'More than half of the homes were reported under contract when work began in May 2025, and most were priced from $2 million to $5 million. The finish was planned for 2027 at that time. A restaurant is planned on the ground floor.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'May 19, 2025', url: 'https://floridayimby.com/2025/05/46-story-andare-residences-breaks-ground-at-521-east-las-olas-boulevard-in-fort-lauderdale.html' }],
  },
  'delano-residences-miami': {
    text: [
      'Delano Residences is planned as a 90-story tower at 400 Biscayne Boulevard, with 421 homes from studios to three bedrooms. Some homes come with their own glass-walled office suite, which is part of the deed.',
      'A public observation floor with a glass deck is planned about 850 feet up, with a pool for the building near 800 feet. The plan also has a members club, a wraparound pool deck, a cafe, a sky restaurant, and a wellness floor with a sauna, steam rooms and cold plunge.',
      'The project was announced in February 2026, with sales due to start that March from $800,000. The Real Deal reported that the tower would likely take about five years to complete. Since visitors will use the observation floor, ask how their entrance is kept apart from the residents’.',
    ],
    src: [{ name: 'Ennismore, the brand’s owner', date: 'read January 1, 2027', url: 'https://ennismore.com/?p=13747' }, { name: 'Traded', date: 'February 19, 2026', url: 'https://traded.co/blog/pmg-and-ennismore-launch-90-story-delano-residences-marking-miami-s-next-supertall/' }, { name: 'The Real Deal', date: 'February 19, 2026', url: 'https://therealdeal.com/miami/2026/02/19/pmg-launches-delano-branded-supertall-in-miami' }],
  },
  'the-links-estates': {
    sizes: 'About 8,500 to over 18,000 sq ft',
    text: [
      'The county lists 12 house lots along Links Drive. Madar Group bought its sites here for $40 million in 2024 and is building six houses, sold as The Mansions on Fisher Island. Each stands on more than 13,000 square feet of land. Portuondo Perotti Architects designed them and ASR Construction is building them.',
      'The houses have rooftop terraces for wellness, private elevators, office suites and four-car garages. The largest is about 18,000 square feet on half an acre. Three were reported sold by May 2026, and the other three were priced from $34 million, with one at $57 million. The sold houses were due between late 2026 and mid-2027.',
      'Fisher Island can be reached only by ferry, boat or helicopter. It has a golf course, tennis and padel courts, a marina and a beach club that was under construction in July 2026. The Fisher Island Club was reported to cost $500,000 to join. Ask whether membership comes with the house, and get the yearly dues in writing.',
    ],
    src: [{ name: 'The Real Deal', date: 'May 26, 2026', url: 'https://therealdeal.com/miami/2026/05/26/madar-group-sells-fisher-island-mansions-asking-106-million/' }, { name: 'Haute Living', date: 'July 2026', url: 'https://hauteliving.com/2026/07/the-mansions-on-fisher-island/793342/' }, { name: 'Josh Stein Realtor', date: 'December 27, 2026', url: 'https://www.joshsteinrealtor.com/?p=68737' }],
  },
  'shorecrest-west-palm-beach': {
    text: [
      'Shorecrest has only four homes on each floor. They have two or three bedrooms, with views over the Intracoastal Waterway to Palm Beach and the ocean. Roger Ferris + Partners designed the tower and Rottet Studio the interiors.',
      'Shared spaces cover 18,355 square feet. The roof has a 75-foot lap pool, a hot tub, a cold plunge, saunas and steam rooms. Inside are a golf simulator, a game lounge, a private dining room and meeting rooms. Equinox is a partner in the amenities.',
      'Related Ross broke ground in April 2026 with a $157 million loan from GoldenTree Asset Management. Prices started at $3.5 million at that time, and the company said the first residents would move in during 2027.',
    ],
    src: [{ name: 'Related Ross, the developer', date: 'April 3, 2026', url: 'https://www.relatedross.com/press-releases/2026-04-03/related-ross-breaks-ground-shorecrest-ushering-new-chapter-west-palm' }],
  },
  '9900-west': {
    sizes: '1,202 to 3,206 sq ft',
    text: [
      '9900 West faces Indian Creek. Homes have two to four bedrooms, 9-foot ceilings, Miele appliances and glass from floor to ceiling. Some have a private roof terrace with an outdoor kitchen.',
      'The roof covers 9,000 square feet, with a saltwater pool, a spa pool and a lounge. Downstairs are a gym, a sauna and cold plunge, a party room with a catering kitchen, a playroom and a pet grooming room. Ten boat slips, for boats up to 30 feet, are sold separately to owners.',
      'Nearly half of the homes were sold by December 2025, and the rest were priced from $3.2 million to $5.1 million. The finish was planned for summer 2026. Ask whether the building has its certificate of occupancy, and when closings start.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'December 11, 2025', url: 'https://floridayimby.com/?p=37047' }, { name: 'CondoBlackBook', date: 'read January 1, 2027', url: 'https://www.condoblackbook.com/bay-harbor-islands/9900-west' }],
  },
  'riva-residenze': {
    sizes: '2,000 to 4,493 sq ft; two penthouses over 8,000 sq ft',
    text: [
      'Riva Residenze carries the name of the Italian yacht maker Riva. It is planned on two waterfront lots with about 200 feet on the Intracoastal Waterway, close to Fort Lauderdale Beach. Arquitectonica designed the tower, and yacht designer Giuseppina Arena the interiors.',
      'Homes have two to six bedrooms, private elevator foyers and ceilings of 10 to 14 feet. Shared spaces cover more than 20,000 square feet on three levels, with a 75-foot lap pool, a spa, a gym, and a deck with an infinity pool high in the building. Reports give six or seven yacht slips, so ask how many there are and whether one comes with the home.',
      'Prices started at $3.5 million in August 2025, when buyers began signing contracts. We have found no report that building has started. Ask for the start date, and what happens to your deposit if it moves.',
    ],
    src: [{ name: 'Traded', date: 'August 5, 2025', url: 'https://traded.co/blog/fort-lauderdale-s-yacht-branded-riva-residenze-converts-to-contract/' }, { name: 'Florida YIMBY', date: 'November 2, 2024', url: 'https://floridayimby.com/2024/11/developers-unveil-first-yacht-branded-residential-tower-riva-residenze-in-fort-lauderdale.html' }],
  },
  'glass-house-boca-raton': {
    sizes: '2,504 to 3,865 sq ft',
    text: [
      'Glass House is on East Palmetto Park Road in downtown Boca Raton, less than a mile from the beach. The 28 homes are on nine floors, with two to four bedrooms. Terraces are 8 to 12 feet deep.',
      'The 10th floor is the shared roof, with a pool, a hot tub, cabanas, an outdoor kitchen and a fire pit. Lower down are a gym with an outdoor lane, a sauna, a steam room, a plunge pool and a lounge for residents. Membership at The Boca Raton resort is offered with some homes only, so ask which.',
      'The building reached its full height on November 20, 2026, and the finish is expected in late 2027. The three- and four-bedroom homes still for sale then started at $3.8 million and went above $8 million.',
    ],
    src: [{ name: 'Mann Report', date: 'November 23, 2026', url: 'https://www.mannpublications.com/mannreport/2026/11/23/glass-house-boca-raton-celebrates-topping-off-marking-major-construction-milestone-in-downtown-boca-raton/' }],
  },
  '619-brickell-by-nobu': {
    sizes: '1,160 to 5,500 sq ft',
    text: [
      'This tower is planned on about two acres by the bay, on part of the First Miami Presbyterian Church property. The church itself stays. Foster + Partners designed the building as five stacked sections that turn toward the water.',
      'Homes have one to five bedrooms. There is more than 90,000 square feet of shared space, with four pools, padel courts, game rooms and a spa. A Nobu restaurant on the ground floor will be open to the public, and a Nobu cafe and bar on the 11th floor is for residents only.',
      'Prices were about $3 million to more than $60 million in June 2026, an average of $2,500 to $2,700 per square foot. The developers reported more than $1 billion in reservations, which are not yet contracts. They said building could start in spring 2027 and take about four and a half years.',
    ],
    src: [{ name: 'The Real Deal', date: 'June 4, 2026', url: 'https://therealdeal.com/miami/2026/06/04/nobu-residences-miami-tower-launches-sales/' }, { name: 'Construction Review', date: 'May 1, 2026', url: 'https://constructionreviewonline.com/nobu-residences-at-619-brickell-miami-75-story-foster-and-partners-tower-launches-sales/' }],
  },
  'edition-residences-edgewater': {
    sizes: '1,922 to 3,760 sq ft',
    text: [
      'The tower is planned on the bay, on the site of the old Biscayne 21 condo building. A long dispute with some of its owners ended in a settlement in September 2026, and demolition began in November. The finish is planned for 2029.',
      'All the homes are large: one bedroom plus a den up to four bedrooms, and three penthouses on three levels. Ceilings are 10 to 14 feet. Arquitectonica designed the tower and Studio Munge the interiors.',
      'Shared spaces cover about 45,000 square feet, with a pool deck, a spa, a screening room, a sports simulator and two pickleball courts. The public Baywalk will run along the water. We found no published deposit plan, monthly fees or rental rules, so ask for all three in writing.',
    ],
    src: [{ name: 'Multi-Housing News', date: 'November 12, 2026', url: 'https://www.multihousingnews.com/two-roads-starts-work-on-miami-condo-tower-after-yearslong-delay/' }, { name: 'CondoBlackBook', date: 'read January 2, 2027', url: 'https://www.condoblackbook.com/edgewater/edition-residences' }, { name: 'Josh Stein Realtor', date: 'December 27, 2026', url: 'https://joshsteinrealtor.com/new-construction/edition-residences-miami-edgewater/' }],
  },
  'ora-by-casa-tua': {
    sizes: '487 to about 2,400 sq ft',
    text: [
      'Every home is sold furnished and finished, from studios to four bedrooms, with larger suites and penthouses on the top floors. Arquitectonica designed the tower and m2atelier the interiors.',
      'Short-term, seasonal and long-term rentals are all allowed, and short stays get their own check-in lobby. The restaurant and club company Casa Tua runs the dining. There are pools with cabanas, a fitness center on two floors, work spaces, a library, a children’s room and a private members club.',
      'A Romanian developer, One United Properties, and its partners committed $43 million to the project in November 2026. Building is expected to start in the first quarter of 2027. Ask what happens to your deposit if that date moves.',
    ],
    src: [{ name: 'Multi-Housing News', date: 'November 11, 2026', url: 'https://www.multihousingnews.com/fortune-one-united-partner-at-1b-miami-condo-project/' }, { name: 'CondoBlackBook', date: 'read January 2, 2027', url: 'https://www.condoblackbook.com/brickell/ora-by-casa-tua' }],
  },
  'lofty-brickell': {
    sizes: '575 to 930 sq ft in the published plans; penthouses are larger',
    text: [
      'LOFTY stands on the Miami River beside The Standard Residences, a tower by the same developers. It topped out in January 2026, and its crown was added in June. Delivery is planned for August 2027.',
      'The homes are studios, one-bedrooms, two-bedrooms and penthouses, sold fully furnished with interiors by INC. Owners may rent them short term on the platform they choose, such as Airbnb or Vrbo.',
      'In June 2026 only seven penthouses were left to buy from the developers, at $2.4 million to $3.5 million. Shared spaces cover 40,000 square feet, with a private marina, a pool deck, a gym, a spa, a cigar lounge and work spaces. A Greek restaurant is planned on the ground floor.',
    ],
    src: [{ name: 'Construction Owners, press release', date: 'June 25, 2026', url: 'https://www.constructionowners.com/ca/press-release/newgard-group-and-two-roads-development-mark-major-construction-milestone-at-one-brickell-riverfront' }, { name: 'CondoBlackBook', date: 'read January 2, 2027', url: 'https://condoblackbook.com/brickell/lofty-brickell/' }],
  },
  'okan-tower': {
    sizes: 'Condo-hotel suites 450 to 1,060 sq ft; condos 695 to 2,075 sq ft',
    text: [
      'Two kinds of home are sold here. The 236 condo-hotel suites on floors 36 to 50 are run by Hilton under a rental program. The 163 condos, called Sky Residences, are above them. A Hilton hotel and about 64,000 square feet of offices fill the floors below.',
      'The pool is on the 70th floor. There is also a pool deck with cabanas, a gym, a yoga studio, a spa with sauna and steam room, a theater, a wine cellar and a children’s playroom.',
      'The tower passed its 50th floor in April 2026. We have found no report that it has reached full height. For a suite, read the Hilton agreement first: it sets the fees and how rental income is split. Published starting prices differ widely, so ask for the current list.',
    ],
    src: [{ name: 'RehubMiami', date: 'October 27, 2026', url: 'https://www.rehubmiami.com/blog/okan-tower-miami-guide' }, { name: 'AOL', date: 'read January 2, 2027', url: 'https://www.aol.com/articles/tulip-shaped-tower-rise-tallest-150000476.html' }],
  },
  'jem-private-residences': {
    sizes: 'About 469 to 2,052 sq ft at launch; Sky Villas are larger',
    text: [
      'JEM is part of Miami Worldcenter. Its condos start on the 43rd floor, above about 530 rental apartments and shops. Homes run from studios to four bedrooms. Reports give 259 or 273 condos.',
      'Arquitectonica designed the tower and Rockwell Group the interiors. The Sky Villas at the top have interiors by Fendi Casa. Condo owners have their own amenity level on the 50th floor. Shared spaces include a 60-foot pool, a gym, a boxing room, a spa with steam, salt and sauna rooms, and a spirits tasting room.',
      'At launch, short-term rentals were not allowed: a home could be rented up to four times a year, for at least 30 days each time. Check that rule in the condo documents. The base of the building was finished in February 2026, and the developer aims to finish in the fourth quarter of 2027.',
    ],
    src: [{ name: 'RehubMiami', date: 'October 27, 2026', url: 'https://www.rehubmiami.com/blog/jem-private-residences-downtown-miami-guide' }, { name: 'PROFILEmiami', date: 'read January 2, 2027', url: 'https://profilemiamire.com/jem-private-residences' }],
  },
  'cove-miami': {
    sizes: '868 to 2,763 sq ft',
    text: [
      'Now also called The Cove Residences, this tower is on the bay in Edgewater. Homes have one to four bedrooms: about 868 square feet for one bedroom, 1,231 to 1,472 for two, 2,142 to 2,304 for three and 2,763 for four.',
      'Shared spaces include a pool by the water, a gym, work spaces, a billiards lounge and a theater. There is private docking for getting out on the bay.',
      'Ground was broken in March 2026, with a $170 million loan, and completion is planned for 2028. Homes listed for sale in late 2026 showed monthly fees of about $1,053 to $3,547. Ask the developer for the budget behind those numbers.',
    ],
    src: [{ name: 'Florida YIMBY', date: 'March 22, 2026', url: 'https://floridayimby.com/2026/03/the-cove-residences-breaks-ground-at-456-ne-29th-street-in-edgewater-miami.html' }, { name: 'Josh Stein Realtor', date: 'read January 2, 2027', url: 'https://joshsteinrealtor.com/new-construction/cove-miami/' }],
  },
};
