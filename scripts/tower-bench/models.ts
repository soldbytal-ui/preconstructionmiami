import * as F from '@/components/world/arch/heroBatch10';
const S=new URLSearchParams(location.search), o={lite:S.get('lite')==='1',night:S.get('night')==='1'};
export const NEW_MODELS:any={'600-miami-worldcenter':()=>F.createSixHundredWorldcenter(o),'14roc-miami':()=>F.create14ROC(o),'banyan-tree-residences-west-palm-beach':()=>F.createBanyanTree(o),'shorecrest-west-palm-beach':()=>F.createShorecrest(o),'the-berkeley-west-palm-beach':()=>F.createBerkeley(o)};
