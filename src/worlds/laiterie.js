import { grp, box, cylX, cylY, cylZ, rbox, rail, freeze, MT } from '../kit/geo.js';
import { discovery, oval, ring, sides, ink, blue, red, cream, wood, gold } from '../kit/discovery.js';
import { vanShell, innerDoor } from '../kit/van.js';
import { tire } from '../kit/parts.js';
import { pilot } from '../kit/pilot.js';
import { tone } from '../kit/audio.js';
import { lin } from '../kit/tween.js';
import { sticker, mint, white } from './interiors.js';

const steel=0x9caec9,ice=0x98e7ff;
function dairy(g,ctx){
  for(const s of sides){
    const wall=grp(g,s*7.7,0,-10.9);
    rbox(wall,15.4,6,.47,.21,white,0,3,0);
    for(let i=-2;i<=2;i++){
      box(wall,2.77,2.51,.2,blue,i*2.99,4,.27);
      box(wall,2.53,2.24,.23,ice,i*2.99,4,.29);
      box(wall,.09,2.27,.1,white,i*2.99,4,.47);
    }
    for(const y of [.76,1.58,5.96])cylX(wall,.19,15.4,steel,0,y,.62);
    for(let i=-3;i<=3;i++)box(wall,.25,1.43,.2,blue,i*2.22,1.16,.85);
    for(const z of [-8,-4,0]){
      const silo=grp(g,13.89*s,0,z);
      cylY(silo,1.37,4.23,steel,0,2.36,0);
      oval(silo,white,0,4.48,0,1.36,.74,1.36);
      for(const y of [.46,3.98])cylY(silo,1.4,.29,blue,0,y,0);
    }
  }
  rbox(g,29,.08,6.6,.04,0x617487,0,.05,6.49);
  for(let i=-6;i<=6;i++)box(g,1.39,.025,.17,white,2.15*i,.11,9.12);
  for(let j=0;j<2;j++)box(g,29,.05,.17,gold,0,.06,2.73+j*.31);
  pilot(g,ctx.onUpdate,-.75,0,-3.96,3.16,'baker','point');
}
function bottle(g,x,y,z,size){
  const b=grp(g,x,y,z);b.scale.setScalar(size);
  cylY(b,.79,1.89,white,0,.95,0);
  oval(b,white,0,1.89,0,.79,.64,.79);
  cylY(b,.45,.62,white,0,2.47,0);
  cylY(b,.53,.28,blue,0,2.82,0);
  cylY(b,.8,.82,blue,0,1.01,0);
  cylZ(b,.33,.15,cream,0,1.02,.76);
  return b;
}
function van(g){
  const vehicle=grp(g),shell=grp(vehicle),wheels=[],doors=[];
  vanShell(shell,MT.white,false);
  for(const s of sides){
    for(const x of [1.85,-1.75])wheels.push(tire(vehicle,.38,.26,x,.38,s*.86,MT.grey,s));
    box(shell,5.25,.25,.04,blue,-.07,1.03,s*1.012);
    box(shell,5.25,.048,.045,mint,-.07,.83,s*1.012);
    rail(shell,[[1.65,1.78,s],[1.74,1.75,s*1.24]],.04,ink);
    rbox(shell,.13,.41,.19,.05,ink,1.74,1.72,s*1.24);
    rbox(shell,.1,.19,.42,.04,MT.lamp,2.73,.95,s*.65);
    box(shell,.15,.046,.048,ink,.68,1.47,s*1.02);
    box(shell,.08,.51,.13,red,-2.81,1,s*.91);
    cylZ(shell,.56,.052,blue,-1.32,1.82,s*1.012,32);
    oval(shell,white,-1.32,1.74,s*1.052,.26,.31,.05);
    cylY(shell,.135,.34,white,-1.32,2.01,s*1.054);
    const door=grp(vehicle,-2.86,1.5,s*.99);
    innerDoor(door,s);
    rbox(door,.071,2.03,.96,.031,MT.white,0,0,-s*.49);
    box(door,.06,.24,.97,blue,-.043,-.47,-s*.49);
    box(door,.09,.75,.66,MT.glassD,-.04,.43,-s*.49);
    box(door,.12,.07,.29,ink,-.05,-.13,-s*.74);
    doors.push(freeze(door));
  }
  for(const x of [-2.84,2.74])rbox(shell,.21,.23,2.04,.07,ink,x,.48,0);
  for(let i=0;i<4;i++)box(shell,.11,.056,1,MT.steel,2.79,.72+i*.087,0);
  rbox(shell,1.18,.39,1.36,.11,white,-.61,2.69,0);
  for(let i=-2;i<=2;i++)box(shell,.07,.24,.08,ink,-.01,2.69,i*.22);
  freeze(shell);
  return {vehicle,wheels,doors};
}
export default discovery('laiterie','La laiterie','Le lait vient de la ferme. Comment arrive-t-il en bouteille au magasin ?',
 ['#d4eff5','#8fd2db','#3a869c'],dairy,{
  cuve:{name:'La cuve',verb:'Chauffer',at:[-7,-4.45],height:6,width:12,
    use:'La laiterie chauffe le lait puis le refroidit vite.',how:'Ce traitement, la pasteurisation, élimine de nombreux microbes. Le lait pasteurisé se garde au froid.',
    icon:sticker('<rect x="28" y="12" width="64" height="57" rx="14" fill="#adcee0"/><ellipse cx="60" cy="15" rx="31" ry="9" fill="#fff"/><circle cx="60" cy="45" r="17" fill="#fff"/><path d="M60 45L70 36" stroke="#fb4323" stroke-width="6"/>'),
    model(g,label){
      const base=grp(g);
      for(const s of sides)for(const t of sides)cylY(base,.23,1,ink,s*1.57,.5,t*1.46);
      cylY(base,2.6,4.52,steel,0,3,0,36);
      oval(base,white,0,5.27,0,2.6,.85,2.6);
      cylY(base,.82,.22,blue,0,6.11,0);
      for(const y of [1.11,4.99])cylY(base,2.66,.25,blue,0,y,0,36);
      rail(base,[[-2,4,0],[-3.73,4,0],[-3.73,.34,0],[-4.87,.34,0]],.28,steel);
      ring(base,red,-3.73,2.57,.49,.59,.11);
      cylZ(base,.19,.62,ink,-3.73,2.57,.28);
      for(let j=0;j<3;j++)box(base,.12,1.18,.12,red,-3.73,2.57,.49).rotation.z=j*Math.PI/3;
      cylZ(base,1.65,.53,ink,0,3.1,2.42,32);cylZ(base,1.48,.57,white,0,3.1,2.44,32);
      for(let j=-5;j<=5;j++){
        const tick=grp(base,0,3.1,2.77);tick.rotation.z=j*.32;
        box(tick,.18,.41,.09,j<0?red:blue,0,1.16,0);
      }
      cylZ(base,.25,.27,gold,0,3.1,2.9);freeze(base);
      const hand=grp(g,0,3.1,2.86);hand.rotation.z=1.28;
      box(hand,.14,1.49,.12,ink,0,.48,0);
      label(g,'le cadran',0,3.1,2.97);
      return async play=>{
        await play('Le lait chauffe. L’aiguille va vers le rouge.','le cadran',2.45,k=>hand.rotation.z=1.28-2.56*k);
        await play('On le refroidit vite. Retour au bleu !','le cadran',1.68,k=>hand.rotation.z=-1.28+2.56*k);
      };
    }},
  bouteille:{name:'La bouteille',verb:'Remplir',at:[7,-4.45],height:6.4,width:12,
    use:'La machine verse le lait dans la bouteille.',how:'Le tapis transporte la bouteille pleine sous le bouchon.',
    icon:sticker('<path fill="#fff" d="M46 10H74V24Q86 31 86 43V71H34V43Q34 31 46 24Z"/><path fill="#2a89da" d="M43 7H77V17H43ZM34 40H86V61H34Z"/><circle fill="#fff" cx="60" cy="50" r="7"/>'),
    model(g,label){
      const line=grp(g);
      for(const s of sides){
        for(const t of sides)box(line,.32,1,.32,ink,3.8*s,.5,1.14*t);
        box(line,9.8,.61,.21,blue,0,1.17,1.66*s);
        box(line,.42,5,.44,steel,3.88*s,3.6,-1.38);
      }
      for(let i=-7;i<=7;i++)cylZ(line,.31,3.22,steel,.64*i,1.18,0);
      rbox(line,9,1,3.28,.21,blue,0,6.24,0);
      for(const s of sides){
        cylY(line,.42,.84,ink,2*s,5.41,0);
        cylY(line,.56,.35,steel,2*s,5.21,0);
        cylZ(line,.23,.08,s>0?mint:gold,2*s,6.25,1.66);
      }
      freeze(line);
      const b=grp(g,-2,1.49,0);
      cylY(b,.91,2.22,MT.glass,0,1.11,0);
      oval(b,MT.glass,0,2.21,0,.91,.67,.91);
      cylY(b,.51,.72,MT.glass,0,2.83,0);
      for(const y of [.08,2.22])ring(b,ice,0,y,0,.89,.06).rotation.x=Math.PI/2;
      const milk=grp(b);cylY(milk,.87,2.21,white,0,1.11,0);
      oval(milk,white,0,2.21,0,.87,.61,.87);milk.scale.y=.01;
      const stream=cylY(g,.16,3.46,white,-2,3.25,0);stream.visible=false;
      const lid=cylY(g,.61,.29,blue,2,4.91,0);
      label(b,'la bouteille',0,1.51,.88);label(lid,'le bouchon',0,0,0,false);
      return async play=>{
        b.position.x=-2;lid.position.y=4.91;stream.visible=true;
        await play('Le lait remplit la bouteille.','la bouteille',2.18,k=>milk.scale.y=.01+.99*k);
        stream.visible=false;
        await play('Le tapis avance.',null,1.54,k=>b.position.x=-2+4*k);
        await play('Le bouchon ferme la bouteille.','le bouchon',.87,k=>lid.position.y=4.91-.22*k);
        tone(432,0,.15,'triangle',.11);
      };
    }},
  fourgon:{name:'Le fourgon',verb:'Livrer',at:[7,6.32],base:.11,height:4.7,width:15.5,
    use:'Le fourgon réfrigéré transporte les bouteilles au magasin.',how:'Le lait pasteurisé reste au froid pendant le trajet.',
    icon:sticker('<path fill="white" d="M9 15H76V56H9Z"/><path fill="#2681dd" d="M76 25H95L111 43V56H76ZM9 45H76V53H9Z"/><path fill="#bceffd" d="M82 30H93L102 41H82Z"/><circle cx="31" cy="59" r="12"/><circle cx="90" cy="59" r="12"/>'),
    model(g,label){
      const {vehicle,wheels,doors}=van(g);
      vehicle.scale.setScalar(1.42);
      vehicle.rotation.y=.35;
      const crate=grp(vehicle,-4.41,0,0);
      for(const s of sides)for(const t of sides)bottle(crate,.32*s,.11,.31*t,.36);
      rbox(crate,1.34,.58,1.31,.08,mint,0,.29,0);
      for(const y of [.09,.55])box(crate,1.38,.09,1.35,blue,0,y,0);
      freeze(crate);
      const park=()=>{
        vehicle.position.set(1,0,-.55);crate.position.set(-4.41,0,0);
        doors.forEach((d,i)=>d.rotation.y=sides[i]*1.87);
      };
      park();
      label(vehicle,'les portes',-2.86,1.55,0,false);label(crate,'la caisse',0,.52,0,false);label(vehicle,'le refroidisseur',-.57,2.89,0);
      return async play=>{
        park();
        await play('On charge la caisse de bouteilles.','la caisse',2.13,k=>{
          crate.position.y=.59*Math.min(1,3*k);crate.position.x=-4.41+2.62*Math.max(0,1.5*k-.5);
        });
        await play('On ferme les portes.','les portes',1.28,k=>doors.forEach((d,i)=>d.rotation.y=sides[i]*1.87*(1-k)));
        await play('En route pour le magasin !','le refroidisseur',2,k=>{
          vehicle.position.x=1+1.68*k;vehicle.position.z=-.55-.61*k;
          wheels.forEach(w=>w.rotation.z=-1.79*k/(1.42*.38));
        });
      };
    }},
  baratte:{name:'La baratte',verb:'Baratter',at:[-7,6.32],base:.11,height:5,width:12,
    use:'Avec la crème du lait, on peut aussi faire du beurre.',how:'La baratte agite la crème. Les petits grains de beurre se rassemblent.',
    icon:sticker('<path fill="#c47a3e" d="M24 28H82L76 69H30Z"/><path stroke-width="7" d="M53 7V38M24 40H82M28 58H78"/><rect x="66" y="48" width="42" height="22" rx="5" fill="#ffda38"/>'),
    model(g,label){
      const tub=grp(g,-1.68,0,0);
      for(let j=0;j<16;j++){
        const stave=grp(tub);stave.rotation.y=j*Math.PI/8;
        rbox(stave,.78,3.68,.22,.07,j%2?wood:0xd38c46,0,1.85,1.88);
      }
      for(const y of [.49,2.94])cylY(tub,2.02,.21,ink,0,y,0,32);
      cylY(tub,1.82,.12,cream,0,3.41,0,32);
      cylY(tub,1.76,.25,white,4.46,.17,0,32);freeze(tub);
      const stick=grp(g,-1.68,3.74,0);
      cylY(stick,.17,3.88,wood,0,0,0);cylX(stick,.21,1.96,red,0,1.86,0);
      const butter=rbox(g,2.34,1.18,1.73,.24,gold,2.78,.91,0);butter.visible=false;
      label(stick,'la poignée',0,1.86,0);label(butter,'le beurre',0,0,0,false);
      return async play=>{
        butter.visible=false;
        await play('On agite la crème longtemps.','la poignée',3.3,k=>stick.position.y=3.74-.65*(1-Math.cos(10*Math.PI*k)),lin);
        butter.visible=true;
        await play('On rassemble les grains de beurre.','le beurre',1.77,k=>butter.scale.setScalar(Math.max(.01,k)));
      };
    }}
 });
