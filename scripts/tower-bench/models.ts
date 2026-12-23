import * as F from '@/components/world/arch/heroBatch8';
const S=new URLSearchParams(location.search), o={lite:S.get('lite')==='1',night:S.get('night')==='1'};
export const NEW_MODELS:any={'cove-miami':()=>F.createCove(o),'icon-beach-residences':()=>F.createIconBeach(o),'hq-residences-miami':()=>F.createHQ(o),'domus-brickell-center':()=>F.createDomusBrickellCenter(o),'sage-intracoastal-residences':()=>F.createSage(o)};
