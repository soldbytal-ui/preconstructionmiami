/** Cover colors: [background, text, accent]. Each area keeps one color on every page it appears on. */
export const COLORS = {
  green: ['#245545', '#f6f1e4', '#f0b13a'], cobalt: ['#1d3a9a', '#f6f1e4', '#ff8f6b'], marigold: ['#efb035', '#10231d', '#b0301a'],
  red: ['#b93a21', '#fbf3e4', '#ffc64a'], pink: ['#f2b3c6', '#10231d', '#b3261e'], mint: ['#97d3b7', '#10231d', '#a8281a'],
} as const;
const AREA: Record<string, keyof typeof COLORS> = {
  brickell: 'cobalt', 'downtown-miami': 'red', edgewater: 'green', 'midtown-wynwood': 'pink', 'design-district': 'marigold', 'miami-beach': 'mint', 'south-beach': 'pink',
  'sunny-isles-beach': 'marigold', surfside: 'mint', 'bal-harbour': 'green', 'bay-harbor-islands': 'cobalt', 'north-bay-village': 'red', 'key-biscayne': 'mint', 'coconut-grove': 'green',
  'coral-gables': 'red', aventura: 'cobalt', 'hallandale-beach': 'red', hollywood: 'marigold', 'fort-lauderdale': 'cobalt', 'pompano-beach': 'mint', 'boca-raton': 'green',
  'west-palm-beach': 'marigold', 'palm-beach': 'pink', 'north-miami-beach': 'marigold', 'fisher-island': 'green',
};
const names = Object.keys(COLORS) as (keyof typeof COLORS)[];
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
export const coverColor = (key?: string | null) => COLORS[AREA[key || ''] || names[hash(key || '') % names.length]];
/** The color as CSS variables, for a style attribute */
export const paint = (key?: string | null) => { const [bg, on, ac] = coverColor(key); return { '--bg': bg, '--on': on, '--ac': ac } as React.CSSProperties; };
