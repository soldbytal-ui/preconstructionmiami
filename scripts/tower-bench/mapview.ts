import * as THREE from 'three';
import mapboxgl from 'mapbox-gl';
import { createArchLayer } from '@/components/world/archLayer';
const q=new URLSearchParams(location.search),W=+(q.get('w')||1200),H=+(q.get('h')||900);
(async()=>{
 const d=await(await fetch('/tower-models.json')).json();const T=d.projects.find((p:any)=>p.slug===q.get('slug'));
 const profs=d.projects.map((p:any)=>({...p,id:p.slug}));
 const c=document.createElement('canvas');c.width=W;c.height=H;c.style.cssText=`width:${W}px;height:${H}px`;document.body.appendChild(c);
 const gl=c.getContext('webgl2',{antialias:true,alpha:true,preserveDrawingBuffer:true,stencil:true,depth:true})!;
 const h:any={};const map:any={getCanvas:()=>c,on:(e:string,f:any)=>h[e]=f,off(){},getZoom:()=>15.8,getCenter:()=>({lng:T.longitude,lat:T.latitude}),getBounds:()=>({getWest:()=>T.longitude-.02,getEast:()=>T.longitude+.02,getSouth:()=>T.latitude-.02,getNorth:()=>T.latitude+.02}),triggerRepaint(){}};
 const A=createArchLayer('x',profs,{night:q.get('night')==='1',sun:{alt:58,az:+(q.get('sunaz')||150)},mobile:false,onShown(){}});A.setSelected(T.slug);
 A.layer.onAdd!(map,gl as any);
 const o=mapboxgl.MercatorCoordinate.fromLngLat([-80.191,25.772],0),s=o.meterInMercatorCoordinateUnits(),m=mapboxgl.MercatorCoordinate.fromLngLat([T.longitude,T.latitude],0);
 const tx=(m.x-o.x)/s,ty=(m.y-o.y)/s,hh=T.height,b=+(q.get('from')||200)*Math.PI/180,dist=hh*+(q.get('d')||2.1),up=hh*+(q.get('up')||.75);
 // camera stands on compass bearing `from` as seen from the tower (0 = north of it)
 const eye=new THREE.Vector3(tx+Math.sin(b)*dist,-ty+Math.cos(b)*dist,up);  // x east, y north, z up
 const cam=new THREE.PerspectiveCamera(32,W/H,5,20000);cam.up.set(0,0,1);cam.position.copy(eye);cam.lookAt(tx,-ty,hh*.5);cam.updateMatrixWorld();
 const root=new THREE.Matrix4().makeTranslation(o.x,o.y,o.z||0).scale(new THREE.Vector3(s,s,s));
 const M=new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(new THREE.Matrix4().makeScale(1,-1,1)).multiply(root.clone().invert());
 let n=0;const st=()=>A.state();const tick=()=>{gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);A.layer.render!(gl as any,M.elements as any);n++;if((st().queued||n<5)&&n<400)requestAnimationFrame(tick);else (window as any).__done={tris:JSON.stringify({n,...st(),shown:st().shown.length}),ms:0}};tick();
})().catch(e=>{(window as any).__done={err:String(e.stack||e)}});
