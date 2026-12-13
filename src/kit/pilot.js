import * as THREE from 'three';
import { grp, instanced } from './geo.js';

// One draw call for the whole bird. Local +X is the direction of travel.
export function pilot(parent, onUpdate, x, y, z, size) {
  const bird = grp(parent, x, y, z);
  bird.userData.dynamic = true;
  bird.scale.setScalar(size);
  const gold = 0xffd534, ink = 0x211c37, red = 0xff3932, orange = 0xff7815;
  const shapes = [];
  function oval(color, x, y, z, width, height, depth, tilt = 0) {
    shapes.push({ color, x, y, z, width, height, depth, tilt });
  }
  oval(gold, 0, .34, 0, .34, .29, .32);
  oval(gold, .04, .63, 0, .39, .36, .41);
  oval(gold, -.08, .98, 0, .07, .16, .055, .92);
  oval(gold, .025, .99, 0, .055, .12, .05, -.25);
  oval(red, 0, .39, 0, .38, .085, .395);
  oval(red, -.5, .42, .08, .34, .055, .09, -.25);
  oval(red, -.48, .34, .08, .3, .045, .075, .14);
  oval(ink, .02, .72, 0, .39, .064, .416);
  oval(orange, .44, .53, 0, .15, .075, .145);
  for (const s of [-1, 1]) {
    oval(orange, .085, .055, s*.15, .16, .06, .095);
    oval(0xffad14, -.14, .29, s*.3, .24, .12, .09, -.38);
    oval(ink, .36, .72, s*.186, .114, .197, .197);
    oval(0x54d8ff, .393, .72, s*.186, .106, .168, .168);
    oval(0xfff9eb, .423, .72, s*.186, .094, .133, .133);
    oval(ink, .495, .72, s*.186, .055, .091, .065);
    oval(0xffffff, .545, .76, s*.186, .019, .026, .026);
  }
  instanced(bird, new THREE.SphereGeometry(1, 16, 12), shapes.length, (i, obj) => {
    const part = shapes[i];
    obj.position.set(part.x, part.y, part.z);
    obj.scale.set(part.width, part.height, part.depth);
    obj.rotation.set(0, 0, part.tilt);
    return part.color;
  });
  bird.rotation.y = -.55;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    onUpdate((dt, t) => {
      bird.rotation.y = -.55 + .52 * Math.sin(t * 1.6);
      bird.rotation.z = .08 * Math.sin(t * 4);
    });
  }
}
