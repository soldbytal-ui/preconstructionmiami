import * as F from '@/components/world/arch/heroBatch18';
const S=new URLSearchParams(location.search), o={lite:S.get('lite')==='1',night:S.get('night')==='1'};
export const NEW_MODELS:any={'palma-miami-beach':()=>F.createPalma(o),'glass-house-boca-raton':()=>F.createGlassHouse(o),'the-residences-at-six-fisher-island':()=>F.createSixFisher(o),'cassia-residences':()=>F.createCassia(o),'bungalow-east-residences':()=>F.createBungalowEast(o)};
