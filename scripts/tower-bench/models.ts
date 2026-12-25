import * as F from '@/components/world/arch/heroBatch13';
const S=new URLSearchParams(location.search), o={lite:S.get('lite')==='1',night:S.get('night')==='1'};
export const NEW_MODELS:any={'w-pompano-beach-hotel-residences':()=>F.createWPompano(o),'shoma-bay':()=>F.createShomaBay(o),'tula-residences':()=>F.createTula(o),'the-residences-at-shell-bay':()=>F.createShellBay(o),'the-st-regis-resort-residences-bahia-mar':()=>F.createStRegisBahiaMar(o)};
