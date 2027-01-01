// Every hand-built tower model at once, for the drawing scripts (scripts/skyline-renders, scripts/tower-bench). The site
// itself uses heroIndex.ts, which fetches a model when it is needed: do not import this file from a page or a map.
import { HOME } from './heroIndex';
import * as heroFirst from './heroFirst';
import * as heroFive from './heroFive';
import * as heroBatch2 from './heroBatch2';
import * as heroBatch3 from './heroBatch3';
import * as heroBatch4 from './heroBatch4';
import * as heroBatch5 from './heroBatch5';
import * as heroBatch6 from './heroBatch6';
import * as heroBatch7 from './heroBatch7';
import * as heroBatch8 from './heroBatch8';
import * as heroBatch9 from './heroBatch9';
import * as heroBatch10 from './heroBatch10';
import * as heroBatch20 from './heroBatch20';
import * as heroBatch21 from './heroBatch21';
import * as heroBatch22 from './heroBatch22';
import * as heroBatch23 from './heroBatch23';
import * as heroBatch24 from './heroBatch24';
import * as heroBatch25 from './heroBatch25';
import * as heroBatch26 from './heroBatch26';
import * as heroBatch27 from './heroBatch27';
import * as heroBatch28 from './heroBatch28';
import * as heroBatch29 from './heroBatch29';
import * as heroBatch30 from './heroBatch30';
import * as heroBatch11 from './heroBatch11';
import * as heroBatch12 from './heroBatch12';
import * as heroBatch13 from './heroBatch13';
import * as heroBatch14 from './heroBatch14';
import * as heroBatch15 from './heroBatch15';
import * as heroBatch16 from './heroBatch16';
import * as heroBatch17 from './heroBatch17';
import * as heroBatch18 from './heroBatch18';
import * as heroBatch19 from './heroBatch19';

const FILES: Record<string, any> = { heroFirst, heroFive, heroBatch2, heroBatch3, heroBatch4, heroBatch5, heroBatch6, heroBatch7, heroBatch8, heroBatch9, heroBatch10, heroBatch20, heroBatch21, heroBatch22, heroBatch23, heroBatch24, heroBatch25, heroBatch26, heroBatch27, heroBatch28, heroBatch29, heroBatch30, heroBatch11, heroBatch12, heroBatch13, heroBatch14, heroBatch15, heroBatch16, heroBatch17, heroBatch18, heroBatch19 };
export const HERO_MODELS: Record<string, (o?: { night?: boolean; site?: boolean; lite?: boolean }) => any> = Object.fromEntries(Object.entries(HOME).flatMap(([file, list]) => Object.entries(list).map(([slug, make]) => [slug, FILES[file][make]])));
export { HERO_LITE, HERO_REFLECT, HERO_FACING } from './heroIndex';
