import * as F from '@/components/world/arch/heroBatch15';
const S=new URLSearchParams(location.search), o={lite:S.get('lite')==='1',night:S.get('night')==='1'};
export const NEW_MODELS:any={'shore-club-private-collection':()=>F.createShoreClub(o),'raleigh-at-rosewood-residences':()=>F.createRaleigh(o),'the-perigon':()=>F.createPerigon(o),'aman-residences-miami-beach':()=>F.createAman(o),'ritz-carlton-residences-south-beach':()=>F.createRitzSouthBeach(o)};
