import * as THREE from 'three';
import { MT, add, box, grp, cylX, cylY, cylZ, rod, rail, sph, rbox, ext, extY, std } from './geo.js';
import { fittings, grille } from './workshop.js';
import { V3 } from './util.js';

const blue=0x1554bc, orange=0xff731c, dark=0x172642, white=0xf6f8ff;
const alloy=std(0xb7c4d3,.36,.65), foil=std(0xf8a62c,.45,.48);
const lens=std(0x146593,.16,.35,{emissive:0x0b2548});
const sides=[-1,1], tau=2*Math.PI;

// Raised mission patch, local front face +Z.
function patch(parent,x,y,z,r,side=1) {
  const d=grp(parent,x,y,z);
  if(side<0) d.rotation.y=Math.PI;
  d.scale.setScalar(r);
  cylZ(d,1,.1,blue,0,0,0,24);
  const orbit=add(d,new THREE.TorusGeometry(1,.08,4,32),white,0,0,.1);
  orbit.rotation.z=.48;
  orbit.scale.set(1.3,.51,1);
  ext(d,[[-.55,-.48],[.54,.8],[.27,-.67],[.04,-.2]],0,.06,orange,0,0,.2);
  sph(d,.12,white,-.36,.51,.14);
}

function port(d,x,y,z,r,side=1) {
  cylZ(d,r,.042,alloy,x,y,z,16);
  cylZ(d,r*.81,.05,dark,x,y,z+.016*side,16);
  cylZ(d,r*.62,.048,lens,x,y,z+.027*side,16);
  box(d,r*.55,r*.13,.01,0xacebff,x,y+r*.24,z+.054*side).rotation.z=.34;
}

function jacket(d,r,lo,hi) {
  for (let i=0;i<5;i++) {
    const y=lo+(hi-lo)*i/4;
    cylY(d,r+.012,.066,alloy,0,y,0,24);
    cylY(d,r+.019,.039,dark,0,y-.045,0,24);
  }
  for(const s of sides) {
    box(d,.062,hi-lo,.084,alloy,s*r,(lo+hi)/2,0);
    for(const y of [lo+.21,hi-.21]) box(d,.08,.15,.13,orange,s*r,y,0);
  }
  cylY(d,r+.01,.29,orange,0,hi-.3,0,24);
  cylY(d,r+.02,.32,blue,0,lo+.21,0,24);
}

export function rocketTrim(core,upper,boosters,sat) {
  fittings(core,d=>{
    for(const y of [.35,6.99,7.61]) cylY(d,.924,.21,blue,0,y,0,32);
    for(let i=0;i<24;i++) {
      const strip=grp(d);
      strip.rotation.y=i*tau/24;
      box(strip,.097,.63,.055,i%2 ? alloy : dark,0,.72,.91);
      if(i%2===0) box(strip,.17,.34,.044,dark,0,7.31,.91);
    }
    for(const s of sides) {
      const face=grp(d);
      face.rotation.y=s*Math.PI/2;
      patch(face,0,5.3,.91,.54);
      for(const x of [-.32,.32]) {
        cylY(face,.043,2.38,alloy,x,2.88,.89,8);
        for(const y of [1.84,2.97,3.98]) box(face,.138,.075,.15,orange,x,y,.88);
      }
    }
  });
  fittings(upper,d=>{
    cylY(d,.913,.43,blue,0,1.96,0,28);
    cylY(d,.924,.12,orange,0,2.22,0,28);
    for(const s of sides) patch(d,0,1.02,s*.91,.42,s);
  });
  boosters.forEach(b=>fittings(b,d=>jacket(d,.45,.21,5.97)));
  fittings(sat,d=>{
    for(const x of [-.42,.42]) for(const z of [-.42,.42]) cylY(d,.04,1.16,alloy,x,.55,z,6);
    cylY(d,.32,.13,white,0,1.47,0,14);
    port(d,0,.54,.46,.24);
    for(let i=0;i<4;i++) box(d,.09,.04,.65,dark,.467,.19+i*.16,0);
  });
}

export function shuttleTrim(tank,boosters,body) {
  fittings(tank,d=>{
    for(const y of [.69,2.45,6.86,7.5,9.79]) cylY(d,1.063,.093,0x904120,0,y,0,32);
    for(let i=0;i<32;i++) {
      const rib=grp(d);
      rib.rotation.y=i*tau/32;
      box(rib,.064,.58,.035,0xf3913c,0,7.18,1.051);
    }
    cylY(d,.092,8.7,0xf2bc74,1.08,4.99,0,12);
    for(let j=0;j<7;j++) box(d,.18,.12,.27,alloy,1.1,1+j*1.35,0);
  });
  boosters.forEach(b=>fittings(b,d=>jacket(d,.45,.55,9.36)));
  // Nose sections: longitudinal position, half beam, underside and crown.
  const sections=[[5.25,.74,.12,1.58],[5.76,.72,.12,1.62],[6.12,.68,.14,1.54],
    [6.46,.63,.18,1.19],[6.94,.52,.24,.98],[7.24,.39,.33,.89],[7.48,.21,.48,.79],[7.55,.01,.62,.65]];
  fittings(body,d=>{
    const mesh=[], triangles=[];
    sections.forEach(([x,w,low,high],j)=>{
      for(let i=0;i<32;i++) {
        const a=i*tau/32, sin=Math.sin(a), cos=Math.cos(a);
        mesh.push(x,(high+low+(high-low)*Math.sign(cos)*Math.abs(cos)**.67)/2,w*Math.sign(sin)*Math.abs(sin)**.7);
        if (!j) continue;
        const k=(j-1)*32+i, next=(j-1)*32+(i+1)%32;
        triangles.push(k,next,k+32,next,next+32,k+32);
      }
    });
    const shell=new THREE.BufferGeometry();
    shell.setAttribute('position',new THREE.Float32BufferAttribute(mesh,3));
    shell.setIndex(triangles);
    shell.computeVertexNormals();
    const paint=[];
    for(let j=0;j<sections.length;j++) for(let i=0;i<32;i++) {
      const color=new THREE.Color(j>=5 || (i>=12 && i<=20) ? dark : white);
      paint.push(color.r,color.g,color.b);
    }
    shell.setAttribute('color',new THREE.Float32BufferAttribute(paint,3));
    // Keep the heat shield vertex colours out of the static geometry merge.
    add(body,shell,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.48}));
    // Bay floor, bulkheads and the heat shield.
    rbox(d,5.55,.42,1.46,.12,dark,2.85,.29,0);
    rbox(d,4.52,.19,1.26,.05,alloy,3.04,.55,0);
    for(const x of [.46,5.22]) rbox(d,x<1 ? .86 : .22,1.28,1.46,.09,white,x,.82,0);
    for(let i=0;i<9;i++) box(d,.062,.1,1.22,white,1.02+i*.48,.668,0);
    for(const s of sides) {
      rbox(d,5.3,.73,.145,.05,white,2.72,.69,.666*s);
      box(d,4.66,.102,.056,blue,2.95,.49,.729*s);
      patch(d,3.08,.78,s*.754,.224,s);
      for(let j=0;j<9;j++) cylX(d,.051,.23,alloy,.94+j*.49,1.06,s*.719,8);
      ext(d,[[5.44,1.06],[5.55,1.39],[5.97,1.38],[6.21,1.05]],.055,.046,dark,0,0,s*.668,.012);
      box(d,.044,.318,.05,alloy,5.79,1.22,.701*s);
      for(let i=0;i<2;i++) {
        const pane=grp(d,6.31,1.337,s*(.142+.258*i));
        pane.rotation.y=-s*i*.21;
        pane.rotation.z=.81;
        box(pane,.077,.42,.242,dark,0,0,0);
        box(pane,.083,.32,.195,lens,0,0,0);
      }
      for(let i=0;i<3;i++) cylZ(d,.047,.045,dark,6.5+.126*i,.69,s*(.625-.022*i),10);
      // Cranked delta wings, segmented elevons, thermal leading edges.
      const wing=(pts,y,t,col)=>extY(d,pts.map(([x,z])=>[x,z*s]),.025,t,col,0,y,0,.009);
      wing([[.1,.61],[5.53,.61],[3.72,1.23],[1.64,3.42],[.44,3.42]],.28,.19,dark);
      wing([[.33,.68],[5.06,.68],[3.61,1.15],[1.54,3.28],[.54,3.28]],.385,.057,white);
      for(let j=0;j<5;j++) box(d,.32,.064,.43,alloy,.54+j*.036,.411,s*(1.02+j*.49));
      box(d,.74,.042,.25,blue,1.25,.435,s*2.52);
      box(d,.74,.043,.09,orange,1.25,.437,s*2.32);
      rbox(d,1.52,.55,.48,.18,white,.67,1.19,s*.792);
      cylX(d,.207,.22,dark,-.12,1.19,s*.792,16);
      cylX(d,.137,.24,alloy,-.15,1.19,s*.792,16);
      patch(d,.57,2.35,s*.109,.218,s);
    }
    ext(d,[[.05,1.32],[1.92,1.32],[.55,3.18],[-.17,3.18]],.044,.18,dark,0,0,0,.014);
    ext(d,[[.14,1.43],[1.75,1.43],[.485,3.03],[-.058,3.03]],.032,.201,white,0,0,0,.01);
    box(d,.069,1.62,.222,alloy,.27,2.22,0).rotation.z=.145;
    for(const [y,z] of [[1.03,0],[.54,.376],[.54,-.376]]) {
      add(d,new THREE.CylinderGeometry(.205,.324,.61,20,1,true),alloy,-.267,y,z).rotation.z=-Math.PI/2;
      cylX(d,.315,.08,dark,-.55,y,z,20);
      cylX(d,.221,.1,0x513a39,-.56,y,z,20);
      for(let i=0;i<4;i++) cylX(d,.228+i*.031,.042,dark,-.08-i*.132,y,z,20);
    }
  });
  const doors=sides.map(s=>{
    const hinge=grp(body,.86,1.06,s*.68);
    fittings(hinge,d=>{
      const shape=[];
      for(const r of [.683,.631]) {
        for(let i=0;i<=12;i++) {
          const a=Math.PI*(r>.65 ? i : 12-i)/24;
          shape.push([r*Math.cos(a),.78*r*Math.sin(a)]);
        }
      }
      const panel=grp(d,0,0,-.68*s);
      panel.rotation.y=-s*Math.PI/2;
      ext(panel,shape,0,4.34,white,0,0,-2.17*s,.004);
      for(let j=0;j<9;j++) ext(panel,shape,0,.028,alloy,0,.008,-s*(.12+j*.51),.002);
    });
    return hinge;
  });
  return doors;
}

export function crawlerTrim(deck,tower) {
  fittings(tower,d=>{
    for (const s of sides) for(let j=0;j<10;j++) {
      rod(d,new V3(.35*s,j,-.35),new V3(.35*s,j+1,.35),.032,white,5);
    }
    for(const y of [1,3.5,6,8.4]) {
      box(d,1.33,.12,1.4,alloy,0,y,0);
      box(d,1.82,.15,.24,orange,.67,y+.36,.34);
      rail(d,[[-.62,y,-.6],[-.62,y+.54,-.6],[-.62,y+.54,.62],[.62,y+.54,.62],[.62,y,.62]],.037,MT.yel);
    }
    for(let i=0;i<29;i++) cylX(d,.029,.54,white,0,.32+i*.32,-.4,6);
    sph(d,.13,MT.tail,0,10.19,0);
  });
  fittings(deck,d=>{
    for(const s of sides) {
      for(let i=-2;i<=2;i++) {
        const x=i*.89;
        box(d,.8,.67,.092,0x384e67,x,.51,s*2.31);
        box(d,.068,.88,.12,alloy,x,.51,s*2.38).rotation.z=.79;
      }
      box(d,5.1,.12,.16,orange,0,.91,s*2.32);
      for(const z of [-1.65,0,1.65]) box(d,.085,.61,1.1,MT.stripes,s*2.52,.48,z);
    }
  });
}

export function roverTrim(body,mast,head,dish,wheels,arm,forearm) {
  fittings(body,d=>{
    for(const s of sides) {
      // Folding solar tables with individual cells and a hinge along the deck.
      cylX(d,.051,1.35,alloy,-.18,.32,s*.66,10);
      const table=grp(d,-.18,.32,s*.66);
      table.rotation.x=s*.086;
      box(table,1.51,.055,.59,alloy,0,0,s*.32);
      for(let i=0;i<5;i++) for(let j=0;j<2;j++) {
        box(table,.266,.027,.24,blue,i*.29-.58,.036,s*(.19+j*.27));
      }
      rail(d,[[-.91,-.06,s*.65],[-1.1,.15,s*.57],[-1.08,.31,s*.3]],.033,orange);
    }
    cylY(d,.022,.79,alloy,-.84,.7,.41,8);
    cylY(d,.044,.2,dark,-.84,1.1,.41,8);
  });
  for (const {leg,w,x} of wheels) {
    const s=Math.sign(leg.position.z);
    fittings(w,d=>{
      cylZ(d,.213,.04,dark,0,0,s*.142,16);
      cylZ(d,.138,.047,foil,0,0,s*.16,12);
      cylZ(d,.067,.067,alloy,0,0,s*.178,6);
      for(let i=0;i<6;i++) {
        const spoke=grp(d); spoke.rotation.z=i*Math.PI/3;
        box(spoke,.044,.081,.022,white,0,.172,s*.17);
      }
    });
    fittings(leg,d=>{
      cylZ(d,.093,.24,alloy,0,0,-s*.2,10);
      rod(d,new V3(0,0,-s*.23),new V3(-x*.37,.38,-s*.22),.056,dark,8);
      cylZ(d,.094,.16,orange,-x*.37,.38,-s*.22,10);
    });
  }
  fittings(mast,d=>{
    for (const y of [.17,.67,1.16]) cylY(d,.086,.091,alloy,0,y,0,10);
    rail(d,[[-.07,0,0],[-.145,.25,0],[-.086,1.23,0],[0,1.29,0]],.022,orange);
  });
  fittings(head,d=>{
    for(const s of sides) {
      cylX(d,.098,.1,dark,.209,0,s*.124,16);
      cylX(d,.072,.118,lens,.219,0,s*.124,16);
      port(d,0,0,.281*s,.086,s);
    }
    box(d,.49,.038,.66,foil,.046,.128,0);
  });
  fittings(dish,d=>{
    for(const s of sides) rod(d,new V3(s*.23,.15,0),new V3(0,.39,0),.012,alloy,6);
    cylY(d,.052,.09,foil,0,.39,0,8);
  });
  for(const [joint,len] of [[arm,.75],[forearm,.65]]) fittings(joint,d=>{
    cylZ(d,.094,.164,dark,0,0,0,12);
    cylZ(d,.052,.19,orange,0,0,0,10);
    rail(d,[[0,.03,.07],[.1,.11,.07],[len-.11,.11,.07],[len,.03,.07]],.018,foil);
  });
}

export function landerTrim(desc,asc,legs) {
  fittings(desc,d=>{
    for(let i=0;i<8;i++) {
      const wall=grp(d);
      wall.rotation.y=(i+.5)*Math.PI/4;
      box(wall,.77,.13,.048,dark,0,-.309,1.078);
      for(let j=-2;j<3;j++) box(wall,.08,.105,.052,foil,j*.13,-.31,1.103);
    }
  });
  legs.forEach((leg,i)=>fittings(leg,d=>{
    d.rotation.y=Math.PI/4-i*Math.PI/2;
    rod(d,new V3(0,.18,1.02),new V3(0,-.52,1.55),.096,foil,10);
    cylY(d,.32,.053,foil,0,-1.118,1.95,14);
    for(const s of sides) rod(d,new V3(s*.37,-.31,1.04),new V3(0,-.88,1.78),.037,dark,6);
  }));
  fittings(asc,d=>{
    for(const s of sides) {
      const side=grp(d,0,0,.865*s);
      side.rotation.y=s>0 ? 0 : Math.PI;
      rbox(side,1.06,.81,.19,.09,alloy,0,.53,.056);
      port(side,.17,.62,.176,.255);
      patch(side,-.28,.44,.17,.144);
      box(side,1.23,.12,.19,dark,0,.18,.065);
      rail(side,[[-.59,.23,.16],[-.59,.89,.16],[-.37,1.06,.16],[.52,1.06,.16]],.047,foil);
      cylY(d,.226,.92,foil,-.94,.53,s*.54,14);
      for(const y of [.18,.83]) cylY(d,.235,.09,dark,-.94,y,s*.54,14);
      for(const y of [.07,.99]) sph(d,.22,alloy,-.94,y,s*.54);
      ext(d,[[.3,.51],[.72,.52],[.47,1.02],[.2,.96]],.04,.052,dark,0,0,s*.86);
    }
    const dish=grp(d,-.53,1.27,-.32);
    dish.rotation.z=.67;
    cylY(dish,.046,.54,dark,0,.27,0,10);
    add(dish,new THREE.CylinderGeometry(.42,.1,.18,22),white,0,.61,0);
    cylY(dish,.029,.26,foil,0,.82,0,8);
    cylY(d,.079,.12,MT.tail,.36,1.29,0,8);
  });
}

export function stationTrim(mod,iss,lock) {
  fittings(mod,d=>{
    for(const s of sides) {
      for (const x of [.71,1.14,1.85,2.12]) cylX(d,.572,.057,x===.71 ? blue : alloy,s*x,0,0,24);
      for(const x of [.91,1.39,1.82]) port(d,s*x,.11,.563,.128);
      rail(d,[[s*.65,-.19,.55],[s*.76,-.28,.56],[s*1.98,-.28,.56],[s*2.08,-.15,.54]],.031,foil);
      const pod=grp(d,s*1.76,0,-.47);
      cylZ(pod,.39,1.56,white,0,0,-.71,18);
      for(const z of [-.22,-1.32,-1.5]) cylZ(pod,.416,.086,blue,0,0,z,18);
      cylZ(pod,.285,.18,alloy,0,0,-1.57,16);
      box(pod,.62,.08,.86,foil,0,.4,-.79);
    }
    patch(d,2.7,.02,.46,.24);
    cylX(d,.54,.11,foil,-2.61,0,0,20);
    cylX(d,.47,.13,dark,-3.28,0,0,20);
  });
  fittings(iss,d=>{
    for (const s of sides) {
      const antenna=grp(d,s*2.24,.23,0);
      antenna.rotation.z=-s*.69;
      cylY(antenna,.05,.79,alloy,0,.39,0,8);
      add(antenna,new THREE.CylinderGeometry(.61,.14,.28,24),white,0,.83,0);
      cylY(antenna,.042,.38,foil,0,1.1,0,8);
      for(let i=0;i<6;i++) box(d,.36,.15,.4,i%2 ? foil : dark,s*(.4+i*.48),.236,0);
      box(d,4.9,.05,.063,orange,s*2.85,-.16,.228);
    }
  });
  fittings(lock,d=>{
    for(let i=0;i<10;i++) cylZ(d,.034,.054,foil,.31*Math.cos(tau*i/10),.31*Math.sin(tau*i/10),.05,8);
  });
}

export function capsuleTrim(body,hatch) {
  fittings(body,d=>{
    for(const [y,r] of [[.29,1.411],[.52,1.315],[1.73,.819]]) cylY(d,r,.075,y===.52 ? blue : alloy,0,y,0,28);
    cylY(d,.59,.14,orange,0,2.035,0,24);
    cylY(d,.42,.1,dark,0,2.12,0,24);
    cylY(d,.32,.07,alloy,0,2.18,0,16);
    for(let i=1;i<12;i++) {
      const radial=grp(d);
      radial.rotation.y=i*tau/12;
      const panel=grp(radial,0,1,1.105);
      panel.rotation.x=-.391;
      box(panel,.04,1.23,.038,alloy,0,.12,0);
      if (i%3===0) {
        port(panel,0,.22,.022,.295);
        patch(panel,0,-.224,.035,.16);
      } else {
        box(panel,.26,.21,.067,dark,0,-.29,0);
        for (const s of sides) cylZ(panel,.043,.095,alloy,s*.066,-.29,0,8);
      }
    }
    for (const s of sides) {
      const flange=grp(d,s*.5,1.5,.85);
      flange.rotation.x=-.39;
      port(flange,0,0,0,.182);
    }
  });
  fittings(hatch,d=>{box(d,.29,.047,.052,orange,0,-.186,.18);});
}

export function crewVanTrim(m,door) {
  fittings(m,d=>{
    for (const s of sides) {
      const x=s>0 ? 0 : -.91;
      box(d,s>0 ? 4.45 : 2.64,.077,.05,orange,x,1.064,s*.973);
      box(d,2.14,.17,.045,dark,.04,.57,s*.96);
      for(let j=0;j<3;j++) box(d,.21,.08,.072,MT.amber,j*.78-.73,.58,s*.986);
      cylY(d,.068,.12,MT.amber,-2.04,2.28,s*.8,10);
      rail(d,[[-2,2.24,s*.77],[-2,2.42,s*.77],[.94,2.42,s*.77],[.94,2.24,s*.77]],.032,alloy);
      patch(d,-.69,.872,s*1.005,.177,s);
    }
    grille(d,.37,.866,.975,.58,.24);
    rbox(d,1.21,.17,1.15,.052,blue,.58,2.28,0);
    for(let x=.1;x<1.17;x+=.19) box(d,.02,.025,1.1,alloy,x,2.37,0);
    cylY(d,.034,.43,dark,1.39,2.42,.51,8);
    for(let i=0;i<5;i++) cylZ(d,.035,.1,alloy,-2.18,.76+i*.24,1,8);
  });
  fittings(door,d=>patch(d,0,.922,-.055,.186,-1));
}

export function shuttleEquipment(arm, elbow, satellite, gear) {
  for(const [joint,dir] of [[arm,-1],[elbow,1]]) fittings(joint,d=>{
    cylZ(d,.138,.19,alloy,0,0,0,12);
    cylZ(d,.091,.205,blue,0,0,0,12);
    for(const x of [.22,1.75]) cylX(d,.083,.15,orange,x*dir,0,0,12);
  });
  fittings(satellite,d=>{
    for(const s of sides) {
      box(d,.64,.54,.04,blue,0,0,s*.361);
      for(const x of [-.25,0,.25]) box(d,.021,.55,.062,alloy,x,0,s*.361);
      cylX(d,.23,.17,alloy,s*.62,0,0,14);
      cylX(d,.153,.22,dark,s*.62,0,0,14);
    }
    cylY(d,.21,.084,white,0,.31,0,12);
  });
  for(const wheel of gear) fittings(wheel,d=>{
    rod(d,new V3(.31,0,0),new V3(0,-.37,0),.035,alloy,8);
    cylY(d,.06,.22,dark,0,-.13,0,12);
    for(const s of sides) {
      cylZ(d,.16,.09,MT.black,0,-.5,s*.106,16);
      cylZ(d,.084,.026,alloy,0,-.5,s*.155,12);
    }
  });
}
