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
};
