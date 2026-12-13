import { board } from './diorama.js';
import { add, cylZ, grp, ICO } from './geo.js';

export function siteBoard(scene, radius) {
  return board(scene,radius,48,41,6,3,buildSite);
}

function buildSite(base, layer) {
  const halfWidth = 48, halfDepth = 41;
  layer(-.018, .56, 0, 0x658842);
  layer(-.578, 1.08, -.04, 0xa65737);
  layer(-1.658, 2.16, -.04, 0xe7a25b);
  layer(-3.818, 1.05, -.04, 0x9e5337);
  layer(-4.868, .38, .32, 0xffcf65);
  layer(-5.248, .9, .32, 0x254058);
  layer(-6.148, .32, -.46, 0x172b45);

  // Exposed stones and buried drainage pipes in the cutaway.
  for (const sign of [-1,1]) {
    const face = grp(base);
    if (sign<0) face.rotation.y=Math.PI;
    for (const side of [false,true]) {
      const wall = grp(face);
      if (side) wall.rotation.y=Math.PI/2;
      const edge = (side ? halfWidth : halfDepth)-.04;
      for(let i=0;i<39;i++) {
        const x = (i-19)*1.74+.39*Math.sin(i*19);
        if (!side && (Math.abs(x+14)<3 || Math.abs(x-26)<2)) continue;
        const stone = add(wall,ICO,i%3 ? 0xb97650 : 0xf6c783,x,-2.74+.73*Math.sin(i*13.7),edge);
        stone.scale.set(.29+.29*Math.cos(i*1.7)**2,.16+.15*(i%2),.12);
        stone.rotation.z=.38*Math.cos(i);
      }
    }
    for (const x of [-15,-13,26]) {
      const r = x<0 ? .78 : 1;
      cylZ(face,r,.56,0x354357,x,-2.72,halfDepth,24);
      cylZ(face,r*.85,.58,0xb6c1bd,x,-2.72,halfDepth,24);
      cylZ(face,r*.64,.6,0x22334b,x,-2.72,halfDepth,24);
    }
  }
}
