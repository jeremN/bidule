import { grp, box, cylY, cylZ, rbox, freeze, rail } from '../kit/geo.js';
import { discovery, oval, sides, ink, blue, red, cream, gold } from '../kit/discovery.js';
import { pilot } from '../kit/pilot.js';
import { tone } from '../kit/audio.js';
import { lin } from '../kit/tween.js';
import { interior, sticker, mint, white, cart } from './interiors.js';

function bear(g){
  const fur=0xca7034;
  oval(g,fur,0,1.35,0,1.11,1.3,.87);
  oval(g,cream,0,1.2,.57,.79,.9,.36);
  oval(g,fur,0,3.38,0,1.58,1.34,1.24);
  oval(g,cream,0,3,1,.8,.58,.43);
  oval(g,ink,0,3.2,1.41,.27,.18,.12);
  for(const s of sides){
    oval(g,fur,s*1.14,4.35,0,.62,.65,.38);
    oval(g,cream,s*1.14,4.35,.2,.39,.42,.22);
    oval(g,ink,s*.63,3.58,1.14,.16,.22,.11);
    oval(g,white,s*.63+.04,3.66,1.24,.05,.06,.04);
    oval(g,0xff937d,s*.98,3.18,.97,.26,.14,.08);
    rail(g,[[0,3.12,1.43],[0,2.9,1.43],[s*.21,2.84,1.39],[s*.35,2.95,1.39]],.037,ink);
    oval(g,fur,s*1.19,1.46,0,.46,.91,.49).rotation.z=s*.48;
    oval(g,fur,s*.89,.55,.69,.66,.68,.59);
    oval(g,cream,s*.89,.5,1.14,.41,.42,.18);
    oval(g,red,s*.35,2.22,1,.39,.29,.21).rotation.z=s*.25;
  }
  oval(g,red,0,2.22,1.17,.23,.23,.16);
}
function ward(g){
  interior(g,false);
  for(const s of sides){
    const bench=grp(g,s*13.6,0,1);
    bench.rotation.y=-s*Math.PI/2;
    for(let i=-1;i<=1;i++){
      rbox(bench,2.4,.48,2,.22,blue,2.48*i,1.23,0);
      rbox(bench,2.4,2.34,.49,.21,mint,2.48*i,2.41,-.89);
      cylY(bench,.24,1,ink,2.48*i,.5,0);
    }
  }
}
export default discovery('hopital','L’hôpital','Doudou arrive à l’hôpital. Accompagne-le de l’accueil à sa chambre.',
 ['#c5eff5','#81d2df','#44adb5'],ward,{
  accueil:{name:'L’accueil',verb:'Sonner',at:[-7,6.4],height:5,width:12,
    use:'À l’accueil, on nous montre le chemin.',how:'Quand Doudou sonne, le piaf lui indique la salle avec le cœur.',
    icon:sticker('<path fill="#ffc028" d="M24 55Q24 22 60 22T96 55Z"/><path fill="none" d="M60 22V10M50 10H70"/><rect x="16" y="55" width="88" height="13" rx="6" fill="#3095ee"/>'),
    model(g,label,ctx){
      const desk=grp(g);
      rbox(desk,8.5,2.65,3,.43,mint,0,1.36,0);
      rbox(desk,8.9,.26,3.35,.12,white,0,2.75,0);
      cylZ(desk,1,.16,blue,0,1.38,1.5);
      cylZ(desk,.14,.13,white,0,1.84,1.56);
      box(desk,.26,.77,.13,white,0,1.15,1.56);
      cylY(desk,1.32,.29,ink,-1.88,3,0);
      oval(desk,gold,-1.88,3.18,0,1.16,.89,1.16);
      freeze(desk);
      pilot(g,ctx.onUpdate,1.86,2.88,-.25,2.45,'medic','point');
      const button=grp(g,-1.88,4,0);
      cylY(button,.1,.42,ink,0,.2,0);
      cylY(button,.42,.16,red,0,.46,0);
      const sign=grp(g,-1.88,5.5,0);
      for(const s of sides)oval(sign,red,.35*s,0,0,.61,1,.34).rotation.z=-s*.64;
      sign.visible=false;
      label(g,'la sonnette',-1.88,4,0);
      return async play=>{
        sign.visible=false;
        await play('Doudou appelle à l’accueil.','la sonnette',.8,k=>button.position.y=4-.31*Math.sin(Math.PI*k));
        tone(910,0,1,'sine',.13);sign.visible=true;
        await play('Bonjour ! Cherche le cœur rouge.',null,1.4,k=>sign.scale.setScalar(Math.min(1,k*3)));
      };
    }},
  coeur:{name:'Le cœur',verb:'Écouter',at:[-7,-4.1],height:6.5,width:12,
    use:'Le médecin écoute le cœur de Doudou.',how:'Le stéthoscope permet d’entendre les battements du cœur.',
    icon:sticker('<path fill="#ff4949" d="M60 71Q5 37 25 15Q42 -1 60 20Q78 -1 95 15Q115 37 60 71Z"/><path fill="none" stroke="white" d="M31 36H47L53 27L62 50L69 36H89"/>'),
    model(g,label,ctx){
      const table=grp(g);
      rbox(table,8,1.41,3.7,.32,blue,0,.72,0);
      rbox(table,8.2,.34,3.9,.16,white,0,1.52,0);
      const toy=grp(table,-1.65,1.69,0);bear(toy);
      rbox(table,3.51,2.62,.45,.2,ink,2,5.68,-1.14);
      freeze(table);
      pilot(g,ctx.onUpdate,2,1.7,.14,2.75,'medic','listen');
      const heart=grp(g,2,5.68,-.79);
      for(const s of sides)oval(heart,red,.35*s,0,0,.57,.93,.29).rotation.z=-s*.64;
      const scope=grp(g,1,3,1);
      cylZ(scope,.49,.31,ink,0,0,0);cylZ(scope,.34,.36,white,0,0,0);
      const tube=grp(g,1,3,1);
      rail(tube,[[0,0,0],[.45,-.66,0],[1,-.71,0],[1.3,-.24,0],[1.3,.52,0]],.085,blue);
      freeze(tube);
      label(scope,'le stéthoscope',0,0,0,false);label(heart,'le cœur');
      function move(k){
        scope.position.x=tube.position.x=1-2.27*k;
        tube.scale.x=1+2.27*k/1.3;
      }
      return async play=>{
        await play('Le médecin pose le stéthoscope.','le stéthoscope',1.45,move);
        for(let i=0;i<3;i++){
          tone(119,i,.18,'sine',.38,53);tone(99,i+.25,.17,'sine',.32,54);
        }
        await play('Boum boum ! Le cœur bat.','le cœur',3,k=>{
          const pulse=Math.min((k*3%1)*4,2);
          heart.scale.setScalar(1+.26*Math.sin(pulse*Math.PI)**2);
        },lin);
        await play('Merci, Doudou !',null,1,k=>move(1-k));
      };
    }},
  lit:{name:'Le lit',verb:'Monter',at:[7,-4.1],height:6,width:13,
    use:'Le lit de la chambre monte et descend.',how:'Le personnel peut régler la hauteur du lit pour s’occuper de Doudou.',
    icon:sticker('<path fill="#37c7b5" d="M11 18H20V44H99V30H108V66H99V55H20V66H11Z"/><rect x="21" y="29" width="32" height="15" rx="7" fill="white"/><path fill="#64c8fe" d="M53 44V23H85Q99 23 99 44Z"/>'),
    model(g,label){
      cart(g,8,4);
      const lift=grp(g,0,1,0),bed=grp(g,0,2,0);
      rbox(lift,3.7,1,2.6,.15,ink,0,.5,0);
      rbox(bed,8.8,.51,4.7,.21,mint,0,0,0);
      rbox(bed,8.52,.68,4.41,.32,white,0,.55,0);
      for(const s of sides){
        rbox(bed,.47,2.43,4.8,.22,mint,4.3*s,1.03,0);
        rbox(bed,.52,.33,2.9,.14,white,4.3*s,1.79,0);
      }
      rbox(bed,2.85,.94,3.9,.42,cream,-2.62,1.22,0);
      const toy=grp(bed,.65,1.1,0);
      toy.rotation.z=1.02;toy.scale.setScalar(.85);bear(toy);
      rbox(bed,5.11,1.52,4.42,.51,blue,1.47,1.46,0);
      rbox(bed,.67,1.61,4.47,.24,0x87eafa,-.93,1.48,0);
      for(let j=0;j<4;j++)for(let i=-1;i<=1;i++)oval(bed,white,.1+j*1.04,2.22,i*1.25,.25,.04,.25);
      freeze(bed);
      label(bed,'le matelas',2,.49,2.16);label(g,'les roues',-3.4,.42,1.54,false);
      function raise(k){lift.scale.y=1+2*k;bed.position.y=2+2*k}
      return async play=>{
        await play('Le matelas monte doucement.','le matelas',1.9,raise);
        await play('Les roues restent au sol.','les roues',2.2,k=>raise(1-k));
      };
    }},
  repas:{name:'Le repas',verb:'Découvrir',at:[7,6.4],height:5,width:12,
    use:'Le chariot apporte le repas dans la chambre.',how:'Une cloche couvre le plat pour le garder au chaud.',
    icon:sticker('<path fill="#78c9fa" d="M20 53Q25 19 60 19T100 53Z"/><circle fill="#ffc126" cx="60" cy="14" r="7"/><path fill="white" d="M10 53H110L95 66H25Z"/>'),
    model(g,label){
      cart(g,7,4.4);
      const tray=grp(g);
      for(const s of sides)for(const t of sides)cylY(tray,.16,1.71,ink,3*s,2,1.8*t);
      rbox(tray,7.3,.31,4.77,.14,mint,0,2.82,0);
      cylY(tray,2,.33,white,0,3.1,0);
      for(let i=-1;i<=1;i++)oval(tray,gold,i*.65,3.43,0,.37,.31,.89);
      for(const s of sides)oval(tray,red,s*1.26,3.46,.4,.36,.33,.32);
      cylY(tray,.49,1.16,blue,2.83,3.55,-.77);
      cylY(tray,.42,.08,0x81dffa,2.83,4.11,-.77);
      freeze(tray);
      const lid=grp(g,0,3.28,0);
      for(let i=0;i<=12;i++)cylY(lid,2.07*Math.sqrt(1-(i/13)**2),.16,0x8ddafd,0,i*.13,0,36);
      oval(lid,gold,0,1.86,0,.42,.32,.42);freeze(lid);
      label(lid,'la cloche',0,1.8,0);label(g,'l’assiette',0,3.23,1.55,false);
      return async play=>{
        await play('On soulève la cloche.','la cloche',1.6,k=>lid.position.y=3.28+2.27*k);
        await play('Des pommes de terre et des tomates !','l’assiette',2,k=>lid.position.y=5.55-2.27*Math.max(0,2*k-1));
      };
    }}
 });
