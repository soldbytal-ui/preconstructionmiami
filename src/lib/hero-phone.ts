import MAP from './hero-phones.json';
/** The small upright copy of an opening picture that phones get, if there is one (scripts/hero-phones.py). Server only. */
export const heroPhone = (url: string | null | undefined): string | null => { const n = url && (MAP as Record<string, string>)[url]; return n ? `/hero/${n}.webp` : null; };
