import * as THREE from 'three';
import { MT, add, box, cylX, cylY, cylZ, ext, freeze, grp, rail, rbox, rod, std } from './geo.js';
import { V3 } from './util.js';

// A shared print per model, applied on both sides without mirroring the text.
const prints = new Map();
export function badge(parent, text, x, y, z, width, height, tilt = 0) {
  if (!prints.has(text)) {
    const canvas = document.createElement('canvas');
    canvas.width = 512; canvas.height = 128;
    const c = canvas.getContext('2d');
    c.fillStyle = '#202938'; c.fillRect(0, 0, 512, 128);
    c.transform(1, 0, -.23, 1, 28, 0);
    c.fillStyle = '#ffae16'; c.fillRect(8, 0, 26, 128);
    c.fillStyle = '#fff'; c.fillRect(44, 0, 13, 128);
    c.font = '900 99px sans-serif'; c.textAlign = 'center';
    c.fillText(text, 278, 100, 397);
    const map = new THREE.CanvasTexture(canvas);
    map.anisotropy = 4;
    prints.set(text, std(0xffffff,.48,.1,{ map }));
  }
  for (const s of [1,-1]) {
    const m = add(parent,new THREE.PlaneGeometry(width,height),prints.get(text),x,y,z*s);
    m.rotation.set(0,s < 0 ? Math.PI : 0,tilt,'ZYX');
  }
}

// Moulded roof with a recessed skylight, seal, work lamps and protective frame.
export function roof(parent, x, y, width, depth, paint) {
  const d = grp(parent,x,y,0);
  rbox(d,width,.065,depth,.035,MT.black,0,0,0);
  rbox(d,width+.05,.105,depth+.045,.05,paint,0,.064,0);
  rbox(d,width*.58,.052,depth*.54,.024,MT.black,-.035,.13,0);
  rbox(d,width*.52,.034,depth*.46,.016,MT.glassD,-.035,.153,0);
  for (const s of [-1,1]) {
    const z = depth*.39*s;
    rail(d,[[-width*.27,.1,z],[-width*.27,.186,z],[width*.26,.186,z],[width*.26,.1,z]],.022,MT.dark);
    const lamp = grp(d,width*.46,.14,depth*.3*s);
    rbox(lamp,.17,.148,.265,.045,MT.black,0,0,0);
    for (const dz of [-.058,.058]) {
      cylX(lamp,.057,.032,MT.chrome,.089,0,dz,12);
      cylX(lamp,.044,.035,MT.lamp,.097,0,dz,12);
    }
    rbox(d,.138,.047,.046,.023,MT.amber,width*.36,.065,s*(depth*.5+.026));
  }
  freeze(d);
}

export function tipperDetails(chassis, bed, gate) {
  const frame = grp(chassis), bin = grp(bed), tail = grp(gate);
  // Tarp roller, folded cover and brackets at the front of the tipping body.
  cylZ(bin,.105,2.24,MT.dark,3.8,1.635,0,20);
  for (let i=-2; i<=2; i++) cylZ(bin,.113,.048,MT.black,3.8,1.635,.46*i,16);
  for (const s of [1,-1]) {
    const z = 1.15*s;
    cylZ(bin,.073,.12,MT.chrome,3.8,1.635,z,8);
    rbox(bin,.22,.21,.062,.032,MT.orangeD,3.8,1.55,1.11*s);
    rbox(bin,3.68,.085,.064,.02,MT.dark,1.85,.19,1.12*s);
    for (let i=0;i<7;i++) {
      const x = .27+i*.51;
      box(bin,.415,.046,.022,i%2 ? MT.white : MT.amber,x,.19,z);
    }
    for (const x of [.55,1.3,2.05,2.8]) {
      ext(bin,[[-.16,0],[.16,0],[.045,.24],[-.045,.24]],.02,.08,MT.orangeD,x,.25,1.125*s,.009);
      for (const y of [.305,.99]) cylZ(bin,.031,.06,MT.steel,x,y,1.17*s,6);
    }
    // Hinge assembly stays on the bed while the latch pivots with the gate.
    cylZ(bin,.114,.16,MT.dark,-.02,1.08,1.106*s,16);
    cylZ(bin,.071,.055,MT.chrome,-.02,1.08,1.197*s,6);
    rbox(tail,.18,.27,.12,.028,MT.dark,-.045,-.88,1.063*s);
    cylZ(tail,.054,.09,MT.steel,-.045,-.88,1.126*s,8);
    for (const x of [-2.05,-1]) {
      cylZ(frame,.15,1.68,MT.dark,x,.55,0);
      for (let k=0;k<4;k++) box(frame,1-.13*k,.041,.14,MT.steel,x,.73+.048*k,.536*s);
    }
    for (const x of [-.56,.04]) box(frame,.06,.55,.06,MT.dark,x,.71,1.1*s);
    rbox(frame,.66,.105,.1,.025,MT.steel,-.26,.46,1.1*s);
    rbox(frame,.6,.078,.11,.015,MT.black,-.26,.71,1.1*s);
    rbox(frame,.17,.051,.035,.015,MT.amber,-.25,.71,1.16*s);
    box(frame,.034,.065,.51,MT.white,-2.69,.418,.95*s);
  }
  // Tank filler and boarding ladder.
  cylY(frame,.078,.124,MT.dark,.57,.99,.936,10);
  for (const x of [3.02,3.38]) rail(bin,[[x,.12,1.1],[x,.12,1.275],[x,1.25,1.275],[x,1.25,1.046],[x,1.14,1.046]],.03,MT.steel);
  for (let k=0;k<4;k++) cylX(bin,.025,.36,MT.steel,3.2,.29+.237*k,1.275);
  for (const d of [frame,bin,tail]) freeze(d);
}

export function truckTrim(cab) {
  const d = grp(cab);
  rbox(d,.86,.14,1.72,.068,MT.white,.57,1.848,0);
  for (let i=0;i<6;i++) box(d,.51,.025,.052,MT.grey,.57,1.92,(i-2.5)*.216);
  for (const s of [1,-1]) {
    const z = s*1.12;
    rod(d,new V3(.14,1.82,z*.84),new V3(.07,2.32,z*.91),.017,MT.dark);
    // Quarter window seals, rain guards and external door hinges.
    rbox(d,1.016,.056,.076,.022,MT.black,.988,1.635,z);
    box(d,.047,.64,.04,MT.black,.545,1.284,z);
    for (const y of [.29,.835]) cylY(d,.041,.133,MT.steel,1.48,y,z,8);
    rbox(d,.061,.17,.4,.03,MT.black,1.832,.052,s*.782);
    for (let i=0;i<2;i++) cylX(d,.058,.045,i ? MT.lamp : MT.steel,1.868,.05,s*(.694+i*.154),12);
    rbox(d,.21,.19,.102,.04,MT.steel,1.79,-.116,s*.486);
    cylZ(d,.055,.15,MT.black,1.83,-.126,s*.486,8);
  }
  badge(d,'B 360',.98,.67,1.113,.49,.136);
  rbox(d,.042,.16,.65,.02,MT.white,1.844,.051,0);
  cylX(d,.122,.043,MT.steel,1.753,.61,0,6);
  cylX(d,.082,.05,MT.black,1.76,.61,0,6);
  freeze(d);
}

// A small studio used only for reflections. No extra passes in the render loop.
export function studioMap(renderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color(.032,.039,.048);
  const panel = new THREE.PlaneGeometry(1,1);
  const light = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.03,1.08,1.16) });
  for (const [x,y,z,w,h] of [[-4,5,3,7,2],[5,2,-3,1.5,6],[1,6,0,6,3],[-1,.7,6,6,.7],[-5,1,-4,4,1]]) {
    const m = add(room,panel,light,x,y,z);
    m.scale.set(w,h,1);
    m.lookAt(0,0,0);
  }
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(room,0,.1,30);
  pmrem.dispose(); panel.dispose(); light.dispose();
  return target;
}
