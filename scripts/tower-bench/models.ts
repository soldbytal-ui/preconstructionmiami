import * as F from '@/components/world/arch/heroBatch17';
const S=new URLSearchParams(location.search), o={lite:S.get('lite')==='1',night:S.get('night')==='1'};
export const NEW_MODELS:any={'cora':()=>F.createCora(o),'ocean-house-surfside':()=>F.createOceanHouse(o),'la-baia-north':()=>F.createLaBaiaNorth(o),'nora-house':()=>F.createNoraHouse(o),'twenty-sixth-and-2nd-wynwood':()=>F.createTwentySixth(o)};
