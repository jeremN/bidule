import * as THREE from 'three';
import { grp, cylY, box, add, rod, ICO, rbox } from '../kit/geo.js';
import { V3, reduceMotion } from '../kit/util.js';
import { discovery, oval, sides, ink, green, cream, wood, gold } from '../kit/discovery.js';

import { tone } from '../kit/audio.js';
import { pack } from './prehistoric/sculpt.js';
import { land } from './prehistoric/land.js';
import { marine, flyer } from './prehistoric/wildlife.js';

function palm(g, x, z, h) {
  const tree = grp(g, x, 0, z);
  tree.scale.setScalar(h);
  for (let i = 0; i < 6; i++) cylY(tree, 0.28 - 0.018 * i, 0.55, wood, 0, 0.26 + i * 0.5, 0, 9);
  for (let i = 0; i < 7; i++) {
    const leaf = grp(tree, 0, 3, 0);
    leaf.rotation.y = i * 2.4;
    oval(leaf, i % 2 ? green : 0x199956, 0.77, 0, 0, 1.08, 0.14, 0.36).rotation.z = i % 2 ? 0.28 : -0.36;
  }
}
function landscape(g) {
  for (const [x, z, h] of [
    [-13, -8, 1.7],
    [13, -9, 1.5],
    [-13, 3, 1],
    [13, 1, 1],
    [-5, 10, 0.64],
    [5, 10, 0.63],
  ])
    palm(g, x, z, h);
  add(g, new THREE.CylinderGeometry(1.35, 2.9, 5.6, 10), 0x935438, 0, 2.8, -10);
  add(g, new THREE.CylinderGeometry(1.35, 1.91, 1.1, 10), 0xf0642f, 0, 5.13, -10);
  cylY(g, 1.16, 0.2, gold, 0, 5.72, -10);
  for (let i = 0; i < 42; i++) {
    const a = (6.28 * i) / 42;
    add(g, ICO, i % 3 ? 0x388b4f : 0x839043, 14 * Math.cos(a), 0.2, 10 * Math.sin(a)).scale.set(
      1,
      0.54 + (i % 3) * 0.25,
      1,
    );
  }
}

const valley = {
  diplodocus: {
    name: 'Le diplodocus',
    verb: 'Nourrir',
    at: [-9, -5.2],
    height: 6,
    width: 13,
    use: 'Ce grand dinosaure mangeait des plantes.',
    how: 'Son long cou lui permettait de chercher les feuilles loin de ses pattes.',
    model(g, label) {
      const { neck, head } = pack(g, land(g, 'diplo'));
      const bush = grp(g, 4.93, 1.55, 0);
      cylY(g, 0.19, 1.74, wood, 4.93, 0.87, 0);
      for (let i = 0; i < 9; i++)
        oval(bush, i % 2 ? green : 0x248849, 0, 0.13 * i, 0, 1.04, 0.23, 0.47).rotation.y = i * 2.4;
      label(neck, 'le cou', 0.3, 1.1, 0.6);
      label(bush, 'les feuilles');
      return async (play) => {
        bush.scale.setScalar(1);
        await play('Il penche son long cou vers les feuilles.', 'le cou', 1.8, (k) => neck.bend(-0.82 * k));
        await play('Croc, croc ! Il les attrape avec ses dents.', 'les feuilles', 1.8, (k) => {
          bush.scale.setScalar(1 - 0.7 * k);
          head.rotation.z = 0.19 * Math.sin(6 * Math.PI * k);
        });
        await play('Et il relève la tête.', 'le cou', 1.3, (k) => neck.bend(-0.82 * (1 - k)));
      };
    },
  },
  triceratops: {
    name: 'Le tricératops',
    verb: 'Compter',
    at: [9, -5.2],
    height: 4.7,
    width: 10,
    use: 'Le tricératops mangeait des plantes.',
    how: 'Sa grande collerette couvrait son cou. Combien vois-tu de cornes ?',
    model(g, label) {
      const { head } = pack(g, land(g, 'tri'));
      label(head, 'les cornes', 1.14, 1.63, 0.5);
      return async (play) => {
        await play('Une petite corne sur le nez…', 'les cornes', 1.6, (k) => (head.rotation.y = -1.12 * k));
        await play(
          'Et deux grandes au-dessus des yeux. Ça fait trois !',
          'les cornes',
          2.4,
          (k) => (head.rotation.z = -0.24 * Math.sin(k * 4 * Math.PI)),
        );
        await play('Bravo !', null, 1, (k) => (head.rotation.y = -1.12 * (1 - k)));
      };
    },
  },
  stegosaure: {
    name: 'Le stégosaure',
    verb: 'Balancer',
    at: [-9, 6.6],
    height: 4.5,
    width: 10,
    use: 'Le stégosaure mangeait des plantes.',
    how: 'Il avait de grandes plaques sur le dos et quatre pointes au bout de la queue.',
    model(g, label) {
      const { tail, head } = pack(g, land(g, 'stego'));
      label(g, 'les plaques', 0, 3.54, 0);
      label(tail, 'les pointes', -2.42, -0.01, 0.57);
      return async (play) => {
        await play(
          'Regarde les plaques sur son dos !',
          'les plaques',
          1.7,
          (k) => (head.rotation.z = -0.32 * Math.sin(k * Math.PI)),
        );
        await play('Sa queue se balance, avec ses quatre pointes !', 'les pointes', 3, (k) =>
          tail.bend(0.72 * Math.sin(4 * Math.PI * k), 'y'),
        );
      };
    },
  },
  trex: {
    name: 'Le T. rex',
    verb: 'Ouvrir',
    at: [9, 6.6],
    height: 5,
    width: 10,
    use: 'Le tyrannosaure mangeait de la viande.',
    how: 'Il avait de tout petits bras et une grande bouche avec des dents pointues.',
    model(g, label) {
      const { head, jaw } = pack(g, land(g, 'rex'));
      label(jaw, 'les dents', 1, 0, 0.5);
      return async (play) => {
        await play('Il ouvre grand la bouche…', 'les dents', 1.6, (k) => {
          head.rotation.z = 0.32 * k;
          jaw.rotation.z = -0.73 * k;
        });
        await play(
          'Tu vois toutes ses dents ?',
          'les dents',
          1.6,
          (k) => (head.rotation.y = -0.66 * Math.sin(k * Math.PI)),
        );
        await play('Et il referme sa bouche !', null, 1, (k) => {
          head.rotation.z = 0.32 * (1 - k);
          jaw.rotation.z = -0.73 * (1 - k);
        });
      };
    },
  },
};
const excavation = {
  oeuf: {
    name: 'L’œuf',
    verb: 'Éclore',
    at: [0, -4.5],
    height: 5,
    use: 'Les dinosaures pondaient des œufs.',
    how: 'Quand le bébé est prêt, il brise sa coquille pour sortir.',
    model(g, label) {
      for (let i = 0; i < 20; i++) {
        const twig = grp(g);
        twig.rotation.y = i * 2.4;
        oval(twig, i % 2 ? wood : 0xd9a24a, 2.2, 0.22 + (i % 3) * 0.17, 0, 0.34, 0.23, 1.34);
      }
      const egg = grp(g, 0, 2, 0),
        lid = grp(egg);
      for (const s of sides) {
        const half = s > 0 ? lid : egg;
        add(
          half,
          new THREE.SphereGeometry(1.7, 30, 14, 0, Math.PI * 2, s > 0 ? 0 : Math.PI / 2, Math.PI / 2),
          cream,
        ).scale.y = 1.18;
        for (let i = 0; i < 12; i++) {
          const a = i * 2.4,
            y = 0.34 + (i % 3) * 0.55,
            r = 1.7 * Math.sqrt(1 - (y / 2) ** 2);
          oval(half, 0xbf8749, r * Math.cos(a), s * y, r * Math.sin(a), 0.23, 0.19, 0.24);
        }
      }
      const baby = grp(g);
      pack(baby, land(baby, 'diplo'));
      baby.scale.setScalar(0.52);
      baby.visible = false;
      label(egg, 'la coquille', 0, 1, 1);
      return async (play) => {
        lid.visible = true;
        lid.position.y = 0;
        baby.visible = false;
        await play(
          'Chut… La coquille bouge !',
          'la coquille',
          1.8,
          (k) => (egg.rotation.z = 0.15 * Math.sin(k * 8 * Math.PI)),
        );
        baby.visible = true;
        await play('Coucou, petit dinosaure !', null, 2, (k) => {
          lid.position.y = 3 * k;
          lid.visible = k < 0.7;
          baby.position.y = 1.73 * k;
          baby.scale.setScalar(0.17 + 0.37 * k);
        });
      };
    },
  },
  fossile: {
    name: 'Le fossile',
    verb: 'Découvrir',
    at: [0, 6],
    height: 2.4,
    use: 'Les fossiles sont des traces de la vie d’autrefois.',
    how: 'Avec un pinceau, on enlève doucement le sable pour voir les os.',
    model(g, label) {
      oval(g, 0xbc7741, 0, 0.12, 0, 5, 0.36, 3.8);
      const bones = grp(g, 0, 0.54, 0);
      for (let i = 0; i < 16; i++) {
        const x = -3.75 + i * 0.4;
        oval(bones, cream, x, 0, 0.4 * Math.sin(x), 0.26, 0.19, 0.23);
        if (i > 5 && i < 13) oval(bones, cream, x, 0, 0.3 * Math.sin(x), 0.115, 0.165, 1.47 - 0.06 * (i - 9) ** 2);
      }
      oval(bones, cream, 3, 0.14, 0.32, 1.15, 0.42, 0.92);
      for (const s of sides) {
        oval(bones, ink, 3, 0.51, 0.32 + s * 0.42, 0.31, 0.095, 0.23);
        for (const x of [-1.4, 1]) rod(bones, new V3(x, 0, 0), new V3(x + 0.57, 0, s * 2), 0.15, cream);
      }
      const sand = Array.from({ length: 11 }, (_, i) =>
        oval(g, 0xe9a957, i * 0.8 - 4, 0.74, 0, 0.77, 0.66, 2.96 - 0.087 * (i - 5) ** 2),
      );
      const brush = grp(g, -4, 1.35, 0);
      for (let i = -6; i <= 6; i++) box(brush, 0.63, 0.61, 0.194, i % 2 ? gold : 0xffd988, 0, 0, i * 0.21);
      box(brush, 0.56, 0.45, 2.74, ink, 0, 0.48, 0);
      cylY(brush, 0.21, 1.75, wood, 0, 1.45, 0);
      label(brush, 'le pinceau', 0, 1, 0);
      return async (play) => {
        sand.forEach((o) => (o.visible = true));
        await play('On brosse tout doucement.', 'le pinceau', 3.5, (k) => {
          brush.position.set(-4 + 8.5 * k, 1.27, Math.sin(k * 30) * 0.66);
          sand.forEach((o, i) => {
            o.visible = i / 11 >= k;
            o.scale.y = Math.max(0.02, 0.66 * Math.min(1, (i / 11 - k) * 9));
          });
        });
        await play('Regarde, on voit le squelette !', null, 1, (k) => (brush.position.x = 4.5 + 0.6 * k));
      };
    },
  },
};

const destinations = [
  ['vallee', 'Vallée', 'M2 20 9 5l4 8 3-5 6 12ZM6 12l3 2 3-2'],
  ['bois', 'Forêt', 'M12 2 5 11h3l-5 7h18l-5-7h3ZM12 18v4'],
  ['ciel', 'Falaises', 'M1 6q7 0 11 8Q16 6 23 6L12 19Z'],
  ['mer', 'Bassins', 'M1 9q3 4 7 0t8 0 7 0M1 16q3 4 7 0t8 0 7 0'],
].map(([id, label, d]) => ({
  id,
  label,
  icon:
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="' +
    d +
    '"/></svg>',
}));
const spots = [
  [-9.65, -4.9],
  [0, -4.9],
  [9.65, -4.9],
  [-9.65, 5.5],
  [0, 5.5],
  [9.65, 5.5],
];
function woods(g) {
  for (let i = -5; i <= 5; i++) palm(g, i * 2.8, -9.6, 1 + 0.61 * Math.cos(i * 13.9));
  for (const s of sides) for (const z of [-5, 1, 7]) palm(g, 14.4 * s, z, 1.1);
  for (let i = 0; i < 32; i++) {
    const x = 14 * Math.sin(i * 17),
      z = i % 2 ? 9.8 : 0.22;
    const fern = grp(g, x, 0, z);
    for (let j = 0; j < 4; j++) {
      const leaf = grp(fern);
      leaf.rotation.y = j * 2.4;
      oval(leaf, j % 2 ? 0x399556 : 0x9ccb39, 0.39, 0.39, 0, 0.61, 0.094, 0.164).rotation.z = 0.76;
    }
  }
}
function cliffs(g) {
  for (let i = -7; i <= 7; i++) {
    const h = 2.6 + 1.6 * Math.cos(i * 1.67);
    add(g, new THREE.CylinderGeometry(1.34, 1.86, h, 6), i % 2 ? 0xb8724d : 0x99512e, i * 2, h / 2, -10);
    cylY(g, 1.35, 0.24, 0x92be48, i * 2, h, -10, 6);
  }
  for (const s of sides) for (const x of [6, 14]) palm(g, s * x, 1, 0.96);
}
function lagoon(g) {
  const glass = new THREE.MeshBasicMaterial({
    color: 0x42c8ee,
    transparent: true,
    opacity: 0.135,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const glint = new THREE.MeshBasicMaterial({ color: 0xa5fafa, transparent: true, opacity: 0.52, depthWrite: false });
  for (const [x, z] of spots) {
    const level = x === 0 && z > 0 ? 0.68 : 2.86;
    box(g, 9.28, level, 9.59, glass, x, level / 2, z);
    for (const s of sides) {
      box(g, 9.27, 0.056, 0.061, glint, x, level, z + s * 4.77);
      box(g, 0.061, 0.056, 9.56, glint, x + s * 4.62, level, z);
      for (let j = 0; j < 8; j++) {
        const a = j * 0.75;
        oval(
          g,
          glint,
          x + s * (3.74 + 0.28 * Math.sin(j * 17)),
          0.27 + level * 0.104 * j,
          z + 1.5 * Math.cos(a),
          0.089,
          0.091,
          0.083,
        );
      }
    }
    rbox(g, 9.43, 0.18, 9.88, 0.085, 0x2d99c8, x, 0.09, z);
    for (let j = 0; j < 12; j++)
      box(g, 0.62, 0.021, 0.067, 0x7cedf3, x + 4 * Math.sin(j * 12), 0.19, z + 4 * Math.cos(j * 7));
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const stone = add(g, ICO, i % 2 ? 0x748986 : 0xd9ac68, x + 4.4 * Math.cos(a), 0.25, z + 4.5 * Math.sin(a));
      stone.scale.set(0.64, 0.42, 0.71);
      if (i % 2)
        for (let j = -1; j <= 1; j++)
          oval(g, green, stone.position.x + j * 0.19, 0.68, stone.position.z, 0.13, 0.61, 0.15).rotation.z =
            -j * 0.45;
    }
  }
  for (let i = -7; i <= 7; i++) palm(g, i * 2, -10.65, 0.72 + 0.26 * Math.cos(i));
}
const wave = (k) => Math.sin(k * Math.PI);
const sway = (k) => Math.sin(k * 4 * Math.PI);
function animal(kind, name, verb, at, height, use, how, part, action, scale = 1) {
  return {
    name,
    verb,
    at,
    height,
    width: Math.max(7, 10.6 * scale),
    model(g, label) {
      const model = grp(g);
      model.scale.setScalar(scale);
      const { head, tail, jaw } = pack(model, land(model, kind));
      if (kind === 'comp') {
        for (const s of sides) {
          const small = grp(g, -1.7 * s, 0, 1.68 * s);
          small.scale.setScalar(0.41);
          small.rotation.y = 0.26 * s;
          pack(small, land(small, kind));
        }
      }
      const club = kind === 'anky';
      if (club) label(tail, part, -2.53, -0.35, 0.31);
      else if (kind === 'spino') label(model, part, 0, 4.59, 0);
      else if (kind === 'raptor') label(model, part, 0.82, 1.84, 0.9);
      else label(head, part, kind === 'para' ? -0.94 : 0.21, kind === 'comp' ? 0.39 : 1.04, 0.26);
      return async (play) => {
        if (kind === 'para') {
          tone(148, 0.46, 0.59, 'triangle', 0.17);
          tone(197, 0.86, 0.54, 'triangle', 0.12);
        }
        await play(action, part, 2.8, (k) => {
          if (club) tail.bend(0.79 * sway(k), 'y');
          else if (kind === 'brachio') head.rotation.z = 0.29 * sway(k);
          else if (kind === 'pachy') head.rotation.z = -0.49 * wave(k);
          else if (kind === 'raptor' || kind === 'comp') {
            model.position.y = 0.66 * wave(k) ** 2;
            model.rotation.z = 0.16 * sway(k);
            head.rotation.y = -0.83 * wave(k);
          } else if (kind === 'spino') model.rotation.y = 0.36 * sway(k);
          else head.rotation.y = -0.98 * wave(k);
          if (['carno', 'dilo', 'para'].includes(kind)) jaw.rotation.z = -0.53 * wave(k);
        });
      };
    },
    use,
    how,
  };
}
valley.anky = animal(
  'anky',
  'L’ankylosaure',
  'Balancer',
  spots[1],
  3.1,
  'Son dos était couvert de plaques en os.',
  'Le bout de sa queue ressemblait à une grosse massue.',
  'la massue',
  'Regarde la massue se balancer de chaque côté !',
);
valley.para = animal(
  'para',
  'Le parasaurolophus',
  'Écouter',
  spots[4],
  5.3,
  'Il avait une longue crête creuse.',
  'Elle pouvait faire résonner les sons, un peu comme une trompette.',
  'la crête',
  'Imagine son appel. Tu peux faire pou-ou-ou ?',
);
const forest = {
  raptor: animal(
    'raptor',
    'Le vélociraptor',
    'Bondir',
    spots[3],
    3.8,
    'Ce petit dinosaure avait des plumes.',
    'Il avait une grande griffe courbée à chaque pied.',
    'les plumes',
    'Il fait un petit bond. Tu vois les plumes sur ses bras ?',
    0.85,
  ),
  comp: animal(
    'comp',
    'Le compsognathus',
    'Sauter',
    spots[4],
    2.65,
    'Ce dinosaure était à peu près aussi long qu’un grand chien.',
    'Il pouvait attraper de petits lézards.',
    'la tête',
    'Trois petits dinosaures ! Lequel saute ?',
    0.54,
  ),
  carno: animal(
    'carno',
    'Le carnotaure',
    'Tourner',
    spots[5],
    4.7,
    'Ce mangeur de viande avait deux cornes.',
    'Elles poussaient juste au-dessus de ses yeux.',
    'les cornes',
    'Il se tourne vers toi. Tu vois ses deux cornes ?',
  ),
  brachio: animal(
    'brachio',
    'Le brachiosaure',
    'Grignoter',
    spots[1],
    6.9,
    'Il mangeait les feuilles en hauteur.',
    'Ses pattes de devant étaient plus longues que celles de derrière.',
    'la tête',
    'Tout là-haut, il cherche des feuilles avec sa petite tête.',
  ),
  pachy: animal(
    'pachy',
    'Le pachycéphalosaure',
    'Baisser',
    spots[0],
    4.7,
    'Le dessus de sa tête était tout rond.',
    'Sous sa peau, il y avait une épaisse bosse en os.',
    'le dôme',
    'Il baisse la tête. Regarde son casque tout rond !',
    0.87,
  ),
  dilo: animal(
    'dilo',
    'Le dilophosaure',
    'Observer',
    spots[2],
    4.5,
    'Ce dinosaure marchait sur deux pattes.',
    'Deux crêtes se dressaient sur sa tête.',
    'les crêtes',
    'Une crête de chaque côté du museau !',
    0.93,
  ),
};
function flight(kind, name, at, use, how, action) {
  const glide = kind === 'micro';
  return {
    name,
    at,
    use,
    how,
    verb: glide ? 'Planer' : 'Voler',
    height: 5.4,
    width: 11,
    elevation: 0.55,
    model(g, label) {
      const animal = grp(g, 0, 3.1, 0);
      animal.rotation.y = -0.62;
      const { wings } = pack(animal, flyer(animal, kind));
      label(wings[1], 'les ailes', 0.16, 0.31, 2.28);
      return async (play) =>
        play(action, 'les ailes', 4, (k) => {
          animal.position.set(0.9 * sway(k), 3.1 + 1.1 * wave(k), 0);
          animal.rotation.y = -0.62 + 0.49 * wave(k);
          wings.forEach(
            (wing, i) => (wing.rotation.x = sides[i] * (glide ? 0.12 * sway(k) : 0.42 * Math.sin(8 * Math.PI * k))),
          );
        });
    },
  };
}
const sky = {
  ptera: flight(
    'ptera',
    'Le ptéranodon',
    spots[0],
    'Ce reptile volant avait un grand bec sans dents.',
    'Ses ailes étaient faites de peau tendue.',
    'Il bat des ailes au-dessus de la mer.',
  ),
  quet: flight(
    'quet',
    'Le quetzalcoatlus',
    spots[2],
    'C’était un gigantesque reptile volant.',
    'Ses ailes ouvertes étaient presque aussi larges qu’un bus est long.',
    'Regarde son long bec et ses immenses ailes !',
  ),
  arch: flight(
    'arch',
    'L’archéoptéryx',
    spots[3],
    'Cet ancien cousin des oiseaux avait des dents.',
    'Il avait aussi des ailes et une longue queue à plumes.',
    'Ses plumes se soulèvent quand il bat des ailes.',
  ),
  micro: flight(
    'micro',
    'Le microraptor',
    spots[5],
    'Ce petit dinosaure avait quatre ailes !',
    'Ses bras et ses jambes portaient de longues plumes.',
    'Il plane entre les arbres, les quatre ailes écartées.',
  ),
  ...excavation,
};
function swim(kind, name, index, use, how, action) {
  const scale = kind === 'fish' ? 0.69 : kind === 'ich' ? 0.84 : 0.93;
  return {
    name,
    at: spots[index],
    use,
    how,
    verb: 'Nager',
    height: 3.6,
    width: 10 * scale,
    elevation: 0.47,
    model(g, label, ctx) {
      const current = grp(g);
      if (!reduceMotion)
        ctx.onUpdate((dt, t) => {
          const phase = t * 0.94 + index * 2;
          current.position.y = 0.095 * Math.sin(phase);
          current.rotation.y = 0.097 * Math.cos(phase);
          current.rotation.z = 0.038 * Math.sin(phase);
        });
      const body = grp(current, 0, 1.65, 0);
      body.scale.setScalar(scale);
      const { tail, fins } = pack(body, marine(body, kind));
      const paddle = kind === 'plesio' || kind === 'turtle';
      const part = paddle ? 'les nageoires' : 'la queue';
      if (paddle) label(fins[3].fin, part, -0.44, -0.3, 1.8);
      else label(tail, part, -1.76, 0.31, 0);
      const rings = sides.map((s) => oval(g, 0x8befef, -2, 2.87, s * 0.76, 0.8, 0.016, 0.06));
      return async (play) =>
        play(action, part, 4, (k) => {
          const beat = Math.sin(k * 6 * Math.PI);
          body.position.set(0.79 * sway(k), 1.65 + 0.19 * beat, 0.62 * wave(k));
          body.rotation.y = 0.3 * sway(k);
          if (!paddle) tail.bend(0.61 * beat, 'y');
          for (const { fin, s, x } of fins) fin.rotation.x = s * (paddle ? 0.39 : 0.18) * beat * x;
          rings.forEach((r, i) => (r.position.x = -2 + 0.38 * Math.sin(k * 12 + i) * wave(k)));
        });
    },
  };
}
const water = {
  mosa: swim(
    'mosa',
    'Le mosasaure',
    0,
    'Ce grand reptile vivait dans la mer.',
    'Il remontait à la surface pour respirer.',
    'Sa queue le pousse dans l’eau.',
  ),
  plesio: swim(
    'plesio',
    'Le plésiosaure',
    1,
    'Ce reptile marin avait un très long cou.',
    'Il nageait avec quatre grandes palettes.',
    'Regarde ses quatre nageoires bouger comme des ailes !',
  ),
  ich: swim(
    'ich',
    'L’ichtyosaure',
    2,
    'Ce reptile marin ressemblait à un dauphin.',
    'Ses grands yeux l’aidaient à repérer les poissons.',
    'Sa queue bouge de gauche à droite.',
  ),
  turtle: swim(
    'turtle',
    'L’archélon',
    3,
    'C’était une tortue géante des mers.',
    'Elle avait une carapace et de grandes nageoires.',
    'Elle rame avec ses grandes pattes avant.',
  ),
  spino: animal(
    'spino',
    'Le spinosaure',
    'Pêcher',
    spots[4],
    4.3,
    'Ce dinosaure mangeait des poissons.',
    'De grands os soutenaient la voile sur son dos.',
    'la voile',
    'Il cherche un poisson dans l’eau peu profonde.',
    0.87,
  ),
  fish: swim(
    'fish',
    'Le cœlacanthe',
    5,
    'Ce poisson a des nageoires charnues.',
    'Des cousins de ce poisson préhistorique vivent encore aujourd’hui !',
    'Il avance doucement avec sa queue.',
  ),
};
const habitats = {
  vallee: [
    'dinosaures',
    'Les dinosaures',
    'Explore la vallée, la forêt, les falaises et les bassins !',
    ['#cbde72', '#80bd53', '#53964c'],
    landscape,
    valley,
  ],
  bois: [
    'jurassique',
    'La forêt',
    'Qui se cache sous les fougères ?',
    ['#abd269', '#58ae4b', '#277755'],
    woods,
    forest,
  ],
  ciel: ['falaises', 'Les falaises', 'Qui vole au-dessus des nids ?', ['#f7d185', '#d08557', '#aa5839'], cliffs, sky],
  mer: [
    'bassins',
    'Les bassins',
    'Découvre les nageurs de la préhistoire !',
    ['#65e4ed', '#269fcd', '#3650a3'],
    lagoon,
    water,
  ],
};
export function prehistoric(zone) {
  const [id, title, welcome, paint, landscape, activities] = habitats[zone];
  const stations = Object.fromEntries(
    Object.entries(activities).map(([key, activity]) => [key, { elevation: 0.27, ...activity }]),
  );
  const world = discovery(id, title, welcome, paint, landscape, stations);
  for (const id of world.order) {
    const activity = stations[id];
    world.data[id].short = activity.name.replace(/^(Le |L’)/, '').replace(/^./, (c) => c.toUpperCase());
  }
  return { ...world, zone, destinations, lights: { hemi: [0xd2e5ff, 0x614e65, 0.81], sun: [0xffead1, 0.89] } };
}
