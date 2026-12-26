import * as F from '@/components/world/arch/heroBatch16';
const S=new URLSearchParams(location.search), o={lite:S.get('lite')==='1',night:S.get('night')==='1'};
export const NEW_MODELS:any={'the-ritz-carlton-residences-fort-lauderdale-beach':()=>F.createRitzLauderdale(o),'the-delmore-surfside':()=>F.createDelmore(o),'the-rider-residences':()=>F.createRider(o),'surf-house-at-the-surf-club':()=>F.createSurfHouse(o),'7200-collins':()=>F.create7200Collins(o)};
