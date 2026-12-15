import * as T from 'three';
import { add, grp, box, cylY, ICO, rail } from '../../kit/geo.js';
import { reduceMotion } from '../../kit/util.js';

const bud = new T.SphereGeometry(1, 7, 5);
function blob(g, c, x, y, z, w, h, d) {
  const mesh = add(g, bud, c, x, y, z);
  mesh.scale.set(w, h, d);
  return mesh;
}

// Contours are drawn in the tabletop plane, with positive z towards the beach.
function shelf(g, points, y, depth, color, bevel = 0.22) {
  const spline = new T.CatmullRomCurve3(
    points.map(([x, z]) => new T.Vector3(x, -z, 0)),
    true,
  );
  const shape = new T.Shape(spline.getSpacedPoints(points.length * 5).map((p) => new T.Vector2(p.x, p.y)));
  const geo = new T.ExtrudeGeometry(shape, {
    depth: depth - 2 * bevel,
    bevelSegments: 2,
    bevelThickness: bevel,
    bevelSize: bevel,
  });
  geo.rotateX(-Math.PI / 2);
  add(g, geo, color, 0, y - depth + bevel, 0);
}
function palm(g, x, y, z, h) {
  const tree = grp(g, x, y, z);
  tree.scale.setScalar(h);
  for (let i = 0; i < 6; i++)
    cylY(tree, 0.28 - 0.018 * i, 0.55, i % 2 ? 0x99512e : 0xbd7234, 0, 0.26 + i * 0.5, 0, 8);
  for (let i = 0; i < 8; i++) {
    const leaf = grp(tree, 0, 3, 0);
    leaf.rotation.y = i * 2.4;
    blob(leaf, i % 2 ? 0x80be36 : 0x168355, 0.77, 0, 0, 1.08, 0.16, 0.39).rotation.z = i % 2 ? 0.28 : -0.36;
  }
}
function fern(g, x, y, z, i) {
  const plant = grp(g, x, y, z);
  plant.rotation.y = i * 1.3;
  plant.scale.setScalar(0.54 + 0.24 * Math.cos(i));
  for (let j = 0; j < 7; j++) {
    const leaf = grp(plant);
    leaf.rotation.y = j * 2.4;
    blob(leaf, j % 2 ? 0x247242 : 0x539d2d, 0.6, 0.51, 0, 0.92, 0.17, 0.23).rotation.z = 0.42 + j * 0.12;
  }
  if (i % 3 === 0)
    for (let j = -1; j <= 1; j++) blob(plant, 0xff6826, j * 0.24, 1, 0, 0.155, 0.33, 0.15).rotation.z = -j * 0.45;
}
function ridge(g, ctx) {
  // Dark basalt columns step down into the canyon, around a two-stage waterfall.
  for (let i = -6; i <= 6; i++) {
    const x = i * 2.1 + 1,
      z = -20.3 + 0.68 * Math.cos(i * 4);
    const h = 4.8 + 1.6 * Math.sin(i * 2.54);
    add(g, new T.CylinderGeometry(1.54, 2.4, h, 7), i % 2 ? 0x865848 : 0x684548, x, 3 + h / 2, z);
    cylY(g, 1.58, 0.29, 0x699534, x, 3 + h, z, 7);
  }
  const volcano = grp(g, -2.38, 3, -18.95);
  for (const [a, b, h, y, c] of [
    [2.3, 5.15, 5, 2.5, 0x683e35],
    [1.68, 2.46, 2, 5.86, 0x884331],
    [1.5, 1.82, 0.64, 6.99, 0xca4723],
  ]) {
    add(volcano, new T.CylinderGeometry(a, b, h, 13), c, 0, y, 0);
  }
  cylY(volcano, 1.53, 0.1, 0xffad25, 0, 7.36, 0);
  for (let i = 0; i < 7; i++) {
    const vent = grp(volcano);
    vent.rotation.y = i * 0.91;
    rail(
      vent,
      [
        [1.46, 7.35, 0],
        [1.89, 6.59, 0.18],
        [2.09, 6.02, 0],
        [2.55, 5.02, 0.37],
        [2.9, 4.23, 0.33],
      ],
      0.115,
      0xef571a,
    );
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 3; i++) {
      const h = 4.6 - 0.81 * i;
      add(
        g,
        new T.CylinderGeometry(1.21, 1.8, h, 6),
        0x926244,
        2.5 + s * (2.02 + i * 0.29),
        3 + h / 2,
        -16.3 + i * 1.05,
      );
    }
  shelf(
    g,
    [
      [0.45, -17.8],
      [5, -17.9],
      [4.63, -15],
      [1, -14.5],
    ],
    7.54,
    5.4,
    0x81614c,
  );
  blob(g, 0x52dcee, 2.55, 7.53, -16.14, 2, 0.19, 1.97);
  const spray = grp(g);
  spray.userData.dynamic = true;
  const foam = [];
  for (let i = 0; i < 11; i++) {
    const x = 1.25 + i * 0.25;
    box(g, 0.33, 4.94, 0.39, i % 3 ? 0x45c0ed : 0xa1f4ff, x, 5.23, -14.31 + 0.12 * Math.sin(i)).rotation.x = -0.088;
    foam.push(blob(spray, 0xdcfcff, x, 3, -13.75 + 0.41 * Math.sin(i * 13), 0.54, 0.35, 0.55));
  }
  if (!reduceMotion) ctx.onUpdate((dt, t) => foam.forEach((f, i) => (f.position.y = 3 + 0.13 * Math.sin(i + t * 5))));
}

export function island(g, ctx) {
  // A continuous, transparent water layer exposes the swimmers through the front edge.
  const sea = new T.MeshBasicMaterial({
    color: 0x39cbe5,
    transparent: true,
    opacity: 0.135,
    depthWrite: false,
    side: T.DoubleSide,
  });
  shelf(
    g,
    [
      [-31, -8],
      [-29, -18],
      [-18, -23],
      [17, -23],
      [28, -20],
      [31, -11],
      [31, 14],
      [28, 21],
      [19, 23.5],
      [-19, 23.5],
      [-28, 21],
      [-31, 14],
    ],
    2.86,
    2.9,
    sea,
    0.38,
  );
  const west = [
    [-30, -14],
    [-24, -20],
    [-11, -22],
    [0, -19],
    [0.94, -14],
    [-2, -8],
    [0.59, -1],
    [-2.8, 5],
    [-2.2, 10],
    [-8, 12.7],
    [-16, 9.3],
    [-25, 12.8],
    [-30, 8],
  ];
  const east = [
    [5, -16],
    [11, -22],
    [24, -20],
    [30, -15],
    [31, -4],
    [29, 3],
    [30, 10],
    [25, 14],
    [17, 11],
    [10, 12],
    [4, 9],
    [0.6, 6],
    [3.57, -1],
    [0.83, -8],
  ];
  for (const [i, bank] of [west, east].entries()) {
    shelf(g, bank, 3.11, 3.25, 0xe9b560, 0.5);
    const turf = bank.map(([x, z]) => [x * 0.948 + (i ? 1 : -1) * 0.6, z > 8 ? z - 2.67 : z * 0.975]);
    shelf(g, turf, 3.39, 0.53, i ? 0x9cc842 : 0x80b842);
  }
  shelf(
    g,
    [
      [-30, -14],
      [-25, -19],
      [-15, -21],
      [-9, -18],
      [-9, -11],
      [-17, -10],
      [-25, -8],
    ],
    4.63,
    1.52,
    0x497e40,
  );
  shelf(
    g,
    [
      [9, -18],
      [18, -21],
      [27, -18],
      [29, -11],
      [24, -9],
      [13, -11],
    ],
    5.38,
    2.5,
    0xb17141,
  );
  shelf(
    g,
    [
      [11, -17],
      [19, -20],
      [26, -17],
      [28, -12],
      [23, -10],
      [14, -12],
    ],
    5.55,
    0.46,
    0xe3aa54,
    0.12,
  );
  // The river sits just below the sand, descending to the broad shallow delta.
  const river = new T.CatmullRomCurve3(
    [
      [2.4, 2.94, -14.5],
      [-0.56, 2.94, -8],
      [2.04, 2.94, -1],
      [-1.12, 2.94, 5.5],
      [0.4, 2.94, 10.7],
    ].map((p) => new T.Vector3(...p)),
  );
  for (let i = 0; i < 34; i++) {
    const p = river.getPointAt(i / 33);
    const bend = Math.sin(i * 1.12);
    blob(g, 0x32b4d2, p.x, p.y, p.z, 1.43 + 0.19 * bend, 0.065, 1.35);
    if (i % 4 === 0) blob(g, 0xb7f3eb, p.x + 0.4 * bend, 3.012, p.z, 0.115, 0.018, 0.54).rotation.y = 0.38 * bend;
    if (i % 3 === 0) {
      const x = p.x + (i % 2 ? 1 : -1) * 1.59;
      add(g, ICO, i % 2 ? 0xa28762 : 0x857663, x, 3.07, p.z).scale.set(0.54, 0.44, 0.68);
      if (i % 2) fern(g, x + 0.42, 3.23, p.z, i);
    }
  }
  shelf(
    g,
    [
      [-1.4, 10],
      [2.8, 9.3],
      [6.3, 12],
      [3.1, 14.4],
      [-1.2, 13.2],
    ],
    2.16,
    2.25,
    0xe9b560,
  );
  ridge(g, ctx);
  // Cycads and clusters of rocks along the two coves.
  for (const [x, z] of [
    [-21, 11],
    [-12.4, 9.9],
    [-8, 12.6],
    [7, 11.4],
    [10, 12.3],
    [20, 12.6],
    [29, 12],
  ]) {
    for (let i = 0; i < 4; i++) {
      const r = 0.62 + 0.28 * Math.sin(i * 2 + x);
      add(g, ICO, i % 2 ? 0xbf9457 : 0x8c7c62, x + 0.72 * i - 1, 2.72, z + 0.38 * Math.cos(i)).scale.set(
        r,
        r * 1.22,
        r * 0.89,
      );
    }
    fern(g, x, 3.17, z - 0.75, 3);
  }
  for (const [x, z] of [
    [10, -1],
    [12, 1],
    [24, -1],
    [25, -7],
    [27, 1],
    [20, 9],
    [12, 7],
    [-13, -7],
  ]) {
    for (let i = 0; i < 4; i++) fern(g, x + 1.6 * Math.sin(i * 2.7), 3.29, z + 0.82 * Math.cos(i * 2.7), i + 2);
  }
  for (const [x, y, z, h] of [
    [-29, 4.6, -14, 1.46],
    [-23, 4.6, -17, 0.91],
    [-19, 4.6, -18, 1.07],
    [-12, 4.6, -18, 1.63],
    [-30, 3.3, -5, 1.1],
    [-19, 3.3, -7, 1],
    [-10, 3.3, -8.7, 0.63],
    [-29, 3.3, 2, 0.9],
    [-21, 3.3, 2, 0.76],
    [27, 5.3, -16.7, 0.83],
    [19, 5.5, -17, 0.64],
    [29, 3.3, -6, 0.87],
    [13, 3.3, -8, 1.13],
    [8, 3.3, 1, 0.88],
    [29, 3.12, 9, 1.05],
    [23, 3.1, 11, 0.77],
    [-25, 3.1, 11, 0.93],
    [-7, 3.1, 11, 0.62],
  ])
    palm(g, x, y, z, h);
  for (let i = 0; i < 44; i++) {
    const x = -27 + (i % 11) * 2.15 + 0.62 * Math.sin(i * 21),
      z = [-16, -8, 1, 8.35][Math.floor(i / 11)] + 0.62 * Math.cos(i * 4);
    fern(g, x, z < -15 && x < -9 ? 4.56 : z > 8 ? 3.1 : 3.37, z, i);
  }
  for (let i = 0; i < 24; i++) {
    const x = i * 2.36 - 27,
      z = 18.74 + 3.46 * Math.cos(i * 1.63);
    box(g, 1.04, 0.024, 0.094, 0x96edfa, x, 2.89, z);
    if (i % 2 === 0) box(g, 0.55, 0.026, 0.076, 0xf2ffff, x + 0.44, 2.89, z + 0.3);
    if (i % 6 === 1 || i % 6 === 2) continue;
    const rock = add(
      g,
      ICO,
      i % 3 ? 0x527a78 : 0xb8a066,
      x + 0.76 * Math.sin(i * 3),
      0.31,
      21.65 + 1.13 * Math.cos(i),
    );
    rock.scale.set(1 + 0.57 * Math.sin(i), 0.91 + 0.58 * Math.sin(i), 0.87);
    if (i % 4 === 0)
      for (let j = -1; j <= 1; j++)
        blob(g, 0xef765a, x + j * 0.31, 0.91, rock.position.z, 0.17, 0.7, 0.15).rotation.z = -j * 0.45;
  }
}
