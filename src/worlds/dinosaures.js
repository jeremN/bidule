import * as THREE from 'three';
import { grp, cylY, box, add, rod } from '../kit/geo.js';
import { V3, reduceMotion } from '../kit/util.js';
import { discovery, oval, sides, ink, green, cream, wood, gold } from '../kit/discovery.js';

import { tone } from '../kit/audio.js';
import { pack } from './prehistoric/sculpt.js';
import { land } from './prehistoric/land.js';
import { marine, flyer } from './prehistoric/wildlife.js';

import { island } from './prehistoric/island.js';

const valley = {
  diplodocus: {
    name: 'Le diplodocus',
    verb: 'Nourrir',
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
    height: 4.7,
    width: 10,
    use: 'Le tricératops mangeait des plantes.',
    how: 'Sa grande collerette couvrait son cou. Combien vois-tu de cornes ?',
    model(g, label) {
      const { head } = pack(g, land(g, 'tri'));
      label(head, 'les cornes', 1.14, 1.63, 0.5);
      label(head, '1', 1.51, 1.04, 0, false);
      for (const s of sides) label(head, s < 0 ? '2' : '3', 1.38, 1.765, s * .56, false);
      return async (play) => {
        await play('Une petite corne sur le nez.', '1', 1.65, k => head.rotation.y = -1.12 * k);
        await play('Deux…', '2', 1.25, k => head.rotation.z = .09 * wave(k));
        await play('Et trois ! Deux grandes cornes au-dessus des yeux.', '3', 1.85, k => head.rotation.z = -.1 * wave(k));
        await play('Trois cornes en tout !', 'les cornes', 1.4, k => head.rotation.y = -1.12 * (1 - k));
      };
    },
  },
  stegosaure: {
    name: 'Le stégosaure',
    verb: 'Balancer',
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

const wave = (k) => Math.sin(k * Math.PI);
const sway = (k) => Math.sin(k * 4 * Math.PI);
function animal(kind, name, verb, height, use, how, part, action, scale = 1) {
  return {
    name,
    verb,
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
    4.5,
    'Ce dinosaure marchait sur deux pattes.',
    'Deux crêtes se dressaient sur sa tête.',
    'les crêtes',
    'Une crête de chaque côté du museau !',
    0.93,
  ),
};
function flight(kind, name, use, how, action) {
  const glide = kind === 'micro';
  return {
    name,
    use,
    how,
    verb: glide ? 'Planer' : 'Voler',
    height: 5.4,
    width: 11,
    elevation: kind === 'micro' || kind === 'ptera' ? 0.86 : 0.55,
    model(g, label) {
      const animal = grp(g, 0, 3.1, 0);
      animal.rotation.y = -0.62;
      const { wings } = pack(animal, flyer(animal, kind));
      label(wings[1], 'les ailes', 0.16, 0.31, 2.28);
      const count = kind === 'ptera';
      if (count) wings.forEach((wing,i) => label(wing, String(i+1), -.15, .55, sides[i]*3, false));
      return async (play) => {
        if (count) {
          for (const [i,wing] of wings.entries()) {
            await play(i ? 'Et deux ailes !' : 'Une aile…', String(i+1), 1.35,
              k => wing.rotation.x = -sides[i] * .24 * wave(k));
          }
        }
        await play(action, 'les ailes', 4, (k) => {
          animal.position.set(.9 * sway(k), 3.1 + 1.1 * wave(k), 0);
          animal.rotation.y = -.62 + .49 * wave(k);
          animal.rotation.x = .16 * sway(k);
          wings.forEach((wing,i) => {
            const beat = glide ? .12 * sway(k) : .42 * Math.sin(8*Math.PI*k);
            wing.rotation.x = sides[i] * beat;
            wing.rotation.z = .09 * Math.sin(8*Math.PI*k) * wave(k);
          });
        });
      };
    },
  };
}
const sky = {
  ptera: flight(
    'ptera',
    'Le ptéranodon',
    'Ce reptile volant avait un grand bec sans dents.',
    'Ses ailes étaient faites de peau tendue.',
    'Il bat des ailes au-dessus de la mer.',
  ),
  quet: flight(
    'quet',
    'Le quetzalcoatlus',
    'C’était un gigantesque reptile volant.',
    'Ses ailes ouvertes étaient presque aussi larges qu’un bus est long.',
    'Regarde son long bec et ses immenses ailes !',
  ),
  arch: flight(
    'arch',
    'L’archéoptéryx',
    'Cet ancien cousin des oiseaux avait des dents.',
    'Il avait aussi des ailes et une longue queue à plumes.',
    'Ses plumes se soulèvent quand il bat des ailes.',
  ),
  micro: flight(
    'micro',
    'Le microraptor',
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
    use,
    how,
    verb: 'Nager',
    height: 3.6,
    width: 10 * scale,
    elevation: kind === 'plesio' ? .86 : .47,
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
      const pairs = kind === 'plesio' ? [...fins].sort((a,b) => b.x-a.x) : [];
      pairs.forEach(({fin,s},i) => label(fin, String(i+1), -.51, -.18, s*1.98, false));
      return async (play) => {
        const words = ['Une devant…','Deux devant !','Trois…','Et quatre avec celle de derrière !'];
        for (const [i,{fin,s}] of pairs.entries()) {
          await play(words[i], String(i+1), 1.2, k => fin.rotation.x = -.3 * s * wave(k));
        }
        await play(action, part, 4, (k) => {
          const beat = Math.sin(k * 6 * Math.PI);
          body.position.set(0.79 * sway(k), 1.65 + 0.19 * beat, 0.62 * wave(k));
          body.rotation.y = 0.3 * sway(k);
          if (!paddle) tail.bend(0.61 * beat, 'y');
          for (const { fin, s, x } of fins) {
            const phase = k * 6 * Math.PI - (x < 0 ? Math.PI/2 : 0);
            fin.rotation.x = paddle ? s * .42 * Math.sin(phase) * wave(k) : s * .18 * beat * x;
            if (paddle) fin.rotation.y = s * .24 * Math.cos(phase) * wave(k);
          }
          rings.forEach((r, i) => (r.position.x = -2 + 0.38 * Math.sin(k * 12 + i) * wave(k)));
        });
      };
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
// One set of world coordinates, independent of the order of the illustration strips.
// x, depth, ground height and heading (in radians). Animals face across the river.
const layout = {
  micro: [-25, -13, 4.63, 0.32],
  brachio: [-15.5, -13.6, 4.63, -0.17],
  pachy: [-6.9, -12.1, 3.39, 0.38],
  quet: [7.6, -14, 5.2, 0.42],
  oeuf: [15.2, -14.5, 5.55, 0.18],
  ptera: [24.3, -13.2, 5.55, 3.35],
  carno: [-24.8, -3.3, 3.39, -0.26],
  comp: [-15, -4.6, 3.39, 0.42],
  raptor: [-6.8, -3.1, 3.39, 0.16],
  dilo: [8.2, -5.7, 3.39, 3.49],
  trex: [18, -2.9, 3.39, 2.95],
  arch: [26.3, -4.2, 3.39, 0.13],
  stegosaure: [-25.5, 6.6, 3.39, 0.17],
  diplodocus: [-16.1, 5.43, 3.39, -0.19],
  anky: [-7, 6.6, 3.39, 0.37],
  triceratops: [6.9, 5.1, 3.39, 2.84],
  para: [16, 6.83, 3.39, 3.32],
  fossile: [25, 6.2, 3.39, 0.16],
  turtle: [-25.6, 17.1, 0, -0.31],
  plesio: [-15.5, 15.1, 0, 0.25],
  fish: [-6.2, 18.78, 0, -0.27],
  spino: [2.46, 11.6, 2.16, 3.17],
  mosa: [12.87, 18.2, 0, -0.31],
  ich: [24, 17.64, 0, 3.37],
};

const stations = {},
  panels = {};
for (const [strip, activities] of Object.entries({
  dinosaures: valley,
  jurassique: forest,
  falaises: sky,
  bassins: water,
})) {
  const order = Object.keys(activities);
  for (const key of order) {
    const [x, z, base, heading] = layout[key];
    stations[key] = {
      elevation: ['comp', 'pachy', 'brachio'].includes(key) ? 0.67 : 0.49,
      ...activities[key],
      at: [x, z],
      base,
      heading,
    };
    panels[key] = { strip, order };
  }
}
const world = discovery(
  'dinosaures',
  'Les dinosaures',
  'Explore l’île des dinosaures ! Touche un animal pour le voir de près.',
  ['#46c7cc', '#278bb5', '#245ea2'],
  island,
  stations,
  { halfWidth: 32, halfDepth: 24, corner: 8 },
);
for (const id of world.order) {
  world.data[id].hintName = stations[id].name;
  world.data[id].short = stations[id].name.replace(/^(Le |L’)/, '').replace(/^./, (c) => c.toUpperCase());
}

export default {
  ...world,
  panels,
  radius: 43,
  shadowSize: 2048,
  overview: {
    ...world.overview,
    w: 68,
    h: 44,
    focus: [0, 4, 0],
    elevation: 41,
    az: Math.PI / 4 + 0.035,
    portrait: { w: 52, h: 60, elevation: 54 },
  },
  lights: { hemi: [0xd2e5ff, 0x614e65, 0.81], sun: [0xffead1, 0.89] },
};
