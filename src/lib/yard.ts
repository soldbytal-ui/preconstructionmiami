import RENDERS from '@/lib/skyline-renders.json';
import type { SkylineTower } from '@/lib/skyline';
import type { YardTower } from '@/components/next/HeightsYard';
/** Skyline towers that have a picture, in the shape the height yard draws */
export const yardTowers = (list: SkylineTower[]): YardTower[] => list.flatMap((t) => { const r = (RENDERS as Record<string, number[]>)[t.slug]; return r ? [{ slug: t.slug, name: t.name, h: t.heightM, w: r[0], imgH: r[2], about: t.heightSource !== 'published', floors: t.floors }] : []; });
