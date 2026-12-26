// fictional city over HTTP/2 with a delay and a shared bandwidth, shaped like Google's: levels halve, a new index file every 3 levels
const h2=require('http2'),fs=require('fs');const G=fs.readFileSync(__dirname+'/t.glb'),root=[0.9853796631346425, 0.1703728836424929, 0, 0, -0.07406187995875481, 0.4283490938500166, 0.9005730907232598, 0, 0.15343323439735412, -0.8874064087650095, 0.43470462185851594, 0, 979234.0060271495, -5663561.327128692, 2755777.728083825, 1];       // Miami's place on the globe

const S=16000,CX=2500,CY=4500,MAX=+process.env.DEPTH||9,LAT=+process.env.LAT||80,BW=(+process.env.MBIT||60)*1e6/8;let free=0,log=[];
const Q=(b)=>b+(b.includes('?')?'&':'?')+'session=abc';
function node(d,x,y,stop){const s=S/2**d,cx=CX-S/2+(x+.5)*s,cy=CY-S/2+(y+.5)*s,h=Math.min(120,s*.05);
 const n={boundingVolume:{box:[cx,cy,h/2-24,s/2,0,0,0,s/2,0,0,0,h/2+2]},geometricError:d==MAX?0:s/12,refine:'REPLACE'};
 if(d>=0){n.transform=undefined;n.content={uri:Q(`/v1/3dtiles/g/${d}/${x}/${y}.glb`)}}
 if(d<MAX){if(d==stop)n.content?0:0;n.children=[];for(const[i,j]of[[0,0],[1,0],[0,1],[1,1]]){const D=d+1,X=x*2+i,Y=y*2+j;if(D%3==0&&D<MAX){const c=node(D,X,Y,-1);n.children.push({boundingVolume:c.boundingVolume,geometricError:c.geometricError*1.0001,refine:'REPLACE',content:{uri:Q(`/v1/3dtiles/j/${D}/${X}/${Y}.json`)}})}else n.children.push(node(D,X,Y,stop))}}return n}
const wrap=(r,t)=>JSON.stringify({asset:{version:'1.1'},geometricError:r.geometricError*2,root:t?{...r,transform:t}:r});
// one glb placed by its node matrix
const glbs=new Map();function glb(d,x,y){const s=S/2**d,cx=CX-S/2+(x+.5)*s,cy=CY-S/2+(y+.5)*s;const jl=G.readUInt32LE(12),js=JSON.parse(G.subarray(20,20+jl));js.nodes[0].translation=[cx,-24.5,-cy];js.nodes[0].scale=[s,s*.6,s];let j=Buffer.from(JSON.stringify(js));j=Buffer.concat([j,Buffer.alloc((4-j.length%4)%4,32)]);const rest=G.subarray(20+jl),h=Buffer.from(G.subarray(0,20));h.writeUInt32LE(20+j.length+rest.length,8);h.writeUInt32LE(j.length,12);return Buffer.concat([h,j,rest])}
h2.createSecureServer({key:fs.readFileSync(process.env.PEM+'/k.pem'),cert:fs.readFileSync(process.env.PEM+'/c.pem'),allowHTTP1:true,settings:{maxConcurrentStreams:100}},(q,r)=>{const u=q.url.split('?')[0],m=u.match(/\/([gj])\/(\d+)\/(\d+)\/(\d+)/);
 if(u=='/log'){r.writeHead(200,{'access-control-allow-origin':'*'});r.end(JSON.stringify(log));log=[];return}
 let b,t='application/json';if(u.endsWith('root.json'))b=wrap(node(0,0,0,-1),root);else if(m&&m[1]=='j')b=wrap(node(+m[2],+m[3],+m[4],-1));else if(m){b=glb(+m[2],+m[3],+m[4]);t='model/gltf-binary'}else{r.writeHead(404);return r.end()}
 b=Buffer.from(b);const now=Date.now();free=Math.max(now+LAT/2,free)+b.length/BW*1000;log.push([now,m?m[1]+m[2]:'root',b.length]);setTimeout(()=>{if(r.destroyed)return;r.writeHead(200,{'content-type':t,'access-control-allow-origin':'*'});r.end(b)},free-now+LAT/2)}).listen(8443,()=>console.log('up'));
