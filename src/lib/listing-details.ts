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
    ],
    src: [{ name: 'Great Gulf, in Resident', date: 'March 7, 2026', url: R + 'press-releases/2026/03/07/mandarin-oriental-unveils-first-standalone-residences-in-south-florida-with-great-gulf' }],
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
};
