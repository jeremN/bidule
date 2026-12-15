import { grp, rail } from '../../kit/geo.js';
import { oval, sides } from '../../kit/discovery.js';
import { bone, claw, eyes, feather, form, horn, joint } from './sculpt.js';

const blue = 0x203959,
  sky = 0x3988ae,
  orange = 0xe05b2b;
export function flyer(g, kind) {
  const micro = kind === 'micro',
    bird = micro || kind === 'arch',
    quet = kind === 'quet';
  const c = [micro ? blue : bird ? orange : quet ? 0xeed4a6 : 0x36538c, micro ? 0x061537 : blue, micro ? sky : bone];
  const neck = quet ? 2.16 : 1.55;
  form(g, c, [
    [-1.42, 0, 0, 0, 0],
    [-0.89, -0.06, 0, 0.32, 0.31],
    [-0.16, 0, 0, 0.53, 0.52],
    [0.42, 0.09, 0, 0.48, 0.41],
    [0.85, 0.29, 0, 0.29, 0.26],
    [neck, 0.72, 0, 0.225, 0.21],
    [neck + 0.19, 0.75, 0, 0, 0],
  ]);
  const head = grp(g, neck, 0.76, 0);
  oval(head, c[0], 0.09, 0.06, 0, 0.53, 0.45, 0.389);
  eyes(head, 0.28, 0.16, 0.34, 0.102);
  const tip = bird ? 0.99 : quet ? 2.68 : 2.08;
  for (const s of sides) {
    const bill = grp(head, 0.26, -0.04, 0);
    bill.rotation.z = s * 0.054;
    form(bill, s > 0 ? 0xf9ad33 : 0xffd26c, [
      [-0.2, s * 0.071, 0, 0.128, 0.31],
      [0.29, s * 0.084, 0, 0.119, 0.272],
      [tip * 0.68, s * 0.058, 0, 0.064, 0.109],
      [tip, 0, 0, 0.009, 0.006],
    ]);
  }
  if (!bird)
    form(head, orange, [
      [quet ? -0.89 : -1.84, 0.77, 0, 0, 0],
      [-0.73, 0.669, 0, quet ? 0.23 : 0.15, 0.127],
      [-0.27, 0.39, 0, 0.305, 0.187],
      [0.29, 0.29, 0, 0, 0],
    ]);
  else {
    form(g, c, [
      [-3.73, 0.33, 0, 0, 0],
      [-2, 0.11, 0, 0.096, 0.083],
      [-0.91, 0, 0, 0.24, 0.21],
    ]);
    for (let i = 0; i < 14; i++)
      for (const s of sides)
        feather(g, i % 2 ? c[0] : blue, -1 - i * 0.17, 0.06 + i * 0.018, 0, -0.72, 0.026, s * 0.33, 0.125);
  }
  const wings = sides.map((s) => {
    const wing = grp(g, 0.09, 0.16, s * 0.24);
    form(
      wing,
      c,
      [
        [0, 0, 0, 0.29, 0.37],
        [-0.31, 0.1, s * 1.04, 0.214, 0.23],
        [0.51, 0.34, 2.1 * s, 0.132, 0.16],
        [0.33, 0.5, s * 2.83, 0.087, 0.11],
        [-0.41, 0.57, s * 4.44, 0, 0],
      ],
      'z',
    );
    if (!bird) {
      form(
        wing,
        quet ? 0xd9a678 : 0xf7a637,
        [
          [-0.59, -0.079, 0, 0.08, 0.72],
          [-0.79, 0.052, 1.05 * s, 0.12, 0.68],
          [-0.37, 0.273, 2.09 * s, 0.116, 1],
          [-0.256, 0.43, 2.9 * s, 0.082, 0.68],
          [-0.42, 0.552, 4.44 * s, 0, 0],
        ],
        'z',
        7,
      );
      // Raised leading edge and skin folds follow the wrist into the wing tip.
      rail(wing, [[.48,.41,2.1*s],[.32,.56,2.83*s],[-.4,.57,4.4*s]], .057, c[1]);
      for (let j=0;j<4;j++) {
        const d=j*.19;
        rail(wing, [[.37,.41,2.1*s],[-.67+d,.32,1.8*s],[-1.28+d,.17,1.15*s]], .016, 0xca732b);
      }
      for (let j = 0; j < 3; j++) horn(wing, 0.51, 0.37, s * 2.04, 0.26, 0.18, s * j * 0.11, 0.054, claw);
    } else {
      for (let j = 0; j < 22; j++) {
        const t = j / 22;
        const x =
          t < 0.28 ? (-0.31 * t) / 0.28 : t < 0.56 ? -0.31 + (0.82 * (t - 0.28)) / 0.28 : 0.51 - (t - 0.56) * 1.12;
        feather(
          wing,
          j % 2 ? blue : sky,
          x,
          0.52 * t,
          s * t * 3.69,
          -1.47 + 0.48 * t,
          -0.12,
          s * (0.42 + 0.59 * t),
          0.226,
        );
        feather(wing, j % 2 ? c[2] : c[0], x, 0.52 * t + 0.066, s * t * 3.69, -0.88, 0.012, s * 0.42, 0.194);
      }
    }
    form(g, c, [
      [-1.95, -0.31, s * 0.63, 0, 0],
      [-1.67, -0.29, s * 0.57, 0.087, 0.09],
      [-1.33, -0.105, s * 0.47, 0.11, 0.105],
      [-0.65, -0.04, s * 0.18, 0.24, 0.21],
    ]);
    if (!bird) {
      for (let j=-1;j<=1;j++)
        horn(g,-1.7,-.29,.59*s,-.36,-.09,.12*s+j*.11,.052,c[1]);
      oval(head, c[1], .85, .115, .217*s, .097,.041,.046);
    }
    if (micro)
      for (let j = 0; j < 10; j++)
        feather(
          g,
          j % 2 ? sky : blue,
          -0.87 - j * 0.092,
          -0.11 - j * 0.016,
          s * (0.27 + 0.03 * j),
          -0.77,
          -0.106,
          s * 1.03,
          0.168,
        );
    return wing;
  });
  return { head, wings };
}

export function marine(g, kind) {
  const turtle = kind === 'turtle',
    fish = kind === 'fish',
    long = kind === 'plesio',
    ich = kind === 'ich';
  const c = turtle
    ? [0x719349, 0x325439, 0xffdc7e]
    : long
      ? [0x9265ab, 0x392859, 0xffe6be]
      : [fish ? 0x3064a3 : ich ? 0x257da9 : 0x46688a, 0x122644, 0xc0e5e2];
  const trunk =
    long || turtle
      ? [
          [-2.85, 0, 0, 0, 0],
          [-1.86, 0, 0, 0.28, 0.35],
          [-1.18, 0, 0, 0.57, 0.88],
          [0, 0, 0, 0.68, 1.07],
          [1, 0, 0, 0.49, 0.79],
          ...(long
            ? [
                [1.65, 0.21, 0, 0.28, 0.31],
                [2.25, 0.84, 0, 0.21, 0.23],
                [2.94, 1.34, 0, 0.18, 0.18],
                [3.3, 1.37, 0, 0, 0],
              ]
            : [
                [1.8, 0.21, 0, 0.31, 0.31],
                [2.24, 0.28, 0, 0, 0],
              ]),
        ]
      : [
          [-3.54, 0.02, 0, 0, 0],
          [-3.2, 0, 0, 0.18, 0.112],
          [-2.41, 0.04, 0, 0.27, 0.25],
          [-1.27, 0.04, 0, 0.61, 0.52],
          [0, 0, 0, fish ? 1 : 0.79, 0.76],
          [1.18, 0, 0, 0.74, 0.72],
          [1.94, 0.04, 0, 0.521, 0.56],
          [2.32, 0, 0, 0, 0],
        ];
  const mesh = form(g, c, trunk, 'x', 6, 28);
  const tail = joint(g, mesh, -1.7, 0, -0.47, -2.86);
  const head = grp(g, long ? 3.17 : turtle ? 2 : 1.9, long ? 1.38 : turtle ? 0.28 : 0, 0);
  head.scale.setScalar(long ? 0.49 : turtle ? 0.72 : 1);
  oval(head, c[0], 0.09, 0.072, 0, 0.7, 0.54, 0.538);
  eyes(head, 0.25, 0.19, 0.486, ich ? 0.226 : 0.13);
  const length = ich ? 2.25 : fish || turtle ? 0.81 : 1.81;
  for (const s of sides) {
    const jaw = grp(head, 0.15, -0.11, 0);
    jaw.rotation.z = s * (fish ? 0.052 : 0.084);
    const h = ich ? 0.085 : fish ? 0.254 : 0.178;
    form(jaw, s > 0 ? c[0] : c[2], [
      [-0.21, 0.19 * s, 0, 0.23, 0.44],
      [0.36, s * h, 0, h, 0.37],
      [length * 0.85, s * h, 0, h, ich ? 0.094 : 0.21],
      [length, s * 0.065, 0, 0, 0],
    ]);
    if (!turtle && !fish)
      for (let j = 0; j < 9; j++) {
        const t = 0.28 + j * 0.065;
        for (const side of sides)
          horn(jaw, length * t, 0, side * (0.33 - t * (ich ? 0.3 : 0.153)), 0, -s * 0.098, 0, 0.033);
      }
  }
  if (turtle) {
    oval(g, 0x74452a, -0.27, 0.29, 0, 1.97, 0.78, 1.31);
    for (let j = -3; j <= 3; j++)
      for (let i = -2; i <= 2; i++) {
        const a = j * 0.395,
          rad = Math.sqrt(1 - ((i * 0.63) / 1.97) ** 2);
        const plate = grp(g, i * 0.63 - 0.27, 0.29 + 0.78 * Math.cos(a) * rad, 1.31 * Math.sin(a) * rad);
        plate.rotation.set(0.46 * j, 0, -i * 0.17);
        form(
          plate,
          i % 2 ? 0xd48b35 : 0xefad47,
          [
            [0, -0.18, 0, 0.42, 0.33],
            [0, 0.049, 0, 0.395, 0.319],
            [0, 0.134, 0, 0, 0],
          ],
          'y',
          3,
          6,
        );
      }
  } else if (!long) {
    if (fish) {
      form(tail, c, [
        [-2.65, 0, 0, 0, 0],
        [-2.34, 0, 0, 0.135, 0.064],
        [-1.42, 0, 0, 0.24, 0.14],
        [-1.12, 0, 0, 0, 0],
      ]);
      for (const s of sides) {
        form(tail, c, [
          [-2.46, 0.36 * s, 0, 0, 0],
          [-2.29, 0.39 * s, 0, 0.349, 0.055],
          [-1.94, 0.39 * s, 0, 0.424, 0.088],
          [-1.29, 0.21 * s, 0, 0.242, 0.11],
          [-1.04, 0, 0, 0, 0],
        ]);
        for (let i = 1; i <= 5; i++)
          rail(
            tail,
            [
              [-1.34, 0.19 * s, 0.078],
              [-2.27, i * 0.127 * s, 0.046],
            ],
            0.014,
            sky,
          );
      }
      form(g, c, [
        [-2.27, 0.59, 0, 0, 0],
        [-1.91, 0.54, 0, 0.26, 0.073],
        [-1.22, 0.39, 0, 0.19, 0.097],
      ]);
    } else
      for (const s of sides)
        form(
          tail,
          c,
          [
            [-1.42, 0, 0, 0.36, 0.105],
            [-1.66, s * 0.43, 0, 0.35, 0.078],
            [-2.22, 1.09 * s, 0, 0, 0],
          ],
          'y',
        );
    form(
      g,
      c,
      [
        [0.02, 0.52, 0, 0.73, 0.11],
        [-0.16, 0.85, 0, 0.42, 0.079],
        [-0.77, 1.33, 0, 0, 0],
      ],
      'y',
    );
    if (fish) {
      for (const s of sides)
        for (let j = 0; j < 36; j++) {
          const x = 1.48 * Math.sin(j * 13),
            y = 0.62 * Math.cos(j * 2.4);
          oval(g, 0x9fd9e2, x, y, s * (0.772 - 0.075 * x * x - 0.38 * y * y), 0.056, 0.048, 0.045);
        }
    }
  }
  if (ich || kind === 'mosa') {
    for (const s of sides) {
      rail(
        head,
        [
          [0.56, 0.017, s * 0.362],
          [1, 0.035, s * 0.269],
          [1.33, 0.047, s * 0.23],
        ],
        0.027,
        claw,
      );
    }
  }
  const fins = [];
  for (const s of sides)
    for (const x of [-1, 1]) {
      const fin = grp(g, x, -0.16, s * 0.44);
      const d = (fish ? 0.54 : x < 0 && !long ? 0.66 : 1) * (long || turtle ? 1.37 : 1);
      form(
        fin,
        c,
        [
          [0, 0, 0, 0.19, 0.26],
          [-0.04, -0.11, s * 0.49 * d, 0.16, 0.362],
          [-0.35, -0.28, s * 1.25 * d, 0.117, 0.37],
          [-1, -0.38, s * 1.91 * d, 0, 0],
        ],
        'z',
      );
      if (long) {
        // Pale leading edge and tapered spots stay on each moving flipper.
        form(fin, 0xe6b3db, [
          [.195,-.14,.36*s,0,0],
          [.26,-.12,.74*s,.05,.058],
          [.11,-.22,1.36*s,.047,.061],
          [-.25,-.3,1.94*s,.035,.044],
          [-.98,-.38,2.61*s,0,0],
        ], 'z');
        for (let i=0;i<5;i++) {
          const t=i/5;
          oval(fin, c[1], -.1-.5*t, .025-.265*t, s*(.68+1.68*t), .093-.042*t,.033,.112-.037*t);
        }
      }
      fins.push({ fin, s, x });
    }
  return { tail, fins, head };
}
