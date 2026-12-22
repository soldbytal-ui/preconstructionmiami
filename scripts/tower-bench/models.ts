import * as F from '@/components/world/arch/heroBatch4';
const S=new URLSearchParams(location.search), o={lite:S.get('lite')==='1',night:S.get('night')==='1'};
export const NEW_MODELS:any={'bentley-residences-sunny-isles':()=>F.createBentley(o),'the-st-regis-residences-sunny-isles':()=>F.createStRegisSunnyIsles(o),'e11even-residences-beyond':()=>F.createE11evenBeyond(o),'jem-private-residences':()=>F.createJem(o),'anantara-miami-resort-residences':()=>F.createAnantara(o)};
