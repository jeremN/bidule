import { MT, box, cylZ, grp, rail, rbox, sph } from './geo.js';
import { fittings } from './workshop.js';

export function overheadGuard(d, x, y, paint) {
  // Ribbed, open guard so the driver can look up at a high pallet.
  for (const side of [-1,1]) {
    const z=side*.51;
    rbox(d,1.52,.105,.094,.035,MT.dark,x,y,z);
    box(d,.49,.055,.022,paint,x+.38,y,z+side*.054);
    rbox(d,.12,.08,1.04,.02,MT.dark,x+side*.69,y,0);
    rail(d,[[x+.64,y-.12,z],[x+.56,y-.24,z],[x+.56,y-.77,z],[x+.71,y-.89,z]],.022,paint);
    rbox(d,.13,.115,.18,.025,MT.black,x-.7,y-.084,z*.8);
    box(d,.03,.067,.135,MT.tail,x-.77,y-.084,z*.8);
    box(d,.08,.52,.06,MT.dark,x-.68,y-.29,z).rotation.z=-.09;
  }
  for (let i=-3;i<=3;i++) box(d,.055,.065,.97,MT.steel,x+i*.17,y,0);
  rbox(d,.44,.12,.17,.032,MT.dark,-.16,1.25,.34);
  for (let i=0;i<3;i++) {
    const a=-.32+i*.13;
    rail(d,[[a,1.29,.34],[a+.06,1.48,.34]],.017,MT.steel);
    sph(d,.038,[MT.red,MT.amber,MT.black][i],a+.06,1.48,.34);
  }
}

// Both lifts use 2:1 reeving. The fixed end stays on the chassis and
// the chain runs over pulleys on the sliding mast to the fork carriage.
export function liftChains(base, inner, carriage, x, top, forkX, innerX) {
  const sheaves=grp(inner,innerX,top,0);
  const fixed=grp(base,x,0,0), free=grp(base,x,0,0);
  fittings(sheaves,d=>{
    cylZ(d,.033,.58,MT.steel,0,0,0,10);
    for(const s of [-1,1]) {
      cylZ(d,.085,.084,MT.black,0,0,s*.15,16);
      cylZ(d,.064,.094,MT.yel,0,0,s*.15,12);
      box(d,.11,.024,.105,MT.dark,0,0,s*.15);
    }
  });
  for (const s of [-1,1]) {
    box(fixed,.028,1,.047,MT.dark,-.08,0,s*.15);
    box(free,.028,1,.047,MT.dark,.08,0,s*.15);
  }
  fittings(base,d=>{
    box(d,.1,.112,.44,MT.dark,x-.08,.49,0);
    for(const s of [-1,1]) {
      box(d,.054,1.92,.025,MT.steel,x-.05,1.31,s*.424);
      box(d,.074,.37,.036,MT.stripes,x-.05,1.87,s*.425);
    }
  });
  fittings(carriage,d=>{
    for(const s of [-1,1]) {
      box(d,.086,.092,.139,MT.yel,forkX,.48,s*.15);
      for(const y of [.16,.42]) {
        cylZ(d,.073,.105,MT.dark,forkX-.05,y,s*.461,12);
        cylZ(d,.047,.12,MT.chrome,forkX-.05,y,s*.461,8);
      }
    }
  });
  return h=>{
    const rise=h/2;
    inner.position.y=rise;
    sheaves.rotation.z=rise/.08;
    fixed.scale.y=top+rise-.49;
    fixed.position.y=.49+fixed.scale.y/2;
    free.scale.y=top+rise-h-.48;
    free.position.y=h+.48+free.scale.y/2;
    return rise;
  };
}
