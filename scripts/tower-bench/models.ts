import * as F from '@/components/world/arch/heroBatch11';
const S=new URLSearchParams(location.search), o={lite:S.get('lite')==='1',night:S.get('night')==='1'};
export const NEW_MODELS:any={'olara-west-palm-beach':()=>F.createOlara(o),'oasis-hallandale':()=>F.createOasisWest(o),'oasis-hallandale-east-tower':()=>F.createOasisEast(o),'miami-design-residences':()=>F.createMiamiDesignResidences(o),'the-william-residences':()=>F.createWilliam(o),'south-flagler-house':()=>F.createSouthFlaglerHouse(o)};
