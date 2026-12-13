import * as kit from './machinery.js';
import { MT, box, cylX, cylY, cylZ, ext, freeze, grp, rail, rbox, shadows } from './geo.js';
import { beacon, glassCab } from './parts.js';
import { bolts, wipers } from './fittings.js';
import { fittings, markers, steps } from './workshop.js';

export function rollerCab(cab, length, width, trim) {
  kit.workLights(cab, length/2-.077, 1.527, 0, width*.833);
  wipers(cab, length/2-.05, .786, width-.18, 1.11, 0);
  rbox(cab,.643,.046,.621,.022,MT.dark,0,1.539,0);
  rbox(cab,.526,.026,.528,.012,MT.glassD,0,1.572,0);
  for (const s of [-1,1]) {
    const z=s*(width/2-.027);
    box(cab,length-.126,.243,.059,trim,0,.179,z);
    box(cab,.061,1.184,.051,MT.black,-.208,.859,z);
    box(cab,.176,.047,.045,MT.steel,-.06,.431,z+s*.03);
    rail(cab,[[-.492,.325,z],[-.492,.347,z+s*.101],[-.492,1.24,z+s*.101],[-.492,1.26,z]],.023,MT.dark);
  }
  shadows(cab); freeze(cab);
}

export function tandemRoller(st, p, { hm: H, hmD: HD, ink: K, drum }) {
  const g = grp(p), RR = 0.58;
  const drums = [1.45, -1.45].map((x) => { const dr = grp(g, x, RR, 0); cylZ(dr, RR, 1.7, drum, 0, 0, 0, 30); [0.86, -0.86].forEach((z) => { cylZ(dr, RR + 0.01, 0.04, K, 0, 0, z, 30); cylZ(dr, 0.18, 0.06, HD, 0, 0, z * 1.04, 12); }); dr.userData.r = RR; return dr; });
  for (const dr of drums) fittings(dr, body => {
    for (const s of [-1,1]) {
      cylZ(body,.562,.026,MT.steel,0,0,s*.888,32);
      cylZ(body,.524,.028,MT.dark,0,0,s*.904,32);
      bolts(body,0,0,s*.921,.422,MT.chrome,10);
    }
  });
  const d = grp(g);
  [1.45, -1.45].forEach((x) => {
    const sx = Math.sign(x);
    for (const s of [-1,1]) {
      const z = s*.96;
      // The drum remains exposed between the bracket and the fixed scraper.
      ext(d,[[-.798,.654],[-.753,.93],[-.546,1.249],[-.327,1.249],
        [-.255,.835],[.256,.835],[.391,1.249],[.596,1.249],
        [.814,.889],[.758,.632],[.296,.557],[0,.352],[-.346,.569]],.058,.114,H,x,0,z,.017);
      rail(d,[[x-sx*.53,1.276,z],[x-sx*.392,.984,s*1.052],
        [x-sx*.196,.964,s*1.067],[x,.817,s*1.068]],.031,K);
      for (const dx of [-.66,.66]) {
        cylZ(d,.055,.061,MT.chrome,x+dx,.733,s*1.023,6);
      }
    }
    for (const side of [-1, 1]) {
      cylZ(d, 0.27, 0.08, K, x, RR, side * 1.03, 20);
      cylZ(d, 0.14, 0.1, HD, x, RR, side * 1.055, 16);
      bolts(d, x, RR, side * 1.08, 0.205, MT.chrome);
      box(d, 0.38, 0.12, 0.03, MT.stripes, x + sx * 0.55, 0.878, side * 1.02);
    }
    rbox(d, 1.7, 0.3, 2.0, 0.08, H, x, 1.3, 0, 0.03); // frame top
    ext(d, [[-.504,-.205],[.504,-.205],[.498,.021],[.325,.205],[-.325,.205],[-.498,.021]],
      .052,1.7,H,x+sx*.05,1.66,0,.026); // chamfered water tank
    for (const side of [-1,1]) {
      kit.hatch(d, x+sx*.05, 1.66, side*.854, .681, .317, H);
      rail(d, [[x-.318,1.84,side*.682],[x-.318,1.984,side*.682],
        [x+.318,1.984,side*.682],[x+.318,1.84,side*.682]], .026, K);
    }
    cylY(d, 0.12, 0.06, K, x + sx * 0.2, 1.9, 0.4, 12);
    rbox(d, 0.06, 0.06, 1.75, 0.02, K, x + sx * 0.66, 0.7, 0, 0.01); rbox(d, 0.06, 0.06, 1.75, 0.02, K, x - sx * 0.66, 0.7, 0, 0.01); // scrapers
    cylZ(d, 0.03, 1.75, MT.chrome, x + sx * 0.72, 1.12, 0, 6); for (let z = -0.75; z <= 0.76; z += 0.25) cylY(d, 0.02, 0.05, K, x + sx * 0.72, 1.08, z, 6); // sprinkler bar
    rbox(d, 0.06, 0.12, 0.22, 0.02, sx > 0 ? MT.lamp : MT.tail, x + sx * 0.82, 1.35, 0.7, 0.01); rbox(d, 0.06, 0.12, 0.22, 0.02, sx > 0 ? MT.lamp : MT.tail, x + sx * 0.82, 1.35, -0.7, 0.01);
    rbox(d,.102,.164,1.919,.028,HD,x+sx*.798,.943,0);
    box(d,.032,.112,1.131,MT.stripes,x+sx*.851,.943,0);
  });
  rbox(d, 1.3, 0.75, 1.5, 0.1, HD, 0, 1.1, 0, 0.03); for (let k = 0; k < 5; k++) box(d, 0.05, 0.4, 0.02, K, -0.4 + k * 0.2, 1.1, 0.76);
  for (const s of [-1,1]) {
    cylX(d, .074, .664, MT.steel, 0, .852, s*.556, 10);
    cylX(d, .104, .31, H, -.164, .852, s*.556, 12);
  }
  cylY(d, 0.22, 0.25, K, 0, 0.6, 0, 14); // articulation
  for (const s of [-1,1]) {
    steps(d, 0, .427, s*.867, .559, 3, .329);
    for (const x of [-.243,.243]) box(d,.054,.074,.214,K,x,1.235,s*.82);
  }
  cylY(d, 0.06, 0.55, MT.steel, -0.5, 1.9, -0.55, 10);
  for(const x of [-1.45,1.45]) {
    for(const s of [-1,1]) {
      markers(d,x,1.33,s*1.018,1.24);
    }
  }
  shadows(d); freeze(d);
  const cab = glassCab(g, 0, 1.48, 0, { len: 1.3, wid: 1.4, h: 1.45, mat: H, roof: HD, hat: MT.hat }); beacon(st, cab, -0.3, 1.55, 0.4); rollerCab(cab,1.3,1.4,HD);
  const sprays = [1.45 + 0.72, -1.45 - 0.72];
  shadows(g); return { g, drums, sprays, RR };
}
