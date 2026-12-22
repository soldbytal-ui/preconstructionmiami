import * as F from '@/components/world/arch/heroBatch5';
const S=new URLSearchParams(location.search), o={lite:S.get('lite')==='1',night:S.get('night')==='1'};
export const NEW_MODELS:any={'edge-house-miami':()=>F.createEdgeHouse(o),'legacy-at-miami-worldcenter':()=>F.createLegacy(o),'lilli-miami-edgewater':()=>F.createLilli(o),'edition-residences-edgewater':()=>F.createEditionEdgewater(o),'jean-georges-miami-tropic-residences':()=>F.createMiamiTropic(o)};
