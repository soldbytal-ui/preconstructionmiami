// standalone renderer matching the map's daylight
import * as THREE from 'three';
import { buildTower } from '@/components/world/arch/towerGeometry';
import { HERO_MODELS } from '@/components/world/arch/heroModels';
import { NEW_MODELS } from './models';
import { towerFinish } from '@/components/world/arch/towerFinish';
import { cityEnvironment } from '@/components/world/arch/heroSurface';
const q=new URLSearchParams(location.search), W=+(q.get('w')||700), H=+(q.get('h')||1000);
function sky(){const W=256,H=128,px=new Uint8Array(W*H*4);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=1-y/(H-1),s=t<.5,a=s?t*2:(t-.5)*2;const h=[217,229,232],z=[93,147,180],g=[115,126,128],b=s?z:g;const k=s?Math.pow(a,.6):Math.pow(1-a,2);const cl=s?Math.max(0,Math.sin(x*.078+y*.16)+Math.sin(x*.034-y*.09)-.75)*12:0;const i=(y*W+x)*4;for(let c=0;c<3;c++)px[i+c]=Math.min(255,b[c]+(h[c]-b[c])*k+cl);px[i+3]=255;}const t=new THREE.DataTexture(px,W,H,THREE.RGBAFormat);t.mapping=THREE.EquirectangularReflectionMapping;t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t;}
(async()=>{
 const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:true});r.setPixelRatio(+(q.get('dpr')||1));r.setSize(W,H);r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=0.92;document.body.appendChild(r.domElement);
 const sc=new THREE.Scene();sc.environment=q.get('v')==='new'?cityEnvironment():sky();sc.environmentIntensity=.55;
 sc.add(new THREE.HemisphereLight(0xd8ecff,0x9c9078,1.15));
 const saz=+(q.get('sun')||-40)*Math.PI/180;const sun=new THREE.DirectionalLight(0xffedd3,2.9);sun.position.set(Math.sin(saz)*700,620,Math.cos(saz)*700);sc.add(sun);
 const fill=new THREE.DirectionalLight(0xa9d4ef,.45);fill.position.set(-sun.position.x,300,-sun.position.z);sc.add(fill);
 const d=await(await fetch('/tower-models.json')).json(), slug=q.get('slug')!, p=d.projects.find((x:any)=>x.slug===slug);
 const M=(o:any)=>new THREE.MeshStandardMaterial({vertexColors:true,...o});
 const mats:any={glass:M({metalness:.22,roughness:.25}),slab:M({metalness:.06,roughness:.65}),frame:M({metalness:.33,roughness:.38}),lobby:M({metalness:.08,roughness:.34,emissive:0xffc078,emissiveIntensity:.29}),ground:M({roughness:.92}),stone:M({metalness:.03,roughness:.78}),metal:M({metalness:.55,roughness:.3}),accent:M({metalness:.25,roughness:.35}),railing:M({metalness:.25,roughness:.2,transparent:true,opacity:.24,depthWrite:false,side:THREE.DoubleSide}),lit:M({metalness:.15,roughness:.3,emissive:0xffb469,emissiveIntensity:.22}),pool:M({metalness:.1,roughness:.1,emissive:0x1d8fb5,emissiveIntensity:.22}),landscape:M({roughness:1})};
 const fin=q.get('v')==='fin'?towerFinish({night:q.get('night')==='1'}):null;const model=new THREE.Group();let tris=0;const t0=performance.now();
 if(q.get('v')==='new'&&NEW_MODELS[slug])model.add(NEW_MODELS[slug]());
 else if(q.get('v')!=='gen'&&HERO_MODELS[slug]&&q.get('v')==='hero')model.add(HERO_MODELS[slug]());
 else{const b=buildTower(p,{detail:+(q.get('detail')||2) as any});const inn=new THREE.Group();inn.rotation.x=-Math.PI/2;model.add(inn);for(const[k,g]of Object.entries(b.groups) as any){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(g.positions,3));geo.setAttribute('normal',new THREE.BufferAttribute(g.normals,3));const c=g.colors;for(let i=0;i<c.length;i++)c[i]=c[i]<=.04045?c[i]/12.92:Math.pow((c[i]+.055)/1.055,2.4);geo.setAttribute('color',new THREE.BufferAttribute(c,3));fin?.prepare(k,geo,b.storey,+(q.get('detail')||2) as any);inn.add(new THREE.Mesh(geo,(fin?fin.materials:mats)[k]||mats.stone));}}
 const ms=performance.now()-t0;
 model.traverse((o:any)=>{if(o.isMesh)tris+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});
 sc.add(model);
 if(q.get('ground')!=='0'){const g=new THREE.Mesh(new THREE.CircleGeometry(600,64),new THREE.MeshStandardMaterial({color:0xd9d6cc,roughness:1}));g.rotation.x=-Math.PI/2;g.position.y=-.3;sc.add(g);}
 const hh=p.height, az=+(q.get('az')||25)*Math.PI/180, el=+(q.get('el')||8)*Math.PI/180, zoom=+(q.get('z')||1), ty=+(q.get('ty')||.49)*hh;
 const cam=new THREE.PerspectiveCamera(+(q.get('fov')||26),W/H,1,20000);
 const dist=hh*1.13/2/Math.tan(cam.fov*Math.PI/360)/zoom;
 cam.position.set(Math.sin(az)*Math.cos(el)*dist,ty+Math.sin(el)*dist,Math.cos(az)*Math.cos(el)*dist);cam.lookAt(0,ty,0);
 sc.background=null;r.render(sc,cam);r.render(sc,cam);
 (window as any).__done={tris:Math.round(tris),ms:Math.round(ms),box:new THREE.Box3().setFromObject(model)};
})().catch(e=>{(window as any).__done={err:String(e.stack||e)}});
