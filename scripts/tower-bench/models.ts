import * as F from '@/components/world/arch/heroBatch12';
const S=new URLSearchParams(location.search), o={lite:S.get('lite')==='1',night:S.get('night')==='1'};
export const NEW_MODELS:any={'rivage-bal-harbour':()=>F.createRivage(o),'the-ritz-carlton-residences-west-palm-beach':()=>F.createRitzPalmBeach(o),'mr-c-residences-west-palm-beach':()=>F.createMrCPalmBeach(o),'edgeworth-west-palm-beach':()=>F.createEdgeworth(o),'smart-brickell-iii':()=>F.createSmartLuxe(o)};
