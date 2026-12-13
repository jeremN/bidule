import { board } from './diorama.js';
import { grp, box, cylY, add, ICO, freeze, shadows } from './geo.js';

// Map coordinates follow the same 45° yaw as the painted world. Leave a
// nine-unit shelf in front for the scene below street level.
export function cutaway({ width, back, front, accent, trim, sky = 0x739ab9, height, scenery }) {
  const centre = (front + 9 - back) / 2;
  const depth = (front + 9 + back) / 2;
  const radius = Math.ceil((width + Math.max(front + 9, back)) * Math.SQRT1_2) + 2;
  function surface(scene, r) {
    return board(scene, r, width, depth, 8, centre, (base, layer) => {
      layer(-.02, 1.18, 0, trim, 9);
      layer(-1.2, 8.2, 0, 0x33415b, 9);
      layer(-9.4, 1.05, 0, 0x425572);
      layer(-10.45, .59, .28, accent);
      layer(-11.04, 1.72, .28, 0x1d3255);
      layer(-12.76, .38, -.22, 0x11223b);
      const wall = grp(base, 0, -9.4, front-centre);
      for (const side of [-1,1]) {
        const x = (width-16)*side;
        box(wall, 15, 8.2, 8, trim, x, 4.1, 3.65);
        for (const offset of [-5,0,5]) {
          box(wall, 4.5, 5.8, .14, 0x203153, x+offset, 4, 7.7);
          for (let j=0;j<6;j++) box(wall, 3.7, .38, .32, accent, x+offset, 2+j*.8, 7.8);
        }
      }
      scenery?.(grp(base,0,0,-centre));
    }, 9);
  }
  return {
    settings: {
      radius, forest: false, tufts: false, sky, outerColor: sky,
      overview: { w: 2.34*width, h: height, focus: [centre*.707, 1, centre*.707], az: Math.PI/4+.095, pins: true }
    },
    ground: { surface, floorY: -13.16 },
    build({ scene, onUpdate }, decorate) {
      const z = front+4.5;
      const room = grp(scene, z*Math.SQRT1_2, -9.4, z*Math.SQRT1_2);
      room.rotation.y = Math.PI/4;
      const fixed = grp(room);
      const update = decorate(fixed, room, width-23.5);
      shadows(room);
      freeze(fixed);
      if (update) onUpdate(update);
    }
  };
}

export function grove(root, points) {
  for (const [x,z] of points) {
    cylY(root,.33,3,0x885327,x,1.5,z,7);
    for (const i of [-1,0,1]) {
      add(root,ICO,i===0 ? 0x85bc42 : 0x468f52,x+i,4-Math.abs(i),z+.5*i).scale.set(1.6,2.1,1.6);
    }
  }
}
