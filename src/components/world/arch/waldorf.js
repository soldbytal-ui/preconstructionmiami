// Waldorf Astoria Residences Miami — exterior massing, in metres.
// +X east, +Y up, -Z north. Origin = Miami-Dade parcel union centroid at grade.
// Lot centroid 25.777480 N, 80.188945 W. Standalone, no external assets.
const SIDE = 37.67; // 123 ft 7 in, square, from the Sieger Suarez penthouse plan.
const BASE_SIDE = 27.67; // grade, 5 m inset on each side of the plinth
const JOINT_HEIGHT = 1.20;
const SETBACK = 1.20;   // measured from each of the two adjacent plates
const POOL_DECK = 62.40;
const GARAGE_NORTH = -21.00;

// Work in the NE 3rd Street grid. Bake its bearing into the merged geometry.
const BEARING = 2.045 * Math.PI / 180;
const CORE = [15.15, -1.05]; // estimated from the penthouse plan over the parcel
// Dissolved county tax polygons 0101080301160 through 1190, simplified at 35 mm.
// NE, NW, SW, then the curved Biscayne corner. Coordinates are local X/Z.
const LOT = [
  [40.421,-23.919], [-44.090,-23.931], [-44.009,23.388], [39.351,23.415],
  [40.672,23.311], [43.095,22.562], [44.090,21.956], [44.970,21.192],
  [45.709,20.291], [46.287,19.279], [46.686,18.185], [46.897,17.039],
  [46.865,14.503], [44.277,-0.645]
];

// Top Y, centre X/Z from core, facade divisions. All cubes share the
// street bearing. Cube 1 is the only tapered element. Its top includes
// the 1.2 m joint. Coordinates preserve the previous nine plan offsets.
const TIERS = [
  [ 48.80,  0.35,  0.50, 15],
  [ 84.00,  6.40, -0.30, 11],
  [116.00,  0.35, -0.75, 10],
  [151.20,  0.00,  0.00, 11],
  [183.20, -2.30, -1.75, 10],
  [215.20,  2.15,  1.70, 10],
  [250.40,  0.00,  0.00, 11],
  [283.00, -2.10, -1.90, 10],
  [319.74,  6.45,  3.90, 12]
];

// The wider hotel plate shares the north facade line of the garage.
// Depth comes from that plane and the retained hotel centre.
function plate(index) {
  const [roof,dx,dz,floors] = TIERS[index];
  const x = CORE[0]+dx, z = CORE[1]+dz;
  const hx = index === 1 ? 43.00/2 : SIDE/2;
  const hz = index === 1 ? z-GARAGE_NORTH : SIDE/2;
  return { roof, floors, x, z, hx, hz };
}

/** Add with scene.add(build(THREE)). No loaders, scene lights or global state. */
export function build(THREE) {
  const group = new THREE.Group();
  group.name = 'Waldorf Astoria Residences Miami';
  const finishes = {
    glass:  [0xe0e9ef, 0.32, 0.18],
    slab:   [0xf2f4f6, 0.56, 0.03],
    frame:  [0x3d464c, 0.48, 0.23],
    accent: [0xd5e0e6, 0.34, 0.16],
    stone:  [0xfffcf7, 0.51, 0.10],
    lobby:  [0xfff2da, 0.20, 0.08],
    ground: [0xfafbf9, 0.84, 0.00]
  };

  // One merged indexed mesh per finish plus one instanced palm batch.
  // Separate corners give sharp normals. Neutral vertex tints soften the
  // shadow under a projecting cube even without a shadow map.
  const batches = {};
  for (const name of Object.keys(finishes)) {
    batches[name] = { positions: [], colors: [], indices: [] };
  }

  // Linear vertex tints let one finish cover different stone, planting and water.
  const rgb = hex => new THREE.Color(hex).toArray();
  const shade = (tint, light) => tint.map(v => v * light);
  function vertex(batch, xyz, tint) {
    batch.positions.push(...xyz);
    const color = typeof tint === 'number' ? [tint, tint, tint] : tint;
    for (const c of color) batch.colors.push(Math.round(Math.min(1, c) * 255));
  }

  function quad(name, a, b, c, d, bottom = 1, top = bottom) {
    const batch = batches[name], i = batch.positions.length / 3;
    vertex(batch,a,bottom);
    vertex(batch,b,bottom);
    vertex(batch,c,top);
    vertex(batch,d,top);
    batch.indices.push(i, i+1, i+2, i, i+2, i+3);
  }

  function tri(name, a, b, c, tint, tip = tint) {
    const batch = batches[name], i = batch.positions.length / 3;
    vertex(batch,a,tint);
    vertex(batch,b,tint);
    vertex(batch,c,tip);
    batch.indices.push(i, i+1, i+2);
  }

  const soffit = 8.6;
  const plinthHeight = TIERS[0][0] - JOINT_HEIGHT;
  const lobbyPitch = plinthHeight / TIERS[0][3];
  const baseScale = y => 1 - (1 - BASE_SIDE/SIDE) * Math.max(0, 1 - y/plinthHeight);

  // A vertical joint fits inside the intersection of the two inset
  // rectangles. This gives a constant-height reveal even at a large jog.
  function joint(a,b) {
    const west  = Math.max(a.x-a.hx,b.x-b.hx) + SETBACK;
    const east  = Math.min(a.x+a.hx,b.x+b.hx) - SETBACK;
    const north = Math.max(a.z-a.hz,b.z-b.hz) + SETBACK;
    const south = Math.min(a.z+a.hz,b.z+b.hz) - SETBACK;
    const outline = [[west,south],[east,south],[east,north],[west,north]];
    const lo = a.roof-JOINT_HEIGHT, hi = a.roof;
    for (let i=0; i<4; i++) {
      const [x0,z0] = outline[i], [x1,z1] = outline[(i+1)%4];
      quad('glass',[x0,lo,z0],[x1,lo,z1],[x1,hi,z1],[x0,hi,z0],0.040,0.012);
    }
  }

  let base = 0;
  const plates = TIERS.map((_,i) => plate(i));
  plates.forEach((current,index) => {
    const id = index+1;
    const { roof, floors, x, z, hx, hz } = current;
    const next = plates[index+1];
    const height = roof-base;
    const wallTop = next ? height-JOINT_HEIGHT : height;
    const pitch = wallTop/floors;

    function point(u,y,v) {
      const scale = id === 1 ? baseScale(y) : 1;
      return [x+u*scale, base+y, z+v*scale];
    }
    // SW, SE, NE, NW, wound upward.
    function ring(y, projection = 0) {
      const w=hx+projection, d=hz+projection;
      return [point(-w,y,d),point(w,y,d),point(w,y,-d),point(-w,y,-d)];
    }

    // Edge of a slab, including the very short top and bottom returns.
    function band(name, lo, hi, projection) {
      const a = ring(lo), b = ring(lo, projection);
      const c = ring(hi, projection), d = ring(hi);
      for (let i = 0; i < 4; ++i) {
        const j = (i + 1) % 4;
        quad(name, b[i], b[j], c[j], c[i]);
        if (projection > 0) {
          quad(name, a[i], a[j], b[j], b[i]);
          quad(name, c[i], c[j], d[j], d[i]);
        }
      }
    }

    // A flush 16 cm frame marks the edge where an overhang hides the
    // joint from below. The recessed glazing itself is exactly 1.2 m high.
    const edge = 0.16;
    if (id === 1) entranceCut(ring,pitch);
    else {
      // Distinguish the silver soffit from the narrower shadow reveal.
      // A nearly black underside would visually thicken every cantilever.
      quad('slab', ...ring(0).reverse(), 0.27);
    }
    if (next) {
      band('frame', wallTop-edge, wallTop, 0);
      quad('frame', ...ring(wallTop), 0.72);
      joint(current,next);
    } else {
      quad('accent', ...ring(height));
      band('slab', height-0.32, height, 0.075);
    }

    for (let side=0; side<4; side++) {
      const half = side%2 === 0 ? hx : hz;
      const depth = side%2 === 0 ? hz : hx;
      // Local horizontal coordinate on the S, E, N and W faces respectively.
      function face(s, y, outset = 0) {
        const r = depth+outset;
        switch (side) {
          case 0: return point(s, y, r);
          case 1: return point(r, y, -s);
          case 2: return point(-s, y, -r);
          default: return point(-r, y, s);
        }
      }

      // Clip both mullions and glass to the actual recess on the east base.
      const recess = id === 1 && side === 1;
      const sill = 4*pitch + 0.09, head = 5*pitch - 0.09, jamb = 7.4;
      function panel(name, left, right, lo, hi, low, high, outset = 0) {
        const tint = y => low + (high-low)*(y-lo)/(hi-lo);
        function draw(l,r,b,t) {
          if (r<=l || t<=b) return;
          quad(name, face(l,b,outset), face(r,b,outset), face(r,t,outset),
            face(l,t,outset), tint(b), tint(t));
        }
        if (recess && left<jamb && right>-jamb && lo<head && hi>sill) {
          draw(left,right,lo,sill);
          draw(left,right,head,hi);
          draw(left,-jamb,sill,head);
          draw(jamb,right,sill,head);
        } else draw(left,right,lo,hi);
      }
      if (recess) {
        const perimeter = d => [face(-jamb,sill,d),face(jamb,sill,d),
          face(jamb,head,d),face(-jamb,head,d)];
        const a = perimeter(0), b = perimeter(-1.55);
        quad('glass',...b,0.30,0.13);
        for (let i=0; i<4; i++) {
          const j = (i+1)%4;
          quad(i===0 ? 'slab' : 'frame',a[i],a[j],b[j],b[i],0.66,0.34);
        }
        quad('frame',face(-jamb,sill+0.94),face(jamb,sill+0.94),
          face(jamb,sill+1.03),face(-jamb,sill+1.03),0.75);
      }

      const overhang = next ? [
        next.z+next.hz-z-hz, next.x+next.hx-x-hx,
        z-hz-next.z+next.hz, x-hx-next.x+next.hx
      ][side] : 0;
      const shadow = Math.min(0.30, Math.max(0, overhang)*0.065);
      const start = id === 1 ? soffit : 0;
      const end = next ? wallTop-edge : height-0.32;
      const crown = height - 4*pitch;
      const divisions = id === 1 ? 12 : 20;
      const step = 2*half/divisions;
      const mullion = id === 1 ? 0.076 : 0.106;

      // Continuous vertical strips, never a mesh or a box per window.
      // Mullions are flush inlays. Only the floor edges project from the glass.
      for (let k = 0; k < divisions; ++k) {
        const left = -half + k * step, right = left + step;
        const a = left + mullion / 2, b = right - mullion / 2;
        // Keep one glass material for restyling. Lighter vertex values
        // distinguish the silver hotel plate from the upper residences.
        const phase = (k + 0.5) * Math.PI / divisions;
        const variation = 0.085*Math.cos(phase) + 0.047*Math.sin(phase*7);
        const light = id === 2 ? 0.94 + variation*0.40 : 0.658 + variation;
        // Subtle change in reflected brightness with elevation.
        const sky = 1.165 - (base+height*0.5)/650;
        panel('frame', k ? left - mullion/2 : left, a, start, end, 1, 1);
        if (k === divisions - 1) panel('frame', b, right, start, end, 1, 1);
        if (id === 1) {
          // Bright interior backing behind warm transparent glazing, on
          // every side of the taper. The entry cut stays open below it.
          panel('stone', a, b, start, end, 0.94, 0.69, -0.08);
          panel('lobby', a, b, start, end, 0.81+variation, 0.58+variation);
        } else if (id === 9) {
          panel('glass', a, b, start, crown, light * 0.83, light * 0.75);
          panel('accent', a, b, crown, end, light * 0.85, light * 0.97);
        } else {
          const breakY = end - Math.max(pitch, overhang * 0.85);
          const baseTint = id === 2 ? 0.975 : light*sky;
          const headTint = id === 2 ? light*0.88 : light*sky*0.88;
          panel('glass', a, b, start, breakY, baseTint, headTint);
          panel('glass', a, b, breakY, end, headTint, headTint*(1-shadow));
        }
      }

      // Only the large dark horizontal areas visible in the Bayfront render.
      // The upper openings are simplified to dark bands.
      if (side === 1) {
        const slot = (a, b, y, h) => panel('frame', a, b, y, y+h, 0.70, 0.94, 0.035);
        if (id === 4) {
          slot(-15.0, -8.3, 1.0, pitch*1.25);
          slot(  8.3, 15.0, 1.0, pitch*1.25);
        }
        if (id === 9) slot(-5.9, 5.9, crown-pitch, pitch*0.85);
      }
    }

    for (let f = 1; f < floors; ++f) {
      const y = f * pitch;
      if (y >= wallTop-0.001 || (id === 1 && y < soffit)) continue;
      band('slab', y - 0.09, y + 0.09, 0.065);
    }
    base = roof;
  });

  // Clip the inclined curtain wall along the diagonal seen in the arrival view
  // and the submitted east elevation. Fold the cut edge back to the canopy.
  function entranceCut(ring, pitch) {
    const inner = ring(soffit, -3.3);
    const cornerY = [0.65, 8.18, 1.35, 0.65]; // SW, SE, NE, NW
    for (let side = 0; side < 4; side++) {
      const j = (side + 1) % 4;
      const point = (t, y, out = 0) => {
        const r = ring(y, out);
        return r[side].map((v,k) => v + t * (r[j][k] - v));
      };
      // The north and west returns continue the tapered glass down to a
      // low stone shoe. The two public frontages retain the cutaway entry.
      if (side >= 2) {
        const glow = rgb(0xfff0cb);
        quad('stone',point(0,0),point(1,0),point(1,0.34),point(0,0.34),rgb(0x514c49));
        quad('stone',point(0,0.32,-0.17),point(1,0.32,-0.17),
          point(1,soffit,-0.17),point(0,soffit,-0.17),shade(glow,0.44),glow);
        quad('lobby',point(0,0.34),point(1,0.34),point(1,soffit),point(0,soffit),0.18,0.92);
        for (let k=0; k<12; k++) {
          const t = k/12;
          quad('frame',point(t,0.34,0.02),point(t+0.003,0.34,0.02),
            point(t+0.003,soffit,0.02),point(t,soffit,0.02),0.72);
        }
        for (const y of [pitch,2*pitch]) {
          quad('frame',point(0,y-0.045,0.02),point(1,y-0.045,0.02),
            point(1,y+0.045,0.02),point(0,y+0.045,0.02),0.78);
        }
        continue;
      }
      const ceiling = t => inner[side].map((v,k) => v + t * (inner[j][k] - v));
      const edge = t => side === 0
        ? 0.65 + 7.53 * Math.min(1, t * 2)
        : cornerY[side] + (cornerY[j] - cornerY[side]) * t;
      for (let k = 0; k < 12; k++) {
        const a = k/12, b = (k+1)/12;
        const u = edge(a), v = edge(b);
        quad('stone',point(a,u,-0.08),point(b,v,-0.08),
          point(b,soffit,-0.08),point(a,soffit,-0.08),0.58,0.90);
        quad('lobby',point(a,u),point(b,v),point(b,soffit),point(a,soffit),0.45,0.80);
        quad('frame',point(a,u-0.2),point(b,v-0.2),point(b,v),point(a,u),0.6);
        quad('frame',point(b,v-0.2),point(a,u-0.2),ceiling(a),ceiling(b),0.48,0.95);
        quad('frame',point(a-0.0014,u,0.018),point(a+0.0014,u,0.018),
          point(a+0.0014,soffit,0.018),point(a-0.0014,soffit,0.018),0.52,0.96);
        for (const y of [pitch, 2*pitch]) {
          if (Math.min(u,v) >= y-0.075) continue;
          const end = Math.max(u,v) <= y-0.075 ? 1 : (y-0.075-Math.min(u,v))/Math.abs(u-v);
          const l = u <= v ? a : b-(b-a)*end, r = u <= v ? a+(b-a)*end : b;
          quad('slab',point(l,y-0.075,0.03),point(r,y-0.075,0.03),
            point(r,y+0.075,0.03),point(l,y+0.075,0.03),0.54);
        }
      }
    }
    quad('frame', ...ring(soffit).reverse(), 0.70);
  }

  // Boxes are emitted directly into the shared buffers. Omit hidden bottoms
  // except under overhanging pieces. All top faces wind toward +Y.
  function flat(name, x0,x1,z0,z1,y, tint, far = tint) {
    quad(name,[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0],tint,far);
  }
  function box(name, x0,x1,z0,z1,y0,y1, tint = 1, bottom = false) {
    const p = y => [[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]];
    const a = p(y0), b = p(y1);
    const toe = typeof tint === 'number' ? tint*0.69 : shade(tint,0.69);
    for (let i=0; i<4; i++) {
      const j = (i+1)%4;
      quad(name,a[i],a[j],b[j],b[i],toe,tint);
    }
    quad(name,...b,tint);
    if (bottom) quad(name,...a.reverse(),tint);
  }
  const stone = (...args) => box('stone',...args);
  const black = rgb(0x30323a), cream = rgb(0xe6dac7), gold = rgb(0xeac382);
  const green = rgb(0x486739), water = rgb(0x4facbf);
  const palms = [];

  function lobby() {
    // Clear hotel glazing, two transoms and a recessed warm back wall.
    // The inset is also the weather canopy. The separate garage is to the west.
    stone(3.1,25.4,-11.15,5.7,0,soffit,rgb(0xb99271));
    stone(3.1,27.9,-12.55,8.8,0,0.30,cream);
    stone(3.1,8.35,-12.55,8.8,0,soffit,black);
    stone(3.2,27.9,-12.55,-11.15,0,soffit,black);
    for (let i=0; i<7; i++) {
      const x = 8.45 + 2.36*i;
      stone(x,x+0.28,5.7,5.82,0.3,8.36,cream);
      if (i%2===0) {
        stone(x+0.28,x+1.83,5.7,5.76,0.3,8.3,black);
        quad('lobby',[x+1.86,0.3,5.8],[x+2.58,0.3,5.8],[x+2.58,8.3,5.8],[x+1.86,8.3,5.8],0.44,1);
      }
    }
    // South entrance and Biscayne amenity frontage. The darker toe and
    // limestone sill make the joint with the paving read without shadow maps.
    function glazing(x,z,dx,dz,count) {
      const pos = (t,y,d=0) => [x+dx*t-dz*d,y,z+dz*t+dx*d];
      const face = (mat,a,b,lo,hi,low,high=low,d=0) =>
        quad(mat,pos(a,lo,d),pos(b,lo,d),pos(b,hi,d),pos(a,hi,d),low,high);
      face('lobby',0,count,0.3,1.4,0.04,0.34);
      face('lobby',0,count,1.4,soffit,0.34,0.85);
      for (let i=0; i<=count; i++) face('frame',i-0.025,i+0.025,0.30,soffit,0.53,0.85,0.016);
      for (const y of [lobbyPitch, 2*lobbyPitch]) face('frame',0,count,y-0.05,y+0.05,0.78,0.78,0.02);
    }
    glazing(8.35,8.8,1.955,0,10);
    glazing(27.9,8.8,0,-2.135,10);
    for (let i=0; i<8; i++) {
      const z = -11.0 + 2.09*i;
      stone(25.40,25.53,z,z+0.32,0.3,8.4,cream);
      if (i%3!==1) stone(25.41,25.52,z+0.32,z+1.65,0.3,8.35,black);
    }

    // Stone blade with slanted head on the east elevation, and low plinths
    // under the portions of the cut where the facade returns to the ground.
    const pier = rgb(0x5c5551);
    // Follow the new taper on the outside only. Keep the portal, recessed
    // lobby glazing and load-bearing columns upright on the arrival axis.
    const eastFace = y => CORE[0]+TIERS[0][1]+SIDE/2*baseScale(y)+0.115;
    const blade = [[eastFace(0),0,5.1],[eastFace(0),0,-2.2],
      [eastFace(8.53),8.53,-2.2],[eastFace(9.36),9.36,5.1]];
    const back = blade.map(([,y,z])=>[27.85,y,z]);
    quad('stone',...blade,shade(pier,0.38),pier);
    for (let i=1; i<=3; i++) {
      const j = (i+1)%4;
      quad('stone',blade[j],blade[i],back[i],back[j],pier,shade(pier,0.64));
    }
    stone(1.74,29.32,-14.30,-12.5,0,1.65,black);
    stone(1.75,3.32,-12.55,13.26,0,1.05,black);
    stone(3.1,8.3,-12.55,13.26,0,0.74,black);

    // Portal with brass grille and a dark surround. A low-emission inset and
    // narrow luminous soffit strips are part of the same lobby material.
    for (const [x0,x1,y0,y1] of [[15.85,18.45,0.02,8.51],[23.05,25.65,0.02,8.51],[18.45,23.05,4.94,8.51]]) {
      stone(x0,x1,8.81,9.02,y0,y1,black,true);
      for (let x=x0; x<x1-0.12; x+=0.23) {
        const finish = shade(gold,0.66+0.26*Math.sin(15*x));
        quad('stone',[x,y0,9.06],[x+0.065,y0,9.11],[x+0.065,y1,9.11],[x,y1,9.06],finish,gold);
        quad('stone',[x+0.065,y0,9.11],[x+0.12,y0,9.03],[x+0.12,y1,9.03],[x+0.065,y1,9.11],gold,finish);
      }
      for (let y=Math.ceil(y0/0.39)*0.39; y<y1-0.05; y+=0.39) {
        quad('stone',[x0,y,9.12],[x1,y,9.12],[x1,y+0.047,9.12],[x0,y+0.047,9.12],cream);
      }
    }
    // Deep door returns frame the warm wall behind the clear outer glass.
    for (const x of [18.44,22.73]) {
      stone(x,x+0.32,6.05,9.66,0.02,4.95,black);
      stone(x+0.10,x+0.22,9.66,9.71,0.02,4.95,gold);
    }
    stone(18.76,22.73,6.05,9.66,4.61,4.95,black,true);
    stone(18.76,22.73,6.05,9.66,0.0,0.32,cream);
    stone(18.76,22.73,5.72,6.10,0.32,4.61,rgb(0xf3d7a6));
    stone(18.76,19.28,6.10,6.16,0.32,4.61,rgb(0x72513b));
    quad('lobby',[18.76,0.32,6.2],[22.73,0.32,6.2],[22.73,4.6,6.2],[18.76,4.6,6.2],0.22,1);
    for (const x of [19.1,22.3]) stone(x,x+0.058,8.88,8.99,0.32,4.61,gold);
    for (const x of [13.0,27.1]) {
      stone(x-0.82,x+0.82,10.65,12.29,0,soffit,black);
      stone(x-0.87,x+0.87,10.60,12.34,0,0.22,pier);
      stone(x-0.82,x-0.76,12.29,12.33,0.22,soffit,pier);
    }
    for (let i=0; i<14; i++) {
      const x = 11.65 + i*1.29;
      const strip = (mat,y,w,tint) =>
        quad(mat,[x,y,12.36],[x,y,8.4],[x+w,y,8.4],[x+w,y,12.36],tint);
      strip('stone',8.55,1.16,rgb(0xffe2ad));
      strip('lobby',8.53,1.05,rgb(0xfff0b7));
      for (let z=8.86; z<12.36; z+=0.61) {
        quad('stone',[x,8.51,z+0.036],[x,8.51,z],[x+1.16,8.51,z],[x+1.16,8.51,z+0.036],gold);
      }
    }
  }

  function planter(x,z,w,d,y,height,treeScale=0) {
    const a=x-w/2, b=x+w/2, c=z-d/2, e=z+d/2;
    stone(a,b,c,e,y,y+0.32,cream);
    box('ground',a+0.10,b-0.10,c+0.10,e-0.10,y+0.32,y+height,green);
    if (treeScale) palms.push([x,y+0.32,z,treeScale]);
  }

  function site() {
    const at = ([x,z],y) => [x,y,z];
    const curb = -0.15;
    const n = LOT.length;
    const paving = rgb(0xd2cbc2);
    // The two frontage sidewalks lie outside the parcel. Offset only the
    // public edges. A mitered join follows the county corner geometry.
    function normal(i) {
      const a = LOT[i], b = LOT[(i+1)%n], x = a[1]-b[1], z = b[0]-a[0];
      const length = Math.hypot(x,z);
      return [x/length,z/length];
    }
    const edge = (i,d) => {
      const a = normal(i===2 ? 2 : (i+n-1)%n);
      const b = normal(i===0 ? n-1 : i);
      const scale = d/(1 + a[0]*b[0] + a[1]*b[1]);
      return LOT[i].map((v,k) => v + (a[k]+b[k])*scale);
    };
    for (let i=0; i<n; i++) {
      const j = (i+1)%n, a=LOT[i], b=LOT[j];
      tri('ground',at(a,0),at(b,0),[0,0,0],paving,shade(paving,0.3));
      if (i<2) {
        quad('ground',at(a,curb),at(b,curb),at(b,0),at(a,0),paving);
        continue;
      }
      // The sloped crossing at the drop-off eases the curb to street level.
      const lerp = (t,d,y) => {
        const u=edge(i,d), v=edge(j,d);
        return [u[0]+(v[0]-u[0])*t,y,u[1]+(v[1]-u[1])*t];
      };
      const count = Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/2.1));
      const level = t => {
        const x = lerp(t,0,0)[0];
        return i===2 ? -0.14 * Math.max(0,Math.min(1,5.9-Math.abs(x-21))) : 0;
      };
      for (let k=0; k<count; k++) {
        const l=k/count,r=(k+1)/count;
        const p=level(l),q=level(r);
        const tint = shade(paving,0.98+(k%3)*0.022);
        quad('ground',lerp(l,3.8,p),lerp(r,3.8,q),lerp(r,0,0),lerp(l,0,0),tint);
        quad('ground',lerp(l,4,p),lerp(r,4,q),lerp(r,3.8,q),lerp(l,3.8,p),cream);
        quad('ground',lerp(l,4,curb),lerp(r,4,curb),lerp(r,4,q),lerp(l,4,p),shade(paving,0.53),paving);
        if (k>0) quad('ground',lerp(l,3.8,p+0.005),lerp(l+0.009/count,3.8,p+0.005),
          lerp(l+0.009/count,0,0.005),lerp(l,0,0.005),shade(paving,0.54));
      }
    }
    for (const i of [0,2]) {
      const a = edge(i,i===0?0:4), b = edge(i,i===0?4:0);
      quad('ground',at(a,curb),at(b,curb),at(b,0),at(a,0),paving);
    }

    // Broad contact falloff is baked into plaza vertices. Pavers follow the
    // arrival lane on NE 3rd Street. Inset joints expose the darker substrate.
    function light(x,z) {
      const d = Math.hypot(Math.max(0,x-35.1),Math.max(0,z-9.2,-15.6-z));
      const e = Math.hypot(Math.max(0,x+4.4),Math.max(0,z-19.9,-20.8-z));
      let f = Math.min(1,0.19+Math.min(d/14,e/4));
      for (const X of [13.0,29.1]) f *= Math.min(1,0.27+Math.hypot(x-X,z-13)/3.3);
      return f;
    }
    function tile(x0,x1,z0,z1,i) {
      const tint = x0>=15.6 && x1<=26.5 && z0>=10 ? rgb(0xc6bfb3) : rgb(0xe0d9cd);
      const l = 0.97 + (i%5)*0.012;
      const g = batches.ground, idx = g.positions.length/3;
      for (const [x,z] of [[x0,z1],[x1,z1],[x1,z0],[x0,z0]]) {
        vertex(g,[x,0.012,z],shade(tint,l*light(x,z)));
      }
      g.indices.push(idx,idx+1,idx+2,idx,idx+2,idx+3);
    }
    for (let j=0; j<26; j++) {
      const z = 23.33-j*1.80;
      const max = Math.min(45.9,43.99+(z-1.8)*0.166);
      for (let i=0; i<49; i++) {
        const x = -43.68+i*1.797;
        if (x+1.79>max || (x<-6 && x>-42 && z<19.9 && z>-18)) continue;
        if (x>5 && x<31 && z<5.7 && z>-11.9) continue;
        tile(x,x+1.781,z-1.785,z,i+3*j);
      }
    }

    // Flanking reflecting basins and low hedges under the covered arrival.
    for (const x of [11.8,30.6]) {
      stone(x-3.4,x+3.4,16.1,18.3,0,0.30,cream);
      flat('ground',x-3.23,x+3.23,16.27,18.13,0.315,shade(water,0.49),water);
      planter(x,15.1,6.8,1.45,0,0.95);
      for (let i=-2; i<=2; i++) {
        const u = x + 1.27*i;
        quad('lobby',[u-0.029,0.32,17.2],[u+0.029,0.32,17.2],
          [u+0.049,0.87,17.2],[u-0.049,0.87,17.2],0.6,1);
        quad('lobby',[u,0.32,17.16],[u,0.32,17.24],[u,0.86,17.26],[u,0.86,17.14],0.6,1);
      }
    }
    for (const x of [-38,-26,-14,-2,6.2,36.5]) planter(x,21.74,4.3,1.95,0,0.56,1.10+0.07*Math.sin(x));
    for (const z of [-16.7,-7.3,3.2,13.5]) planter(45.8+z*0.166,z,1.65,3.4,0,0.49,1.18+0.11*Math.sin(z));
    planter(41.4,20.1,2.6,2.5,0,0.63,1.26);
  }

  function parking() {
    // Keep the west pool slab independent of all tower height edits.
    // The 11 screen courses abstract a ventilated facade, not floor datums.
    const deck = POOL_DECK, x0=-42.55, x1=-4.40, z0=GARAGE_NORTH, z1=20.1;
    const screen = rgb(0xb0b9be);
    stone(x0,x1,z0,z1,0,deck-0.45,rgb(0x747e88));
    stone(x1,4.9,-14.0,8.1,0,deck-0.45,rgb(0x79828a));
    const outline = [[x0,z1],[x1,z1],[x1,z0],[x0,z0]];
    for (let i=0; i<4; i++) {
      const [x,z] = outline[i], [a,b] = outline[(i+1)%4];
      const length = Math.hypot(a-x,b-z), dx=(a-x)/length, dz=(b-z)/length;
      const p = (s,h,r) => [x+s*dx-dz*r,h,z+s*dz+dx*r];
      const panel = (u,v,lo,hi,r,tint,top=tint) =>
        quad('stone',p(u,lo,r),p(v,lo,r),p(v,hi,r),p(u,hi,r),tint,top);
      panel(0,length,0,0.85,0.10,shade(black,0.6),black);
      const step = (deck-1.3)/11;
      for (let k=0; k<11; k++) {
        const y = 0.85+k*step;
        panel(0,length,y,y+step-0.10,0.08,shade(screen,k===0?0.43:0.82),screen);
      }
      const bays = Math.round(length/0.61);
      for (let k=0; k<bays; k++) {
        const t = k*length/bays;
        const w = k%6===0 ? 0.128 : 0.062;
        quad('stone',p(t,0.85,0.085),p(t+w,0.85,0.21),p(t+w,deck-0.45,0.21),
          p(t,deck-0.45,0.085),shade(screen,0.44),shade(screen,0.84));
        panel(t+w,t+w+0.066,0.85,deck-0.45,0.21,shade(cream,0.68),cream);
      }
    }
    stone(x0-0.28,x1+0.28,z0-0.28,z1+0.28,deck-0.45,deck,cream,true);
    stone(x1,3.04,-14,8.1,deck-0.45,deck,cream,true);
    for (const z of [-21.19,20.02]) stone(-42.73,-4.14,z,z+0.24,deck,deck+0.74,cream);
    stone(-42.79,-42.55,-21,20.1,deck,deck+0.74,cream);
    pool(deck);
  }

  function pool(y) {
    // Looking east, the pergola is on the left and cabanas on the right.
    // Light shallows at the pool coping, with a deeper blue centre.
    const deep=rgb(0x278eae), rim=rgb(0x7bdbd9);
    for (const [a,b,w] of [[-38.7,-28.8,10.2],[-28.8,-19.5,6.6],[-19.5,-9.9,10.2]]) {
      flat('ground',a,b,-w,-w+1.8,y+0.055,deep,rim);
      flat('ground',a,b,-w+1.8,w-1.8,y+0.055,deep);
      flat('ground',a,b,w-1.8,w,y+0.055,rim,deep);
      for (const z of [-w-0.19,w]) stone(a,b,z,z+0.19,y,y+0.11,0.99);
    }
    for (const x of [-38.85,-9.90]) stone(x,x+0.15,-10.2,10.2,y,y+0.11,0.99);
    for (const side of [-1,1]) {
      for (const x of [-28.0,-20.3]) planter(x,side*8.45,1.48,3.55,y,0.43,0.78);
      planter(-8.0,side*13.95,2.7,5.3,y,0.65,0.94);
    }
    for (let i=0; i<5; i++) {
      const x = -38.5 + i*5.72;
      stone(x,x+0.26,-19.65,-15.3,y,y+3.3,cream);
      stone(x,x+0.26,15.25,19.35,y,y+3.3,cream);
    }
    stone(-38.5,-15.35,19.28,19.53,y,y+3.3,black);
    stone(-38.5,-15.35,15.23,19.55,y+3.3,y+3.56,cream,true);
    box('ground',-38.3,-15.55,15.43,19.35,y+3.56,y+3.81,green);
    flat('ground',-38.5,-15.35,15.25,19.28,y+0.019,shade(cream,0.26),shade(cream,0.58));
    flat('ground',-38.5,-15.35,-19.65,-15.3,y+0.019,shade(cream,0.69),shade(cream,0.36));
    for (let i=0; i<4; i++) {
      const x=-38.22+i*5.72;
      for (let k=0; k<9; k++) {
        const t = x + 0.21*k;
        quad('stone',[t+0.085,y,15.28],[t,y,15.28],[t,y+3.30,15.28],
          [t+0.085,y+3.30,15.28],shade(gold,0.39),shade(gold,0.82));
      }
    }
    for (let k=0; k<30; k++) {
      const x=-38.6+k*0.80;
      box('frame',x,x+0.35,-19.91,-15.22,y+3.3,y+3.5,0.92,true);
    }
    for (const z of [-13.08,13.08]) {
      for (let k=0; k<14; k++) {
        const x = -37.9+1.77*k;
        stone(x,x+0.78,z-1,z+1,y,y+0.28,0.98);
        const t = Math.sign(z);
        const a = z>0 ? x+0.78 : x, b = z>0 ? x : x+0.78;
        quad('stone',[a,y+0.29,z+0.37*t],[b,y+0.29,z+0.37*t],
          [b,y+0.69,z+t],[a,y+0.69,z+t],0.96);
      }
    }
  }

  lobby();
  parking();
  site();

  // A single low-poly date palm, reused at both elevations. Faceted fronds
  // have a reverse face so the same foliage reads from the street and above.
  batches.palm = { positions: [], colors: [], indices: [] };
  const trunk = rgb(0x82715b);
  function stem(i,r,h) {
    const a=i*Math.PI/3;
    return [0.19*h/7+r*Math.cos(a),h,r*Math.sin(a)];
  }
  for (let i=0; i<6; i++) {
    quad('palm',stem(i+1,0.23,0),stem(i,0.23,0),stem(i,0.135,7.2),
      stem(i+1,0.135,7.2),shade(trunk,0.40),trunk);
  }
  for (let i=0; i<12; i++) {
    const a = 2.4*i, c = Math.cos(a), s = Math.sin(a);
    const leaf = (r,w,h) => [0.19+r*c-w*s,7.08+h,r*s+w*c];
    const up = i/11, len=3.16-up*1.52;
    const light = rgb([0x577547,0x708a49,0x497253][i%3]);
    const root = leaf(0,0,0), tip = leaf(len,0,up*3.15-1.48);
    const mid = leaf(len*0.42,0,0.42+up*0.95);
    const bend = leaf(len*0.78,0,-0.04+up*1.90);
    for (const w of [-0.44,0.44]) {
      const edge = leaf(len*0.43,w*0.78,0.19+up*0.97);
      const end = leaf(len*0.78,w*0.61,-0.29+up*1.88);
      for (const [a,b,d] of [[root,edge,mid],[mid,edge,bend],[bend,edge,end],[bend,end,tip]]) {
        tri('palm',a,b,d,shade(light,0.69),light);
        tri('palm',d,b,a,light,shade(light,0.69));
      }
    }
  }

  function merged({positions, colors, indices}) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Uint8BufferAttribute(colors, 3, true));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    return geometry;
  }

  // Only the lobby is transparent. Its emissive colour also reads in shade.
  for (const [name, [color, roughness, metalness]] of Object.entries(finishes)) {
    const geometry = merged(batches[name]).rotateY(BEARING);
    const material = new THREE.MeshStandardMaterial({
      name, color, roughness, metalness, vertexColors: true
    });
    if (name === 'lobby') {
      material.setValues({ transparent:true, opacity:0.54, depthWrite:false,
        emissive:0xffdf9f, emissiveIntensity:1.42, side:THREE.DoubleSide });
      material.forceSinglePass = true;
    }
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = name;
    mesh.castShadow = name !== 'lobby';
    mesh.receiveShadow = true;
    group.add(mesh);

    if (name === 'ground') {
      const trees = new THREE.InstancedMesh(merged(batches.palm), material, palms.length);
      trees.name = 'Palms';
      const pose = new THREE.Object3D();
      palms.forEach(([x,y,z,scale], i) => {
        pose.position.set(x,y,z);
        pose.rotation.y = i * 2.4;
        pose.scale.setScalar(scale);
        pose.updateMatrix();
        trees.setMatrixAt(i, pose.matrix);
      });
      trees.rotation.y = BEARING;
      trees.castShadow = trees.receiveShadow = true;
      trees.computeBoundingSphere();
      group.add(trees);
    }
  }
  return group;
}