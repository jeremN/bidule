import * as THREE from 'three';
import { MT, add, anchor, box, cylX, cylY, cylZ, ext, grp, rail, rbox, sph } from './geo.js';
import { beacon, fender, hydraulic, operator, tire } from './parts.js';
import { badge, roof } from './finish.js';
import { wipers } from './fittings.js';
import { fittings, flange, grille, steps } from './workshop.js';

const sides = [-1, 1];

// The outer drum rotates inside the fixed bearing plates of the steering fork.
function steelDrum(front) {
  const drum = grp(front, 1.6, .82, 0);
  drum.userData.r = .8;
  fittings(drum, d => {
    cylZ(d, .8, 2.08, MT.steel, 0, 0, 0, 48);
    for (const s of sides) {
      cylZ(d, .798, .054, MT.chrome, 0, 0, s*1.04, 48);
      cylZ(d, .752, .04, MT.shoe, 0, 0, s*1.068, 40);
      cylZ(d, .634, .035, MT.dark, 0, 0, s*1.094, 36);
      for (let i=0; i<8; i++) {
        const spoke = grp(d, 0, 0, s*1.12);
        spoke.rotation.z = i*Math.PI/4;
        box(spoke, .34, .051, .054, MT.steel, .451, 0, 0);
        cylZ(spoke, .04, .047, MT.chrome, .691, 0, 0, 6);
      }
    }
  });
  return drum;
}

function fork(d) {
  // Cross members, removable scraper blades and the spray manifold.
  rbox(d, .35, .37, 2.44, .07, MT.yel, .575, 1.02, 0);
  rbox(d, .16, .235, 2.51, .04, MT.yel, 2.58, .92, 0);
  box(d, .12, .09, 2.12, MT.black, 2.493, .85, 0);
  box(d, .09, .11, 2.1, MT.shoe, .72, .89, 0);
  cylZ(d, .045, 2.48, MT.steel, 2.34, 1.479, 0, 12);
  for (let i=-4; i<=4; i++) {
    cylY(d, .038, .094, MT.black, 2.34, 1.42, i*.23, 8);
    cylX(d, .035, .04, MT.steel, 2.67, .92, i*.241, 6);
  }
  for (const s of sides) {
    const z = s*1.229;
    ext(d, [[.44,.85],[.52,1.31],[.96,1.29],[1.45,1.1],[2.61,1.05],
      [2.64,.8],[1.88,.685],[1.63,.526],[1.36,.584],[1.1,.874]],
    .078, .145, MT.yel, 0, 0, z, .022);
    cylZ(d, .348, .12, MT.black, 1.6, .82, s*1.14, 24);
    cylZ(d, .323, .195, MT.yelD, 1.6, .82, z, 28);
    flange(d, 1.6, .82, s*1.356, .267);
    box(d, .495, .126, .024, MT.stripes, 2.282, .921, s*1.309);
    for (const x of [.63, .82, 2.574]) cylZ(d, .048, .042, MT.steel, x, 1, s*1.31, 6);
    rail(d, [[.55,1.18,z],[.9,1.65,z],[1.21,1.78,z],[1.98,1.78,z],
      [2.34,1.48,z],[2.54,1,z]], .038, MT.dark);
    rail(d, [[.65,1.14,s*1.32],[.927,1.4,s*1.356],[1.23,1.29,s*1.365],
      [1.49,1.025,s*1.382]], .034, MT.black);
    rbox(d, .2, .143, .226, .04, MT.dark, 2.36, 1.49, z);
    box(d, .029, .091, .169, MT.lamp, 2.465, 1.49, z);
  }
}

function engine(d) {
  rbox(d, 2.74, .55, 1.51, .12, MT.shoe, -1.244, .92, 0);
  ext(d, [[-2.67,1.05],[-2.65,1.67],[-2.32,1.958],[-1.45,2.1],
    [-1.23,1.87],[-.04,1.78],[.03,1.02]], .115, 1.78, MT.yel, 0, 0, 0, .04);
  rbox(d, .236, .34, 2.07, .08, MT.dark, -2.662, .855, 0);
  rbox(d, .065, .519, 1.43, .03, MT.black, -2.706, 1.358, 0);
  for (let i=0; i<6; i++) box(d, .05, .035, 1.36, MT.steel, -2.749, 1.17+i*.077, 0);
  for (const s of sides) {
    fender(d, .86, .73, -1.55, .78, s*.926, MT.dark);
    fender(d, .912, .72, -1.55, .78, s*.926, MT.yelD, Math.PI*.85);
    grille(d, -1.995, 1.812, s*.89, .78, .227);
    box(d, .049, .139, .271, MT.tail, -2.78, .88, s*.797);
    rbox(d, .61, .8, .26, .07, MT.dark, -.356, 1.17, s*.87);
    steps(d, -.334, .51, s*1.119, .602, 4, .313);
    box(d, .61, .069, .39, MT.steel, -.334, 1.662, s*1.042);
    rail(d, [[-.067,1.66,s*1.17],[-.067,1.88,s*1.173],[-.067,2.61,s*1.173],
      [-.092,2.68,s*.799]], .036, MT.yel);
  }
  const bonnet = grp(d, -1.973, 2.051, 0);
  bonnet.rotation.z = .162;
  rbox(bonnet, .593, .049, .689, .024, MT.black, 0, 0, 0);
  for (let i=-2; i<=2; i++) box(bonnet, .052, .042, .618, MT.shoe, i*.109, .032, 0);
  cylY(bonnet, .124, .085, MT.dark, .102, .027, .563, 16);
  box(bonnet, .173, .033, .045, MT.steel, .102, .079, .563);
  cylY(d, .112, .65, MT.shoe, -1.756, 2.29, -.512, 14);
  for (const y of [2.12,2.52]) cylY(d, .119, .045, MT.steel, -1.756, y, -.512, 14);
  rail(d, [[-1.756,2.6,-.512],[-1.756,2.819,-.512],[-1.938,2.92,-.512]], .067, MT.black);
}

function cockpit(d) {
  rbox(d, 1.64, .19, 1.963, .058, MT.dark, 0, 0, 0);
  rbox(d, 1.45, .34, 1.62, .08, MT.yel, 0, .221, 0);
  badge(d, 'RC 12', -.157, .234, .82, .787, .213);
  for (const s of sides) {
    const z = s*.779;
    box(d, 1.335, 1.103, .023, MT.glass, 0, .929, z);
    rail(d, [[-.67,.38,z],[-.67,1.511,z],[.62,1.511,z],[.695,.38,z],[-.67,.38,z]], .054, MT.black);
    box(d, .055, 1.107, .063, MT.dark, -.354, .948, z);
    box(d, .214, .059, .062, MT.shoe, -.157, .479, s*.814);
    rail(d, [[.54,1.434,z],[.84,1.396,s*1.029],[.84,1.17,s*1.029]], .025, MT.black);
    rbox(d, .088, .28, .187, .036, MT.dark, .84, 1.173, s*1.029);
    box(d, .026, .221, .137, MT.chrome, .791, 1.173, s*1.029);
  }
  box(d, .035, 1.122, 1.51, MT.glass, .657, .929, 0).rotation.z = .065;
  box(d, .029, 1.122, 1.51, MT.glass, -.67, .929, 0);
  wipers(d, .679, .933, 1.41, 1.04, .065);
  // Raised seat, instrument panel and a separate travel lever.
  cylY(d, .176, .297, MT.black, -.189, .218, 0, 12);
  operator(d, -.188, .357, 0);
  rbox(d, .133, .84, .501, .053, MT.dark, -.452, .765, 0);
  rbox(d, .216, .254, 1.194, .041, MT.dark, .537, .469, 0);
  for (const z of [-.25, 0, .25]) cylX(d, .076, .023, MT.chrome, .426, .48, z, 12);
  rail(d, [[.464,.417,0],[.179,.712,0]], .048, MT.shoe);
  const wheel = grp(d, .179, .712, 0);
  wheel.rotation.z = -.63;
  add(wheel, new THREE.TorusGeometry(.191,.024,6,20), MT.black, 0, 0, 0).rotation.y = Math.PI/2;
  box(wheel, .034, .043, .377, MT.black, 0, 0, 0);
  rail(d, [[0,.208,.414],[.077,.683,.414]], .025, MT.steel);
  sph(d, .059, MT.orange, .077, .683, .414);
}

export function roadRoller(st, m) {
  const hinge = grp(m, .22, 0, 0);
  const front = grp(hinge, -.22, 0, 0);
  const drum = steelDrum(front);
  fittings(front, d => {
    fork(d);
    rbox(d, .496, .31, .825, .053, MT.dark, .342, 1.039, 0);
  });
  fittings(m, d => {
    engine(d);
    cylY(d, .16, .809, MT.steel, .22, 1.039, 0, 16);
    for (const y of [.793,1.295]) {
      rbox(d, .644, .153, .52, .061, MT.yelD, .091, y, 0);
      cylY(d, .18, .056, MT.dark, .22, y+.087, 0, 16);
    }
    for (const s of sides) {
      box(d, .203, .264, .387, MT.dark, -.025, 1.07, s*.713);
      cylY(d, .08, .31, MT.steel, -.025, 1.07, s*.846, 10);
    }
  });
  for (const s of sides) {
    st.links.push(hydraulic(m, anchor(m,-.025,1.07,s*.846),
      anchor(front,.615,1.07,s*1.129), { barrel: .424, rb: .073, mat: MT.yelD }));
  }
  const cab = grp(m, -.73, 1.788, 0);
  fittings(cab, cockpit);
  roof(cab, 0, 1.522, 1.617, 1.8, MT.yel);
  beacon(st, cab, -.531, 1.632, .561);
  st.wheels = sides.map(s => tire(m, .78, .62, -1.55, .78, s*.92, MT.yel));
  st.wheels.push(drum);
  return { front, hinge, drum };
}
