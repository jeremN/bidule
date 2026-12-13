// Fixed fittings are baked with the parent part, in its local coordinates.
import { MT, box, cylZ, grp } from './geo.js';

export function bolts(p, x, y, z, radius, material, count = 6) {
  for (let i = 0; i < count; i++) {
    const a = i * 2 * Math.PI / count;
    cylZ(p, radius * 0.19, radius * 0.24, material, x + radius * Math.cos(a), y + radius * Math.sin(a), z, 6);
  }
}

export function wipers(p, x, y, width, height, tilt) {
  const frame = grp(p, x, y, 0);
  frame.rotation.z = tilt;
  for (const side of [-1, 1]) {
    const z = side * width * 0.24;
    box(frame, 0.045, 0.055, 0.075, MT.black, 0.038, -height * 0.43, z + width * 0.13);
    box(frame, 0.022, 0.028, width * 0.26, MT.black, 0.052, -height * 0.36, z + width * 0.02).rotation.x = 0.32;
    box(frame, 0.026, 0.036, width * 0.38, MT.black, 0.037, -height * 0.27, z).rotation.x = -0.14;
  }
}
