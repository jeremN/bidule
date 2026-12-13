// Mechanical parts: tracks, tyres, hydraulic rams, cabs, people.
import * as THREE from 'three';
import { truckTrim } from './finish.js';
import { V3 } from './util.js';
import {
  MT, UB, dummy, add, box, grp, cylGeo, cylY, cylZ, cylX, rod, rail, sph, rbox, ext, gearShape, shadows, freeze
} from './geo.js';

const _a = new V3(), _b = new V3(), _d = new V3(), YAX = new V3(0, 1, 0);

/** Point group g (living in `parent`) from anchor A to anchor B; returns length. */
export function orient(g, parent, A, B) {
  A.getWorldPosition(_a); B.getWorldPosition(_b);
  parent.worldToLocal(_a); parent.worldToLocal(_b);
  _d.subVectors(_b, _a); const L = _d.length() || 0.001;
  g.position.copy(_a); g.quaternion.setFromUnitVectors(YAX, _d.multiplyScalar(1 / L));
  return L;
}

/** Hydraulic cylinder between two anchors: barrel stays, chrome rod slides. */
export function hydraulic(parent, A, B, o) {
  const g = grp(parent), rb = o.rb || 0.09, rr = o.rr || rb * 0.55, rs = o.barrel * 0.22;
  const barrel = add(g, cylGeo(14), o.mat || MT.yel); barrel.scale.set(rb, o.barrel, rb); barrel.position.y = o.barrel / 2;
  const gland = add(g, cylGeo(14), MT.dark); gland.scale.set(rb * 1.12, 0.07, rb * 1.12); gland.position.y = o.barrel;
  const base = add(g, cylGeo(14), MT.dark); base.scale.set(rb * 1.05, 0.06, rb * 1.05); base.position.y = 0.03;
  rod(g, new V3(rb, 0.12, 0), new V3(rb, o.barrel * 0.9, 0), 0.018, MT.black, 6);
  for (const y of [0.12, o.barrel * 0.9]) {
    cylX(g, rb * 0.39, rb * 0.55, MT.steel, rb, y, 0, 6);
  }
  cylY(g, rb * 1.06, 0.025, MT.chrome, 0, o.barrel - 0.05, 0, 14);
  freeze(g);
  const rodM = add(g, cylGeo(12), MT.chrome);
  const eye = grp(g); cylZ(eye, rr * 1.5, rr * 3.2, MT.dark, 0, 0, 0, 10);
  return {
    update() {
      const L = orient(g, parent, A, B), rl = Math.max(0.02, L - rs);
      rodM.scale.set(rr, rl, rr); rodM.position.y = rs + rl / 2; eye.position.y = L;
    }
  };
}

/** Multi-stage telescopic ram (tipper trucks). */
export function telescopic(parent, A, B, o) {
  const g = grp(parent), n = o.n || 5, sl = o.stage || 1.1, parts = [];
  for (let i = 0; i < n; i++) {
    const r = (o.r || 0.16) - i * 0.024;
    const m = add(g, cylGeo(18), i === 0 ? MT.dark : MT.chrome); m.scale.set(r, sl, r); parts.push(m);
    if (i > 0) { const c = add(g, cylGeo(18), MT.dark); c.scale.set(r + 0.012, 0.05, r + 0.012); parts.push(c); }
  }
  return {
    update() {
      const L = orient(g, parent, A, B), ex = Math.max(0, L - sl); let k = 0;
      for (let i = 0; i < n; i++) {
        const off = n > 1 ? (ex * i) / (n - 1) : 0;
        parts[k++].position.y = off + sl / 2;
        if (i > 0) parts[k++].position.y = off + sl - 0.02;
      }
    }
  };
}

/** Rigid bar between two anchors. */
export function strut(parent, A, B, t, m) {
  const g = grp(parent); const b = add(g, UB, m);
  return { update() { const L = orient(g, parent, A, B); b.scale.set(t, L, t); b.position.y = L / 2; } };
}

/** Crawler track: instanced shoes running around idler + sprocket. update(dx) when the machine moves. */
export function trackUnit(p, o) {
  const g = grp(p, 0, 0.1, o.z), r = o.r, c = o.len / 2 - r;
  const P = 4 * c + 2 * Math.PI * r, N = Math.round(P / (o.pitch || 0.19)), pitch = P / N;
  const pg = new THREE.BoxGeometry(pitch * 0.9, 0.055, o.w); pg.translate(0, -0.028, 0);
  const gg = new THREE.BoxGeometry(0.045, 0.05, o.w * 0.98); gg.translate(0, -0.075, 0);
  const lg = new THREE.BoxGeometry(pitch * 0.95, 0.07, 0.07); lg.translate(0, 0.02, 0);
  const plates = new THREE.InstancedMesh(pg, MT.shoe, N), grous = new THREE.InstancedMesh(gg, MT.shoe, N);
  const links = new THREE.InstancedMesh(lg, MT.black, N * 2);
  // One outward-facing hinge pin per shoe, carried by the same transform.
  const pin = new THREE.CylinderGeometry(.036,.036,.047,6);
  pin.rotateX(Math.PI/2);
  pin.translate(-pitch*.41,.014,Math.sign(o.z)*(o.w*.28+.038));
  const pins = new THREE.InstancedMesh(pin,MT.steel,N);
  pins.instanceMatrix = plates.instanceMatrix;
  [plates, grous, links, pins].forEach((m) => {
    m.castShadow = true; m.receiveShadow = true; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); g.add(m);
  });
  let off = 0;
  function place(s) {
    s = ((s % P) + P) % P; let x, y, a;
    if (s < 2 * c) { x = -c + s; y = 0; a = 0; }
    else if ((s -= 2 * c) < Math.PI * r) { const t = -Math.PI / 2 + s / r; x = c + r * Math.cos(t); y = r + r * Math.sin(t); a = t + Math.PI / 2; }
    else if ((s -= Math.PI * r) < 2 * c) { x = c - s; y = 2 * r; a = Math.PI; }
    else { s -= 2 * c; const t = Math.PI / 2 + s / r; x = -c + r * Math.cos(t); y = r + r * Math.sin(t); a = t + Math.PI / 2; }
    dummy.position.set(x, y, 0); dummy.rotation.set(0, 0, a); dummy.scale.set(1, 1, 1);
  }
  function write() {
    for (let i = 0; i < N; i++) {
      place(i * pitch + off); dummy.updateMatrix();
      plates.setMatrixAt(i, dummy.matrix); grous.setMatrixAt(i, dummy.matrix);
      dummy.position.z = o.w * 0.28; dummy.updateMatrix(); links.setMatrixAt(i * 2, dummy.matrix);
      dummy.position.z = -o.w * 0.28; dummy.updateMatrix(); links.setMatrixAt(i * 2 + 1, dummy.matrix);
    }
    plates.instanceMatrix.needsUpdate = grous.instanceMatrix.needsUpdate = links.instanceMatrix.needsUpdate = true;
  }
  write();
  const idler = grp(g, c, r, 0);
  cylZ(idler, r * 0.86, o.w * 0.62, MT.dark, 0, 0, 0, 24); cylZ(idler, r * 0.5, o.w * 0.7, MT.steel, 0, 0, 0, 16);

  const spr = grp(g, -c, r, 0);
  const sg = new THREE.ExtrudeGeometry(gearShape(r * 0.95, r * 0.78, 10), { depth: o.w * 0.35, bevelEnabled: false });
  sg.translate(0, 0, -o.w * 0.175); add(spr, sg, MT.dark);
  cylZ(spr, r * 0.55, o.w * 0.55, MT.steel, 0, 0, 0, 16); cylZ(spr, r * 0.62, 0.3, MT.dark, 0, 0, Math.sign(o.z) * o.w * 0.4, 16);
  const side = Math.sign(o.z) || 1;
  const hub = grp(spr, 0, 0, side * (o.w * .4 + .15));
  cylZ(hub, r*.47, .038, MT.steel, 0, 0, 0, 18);
  cylZ(hub, r*.24, .085, MT.dark, 0, 0, 0, 12);
  for (let i=0;i<8;i++) {
    const a = i * Math.PI / 4;
    cylZ(hub,r*.045,.065,MT.chrome,r*.355*Math.cos(a),r*.355*Math.sin(a),0,6);
  }
  freeze(hub);
  const nb = Math.max(3, Math.round((c * 2) / 0.55));
  for (let k = 1; k < nb; k++) cylZ(g, 0.12, o.w * 0.62, MT.dark, -c + (k * (2 * c)) / nb, 0.13, 0, 12);
  cylZ(g, 0.09, o.w * 0.45, MT.dark, 0, 2 * r - 0.1, 0, 10);
  rbox(g, 2 * c, r * 0.95, o.w * 0.5, 0.08, o.frame || MT.dark, 0, r, 0);
  if (o.guard) rbox(g, 2 * c * 0.9, 0.12, o.w * 0.25, 0.04, o.frame || MT.dark, 0, r * 1.55, Math.sign(o.z) * o.w * 0.3);
  // Recesses in the cast track frame and exposed lower roller caps.
  const casting = grp(g,0,0,side*o.w*.25);
  for (let k=1; k<nb; k++) {
    const x = -c + k*2*c/nb;
    cylZ(casting,.084,.11,MT.steel,x,.13,side*o.w*.045,14);
    cylZ(casting,.041,.045,MT.black,x,.13,side*(o.w*.045+.058),6);
    rbox(casting,.39*r,.48*r,.06,.055,MT.black,x,r,side*.018);
    cylZ(casting,.105*r,.055,MT.steel,x,r,side*.044,6);
    box(casting,.042,r*.81,.095,MT.shoe,x+c/nb,r,side*.034).rotation.z=.22;
  }
  freeze(casting);
  const cap = grp(idler,0,0,side*o.w*.36);
  cylZ(cap,r*.31,.11,MT.dark,0,0,0,20);
  cylZ(cap,r*.18,.143,MT.chrome,0,0,0,8);
  add(cap,new THREE.TorusGeometry(r*.68,.022,6,26),MT.steel,0,0,0);
  for (let i=0;i<6;i++) {
    const a=i*Math.PI/3;
    cylZ(cap,r*.051,.089,MT.chrome,r*.41*Math.cos(a),r*.41*Math.sin(a),0,6);
  }
  freeze(cap);
  return { g, update(dx) { if (!dx) return; off -= dx; write(); idler.rotation.z -= dx / (r * 0.86); spr.rotation.z -= dx / r; } };
}

/** Tyre + rim with nuts. side = +1/-1 for the outer face. */
const TG = {};
export function tire(p, R, w, x, y, z, rimM, side, rubber) {
  const key = R + '_' + w;
  if (!TG[key]) {
    const ri = R * 0.6;
    const pts = [[ri, -w / 2], [R * 0.9, -w / 2], [R * 0.97, -w / 2 + w * 0.07], [R, -w * 0.3], [R, w * 0.3], [R * 0.97, w / 2 - w * 0.07], [R * 0.9, w / 2], [ri, w / 2]]
      .map((q) => new THREE.Vector2(q[0], q[1]));
    const g = new THREE.LatheGeometry(pts, 36); g.rotateX(Math.PI / 2); TG[key] = g;
  }
  const g = grp(p, x, y, z), ri = R * 0.6, s = side || Math.sign(z) || 1;
  add(g, TG[key], rubber || MT.rubber);
  cylZ(g, ri, w * 0.86, rimM || MT.grey, 0, 0, 0, 24); cylZ(g, ri * 0.72, w * 0.9, MT.dark, 0, 0, 0, 20);
  cylZ(g, ri * 0.42, 0.06, rimM || MT.grey, 0, 0, s * w * 0.45, 16); cylZ(g, ri * 0.2, 0.08, MT.steel, 0, 0, s * w * 0.47, 10);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; cylZ(g, 0.022, 0.05, MT.chrome, Math.cos(a) * ri * 0.3, Math.sin(a) * ri * 0.3, s * w * 0.48, 6); }
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    const h = add(g, cylGeo(8), MT.black, Math.cos(a) * ri * 0.58, Math.sin(a) * ri * 0.58, s * w * 0.44);
    h.rotation.x = Math.PI / 2; h.scale.set(ri * 0.11, 0.02, ri * 0.11);
  }
  // Raised shoulder blocks, with a small amber balance mark.
  if (!rubber && R >= 0.32) {
    // Two offset rows leave a drainage groove. Wider, deeper lugs for earthmoving.
    const earth = rimM === MT.yel, n = earth ? 17 : 26;
    const blocks = new THREE.InstancedMesh(UB, MT.shoe, n*2);
    for (let i=0;i<n*2;i++) {
      const row = i%2 ? 1 : -1;
      const a = (Math.floor(i/2) + row*.12)*2*Math.PI/n;
      dummy.position.set(Math.cos(a)*R*.965, Math.sin(a)*R*.965, row*w*.237);
      dummy.rotation.set(row*(earth ? .48 : .19),0,a,'ZYX');
      dummy.scale.set(R*(earth ? .126 : .081),R*(earth ? .195 : .15),w*(earth ? .49 : .424));
      dummy.updateMatrix();
      blocks.setMatrixAt(i,dummy.matrix);
    }
    dummy.rotation.set(0,0,0,'XYZ');
    g.add(blocks);
    cylZ(g, .046 * R, .02, MT.hat, .77 * R, 0, s * w * .5, 8);
  }
  // Raised rim lip and moulded concentric sidewall bead.
  if (R > .32) {
    add(g, new THREE.TorusGeometry(ri*.94, R*.029, 6, 32), rimM || MT.grey, 0, 0, s*w*.453);
    add(g, new THREE.TorusGeometry(R*.84, R*.014, 5, 32), MT.dark, 0, 0, s*w*.5);
  }
  if (rubber === MT.rubberS) {
    // Dish with a raised flange. All screw heads turn with the rim.
    const dish = [[.22,.58],[.45,.57],[.67,.49],[.77,.49],[.8,.52],[.94,.52],[.96,.435]]
      .map(([r,d])=>new THREE.Vector2(ri*r,w*d));
    const rim = new THREE.LatheGeometry(dish.reverse(),32);
    rim.rotateX(s*Math.PI/2);
    add(g,rim,rimM || MT.grey);
    for (let i=0;i<8;i++) {
      const a=i*Math.PI/4;
      cylZ(g,ri*.059,.045,MT.chrome,ri*.35*Math.cos(a),ri*.35*Math.sin(a),s*w*.59,6);
      cylZ(g,ri*.085,.028,MT.black,ri*.625*Math.cos(a),ri*.625*Math.sin(a),s*w*.52,12);
    }
    cylZ(g,ri*.225,w*.18,MT.dark,0,0,s*w*.555,16);
    cylZ(g,ri*.138,w*.09,MT.steel,0,0,s*w*.625,8);
  }
  if (!rubber || rubber === MT.rubberS) freeze(g);
  g.userData.r = R; return g;
}

/** Big agricultural tyre with chevron lugs (instanced). */
export function agriTire(p, R, w, x, y, z, rimM, side) {
  const g = tire(p, R * 0.94, w, x, y, z, rimM, side, MT.rubberS);
  const n = Math.max(14,Math.round(R * 24)), lug = new THREE.BoxGeometry(R * .112, R * .105, w * .615);
  const im = new THREE.InstancedMesh(lug, MT.rubberS, n * 2);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    [1, -1].forEach((sd, j) => {
      dummy.position.set(Math.cos(a) * R * 0.95, Math.sin(a) * R * 0.95, sd * w * 0.24);
      dummy.rotation.set(0, sd * .64, a + Math.PI / 2, 'ZYX'); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
      im.setMatrixAt(i * 2 + j, dummy.matrix);
    });
  }
  dummy.rotation.set(0,0,0,'XYZ');
  im.castShadow = true; g.add(im); g.userData.r = R; return g;
}

export function fender(p, R, w, x, y, z, m, arcLen) {
  // Rolled edges with a thick return lip instead of an open single surface.
  const arc = arcLen || Math.PI, t = Math.min(.045,w*.105,R*.055);
  const section = [[-w/2,-t],[-w/2,t],[-w/2+t,1.42*t],[w/2-t,1.42*t],
    [w/2,t],[w/2,-t],[w/2-t,-t],[w/2-t,0],[-w/2+t,0],[-w/2+t,-t],[-w/2,-t]];
  const geo = new THREE.LatheGeometry(section.map(([z,h])=>new THREE.Vector2(R+h,z)),24,-arc/2,arc);
  geo.rotateX(-Math.PI/2);
  return add(p,geo,m,x,y,z);
}

/** Flashing beacon; registered on the station so the stage can blink it while working. */
export function beacon(st, p, x, y, z) {
  const g = grp(p, x, y, z); cylY(g, 0.07, 0.05, MT.black, 0, 0.025, 0, 12);
  const m = MT.amber.clone(); cylY(g, 0.06, 0.13, m, 0, 0.11, 0, 12); sph(g, 0.06, m, 0, 0.175, 0);
  (st.beacons = st.beacons || []).push(m); return g;
}

function workerFace(g, x, y, r) {
  sph(g, r, MT.skin, x, y, 0);
  for (const s of [-1, 1]) {
    const eye = sph(g, .016, MT.black, x + .89 * r, y - .012, s * .43 * r);
    eye.scale.y = .022;
    sph(g, .026, MT.skin, x, y - .02, s * r);
  }
  sph(g, .02, MT.skin, x + r, y - .038, 0);
}

/** Seated driver facing +x (hi-vis vest, hard hat). */
export function operator(p, x, y, z, hatM) {
  const g = grp(p, x, y, z);
  rbox(g, 0.44, 0.09, 0.44, 0.04, MT.black, 0, 0.05, 0); rbox(g, 0.09, 0.55, 0.44, 0.04, MT.black, -0.22, 0.32, 0);
  rbox(g, 0.42, 0.13, 0.13, 0.05, MT.pants, 0.16, 0.16, 0.1); rbox(g, 0.42, 0.13, 0.13, 0.05, MT.pants, 0.16, 0.16, -0.1);
  rbox(g, 0.12, 0.36, 0.13, 0.04, MT.pants, 0.36, -0.04, 0.1); rbox(g, 0.12, 0.36, 0.13, 0.04, MT.pants, 0.36, -0.04, -0.1);
  rbox(g, 0.26, 0.42, 0.38, 0.1, MT.vest, -0.06, 0.42, 0); rbox(g, 0.27, 0.05, 0.39, 0.02, MT.refl, -0.06, 0.36, 0);
  rod(g, new V3(-0.04, 0.58, 0.2), new V3(0.24, 0.34, 0.24), 0.055, MT.vest); rod(g, new V3(-0.04, 0.58, -0.2), new V3(0.24, 0.34, -0.24), 0.055, MT.vest);
  sph(g, 0.035, MT.black, 0.26, 0.34, 0.24); sph(g, 0.035, MT.black, 0.26, 0.34, -0.24);
  // Padded head restraint, arm rests and hand controls.
  box(g,.102,.165,.319,MT.dark,-.226,.659,0);
  for (const side of [-1,1]) {
    const z=side*.24;
    box(g,.327,.055,.076,MT.dark,-.052,.289,z);
    box(g,.076,.25,.059,MT.black,-.132,.16,z);
    rod(g,new V3(.155,.055,z),new V3(.26,.34,z),.019,MT.steel,6);
    box(g,.178,.068,.134,MT.black,.401,-.19,side*.1);
  }
  workerFace(g, -.04, .75, .11);
  add(g, new THREE.SphereGeometry(0.125, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), hatM || MT.hat, -0.04, 0.78, 0);
  cylY(g, 0.15, 0.02, hatM || MT.hat, -0.02, 0.78, 0, 16);
  return freeze(g);
}

/** Standing worker. */
export function worker(scene, x, z, ry, hatM) {
  const g = grp(scene, x, 0, z); g.rotation.y = ry;
  [0.09, -0.09].forEach((s) => { rbox(g, 0.13, 0.58, 0.13, 0.05, MT.pants, 0, 0.33, s); rbox(g, 0.22, 0.09, 0.14, 0.04, MT.black, 0.03, 0.045, s); });
  rbox(g, 0.24, 0.48, 0.4, 0.1, MT.vest, 0, 0.86, 0); rbox(g, 0.25, 0.05, 0.41, 0.02, MT.refl, 0, 0.8, 0); rbox(g, 0.25, 0.05, 0.41, 0.02, MT.refl, 0, 0.95, 0);
  rod(g, new V3(0, 1.04, 0.24), new V3(0.05, 0.64, 0.27), 0.055, MT.vest); rod(g, new V3(0, 1.04, -0.24), new V3(0.18, 0.7, -0.3), 0.055, MT.vest);
  workerFace(g, 0, 1.22, .12);
  add(g, new THREE.SphereGeometry(0.135, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), hatM || MT.hat, 0, 1.25, 0);
  cylY(g, 0.165, 0.02, hatM || MT.hat, 0.02, 1.25, 0, 16);
  shadows(g); return freeze(g);
}

/** Cab-over truck cab. Origin = rear-bottom of the cab, sitting on the chassis. */
export function truckCab(p, bodyM, x0) {
  const g = grp(p, x0, 1.12, 0);
  truckTrim(g);
  // Split the casting at the waist so the cab is hollow above the dashboard.
  ext(g, [[0,0],[1.62,0],[1.68,.55],[1.62,.965],[0,.965]], .05,2.2,bodyM,0,0,0,.04);
  rbox(g,1.49,.192,2.2,.069,bodyM,.745,1.704,0);
  box(g,.155,.75,2.19,bodyM,.078,1.285,0);
  box(g,1.39,.039,2.04,MT.dark,.788,1.604,0);
  rbox(g,.376,.122,2.05,.043,MT.dark,1.37,.988,0);
  const driver = operator(g,.702,.793,.49);
  driver.scale.setScalar(.862);
  for (const z of [-.49,.49]) {
    box(g,.135,.468,.482,MT.dark,.455,1.077,z);
    box(g,.129,.15,.328,MT.black,.455,1.374,z);
  }
  const wheel = grp(g,1.093,1.112,.49);
  wheel.rotation.z = -.57;
  cylX(wheel,.039,.289,MT.black,.115,0,0,8);
  box(wheel,.041,.039,.365,MT.dark,0,0,0);
  add(wheel,new THREE.TorusGeometry(.181,.024,5,16),MT.black).rotation.y=Math.PI/2;
  const windscreen = grp(g,1.56,1.275,0);
  windscreen.rotation.z = .211;
  for (const z of [-1.028,1.028]) box(windscreen,.132,.786,.146,bodyM,0,0,z);
  for (const y of [-.312,.324]) box(windscreen,.081,.061,2.03,MT.black,0,y,0);
  box(windscreen,.014,.639,1.981,MT.glass,.033,0,0);
  box(windscreen,.023,.668,.042,MT.black,.05,0,0);
  for (const z of [-.46,.46]) {
    rod(windscreen,new V3(.058,-.35,z-.17),new V3(.077,-.064,z),.018,MT.black);
    box(windscreen,.038,.034,.59,MT.black,.077,-.064,z);
  }
  freeze(windscreen);
  [1, -1].forEach((s) => {
    box(g,.084,.701,.094,bodyM,.483,1.282,s*1.053);
    box(g,.33,.655,.014,MT.glass,.309,1.282,s*1.083);
    ext(g,[[.519,.944],[1.61,.944],[1.472,1.614],[.519,1.614]],0,.014,MT.glass,0,0,s*1.083,0);
    box(g,1.43,.04,.05,MT.black,.862,.962,s*1.102);
    box(g, 0.02, 1.05, 0.02, MT.black, 1.5, 0.55, s * 1.105); box(g, 0.02, 1.05, 0.02, MT.black, 0.48, 0.55, s * 1.105);
    rbox(g, 0.12, 0.035, 0.03, 0.01, MT.chrome, 0.62, 0.78, s * 1.12, 0.008);
    rod(g, new V3(1.42, 1.38, s * 1.1), new V3(1.7, 1.46, s * 1.36), 0.025, MT.black);
    rbox(g, 0.08, 0.4, 0.17, 0.03, MT.black, 1.72, 1.3, s * 1.38); rbox(g, 0.06, 0.15, 0.14, 0.03, MT.black, 1.72, 1.02, s * 1.33);
    rbox(g, 0.06, 0.15, 0.34, 0.04, MT.lamp, 1.7, 0.32, s * 0.78); rbox(g, 0.06, 0.1, 0.14, 0.03, MT.amber, 1.7, 0.32, s * 1.02);
  });
  rbox(g, 0.07, 0.4, 1.25, 0.04, MT.black, 1.68, 0.6, 0);
  for (let i = 0; i < 4; i++) box(g, 0.02, 0.03, 1.15, MT.chrome, 1.72, 0.47 + i * 0.09, 0);
  rbox(g, 0.26, 0.3, 2.26, 0.06, MT.dark, 1.7, 0.05, 0);
  const trim = grp(g);
  for (const s of [-1,1]) {
    rail(trim,[[.36,.37,1.1*s],[.36,.37,1.2*s],[.36,1.08,1.2*s],[.36,1.08,1.1*s]],.025,MT.chrome);
    rbox(trim,.245,.54,.236,.05,MT.dark,1.665,-.348,s*.924);
    for (const y of [-.237,-.532]) {
      rbox(trim,.29,.061,.282,.02,MT.black,1.665,y,s*1.028);
      for (let i=0;i<4;i++) box(trim,.031,.023,.139,MT.steel,1.574+.061*i,y+.035,s*1.101);
    }
    rbox(trim,.89,.12,.026,.025,MT.dark,1,.45,1.114*s);
    rbox(trim,.28,.063,.034,.018,MT.amber,1.24,.45,1.13*s);
    rbox(trim,.045,.31,.14,.02,MT.chrome,1.67,1.32,1.38*s);
  }
  freeze(trim);
  for (const z of [-.74, 0, .74]) {
    rbox(g, .16, .08, .24, .035, MT.amber, 1.15, 1.85, z);
  }
  const sv = rbox(g, 0.34, 0.06, 2.1, 0.02, bodyM, 1.4, 1.78, 0); sv.rotation.z = -0.25;
  cylX(g, 0.035, 0.4, MT.chrome, 0.6, 1.86, 0.3, 10); cylX(g, 0.03, 0.32, MT.chrome, 0.6, 1.86, 0.4, 10);
  return freeze(g);
}

/** Glazed cab frame (4 posts + roof + glass) with a seated operator. Origin at floor centre. */
export function glassCab(p, x, y, z, o) {
  const g = grp(p, x, y, z), L = o.len, W = o.wid, H = o.h, M = o.mat;
  rbox(g, L, 0.08, W, 0.03, MT.dark, 0, 0.04, 0);
  [[L / 2 - 0.05, W / 2 - 0.05], [L / 2 - 0.05, -W / 2 + 0.05], [-L / 2 + 0.05, W / 2 - 0.05], [-L / 2 + 0.05, -W / 2 + 0.05]]
    .forEach(([a, b]) => rbox(g, 0.08, H, 0.08, 0.03, M, a, H / 2, b, 0.01));
  rbox(g, L + 0.12, 0.12, W + 0.14, 0.05, o.roof || M, 0, H + 0.02, 0);
  box(g, 0.02, H - 0.25, W - 0.14, MT.glass, L / 2 - 0.05, H / 2 + 0.05, 0);
  box(g, 0.02, H - 0.25, W - 0.14, MT.glass, -L / 2 + 0.05, H / 2 + 0.05, 0);
  box(g, L - 0.14, H - 0.25, 0.02, MT.glass, 0, H / 2 + 0.05, W / 2 - 0.05);
  box(g, L - 0.14, H - 0.25, 0.02, MT.glass, 0, H / 2 + 0.05, -W / 2 + 0.05);
  rod(g, new V3(L / 2 - 0.05, H * 0.8, W / 2), new V3(L / 2 + 0.2, H * 0.86, W / 2 + 0.16), 0.02, MT.black);
  rbox(g, 0.04, 0.24, 0.15, 0.03, MT.black, L / 2 + 0.22, H * 0.85, W / 2 + 0.18);
  [W / 2 - 0.2, -W / 2 + 0.2].forEach((zz) => rbox(g, 0.08, 0.09, 0.14, 0.02, MT.lamp, L / 2 + 0.03, H + 0.04, zz, 0.01));
  operator(g, -0.12, 0.08, 0, o.hat);
  const swh = add(g, new THREE.TorusGeometry(0.17, 0.025, 6, 16), MT.black, L / 2 - 0.32, 0.62, 0);
  swh.rotation.y = Math.PI / 2; swh.rotation.z = 0.6;
  box(g, 0.018, H * 0.48, 0.026, MT.black, L / 2 - 0.019, H * 0.45, 0).rotation.x = -0.38;
  box(g, 0.018, H * 0.38, 0.026, MT.black, L / 2 - 0.014, H * 0.32, W * 0.12).rotation.x = -0.54;
  return freeze(g);
}

export { rail };
