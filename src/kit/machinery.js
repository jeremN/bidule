// Local assemblies. Attach them to the moving part before baking its geometry.
import { MT, box, cylX, cylY, cylZ, ext, grp, rail, rbox } from './geo.js';
import { bolts } from './fittings.js';

const sides = [-1, 1];

// A panel's origin sits on the skin, with the local +Z axis facing out.
function panel(p, x, y, z, width, height) {
  const d = grp(p, x, y, z);
  d.scale.set(width, height, Math.min(width, height));
  if (z < 0) d.rotation.y = Math.PI;
  return d;
}

export function radiator(p, x, y, z, w, h, paint = MT.dark) {
  const d = panel(p, x, y, z, w, h);
  rbox(d, 1, 1, .105, .083, paint, 0, 0, .013);
  rbox(d, .91, .86, .041, .057, MT.black, 0, 0, .072, .008);
  for (let i=-3; i<=3; i++) {
    box(d, .85, .044, .079, MT.shoe, 0, i*.111, .123).rotation.x = -.52;
  }
  for (const s of sides) {
    box(d, .036, .827, .052, MT.steel, s*.244, 0, .146);
    for (const t of sides) cylZ(d, .028, .04, MT.chrome, s*.456, t*.413, .068, 6);
  }
}

// Recessed inspection cover with a lock, hinges and two pressed ribs.
export function hatch(p, x, y, z, w, h, paint = MT.grey) {
  const d = panel(p, x, y, z, w, h);
  rbox(d, 1, 1, .086, .071, MT.black, 0, 0, .014);
  rbox(d, .954, .928, .077, .058, paint, 0, 0, .071);
  for (const s of sides) {
    cylY(d, .049, .194, MT.steel, -.462, .274*s, .11, 8);
    box(d, .54, .046, .04, paint, -.077, .305*s, .12);
  }
  rbox(d, .184, .29, .063, .036, MT.dark, .311, .055, .116, .012);
  box(d, .105, .047, .034, MT.chrome, .31, .092, .156);
  cylZ(d, .031, .031, MT.steel, .311, -.018, .157, 8);
}

// Low, sloped bonnet with overhanging lip, service doors and top intake.
export function bonnet(p, x, y, z, w, h, depth, paint, reverse = false) {
  const d = grp(p, x, y, z);
  if (reverse) d.rotation.y = Math.PI;
  const skin = grp(d);
  skin.scale.set(w, h, depth);
  ext(skin, [[-.5,-.47],[.48,-.47],[.5,.1],[.386,.386],[-.356,.5],[-.5,.362]],
    .069, 1, paint, 0, 0, 0, .015);
  rbox(skin, 1, .112, 1.035, .034, MT.shoe, 0, -.449, 0);
  const lid = grp(skin, -.012, .449, 0);
  lid.rotation.z = -.151;
  rbox(lid, .721, .071, .936, .029, paint, 0, 0, 0);
  box(lid, .469, .032, .559, MT.black, .051, .041, 0);
  for (let i=-3; i<=3; i++) box(lid, .033, .035, .524, MT.shoe, .051+.061*i, .066, 0);
  for (const s of sides) {
    radiator(d, .182*w, -.014*h, s*depth/2, .47*w, .571*h);
    hatch(d, -.247*w, .017*h, s*depth/2, .322*w, .669*h, paint);
  }
  const end = grp(d, .493*w, -.149*h, 0);
  end.rotation.y = Math.PI/2;
  radiator(end, 0, 0, 0, .77*depth, .449*h);
}

export function workLights(p, x, y, z, span, reverse = false) {
  const d = grp(p, x, y, z);
  if (reverse) d.rotation.y = Math.PI;
  d.scale.setScalar(span);
  box(d, .122, .078, 1, MT.shoe, 0, .039, 0);
  for (const s of sides) {
    const pod = grp(d, 0, .114, s*.333);
    rbox(pod, .145, .154, .298, .041, MT.black, 0, 0, 0);
    for (const t of sides) {
      cylX(pod, .059, .037, MT.chrome, .069, 0, t*.068, 12);
      cylX(pod, .044, .035, MT.lamp, .079, 0, t*.068, 12);
    }
    box(pod, .085, .061, .031, MT.amber, 0, 0, s*.151);
  }
}

export function ladder(p, x, y, z, w, h) {
  const d = panel(p, x, y, z, w, h);
  for (const s of sides) {
    rail(d, [[s*.426,-.46,0],[s*.426,-.46,.19],[s*.426,.455,.19],[s*.426,.455,0]], .048, MT.dark);
    for (const t of sides) box(d, .141, .082, .084, MT.steel, s*.426, t*.456, .01);
  }
  const count = Math.max(3, Math.round(1.68*h/w));
  for (let i=0; i<count; i++) {
    const level = .829*(i/(count-1)-.5);
    box(d, .91, .143/count, .158, MT.steel, 0, level, .192);
    box(d, .799, .075/count, .071, MT.black, 0, level+.079/count, .215);
  }
}

export function truss(p, x, y, z, w, h, paint, n=4) {
  const d = panel(p,x,y,z,w,h);
  for (const s of sides) box(d, 1, .11, .13, paint, 0, .437*s, .036);
  for (let i=0; i<=n; i++) {
    const u = i/n-.5;
    box(d, .104/n, .9, .092, paint, u, 0, .024);
    if (i<n) rail(d, [[u,-.418,.043],[u+1/n,.418,.043]], .045, paint);
    for (const s of sides) cylZ(d, .039, .035, MT.steel, u, s*.437, .113, 6);
  }
}

// A grooved reel can be parented to a winch, hose cart or pivot.
export function reel(p, x, y, z, r, width, paint = MT.yel, line = MT.black) {
  const d = grp(p,x,y,z);
  cylZ(d, r*.726, width, line, 0, 0, 0, 18);
  for (let i=-4; i<=4; i++) cylZ(d, r*.79, width*.072, line, 0, 0, i*width*.103, 18);
  for (const s of sides) {
    const end = s*width*.5;
    cylZ(d, r, r*.16, paint, 0, 0, end, 20);
    cylZ(d, r*.45, r*.292, MT.dark, 0, 0, end, 14);
    cylZ(d, r*.226, r*.39, MT.steel, 0, 0, end, 8);
    bolts(d, 0, 0, end+s*r*.092, r*.654, MT.chrome);
  }
}

// Keep the stiffeners on the hopper panel so they tip with it.
export function hopperRibs(p, side, length, paint) {
  box(p,length,.065,.09,MT.dark,0,.528,side*.04);
  for (const f of [-.42,-.14,.14,.42]) {
    const x = f*length;
    ext(p,[[-.073,.022],[.073,.022],[.035,.49],[-.035,.49]],.015,.057,paint,x,0,side*.065);
    for (const y of [.098,.432]) cylZ(p,.029,.035,MT.steel,x,y,side*.101,6);
    cylX(p,.059,.216,MT.dark,x,.044,side*.042,10);
  }
}

// Tow beam and lift cylinder running from the screed up to the platform.
export function paverArm(p, x, y, z, scale, paint) {
  const a = grp(p,x,y,z);
  a.scale.setScalar(scale);
  const side = Math.sign(z);
  ext(a,[[-.48,-.114],[-.34,.097],[.63,.133],[1.17,.071],[1.2,-.07]],.042,.127,paint,0,0,0);
  rail(a,[[0,0,0],[.758,.937,0]],.048,MT.chrome);
  rail(a,[[.294,.363,0],[.758,.937,0]],.083,paint);
  rail(a,[[.758,.937,0],[.758,.937,-side*.41]],.071,MT.dark);
  rail(a,[[.655,.93,side*.072],[.416,.781,side*.123],[.197,.285,side*.133],[-.251,.113,side*.127]],.023,MT.black);
  for (const [px,py] of [[-.315,0],[0,0],[.758,.937],[1.066,0]]) {
    cylZ(a,.091,.149,MT.dark,px,py,0,12);
    cylZ(a,.053,.18,MT.chrome,px,py,0,6);
  }
}
