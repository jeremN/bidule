import * as THREE from 'three';
import { add, anchor, box, cylX, cylY, cylZ, grp, rbox, rod, shadows, sph, std, freeze } from '../kit/geo.js';
import { V3 } from '../kit/util.js';
import { chime } from '../kit/audio.js';
import { tw, to, lin } from '../kit/tween.js';

const badge = path => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="${path}"/></svg>`;
export const destinations = [
  { id:'base', label:'Base', icon:badge('M8 16V9Q8 6 12 2Q16 6 16 9V16ZM8 11L4 18L8 16M16 11L20 18L16 16M12 18V22M10 10H14') },
  { id:'orbit', label:'Orbite', icon:badge('M5 12a7 7 0 1 1 14 0a7 7 0 1 1-14 0M5 12C-11 30 35 0 19 10') },
  { id:'explore', label:'Lune et Mars', icon:badge('M11 3a9 9 0 1 0 10 11A9 9 0 0 1 11 3ZM18 3V9M15 6H21') }
];

const mission = (short, full, verb, use, how) => ({ short, full, verb, use, how, horn:'bell' });
export const missions = {
  atelier: mission('La grue','Le hall d’assemblage','Assembler','On y construit la fusée étage par étage.','Un pont roulant soulève le haut de la fusée et le pose sur le premier étage.'),
  integration: mission('Le labo','Le laboratoire des satellites','Tester','On prépare le satellite pour son voyage.','On vérifie que ses panneaux se déplient bien avant de les ranger sous le nez de la fusée.'),
  satellite: mission('Le satellite','Le satellite en orbite','Émettre','Il envoie des messages vers la Terre.','Ses panneaux transforment la lumière du Soleil en électricité. Sa grande antenne transmet le signal.'),
  telescope: mission('Le télescope','Le télescope spatial','Observer','Il regarde les étoiles très lointaines.','Ses petits miroirs dorés forment un grand miroir. Un bouclier le protège de la chaleur du Soleil.'),
  serre: mission('La serre','Une serre sur Mars','Cultiver','Et si on faisait pousser des légumes sur Mars ?','Dans cette serre imaginaire, les racines recevraient de l’eau et des nutriments. Des lampes aideraient les plantes à grandir.'),
  habitat: mission('La base','Une future base lunaire','Installer','Voici une idée pour habiter sur la Lune.','Des panneaux solaires fourniraient du courant. Un sas permettrait de sortir en gardant de l’air dans la maison.')
};

const satArt = '<path fill="#3275df" d="M9 29H111V54H9Z"/><path stroke="#bceaff" d="M21 29V54M34 29V54M85 29V54M98 29V54M9 41H111"/><rect x="44" y="21" width="32" height="41" rx="6" fill="#ffb629"/><path d="M47 29L72 53M72 29L47 53"/><path fill="white" d="M49 19Q60 41 71 19ZM60 19V10"/>';
const art = body => `<g stroke="#192853" stroke-width="3" stroke-linejoin="round"><rect x="1" y="1" width="118" height="78" rx="14" fill="#214384"/><path stroke="white" d="M19 11V19M15 15H23M98 58V68M93 63H103M89 14H92"/>${body}</g>`;
const domes = '<path fill="#78dbff" d="M8 57a29 29 0 0 1 58 0M55 57a28 28 0 0 1 56 0"/><path stroke="white" fill="none" d="M17 49Q20 38 32 36M64 49Q68 38 78 36"/><rect x="7" y="54" width="106" height="13" rx="6" fill="#ff8530"/>';
export const icons = {
  atelier:art('<path fill="#ffbd31" d="M18 72V10H101V19H28V72ZM75 19V33"/><path fill="white" d="M64 71V49Q64 39 75 31Q86 39 86 49V71Z"/><path stroke="#ff7821" stroke-width="7" d="M65 56H85"/>'),
  integration:art('<path fill="#8ad6ec" d="M4 23V5H116V23L94 45H26Z"/>'+satArt+'<rect x="25" y="61" width="70" height="11" rx="4" fill="white"/>'),
  satellite:art('<g transform="rotate(-18 60 40)">'+satArt+'</g>'),
  telescope:art('<path fill="#bdcefd" d="M5 60L59 43L114 60L59 75Z"/>'+[[-1,0],[1,0],[0,0],[-.5,-.87],[.5,-.87],[.5,.87],[-.5,.87]].map(([x,y])=>`<path fill="#ffbe30" transform="translate(${60+17*x} ${33+17*y})" d="M0 -10L9 -5V5L0 10L-9 5V-5Z"/>`).join('')+'<path d="M60 12L77 54L41 40Z" fill="none"/>'),
  serre:art('<path fill="#d3582a" d="M0 64Q60 31 120 64V80H0Z"/>'+domes+'<path fill="#81e832" d="M54 57Q31 58 26 33Q50 31 54 57Q58 22 88 23Q87 55 54 57"/>'),
  habitat:art(domes+'<rect x="45" y="42" width="30" height="30" rx="8" fill="white"/><circle cx="60" cy="57" r="10" fill="#184079"/>')
};

const white=0xf5f6ff, steel=0x9caecc, ink=0x1d2e52, orange=0xff7226, gold=0xffbb33, blue=0x245ecd;
const sides=[-1,1];
function exhibit(ctx,id,y,w,h,top) {
  const st=ctx.makeStation(id);
  st.m=grp(st.g);
  st.size={w,h};
  st.focusAt=anchor(st.g,0,y,0);
  st.tagAt=anchor(st.g,0,top,0);
  st.az=Math.PI/4+.34;
  return st;
}

function hangar(g,h) {
  const frame=grp(g);
  rbox(frame,17,.4,10,.16,steel,0,.2,0);
  box(frame,16,h,.36,ink,0,h/2,-4);
  for(let i=-7;i<=7;i++) {
    box(frame,.94,h-.8,.2,i%2 ? 0x50709e : 0x46628d,i,h/2,-3.76);
    box(frame,.8,1,.25,0xacebff,i,h-1.6,-3.6);
    box(frame,.44,.03,.6,gold,i,.42,4);
  }
  for(const s of sides) {
    for(const z of [-3.6,2]) box(frame,.42,h,.42,white,s*7.6,h/2,z);
    for(let i=0;i<h-1;i+=3) {
      rod(frame,new V3(s*7.6,i,-3.6),new V3(s*7.6,i+3,2),.12,steel);
      rod(frame,new V3(s*7.6,i,2),new V3(s*7.6,i+3,-3.6),.12,steel);
    }
    box(frame,.65,.6,6.6,blue,s*7.6,h,0);
    box(frame,16,.22,.21,orange,0,h-.3,s*.58);
  }
  box(frame,16,.65,1.1,gold,0,h,0);
  // Walkway, inspection ladder and a console beside the assembly bay.
  for(const s of sides){
    box(frame,1.35,.17,6.6,steel,s*6.66,h-2.7,-.4);
    for(let i=0;i<5;i++)cylY(frame,.045,.93,gold,s*6,h-2.2,-3.45+i*1.52);
    for(const dy of [1.73,2.2])cylZ(frame,.05,6.14,gold,s*6,h-dy,-.4);
    for(const x of [6.3,7.1])cylY(frame,.055,h-2.2,white,s*x,(h-1.4)/2,3);
    for(let y=.8;y<h-2.6;y+=.53)cylX(frame,.045,.82,gold,s*6.7,y,3);
  }
  rbox(frame,2.38,1.65,1.18,.13,steel,-4.5,1.24,3.54);
  const panel=grp(frame,-4.5,2.34,3.54);
  panel.rotation.x=-.44;
  rbox(panel,2.56,1.44,.32,.13,ink,0,0,0);
  box(panel,1.5,.92,.05,0x68eaff,-.29,0,.18);
  for(let i=0;i<3;i++){
    box(panel,.21+.27*i,.12,.04,blue,-.81+.135*i,-.24+i*.23,.22);
    cylZ(panel,.108,.12,[orange,gold,0x47e490][i],.84,.32*i-.32,.2);
  }
  freeze(frame);
}

function satellite(g) {
  const core=grp(g);
  rbox(core,2.7,2.55,2.4,.15,gold,0,0,0);
  for(const s of sides) {
    box(core,2.82,.15,2.48,steel,0,1.18*s,0);
    rod(core,new V3(-1.22,s,1.22),new V3(1.22,-s,1.22),.065,orange);
    cylX(core,.22,.7,ink,s*1.52,0,0);
    cylY(core,.11,.95,steel,s,-1.45,0);
    add(core,new THREE.CylinderGeometry(.13,.33,.51,12),ink,s,-1.85,0);
  }
  cylZ(core,.71,.35,white,0,0,1.27);
  cylZ(core,.5,.38,ink,0,0,1.31);
  cylZ(core,.34,.4,blue,0,0,1.32);
  freeze(core);
  const dish=grp(g,0,1.34,0);
  cylY(dish,.25,.8,steel,0,.4,0);
  // A hollow reflector, with a rolled rim and radial stiffeners underneath.
  const profile=Array.from({length:10},(_,i)=>new THREE.Vector2(1.24*i/9,.62+.55*(i/9)**2));
  add(dish,new THREE.LatheGeometry(profile,32),std(white,.4,.15,{side:THREE.DoubleSide}));
  add(dish,new THREE.TorusGeometry(1.24,.046,6,32),steel,0,1.17,0).rotation.x=Math.PI/2;
  for(let i=0;i<8;i++){
    const brace=grp(dish);
    brace.rotation.y=i*Math.PI/4;
    rod(brace,new V3(0,.37,0),new V3(1.21,1.12,0),.039,steel);
  }
  for(const s of sides) rod(dish,new V3(s,1.17,0),new V3(0,1.86,0),.045,steel);
  sph(dish,.18,orange,0,1.86,0);
  freeze(dish);
  dish.rotation.x=.52;
  const wings=sides.map(s=>{
    const wing=grp(g,1.8*s,0,0);
    box(wing,4.35,2.3,.16,steel,s*2.18,0,0);
    for(let i=0;i<6;i++) for(let j=-1;j<=1;j++)
      box(wing,.65,.68,.2,(i+j)%2 ? blue : 0x183f99,s*(.42+.7*i),j*.74,0);
    return freeze(wing);
  });
  return {dish,wings};
}

export function workshops(ctx,buildRocket) {
  const {step,part}=ctx;
  const hall=exhibit(ctx,'atelier',9,22,22,19);
  hangar(hall.g,18);
  const {g,upper}=buildRocket(hall.m);
  g.position.set(-3,1.52,0);
  upper.position.set(6,0,0);
  for(const x of [-3,3]) cylY(hall.g,1.95,.48,ink,x,.65,0);
  const trolley=grp(hall.m,3,17.4,0);
  rbox(trolley,2,1.4,2,.18,orange,0,0,0);
  cylZ(trolley,.42,2.2,ink,0,0,0);
  const drum=grp(trolley,0,0,1.14);
  cylZ(drum,.53,.2,steel,0,0,0);
  cylZ(drum,.19,.3,ink,0,0,0);
  for(let i=0;i<6;i++){
    const spoke=grp(drum);
    spoke.rotation.z=i*Math.PI/3;
    box(spoke,.105,.32,.09,gold,0,.34,.12);
  }
  freeze(drum);
  const cable=cylY(trolley,.065,1,ink,0,0,0);
  const hook=grp(trolley);
  cylY(hook,.24,.46,gold,0,.22,0);
  for(const s of sides) rod(hook,new V3(0,0,0),new V3(.89*s,-1.86,0),.06,ink);
  cylY(hook,.99,.22,orange,0,-1.86,0);
  function lift(x,y) {
    upper.position.set(x,y,0);
    trolley.position.x=x-3;
    const length=17.4-1.52-y-5.7;
    drum.rotation.z=y/.53;
    hook.position.y=-length;
    cable.scale.y=length;
    cable.position.y=-length/2;
  }
  lift(6,0);
  part(hall,'pont','le pont roulant',anchor(trolley,0,0,1),true);
  part(hall,'haut','le deuxième étage',anchor(upper,0,1,1),true);
  part(hall,'bas','le premier étage',anchor(g,0,4,1),true);
  hall.action=async()=>{
    lift(6,0);
    await Promise.all([step('La grue soulève le deuxième étage.','haut'),tw(2,k=>lift(6,9.3*k))]);
    await Promise.all([step('Le chariot le transporte tout doucement.','pont'),tw(1.9,k=>lift(6-6*k,9.3))]);
    await Promise.all([step('Les deux étages s’emboîtent !','bas'),tw(1.2,k=>lift(0,9.3-1.3*k))]);
    chime();
  };
  shadows(hall.g);
  const lab=exhibit(ctx,'integration',4,19,12,10);
  hangar(lab.g,9);
  cylY(lab.g,2.7,1.2,ink,0,1,0,24);
  cylY(lab.g,2.78,.24,orange,0,1.56,0,24);
  const test=grp(lab.m,0,3.8,0);
  const {wings,dish}=satellite(test);
  const fold=k=>wings.forEach((wing,i)=>wing.rotation.y=sides[i]*1.47*k);
  fold(1);
  part(lab,'ailes','les panneaux',anchor(wings[1],2,0,0),true);
  part(lab,'radio','l’antenne',anchor(dish,0,1,0),true);
  lab.action=async()=>{
    await Promise.all([step('Les panneaux s’ouvrent sans se toucher.','ailes'),tw(1.6,k=>fold(1-k))]);
    await Promise.all([step('L’antenne bouge bien !','radio'),tw(2,k=>dish.rotation.x=.52+.57*Math.sin(2*Math.PI*k))]);
    await Promise.all([step('On replie tout pour le voyage.','ailes'),tw(1.6,fold)]);
    chime();
  };
  shadows(lab.g);
}

export function observatory(ctx) {
  const {step,part,scene}=ctx;
  const orbit=grp(scene,-6*Math.SQRT1_2,-6,6*Math.SQRT1_2);
  orbit.rotation.set(.98,.15,-.3);
  for(const r of [14,19]) {
    const ring=add(orbit,new THREE.TorusGeometry(r,.038,5,128),new THREE.MeshBasicMaterial({color:0x5079b6}));
    ring.rotation.x=r===14 ? .29 : -.24;
  }
  const sat=exhibit(ctx,'satellite',9,17,13,14);
  sat.m.position.y=9;
  sat.m.rotation.z=-.31;
  const {dish,wings}=satellite(sat.m);
  part(sat,'energie','les cellules solaires',anchor(wings[0],-2,0,0),true);
  part(sat,'radio','la parabole',anchor(dish,0,1.3,0),true);
  const waves=grp(dish,0,1.9,0);
  for(let i=0;i<3;i++) {
    const ring=add(waves,new THREE.TorusGeometry(.45+i*.4,.043,6,36),new THREE.MeshBasicMaterial({color:0x62ffff}),0,i*.65,0);
    ring.rotation.x=Math.PI/2;
  }
  waves.visible=false;
  sat.action=async()=>{
    dish.rotation.set(.52,0,0);
    await Promise.all([step('Les panneaux captent la lumière du Soleil.','energie'),
      tw(2,k=>wings.forEach((wing,i)=>wing.rotation.y=sides[i]*1.47*(1-k)))]);
    // Turn the craft so its antenna faces the globe.
    await Promise.all([step('Le satellite se tourne vers la Terre.','radio'),
      to(sat.m.rotation,'z',2.4,2),to(dish.rotation,'x',.34,2)]);
    waves.visible=true;
    await Promise.all([step('Et voilà le message radio !','radio'),tw(2.4,k=>waves.scale.setScalar(.1+1.12*(k*3%1)),lin)]);
    waves.visible=false;
    await to(sat.m.rotation,'z',-.31,1.5);
    chime();
  };

  const scope=exhibit(ctx,'telescope',5,16,13,10);
  scope.m.position.y=5;
  const shield=grp(scope.m,0,-2.16,0);
  for(let i=0;i<5;i++) {
    const layer=cylY(shield,5.9-i*.12,.09,i%2 ? 0x889dce : 0xe7dfff,0,-i*.18,0,6);
    layer.scale.z*=.68;
    layer.rotation.y=Math.PI/6;
  }
  rbox(shield,3,1.2,2,.22,gold,0,-1.28,0);
  cylZ(shield,.45,.5,ink,0,-1.27,1.1);
  for(const s of sides){
    // Hinged spreaders tension the stacked sunshield membranes.
    for(const z of [-1,1]){
      const tip=new V3(4.98*s,-.8,1.91*z);
      rod(shield,new V3(s,-1.45,z*.7),tip,.075,steel);
      rod(shield,tip,new V3(5.1*s,0,1.94*z),.056,orange);
    }
    for(let i=0;i<6;i++)box(shield,.76,.063,.1,ink,.96*s,-1.57+i*.12,1.01);
  }
  freeze(shield);
  const mirror=grp(scope.m,0,1,-.8);
  const leaves=sides.map(s=>grp(mirror,s*1.94,0,0));
  // Flat-top hexagons in three rings, omitting the centre for the optical path.
  for(let i=-2;i<=2;i++) for(let j=-2;j<=2;j++) {
    if ((!i && !j) || Math.abs(i+j)>2) continue;
    const leaf=Math.abs(i)===2 ? leaves[i>0?1:0] : mirror;
    const x=1.275*i-leaf.position.x, y=1.472*(j+i/2);
    for(const [r,z,color] of [[.85,0,ink],[.807,.17,(i+j)%2?gold:0xffd067]]) {
      const tile=cylZ(leaf,r,.21,color,x,y,z,6);
      tile.rotation.z=Math.PI/6;
    }
  }
  for(const leaf of leaves) freeze(leaf);
  cylZ(mirror,.69,.78,ink,0,0,0);
  for(const [x,y] of [[0,3.3],[2.65,-1.6],[-2.65,-1.6]])
    rod(mirror,new V3(x,y,.23),new V3(0,0,3.4),.065,steel);
  cylZ(mirror,.47,.3,ink,0,0,3.4);
  cylZ(mirror,.33,.32,white,0,0,3.42);
  mirror.rotation.x=-.24;
  part(scope,'miroir','les miroirs dorés',anchor(mirror,1.2,2,.3),true);
  part(scope,'bouclier','le bouclier solaire',anchor(shield,-3,0,1),true);
  part(scope,'second','le petit miroir',anchor(mirror,0,0,3.4),false);
  const stars=grp(mirror);
  for(let i=0;i<8;i++) {
    const star=grp(stars,4.2*Math.sin(i*2.4),2+1.4*Math.cos(i*2.4),3+i%3);
    for(const r of [0,Math.PI/2]) {
      const ray=sph(star,.15,0xfffeae,0,0,0);
      ray.scale.set(.07,.38,.07);
      ray.rotation.z=r;
    }
  }
  stars.visible=false;
  scope.action=async()=>{
    await Promise.all([step('Les cinq feuilles du bouclier s’écartent.','bouclier'),tw(1.6,k=>shield.scale.y=.35+.65*k)]);
    await Promise.all([step('Les côtés du grand miroir se déplient.','miroir'),tw(1.8,k=>leaves.forEach((l,i)=>l.rotation.y=sides[i]*(1-k)*1.46))]);
    stars.visible=true;
    await Promise.all([step('Le petit miroir renvoie la lumière des étoiles vers la caméra.','second'),
      tw(3,k=>{mirror.rotation.x=-.24-.24*Math.sin(Math.PI*k);stars.scale.setScalar(.9+.1*Math.cos(6*Math.PI*k));})]);
    stars.visible=false;
    chime();
  };
}

export function outposts(ctx,moonHabitat,astronaut) {
  const {step,part}=ctx;
  const home=exhibit(ctx,'habitat',2.4,22,14,7);
  const panels=moonHabitat(home.m);
  const tube=grp(home.m,3.6,1.14,4);
  cylZ(tube,1,4,white,0,0,2);
  for(let i=0;i<=7;i++) cylZ(tube,1.09,.17,i%3 ? steel : orange,0,0,i*.56);
  const seal=grp(home.m,3.6,1.14,8);
  cylZ(seal,.94,.18,ink,0,0,0);
  const hatch=grp(seal,-.95,0,.15);
  cylZ(hatch,.93,.21,white,.95,0,0);
  cylZ(hatch,.59,.22,blue,.95,0,.02);
  for(let i=0;i<12;i++){
    const rim=grp(hatch,.95,0,.12);
    rim.rotation.z=i*Math.PI/6;
    cylZ(rim,.061,.08,steel,0,.78,0,6);
  }
  const lock=grp(hatch,.95,0,.34);
  cylZ(lock,.14,.41,ink,0,0,-.08);
  add(lock,new THREE.TorusGeometry(.43,.066,8,24),orange);
  for(let i=0;i<3;i++){
    const spoke=grp(lock);
    spoke.rotation.z=i*2*Math.PI/3;
    box(spoke,.078,.43,.075,gold,0,.215,0);
  }
  freeze(lock);
  const crew=astronaut(home.m,3.6,.02,8,1.18);
  crew.visible=false;
  crew.rotation.y=-Math.PI/2;
  part(home,'panneaux','les panneaux',anchor(panels[0],0,.1,0),true);
  part(home,'sas','le sas',anchor(hatch,.95,0,.2),true);
  part(home,'sortie','la combinaison',anchor(crew,0,1,0),false);
  home.action=async()=>{
    crew.visible=false;
    crew.position.z=8;
    hatch.rotation.y=0;
    await Promise.all([step('Les panneaux se tourneraient vers le Soleil.','panneaux'),tw(1.6,k=>panels.forEach(p=>p.rotation.x=1.4-k*.95))]);
    await Promise.all([step('On déplierait le sas pour sortir sans perdre l’air de la base.','sas'),
      tw(1.4,k=>{tube.scale.z=.12+.88*k;seal.position.z=4+4*tube.scale.z;})]);
    await to(lock.rotation,'z',Math.PI,.7);
    await to(hatch.rotation,'y',-1.6,1);
    crew.visible=true;
    await Promise.all([step('En combinaison, on pourrait sortir explorer la Lune !','sortie'),
      tw(2,k=>{crew.position.z=8+3*k;crew.position.y=.02+.27*Math.abs(Math.sin(k*4*Math.PI));})]);
    await to(hatch.rotation,'y',0,1);
    await to(lock.rotation,'z',0,.7);
    chime();
  };
  shadows(home.m);

  const garden=exhibit(ctx,'serre',3,19,12,8);
  const frame=grp(garden.m);
  rbox(frame,15,.64,9,.31,ink,0,.35,0);
  rbox(frame,14.4,.4,8.5,.18,orange,0,.74,0);
  const roof=add(frame,new THREE.CylinderGeometry(4,4,13.8,28,1,true,0,Math.PI),
    std(0x87e9ff,.16,.12,{transparent:true,opacity:.18,side:THREE.DoubleSide,depthWrite:false}),0,1,0);
  roof.rotation.z=Math.PI/2;
  for(let i=-3;i<=3;i++) {
    const rib=add(frame,new THREE.TorusGeometry(4,.107,6,32,Math.PI),white,2.3*i,1,0);
    rib.rotation.y=Math.PI/2;
  }
  for(const s of sides) {
    const end=add(frame,new THREE.CircleGeometry(4,32,0,Math.PI),roof.material,s*6.9,1,0);
    end.rotation.y=Math.PI/2;
    rbox(frame,1.2,2.62,2.6,.28,white,s*7,2.18,0);
    cylX(frame,1,.22,blue,s*7.61,2.15,0);
    rbox(frame,11,.76,1.8,.18,white,0,1.32,s*1.5);
    box(frame,10.6,.12,1.52,ink,0,1.72,s*1.5);
    cylX(frame,.12,12,blue,0,1.9,s*2.44);
    const tank=grp(frame,-5.98,1,s*2.44);
    cylY(tank,.52,1.32,blue,0,.72,0);
    for(const y of [.23,1.19])cylY(tank,.56,.11,white,0,y,0);
    cylY(tank,.28,.22,steel,0,1.48,0);
    cylY(tank,.15,.13,orange,0,1.64,0);
    for(let i=-3;i<=3;i++)cylZ(frame,.08,.36,steel,i*1.52,1.9,s*2.28);
  }
  freeze(frame);
  const lamps=std(0xffc9ec,.4,.1,{emissive:0xff77c4,emissiveIntensity:.1});
  const plants=grp(garden.m,0,1.8,0);
  const water=grp(garden.m);
  for(const s of sides) {
    box(garden.m,11,.2,.6,lamps,0,4.44,s*1.5);
    for(let i=-3;i<=3;i++) {
      const stem=grp(plants,i*1.52,0,s*1.5);
      const h=1.18+.36*Math.cos(i*7+s);
      cylY(stem,.055,h,0x378142,0,h/2,0);
      for(let j=0;j<5;j++) {
        const leaf=grp(stem,0,h*(.42+.14*j),0);
        leaf.rotation.y=j*2.4+i;
        sph(leaf,.4,j%2 ? 0x68bb36 : 0xb7e44a,.34,.1,0).scale.set(.48,.16,.27);
      }
      sph(stem,.23,i%2 ? 0xff4b28 : gold,.19,h,.22);
      sph(water,.15,0x52dfff,i*1.52,0,s*2.13);
    }
  }
  freeze(plants);
  plants.scale.y=.48;
  water.visible=false;
  part(garden,'eau','l’arrosage',anchor(frame,1.5,1.9,2.44),true);
  part(garden,'soleil','les lampes',anchor(frame,-3,4.44,1.5),true);
  part(garden,'tomates','les tomates',anchor(plants,0,1.4,1.5),false);
  garden.action=async()=>{
    plants.scale.y=.18;
    water.visible=true;
    await Promise.all([step('Un tuyau apporterait de l’eau aux racines.','eau'),tw(2,k=>water.position.y=3.1-1.35*(k*4%1),lin)]);
    water.visible=false;
    await Promise.all([step('Les lampes compléteraient la lumière du Soleil.','soleil'),to(lamps,'emissiveIntensity',2,1.2)]);
    await Promise.all([step('Après plusieurs semaines, on pourrait cueillir les tomates !','tomates'),to(plants.scale,'y',1,2.6)]);
    lamps.emissiveIntensity=.1;
    chime();
  };
  shadows(garden.m);
  frame.traverse(o=>{ if(o.material===roof.material) o.castShadow=false; });
}
