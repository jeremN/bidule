// Fixed fittings are built in the coordinates of the part they travel with.
import * as THREE from 'three';
import { MT, add, box, cylX, cylY, cylZ, freeze, grp, rail, rbox } from './geo.js';
import { bolts, wipers } from './fittings.js';

export function fittings(parent, build) {
  const d = grp(parent);
  build(d);
  return freeze(d);
}

export function flange(p, x, y, z, r, paint = MT.dark) {
  const side = Math.sign(z);
  cylZ(p, r, r * .38, paint, x, y, z, 16);
  cylZ(p, r * .52, r * .25, MT.steel, x, y, z + side * r * .23, 12);
  cylZ(p, r * .28, r * .16, MT.chrome, x, y, z + side * r * .4, 6);
  bolts(p, x, y, z + side * r * .2, r * .76, MT.chrome);
}

export function grille(p, x, y, z, w, h, frame = MT.steel) {
  const s = Math.sign(z);
  rbox(p, w, h, .046, .06, frame, x, y, z, .01);
  box(p, w * .91, h * .81, .034, MT.black, x, y, z + s * .025);
  for (let i = -1; i <= 1; i++) {
    box(p, w * .9, h * .072, .046, frame, x, y + i * h * .2, z + s * .05).rotation.x = s * .32;
  }
}

export function steps(p, x, y, z, width, count = 3, pitch = .29) {
  for (const sign of [-1, 1]) box(p, .048, count * pitch, .06, MT.dark, x + sign * width * .44, y + count * pitch / 2, z);
  for (let i = 0; i < count; i++) {
    const level = y + i * pitch;
    box(p, width, .055, .23, MT.steel, x, level, z);
    for (let j = -2; j <= 2; j++) box(p, width * .085, .019, .19, MT.black, x + j * width * .15, level + .03, z);
  }
}

export function consoleBox(p, x, y, z, width = .45) {
  rbox(p, width, .18, .32, .04, MT.dark, x, y, z);
  box(p, width * .5, .012, .21, MT.glassD, x - width * .14, y + .096, z);
  for (const side of [-1, 1]) cylY(p, .038, .05, side > 0 ? MT.red : MT.amber, x + width * .29, y + .11, z + .07 * side, 8);
}

export function cabKit(cab, top, halfWidth, front = .62) {
  fittings(cab, d => {
    // Roof seals, skylight, door surrounds, grab rails and work lights.
    rbox(d, 1.25, .055, halfWidth * 1.88, .04, MT.dark, 0, top, 0);
    rbox(d, .8, .075, halfWidth * 1.14, .06, MT.yel, 0, top + .048, 0);
    box(d, .68, .027, halfWidth * .92, MT.glassD, 0, top + .09, 0);
    for (const s of [-1, 1]) {
      const z = s * (halfWidth + .02);
      box(d, 1.18, .26, .075, MT.yel, 0, .185, z);
      rail(d, [[-.55,.32,z],[-.55,top-.16,z],[.54,top-.16,z],[.54,.32,z],[-.55,.32,z]], .026, MT.black);
      box(d, .05, top-.48, .045, MT.black, .27, top/2+.08, z);
      rail(d, [[-.46,.36,z],[-.46,.42,z+s*.1],[-.46,1.08,z+s*.1],[-.46,1.14,z]], .026, MT.dark);
      box(d, .16, .055, .085, MT.steel, -.31, .54, z);
      rbox(d, .17, .135, .27, .036, MT.dark, front-.05, top+.063, s*.43);
      box(d, .03, .083, .2, MT.lamp, front+.04, top+.06, s*.43);
    }
    wipers(d, front, .88, halfWidth*1.78, 1.02, 0);
    rbox(d, .22, .45, .64, .04, MT.dark, front-.19, .32, 0);
    const wheel = grp(d, front-.32, .61, 0);
    wheel.rotation.z = .49;
    cylX(wheel, .043, .28, MT.steel, .12, 0, 0, 8);
    add(wheel, new THREE.TorusGeometry(.164,.022,5,16), MT.black).rotation.y = Math.PI/2;
    box(wheel, .035, .035, .32, MT.black, 0, 0, 0);
  });
}

// Sealed inspection door with two hinges, a recessed lever and painted lip.
export function locker(p, x, y, z, w, h, paint = MT.grey) {
  const s = Math.sign(z);
  rbox(p,w,h,.044,.055,MT.dark,x,y,z,.009);
  rbox(p,w*.943,h*.89,.038,.045,paint,x,y,z+s*.023,.008);
  for(const a of [-1,1]) cylY(p,.024,h*.2,MT.steel,x-w*.443,y+a*h*.265,z+s*.046,6);
  box(p,w*.21,h*.155,.04,MT.black,x+w*.24,y+h*.17,z+s*.049);
  box(p,w*.14,h*.054,.032,MT.chrome,x+w*.24,y+h*.18,z+s*.076);
}

export function extractor(p,x,y,z,r) {
  cylY(p,r,.095,MT.steel,x,y,z,20);
  cylY(p,r*.88,.04,MT.black,x,y+.05,z,20);
  for(let i=-3;i<=3;i++) box(p,1.8*r*Math.sqrt(1-i*i*.054),.027,.1*r,MT.steel,x,y+.084,z+i*r*.21);
  cylY(p,r*.2,.04,MT.dark,x,y+.105,z,10);
}

export function handrail(p,x,y,z,w,h,paint=MT.yel) {
  const n=Math.max(2,Math.ceil(w/(h*2)));
  for(let i=0;i<=n;i++) box(p,.048,h,.048,paint,x+w*(i/n-.5),y+h/2,z);
  for(const v of [.52,1]) box(p,w+.047,.048,.048,paint,x,y+h*v,z);
}

export function markers(p,x,y,z,w,n=5) {
  box(p,w,.132,.048,MT.dark,x,y,z);
  for(let i=0;i<n;i++) box(p,w/n*.82,.081,.036,i%2?MT.white:MT.amber,x+w*((i+.5)/n-.5),y,z+Math.sign(z)*.029);
}

export function bollard(p,x,y,z) {
  box(p,.49,.06,.24,MT.steel,x,y,z);
  for(const dx of [-.141,.141]) {
    cylY(p,.067,.185,MT.dark,x+dx,y+.094,z,10);
    cylY(p,.096,.06,MT.steel,x+dx,y+.187,z,10);
  }
}
