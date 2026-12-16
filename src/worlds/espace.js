import { rocketTrim, shuttleTrim, shuttleEquipment, crawlerTrim, roverTrim, stationTrim, landerTrim, crewVanTrim, capsuleTrim } from '../kit/space-details.js';
import { board } from '../kit/diorama.js';
import * as kit from '../kit/machinery.js';
import { missions, icons, destinations, workshops, observatory, outposts } from './space-missions.js';
import { extractor, fittings, grille, locker, markers } from '../kit/workshop.js';
import { pilot } from '../kit/pilot.js';
import * as THREE from 'three';
import { V3, rad, clamp, rnd, pick } from '../kit/util.js';
import { tw, to, sleep, pop, easeIn, easeSine, easeBack, lin } from '../kit/tween.js';
import { engineOn, engineOff, thud, ding, chime, tone } from '../kit/audio.js';
import { C, MT, UB, ICO, dummy, tmpCol, mat, std, add, box, grp, cylY, cylZ, cylX, rod, rail, sph, rbox, ext, extY, arc, anchor, beam, wp, shadows, instanced, toonMat, freeze } from '../kit/geo.js';
import { trackUnit, hydraulic, beacon, tire, operator, fender, glassCab } from '../kit/parts.js';
import { lamp } from '../kit/props.js';
import { createFx } from '../kit/fx.js';
import { route, person as walker, miniCar, traffic } from '../kit/life.js';

const YAW = Math.PI / 4;
const SM = {
  white: std(0xf4f5f8, 0.35, 0.1), off: std(0xdfe2ea, 0.45, 0.1), black: std(0x1b1d24, 0.5, 0.2), tank: std(0xd9772f, 0.75, 0.05),
  gold: std(0xe0b24a, 0.3, 0.9), silver: std(0xc9ced8, 0.25, 0.9), grey: std(0x8f96a6, 0.5, 0.4), red: std(0xd8402a, 0.42, 0.25),
  panel: std(0x2a4fa8, 0.2, 0.6), concrete: std(0xb7b9c3, 0.9, 0), suit: std(0xf2f3f6, 0.6, 0), visor: std(0xf2c14a, 0.1, 1),
  chute: std(0xf26a2a, 0.7, 0), chute2: std(0xffffff, 0.7, 0), mars: std(0xb8572e, 0.9, 0), moonRock: std(0x9a9ca8, 0.9, 0)
};
const nose = (r, h, seg) => { const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(new THREE.Vector2(Math.max(0.001, r * Math.sqrt(1 - t * t * 0.98)), t * h)); } return new THREE.LatheGeometry(pts, seg || 24); };
const bell = (r, h) => new THREE.LatheGeometry([[r, -h], [r * 0.75, -h * 0.75], [r * 0.45, -h * 0.3], [r * 0.35, 0]].map(([a, b]) => new THREE.Vector2(a, b)), 20); // y increasing: lit from outside
function flagTex() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 80; const x = c.getContext('2d');
  x.fillStyle = '#ff8a2a'; x.fillRect(0, 0, 128, 80); x.fillStyle = '#fff';
  x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 11 : 26; x.lineTo(64 + Math.cos(a) * r, 40 + Math.sin(a) * r); } x.fill();
  return new THREE.CanvasTexture(c);
}
function save(objs) { return objs.map((o) => ({ o, p: o.parent, pos: o.position.clone(), rot: o.rotation.clone(), sc: o.scale.clone() })); }
function restore(s) { s.forEach(({ o, p, pos, rot, sc }) => { p.add(o); o.position.copy(pos); o.rotation.copy(rot); o.scale.copy(sc); o.visible = true; }); }

const DATA = {
  fusee: { short: 'La fusée', full: 'La fusée', verb: 'Décoller', horn: 'bell',
    use: "Elle emporte des satellites dans l'espace.",
    how: "Elle brûle du carburant pour pousser très fort vers le haut. Quand un réservoir est vide, elle le lâche pour être plus légère." },
  navette: { short: 'La navette', full: 'La navette spatiale', verb: 'Décoller', horn: 'bell',
    use: "Elle part dans l'espace comme une fusée, et revient comme un avion.",
    how: 'Deux boosters et un gros réservoir orange l’aident à monter. Ils se détachent quand ils sont vides.' },
  transporteur: { short: 'Le transporteur', full: 'Le transporteur à chenilles', verb: 'Transporter', horn: 'horn',
    use: "Il emmène la fusée jusqu'au pas de tir.",
    how: 'Il est énorme et roule tout doucement. Ses vérins gardent la fusée bien droite.' },
  rover: { short: 'Le rover', full: 'Le rover martien', verb: 'Explorer', horn: 'bell',
    use: 'Il roule sur Mars pour étudier les cailloux.',
    how: 'Ses six roues grimpent sur les rochers. Il a une caméra pour voir et un bras pour percer.' },
  module: { short: 'Le module lunaire', full: 'Le module lunaire', verb: 'Alunir', horn: 'bell',
    use: 'Il pose les astronautes sur la Lune.',
    how: 'Ses moteurs freinent la descente, et ses grandes pattes amortissent l’atterrissage.' },
  station: { short: 'La station', full: 'La station spatiale', verb: 'Rejoindre', horn: 'bell',
    use: "C'est une maison dans l'espace, où vivent des astronautes.",
    how: "Elle tourne autour de la Terre. Ses grands panneaux solaires lui donnent l'électricité, et des capsules lui amènent les astronautes." },
  bus: { short: 'Le bus', full: 'Le bus des astronautes', verb: 'Embarquer', horn: 'horn',
    use: "Il emmène les astronautes jusqu'à la fusée.",
    how: "Leurs combinaisons sont lourdes : le bus les conduit au pied de la tour, puis un ascenseur les monte tout en haut." },
  capsule: { short: 'La capsule', full: 'La capsule', verb: 'Atterrir', horn: 'bell',
    use: 'Elle ramène les astronautes sur Terre.',
    how: "En revenant, elle chauffe très fort. Ses parachutes la freinent, puis des petites fusées l'aident à se poser." }
};
const ART_ORDER = [
  'transporteur', 'bus', 'fusee', 'navette', 'station', 'capsule', 'rover', 'module',
  'atelier', 'integration', 'satellite', 'telescope', 'serre', 'habitat'
];
const GND = '<path class="gnd" d="M4 75H116"/>';
const ICONS = {
  bus: GND + `<rect x="10" y="26" width="92" height="36" rx="12" fill="#c9ced8"/><rect class="g" x="20" y="32" width="60" height="12" rx="3"/><rect class="b" x="10" y="48" width="92" height="5"/><rect class="g" x="86" y="32" width="12" height="14" rx="3"/>
    <circle class="k" cx="30" cy="64" r="9"/><circle class="s" cx="30" cy="64" r="3.5"/><circle class="k" cx="84" cy="64" r="9"/><circle class="s" cx="84" cy="64" r="3.5"/>`,
  capsule: GND + `<path d="M30 10q14-12 28 0z" fill="#f26a2a"/><path d="M62 10q14-12 28 0z" fill="#ffffff" stroke="#c9ccd8"/><path class="ln" d="M30 10L54 42M58 10L56 42M62 10L60 42M90 10L62 42"/>
    <path class="w" d="M48 44h20l10 26H38z"/><rect class="k" x="36" y="68" width="44" height="5" rx="2"/><circle class="g" cx="58" cy="54" r="4"/>`,
  station: `<rect class="s" x="8" y="36" width="104" height="5" rx="2"/>
  <rect class="b" x="10" y="12" width="14" height="22"/><rect class="b" x="10" y="43" width="14" height="22"/><rect class="b" x="28" y="12" width="14" height="22"/><rect class="b" x="28" y="43" width="14" height="22"/>
  <rect class="b" x="78" y="12" width="14" height="22"/><rect class="b" x="78" y="43" width="14" height="22"/><rect class="b" x="96" y="12" width="14" height="22"/><rect class="b" x="96" y="43" width="14" height="22"/>
  <rect class="w" x="46" y="44" width="28" height="11" rx="5"/><rect class="w" x="56" y="30" width="9" height="26" rx="3"/><path class="w" d="M74 45h8l6 4-6 4h-8z"/>`,
  fusee: GND + `<rect class="c" x="34" y="66" width="52" height="8"/><rect class="w" x="52" y="20" width="16" height="46" rx="2"/><path class="w" d="M52 20q8-16 16 0z"/>
    <rect class="w" x="42" y="36" width="9" height="30" rx="2"/><rect class="w" x="69" y="36" width="9" height="30" rx="2"/><path class="w" d="M42 36q4.5-9 9 0zM69 36q4.5-9 9 0z"/>
    <rect class="k" x="52" y="40" width="16" height="3"/><rect class="r" x="20" y="10" width="4" height="56"/><rect class="r" x="24" y="30" width="28" height="3"/>`,
  navette: GND + `<rect class="o" x="54" y="10" width="20" height="56" rx="10"/><rect class="w" x="46" y="18" width="7" height="48" rx="3"/><rect class="w" x="75" y="18" width="7" height="48" rx="3"/>
    <path class="w" d="M30 66V30q4-16 8-16t8 16v36z"/><path class="w" d="M22 66l8-18v18zM46 66l8-18v18z"/><rect class="k" x="34" y="20" width="8" height="5" rx="2"/>`,
  transporteur: GND + `<rect class="k" x="8" y="58" width="44" height="14" rx="7"/><rect class="k" x="68" y="58" width="44" height="14" rx="7"/><rect class="s" x="6" y="48" width="108" height="10" rx="2"/>
    <rect class="c" x="20" y="40" width="80" height="8"/><rect class="w" x="54" y="8" width="12" height="32" rx="2"/><path class="w" d="M54 8q6-10 12 0z"/><rect class="r" x="80" y="10" width="4" height="30"/>`,
  rover: GND + `<circle class="k" cx="26" cy="64" r="9"/><circle class="k" cx="60" cy="64" r="9"/><circle class="k" cx="94" cy="64" r="9"/><path class="ln" d="M26 64L44 48H76L94 64M60 64L60 48"/>
    <rect class="w" x="32" y="36" width="58" height="14" rx="3"/><rect class="s" x="36" y="30" width="20" height="6"/><rect class="k" x="80" y="12" width="3" height="24"/><rect class="w" x="72" y="6" width="18" height="9" rx="2"/>
    <circle class="k" cx="78" cy="10.5" r="2"/><circle class="k" cx="85" cy="10.5" r="2"/><path class="ln" d="M90 44l14 6 4 12"/>`,
  module: GND + `<path class="yd" d="M34 46h52l6 10H28z"/><rect class="yd" x="30" y="40" width="60" height="8"/><path class="s" d="M42 40l6-20h24l6 20z"/><rect class="k" x="52" y="24" width="7" height="6"/><rect class="k" x="62" y="24" width="7" height="6"/>
    <path class="ln" d="M34 50L18 72M86 50L102 72M44 52L40 72M76 52L80 72"/><rect class="s" x="12" y="71" width="12" height="3"/><rect class="s" x="96" y="71" width="12" height="3"/>`
};
// Layout coordinates: h runs left → right on screen in the overview, d from the back (−) to the front (+).
const S2 = Math.SQRT1_2;
const Q = (h, d) => [(h + d) * S2, (d - h) * S2];
const CF = (h, d, yaw = YAW) => { const [x, z] = Q(h, d); return { x, z, yaw }; };
const CFG = {
  fusee: CF(-6, -28), navette: CF(-30, -20), transporteur: CF(30, -14, YAW + Math.PI), bus: CF(-1, -6, 3 * Math.PI / 4),
  rover: CF(-22, 18), module: CF(20, 18), atelier: CF(-27,16), integration: CF(26,16),
  station: CF(-14,-7), satellite: CF(14,-7), telescope: CF(13,17),
  serre: CF(-22,-7), habitat: CF(22,-7), capsule: CF(0, 19)
};
const GB = [], GP = [];
const blob = (h, d, r, col) => { const [x, z] = Q(h, d); GB.push([x, z, r, col]); };
const road = (pts, w = 2.4, col = '#c3bfd6', al = 0.85) => GP.push({ pts: pts.map(([h, d]) => Q(h, d)), w, col, al });
road([[19, -14], [30, -14]], 7, '#b9b6c8', 0.9);
road([[-1, -4], [-1, -22]], 3.2);
road([[5, -8], [16, -8], [16, 6], [5, 6], [5, -8]], 2.6);
road([[5, -1], [-1, -1]], 2.4);
road([[-12, 4], [-4, 4], [-4, 9], [-12, 9], [-12, 4]], 1.6, '#d6d2e6', 0.8);
road([[-27,16],[-27,0],[-1,0]],4);
road([[26,16],[26,1],[16,1]],4);
road([[-27,16],[26,16]],3);
blob(-6, -28, 7, 'rgba(255,196,140,.35)'); blob(-30, -20, 6, 'rgba(255,196,140,.3)'); blob(22, -14, 7, 'rgba(255,196,140,.3)'); blob(0, 19, 6, 'rgba(255,220,180,.35)');

function buildRocket(p, s = 1) {
  const g = grp(p); g.scale.setScalar(s);
  const core = grp(g);
  cylY(core, 0.9, 8, SM.white, 0, 4, 0, 28); [1.2, 6.6].forEach((y) => cylY(core, 0.915, 0.35, SM.black, 0, y, 0, 28));
  for (const y of [1.43, 4.1, 6.36, 7.88]) cylY(core, 0.928, 0.055, SM.silver, 0, y, 0, 28);
  for (const side of [-1, 1]) {
    box(core, 0.085, 6.45, 0.13, SM.off, side * 0.91, 4.64, 0);
    for (const y of [2, 4, 6]) box(core, 0.1, 0.18, 0.18, SM.gold, side * 0.92, y, 0);
  }
  for (const y of [1.451,4.106,6.35]) {
    for (let i=0;i<16;i++) {
      const a=i*Math.PI/8;
      box(core,.064,.198,.056,SM.silver,Math.sin(a)*.924,y,Math.cos(a)*.924).rotation.y=a;
    }
  }
  for (const s of [-1,1]) {
    const service = grp(core,0,0,0);
    service.rotation.y = s*.598;
    kit.hatch(service,0,2.079,.902,.446,.719,SM.off);
  }
  for (const s of [-1, 1]) {
    for (const y of [1.2, 4.8, 7.4]) box(core, .2, .14, .11, SM.silver, 0, y, s*.912);
    cylY(core, .048, 6.34, SM.off, 0, 4.3, s*.94, 8);
  }
  freeze(core);
  const cb = add(core, bell(0.75, 1.0), SM.grey, 0, 0.05, 0);
  const upper = grp(g, 0, 8, 0);
  cylY(upper, 0.92, 0.3, SM.black, 0, 0.15, 0, 28); cylY(upper, 0.9, 2.0, SM.off, 0, 1.3, 0, 28);
  const sat = grp(upper, 0, 2.4, 0);
  rbox(sat, 0.9, 1.1, 0.9, 0.05, SM.gold, 0, 0.55, 0, 0.02); cylY(sat, 0.15, 0.4, SM.silver, 0, 1.25, 0, 10);
  const panels = [1, -1].map((sd) => { const h = grp(sat, 0, 1.0, sd * 0.47); const pnl = rbox(h, 0.8, 1.0, 0.04, 0.02, SM.panel, 0, -0.5, sd * 0.03, 0.01); return h; });
  for (const panel of panels) {
    for (let i = 1; i < 5; i++) box(panel, 0.79, 0.014, 0.108, SM.silver, 0, -i / 5, 0);
    box(panel, 0.015, 0.99, 0.11, SM.silver, 0, -0.5, 0);
    freeze(panel);
  }
  const fair = [0, 1].map((k) => {
    const h = grp(upper, 0, 2.3, 0);
    const geo = new THREE.LatheGeometry([0, 0.1, 0.3, 0.55, 0.75, 0.9, 1].map((t) => new THREE.Vector2(Math.max(0.001, 0.95 * Math.sqrt(1 - Math.pow(Math.max(0, t - 0.35) / 0.65, 2) * 0.99)), t * 3.0)), 24, k * Math.PI, Math.PI);
    const m = add(h, geo, SM.white); m.material = SM.white.clone(); m.material.side = THREE.DoubleSide; return h;
  });
  const boosters = [1, -1].map((sd) => {
    const b = grp(g, 0, 0, sd * 1.38);
    cylY(b, 0.45, 6, SM.white, 0, 3, 0, 20); add(b, nose(0.45, 1.2, 20), SM.white, 0, 6, 0); cylY(b, 0.46, 0.25, SM.black, 0, 1.0, 0, 20);
    add(b, bell(0.4, 0.7), SM.grey, 0, 0.05, 0); rod(b, new V3(0, 5.2, -sd * 0.4), new V3(0, 5.2, -sd * 0.95), 0.06, SM.grey);
    return b;
  });
  rocketTrim(core, upper, boosters, sat);
  const nozzles = [anchor(core, 0, -0.9, 0), ...boosters.map((b) => anchor(b, 0, -0.6, 0))];
  return { g, core, upper, sat, panels, fair, boosters, nozzles };
}
// astronaut, facing +x; ~1.4 tall at s = 1. g.userData.arms = [right (+z), left (-z)] pivot at the shoulders
function astronaut(p, x, y, z, s = 1) {
  const g = grp(p, x, y, z); g.scale.setScalar(s);
  g.userData.legs = [.1,-.1].map(sd=>{
    const leg=grp(g,0,.55,sd);
    rbox(leg,.18,.46,.18,.06,SM.suit,0,-.23,0);
    rbox(leg,.26,.12,.2,.04,SM.grey,.03,-.49,0);
    return leg;
  });
  rbox(g, 0.34, 0.52, 0.48, 0.12, SM.suit, 0, 0.8, 0);
  rbox(g, 0.06, 0.16, 0.24, 0.02, SM.grey, 0.19, 0.78, 0); box(g, 0.02, 0.08, 0.1, SM.red, 0.17, 0.95, 0.15); box(g, 0.02, 0.08, 0.1, SM.panel, 0.17, 0.95, -0.15);
  rbox(g, 0.24, 0.56, 0.44, 0.06, SM.off, -0.28, 0.84, 0);
  const arms = [1, -1].map((sd) => { const a = grp(g, 0.02, 1.0, sd * 0.3); rbox(a, 0.14, 0.44, 0.14, 0.05, SM.suit, 0, -0.2, 0); sph(a, 0.085, SM.off, 0, -0.45, 0); return a; });
  cylY(g, 0.15, 0.08, SM.grey, 0, 1.08, 0, 14);
  sph(g, 0.25, SM.suit, 0, 1.3, 0); const v = sph(g, 0.2, SM.visor, 0.11, 1.31, 0); v.scale.set(0.15, 0.165, 0.18);
  g.userData.arms = arms; return g;
}

const base = {
  id: 'espace', title: 'La base spatiale', titleHtml: 'La base <span>spatiale</span>',
  subtitle: 'Assemble une fusée, teste un satellite et fais décoller la navette !',
  welcome: "Bienvenue à la base de lancement ! Construis une fusée ou fais décoller la navette.",
  hint: 'Touche un engin pour le découvrir.', backLabel: 'Toute la base',
  brandIcon: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3c5 4 6 10 4 17h-8C10 13 11 7 16 3z"/><path d="M12 20l-4 5h5M20 20l4 5h-5M14 24l2 5 2-5"/><circle cx="16" cy="12" r="2"/></svg>',
  zone: 'base', destinations, artOrder: ART_ORDER,
  data: { ...DATA, ...missions }, icons: { ...ICONS, ...icons }, cfg: CFG,
  order: ['transporteur','bus','fusee','navette','atelier','integration','capsule'],
  radius: 68, floating: true, forest: false, tufts: false, sky: 0x090d24,
  lights: { hemi: [0xb8c8ff, 0x3a3050, 0.85], sun: [0xfff0d8, 1.15] },
  overview: { w: 114, h: 72, focus: [0, 3, 0], az: YAW+.10, elevation: 29, pins: true },
  ground: {
    surface: launchBoard, floorY: -13.66, base: ['#92c67e', '#699e78', '#375c67'],
    blobs: GB, paths: GP
  },

  build(ctx) {
    const { scene, makeStation, part, roll, step, throwClod, onUpdate } = ctx;
    const fx = createFx(scene);
    onUpdate((dt) => fx.update(dt));
    const DOWN = new V3(0, -1, 0);
    const burn = (anchors, k = 1) => anchors.forEach((a) => { const p = wp(a); for (let i = 0; i < 3 * k; i++) fx.fire(p, DOWN, 9, 1.2, rnd(0.3, 0.55)); });
    const groundSmoke = (center, k = 1) => { for (let i = 0; i < 2 * k; i++) { const a = rnd(0, Math.PI * 2); fx.smoke(new V3(center.x + Math.cos(a), 0.6, center.z + Math.sin(a)), new V3(Math.cos(a) * rnd(3, 6), rnd(0.2, 1), Math.sin(a) * rnd(3, 6)), rnd(0.9, 1.5)); } };
    const countdown = async () => { for (const n of ['Trois...', 'Deux...', 'Un...']) { tone(880, 0, 0.18, 'square', 0.04); await step(n, null); } };

    const flights = {};
    if (this.zone === 'base') {
      freeze(buildBase(grp(scene), onUpdate));
      workshops(ctx, buildRocket);
    } else if (this.zone === 'orbit') {
      earth(scene,onUpdate);
      observatory(ctx);
    } else {
      terrain(scene);
      outposts(ctx, moonHabitat, astronaut);
    }

    /* ---- fusée ---- */
    if (this.order.includes('fusee')) (function () {
      const st = makeStation('fusee'), S = st.g;
      rbox(S, 7, 0.6, 7, 0.1, SM.concrete, 0, 0.3, 0); box(S, 2.4, 0.04, 5, 0x2a2a33, 0, 0.62, 0);
      const R = buildRocket(S); R.g.position.y = 1.5; st.m = R.g; flights.rocket = R.upper;
      [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => rbox(S, 0.4, 1.0, 0.4, 0.05, SM.grey, a * 1.0, 1.0, b * 1.0));
      const tw0 = grp(S, -3.2, 0.6, 0); const H = 15;
      [[0.5, 0.5], [0.5, -0.5], [-0.5, 0.5], [-0.5, -0.5]].forEach(([x, z]) => rod(tw0, new V3(x, 0, z), new V3(x, H, z), 0.07, SM.red, 6));
      for (let y = 0; y < H; y += 1.2) { rod(tw0, new V3(-0.5, y, 0.5), new V3(0.5, y + 1.2, 0.5), 0.04, SM.red, 5); rod(tw0, new V3(0.5, y, -0.5), new V3(-0.5, y + 1.2, -0.5), 0.04, SM.red, 5); rod(tw0, new V3(-0.5, y, 0.5), new V3(0.5, y, 0.5), 0.04, SM.red, 5); }
      sph(tw0, 0.15, MT.tail, 0, H + 0.2, 0);
      const arms = [6.5, 10.5].map((y) => { const a = grp(tw0, 0.5, y, 0); rbox(a, 1.75, 0.3, 0.6, 0.05, SM.grey, 0.88, 0, 0); rail(a, [[0.1, 0.15, 0.3], [1.7, 0.15, 0.3]], 0.03, SM.red); return a; });
      const saved = save([R.g, R.core, R.upper, R.sat, ...R.panels, ...R.fair, ...R.boosters]);
      const plume = add(R.core, new THREE.ConeGeometry(0.7, 4, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xffb040, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }), 0, -2.6, 0);
      plume.rotation.x = Math.PI; plume.visible = false;
      part(st, 'tour', 'la tour de lancement', anchor(tw0, 0, 12.5, 0), true);
      part(st, 'boosters', 'les boosters', anchor(R.boosters[0], 0, 4.5, 0.6), true);
      part(st, 'etage', 'le premier étage', anchor(R.core, 0, 5, 1), false);
      part(st, 'coiffe', 'la coiffe', anchor(R.upper, 0, 4.5, 1), true);
      part(st, 'satellite', 'le satellite', anchor(R.sat, 0, 1.5, 0), false);
      const satelliteFocus = anchor(R.sat, 0, .8, 0);
      const launchLabels = st.parts.filter(p => p.idle);
      function showPayload(deployed) {
        st.size = deployed ? { w: 5, h: 5 } : { w: 12, h: 20 };
        st.focusAt = deployed ? satelliteFocus : follow;
        for (const p of launchLabels) p.idle = !deployed;
        st.parts.find(p => p.key === 'satellite').idle = deployed;
      }
      const follow = anchor(R.g, 0, 7, 0); st.focusAt = follow; st.size = { w: 12, h: 20 }; st.tagAt = anchor(S, 0, 17, 0);
      st.update = () => {
        if (st.firing) { burn(st.nozz, 1); plume.scale.set(1 + rnd(-0.1, 0.1), 1 + rnd(-0.15, 0.15), 1); if (R.g.position.y < 6) groundSmoke(S.position, 1); }
      };
      st.action = async function () {
        if (st.done) { restore(saved); showPayload(false); await Promise.all([step('Une nouvelle fusée est prête !', 'tour'), sleep(0.3)]); R.panels.forEach((p) => (p.rotation.x = 0)); arms.forEach((a) => (a.rotation.y = 0)); pop(R.g, 0.8); st.done = false; }
        await Promise.all([step('Les bras de la tour s’écartent.', 'tour'), ...arms.map((a) => to(a.rotation, 'y', -1.4, 1.6))]);
        await countdown();
        engineOn(34); st.nozz = [...R.nozzles]; st.firing = true; plume.visible = true;
        await Promise.all([step('Allumage ! Les moteurs crachent du feu.', null), tw(2.2, (k) => { R.g.position.x = rnd(-0.03, 0.03); R.g.position.y = 1.5 + k * 1.5; }, easeIn)]);
        await Promise.all([step('Et ça monte, de plus en plus vite !', 'boosters'), to(R.g.position, 'y', 16, 3.2, easeIn)]);
        // boosters away
        R.boosters.forEach((b) => S.attach(b)); st.nozz = [R.nozzles[0]];
        await Promise.all([step('Les boosters sont vides : ils se détachent.', 'boosters'), to(R.g.position, 'y', 24, 2.6, lin),
          ...R.boosters.map((b, i) => tw(2.6, (k) => { b.position.y -= 0.12; b.position.z += (i ? -1 : 1) * 0.05; b.rotation.x += (i ? -1 : 1) * 0.012; b.scale.setScalar(Math.max(0.01, 1 - k * 0.9)); }, lin))]);
        R.boosters.forEach((b) => (b.visible = false));
        S.attach(R.core); plume.visible = false; st.nozz = [anchor(R.upper, 0, -0.1, 0)]; st.focusAt = anchor(R.upper, 0, 2, 0);
        await Promise.all([step('Le premier étage se détache aussi.', 'etage'), to(R.upper.position, 'y', R.upper.position.y + 3, 2.2, lin),
          tw(2.2, (k) => { R.core.position.y -= 0.1; R.core.rotation.z += 0.01; R.core.scale.setScalar(Math.max(0.01, 1 - k * 0.9)); }, lin)]);
        R.core.visible = false; st.firing = false; plume.visible = false; engineOff();
        await Promise.all([step('La coiffe s’ouvre... voilà le satellite !', 'coiffe'), ...R.fair.map((f, i) => tw(1.8, (k) => { f.rotation.z = (i ? -1 : 1) * k * 1.3; f.position.x = (i ? -1 : 1) * k * 1.4; f.scale.setScalar(Math.max(0.01, 1 - k * 0.6)); }))]);
        R.fair.forEach((f) => (f.visible = false));
        showPayload(true);
        await Promise.all([step('Le satellite se sépare de la fusée.', 'satellite'),
          to(R.sat.position, 'y', 6, 1.8), to(R.sat.rotation, 'y', Math.PI / 2, 1.8)]);
        await Promise.all([step('Il déplie ses panneaux solaires pour prendre l’énergie du Soleil.', 'satellite'), ...R.panels.map((p, i) => to(p.rotation, 'x', (i ? 1 : -1) * Math.PI / 2, 1.6, easeBack))]);
        chime(); st.done = true;
      };
    })();

    /* ---- navette spatiale ---- */
    if (this.order.includes('navette')) (function () {
      const st = makeStation('navette'), S = st.g;
      rbox(S, 7, 0.6, 7, 0.1, SM.concrete, 0, 0.3, 0);
      const RW = { x0: 4, x1: 24, z: 9 };
      rbox(S, RW.x1 - RW.x0, 0.06, 3.4, 0.02, 0x30333d, (RW.x0 + RW.x1) / 2, 0.04, RW.z, 0.01);
      for (let x = RW.x0 + 1; x < RW.x1 - 0.5; x += 1.6) box(S, 0.8, 0.02, 0.12, 0xf3efe2, x, 0.08, RW.z);
      const stack = grp(S, 0, 0.6, 0); st.m = stack;
      const tank = grp(stack); cylY(tank, 1.05, 9.5, SM.tank, 0, 5.2, 0, 28); add(tank, nose(1.05, 2.0, 28), SM.tank, 0, 9.95, 0);
      const srbs = [1, -1].map((sd) => { const b = grp(stack, 0.3, 0, sd * 1.55); cylY(b, 0.45, 9, SM.white, 0, 4.9, 0, 20); add(b, nose(0.45, 1.1, 20), SM.white, 0, 9.4, 0); add(b, bell(0.4, 0.7), SM.grey, 0, 0.4, 0); [2, 7].forEach((y) => cylY(b, 0.46, 0.2, SM.black, 0, y, 0, 20)); return b; });
      // orbiter, built along +x (nose) with belly at y=0, then stood up against the tank
      const orb = grp(stack, -1.92, 1.2, 0); flights.shuttle = orb; orb.rotation.z = Math.PI / 2;
      const ob = grp(orb, 0, -0.65, 0);
      const doors = shuttleTrim(tank, srbs, ob);
      const arm = grp(ob, 5.02, 1.09, .47); const a1 = rod(arm, new V3(0, 0, 0), new V3(-2.2, 0, 0), 0.05, SM.off); const elbow = grp(arm, -2.2, 0, 0); rod(elbow, new V3(0, 0, 0), new V3(2.0, 0, 0), 0.045, SM.off);
      const osat = grp(ob, 3, 1.015, -.06); rbox(osat, 1.2, 0.6, 0.7, 0.05, SM.gold, 0, 0, 0, 0.02);
      const gear = [[5.6, 0], [1.6, 0.5], [1.6, -0.5]].map(([x, z]) => { const g = grp(ob, x, 0.1, z); rod(g, new V3(0, 0, 0), new V3(0, -0.45, 0), 0.04, SM.grey); cylZ(g, 0.16, 0.12, MT.rubberS, 0, -0.5, 0, 12); g.visible = false; return g; });
      cylZ(osat, .07, .23, SM.silver, 0, .12, .45, 10);
      shuttleEquipment(arm, elbow, osat, gear);
      const chute = grp(ob, -0.4, 0.8, 0); const ch = add(chute, new THREE.SphereGeometry(1.1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), SM.chute); ch.rotation.z = Math.PI / 2; ch.position.x = -2.4; ch.material = SM.chute.clone(); ch.material.side = THREE.DoubleSide;
      [[0.6, 0.6], [0.6, -0.6], [-0.6, 0.6], [-0.6, -0.6]].forEach(([y, z]) => rod(chute, new V3(0, 0, 0), new V3(-2.4, y, z), 0.01, SM.black, 4)); chute.visible = false;
      const tw0 = grp(S, -1.4, 0.6, -2.6); const H = 14;
      [[0.5, 0.5], [0.5, -0.5], [-0.5, 0.5], [-0.5, -0.5]].forEach(([x, z]) => rod(tw0, new V3(x, 0, z), new V3(x, H, z), 0.07, SM.grey, 6));
      for (let y = 0; y < H; y += 1.2) { rod(tw0, new V3(-0.5, y, 0.5), new V3(0.5, y + 1.2, 0.5), 0.04, SM.grey, 5); rod(tw0, new V3(-0.5, y, 0.5), new V3(0.5, y, 0.5), 0.04, SM.grey, 5); }
      sph(tw0, 0.15, MT.tail, 0, H + 0.2, 0);
      const nozz = [...srbs.map((b) => anchor(b, 0, -0.4, 0)), anchor(ob, -0.4, 0.7, 0)];
      const para = srbs.map((b) => { const c = add(b, new THREE.SphereGeometry(0.8, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), SM.chute2, 0, 11.3, 0); c.visible = false; return c; });
      const saved = save([stack, tank, ...srbs, orb, ...doors, arm, elbow, osat, chute]);
      part(st, 'boosters', 'les boosters', anchor(srbs[0], 0, 6, 0.5), true);
      part(st, 'reservoir', 'le réservoir', anchor(tank, 0, 8, 1.1), true);
      part(st, 'navette', 'la navette', anchor(ob, 4, 1.6, 0), true);
      part(st, 'portes', 'les portes de la soute', anchor(ob, 3, 1.6, 0.7), false);
      part(st, 'bras', 'le bras robot', anchor(elbow, 1, 0.3, 0), false);
      part(st, 'parachute', 'le parachute', anchor(chute, -2.4, 0.8, 0), false);
      const follow = anchor(stack, 0, 7, 0); st.focusAt = follow; st.az = YAW-.72; st.size = { w: 12, h: 16 }; const padTag = anchor(S, 0, 15, 0), runwayTag = anchor(orb, 3.5, 2.2, 0);
      st.tagAt = padTag;
      st.update = () => { if (st.firing) { burn(st.nozz, 1); if (stack.position.y < 5) groundSmoke(S.position, 1); } };
      st.action = async function () {
        if (st.done) {
          await step('On remet la navette sur son pas de tir.', 'navette'); restore(saved);
          doors.forEach((d) => (d.rotation.x = 0)); para.forEach((c) => (c.visible = false)); arm.rotation.set(0, 0, 0); elbow.rotation.set(0, 0, 0); gear.forEach((g) => (g.visible = false)); chute.visible = false;
          st.size = { w: 12, h: 16 }; st.focusAt = follow; st.tagAt = padTag; pop(stack, 0.8); st.done = false;
        }
        await countdown();
        engineOn(32); st.nozz = [...nozz]; st.firing = true;
        await Promise.all([step('Allumage des moteurs et des boosters !', 'boosters'), to(stack.position, 'y', 14, 4.5, easeIn)]);
        srbs.forEach((b) => S.attach(b)); st.nozz = [nozz[2]];
        await Promise.all([step('Les boosters se détachent, et redescendent en parachute.', 'boosters'), to(stack.position, 'y', 22, 2.6, lin),
          ...srbs.map((b, i) => tw(2.6, (k) => { b.position.y -= 0.06; b.position.z += (i ? -1 : 1) * 0.04; b.rotation.x = (i ? -1 : 1) * k * 0.5; para[i].visible = k > 0.3; }, lin))]);
        srbs.forEach((b) => (b.visible = false));
        S.attach(tank); S.attach(orb); st.focusAt = anchor(orb, 3.5, 0, 0);
        await Promise.all([step('Le grand réservoir orange se détache à son tour.', 'reservoir'), to(orb.position, 'y', orb.position.y + 4, 2.4, lin),
          tw(2.4, (k) => { tank.position.y -= 0.08; tank.position.x += 0.04; tank.rotation.z += 0.006; tank.scale.setScalar(Math.max(0.01, 1 - k * 0.9)); }, lin)]);
        tank.visible = false; st.firing = false; engineOff();
        st.size = { w: 12, h: 9 };
        await Promise.all([step("Dans l'espace, la navette se met à plat.", 'navette'), to(orb.rotation, 'z', 0, 2.0)]);
        await Promise.all([step('Elle ouvre les portes de sa soute.', 'portes'), ...doors.map((d, i) => to(d.rotation, 'x', (i ? 1 : -1) * 2.2, 1.8))]);
        await Promise.all([step('Le bras robot sort un satellite.', 'bras'), tw(2.4, k => {
          // Two-link arm, solving both angles from the payload trunnion.
          const reach = Math.min(1, k / .45);
          osat.position.y = 1.015 + 2.1 * (k - reach * .45) / .55;
          const dx = osat.position.x - arm.position.x, dy = osat.position.y + .12 - arm.position.y;
          const bend = Math.acos((dx * dx + dy * dy - 2.2 ** 2 - 4) / 8.8);
          const shoulder = Math.atan2(dy, dx) - Math.atan2(2 * Math.sin(bend), 2.2 + 2 * Math.cos(bend));
          arm.rotation.z = (shoulder - Math.PI) * reach;
          elbow.rotation.z = (bend - Math.PI) * reach;
        }, easeSine)]);
        S.attach(osat);
        await Promise.all([to(osat.position, 'y', osat.position.y+2, 1.5), to(osat.rotation, 'y', .85, 1.5)]);
        await Promise.all([to(arm.rotation, 'z', 0, 1.2), to(elbow.rotation, 'z', 0, 1.2)]);
        await Promise.all([...doors.map((d) => to(d.rotation, 'x', 0, 1.2))]);
        osat.visible = false;
        // back to Earth: glide onto the runway
        orb.position.set(RW.x0 - 9, 9, RW.z); orb.rotation.set(0, 0, -0.18); gear.forEach((g) => (g.visible = true)); st.focusAt = anchor(orb, 3.5, 0, 0);
        await Promise.all([step('Puis elle revient sur Terre, et atterrit comme un avion.', 'navette'),
          tw(4.2, (k) => { orb.position.x = RW.x0 - 9 + k * 12; orb.position.y = 1.22 + (9 - 1.22) * Math.pow(1 - k, 1.6); orb.rotation.z = -0.18 * (1 - k) + 0.05 * k; }, lin)]);
        thud(); chute.visible = true; pop(chute, 0.5);
        await Promise.all([step('Un parachute l’aide à freiner.', 'parachute'), to(orb.position, 'x', RW.x1 - 8, 3.0, (k) => 1 - Math.pow(1 - k, 2)), to(orb.rotation, 'z', 0, 0.6)]);
        st.tagAt = runwayTag;
        chime(); st.done = true;
      };
    })();

    /* ---- transporteur à chenilles ---- */
    if (this.order.includes('transporteur')) (function () {
      const st = makeStation('transporteur'), S = st.g, START = 0.6, END = 11;
      st.az = S.rotation.y + Math.PI - .58;
      const vab = grp(S, START - 0.5, 0, 8); // the hangar sits behind the crawler, away from the camera
      rbox(vab, 7, 15, 7.5, 0.1, SM.off, 0, 7.5, 0); for (let z = -3; z <= 3; z += 1) box(vab, 7.05, 14.8, 0.06, 0xc9ccd8, 0, 7.4, z);
      rbox(vab, 7.2, 0.3, 7.7, 0.08, SM.panel, 0, 15.1, 0);
      const doors = [1, -1].map((s) => { const d = grp(vab, 3.56, 0, s * 1.05); rbox(d, 0.12, 13.5, 2.1, 0.03, SM.grey, 0, 6.75, 0); for (let y = 1; y < 13.5; y += 1) box(d, 0.14, 0.06, 2.1, 0x6a707e, 0, y, 0); return d; });
      const pad = grp(S, END, 0, 0); rbox(pad, 7, 0.5, 7, 0.1, SM.concrete, 0, 0.25, 0); [[2, 2], [2, -2], [-2, 2], [-2, -2]].forEach(([x, z]) => rbox(pad, 0.6, 1.6, 0.6, 0.05, SM.grey, x, 1.0, z));
      const m = grp(S, START, 0, 0); st.m = m; st.lastX = START;
      const trucks = [[2.3, 2.3], [2.3, -2.3], [-2.3, 2.3], [-2.3, -2.3]];
      st.tracks = [];
      for (const [x,z] of trucks) {
        const t = grp(m,x,0,z);
        for (const side of [-1,1]) st.tracks.push(trackUnit(t,{len:2.2,r:.36,w:.55,z:side*.34}));
      }
      fittings(m,d=>{
        for (const [x,z] of trucks) {
          const t=grp(d,x,0,z), side=Math.sign(z);
          rbox(t,1.88,.27,1.32,.06,SM.grey,0,.92,0);
          cylY(t,.48,.15,MT.dark,0,1.11,0,16);
          for (const dx of [-.65,.65]) {
            cylZ(t,.112,1.42,MT.dark,dx,.91,0,12);
            cylZ(t,.067,.07,SM.silver,dx,.91,side*.73,6);
          }
          box(t,.84,.16,.045,MT.stripes,0,.935,side*.665);
        }
      });
      const plat = grp(m, 0, 1.35, 0);
      fittings(plat, d => {
        rbox(d,6.4,.6,6.4,.1,SM.grey,0,.3,0);
        for (const s of [-1,1]) {
          // Opposite driving stations sit clear of the launch platform.
          const cab=grp(d,2.77*s,.6,-2.72*s);
          if (s<0) cab.rotation.y=Math.PI;
          glassCab(cab,0,0,0,{len:1.04,wid:.84,h:1.08,mat:SM.off,roof:SM.panel});
          box(cab,1.08,.14,.89,SM.off,0,.12,0);
          box(cab,.51,.07,.03,SM.red,0,.14,-.457);
          kit.ladder(d,2.35*s,.368,s*3.216,.418,1.131);
          markers(d,0,.46,s*3.202,6,11);
          for (const x of [-2,0,2]) grille(d,x,.21,s*3.2,1.5,.26);
          kit.truss(d,0,-.04,s*2.88,2.53,.39,SM.grey,5);
          const end=grp(d,3.2*s,0,0);
          end.rotation.y=s*Math.PI/2;
          kit.truss(end,0,.28,.014,4.6,.47,SM.off,7);
          for (const x of [-2.64,2.64]) {
            box(end,.55,.31,.1,MT.dark,x,.29,.035);
            for (const dx of [-.125,.125]) cylZ(end,.093,.11,MT.lamp,x+dx,.29,.07,12);
          }
          for(const [a,b] of [[-2.12,2],[2.67,3.11]]) {
            for(const h of [.88,1.14]) box(d,b-a,.04,.04,MT.yel,s*(a+b)/2,h,s*3.12);
            for(const x of [a,(a+b)/2,b]) box(d,.045,.56,.045,MT.yel,s*x,.87,s*3.12);
          }
          rail(d,[[3.12*s,.6,-2.18*s],[3.12*s,1.14,-2.18*s],[3.12*s,1.14,3.12*s]],.027,MT.yel);
          for(const z of [-1,0,1,2]) cylY(d,.025,.55,MT.yel,3.12*s,.87,s*z,6);
        }
      });
      const mlp = grp(plat, 0, 0.6, 0); rbox(mlp, 5, 1.0, 4.6, 0.08, SM.black, 0, 0.5, 0);
      const twr = grp(mlp, -1.9, 1, -1.5); [[0.35, 0.35], [0.35, -0.35], [-0.35, 0.35], [-0.35, -0.35]].forEach(([x, z]) => rod(twr, new V3(x, 0, z), new V3(x, 10, z), 0.06, SM.red, 6)); for (let y = 0; y < 10; y += 1) rod(twr, new V3(-0.35, y, 0.35), new V3(0.35, y + 1, 0.35), 0.035, SM.red, 5);
      crawlerTrim(mlp, twr);
      const R = buildRocket(mlp, 0.72); R.g.position.y = 1.0;
      beacon(st, plat, 2.9, 0.6, 2.9); beacon(st, plat, -2.9, 0.6, -2.9);
      trucks.forEach(([x, z]) => [0.5, -0.5].forEach((dz) => st.links.push(hydraulic(m, anchor(m, x + 0.5, 1.15, z + dz), anchor(plat, x + 0.5, 0.05, z + dz), { barrel: 0.25, rb: 0.08, mat: SM.grey }))));
      part(st, 'chenilles', 'les huit chenilles', anchor(st.tracks[0].g, 0, 0.5, 0.4), true);
      part(st, 'verins', 'les vérins', anchor(m, 2.8, 1.4, 2.8), true);
      part(st, 'fusee', 'la fusée', anchor(R.g, 0, 8, 0), true);
      part(st, 'hangar', 'le hangar', anchor(vab, 3.6, 12, 0), false);
      part(st, 'pas', 'le pas de tir', anchor(pad, 0, 2, 0), false);
      st.focusAt = anchor(m, 0, 4, 0); st.size = { w: 15, h: 15 }; st.tagAt = anchor(m, 0, 12, 0);
      st.update = (dt) => roll(st, dt);
      st.action = async function () {
        if (st.done) {
          engineOn(40); st.reversing = true; st.beepT = 0;
          await Promise.all([step('On retourne devant le grand hangar.', 'chenilles'), to(m.position, 'x', START, 6, easeSine), to(plat.position, 'y', 1.35, 1)]);
          st.reversing = false; st.done = false;
        }
        engineOn(40);
        await Promise.all([step('Les vérins soulèvent la plateforme.', 'verins'), to(plat.position, 'y', 1.75, 1.6)]);
        await Promise.all([to(m.position, 'x', END, 10, easeSine), (async () => { await step('Le transporteur roule tout doucement, sur huit chenilles.', 'chenilles'); await step("Il emmène la fusée jusqu'au pas de tir.", 'fusee'); })()]);
        await Promise.all([step('Arrivé ! Les vérins posent la fusée.', 'pas'), to(plat.position, 'y', 1.35, 1.6)]);
        chime(); st.done = true;
      };
    })();

    /* ---- rover martien ---- */
    if (this.order.includes('rover')) (function () {
      const st = makeStation('rover'), S = st.g, START = -4.5, END = 4;
      const m = grp(S, START, 0, 0); st.m = m; st.lastX = START;
      const body = grp(m, 0, 1.0, 0);
      pilot(body, onUpdate, -.17, .3, .27, .65,'space','wave');
      rbox(body, 1.9, 0.45, 1.25, 0.06, SM.white, 0, 0, 0); rbox(body, 1.95, 0.08, 1.3, 0.03, SM.gold, 0, 0.26, 0, 0.01);
      fittings(body, d => {
        for (const x of [-.854,.854]) {
          box(d,.081,.514,1.337,SM.silver,x,0,0);
          for (const s of [-1,1]) cylZ(d,.063,.073,MT.dark,x,.115,s*.683,6);
        }
        kit.workLights(d,.858,.301,0,.852);
        for (const s of [-1, 1]) {
          locker(d, -.41, 0, s*.627, .71, .35, SM.gold);
          grille(d, .46, 0, s*.627, .68, .28);
        }
      });
      rbox(body, 0.7, 0.12, 0.5, 0.03, SM.grey, -0.4, 0.36, -0.3, 0.01);
      const rtg = grp(body, -1.15, 0.05, 0); cylX(rtg, 0.18, 0.6, SM.black, 0, 0, 0, 12); for (let k = 0; k < 6; k++) { const f = box(rtg, 0.5, 0.36, 0.02, SM.grey, 0, 0, 0); f.rotation.x = (k * Math.PI) / 6; }
      const wheels = [];
      [[0.85, 1], [0, 1], [-0.85, 1], [0.85, -1], [0, -1], [-0.85, -1]].forEach(([x, s]) => {
        const leg = grp(m, x, 0.32, s * 0.85); const w = grp(leg); cylZ(w, 0.3, 0.26, SM.grey, 0, 0, 0, 16); for (let k = 0; k < 8; k++) { const c = box(w, 0.06, 0.6, 0.27, SM.black, 0, 0, 0); c.rotation.z = (k * Math.PI) / 8; c.scale.y = 0.62; }
        cylZ(w, 0.12, 0.3, SM.off, 0, 0, 0, 10); w.userData.r = 0.3; wheels.push({ leg, w, x }); st.wheels.push(w);
        rod(m, new V3(x, 0.32, s * 0.85), new V3(x * 0.6, 0.85, s * 0.66), 0.035, SM.off);
      });
      [1, -1].forEach((s) => { rod(m, new V3(0.5, 0.85, s * 0.66), new V3(-0.6, 0.85, s * 0.66), 0.045, SM.off); });
      const mast = grp(body, 0.7, 0.2, 0.42); rod(mast, new V3(0, 0, 0), new V3(0, 1.3, 0), 0.05, SM.off);
      const head = grp(mast, 0, 1.4, 0); rbox(head, 0.36, 0.2, 0.55, 0.05, SM.white, 0, 0, 0); [0.12, -0.12].forEach((z) => cylX(head, 0.065, 0.06, SM.black, 0.19, 0, z, 12));
      const dishG = grp(body, -0.5, 0.35, -0.35); const dd = add(dishG, new THREE.CylinderGeometry(0.3, 0.05, 0.1, 16), SM.off, 0, 0.1, 0);
      const armG = grp(body, 0.95, -0.05, 0); const ua = grp(armG); rod(ua, new V3(0, 0, 0), new V3(0.75, 0, 0), 0.04, SM.off); const fa = grp(ua, 0.75, 0, 0); rod(fa, new V3(0, 0, 0), new V3(0.65, 0, 0), 0.035, SM.off);
      roverTrim(body, mast, head, dishG, wheels, ua, fa);
      const turret = grp(fa, 0.65, 0, 0); rbox(turret, 0.2, 0.2, 0.2, 0.04, SM.grey, 0, 0, 0); const drill = cylY(turret, 0.03, 0.3, SM.silver, 0, -0.22, 0, 8);
      ua.rotation.z = 1.4; fa.rotation.z = -2.6; armG.rotation.y = 0;
      const rock = add(S, ICO, SM.mars, END + 2.4, 0.3, 0); rock.scale.set(0.6, 0.45, 0.6);
      const rings = [0, 1, 2].map(() => { const r = add(S, new THREE.TorusGeometry(0.5, 0.04, 6, 24), new THREE.MeshBasicMaterial({ color: 0x9fe0ff, transparent: true, opacity: 0 }), 0, 0, 0); r.rotation.x = Math.PI / 2; return r; });
      part(st, 'roues', 'les six roues', anchor(m, 0, 0.7, 1.1), true);
      part(st, 'camera', 'la caméra', anchor(head, 0, 0.35, 0), true);
      part(st, 'bras', 'le bras', anchor(fa, 0.3, 0.2, 0), true);
      part(st, 'antenne', "l'antenne", anchor(dishG, 0, 0.4, 0), false);
      st.focusAt = anchor(m, 0.6, 1, 0); st.size = { w: 8, h: 5 }; st.tagAt = anchor(m, 0, 3.2, 0);
      let T = 0;
      st.update = (dt) => {
        T += dt; roll(st, dt);
        wheels.forEach(({ leg, x }) => { const wx = m.position.x + x; leg.position.y = 0.32 + Math.max(0, Math.sin(wx * 2.3) * 0.12) + Math.max(0, Math.sin(wx * 3.7 + 1) * 0.06); });
        body.rotation.z = (wheels[0].leg.position.y - wheels[2].leg.position.y) * 0.4;
      };
      st.action = async function () {
        if (st.done) { st.reversing = true; st.beepT = 0; await Promise.all([step('Le rover repart explorer.', 'roues'), to(m.position, 'x', START, 3)]); st.reversing = false; st.done = false; }
        engineOn(90);
        await Promise.all([step('Le rover roule sur Mars. Ses roues grimpent sur les cailloux.', 'roues'), to(m.position, 'x', END, 5.5, easeSine)]);
        engineOff();
        await Promise.all([step('Il tourne sa caméra pour regarder autour de lui.', 'camera'), tw(2.4, (k) => (head.rotation.y = Math.sin(k * Math.PI * 2) * 0.8), lin)]);
        await Promise.all([step('Son bras sort la perceuse...', 'bras'), to(ua.rotation, 'z', -0.2, 1.4), to(fa.rotation, 'z', -0.9, 1.4)]);
        const tip = wp(turret); let dt0 = 0;
        await Promise.all([step('...et fait un petit trou dans la roche.', 'bras'), tw(2.2, (k) => { drill.rotation.y += 0.6; drill.position.y = -0.22 - k * 0.12; dt0 += 1; if (dt0 % 4 === 0) throwClod(tip, tip.clone().add(new V3(rnd(-0.5, 0.5), -0.4, rnd(-0.5, 0.5))), rnd(0.04, 0.08), 0xc0663a); }, lin)]);
        await Promise.all([to(ua.rotation, 'z', 1.4, 1.2), to(fa.rotation, 'z', -2.6, 1.2), to(drill.position, 'y', -0.22, 0.4)]);
        await Promise.all([step('Il envoie la photo vers la Terre !', 'antenne'), to(dishG.rotation, 'z', 0.7, 1),
          ...rings.map((r, i) => sleep(i * 0.5).then(() => { const p = S.worldToLocal(wp(dishG, 0.3)); r.position.copy(p); return tw(1.6, (k) => { r.position.y = p.y + k * 4; r.scale.setScalar(1 + k * 3); r.material.opacity = 0.9 * (1 - k); }, lin); }))]);
        dishG.rotation.z = 0; chime(); st.done = true;
      };
    })();

    /* ---- station spatiale ---- */
    if (this.order.includes('station')) (function () {
      const st = makeStation('station'), S = st.g, H = 11;
      const iss = grp(S, 0, H, 0); st.m = iss;
      // long truss along x, with lattice
      rbox(iss, 11.4, 0.36, 0.36, 0.04, SM.grey, 0, 0, 0, 0.01);
      for (let x = -5.4; x < 5.5; x += 0.6) { rod(iss, new V3(x, -0.19, 0.19), new V3(x + 0.6, 0.19, 0.19), 0.025, SM.silver, 4); rod(iss, new V3(x, 0.19, -0.19), new V3(x + 0.6, -0.19, -0.19), 0.025, SM.silver, 4); }
      // solar wings: each pivots around the truss (x axis)
      const wings = [-4.9, -3.6, 3.6, 4.9].map((x) => {
        const w = grp(iss, x, 0, 0); cylX(w, 0.22, 0.4, SM.silver, 0, 0, 0, 12);
        [1, -1].forEach((sd) => { rod(w, new V3(0, 0, sd * 0.2), new V3(0, 0, sd * 3.6), 0.03, SM.silver, 4); rbox(w, 0.95, 0.04, 3.2, 0.01, SM.panel, 0, 0, sd * 2.0, 0.005); box(w, 0.97, 0.05, 0.04, SM.gold, 0, 0, sd * 0.4); box(w, 0.97, 0.05, 0.04, SM.gold, 0, 0, sd * 3.6); });
        fittings(w, d => {
          for (const x of [-.162,.162]) cylX(d,.25,.081,SM.gold,x,0,0,18);
          for (const s of [-1,1]) {
            box(d,.035,.067,3.184,SM.silver,0,0,s*2);
            for (const x of [-.46,.46]) box(d,.044,.077,3.18,SM.gold,x,0,s*2);
          }
        });
        fittings(w, d => {
          for (const s of [-1, 1]) for (let i=1; i<8; i++)
            box(d, .95, .056, .031, SM.silver, 0, 0, s*(.4+i*.4));
        });
        return w;
      });
      // radiators
      [-1.6, 1.6].forEach((x) => { const r = grp(iss, x, 0, -0.2); rbox(r, 0.7, 0.04, 2.2, 0.01, SM.white, 0, 0, -1.3, 0.005); });
      // pressurised modules under the truss: where the astronauts live
      const mod = grp(iss, 0, -1.25, 0);
      rod(iss, new V3(0, -0.2, 0), new V3(0, -0.7, 0), 0.14, SM.off, 10);
      [[-3.3, -2.0, 0.42, SM.white], [-2.0, -0.6, 0.55, SM.off], [-0.6, 0.6, 0.6, SM.white], [0.6, 2.3, 0.55, SM.off], [2.3, 3.1, 0.45, SM.white]].forEach(([a, b, r, mm]) => {
        cylX(mod, r, b - a - 0.04, mm, (a + b) / 2, 0, 0, 20); cylX(mod, r + 0.02, 0.06, SM.grey, a + 0.03, 0, 0, 20);
      });
      [[-3.3, 1], [-3.3, -1]].forEach(([x, sd]) => rbox(mod, 0.6, 0.03, 1.6, 0.01, SM.panel, x + 0.3, 0, sd * 1.25, 0.005));
      const cupola = grp(mod, -1.3, -0.55, 0); cylY(cupola, 0.28, 0.2, SM.off, 0, 0, 0, 8); cylY(cupola, 0.2, 0.06, MT.glassD || SM.black, 0, -0.12, 0, 8);
      for (let x = -1.8; x <= 1.8; x += 0.9) cylZ(mod, 0.08, 0.05, SM.black, x, 0.1, 0.6, 10);
      // docking port at +x, airlock hatch on the front of the white node
      const port = cylX(mod, 0.3, 0.3, SM.grey, 3.25, 0, 0, 16);
      const lock = grp(mod, -0.1, 0, 0.6); cylZ(lock, 0.3, 0.12, SM.grey, 0, 0, 0, 16);
      const hatch = grp(lock, -0.27, 0, 0.07); const hd = cylZ(hatch, 0.26, 0.05, SM.white, 0.27, 0, 0, 16);
      stationTrim(mod, iss, lock);
      // capsule (nose towards the station, along -x)
      const cap = grp(S, 14, H - 1.25, 0); const capB = grp(cap); capB.rotation.z = Math.PI / 2;
      add(capB, new THREE.CylinderGeometry(0.38, 0.75, 1.0, 20), SM.white, 0, 0.5, 0); cylY(capB, 0.75, 0.9, SM.black, 0, -0.45, 0, 20);
      [1, -1].forEach((sd) => rbox(capB, 0.03, 0.8, 0.5, 0.01, SM.panel, sd * 0.76, -0.45, 0, 0.005));
      cylY(capB, 0.22, 0.14, SM.grey, 0, 1.06, 0, 14); [[0.55, 0.3], [0.55, -0.3]].forEach(([y, z]) => cylZ(capB, 0.08, 0.04, SM.black, 0.62 - (y - 0.55) * 0.3, y, z * 0.7, 10));
      const capJet = anchor(cap, 0.7, 0, 0);
      // the space-walker and his tether
      const walker = astronaut(mod, 0, 0, 0, 0.7); walker.visible = false;
      const tetherPts = Array.from({ length: 14 }, () => new V3());
      const tether = new THREE.Line(new THREE.BufferGeometry().setFromPoints(tetherPts), new THREE.LineBasicMaterial({ color: 0xffe28a })); mod.add(tether); tether.visible = false;
      const lockPt = new V3(-0.1, 0, 0.75), belt = new V3();
      const updTether = () => {
        belt.set(-0.18, 0.45, 0).multiplyScalar(0.7).applyEuler(walker.rotation).add(walker.position);
        tetherPts.forEach((q, i) => { const k = i / (tetherPts.length - 1); q.lerpVectors(lockPt, belt, k); q.y -= Math.sin(k * Math.PI) * 0.35; q.z += Math.sin(k * Math.PI) * 0.15; });
        tether.geometry.setFromPoints(tetherPts);
      };
      const saved = save([cap, walker]);
      part(st, 'panneaux', 'les panneaux solaires', anchor(wings[3], 0, 0, 3.4), true);
      part(st, 'modules', 'les modules', anchor(mod, -1.3, 0.6, 0.4), true);
      part(st, 'capsule', 'la capsule', anchor(cap, 0.2, 0.7, 0), false);
      part(st, 'sas', 'le sas', anchor(lock, 0, 0.3, 0.1), false);
      part(st, 'astronaute', "l'astronaute", anchor(walker, 0, 1.7, 0), false);
      part(st, 'cable', 'le câble', anchor(mod, -0.4, -0.5, 0.9), false);
      st.focusAt = anchor(iss, 1.5, -0.6, 0); st.size = { w: 16, h: 9 }; st.tagAt = anchor(iss, 0, 4, 0);
      let T = 0;
      st.update = (dt) => {
        T += dt; iss.position.y = H + Math.sin(T * 0.8) * 0.12; cap.position.y = iss.position.y - 1.25;
        if (walker.visible) updTether();
        if (st.jets) { const p = wp(capJet); fx.smoke(p, new V3(rnd(1, 2), rnd(-0.3, 0.3), rnd(-0.3, 0.3)), 0.25, 0xffffff, 0.5); }
      };
      const floatTo = (x, y, z, d) => Promise.all([to(walker.position, 'x', x, d, easeSine), to(walker.position, 'y', y, d, easeSine), to(walker.position, 'z', z, d, easeSine)]);
      st.action = async function () {
        if (st.done) {
          st.jets = true;
          await Promise.all([step("La capsule ramène l'équipage sur Terre.", 'capsule'), to(cap.position, 'x', 14, 3.5, easeIn)]);
          st.jets = false; restore(saved); walker.visible = false; wings.forEach((w) => (w.rotation.x = 0)); st.done = false;
        }
                await Promise.all([step("La station tourne autour de la Terre. Des astronautes vivent dedans !", 'modules'), sleep(0.4)]);
        await Promise.all([step('Ses panneaux solaires se tournent vers le Soleil, pour faire de l’électricité.', 'panneaux'), ...wings.map((w) => to(w.rotation, 'x', 0.9, 2.0))]);
        engineOn(110); st.jets = true;
        await Promise.all([step('Une capsule arrive avec de nouveaux astronautes.', 'capsule'), to(cap.position, 'x', 4.15, 5, (k) => 1 - Math.pow(1 - k, 2.5))]);
        st.jets = false; engineOff(); thud();
        await Promise.all([step('Elle s’accroche tout doucement à la station : c’est l’amarrage.', 'capsule'), sleep(0.6)]);
        await Promise.all([step('Un astronaute sort par le sas.', 'sas'), to(hatch.rotation, 'y', -1.9, 1.2)]);
        walker.position.set(-0.1, -0.35, 0.8); walker.rotation.set(0, -Math.PI / 2, 0); walker.visible = true; updTether(); tether.visible = true; pop(walker, 0.4);
        await Promise.all([step('Il est attaché par un câble, pour ne pas s’envoler !', 'cable'), floatTo(-0.6, 0.3, 1.5, 2.4), to(walker.rotation, 'z', 0.5, 2.4)]);
        await Promise.all([step("Dans l'espace, on flotte : il se tire avec les mains.", 'astronaute'), floatTo(-2.4, 0.9, 1.1, 3.0), to(walker.rotation, 'y', -Math.PI / 4, 3.0)]);
        const [ra] = walker.userData.arms; let n = 0;
        await Promise.all([step('Il répare un appareil avec ses outils.', 'astronaute'), tw(2.4, (k) => { ra.rotation.z = 1.4 + Math.sin(k * 30) * 0.25; if (++n % 5 === 0) fx.fire(wp(ra, 0.0), new V3(0, 1, 0), 2, 1.5, 0.08); }, lin)]);
        ra.rotation.z = 0;
        await Promise.all([step('Puis il rentre dans la station.', 'sas'), floatTo(-0.1, -0.35, 0.8, 3.0), to(walker.rotation, 'z', 0, 3.0), to(walker.rotation, 'y', -Math.PI / 2, 3.0)]);
        walker.visible = false; tether.visible = false;
        await to(hatch.rotation, 'y', 0, 0.8);
        chime(); st.done = true;
      };
    })();

    /* ---- module lunaire ---- */
    if (this.order.includes('module')) (function () {
      const st = makeStation('module'), S = st.g, HIGH = 12;
      const m = grp(S, 0, 0.02, 0); st.m = m;
      const desc = grp(m, 0, 1.2, 0);
      cylY(desc, 1.15, 0.9, SM.gold, 0, 0, 0, 8); cylY(desc, 1.18, 0.08, SM.black, 0, 0.46, 0, 8);
      fittings(desc, d => {
        for (const s of [-1,1]) {
          const face = grp(d);
          face.rotation.y = s*Math.PI/8;
          kit.hatch(face,0,.047,1.074,.607,.598,SM.silver);
          kit.radiator(face,0,.046,-1.074,.579,.488,SM.gold);
        }
        for (let i=0; i<12; i++) {
          const a = i*Math.PI/6;
          box(d, .081, .79, .084, SM.silver, Math.sin(a)*1.14, 0, Math.cos(a)*1.14).rotation.y = a;
        }
      });
      add(desc, bell(0.35, 0.5), SM.grey, 0, -0.45, 0);
      const legs = [0, 1, 2, 3].map((k) => { const a = (k * Math.PI) / 2 + Math.PI / 4, c = Math.cos(a), s = Math.sin(a); const lg = grp(desc);
        rod(lg, new V3(c * 0.95, 0.2, s * 0.95), new V3(c * 1.9, -1.05, s * 1.9), 0.05, SM.silver); rod(lg, new V3(c * 1.1, -0.35, s * 1.1), new V3(c * 1.8, -0.95, s * 1.8), 0.035, SM.silver);
        cylY(lg, 0.28, 0.06, SM.silver, c * 1.95, -1.15, s * 1.95, 14); return lg; });
      const ladder = grp(desc); rail(ladder, [[1.35, -0.1, 0.25], [1.9, -1.0, 0.25]], 0.025, SM.silver); rail(ladder, [[1.35, -0.1, -0.25], [1.9, -1.0, -0.25]], 0.025, SM.silver);
      for (let t = 0.1; t < 1; t += 0.18) rod(ladder, new V3(1.35 + t * 0.55, -0.1 - t * 0.9, 0.25), new V3(1.35 + t * 0.55, -0.1 - t * 0.9, -0.25), 0.02, SM.silver);
      const asc = grp(m, 0, 1.65, 0);
      ext(asc, [[-0.9, 0], [0.9, 0], [1.0, 0.6], [0.5, 1.2], [-0.6, 1.2], [-1.0, 0.7]], 0.08, 1.7, SM.silver, 0, 0, 0, 0.04);
      [[0.75, 0.75, 0.35], [0.75, 0.75, -0.35]].forEach(([x, y, z]) => { const w = box(asc, 0.05, 0.28, 0.22, SM.black, x + 0.18, y, z); w.rotation.z = -0.6; });
      rbox(asc, 0.4, 0.6, 0.5, 0.05, SM.off, 1.0, 0.3, 0, 0.02); rod(asc, new V3(-0.3, 1.2, 0.3), new V3(-0.3, 1.8, 0.5), 0.02, SM.grey); cylY(asc, 0.18, 0.04, SM.white, -0.3, 1.82, 0.5, 12);
      [[0.9, 0.9], [0.9, -0.9], [-0.9, 0.9], [-0.9, -0.9]].forEach(([x, z]) => rbox(asc, 0.15, 0.15, 0.15, 0.03, SM.grey, x, 0.9, z, 0.02));
      landerTrim(desc, asc, legs);
      const ascN = anchor(asc, 0, -0.1, 0), descN = anchor(desc, 0, -0.95, 0);
      const astro = astronaut(m, 1.1, 1.35, 0); astro.visible = false;
      const flag = grp(S, 3.4, 0, 1.4); rod(flag, new V3(0, 0, 0), new V3(0, 1.8, 0), 0.025, SM.silver); rod(flag, new V3(0, 1.78, 0), new V3(0, 1.78, 0.9), 0.015, SM.silver);
      const fm = add(flag, new THREE.PlaneGeometry(0.9, 0.56), toonMat({ map: flagTex(), side: THREE.DoubleSide }), 0, 1.5, 0.45); fm.rotation.y = Math.PI / 2; flag.visible = false;
      const saved = save([m, desc, asc, astro]);
      part(st, 'moteur', 'le moteur', anchor(desc, 0, -0.6, 1.1), false);
      part(st, 'pattes', 'les pattes', anchor(legs[0], 1.4, -0.5, 1.4), true);
      part(st, 'astronaute', "l'astronaute", anchor(astro, 0, 1.6, 0), false);
      part(st, 'cabine', 'la cabine', anchor(asc, 0, 1.6, 0), true);
      part(st, 'drapeau', 'le drapeau', anchor(flag, 0, 2.1, 0.4), false);
      st.focusAt = anchor(m, 0.8, 1, 0); st.size = { w: 9, h: 9 }; st.tagAt = anchor(m, 0, 4, 0);
      st.update = () => {
        if (st.descBurn) { const p = wp(descN); for (let i = 0; i < 2; i++) fx.fire(p, DOWN, 5, 0.6, rnd(0.18, 0.3)); if (m.position.y < 2) { const a = rnd(0, 6.28); fx.smoke(new V3(p.x + Math.cos(a) * 0.5, 0.2, p.z + Math.sin(a) * 0.5), new V3(Math.cos(a) * 4, 0.3, Math.sin(a) * 4), 0.5, 0xc8cad6, 1.2); } }
        if (st.ascBurn) { const p = wp(ascN); for (let i = 0; i < 2; i++) fx.fire(p, DOWN, 5, 0.5, rnd(0.15, 0.25)); }
      };
      st.action = async function () {
        if (st.done) { restore(saved); astro.visible = false; flag.visible = false; st.done = false; }
        await Promise.all([step('Le module arrive au-dessus de la Lune.', 'cabine'), tw(1.2, (k) => (m.position.y = 0.02 + (HIGH - 0.02) * k), easeSine)]);
        engineOn(70); st.descBurn = true;
        await Promise.all([step('Le module descend tout doucement. Son moteur freine.', 'moteur'), to(m.position, 'y', 0.02, 6, (k) => 1 - Math.pow(1 - k, 2.2))]);
        st.descBurn = false; engineOff(); thud();
        await Promise.all([step('Ses pattes se posent sur la Lune, et amortissent le choc.', 'pattes'), tw(0.6, (k) => (m.position.y = 0.02 - Math.sin(k * Math.PI) * 0.1), lin)]);
        astro.visible = true; astro.position.set(1.1, 1.35, 0);
        await Promise.all([step("L'astronaute descend l'échelle.", 'astronaute'), tw(2.2, (k) => { astro.position.x = 1.1 + k * 0.85; astro.position.y = 1.35 - k * 1.35; }, lin)]);
        await tw(2.0, (k) => { astro.position.x = 1.95 + k * 1.3; astro.position.z = k * 1.0; astro.position.y = Math.abs(Math.sin(k * Math.PI * 3)) * 0.35; }, lin);
        flag.visible = true; pop(flag, 0.6);
        await step('Il plante un drapeau. Sur la Lune, on rebondit en marchant !', 'drapeau');
        await tw(1.6, (k) => { astro.position.x = 3.25 - k * 1.3; astro.position.z = 1 - k; astro.position.y = Math.abs(Math.sin(k * Math.PI * 3)) * 0.35; }, lin);
        astro.visible = false;
        engineOn(70); st.ascBurn = true;
        await Promise.all([step('Pour repartir, le haut décolle. Le bas reste sur la Lune.', 'cabine'), to(asc.position, 'y', 16, 4.5, easeIn)]);
        st.ascBurn = false; asc.visible = false; chime(); st.done = true;
      };
    })();

    /* ---- bus des astronautes ---- */
    if (this.order.includes('bus')) (function () {
      const st = makeStation('bus'), S = st.g, END = 15;
      // the crew building on the left of the road
      const hq = grp(S, -0.5, 0, -6.2); rbox(hq, 5.2, 3.2, 3.6, 0.1, SM.white, 0, 1.6, 0, 0.02); rbox(hq, 5.4, 0.25, 3.8, 0.05, SM.panel, 0, 3.3, 0, 0.02);
      for (let x = -1.8; x <= 1.8; x += 1.2) box(hq, 0.8, 0.7, 0.05, MT.glassD, x, 2.2, 1.81); box(hq, 1.2, 2.0, 0.06, MT.glassD, 0, 1.0, 1.82); rbox(hq, 1.8, 0.1, 0.9, 0.03, SM.panel, 0, 2.3, 2.2, 0.01);
      shadows(hq);
      // the silver van
      const m = grp(S, 0, 0, 0); st.m = m; st.lastX = 0;
      const door=grp(m,.9,0,-1);
      const seats=[-1.68,-.87,-.06];
      fittings(m,d=>{
        rbox(d,4.6,.17,1.85,.06,MT.dark,0,.55,0);
        rbox(d,4.47,.07,1.75,.03,SM.grey,0,.67,0);
        // Keep the boarding side open between the pillars.
        for(const side of [-1,1]) {
          const wall=grp(d,0,0,side*.9);
          const bays=side>0 ? [[-2.29,2.29]] : [[-2.29,.43],[1.37,2.29]];
          for(const [a,b] of bays) {
            const x=(a+b)/2;
            rbox(wall,b-a,.75,.095,.044,SM.silver,x,.952,0);
            box(wall,b-a,.155,.026,SM.panel,x,1.19,side*.055);
            for(const y of [.76,.88,1]) box(wall,b-a,.022,.03,SM.off,x,y,side*.05);
          }
          for(const x of [-2.23,-1.28,-.47,.39,1.41]) {
            box(wall,.081,.79,.092,MT.dark,x,1.69,0);
            box(wall,.052,.77,.033,SM.silver,x,1.69,side*.049);
          }
          for(const x of seats) {
            rbox(wall,.09,.63,.48,.042,SM.panel,x-.37,1.17,-side*.42);
            rbox(wall,.45,.12,.48,.055,SM.panel,x,.916,-side*.42);
          }
          box(wall,2.64,.736,.024,MT.glass,-.92,1.674,0);
          if(side>0) box(wall,.96,.736,.024,MT.glass,.9,1.674,0);
          ext(wall,[[1.43,1.32],[2.29,1.32],[1.94,2.06],[1.43,2.06]],.04,.024,MT.glass,0,0,0,.006);
          rail(wall,[[2.29,1.29,0],[1.95,2.07,0],[-2.25,2.07,0]],.045,SM.silver);
          rail(wall,[[2.09,1.49,0],[2.26,1.59,side*.246],[2.26,1.39,side*.246]],.026,MT.dark);
          rbox(wall,.081,.31,.153,.037,MT.dark,2.26,1.52,side*.24);
          for(const x of [-1.52,1.69]) fender(d,.467,.19,x,.427,side*.943,SM.panel);
          rbox(d,.086,.165,.31,.04,MT.lamp,2.357,.96,side*.625);
          rbox(d,.09,.31,.14,.04,MT.tail,-2.348,1,side*.74);
          box(d,.113,.08,.134,MT.amber,2.33,1.09,side*.778);
        }
        ext(d,[[-2.34,2], [2.05,2],[1.88,2.22],[-2.19,2.24]],.08,1.94,SM.off,0,0,0,.03);
        rbox(d,.14,1.54,1.84,.064,SM.silver,-2.27,1.32,0);
        rbox(d,.04,.55,1.48,.018,MT.glassD,-2.35,1.65,0);
        rbox(d,.32,.71,1.83,.092,SM.silver,2.183,.951,0);
        box(d,.034,.813,1.76,MT.glass,2.12,1.672,0).rotation.z=.435;
        for(const z of [-.37,.37]) rail(d,[[2.33,1.34,z],[2.22,1.59,z-.22],[2.17,1.7,z-.26]],.019,MT.black);
        box(d,.26,.23,1.61,MT.dark,1.951,1.219,0);
        operator(d,1.48,.875,.4);
        cylY(d,.105,.17,MT.dark,1.48,.79,.4,10);
        rbox(d,.06,.36,.83,.03,MT.dark,2.34,.9,0);
        for(let i=0;i<4;i++) box(d,.04,.034,.78,MT.chrome,2.38,.79+i*.075,0);
        for(const x of [2.36,-2.36]) rbox(d,.15,.19,1.93,.05,MT.chrome,x,.53,0);
        rbox(d,1.46,.17,1.16,.08,SM.silver,-1.1,2.32,0);
        extractor(d,-1.1,2.405,0,.43);
        kit.workLights(d,1.61,2.22,0,1.34);
        box(d,1.96,.057,.086,MT.dark,.43,2.015,-.981);
        box(d,.86,.08,.28,MT.dark,.9,.345,-.984);
        box(d,.85,.047,.045,MT.yel,.9,.358,-1.123);
        rail(d,[[.399,.69,-.853],[.399,.77,-.767],[.399,1.62,-.767],[.399,1.7,-.853]],.025,MT.yel);
      });
      fittings(door,d=>{
        rbox(d,.94,.736,.066,.03,SM.off,0,.956,0);
        box(d,.94,.155,.024,SM.panel,0,1.19,-.039);
        box(d,.89,.694,.023,MT.glass,0,1.664,0);
        for(const x of [-.441,.441]) box(d,.057,.758,.07,SM.off,x,1.657,0);
        box(d,.92,.055,.07,SM.off,0,1.996,0);
        box(d,.058,.24,.055,MT.black,.337,1.136,-.057);
      });
      crewVanTrim(m, door);
      st.wheels=[1.69,-1.52].flatMap(x=>[-1,1].map(side=>tire(m,.42,.28,x,.42,side*.866,MT.grey,side)));
      const home = [[-0.6, -4.2], [0.2, -4.5], [1.0, -4.2]];
      const crew = home.map(([x, z]) => { const a = astronaut(S, x, 0, z, 0.9); a.rotation.y = Math.PI / 2; a.visible = false; shadows(a); return a; });
      part(st, 'bus', 'le bus', anchor(m, 0, 2.6, 0), true);
      part(st, 'astronautes', 'les astronautes', anchor(S, 0.2, 1.6, -3.4), false);
      part(st, 'porte', 'la porte', anchor(door, 0, 1.9, -0.1), false);
      part(st, 'batiment', 'le bâtiment des astronautes', anchor(hq, 0, 3.6, 1), true);
      st.focusAt = anchor(m, 0, 1.4, -2); st.size = { w: 12, h: 8 }; st.tagAt = anchor(m, 0, 3.4, 0);
      st.update = (dt) => roll(st, dt);
      const walk = (a, x0, z0, x1, z1, d) => { a.rotation.y = Math.atan2(-(z1 - z0), x1 - x0); return tw(d, (k) => { a.position.set(x0 + (x1 - x0) * k, Math.abs(Math.sin(k * Math.PI * 6)) * 0.05, z0 + (z1 - z0) * k); a.userData.arms[0].rotation.z = Math.sin(k * 20) * 0.4; a.userData.arms[1].rotation.z = -Math.sin(k * 20) * 0.4; }, lin); };
      // Use the same astronaut on the pavement and in the vehicle.
      const board = async (a,i,enter) => {
        const from = new V3(.9,0,-1.25), aisle = new V3(.9,.69,0);
        const seat = new V3(seats[i],.546,.48);
        const move = (start,end,duration) => tw(duration,k=>a.position.lerpVectors(start,end,k),easeSine);
        a.rotation.y=enter ? -Math.PI/2 : 0;
        a.userData.arms.forEach(arm=>arm.rotation.z=.51);
        const turn = seated => a.userData.legs.forEach(leg=>leg.rotation.z=seated ? 1.43 : 0);
        if(enter) {
          m.attach(a);
          await move(from,aisle,.39);
          a.rotation.y=Math.PI;
          await move(aisle,seat,.45);
          a.rotation.y=0;
          turn(true);
        } else {
          turn(false);
          await move(seat,aisle,.45);
          a.rotation.y=Math.PI/2;
          await move(aisle,from,.39);
          S.attach(a);
        }
      };
      st.action = async function () {
        if (st.done) { st.reversing = true; st.beepT = 0; await Promise.all([step('Le bus rentre au bâtiment.', 'bus'), to(m.position, 'x', 0, 3)]); st.reversing = false; st.done = false; }
        engineOn(80);
        crew.forEach((a, i) => { a.visible = true; a.scale.setScalar(0.9); a.position.set(home[i][0], 0, home[i][1]); });
        await Promise.all([step('Les astronautes sortent, dans leurs grosses combinaisons.', 'astronautes'), to(door.position, 'x', -.09, 0.8),
          ...crew.map((a, i) => sleep(i*.78).then(()=>walk(a,home[i][0],home[i][1],.9,-1.25,1.6)).then(()=>board(a,i,true)))]);
        await Promise.all([step('Ils montent dans le bus. On ferme la porte.', 'porte'), to(door.position, 'x', 0.9, 0.8)]);
        await Promise.all([step("Le bus les emmène jusqu'au pied de la fusée.", 'bus'), to(m.position, 'x', END, 6, easeSine)]);
        await to(door.position, 'x', -.09, 0.6);
        await Promise.all([step("Ils marchent jusqu'à la tour de lancement...", 'astronautes'),
          ...crew.map((a, i) => sleep((2-i)*.78).then(()=>board(a,i,false)).then(()=>walk(a,END+.9,-1.25,END+3.2+i*.6,-6.2-i*.3,2.2)))]);
        await Promise.all([step("...et un ascenseur les monte tout en haut. Bon voyage !", 'astronautes'), tw(1.2, (k) => crew.forEach((a) => (a.position.y = k * 2.5)), easeIn).then(() => tw(0.5, (k) => crew.forEach((a) => a.scale.setScalar(Math.max(0.01, 0.9 * (1 - k))))))]);
        crew.forEach((a) => (a.visible = false)); await to(door.position, 'x', 0.9, 0.6);
        chime(); st.done = true;
      };
    })();

    /* ---- capsule ---- */
    if (this.order.includes('capsule')) (function () {
      const st = makeStation('capsule'), S = st.g, HIGH = 32;
      const pad = add(S, new THREE.CircleGeometry(3.4, 32), 0xd6d2e6, 0, 0.04, 0); pad.rotation.x = -Math.PI / 2;
      const ring = add(S, new THREE.RingGeometry(2.2, 2.5, 32), 0xf26a2a, 0, 0.05, 0); ring.rotation.x = -Math.PI / 2;
      const m = grp(S, 0, .02, 0); st.m = m;
      const body = grp(m);
      add(body, new THREE.CylinderGeometry(0.75, 1.45, 1.7, 24), SM.white, 0, 1.0, 0); cylY(body, 1.48, 0.25, SM.black, 0, 0.1, 0, 24);
      cylY(body, 0.55, 0.3, SM.grey, 0, 1.95, 0, 18);
      fittings(body, d => {
        for (let i=0; i<18; i++) {
          const a = i*Math.PI/9;
          box(d, .124, .102, .066, i%3 ? SM.silver : SM.gold, Math.sin(a)*1.47, .124, Math.cos(a)*1.47).rotation.y = a;
        }
      });
      const hotM = std(0x3a2a2a, 0.6, 0, { emissive: 0xff5a1a, emissiveIntensity: 0 }); const shield = cylY(body, 1.46, 0.1, hotM, 0, -0.04, 0, 24);
      const hatch = grp(body, 0, 1.2, 0.9); hatch.rotation.x = -0.45; const hd = cylZ(hatch, 0.35, 0.08, SM.off, 0, 0, 0.05, 16);
      fittings(hatch, d => {
        add(d,new THREE.TorusGeometry(.322,.029,6,24),SM.silver,0,0,.109);
        for (let i=0; i<10; i++) {
          const a=i*Math.PI/5;
          cylZ(d,.021,.047,SM.black,.321*Math.cos(a),.321*Math.sin(a),.133,6);
        }
        cylZ(d,.161,.048,MT.glassD,0,.031,.109,18);
        box(d,.146,.039,.049,SM.gold,0,-.183,.134);
      });
      [[0.5, 1.5], [-0.5, 1.5]].forEach(([x, y]) => { const w = cylZ(body, 0.13, 0.05, MT.glassD, x, y, 0.85, 12); w.rotation.x = -0.4; });
      capsuleTrim(body, hatch);
      // three parachutes
      const chutes = [-1.6, 0, 1.6].map((x, i) => {
        const g = grp(m, x * 0.6, 2.2, (i - 1) * 0.6); const dome = add(g, new THREE.SphereGeometry(1.6, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), i === 1 ? SM.chute2 : SM.chute, x, 7.0, 0);
        dome.material = dome.material.clone(); dome.material.side = THREE.DoubleSide; dome.scale.y = 0.7;
        fittings(g,d=>{
          for (let k=0;k<12;k++) {
            const a=k*Math.PI/6;
            if (k%2===0) {
              const stripe=add(d,new THREE.SphereGeometry(1.61,4,8,a,Math.PI/6,0,Math.PI/2),i===1 ? SM.chute : SM.chute2,x,7,0);
              stripe.scale.y=.7;
            }
            rod(d,new V3(0,0,0),new V3(x+Math.cos(a)*1.6,7,Math.sin(a)*1.6),.012,SM.black,4);
          }
        });
        g.visible = false; return g;
      });
      const astro = astronaut(S, 1.6, 0, 1.2, 0.9); astro.visible = false; astro.rotation.y = -Math.PI / 4;
      const bottom = anchor(m, 0, -0.1, 0);
      part(st, 'capsule', 'la capsule', anchor(m, 0, 2.6, 0), false);
      part(st, 'bouclier', 'le bouclier', anchor(m, 1.2, -0.1, 0.6), false);
      part(st, 'parachutes', 'les parachutes', anchor(m, 0, 9.4, 0), false);
      part(st, 'zone', "la zone d'atterrissage", anchor(S, 2.6, 0.4, 2), true);
      st.focusAt = anchor(m, 0, 3, 0); st.size = { w: 12, h: 13 }; st.tagAt = anchor(S, 0, 3, 0);
      st.update = () => {
        if (st.hot) { const p = wp(bottom); for (let i = 0; i < 4; i++) fx.fire(p, new V3(0, 1, 0), 6, 1.6, rnd(0.3, 0.6)); }
        if (st.retro) { const p = wp(bottom); for (let i = 0; i < 3; i++) fx.fire(p, DOWN, 6, 1.2, rnd(0.2, 0.35)); if (m.position.y < 2.5) groundSmoke(S.getWorldPosition(new V3()), 1); }
      };
      st.action = async function () {
        if (st.done) { m.visible = false; astro.visible = false; chutes.forEach((c) => { c.visible = false; c.scale.set(1, 1, 1); c.position.y = 2.2; }); hatch.rotation.x = -0.45; st.done = false; }
        m.position.set(0, HIGH, 0); m.rotation.set(0, 0, 0.25); m.visible = true;
        engineOn(130); st.hot = true;
        await Promise.all([step("Une capsule revient de l'espace. Elle chauffe très fort en traversant l'air !", 'bouclier'),
          to(m.position, 'y', 13, 4.2, lin), to(m.rotation, 'z', 0, 4.2), tw(4.2, (k) => (hotM.emissiveIntensity = Math.sin(k * Math.PI) * 1.6), lin)]);
        st.hot = false; engineOff();
        chutes.forEach((c) => { c.visible = true; c.scale.set(0.05, 0.05, 0.05); });
        await Promise.all([step("Pouf ! Les parachutes s'ouvrent pour la freiner.", 'parachutes'), ...chutes.map((c, i) => sleep(i * 0.2).then(() => tw(0.8, (k) => c.scale.setScalar(Math.max(0.05, k)), easeBack)))]);
        await Promise.all([step('Elle descend tout doucement en se balançant.', 'capsule'), to(m.position, 'y', 1.6, 6, lin), tw(6, (k) => (m.rotation.z = Math.sin(k * Math.PI * 4) * 0.06), lin)]);
        engineOn(90); st.retro = true;
        await Promise.all([step('Juste avant le sol, des petites fusées freinent encore.', 'capsule'), to(m.position, 'y', 0.02, 1.2, (k) => 1 - Math.pow(1 - k, 2))]);
        st.retro = false; engineOff(); thud();
        await Promise.all(chutes.map((c) => tw(1.2, (k) => { c.scale.y = Math.max(0.05, 1 - k); c.position.y = 2.2 - k * 1.8; })));
        chutes.forEach((c) => (c.visible = false));
        await to(hatch.rotation, 'x', -2.2, 0.9);
        astro.visible = true; pop(astro, 0.5);
        await Promise.all([step('Atterrissage réussi ! Les astronautes sont de retour sur Terre.', 'capsule'), tw(2, (k) => (astro.userData.arms[0].rotation.x = -1.8 - Math.sin(k * 20) * 0.5), lin)]);
        chime(); st.done = true;
      };
    })();

    if (this.zone === 'explore') {
      // Toy scales keep the two small vehicles readable beside the habitats.
      for (const st of ctx.stations) {
        const scale = { rover: 2, module: 2, habitat: 1.24, serre: 1.4 }[st.id];
        st.g.scale.setScalar(scale);
        st.size.w *= scale;
        st.size.h *= scale;
      }
    }
    if (this.zone === 'base') {
      missionControl(scene, onUpdate, flights);
      buildLife(scene, onUpdate);
    }
  }
};

export default base;
export function spaceWorld(zone) {
  if (zone === 'orbit') return {
    ...base, zone, missionId:'orbite', order: ['station','satellite','telescope'],
    title: 'En orbite', titleHtml: 'En <span>orbite</span>',
    subtitle: 'Observe les étoiles avec le télescope et rejoins la station au-dessus de la Terre !',
    welcome: 'Nous voilà en orbite autour de la Terre ! Déplie les panneaux du satellite.',
    backLabel: 'En orbite', radius: 34,
    overview: { w: 51, h: 38, focus: [0,2,0], az: YAW, elevation: 25, pins: true },
    ground: { surface: () => null, floorY: -20 }
  };
  if (zone === 'explore') return {
    ...base, zone, missionId:'lune-mars', order: ['rover','serre','module','habitat'],
    title: 'La Lune et Mars', titleHtml: 'La Lune et <span>Mars</span>',
    subtitle: 'Fais rouler le rover sur Mars et explore une future base sur la Lune !',
    welcome: 'À gauche, le sol rouge de Mars. À droite, la Lune. Imagine ta future maison !',
    backLabel: 'Lune et Mars',
    overview: { w: 92, h: 48, focus: [0,2,0], az: YAW, elevation: 36, pins: true },
    ground: { surface: landscapes, floorY: -6 }
  };
  return base;
}

// Two independent cutaways, with a strip of sky between Mars and the Moon.
function landscapes(scene,radius) {
  for (const side of [-1,1]) {
    const group = atQ(scene,22*side,0,0);
    const colors = side < 0 ? [0xde794a,0xac4930,0xffac59,0x793639] : [0xb4bad3,0x8186a8,0xd3d9ee,0x474970];
    const surface = board(group,radius,20,29,6,2,(_,layer)=>{
      layer(0,1.3,0,colors[0]);
      layer(-1.3,2,0,colors[1]);
      layer(-3.3,.48,0,colors[2]);
      layer(-3.78,2,-.4,colors[3]);
    });
    surface.dispose();
  }
  return null;
}

/* ================= the base around the machines ================= */
function atQ(p, h, d, yaw = YAW) { const [x, z] = Q(h, d); const g = grp(p, x, 0, z); g.rotation.y = yaw; return g; }
const CONTROL_Y = -9.6, FRONT = 34;
function launchBoard(scene, radius) {
  return board(scene, radius, 50, 44, 9, 0, (base, layer) => {
    layer(-.02,1.08,0,0x547b62,10);
    layer(-1.1,8.5,0,0x383d61,10);
    layer(CONTROL_Y,1.15,0,0x525b82);
    layer(-10.75,.52,.32,0xff8829);
    layer(-11.27,1.95,.32,0x212946);
    layer(-13.22,.42,-.22,0x12182c);
    const room=grp(base,0,CONTROL_Y,FRONT);
    for (const side of [-1,1]) {
      const wall=grp(room,side*33,0,4.4);
      rbox(wall,15,8.5,9.3,.55,0x565e85,0,4.25,0);
      for (const x of [-5,5]) {
        box(wall,3.8,6.6,.24,0x242944,x,4,4.68);
        for (let i=0;i<8;i++) box(wall,3.2,.26,.38,0x9ca5c3,x,1.5+i*.72,4.8);
      }
      cylZ(wall,3.1,.38,SM.off,0,4.16,4.71,8);
      cylZ(wall,2.52,.46,SM.black,0,4.16,4.76,8);
      cylZ(wall,2.15,.54,SM.panel,0,4.16,4.78,8);
      box(wall,.18,4.24,.1,SM.silver,0,4.16,5.08);
      box(wall,4.4,.4,.14,SM.chute,0,4.16,5.13);
      for (const x of [9,24]) {
        box(room,.62,8.5,.65,SM.grey,side*x,4.25,.4);
        box(room,12,.32,.54,MT.lamp,side*16,8,.35);
      }
    }
    for (const x of [-20,-12,12,20]) {
      rbox(room,6,2.24,2.5,.22,SM.off,x,1.12,5);
      box(room,6.22,.28,2.82,SM.black,x,2.26,5);
      box(room,5.5,.44,.12,SM.panel,x,1.65,6.27);
      for (let j=0;j<4;j++) box(room,.54,.24,.14,j%2 ? MT.lamp : SM.chute,x-1.6+j,1.65,6.34);
      const crew=astronaut(room,x,0,7.46,2.28);
      crew.rotation.y=Math.PI/2+.24*Math.sign(x);
      crew.userData.arms.forEach(a=>a.rotation.z=1.25);
    }
    for (const x of [-7,7]) {
      box(room,1.78,1.85,8.2,0x242944,x,.94,4.26);
      for (let i=0;i<5;i++) box(room,1.36,.1,.76,0x69deff,x,1.91,1+i*1.52);
    }
    for (let x=-23;x<=23;x+=2) box(room,1.26,.04,.32,0xffb032,x,.03,9.25);
  },10);
}

function missionControl(scene, onUpdate, flights) {
  const room=atQ(scene,0,FRONT);
  room.position.y=CONTROL_Y;
  const glow=color=>new THREE.MeshBasicMaterial({color});
  const aqua=glow(0x4fe9fa), gold=glow(0xffaf39);
  const screens=grp(room);
  for (const x of [-16,0,16]) {
    rbox(screens,x ? 12 : 16,6.9,.45,.32,SM.grey,x,4.27,.45);
    box(screens,x ? 11.46 : 15.46,6.32,.16,0x0d2046,x,4.27,.72);
  }
  for (let i=-3;i<=3;i++) box(screens,.06,6,.06,0x25527a,i*2,4.27,.84);
  for (let i=-2;i<=2;i++) box(screens,15,.06,.06,0x25527a,0,4.27+i,.84);
  for (const r of [1.22,2.65]) add(screens,new THREE.TorusGeometry(r,.055,4,40),aqua,0,4.27,.91);
  for (const x of [-5,5]) {
    for (let j=0;j<4;j++) box(screens,1.4+j*.48,.32,.08,j===3 ? gold : aqua,x,2.74+j,.91);
  }
  const sweep=grp(room,0,4.27,1);
  box(sweep,2.65,.14,.12,gold,1.325,0,0);
  sph(sweep,.27,gold,2.55,0,0);
  const markers=[flights.rocket,flights.shuttle].map((vehicle,i)=>{
    const x=i ? 16 : -16;
    for (let j=-4;j<=4;j++) {
      box(screens,.1,.7,.08,aqua,x+j,1.86,.92);
      box(screens,.1,.7,.08,aqua,x+j,6.7,.92);
    }
    for (const side of [-1,1]) box(screens,.28,4.15,.12,aqua,x+side*3.4,4.28,.92);
    const icon=grp(room,x,2.65,1);
    cylY(icon,.45,1.55,SM.white,0,0,0,10);
    add(icon,new THREE.ConeGeometry(.46,.83,10),gold,0,1.15,0);
    for (const s of [-1,1]) box(icon,.52,.84,.16,gold,s*.53,-.42,0);
    const bar=box(room,2.54,.22,.12,gold,x,2,1.2);
    return {vehicle,icon,bar,initialY:vehicle.getWorldPosition(new V3()).y};
  });
  freeze(screens);
  const position=new V3();
  onUpdate(dt=>{
    sweep.rotation.z-=dt*1.65;
    for (const {vehicle,icon,bar,initialY} of markers) {
      const altitude=clamp((vehicle.getWorldPosition(position).y-initialY)/22,0,1);
      icon.position.y=2.65+altitude*2.35;
      bar.scale.x=2.54+altitude*3.6;
    }
  });
}

function crater(scene,h,d,r) {
  const rim=atQ(scene,h,d);
  // A low outer slope, broken crest and steep inner wall meet a dark basin.
  const profile=[[1.35,.01],[.96,.28],[.82,.26],[.62,.02]];
  const geometry=new THREE.LatheGeometry(profile.map(([x,y])=>new THREE.Vector2(x*r,y*r)),24);
  const pos=geometry.attributes.position;
  for (let i=0;i<pos.count;i++) {
    const a=2*Math.PI*Math.floor(i/profile.length)/24;
    const k=1+.09*Math.sin(5*a+h)+.05*Math.cos(8*a+d);
    pos.setXYZ(i,pos.getX(i)*k,pos.getY(i)*(1+.23*Math.cos(7*a+d)),pos.getZ(i)*k);
  }
  geometry.computeVertexNormals();
  add(rim,geometry,0x81839d);
  cylY(rim,.75*r,.05,0x494c70,0,.026,0,24);
  for (let i=0;i<6;i++) {
    const a=h+i*2.4, s=r*(.05+.03*(i%3));
    add(rim,ICO,0x9393af,Math.cos(a)*r*1.28,s*.28,Math.sin(a)*r*1.28).scale.set(s,s,s*1.25);
  }
}

function lunarRidges(scene) {
  const peaks=atQ(scene,0,0);
  for (const [h,d,n] of [[-31,-21,6],[-13,-22,5],[13,-21,7],[32,-21,6],[36,3,3]]) {
    for (let i=0;i<n;i++) {
      const x=h+(i-(n-1)/2)*2.65;
      const height=2.2+3.4*Math.cos(i*1.8+h)**2;
      const rock=add(peaks,ICO,h<0 ? 0xb85233 : i%2 ? 0x666d95 : 0x888bad,x,0,d+Math.sin(i*7));
      rock.scale.set(3.2,height,3.8);
      rock.rotation.y=i*1.3;
      add(peaks,ICO,h<0 ? 0xe89355 : 0x525b82,x-.9,.24,d+3.2).scale.set(1.7,height*.29,1.3);
    }
  }
  shadows(peaks);
}

function moonHabitat(base) {
  const panels=[];
  for (const x of [-3.6,3.6]) {
    cylY(base,3.2,1.65,SM.white,x,.83,0,20);
    cylY(base,3.23,.42,SM.chute,x,.65,0,20);
    add(base,new THREE.SphereGeometry(3.2,20,10,0,2*Math.PI,0,Math.PI/2),0x6ab7ee,x,1.62,0);
    for (let j=0;j<5;j++) {
      const rib=add(base,new THREE.TorusGeometry(3.23,.09,5,20,Math.PI),SM.off,x,1.62,0);
      rib.rotation.y=j*Math.PI/5;
    }
    rbox(base,2.15,2.22,1.8,.46,SM.off,x,1.11,3);
    cylZ(base,.79,.24,SM.panel,x,1.12,3.9,10);
  }
  cylX(base,1.26,5,SM.grey,0,1.36,0);
  for (let j=0;j<3;j++) {
    const x=-6+6*j;
    cylY(base,.18,1.68,SM.silver,x,.84,-8,8);
    const panel=grp(base,x,1.78,-8);
    panels.push(panel);
    panel.rotation.x=.45;
    box(panel,5.72,.24,4.64,SM.silver,0,0,0);
    for (let i=0;i<4;i++) for (let k=0;k<3;k++) {
      box(panel,1.26,.08,1.36,SM.panel,(i-1.5)*1.38,.14,(k-1)*1.5);
    }
  }
  shadows(base);
  return panels;
}

function earth(scene,onUpdate) {
  const globe=atQ(scene,-6,0);
  globe.position.y=-6;
  globe.scale.setScalar(1.38);
  globe.userData.dynamic=true;
  const map=document.createElement('canvas');
  map.width=768; map.height=384;
  const pen=map.getContext('2d');
  pen.fillStyle='#267bdb'; pen.fillRect(0,0,768,384);
  // Stylised continents in longitude and latitude.
  for (const points of [
    [[-167,66],[-107,74],[-55,58],[-82,27],[-82,9],[-118,28],[-130,55]],
    [[-82,10],[-58,12],[-35,-7],[-52,-32],[-70,-55],[-75,-8]],
    [[-18,15],[-7,36],[14,37],[33,28],[52,10],[34,-24],[19,-36],[8,-6],[-10,1]],
    [[-9,38],[1,54],[28,70],[68,65],[116,73],[168,60],[123,27],[106,6],[89,27],[76,9],[56,28],[37,32],[17,46]],
    [[112,-24],[135,-11],[154,-26],[147,-39],[115,-34]]
  ]) {
    pen.beginPath();
    for (const [lon,lat] of points) pen.lineTo((lon+180)*768/360,(90-lat)*384/180);
    pen.closePath(); pen.fillStyle='#7ecc58'; pen.fill();
  }
  pen.fillStyle='#eefbff'; pen.fillRect(0,0,768,19); pen.fillRect(0,351,768,33);
  for (let i=0;i<34;i++) {
    pen.beginPath(); pen.ellipse(i*97%768,52+i*71%280,14+i%17,4+i%4,-.14,0,2*Math.PI); pen.fill();
  }
  add(globe,new THREE.SphereGeometry(8,48,28),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(map)}));
  globe.rotation.z=.27;
  globe.rotation.y=1.52;
  onUpdate(dt=>{ globe.rotation.y+=dt*.055; });
}

function buildBase(scene, onUpdate) {

  // mission control: glass front, dish on the roof
  { const g = atQ(scene, 10.5, -1); rbox(g, 7, 3.6, 5, 0.12, SM.off, 0, 1.8, 0, 0.02); box(g, 6, 1.8, 0.06, MT.glassD, 0, 2.2, 2.52); rbox(g, 7.4, 0.3, 5.4, 0.05, SM.panel, 0, 3.75, 0, 0.02);
    rbox(g, 2, 0.12, 1.2, 0.03, SM.white, 0, 3.9, 2.4, 0.01); const hd = grp(g, -2.2, 4.6, -1); const d = add(hd, new THREE.SphereGeometry(1.1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 3), SM.white); d.material = SM.white.clone(); d.material.side = THREE.DoubleSide; d.rotation.x = -0.8; cylY(g, 0.12, 0.8, SM.grey, -2.2, 4.2, -1, 8);
    cylY(g, 0.05, 2.2, SM.grey, 2.6, 4.9, -1.6, 6); sph(g, 0.1, MT.tail, 2.6, 6.05, -1.6); hd.userData.dynamic = true; shadows(g); onUpdate((dt) => (hd.rotation.y += dt * 0.2)); }
  // big dish antenna and fuel spheres
  { const g = atQ(scene, 14, -25); cylY(g, 0.35, 3, SM.grey, 0, 1.5, 0, 10); const hd = grp(g, 0, 3.2, 0); const d = add(hd, new THREE.SphereGeometry(2.6, 22, 10, 0, Math.PI * 2, 0, Math.PI / 3.2), SM.white); d.material = SM.white.clone(); d.material.side = THREE.DoubleSide; d.rotation.x = -0.9; rod(hd, new V3(0, 0, 0), new V3(0, 1.5, 1.2), 0.05, SM.grey); hd.userData.dynamic = true; shadows(g); onUpdate((dt) => (hd.rotation.y += dt * 0.12)); }
  [[-17, -29], [-14, -32]].forEach(([h, d]) => { const g = atQ(scene, h, d); sph(g, 1.3, SM.white, 0, 2.1, 0); [0, 1, 2, 3].forEach((k) => rod(g, new V3(Math.cos(k * 1.57) * 0.8, 0, Math.sin(k * 1.57) * 0.8), new V3(Math.cos(k * 1.57) * 0.7, 1.6, Math.sin(k * 1.57) * 0.7), 0.07, SM.grey)); shadows(g); });
  // lamps along the roads
  [[4, -6, 0], [17, -4, Math.PI], [4, 4, 0], [-2.6, -16, 0], [-2.6, -8, 0], [-8, -9, Math.PI / 2], [-20, -9, Math.PI / 2]].forEach(([h, d, r]) => { const [x, z] = Q(h, d); lamp(scene, x, z, YAW + r); });
  // the crew who waves at visitors
  const crew = [[6, 11.5], [7.2, 10.5], [5, 12.6]].map(([h, d]) => { const [x, z] = Q(h, d); const a = astronaut(scene, x, 0, z, 1.1); a.rotation.y = -Math.PI / 4; a.userData.dynamic = true; shadows(a); return a; });
  { let T = 0; onUpdate((dt) => { T += dt; crew.forEach((a, i) => { const [r, l] = a.userData.arms; r.rotation.x = -(1.9 + Math.sin(T * 6 + i * 2) * 0.5) * (i === 1 ? 0.15 : 1); l.rotation.x = i === 1 ? 2.2 + Math.sin(T * 6) * 0.5 : 0.15; }); }); }
  return scene;
}

/* ================= life ================= */
function buildLife(scene, onUpdate) {
  const all = [];
  const R = (pts, t = 0.1) => route(pts.map(([h, d]) => Q(h, d)), true, t);
  const loop = R([[5, -8], [16, -8], [16, 6], [5, 6]], 0.15);
  const cars = [miniCar(scene, 'truck', 0xf2f2f6), miniCar(scene, 'kei', 0xf2f2f6), miniCar(scene, 'van', 0x2f5fd0)]; all.push(...cars);
  const t1 = traffic(loop, cars, 3, { gap: 4 });
  const walkLoop = R([[-12, 4], [-4, 4], [-4, 9], [-12, 9]], 0.2);
  const spacemen = [0, 1, 2].map(() => { const a = astronaut(scene, 0, 0, 0, 0.95); a.userData.walk = (ph) => { a.userData.arms[0].rotation.z = Math.sin(ph) * 0.4; a.userData.arms[1].rotation.z = -Math.sin(ph) * 0.4; a.children.forEach(() => {}); }; shadows(a); return a; });
  const techs = [0, 1].map(() => walker(scene, 0, 0, { top: 0xf2f2f6, bottom: 0x2a3550 }));
  all.push(...spacemen, ...techs);
  const t2 = traffic(walkLoop, [...spacemen, ...techs], 0.9, { gap: 1.2 });
  onUpdate((dt) => { t1.update(dt, all); t2.update(dt, all); });
}

function terrain(scene) {
  lunarRidges(scene);
  // Fine, flat patches of dust and tracks under the rover.
  const dust = atQ(scene,0,0);
  for (const side of [-1,1]) {
    for (let i=0;i<64;i++) {
      const h=side*(6+(i*19.7)%32), d=-18+(i*13.9)%45;
      const patch=cylY(dust,1,.012,side<0 ? 0xcd633e : 0xa2a9c5,h,.008,d,9);
      patch.scale.x=.65+(i%5)*.54;
      patch.scale.z=.41+(i%4)*.26;
      patch.rotation.y=Math.sin(i)*.45;
    }
  }
  for(const z of [16,20]) for(let i=0;i<35;i++)
    box(dust,.22,.02,.78,0xb95432,-39+i*.68,.024,z).rotation.y=.18;
  freeze(dust);
  // the Moon area: craters and grey rocks
  for (const [h,d,r] of [[36,22,3.8],[32,28,2.1],[34,18,1.6],[12,28,2.5],[8,-4,3.1],[36,-11,3.4],[16,5,2.7],[26,22,1.4],[15,13,1.1],[24,12,.9],[14,23,1.2]]) {
    crater(scene,h,d,r);
  }
  instanced(scene, ICO, 60, (i, d) => { const a = rnd(0, 6.28), r = rnd(4, 11); const [x, z] = Q(20 + Math.cos(a) * r, 18 + Math.sin(a) * r); d.position.set(x, 0.1, z); d.scale.setScalar(rnd(0.2, 0.6)); d.rotation.set(rnd(0, 3), rnd(0, 3), 0); return pick([0xa8aab6, 0x8e909c, 0xc2c4d0]); });
  // the Mars area: red rocks, little hills, a dome for the explorers
  instanced(scene, ICO, 90, (i, d) => { const a = rnd(0, 6.28), r = rnd(5, 12); const [x, z] = Q(-22 + Math.cos(a) * r, 18 + Math.sin(a) * r); d.position.set(x, 0.1, z); d.scale.set(rnd(0.2, 0.7), rnd(0.15, 0.5), rnd(0.2, 0.7)); d.rotation.set(rnd(0, 3), rnd(0, 3), 0); return pick([0x9a4a2a, 0xb85a32, 0x7a3a22]); });
  [[-26, 10, 2.6], [-14, 27, 2.0], [-28, 26, 1.8]].forEach(([h, d, r]) => { const [x, z] = Q(h, d); add(scene, new THREE.ConeGeometry(r, r * 0.8, 10), SM.mars, x, r * 0.4, z); });
  { const g = atQ(scene, -36, 11); const dm = add(g, new THREE.SphereGeometry(2.6, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), std(0xdfe8ff, 0.1, 0.1, { transparent: true, opacity: 0.55 })); dm.castShadow = false;
    rbox(g, 1.2, 1.4, 1.0, 0.1, SM.off, 0, 0.7, 0, 0.02); sph(g, 0.5, std(0x5ab05a, 0.8, 0), -1, 0.4, 0.6); sph(g, 0.4, std(0x4c9a4a, 0.8, 0), 0.9, 0.35, -0.8); rbox(g, 1.2, 1.2, 1.6, 0.2, SM.off, 0, 0.6, 3.0, 0.02); shadows(g); }
}
