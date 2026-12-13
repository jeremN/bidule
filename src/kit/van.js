import * as THREE from 'three';
import { MT, add, arc, box, cylY, ext, rail, rbox } from './geo.js';
import { operator, fender } from './parts.js';
import { wipers } from './fittings.js';

// Both vans use the same rear hinge line. Keep the centre clear for loading.
export function vanShell(d, paint, medical, crew = d) {
  const width = medical ? 2.05 : 2;
  const roof = medical ? 2.72 : 2.55;
  const divider = medical ? .79 : .45;
  const sill = medical ? 1.42 : 1.36;
  const base = medical ? 2.15 : 1.8;
  const brow = medical ? 1.4 : 1.1;
  const top = medical ? 2.32 : 2.38;
  const rake = Math.atan2(base-brow,top-sill);
  const height = Math.hypot(base-brow,top-sill);
  const x = (base+brow)/2, y = (top+sill)/2;
  const floor = medical ? .45 : .53;
  const wheelX = medical ? [1.95,-1.85] : [1.85,-1.75];

  // Keep the tread and the rotating rims clear of the sill and deck.
  const arch = (axle) => arc(axle,.38,.454,172,8,18);
  rbox(d,2.8+divider,.126,1.34,.035,MT.dark,(divider-2.8)/2,floor-.063,0);
  for (const [left,right] of [[-2.8,wheelX[1]-.454],[wheelX[1]+.454,divider]]) {
    box(d,right-left,.094,width,MT.dark,(left+right)/2,floor-.047,0);
  }
  box(d,.085,roof-floor,width,paint,divider,(roof+floor)/2,0);
  rbox(d,2.8+brow,.137,width,.051,paint,(brow-2.8)/2,roof-.069,0);
  ext(d,[[divider,.444],...arch(wheelX[0]),[2.566,.444],[2.761,.62],[2.731,sill-.239],[base,sill],[divider,sill]],
    .032,width,paint,0,0,0,.022);
  ext(d,[[divider,top],[brow,top],[brow-.182,roof],[divider,roof]],.031,width,paint,0,0,0,.021);
  box(d,.032,height,width-.11,MT.glass,x,y,0).rotation.z=rake;
  wipers(d,x,y,width-.11,height,rake);
  const driver = operator(crew,divider+.353,sill-.119,.431,medical ? MT.white : MT.hat);
  rbox(d,.283,.158,width-.135,.042,MT.dark,base-.193,sill+.044,0);
  const wheel = divider+.681;
  rail(d,[[base-.167,sill,.431],[wheel,sill+.177,.431]],.034,MT.black);
  add(d,new THREE.TorusGeometry(.164,.024,6,16),MT.black,wheel,sill+.177,.431).rotation.y=1.106;

  for (const side of [-1,1]) {
    const z = side*(width/2-.043);
    ext(d,[[-2.8,.444],...arch(wheelX[1]),[divider,.444],[divider,roof-.086],[-2.8,roof-.086]],
      .023,.086,paint,0,0,z,.011);
    rbox(d,.935,.393,.25,.057,MT.dark,wheelX[1],.638,side*.786);
    box(d,.108,top-sill,.088,MT.dark,divider+.047,(sill+top)/2,z);
    box(d,.117,height+.062,.099,paint,x,y,z).rotation.z=rake;
    ext(d,[[divider+.04,sill],[base,sill],[brow,top],[divider+.04,top]],.051,.023,MT.glass,0,0,z,.006);
    box(d,base-divider,.055,.052,MT.black,(base+divider)/2,sill,side*width/2);
    box(d,.046,height-.263,.042,MT.dark,brow-.075,y-.094,z);
    rbox(d,.155,.458,.556,.06,MT.dark,divider+.212,sill+.054,side*.431);
    rbox(d,.182,.241,.374,.043,MT.dark,divider+.185,sill+.342,side*.431);
    for (const axle of wheelX) {
      fender(d,.448,.124,axle,.38,side*(width/2+.011),MT.dark,Math.PI*.902);
      box(d,.063,.272,.218,MT.black,axle-.421,.263,side*.931);
    }
    box(d,.062,.154,.172,MT.lamp,2.837,.573,side*.727);
    box(d,.284,.045,.045,MT.amber,base-.278,sill-.163,side*(width/2+.011));
    // Recessed storage, inner door seals and longitudinal floor rails.
    box(d,.104,roof-floor,.082,MT.dark,-2.77,(floor+roof)/2,side*.925);
    box(d,2.627,.038,.06,MT.steel,-1.381,floor+.015,side*.332);
    for (const h of [1.04,1.81]) {
      box(d,2.333,.05,.334,MT.steel,-1.369,h,side*.748);
      box(d,2.333,.107,.041,MT.dark,-1.369,h+.054,side*.591);
      if (medical) {
        for (const px of [-2.129,-1.41,-.691]) {
          rbox(d,.669,.42,.303,.025,MT.white,px,h+.233,side*.747);
          box(d,.234,.051,.035,MT.dark,px,h+.309,side*.588);
        }
      }
    }
    rail(d,[[-2.755,.796,side*.919],[-2.755,.864,side*.795],
      [-2.755,1.644,side*.795],[-2.755,1.704,side*.919]],.032,MT.chrome);
  }
  box(d,1.733,.037,.387,MT.lamp,-1.26,roof-.151,0);
  box(d,.037,.119,.497,MT.white,2.842,.577,0);
  return driver;
}

export function innerDoor(h, side) {
  const z = -side*.49;
  box(h,.041,.521,.836,MT.dark,.033,.522,z);
  box(h,.037,.428,.745,MT.glassD,.057,.522,z);
  rbox(h,.055,.684,.798,.027,MT.steel,.036,-.474,z);
  for (let i=0;i<4;i++) box(h,.064,.038,.62,MT.dark,.05,-.653+i*.121,z);
  rail(h,[[.064,.038,z-.224],[.15,.038,z-.224],[.15,.038,z+.224],[.064,.038,z+.224]],.029,MT.black);
  for (const y of [-.743,.741]) cylY(h,.039,.127,MT.chrome,0,y,-side*.044,8);
}
