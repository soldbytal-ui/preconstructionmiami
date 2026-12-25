import * as F from '@/components/world/arch/heroBatch14';
const S=new URLSearchParams(location.search), o={lite:S.get('lite')==='1',night:S.get('night')==='1'};
export const NEW_MODELS:any={'pagani-residences-miami':()=>F.createPagani(o),'riva-residenze':()=>F.createRiva(o),'four-seasons-private-residences-coconut-grove':()=>F.createFourSeasonsGrove(o),'ocean-terrace-residences':()=>F.createOceanTerrace(o),'kempinski-residences-miami':()=>F.createKempinski(o)};
