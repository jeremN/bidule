// Small fittings are merged per moving assembly to keep the number of draws down.
import * as THREE from 'three';
import { MT, add, box, cylGeo, cylX, cylY, cylZ, ext, freeze, grp, rail, rbox, rod } from './geo.js';
import { badge } from './finish.js';
import { V3 } from './util.js';

// A pair of flexible lines crossing the moving elbow. Both ends are in boom space.
export function elbowHoses(boom, stick, rise=.49, tip=.37, spacing=.12) {
  const count = 18, radius = .034;
  const lines = new THREE.InstancedMesh(cylGeo(8), MT.black, count * 2);
  boom.add(lines);
  const curve = new THREE.CubicBezierCurve3(new V3(stick.position.x-.63,stick.position.y+rise,0), new V3(stick.position.x+.1,stick.position.y+rise+.23,0));
  const axis = new V3(0,1,0), direction = new V3(), a = new V3(), b = new V3();
  const segment = new THREE.Object3D();
  let angle;
  return {
    update() {
      if (stick.rotation.z === angle) return;
      angle = stick.rotation.z;
      curve.v3.set(.57,tip,0).applyQuaternion(stick.quaternion).add(stick.position);
      curve.v2.set(.57,tip+.71,0).applyQuaternion(stick.quaternion).add(stick.position);
      a.copy(curve.v0);
      for (let i = 0; i < count; i++) {
        curve.getPoint((i + 1) / count, b);
        direction.subVectors(b, a);
        segment.scale.set(radius, direction.length() + .012, radius);
        segment.quaternion.setFromUnitVectors(axis, direction.normalize());
        segment.position.lerpVectors(a, b, .5);
        for (let j = 0; j < 2; j++) {
          segment.position.z = j ? spacing : -spacing;
          segment.updateMatrix();
          lines.setMatrixAt(2 * i + j, segment.matrix);
        }
        a.copy(b);
      }
      lines.instanceMatrix.needsUpdate = true;
    }
  };
}

export function excavatorDetails(turret, cab, boom, stick, bucket) {
  const engine = grp(turret), door = grp(cab), arm = grp(boom), dipper = grp(stick), scoop = grp(bucket);
  // Engine hatch, grille, grab rails and non-slip access step.
  rbox(engine, .74,.075,1.47,.05,MT.dark,-1.87,1.5,0);
  for (let i = 0; i < 8; i++) box(engine,.045,.02,1.27,MT.steel,-2.16+i*.083,1.55,0);
  rail(engine,[[-1.42,1.46,.86],[-1.42,1.84,.86],[-.47,1.84,.86],[-.47,1.07,.86]],.036,MT.black);
  rbox(engine,.93,.1,.33,.04,MT.dark,.47,.29,1.31);
  for (let i = 0; i < 8; i++) box(engine,.045,.03,.24,MT.steel,.09+i*.11,.35,1.33);
  rail(door,[[-.48,.46,.51],[-.48,.46,.6],[-.48,1.32,.6],[-.48,1.32,.51]],.029,MT.black);
  box(door,1.08,.055,.05,MT.black,0,.53,.49);
  rbox(door,.91,.15,.046,.025,MT.stripes,0,.2,.506);
  // Pivot bosses and wear plates follow the arm and scoop independently.
  for (const s of [-1,1]) {
    rbox(engine,.58,.46,.046,.048,MT.dark,-1.724,1.005,1.222*s);
    rbox(engine,1.16,.52,.039,.08,MT.yelD,-.71,.735,1.154*s);
    rbox(engine,1.11,.47,.044,.058,MT.yel,-.71,.735,1.172*s);
    rbox(engine,.786,.32,.034,.04,MT.black,-.815,.73,1.193*s);
    for(let i=0;i<7;i++) {
      box(engine,.046,.292,.056,MT.shoe,-1.125+i*.104,.73,1.214*s).rotation.z=-.23;
    }
    for (const y of [.605,.86]) cylY(engine,.029,.092,MT.steel,-.208,y,1.2*s,8);
    rbox(engine,.139,.071,.036,.022,MT.dark,-.342,.76,1.204*s);
    // Glazing gasket and the thin raised bead along the arm.
    rail(door,[[-.54,.544,.51*s],[-.54,1.43,.51*s],[.468,1.43,.51*s],[.556,.544,.51*s]],.027,MT.black);
    box(door,.05,.92,.05,MT.black,-.06,.99,.51*s);
    rail(arm,[[.28,.215,.227*s],[1.68,.628,.227*s],[3.04,.218,.227*s]],.021,MT.yelD);
    rail(dipper,[[.24,.272,.19*s],[2.25,.098,.19*s]],.019,MT.yelD);
    cylZ(scoop,.115,.049,MT.dark,0,0,.29*s);
    cylZ(scoop,.067,.054,MT.chrome,0,0,.313*s,6);
    // Clevis plates carry the two lift cylinder eyes below the boom.
    ext(arm, [[1.05,.15],[1.26,-.16],[1.43,-.16],[1.63,.24]], .05,.065,MT.yel,0,0,.255*s,.01);
    cylZ(arm,.075,.09,MT.dark,1.35,-.08,.285*s,12);
    cylZ(arm,.048,.045,MT.chrome,1.35,-.08,.345*s,6);
    cylZ(arm,.185,.07,MT.yelD,3.25,0,.25*s);
    cylZ(arm,.125,.065,MT.dark,3.25,0,.306*s);
    cylZ(arm,.075,.05,MT.chrome,3.25,0,.35*s,6);
    for (const x of [.55,1.42,2.1]) cylZ(dipper,.047,.045,MT.steel,x,.02,s*.19,6);
    for (const [x,y] of [[.5,.17],[.78,.01],[.89,-.29],[.8,-.56]]) {
      cylZ(scoop,.047,.04,MT.dark,x,y,s*.47,6);
    }
    const rib = new THREE.CatmullRomCurve3([new V3(.38,.33,0),new V3(.84,.16,0),new V3(1.03,-.28,0),new V3(.75,-.81,0)]);
    add(scoop,new THREE.TubeGeometry(rib,16,.037,6,false),MT.steel,0,0,s*.32);
  }
  badge(engine,'EX 240',-1.724,1.043,1.252,.549,.196);
  badge(arm,'BIDULE',1.68,.384,.23,.88,.205);
  rbox(door,.23,.395,.72,.036,MT.dark,.43,.315,0);
  rbox(door,.17,.13,.286,.018,MT.black,.399,.555,-.265).rotation.z=.34;
  rbox(door,.03,.095,.21,.012,0x68b8d5,.307,.555,-.265);
  for (const s of [-1,1]) {
    cylY(door,.051,.157,MT.black,.18,.52,.3*s);
    cylY(door,.041,.045,MT.orange,.18,.612,.3*s);
    rbox(door,.045,.244,.145,.02,MT.chrome,.775,1.356,.64*s);
    rod(door,new V3(.5,1.247,.48*s),new V3(.78,1.38,.62*s),.024,MT.black);
    rbox(door,.073,.27,.165,.027,MT.dark,.811,1.356,.64*s);
  }
  cylZ(arm,.057,.56,MT.steel,1.35,-.08,0);
  for (const x of [.74,1.29,2.45]) {
    const slope = x < 1.7 ? .31 : -.32;
    box(arm,.08,.09,.38,MT.steel,x,.76+(x-1.7)*slope,0).rotation.z=slope;
  }
  for (const part of [engine,door,arm,dipper,scoop]) freeze(part);
  return elbowHoses(boom, stick);
}

export function tractorDetails(parent, paint) {
  const d = grp(parent);
  // Perforated exhaust heat shield, top air intake and front hitch.
  cylY(d,.097,.76,MT.steel,.8,2.15,-.34);
  for (let i=0;i<7;i++) cylY(d,.1,.03,MT.black,.8,1.88+i*.09,-.34);
  cylY(d,.125,.07,MT.black,.8,2.49,.34);
  rbox(d,.29,.12,.33,.04,MT.steel,3.61,.91,0);
  cylY(d,.056,.21,MT.black,3.68,.94,0,8);
  for (const s of [-1,1]) {
    const z = .68*s;
    // Door surround, latch and step rails.
    rail(d,[[.41,1.36,z],[.41,1.36,.79*s],[.41,2.3,.79*s],[.41,2.3,z]],.032,MT.black);
    box(d,1.24,.058,.045,MT.black,-.12,1.96,z);
    rbox(d,.22,.06,.065,.028,MT.steel,.19,1.88,z);
    box(d,.44,.06,.47,MT.dark,1.06,1.13,.53*s);
    box(d,.055,.54,.07,MT.dark,1.25,.885,.66*s);
    for (const y of [.64,.99]) {
      rbox(d,.43,.062,.28,.02,MT.steel,1.08,y,.65*s);
      for (let i=0;i<5;i++) box(d,.04,.018,.22,MT.black,.93+.075*i,y+.035,.65*s);
    }
    // Black vent surround, swept shoulder line and sill along the hood.
    ext(d,[[1.04,1.05],[1.2,1.45],[2.1,1.45],[1.98,1.05]],.046,.029,MT.black,0,0,.465*s,.008);
    for (let i=0;i<7;i++) box(d,.052,.323,.044,MT.shoe,1.217+i*.116,1.245,.49*s).rotation.z=-.31;
    rbox(d,1.76,.054,.03,.02,MT.dark,1.904,1.02,.475*s);
    rbox(d,.84,.065,.037,.02,MT.white,2.38,1.541,.465*s).rotation.z=-.036;
    rod(d,new V3(.33,1.48,.61*s),new V3(.33,1.896,.92*s),.046,MT.dark);
    rod(d,new V3(2.24,1.008,.41*s),new V3(2.31,1.223,.738*s),.058,MT.dark);
    rbox(d,.49,.33,.034,.05,MT.dark,2.38,1.27,.46*s);
    for (let i=0;i<4;i++) box(d,.043,.245,.04,MT.steel,2.24+i*.093,1.27,.469*s).rotation.z=-.24;
    rbox(d,.2,.13,.33,.045,MT.black,-.63,1.82,.94*s);
    rbox(d,.06,.095,.2,.022,MT.tail,-.738,1.82,.9*s);
    rbox(d,.06,.095,.09,.022,MT.amber,-.738,1.82,1.05*s);
    rbox(d,.22,.187,.216,.062,MT.dark,2.825,1.51,.328*s);
    cylX(d,.076,.057,MT.chrome,2.931,1.524,.316*s,14);
    cylX(d,.059,.044,MT.lamp,2.953,1.524,.316*s,14);
    cylX(d,.035,.055,MT.amber,2.932,1.486,.401*s,12);
    rbox(d,.25,.124,.094,.035,MT.black,-.785,1.966,.573*s);
  }
  badge(d,'T 180',1.501,1.553,.477,.887,.152,-.028);
  // Raised bonnet spine, intake slots, and hinged fuel cap.
  rbox(d,1.783,.127,.607,.062,paint,1.82,1.679,0).rotation.z=-.029;
  for (let i=0;i<7;i++) box(d,.035,.024,.44,MT.dark,1.113+i*.069,1.76-.002*i,0);
  cylY(d,.12,.084,MT.black,1.457,1.041,.568,12);
  cylY(d,.091,.064,MT.blue,1.457,1.097,.568,10);
  rbox(d,.545,.436,.341,.092,MT.dark,1.369,.813,.501);
  // Opposite mirror and sloping wiper.
  rod(d,new V3(.52,2.48,-.64),new V3(.75,2.6,-.87),.026,MT.black);
  rbox(d,.085,.31,.2,.035,paint,.75,2.52,-.87);
  box(d,.035,.25,.16,MT.chrome,.7,2.52,-.87);
  rod(d,new V3(.557,1.46,-.38),new V3(.557,2.39,.12),.022,MT.black);
  freeze(d);
}

// Two equal-length links join a fixed pin on the dipper to the moving bucket.
// Their joint lies at the upper intersection of the two pin-centred circles.
export function bucketLinkage(stick, bucket) {
  const x = 1.99, y = .04, length = .47;
  const rocker = grp(stick,x,y,0), coupler = grp(stick), joint = grp(stick);
  for (const [part,z,paint] of [[rocker,.242,MT.yel],[coupler,.154,MT.dark]]) {
    for (const s of [-1,1]) {
      rbox(part,length+.142,.146,.069,.069,paint,length/2,0,z*s);
      for (const px of [0,length]) cylZ(part,.052,.098,MT.chrome,px,0,z*s,8);
    }
    freeze(part);
  }
  cylZ(stick,.062,.56,MT.steel,x,y,0,14);
  cylZ(joint,.061,.57,MT.steel,0,0,0,14);
  const pin = new V3();
  return {
    joint,
    update() {
      pin.set(-.14,.32,0).applyQuaternion(bucket.quaternion).add(bucket.position);
      const dx = pin.x-x, dy = pin.y-y, d2 = dx*dx+dy*dy;
      const k = Math.sqrt(Math.max(0,length*length/d2-.25));
      const u = dx*.5-dy*k, v = dy*.5+dx*k;
      joint.position.set(x+u,y+v,0);
      rocker.rotation.z = Math.atan2(v,u);
      coupler.position.copy(joint.position);
      coupler.rotation.z = Math.atan2(dy-v,dx-u);
    }
  };
}
