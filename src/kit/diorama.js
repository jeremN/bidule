import * as THREE from 'three';
import { add, grp, freeze } from './geo.js';

export function outline(w, h, r) {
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

export function paintedSurface(shape, radius, centre = 0) {
  const yaw = Math.PI/4;
  // Match the stage's world-space paint coordinates before it rotates the plane flat.
  const surface = new THREE.ShapeGeometry(shape);
  surface.translate(0,-centre,0);
  surface.rotateZ(yaw);
  const { position, uv } = surface.attributes;
  for (let i=0;i<position.count;i++) {
    uv.setXY(i,.5+position.getX(i)/(2*radius),.5+position.getY(i)/(2*radius));
  }

  return surface;
}

export function board(scene, radius, halfWidth, halfDepth, corner, centre, build, frontInset = 0) {
  const surface = paintedSurface(outline(halfWidth,halfDepth-frontInset/2,corner),radius,centre-frontInset/2);
  const base = grp(scene,centre*Math.SQRT1_2,0,centre*Math.SQRT1_2);
  base.rotation.y = Math.PI/4;
  function layer(top,depth,expand,color,inset=0) {
    const section = outline(halfWidth+expand,halfDepth+expand-inset/2,corner+expand);
    const geo = new THREE.ExtrudeGeometry(section,{depth,bevelEnabled:false,curveSegments:8});
    geo.rotateX(-Math.PI/2);
    add(base,geo,color,0,top-depth,-inset/2);
  }
  build(base,layer);
  freeze(base);
  base.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return surface;
}
