import * as THREE from 'three';
import { MT, add, box, cylX, cylZ, ext, freeze, grp, rail, rbox, shadows } from './geo.js';
import { hopperRibs } from './machinery.js';

// The two halves of the hopper tip inwards as the conveyor empties it.
export function hopper(parent, x, y, halfWidth, length, paint, trim) {
  const end = length / 2;
  const wings = [-1, 1].map(side => {
    const wing = grp(parent, x, y, side * halfWidth);
    ext(wing, [[-end,0],[end,0],[end,.54],[-end+.06,.67]], .04, .08, paint, 0,0,0,.01);
    hopperRibs(wing, side, length, trim);
    rbox(wing,length,.08,.14,.025,trim,0,.59,0).rotation.z = -.1 / length;
    for (const sign of [-1,1]) {
      cylX(wing,.076,.12,MT.steel,sign*(end-.08),.018,0,12);
      box(wing,.19,.16,.025,MT.stripes,sign*end*.56,.31,side*.057);
    }
    shadows(wing);
    return freeze(wing);
  });
  const fill = fraction => {
    const angle = 1.22 * fraction - .62;
    wings[0].rotation.x = -angle;
    wings[1].rotation.x = angle;
  };
  fill(1);
  return { wings, fill };
}

// A continuous screw flight, with opposite pitches to spread asphalt away from the centre.
export function spreaders(parent, x, y, span, radius) {
  const length = span / 2 - .09;
  return [1,-1].map(side => {
    const shaft = grp(parent,x,y,side * (length / 2 + .06));
    cylZ(shaft,.055,length,MT.dark,0,0,0,10);
    for (const s of [-1,1]) cylZ(shaft,.087,.07,MT.yelD,0,0,s*length/2,10);
    const points = [], indices = [];
    for (let i=0;i<=48;i++) {
      const t = i/48, angle = side*t*Math.PI*6;
      for (const r of [.048,radius]) points.push(r*Math.cos(angle),r*Math.sin(angle),(length-.08)*(t-.5));
      const j = i*2;
      if (i) indices.push(j-2,j-1,j, j,j-1,j+1);
    }
    const blade = new THREE.BufferGeometry();
    blade.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
    blade.setIndex(indices);
    blade.computeVertexNormals();
    const steel = MT.steel.clone();
    steel.side = THREE.DoubleSide;
    add(shaft,blade,steel);
    shadows(shaft);
    return shaft;
  });
}

// Curved sun shield with slide rails, retractable shades and rear work lamps.
export function canopy(parent,x,y,length,width,paint) {
  const roof = grp(parent,x,y,0);
  const a = length/2, b = width/2;
  ext(roof,[[-a,-.06],[a,-.06],[a-.13,.06],[a*.53,.115],[-a*.66,.115],[-a,.035]],
    .05,width,MT.white,0,0,0,.014);
  for (const side of [-1,1]) {
    const z = side*b;
    rbox(roof,length,.09,.08,.03,paint,0,-.045,z);
    box(roof,length*.91,.06,.36,MT.dark,0,-.095,z);
    rbox(roof,length*.91,.055,.34,.02,paint,0,-.082,z+side*.04);
    rail(roof,[[-a*.76,-.1,z*.86],[-a*.55,-.34,z*.86],[a*.53,-.34,z*.86],[a*.76,-.1,z*.86]],.023,MT.dark);
    rbox(roof,.16,.16,.31,.04,MT.dark,-a+.05,-.092,z*.68);
    box(roof,.03,.095,.23,MT.lamp,-a-.04,-.092,z*.68);
    box(roof,.2,.06,.025,MT.amber,a*.72,-.06,z+side*.045);
  }
  shadows(roof);
  return freeze(roof);
}
