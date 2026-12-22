import * as F from '@/components/world/arch/heroBatch2';
const S=new URLSearchParams(location.search), o={lite:S.get('lite')==='1',night:S.get('night')==='1'};
export const NEW_MODELS:any={'888-brickell-by-dolce-gabbana':()=>F.create888(o),'ora-by-casa-tua':()=>F.createOra(o),'130-biscayne-boulevard':()=>F.create130Biscayne(o),'cipriani-residences-miami':()=>F.createCipriani(o),'okan-tower':()=>F.createOkan(o)};
