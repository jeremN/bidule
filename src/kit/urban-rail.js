import { MT, grp, box, cylY, cylZ, rbox, rail, freeze } from './geo.js';
import { extractor, fittings } from './workshop.js';
import { operator } from './parts.js';

// The joints cover the short gap between consecutive cars, including the roof.
export function bellows(parent,x,w,h) {
  fittings(parent,d=>{
    rbox(d,.28,h,w,.08,MT.black,x,.55+h/2,0);
    for(let i=-2;i<=2;i++) rbox(d,.032,h+.084,w+.095,.015,
      i%2 ? MT.steel : MT.dark,x+i*.062,.55+h/2,0,.006);
    box(d,.51,.12,.34,MT.dark,x,.414,0);
  });
}

function bogie(frame,car,x,gauge,wheels) {
  box(frame,1.34,.12,1.14,MT.dark,x,.455,0);
  for(const s of [-1,1]) {
    const z=s*(gauge+.078);
    rbox(frame,1.21,.096,.06,.035,MT.steel,x,.414,z);
    for(const dx of [-.21,.21]) {
      cylY(frame,.065,.185,MT.black,x+dx,.404,z,8);
      for(const y of [.35,.395,.44]) cylY(frame,.074,.022,MT.steel,x+dx,y,z,8);
    }
  }
  for(const dx of [-.427,.427]) {
    const axle=grp(car,x+dx,.321,0);
    axle.userData.r=.181;
    cylZ(axle,.055,2*gauge,MT.dark,0,0,0,8);
    for(const side of [-1,1]) {
      cylZ(axle,.181,.113,MT.black,0,0,side*gauge,16);
      cylZ(axle,.135,.04,MT.steel,0,0,side*(gauge+.059),14);
      cylZ(axle,.068,.04,MT.dark,0,0,side*(gauge+.084),8);
      box(axle,.041,.093,.025,MT.white,0,.083,side*(gauge+.087));
    }
    wheels.push(freeze(axle));
  }
}

// The doors open onto an aisle. Build each window bay only between door openings.
export function urbanCar(st,x,{tram=false,body,stripe,doorXs,cab=0}) {
  const car=grp(st.m,x,0,0), frame=grp(car), doors=[];
  const width=tram?1.9:1.5, half=tram?2.4:2.35, roof=tram?2.75:2.21;
  const floor=tram?.58:.93, sill=tram?1.32:1.34, lintel=roof-.275;
  const dw=tram?1:.9, edge=half-.105, glassH=lintel-sill;
  rbox(frame,2*edge,.15,width,.056,MT.dark,0,floor-.075,0);
  rbox(frame,2*edge,.216,width+.035,.09,body,0,roof-.073,0);
  for(const sign of [-1,1]) {
    bogie(frame,car,sign*1.1,tram?.7:.75,st.wheels);
    if(!tram) box(frame,1.42,.324,1.15,MT.dark,sign*1.09,.627,0);
    const unit=grp(frame,sign*1.27,roof+.097,0);
    rbox(unit,1.21,.163,.89,.06,MT.steel,0,0,0);
    extractor(unit,.19,.09,0,.288);
    for(let i=0;i<5;i++) box(unit,.046,.023,.64,MT.dark,-.502+i*.079,.088,0);
    const z=sign*width/2;
    box(frame,2*edge,.125,.075,stripe,0,lintel+.053,z);
    box(frame,2*edge,.048,.077,MT.dark,0,lintel-.015,z);
    let start=-edge;
    for(const dx of [...doorXs,edge+dw/2]) {
      const end=dx-dw/2, len=end-start, cx=(start+end)/2;
      box(frame,len,sill-floor,.074,body,cx,(floor+sill)/2,z);
      box(frame,len,.152,.027,stripe,cx,sill-.137,z+sign*.043);
      box(frame,len,.051,.035,MT.dark,cx,sill,z+sign*.043);
      box(frame,len,glassH,.022,MT.glass,cx,sill+glassH/2,z);
      const n=Math.ceil(len/1.12);
      for(let j=0;j<=n;j++) {
        const px=start+len*j/n;
        box(frame,.073,glassH,.075,MT.dark,px,sill+glassH/2,z);
        if(j===0||j===n) box(frame,.053,glassH,.037,body,px,sill+glassH/2,z+.045*sign);
        if(j<n && len>.84) {
          const seatX=px+len/(2*n);
          rbox(frame,.49,.091,.33,.041,stripe,seatX,floor+.242,z-sign*.25);
          rbox(frame,.49,.38,.09,.04,MT.dark,seatX,floor+.40,z-sign*.106);
          cylY(frame,.052,.23,MT.steel,seatX,floor+.106,z-sign*.25,8);
        }
      }
      start=dx+dw/2;
    }
    for(const dx of doorXs) {
      box(frame,dw,.052,.146,MT.yel,dx,floor,z);
      for(const side of [-1,1]) {
        cylY(frame,.024,lintel-floor,MT.yel,dx+side*(dw/2+.033),(lintel+floor)/2,z-sign*.153,8);
        const leaf=grp(car,dx+side*dw/4,0,z+sign*.097);
        leaf.userData.closed=leaf.position.x;
        leaf.userData.travel=side*dw*.5;
        const paint=tram?stripe:body;
        box(leaf,dw/2,sill-floor,.046,paint,0,(floor+sill)/2,0);
        box(leaf,dw/2,.095,.047,paint,0,lintel-.041,0);
        box(leaf,dw/2,glassH-.08,.019,MT.glassD,0,sill+(glassH-.08)/2,0);
        for(const j of [-1,1]) box(leaf,.038,glassH,.052,j===side?paint:MT.black,j*(dw/4-.02),sill+glassH/2,0);
        box(leaf,dw*.39,.057,.02,tram?MT.white:stripe,0,floor+.109,sign*.028);
        box(leaf,.04,.124,.038,MT.steel,-side*.125,sill-.119,sign*.033);
        doors.push(freeze(leaf));
      }
    }
  }
  if(cab) {
    const nose=grp(frame,edge*cab,0,0);
    if(cab<0) nose.rotation.y=Math.PI;
    rbox(nose,.27,sill-floor+.15,width,.108,stripe,-.036,(sill+floor-.15)/2,0);
    rbox(nose,.27,.273,width,.112,body,-.032,roof-.102,0);
    box(nose,.033,glassH,width-.08,MT.glass,.045,(sill+lintel)/2,0);
    for(const side of [-1,1]) {
      box(nose,.11,glassH,.089,MT.dark,.039,(sill+lintel)/2,side*(width/2-.048));
      rail(nose,[[.072,sill,side*.26],[.072,sill+.16,side*.14],[.072,sill+glassH*.66,side*.29]],.016,MT.black);
      rbox(nose,.08,.157,.29,.034,MT.dark,.095,sill-.195,side*width*.297);
      box(nose,.037,.081,.19,MT.lamp,.143,sill-.195,side*width*.297);
    }
    box(nose,.065,.152,width*.56,MT.black,.104,lintel+.089,0);
    for(let i=-2;i<=2;i++) box(nose,.018,.056,.081,MT.amber,.141,lintel+.09,i*.122);
    box(nose,.3,.135,width*.79,MT.dark,-.143,sill-.012,0);
    rbox(nose,.205,.117,width*.81,.05,MT.dark,.045,floor-.073,0);
    operator(nose,-.512,floor+.086,0).scale.setScalar(tram?1.16:.91);
  }
  freeze(frame);
  return doors;
}
