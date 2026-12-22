import * as F from '@/components/world/arch/heroBatch6';
const S=new URLSearchParams(location.search), o={lite:S.get('lite')==='1',night:S.get('night')==='1'};
export const NEW_MODELS:any={'st-regis-residences-brickell':()=>F.createStRegisBrickell(o),'lofty-brickell':()=>F.createLofty(o),'andare-residences-by-pininfarina':()=>F.createAndare(o),'viceroy-residences-fort-lauderdale':()=>F.createViceroyFortLauderdale(o),'the-standard-residences-brickell':()=>F.createStandardBrickell(o)};
