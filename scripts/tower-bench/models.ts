import * as F from '@/components/world/arch/heroBatch9';
const S=new URLSearchParams(location.search), o={lite:S.get('lite')==='1',night:S.get('night')==='1'};
export const NEW_MODELS:any={'mandarin-oriental-residences-west-palm-beach':()=>F.createMandarinWestPalm(o),'house-of-wellness':()=>F.createHouseOfWellness(o),'the-ritz-carlton-residences-pompano-beach':()=>F.createRitzPompano(o),'waldorf-astoria-pompano-beach':()=>F.createWaldorfPompano(o),'viceroy-residences-aventura':()=>F.createViceroyAventura(o)};
