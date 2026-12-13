import { BufferGeometryUtils } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import * as T from 'three';
import { add, grp } from '../../kit/geo.js';
import { oval, sides } from '../../kit/discovery.js';

const { sin, cos, PI } = Math;
export const bone = 0xffe6af,
  claw = 0x392c28,
  pupil = 0x17141c;
export const ramp = (a, b, x) => T.MathUtils.smoothstep(x, a, b);
const canvas = document.createElement('canvas');
canvas.width = canvas.height = 256;
const ctx = canvas.getContext('2d');
ctx.fillStyle = '#777';
ctx.fillRect(0, 0, 256, 256);
for (let i = -1; i <= 32; i++)
  for (let j = -1; j <= 32; j++) {
    const x = i * 8 + (j % 2) * 4,
      y = j * 8;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, 4.4);
    grad.addColorStop(0, '#eee');
    grad.addColorStop(0.7, '#bbb');
    grad.addColorStop(1, '#777');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, 4.35, 0, 2 * PI);
    ctx.fill();
  }
const scales = new T.CanvasTexture(canvas);
scales.wrapS = scales.wrapT = T.RepeatWrapping;
// A second, mottled paint pass breaks up the bands without external textures.
const paint = canvas.cloneNode(),
  brush = paint.getContext('2d');
brush.fillStyle = '#bcad92';
brush.fillRect(0, 0, 256, 256);
for (let i = 0; i < 32; i++)
  for (let j = 0; j < 32; j++) {
    const t =
      Math.sin(i * 37 + j * 49) * 0.16 + Math.cos(i * 0.86 + j * 0.37) * 0.13 + Math.sin(j * 0.93 - i * 0.31) * 0.12;
    const light = 211 + Math.floor(82 * t);
    brush.fillStyle = 'rgb(' + light + ',' + light + ',' + light + ')';
    for (const offset of [0, 256]) {
      brush.beginPath();
      brush.ellipse(i * 8 + (j % 2) * 4 - offset, j * 8 + 4, 3.8, 3.76, 0, 0, Math.PI * 2);
      brush.fill();
    }
  }
const mottling = new T.CanvasTexture(paint);
mottling.wrapS = mottling.wrapT = T.RepeatWrapping;
const skin = new T.MeshStandardMaterial({
  vertexColors: true,
  map: mottling,
  envMapIntensity: 0.38,
  roughness: 0.81,
  bumpMap: scales,
  bumpScale: 0.023,
  side: T.DoubleSide,
});
const satin = new T.MeshStandardMaterial({
  vertexColors: true,
  envMapIntensity: 0.31,
  roughness: 0.62,
  side: T.DoubleSide,
});

// Sections are [x,y,z, radius in the profile plane, lateral radius, optional tilt].
// Interpolate both the centre line and the two radii with the same cubic spline.
export function form(parent, paint, sections, axis = 'x', steps = 3, n = 14) {
  const pos = [],
    rgb = [],
    uv = [],
    indices = [],
    count = steps * (sections.length - 1);
  const [base, dark, belly] = Array.isArray(paint) ? paint.map((c) => new T.Color(c)) : [new T.Color(paint)];
  const tint = new T.Color();
  let length = 0,
    prev;
  for (let i = 0; i <= count; i++) {
    const k = Math.min(sections.length - 2, Math.floor(i / steps)),
      t = i / steps - k;
    const at = (j) => sections[Math.max(0, Math.min(sections.length - 1, k + j))];
    const sample = (d) => {
      const a = at(-1)[d] || 0,
        b = at(0)[d] || 0,
        c = at(1)[d] || 0,
        e = at(2)[d] || 0;
      return b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - e + t * (3 * (b - c) + e - a)));
    };
    const x = sample(0),
      y = sample(1),
      z = sample(2),
      r = Math.max(0.001, sample(3)),
      w = Math.max(0.001, sample(4)),
      tilt = sample(5);
    if (prev) length += Math.hypot(x - prev[0], y - prev[1], z - prev[2]);
    prev = [x, y, z];
    for (let j = 0; j < n; j++) {
      const a = (j * 2 * PI) / n,
        h = cos(a),
        v = sin(a),
        f = i / count;
      const u = r * h,
        l = w * v;
      if (axis === 'x') pos.push(x - u * sin(tilt), y + u * cos(tilt), z + l);
      if (axis === 'y') pos.push(x + u, y, z + l);
      if (axis === 'z') pos.push(x + l, y + u, z);
      uv.push(length * 0.66, (j / n) * 3);
      tint.copy(base);
      if (dark) {
        const ridge = axis === 'x' ? h : axis === 'z' ? h : 0.15;
        const stripe = sin(x * 9 + y * 1.4 + sin(x * 6 + z * 2) + v * 0.6);
        const bars = ramp(0.1, 0.77, stripe + ridge * 0.82) * ramp(-0.18, 0.55, ridge + 0.21 * sin(x * 5));
        tint.lerp(dark, 0.8 * bars + 0.16 * ramp(0.3, 1, ridge));
        tint.lerp(belly, ramp(0.25, 0.78, -ridge + 0.075 * sin(x * 8 + z * 3)));
        tint.multiplyScalar(0.94 + 0.05 * sin(17 * x + 12 * y) * cos(z * 21) + 0.045 * cos(15 * y + 30 * z));
      } else tint.multiplyScalar(0.79 + 0.21 * f + 0.05 * cos(a * 7));
      tint.multiplyScalar(dark ? 0.91 : 0.69);
      rgb.push(tint.r, tint.g, tint.b);
      if (i) {
        const b = i * n + j,
          c = i * n + ((j + 1) % n);
        indices.push(b - n, c - n, b, b, c - n, c);
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new T.Float32BufferAttribute(rgb, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return add(parent, geo, dark ? skin : satin);
}

// Bend the skin progressively at the joint. The tip follows its rigid attachments.
export function joint(parent, mesh, x, y, start, end) {
  mesh.userData.bends = true;
  const pivot = grp(parent, x, y, 0),
    geo = mesh.geometry,
    p = geo.attributes.position;
  const rest = p.array.slice(),
    vec = new T.Vector3(),
    origin = pivot.position;
  const weights = Array.from({ length: p.count }, (_, i) => ramp(0, 1, (p.getX(i) - start) / (end - start)));
  pivot.bend = (angle, axis = 'z') => {
    pivot.rotation[axis] = angle;
    weights.forEach((weight, i) => {
      if (!weight) return;
      vec
        .fromArray(rest, 3 * i)
        .sub(origin)
        .applyQuaternion(pivot.quaternion)
        .add(origin);
      const a = i * 3;
      p.setXYZ(
        i,
        rest[a] + weight * (vec.x - rest[a]),
        rest[a + 1] + weight * (vec.y - rest[a + 1]),
        rest[a + 2] + weight * (vec.z - rest[a + 2]),
      );
    });
    p.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
  };
  return pivot;
}
export function eyes(g, x, y, z, size, color = 0xf8a12c) {
  for (const s of sides) {
    const e = grp(g, x, y, z * s);
    e.scale.setScalar(size);
    oval(e, 0x422c21, 0, 0, 0, 1.34, 1.19, 0.61);
    oval(e, color, 0.06, 0, s * 0.32, 1, 1, 0.54);
    oval(e, pupil, 0.23, 0.02, s * 0.67, 0.58, 0.76, 0.32);
    oval(e, 0xffffff, 0.39, 0.39, s * 0.91, 0.184, 0.18, 0.1);
  }
}
export function horn(g, x, y, z, dx, dy, dz, r, c = bone) {
  const axis = Math.abs(dy) > Math.abs(dx) ? 'y' : Math.abs(dx) > Math.abs(dz) ? 'x' : 'z';
  form(
    g,
    c,
    [
      [x, y, z, r, r],
      [x + 0.48 * dx, y + 0.41 * dy, z + 0.56 * dz, r * 0.64, r * 0.62],
      [x + 0.81 * dx, y + 0.72 * dy, z + 0.86 * dz, r * 0.28, r * 0.27],
      [x + dx, y + dy, z + dz, 0, 0],
    ],
    axis,
    3,
    10,
  );
}
export function feather(g, c, x, y, z, dx, dy, dz, w) {
  const along = Math.abs(dx) > Math.abs(dz);
  form(
    g,
    c,
    [0, 0.28, 0.7, 1].map((t, i) => [
      x + dx * t,
      y + dy * t + 0.06 * sin(t * PI),
      z + dz * t,
      [0, 0.054, 0.044, 0][i],
      w * [0, 0.96, 1, 0][i],
    ]),
    along ? 'x' : 'z',
    3,
    8,
  );
}

// Bake the small scales, teeth and feathers together, preserving animated pivots
// and vertex colours (the scenery freezer only handles unpainted geometry).
export function pack(root, rig) {
  const pivots = new Set([
    root,
    rig.head,
    rig.jaw,
    rig.tail,
    rig.neck,
    ...(rig.wings || []),
    ...(rig.fins || []).map((f) => f.fin),
  ]);
  root.updateMatrixWorld(true);
  for (const node of pivots) {
    if (!node) continue;
    const batches = new Map(),
      inv = node.matrixWorld.clone().invert();
    function visit(o) {
      if (o !== node && pivots.has(o)) return;
      if (o.isMesh && !o.userData.bends) {
        const geo = o.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv, o.matrixWorld));
        if (!batches.has(o.material)) batches.set(o.material, []);
        batches.get(o.material).push(geo);
        o.parent.remove(o);
      } else o.children.slice().forEach(visit);
    }
    visit(node);
    for (const [material, list] of batches) add(node, BufferGeometryUtils.mergeBufferGeometries(list), material);
  }
  return rig;
}
