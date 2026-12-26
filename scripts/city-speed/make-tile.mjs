// fictional tile: Draco grid + JPEG, unit square, y up
import fs from 'fs'; import {createRequire} from 'module'; import vm from 'vm';
const src=fs.readFileSync('/home/claude/preconstructionmiami/node_modules/three/examples/jsm/libs/draco/draco_encoder.js','utf8');
const m={exports:{}}; new Function('module','exports','require','__dirname',src+';module.exports=DracoEncoderModule')(m,m.exports,createRequire(import.meta.url),'.');
let d=m.exports(); d=d.then&&!d.Encoder?await new Promise(r=>d.then(x=>{delete x.then;r(x)})):d;
const N=64,P=[],U=[],I=[];for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const b=((i>>3)*5+(j>>3)*3)%7;P.push(i/N-.5,(i%8>1&&j%8>1?b*.012:0),j/N-.5);U.push(i/N,j/N)}
for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;I.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2)}
const e=new d.Encoder(),b=new d.MeshBuilder(),mesh=new d.Mesh(),nv=P.length/3;b.AddFacesToMesh(mesh,I.length/3,new Uint32Array(I));
const pi=b.AddFloatAttributeToMesh(mesh,d.POSITION,nv,3,new Float32Array(P)),ui=b.AddFloatAttributeToMesh(mesh,d.TEX_COORD,nv,2,new Float32Array(U));
e.SetSpeedOptions(3,3);e.SetAttributeQuantization(d.POSITION,12);e.SetAttributeQuantization(d.TEX_COORD,11);e.SetEncodingMethod(d.MESH_EDGEBREAKER_ENCODING);
const o=new d.DracoInt8Array(),len=e.EncodeMeshToDracoBuffer(mesh,o),dr=Buffer.alloc(len);for(let i=0;i<len;i++)dr[i]=o.GetValue(i)&255;
const jpg=fs.readFileSync('t.jpg'),pad=x=>Buffer.concat([x,Buffer.alloc((4-x.length%4)%4)]),a=pad(dr),bin=Buffer.concat([a,pad(jpg)]);
const js={asset:{version:'2.0',copyright:'Test city; Fictional data'},extensionsUsed:['KHR_draco_mesh_compression','KHR_materials_unlit'],extensionsRequired:['KHR_draco_mesh_compression'],scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0}],
meshes:[{primitives:[{attributes:{POSITION:0,TEXCOORD_0:1},indices:2,material:0,extensions:{KHR_draco_mesh_compression:{bufferView:0,attributes:{POSITION:pi,TEXCOORD_0:ui}}}}]}],
materials:[{pbrMetallicRoughness:{baseColorTexture:{index:0},metallicFactor:0},extensions:{KHR_materials_unlit:{}}}],textures:[{source:0}],images:[{bufferView:1,mimeType:'image/jpeg'}],
accessors:[{componentType:5126,count:nv,type:'VEC3',min:[-.5,0,-.5],max:[.5,.08,.5]},{componentType:5126,count:nv,type:'VEC2'},{componentType:5125,count:I.length,type:'SCALAR'}],
bufferViews:[{buffer:0,byteOffset:0,byteLength:dr.length},{buffer:0,byteOffset:a.length,byteLength:jpg.length}],buffers:[{byteLength:bin.length}]};
let j=Buffer.from(JSON.stringify(js));j=Buffer.concat([j,Buffer.alloc((4-j.length%4)%4,32)]);const h=Buffer.alloc(12);h.writeUInt32LE(0x46546C67,0);h.writeUInt32LE(2,4);h.writeUInt32LE(12+8+j.length+8+bin.length,8);
const c=(n,t)=>{const x=Buffer.alloc(8);x.writeUInt32LE(n,0);x.writeUInt32LE(t,4);return x};fs.writeFileSync('t.glb',Buffer.concat([h,c(j.length,0x4E4F534A),j,c(bin.length,0x004E4942),bin]));console.log('glb',fs.statSync('t.glb').size);
