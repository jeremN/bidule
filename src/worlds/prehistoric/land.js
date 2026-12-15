import { grp, rail } from '../../kit/geo.js';
import { oval, sides } from '../../kit/discovery.js';
import { bone, claw, eyes, feather, form, horn, joint } from './sculpt.js';

const colors = {
  rex: [0xca6a29, 0x542a24, 0xffcf82],
  tri: [0x278e89, 0x123e50, 0xffdb94],
  stego: [0x90579e, 0x402c60, 0xf6c289],
  anky: [0x88923a, 0x3e431e, 0xeecc77],
  diplo: [0x72a644, 0x21482b, 0xffdd85],
  brachio: [0x498caa, 0x153e5e, 0xf8d997],
  para: [0xe2a139, 0x904120, 0xffedb5],
  pachy: [0xc18346, 0x542825, 0xf8dc96],
  raptor: [0xbc5127, 0x401e20, 0xffde9d],
  comp: [0x91bf34, 0x254920, 0xffedb2],
  carno: [0xb9402e, 0x481e29, 0xf8c090],
  dilo: [0x589747, 0x223329, 0xf4da94],
  spino: [0x65904c, 0x183f38, 0xe6ca8e],
};
function foot(g, c, biped, raptor) {
  for (let i = -1; i <= 1; i++) {
    const raised = raptor && i === -1;
    const d = biped ? (i ? 0.74 : 0.93) : 0.49,
      z = i * 0.2,
      h = raised ? 0.39 : 0.12;
    form(
      g,
      c,
      [
        [0, 0.17, 0, 0.14, 0.18],
        [d * 0.44, 0.17, z, 0.146, 0.138],
        [d * 0.79, h, z * 1.48, 0.107, 0.099],
        [d, h, z * 1.65, 0.048, 0.054],
      ],
      'x',
      3,
      10,
    );
    horn(
      g,
      d * 0.79,
      h,
      z * 1.48,
      raised ? 0.25 : 0.22,
      raised ? -0.32 : -0.09,
      z * 0.38,
      0.091,
      biped ? claw : 0x9e774e,
    );
  }
}
function legs(g, c, kind) {
  const long = kind === 'diplo' || kind === 'brachio',
    wide = kind === 'anky';
  for (const s of sides)
    for (const front of [true, false]) {
      const x = (front ? 1.02 : -1.01) + (front ? -0.14 : 0.18) * s,
        z = s * (wide ? 0.83 : 0.61);
      const leg = grp(g, x, 0, z);
      leg.scale.set(front ? 0.82 : 1, wide ? 0.79 : long ? 1.13 : 1, front ? 0.83 : 1);
      const knee = long ? 0.03 : front ? -0.25 : 0.28;
      form(
        leg,
        c,
        [
          [0, 2.38, 0, 0, 0],
          [0, 2.08, 0, 0.49, 0.39],
          [0.01, 1.56, 0, 0.57, 0.45],
          [knee, 1.05, 0.072 * s, 0.39, 0.33],
          [knee * 0.4, 0.66, 0.05 * s, 0.34, 0.32],
          [0, 0.41, 0, 0.275, 0.27],
          [0.05, 0.21, 0, 0.35, 0.34],
          [0.08, 0.045, 0, 0.38, 0.35],
          [0.08, 0.01, 0, 0, 0],
        ],
        'y',
      );
      foot(leg, c, false);
      for (let i = 0; i < 3; i++) oval(leg, c[1], 0.12 + 0.05 * i, 1.81 - i * 0.17, s * 0.419, 0.056, 0.049, 0.03);
      for (let i = -1; i <= 1; i++) oval(leg, 0x806950, 0.39, 0.123, 0.19 * i, 0.111, 0.111, 0.092);
    }
}
function runner(g, c, kind) {
  const light = kind === 'comp' || kind === 'raptor' || kind === 'dilo';
  const thin = light ? 0.68 : 1;
  for (const s of sides) {
    const limb = grp(g, -0.62, 0, s * (light ? 0.39 : 0.55));
    const stride = s * (kind === 'comp' ? 0.63 : 0.43);
    form(
      limb,
      c,
      [
        [0, 2.94, 0, 0, 0],
        [-0.07, 2.6, 0, 0.62 * thin, 0.47 * thin],
        [0.14, 2.05, s * 0.085, 0.69 * thin, 0.52 * thin],
        [0.43 + stride * 0.48, 1.69, s * 0.14, 0.45 * thin, 0.36 * thin],
        [0.21 + stride * 0.7, 1.38, s * 0.13, 0.43 * thin, 0.31 * thin],
        [-0.26 + stride, 1.03, s * 0.06, 0.24 * thin, 0.2 * thin],
        [-0.32 + stride, 0.91, 0, 0.19 * thin, 0.19 * thin],
        [-0.2 + stride, 0.57, 0, 0.155 * thin, 0.152 * thin],
        [stride, 0.22, 0, 0.218 * thin, 0.22 * thin],
        [stride, 0.04, 0, 0, 0],
      ],
      'y',
    );
    const toes = grp(limb, stride, 0, 0);
    toes.scale.setScalar(light ? 0.76 : 1);
    foot(toes, c, true, kind === 'raptor');
    for (let i = 0; i < 4; i++) {
      const y = 0.32 + i * 0.091,
        x = stride - (y - 0.22) * 0.585;
      oval(limb, c[1], x + 0.17 * thin, y, 0, 0.052, 0.04, 0.123 * thin);
    }
    const arm = grp(g, 0.85, 2.35, (light ? 0.389 : 0.55) * s);
    const size = kind === 'carno' ? 0.57 : kind === 'rex' ? 0.74 : kind === 'para' ? 1.42 : 1;
    arm.scale.setScalar(size);
    form(
      arm,
      c,
      [
        [0, 0.28, 0, 0, 0],
        [0, 0.05, 0.06 * s, 0.204, 0.17],
        [-0.16, -0.36, 0.16 * s, 0.136, 0.128],
        [0.23, -0.52, 0.23 * s, 0.115, 0.098],
        [0.47, -0.61, 0.24 * s, 0.084, 0.085],
        [0.47, -0.67, 0.24 * s, 0, 0],
      ],
      'y',
    );
    if (kind === 'para') oval(arm, 0x765034, 0.48, -0.68, s * 0.24, 0.1, 0.132, 0.11);
    else for (const j of sides) horn(arm, 0.44, -0.58, s * 0.24 + j * 0.055, 0.12, -0.23, j * 0.061, 0.053, claw);
    if (kind === 'raptor')
      for (let j = 0; j < 9; j++)
        feather(
          arm,
          j % 2 ? claw : 0x804332,
          -0.14 + j * 0.069,
          -0.29 - 0.034 * j,
          0.22 * s,
          -0.69 + 0.043 * j,
          -0.46,
          0.17 * s,
          0.126,
        );
  }
}

// Heads share the jaw hinge but use different snout depths, lengths and profiles.
function skull(head, c, kind) {
  const rex = kind === 'rex',
    horned = kind === 'tri',
    beak = horned || kind === 'anky' || kind === 'para' || kind === 'pachy' || kind === 'stego';
  const slender = kind === 'spino' || kind === 'comp' || kind === 'dilo' || kind === 'raptor';
  const muzzle = slender ? 0.6 : horned ? 0.84 : kind === 'carno' ? 1.23 : kind === 'diplo' ? 0.68 : 1;
  const length = kind === 'spino' ? 1.5 : kind === 'carno' || kind === 'pachy' ? 0.67 : horned ? 0.86 : 1;
  const face = grp(head);
  face.scale.x = length;
  form(
    face,
    c,
    [
      [-0.48, 0.31, 0, 0, 0],
      [-0.31, 0.32, 0, 0.48, 0.43],
      [0.06, 0.36, 0, 0.59, 0.56],
      [0.39, 0.41, 0, 0.52, 0.52],
      [0.76, 0.32 * muzzle, 0, 0.355 * muzzle, 0.435 * muzzle],
      [1.22, 0.28 * muzzle, 0, 0.318 * muzzle, 0.386 * muzzle],
      [1.53, 0.26 * muzzle, 0, 0.343 * muzzle, 0.348 * muzzle],
      [1.68, 0.22 * muzzle, 0, 0.29 * muzzle, 0.226 * muzzle],
      [1.76, 0.14 * muzzle, 0, 0, 0],
    ],
    'x',
    5,
    24,
  );
  const jaw = grp(face);
  form(
    jaw,
    [c[2], c[0], c[2]],
    [
      [-0.27, -0.015, 0, 0, 0],
      [0, -0.074, 0, 0.256, 0.5],
      [0.41, -0.19, 0, 0.207, 0.456],
      [0.95, -0.23 * muzzle, 0, 0.14 * muzzle, 0.339 * muzzle],
      [1.43, -0.21 * muzzle, 0, 0.143 * muzzle, 0.33 * muzzle],
      [1.64, -0.145 * muzzle, 0, 0, 0],
    ],
  );
  oval(jaw, 0x773536, 0.82, -0.088, 0, 0.77, 0.073, 0.325 * muzzle);
  oval(jaw, 0xcf7473, 0.87, -0.042, 0, 0.56, 0.052, 0.23 * muzzle);
  eyes(face, 0.34, 0.54, 0.492, rex ? 0.112 : 0.138);
  for (const s of sides) {
    form(face, c, [
      [0.028, 0.585, 0.47 * s, 0, 0],
      [0.22, 0.738, 0.45 * s, 0.108, 0.099],
      [0.48, 0.693, 0.45 * s, 0.093, 0.1],
      [0.66, 0.47, 0.381 * s, 0, 0],
    ]);
    oval(face, claw, 1.49, 0.354 * muzzle, 0.34 * muzzle * s, 0.082, 0.043, 0.039).rotation.z = 0.28;
    if (!beak && kind !== 'diplo' && kind !== 'brachio') {
      for (let i = 0; i < 11; i++) {
        const x = 0.52 + i * 0.107,
          z = s * (0.38 - 0.086 * (x - 0.57)) * muzzle;
        horn(face, x, 0.026, z, -0.022, -(0.137 + 0.047 * Math.sin(i * 1.9)) * muzzle, 0, 0.05, bone);
        horn(jaw, x + 0.045, -0.145 * muzzle, z * 0.87, -0.031, 0.109 * muzzle, 0, 0.036, bone);
      }
    }
    for (let i = 0; i < 5; i++) {
      const x = 0.81 + i * 0.128;
      oval(face, c[1], x, 0.092 * muzzle, (0.35 - i * 0.014) * muzzle * s, 0.034, 0.027, 0.023);
    }
    if (kind === 'carno') horn(face, 0.26, 0.74, s * 0.4, -0.14, 0.36, s * 0.44, 0.19, claw);
    if (kind === 'dilo')
      form(face, 0xf14f24, [
        [-0.12, 0.84, s * 0.21, 0, 0],
        [0.21, 1, s * 0.21, 0.33, 0.083],
        [0.64, 0.77, s * 0.19, 0.34, 0.09],
        [1.23, 0.36, s * 0.1, 0, 0],
      ]);
  }
  if (beak)
    form(face, 0x67432a, [
      [1.32, 0.22, 0, 0.237, 0.34],
      [1.55, 0.188, 0, 0.324, 0.368],
      [1.73, 0.095, 0, 0.249, 0.255],
      [1.83, -0.22, 0, 0, 0],
    ]);
  if (kind === 'brachio') oval(face, c[0], 0.49, 0.77, 0, 0.45, 0.37, 0.398);
  if (kind === 'para')
    form(face, 0xca4e29, [
      [-1.88, 0.96, 0, 0, 0],
      [-1.68, 1.13, 0, 0.128, 0.16],
      [-0.73, 1.36, 0, 0.21, 0.23],
      [0.24, 1.02, 0, 0.28, 0.29],
      [0.71, 0.56, 0, 0, 0],
    ]);
  if (kind === 'pachy') {
    oval(face, bone, 0.08, 0.865, 0, 0.78, 0.62, 0.594);
    for (let i = 0; i < 14; i++) {
      const a = (i * Math.PI) / 7;
      horn(
        face,
        0.08 + 0.65 * Math.cos(a),
        0.83,
        0.54 * Math.sin(a),
        0.27 * Math.cos(a),
        0.13,
        0.21 * Math.sin(a),
        0.12,
      );
    }
  }
  if (horned) {
    const frill = grp(head, -0.18, 0.52, 0);
    frill.rotation.z = 0.51;
    oval(frill, c[1], 0, 0.16, 0, 0.241, 1.26, 1.17);
    for (let i = -8; i <= 8; i++) {
      const a = i * 0.244,
        y = Math.cos(a),
        z = Math.sin(a);
      form(
        frill,
        i % 2 ? 0x44a197 : 0x348e85,
        [
          [0.18, 0.41 * y + 0.16, 0.39 * z, 0.1, 0.09],
          [0.135, 0.94 * y + 0.16, 0.91 * z, 0.155, 0.14],
          [0.04, 1.38 * y + 0.16, 1.26 * z, 0, 0],
        ],
        Math.abs(y) > 0.7 ? 'y' : 'z',
      );
      oval(frill, 0xf8a63e, 0.274, 0.94 * y + 0.16, 0.9 * z, 0.048, 0.09, 0.09);
      horn(frill, 0.01, 1.19 * y + 0.16, 1.113 * z, -0.14, 0.18 * y, 0.18 * z, 0.104);
    }
    for (const s of sides) {
      // Thick brow bosses flow into the lighter, curved tips.
      oval(head, c[1], .27, .7, .4*s, .34, .24, .26);
      form(head, 0xffe6b7, [
        [.19,.67,.4*s,.25,.24,.58],
        [.42,.97,.45*s,.215,.206,.58],
        [.68,1.29,.49*s,.16,.154,.53],
        [1.01,1.57,.53*s,.097,.092,.44],
        [1.38,1.765,.56*s,0,0,.38],
      ], 'x', 4, 16);
    }
    horn(head, 1.19, 0.43, 0, 0.32, 0.61, 0, 0.18);
  }
  return jaw;
}
function plates(g, tail) {
  // The two rows alternate, with the largest plates just above the hips.
  const row = [
    [-3.29, 1.44, 0.32],
    [-2.95, 1.61, 0.49],
    [-2.56, 1.79, 0.65],
    [-2.13, 2.05, 0.85],
    [-1.61, 2.49, 1.03],
    [-1.02, 2.83, 1.34],
    [-0.38, 2.95, 1.28],
    [0.24, 2.87, 1.18],
    [0.79, 2.58, 1],
    [1.31, 2.18, 0.78],
    [1.76, 1.85, 0.56],
    [2.12, 1.59, 0.41],
    [2.45, 1.42, 0.26],
  ];
  row.forEach(([x, y, h], i) => {
    const moving = x < -2.4,
      s = i % 2 ? 1 : -1;
    const plate = grp(moving ? tail : g, x + (moving ? 1.65 : 0), y - (moving ? 1.61 : 0), s * 0.13);
    plate.scale.setScalar(h);
    plate.rotation.set(s * 0.19, 0, -0.13 * x);
    form(
      plate,
      [0xec6332, 0xa83120, 0xffad43],
      [
        [0, -0.24, 0, 0.16, 0.12],
        [0, 0.04, 0, 0.34, 0.125],
        [0.01, 0.52, 0, 0.41, 0.098],
        [0.06, 0.9, 0, 0.15, 0.043],
        [0.09, 1, 0, 0, 0],
      ],
      'y',
    );
    for (const j of [-1, 0, 1])
      rail(
        plate,
        [
          [0, 0, s * 0.12],
          [0.15 * j, 0.49, s * 0.097],
          [0.075 + 0.05 * j, 0.88, s * 0.042],
        ],
        0.015,
        0xffa44a,
      );
  });
  for (const s of sides) for (const x of [-2.48, -2.08]) horn(tail, x, -0.36, 0.09 * s, -0.39, 0.51, 0.73 * s, 0.12);
}
export function land(g, kind) {
  const c = colors[kind],
    long = ['diplo', 'brachio'].includes(kind),
    anky = kind === 'anky',
    stego = kind === 'stego';
  const quad = long || anky || stego || kind === 'tri',
    light = ['raptor', 'comp', 'dilo'].includes(kind);
  const bulk = light ? 0.68 : 1;
  const hip = quad ? (anky ? 1.28 : long ? 2 : 1.75) : 2.32;
  const end = long ? -5.25 : quad ? -4.46 : -4.7;
  const necks = {
    diplo: [
      [1.68, 2.32, 0.56, 0.51, 0.62],
      [2.23, 3.11, 0.41, 0.4, 1.1],
      [2.51, 4.14, 0.303, 0.32, 1.24],
      [2.92, 4.81, 0.26, 0.27, 0.52],
      [3.32, 4.87, 0.22, 0.21],
    ],
    brachio: [
      [1.48, 2.71, 0.73, 0.68, 1.04],
      [1.68, 3.71, 0.52, 0.51, 1.44],
      [1.71, 5.24, 0.39, 0.37, 1.48],
      [1.95, 6.11, 0.33, 0.32, 0.7],
      [2.26, 6.24, 0.26, 0.28],
    ],
    stego: [
      [1.54, 1.59, 0.58, 0.54, -0.54],
      [2.17, 1.23, 0.36, 0.35, -0.3],
      [2.68, 1.12, 0.28, 0.29],
    ],
    anky: [
      [1.52, 1.25, 0.68, 0.77],
      [2.05, 1.16, 0.43, 0.54],
      [2.32, 1.14, 0.35, 0.46],
    ],
    tri: [
      [1.64, 1.86, 0.71, 0.67],
      [1.99, 1.96, 0.5, 0.5],
    ],
  };
  const high = kind === 'para' || kind === 'pachy';
  const neck = necks[kind] || [
    [1.31, 2.67, 0.68 * bulk, 0.61 * bulk, 0.64],
    [1.71, high ? 3.48 : 3.04, 0.47 * bulk, 0.48 * bulk, 0.68],
    [2, high ? 3.77 : 3.21, 0.41 * bulk, 0.42 * bulk],
  ];
  const [hx, hy] = neck.at(-1),
    w = anky ? 1.23 : quad ? 0.88 : 0.705 * bulk,
    h = anky ? 0.82 : quad ? 1.14 : 0.89 * bulk;
  const profile = [
    [end, quad ? 1.28 : 2.27, 0, 0],
    [-3.77, quad ? 1.21 : 2.08, 0.16 * bulk, 0.124 * bulk],
    [-2.75, quad ? 1.38 : 2.04, 0.31 * bulk, 0.29 * bulk],
    [-1.89, hip - 0.16, 0.52 * h, 0.54 * w],
    [-1.18, hip + 0.05, 0.91 * h, 0.92 * w],
    [-0.52, hip + 0.04, 1.06 * h, w],
    [0.26, hip - 0.03, h, w],
    [0.94, hip + (kind === 'brachio' ? 0.34 : 0), 0.88 * h, 0.92 * w],
    ...neck,
    [hx + 0.23, hy, 0, 0],
  ];
  const torso = form(
    g,
    c,
    profile.map(([x, y, r, d, a]) => [x, y, 0, r, d, a]),
    'x',
    6,
    32,
  );
  const tail = joint(g, torso, -1.65, 1.61, -1.34, -2.4);
  const pivot = long ? joint(g, torso, 1.14, 2.17, 1, 2.15) : g;
  const head = grp(pivot, hx - (long ? 1.14 : 0), hy - (long ? 2.17 : 0) - 0.16, 0);
  const size = long
    ? 0.61
    : stego
      ? 0.55
      : light
        ? 0.68
        : kind === 'rex'
          ? 1.12
          : kind === 'tri'
            ? 1.18
            : kind === 'spino'
              ? 0.83
              : 0.9;
  head.scale.setScalar(size);
  if (anky) head.scale.z = 1.38;
  const jaw = skull(head, c, kind);
  if (kind === 'para') head.rotation.z = -0.31;
  if (kind === 'raptor' || kind === 'comp') head.rotation.z = -0.137;
  if (quad) legs(g, c, kind);
  else runner(g, c, kind);
  if (stego) plates(g, tail);
  if (anky) {
    for (let i = -4; i <= 4; i++)
      for (let j = -3; j <= 3; j++) {
        const x = i * 0.399,
          a = j * 0.43,
          R = 1 - 0.27 * (i / 4) ** 2;
        const plate = grp(g, x, 1.26 + 0.79 * Math.cos(a) * R, 1.19 * Math.sin(a) * R);
        plate.rotation.x = a;
        form(
          plate,
          0xc79954,
          [
            [0, -0.11, 0, 0.16, 0.2],
            [0, 0.06, 0, 0.228, 0.273],
            [-0.06, 0.21, 0, 0.159, 0.116],
            [-0.19, 0.32, 0, 0, 0],
          ],
          'y',
          2,
          7,
        );
      }
    for (const s of sides) {
      oval(tail, 0xac8748, -2.45, -0.37, s * 0.23, 0.614, 0.36, 0.35);
      horn(head, -0.12, 0.51, s * 0.44, -0.52, 0.23, 0.26 * s, 0.15);
    }
  }
  if (long || kind === 'tri')
    for (let i = 0; i < 12; i++) {
      const x = -1.52 + i * 0.195;
      horn(g, x, hip + h * (1.025 - 0.18 * (x + 0.34) ** 2), 0, -0.08, 0.145, 0, 0.067, c[1]);
    }
  if (kind === 'raptor') {
    for (const s of sides) {
      for (let i = 0; i < 16; i++)
        feather(
          g,
          i % 3 ? c[1] : c[2],
          -4.39 + 0.175 * i,
          2.2 - 0.15 * Math.sin(i * 0.27),
          0.035 * s,
          -0.52,
          -0.04,
          0.28 * s,
          0.118,
        );
      for (let i = 0; i < 10; i++)
        feather(
          head,
          i % 3 ? c[0] : c[1],
          0.27 - i * 0.052,
          0.83 - i * 0.035,
          0.16 * s,
          -0.54,
          -0.093,
          0.106 * s,
          0.128,
        );
    }
  }
  if (kind === 'spino')
    for (let i = -9; i <= 9; i++) {
      const x = i * 0.189,
        H = 2.15 - 0.018 * i * i;
      form(
        g,
        i % 2 ? 0xe16422 : 0xef8d35,
        [
          [x, 2.34, 0, 0.18, 0.15],
          [x, 2.98, 0, 0.147, 0.13],
          [x - 0.12, 2.54 + H, 0, 0.116, 0.061],
          [x - 0.13, 2.64 + H, 0, 0, 0],
        ],
        'y',
      );
    }
  return { tail, neck: pivot, head, jaw };
}
