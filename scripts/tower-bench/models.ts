import * as F from '@/components/world/arch/heroBatch7';
const S=new URLSearchParams(location.search), o={lite:S.get('lite')==='1',night:S.get('night')==='1'};
export const NEW_MODELS:any={'ombelle-residences':()=>F.createOmbelle(o),'natiivo-fort-lauderdale':()=>F.createNatiivoFortLauderdale(o),'hub-miami':()=>F.createHub(o),'one-twenty-brickell-signature-residences':()=>F.createOneTwentySignature(o),'palm-tree-residences-miami':()=>F.createPalmTree(o)};
