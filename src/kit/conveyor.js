import { box, cylZ, freeze, grp } from './geo.js';

// Objects wrap inside the two end housings, out of sight.
export function conveyor(fixed, room, span, count, makeLoad) {
  box(fixed,2*span,1.3,4,0x26374a,0,.68,0);
  for (let x=1-span;x<span;x+=1.35) {
    cylZ(fixed,.54,4.2,0xa0b9cc,x,1.16,0,10);
    cylZ(fixed,.24,4.36,0x304656,x,1.16,0,8);
  }
  for (const side of [-1,1]) {
    const x=side*(span-4.5);
    box(fixed,9,7.8,7.2,0x24528a,x,3.9,.45);
    for (let j=0;j<4;j++) box(fixed,7,.32,.2,0x122844,x,2+j,4.06);
    box(fixed,7,.44,.2,0xffaa24,x,6.6,4.06);
  }
  const loads=Array.from({length:count},(_,i)=>{
    const g=grp(room,0,1.7,0);
    makeLoad(g,i);
    return freeze(g);
  });
  const length=span*2-9;
  let travel=0;
  return dt=>{
    travel=(travel+dt*4)%length;
    loads.forEach((g,i)=>{g.position.x=(travel+i*length/count)%length-length/2;});
  };
}
