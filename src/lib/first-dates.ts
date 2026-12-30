/**
 * The first finish date we found for an unfinished project, from the earliest dated Florida YIMBY article that gives one; each sentence was checked
 * on 30 December 2026. "First we found" is not "first ever promised". Shown on the project's own page and in the pipeline file only,
 * never as a ranking. Left out where the article meant another phase, a hotel reopening, or the magazine's own guess.
 */
const FIRST: Record<string, [year: number, day: string, path: string]> = {
  '619-brickell-by-nobu': [2029, '2026-05-01', '2026/05/new-renderings-reveal-nobu-residences-at-619-brickell-in-miamis-brickell-district.html'],
  '888-brickell-by-dolce-gabbana': [2026, '2022-05-26', '2022/05/first-look-inside-jds-development-group-and-major-food-groups-highly-anticipated-supertall-major.html'],
  '9900-west': [2024, '2023-04-02', '2023/04/23-unit-condominium-to-commence-construction-in-q3-2023-at-9900-west-bay-harbor-drive-in-bay-harbor-islands.html'],
  'andare-residences-by-pininfarina': [2027, '2025-05-19', '2025/05/46-story-andare-residences-breaks-ground-at-521-east-las-olas-boulevard-in-fort-lauderdale.html'],
  'baccarat-residences-miami': [2024, '2021-06-10', '2021/06/plans-to-build-75-story-baccarat-residences-brickell-are-moving-forward.html'],
  'bay-harbor-towers': [2026, '2024-09-26', '2024/09/construction-starts-on-luxury-bay-harbor-towers-at-10143-e-bay-harbor-drive-bay-harbor-islands-fl.html'],
  'bentley-residences-sunny-isles': [2026, '2021-04-09', '2021/04/dezer-development-announces-bentley-residences-in-sunny-isles-beach.html'],
  'cipriani-residences-miami': [2025, '2022-02-15', '2022/02/mast-capital-files-plans-for-three-towers-at-former-capital-at-brickell-site-in-miami.html'],
  'edition-residences-edgewater': [2026, '2023-04-29', '2023/04/the-edition-residences-edgewater-planned-for-2121-n-bayshore-dr-miami-florida-33137.html'],
  'glass-house-boca-raton': [2026, '2024-02-03', '2024/02/glass-house-slated-for-2025-groundbreaking-at-280-e-palmetto-park-road-boca-raton-fl.html'],
  'jean-georges-miami-tropic-residences': [2027, '2024-11-05', '2024/11/jean-georges-miami-tropic-residences-to-offer-329-luxury-condos-at-3501-ne-1st-ave-miami-fl.html'],
  'lofty-brickell': [2024, '2021-09-12', '2021/09/newgard-development-group-plans-short-term-rental-tower-across-from-brickell-city-centre.html'],
  'mandarin-oriental-north-tower': [2029, '2024-11-21', '2024/11/interior-renderings-unveiled-for-the-residences-at-mandarin-oriental-in-miami.html'],
  'mercedes-benz-places-miami': [2027, '2024-02-27', '2024/02/jds-development-partners-with-mercedes-benz-for-branded-67-story-condo-tower-in-brickell-miami.html'],
  'olara-west-palm-beach': [2026, '2023-05-05', '2023/05/olara-slated-for-2026-delivery-at-1919-and-1911-n-flagler-drive-west-palm-beach-florida.html'],
  'origin-residences': [2025, '2023-06-18', '2023/06/origin-residences-set-for-2025-release-at-9760-west-bay-harbor-drive-bay-harbor-islands-florida.html'],
  'pagani-residences-miami': [2027, '2024-03-07', '2024/03/riviera-horizons-and-pagani-team-up-for-the-worlds-first-pagani-residences-in-miamis-north-bay-village.html'],
  'palma-miami-beach': [2026, '2024-04-18', '2024/04/palma-miami-beach-residences-set-for-666-71st-st-miami-beach-fl.html'],
  'rosewood-residences-hillsboro-beach': [2026, '2023-04-11', '2023/04/renderings-revealed-for-rosewood-residences-hillsboro-beach-on-millionaires-mile.html'],
  'shoma-bay': [2023, '2022-02-19', '2022/02/shoma-group-announces-new-21-story-mixed-use-development-shoma-bay-in-north-bay-village.html'],
  'sixth-and-rio': [2024, '2023-05-02', '2023/05/sixth-rio-planned-for-2024-delivery-at-501-se-6th-avenue-fort-lauderdale-florida.html'],
  'south-flagler-house': [2025, '2022-05-31', '2022/05/frisbie-group-and-hines-officially-launch-sales-for-south-flagler-house-in-west-palm-beach.html'],
  'st-regis-residences-brickell': [2025, '2022-10-21', '2022/10/the-st-regis-residences-miami-slated-for-1809-brickell-avenue-miami-florida-33129.html'],
  'surf-row-residences': [2024, '2022-06-05', '2022/06/plans-unveiled-for-surf-row-residences-at-8800-collins-avenue-in-surfside.html'],
  'the-perigon': [2025, '2022-03-18', '2022/03/mast-capital-and-starwood-capital-group-launch-reservations-for-the-perigon-in-miami-beach.html'],
  'the-residences-at-1428-brickell': [2027, '2024-01-11', '2024/01/ytech-commences-demolition-of-site-for-the-residences-at-1428-brickell.html'],
  'the-rider-residences': [2026, '2025-02-19', '2025/02/terra-breaks-ground-on-upland-park-in-west-miami-dade-a-1-billion-transit-oriented-development.html'],
  'the-ritz-carlton-residences-pompano-beach': [2025, '2021-12-16', '2021/12/fortune-international-group-and-oak-capital-announce-the-launch-of-the-ritz-carlton-residences-pompano-beach.html'],
  'the-st-regis-residences-sunny-isles': [2026, '2022-03-23', '2022/03/faa-approves-heights-for-st-regis-residences-in-sunny-isles-beach.html'],
  'twenty-nine-indian-creek': [2025, '2023-02-20', '2023/02/jmh-development-reveals-new-renderings-for-twenty-nine-indian-creek-in-miami-beach.html'],
  'waldorf-astoria-residences-miami': [2025, '2021-06-19', '2021/06/yimby-tours-the-experiential-sales-gallery-for-pmgs-1049-ft-waldorf-astoria-miami.html'],
};

/** Nothing when the date has not moved, or when the listing gives no single year. */
export function firstDate(slug: string, now?: string | null) {
  const f = FIRST[slug], year = Number(/20\d\d/.exec(now || '')?.[0]);
  if (!f || !year || year <= f[0]) return null;
  const day = new Date(f[1] + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  return { first: f[0], now: year, day, iso: f[1], source: 'Florida YIMBY', url: 'https://floridayimby.com/' + f[2] };
}
