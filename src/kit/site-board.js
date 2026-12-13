// The play surface and every soil layer use the same rounded footprint.
import * as THREE from 'three';
import { add, cylZ, grp, ICO, freeze } from './geo.js';

function outline(w, h, r) {
  const shape = new THREE.Shape();
  shape.moveTo(-w+r,-h);
  shape.lineTo(w-r,-h);
  shape.quadraticCurveTo(w,-h,w,-h+r);
  shape.lineTo(w,h-r);
  shape.quadraticCurveTo(w,h,w-r,h);
  shape.lineTo(-w+r,h);
  shape.quadraticCurveTo(-w,h,-w,h-r);
  shape.lineTo(-w,-h+r);
  shape.quadraticCurveTo(-w,-h,-w+r,-h);
  return shape;
}

export function siteBoard(scene, radius) {
  const yaw = Math.PI/4, halfWidth = 48, halfDepth = 41;
  const shape = outline(halfWidth,halfDepth,6);
  // Match the stage's world-space paint coordinates before it rotates the plane flat.
  const surface = new THREE.ShapeGeometry(shape);
  surface.translate(0,-3,0);
  surface.rotateZ(yaw);
  const { position, uv } = surface.attributes;
  for (let i=0;i<position.count;i++) {
    uv.setXY(i,.5+position.getX(i)/(2*radius),.5+position.getY(i)/(2*radius));
  }

  const base = grp(scene,3*Math.SQRT1_2,0,3*Math.SQRT1_2);
  base.rotation.y = yaw;
  function layer(top,depth,expand,color) {
    const section = outline(halfWidth+expand,halfDepth+expand,6+expand);
    const geo = new THREE.ExtrudeGeometry(section,{depth,bevelEnabled:false,curveSegments:8});
    geo.rotateX(-Math.PI/2);
    add(base,geo,color,0,top-depth,0);
  }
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
  freeze(base);
  base.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return surface;
}
