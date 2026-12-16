import { ConeGeometry } from 'three';
import { grp, box, cylY, cylZ, rbox, add, freeze, rail } from '../kit/geo.js';
import { discovery, room, oval, ring, sides, ink, blue, red, cream, wood, gold, green } from '../kit/discovery.js';
import { pilot } from '../kit/pilot.js';
import { tone } from '../kit/audio.js';
import { lin } from '../kit/tween.js';

const mint=0x40bda5,white=0xfff9ec,brown=0xad5426,pink=0xff98a5;
function clinic(g,ctx){
  room(g,0xb4e8e2,mint);
  for(const s of sides){
    const cabinet=grp(g,s*12,0,-8);
    rbox(cabinet,5,3.8,2.4,.19,white,0,1.9,0);
    for(let i=0;i<3;i++){
      rbox(cabinet,4.6,1.04,.22,.11,mint,0,.7+1.18*i,1.23);
      box(cabinet,1.1,.14,.16,ink,0,.79+1.18*i,1.41);
    }
    const bag=grp(cabinet,0,3.84,0);
    rbox(bag,2.7,1.67,1.17,.25,blue,0,.84,0);
    rail(bag,[[-.56,1.61,0],[-.56,2,0],[.56,2,0],[.56,1.61,0]],.12,ink);
    box(bag,.31,1.06,.08,white,0,.84,.59);box(bag,1.04,.31,.08,white,0,.84,.6);
  }
  rbox(g,4.7,2.58,2.56,.23,mint,0,1.3,-7);
  rbox(g,5,.24,2.82,.11,white,0,2.63,-7);
  pilot(g,ctx.onUpdate,0,2.75,-7,2.35,'medic','listen');
  for(let i=0;i<7;i++){
    const paw=grp(g,.48*Math.cos(i*Math.PI),.05,-4+i*2.35);
    oval(paw,blue,0,0,.19,.4,.04,.32);
    for(let j=-1;j<=1;j++)oval(paw,blue,j*.36,0,-.3+.14*j*j,.13,.04,.17);
  }
}
function table(g,color){
  const t=grp(g);
  for(const x of [-3,3])for(const s of sides){
    cylY(t,.18,1.51,ink,x,.74,s*1.72);
    cylZ(t,.27,.25,ink,x,.28,s*1.72);
  }
  rbox(t,7.8,.42,4.98,.2,white,0,1.6,0);
  rbox(t,7.42,.19,4.63,.085,color,0,1.88,0);
  freeze(t);
}
function face(g,kind){
  const dog=kind==='dog',cat=kind==='cat',coat=dog?0xdc8745:cat?0xff9634:white;
  const head=grp(g,0,2.69,.29);
  oval(head,coat,0,0,0,1.43,1.27,1.19);
  for(const s of sides){
    if(dog){
      oval(head,brown,1.31*s,.06,0,.49,1.21,.66).rotation.z=s*.31;
      if(s===1)oval(head,brown,.53,.27,.81,.62,.75,.36);
    }else if(cat){
      for(const inset of [false,true]){
        const cone=add(head,new ConeGeometry(inset?.4:.69,inset?.78:1.41,12),inset?pink:coat,s*.92,1.02,inset?.36:0);
        cone.rotation.z=-s*.32;
      }
      for(let j=0;j<2;j++)oval(head,brown,1.08*s,.14-j*.38,.7,.27,.09,.13).rotation.z=s*.21;
      for(let j=-1;j<=1;j++)rail(head,[[.43*s,-.41,1.23],[1.68*s,-.41+j*.3,1.35]],.025,ink);
    }else{
      oval(head,white,s*.62,1.39,0,.46,1.29,.37).rotation.z=-s*.23;
      oval(head,pink,s*.65,1.54,.18,.27,.96,.23).rotation.z=-s*.23;
    }
    oval(head,ink,s*.52,.14,1.08,.18,.24,.14);
    oval(head,white,s*.52+.04,.21,1.2,.054,.072,.036);
    oval(head,white,s*.25,-.36,1.08,.46,.39,.33);
    oval(g,coat,s*.87,.69,-.38,.54,.67,.87);
    oval(g,coat,s*.56,.76,.53,.38,.77,.42);
    oval(g,white,s*.56,.29,.88,.44,.28,.59);
  }
  if(dog)oval(head,pink,0,-.68,1.17,.22,.32,.13);
  oval(head,dog?ink:pink,0,-.24,1.38,.23,.15,.13);
  oval(g,coat,0,1.19,-.25,1.11,1.32,1);
  oval(g,white,0,1.15,.42,.71,.99,.43);
  ring(g,red,0,1.83,-.12,1,.114).rotation.x=Math.PI/2;
  cylZ(g,.21,.1,gold,0,1.68,.96);
  freeze(head);
  return head;
}

export default discovery('veterinaire','Chez le vétérinaire','Bienvenue à la clinique ! Découvre comment on prend soin des animaux.',
  ['#ffd89c','#efbe8f','#cd9873'],clinic,{
    chien:{name:'Le chiot',verb:'Écouter',at:[-7,-3.6],height:6,width:12,
      use:'Le vétérinaire écoute le cœur du chiot.',
      how:'Le stéthoscope permet d’entendre les battements du cœur à travers la poitrine.',
      model(g,label,ctx){
        table(g,blue);
        const pup=grp(g,0,1.98,0);
        const head=face(pup,'dog');
        const tail=grp(pup,-.81,.68,-.46);
        oval(tail,brown,-.66,.47,0,.89,.26,.25).rotation.z=-.66;
        oval(tail,white,-1.23,.91,0,.36,.25,.26);
        ctx.onUpdate((dt,t)=>tail.rotation.y=.6*Math.sin(t*7));
        const scope=grp(g,2.4,3.8,1.47);
        cylZ(scope,.43,.27,ink,0,0,0);cylZ(scope,.33,.31,0xc0e0ec,0,0,0);
        rail(scope,[[0,0,.15],[0,-.81,.3],[.58,-1.1,.55],[1.41,-.92,.56],[1.62,.45,.5]],.106,mint);
        for(const s of sides){
          rail(scope,[[1.62,.45,.5],[1.62+s*.59,.97,.5],[1.62+s*.48,1.56,.5]],.074,ink);
          oval(scope,mint,1.62+s*.48,1.56,.5,.16,.17,.14);
        }
        const heart=grp(g,-2.61,4.46,0);
        for(const s of sides)oval(heart,red,s*.31,0,0,.48,.8,.29).rotation.z=-s*.53;
        heart.visible=false;
        label(scope,'le stéthoscope',1.62,.45,.5);label(pup,'la poitrine',0,1.28,1);
        return async play=>{
          await play('On pose le stéthoscope sur la poitrine.','le stéthoscope',1.65,k=>{
            scope.position.set(2.4-1.96*k,3.8-.49*k,1.47-.43*k);head.rotation.z=-.16*k;
          });
          let beat=-1;heart.visible=true;
          await play('Boum, boum ! Tu entends son cœur ?','la poitrine',3.2,k=>{
            const n=Math.floor(k*4);
            if(n!==beat && n<4){beat=n;tone(115,0,.18,'sine',.36,62);tone(90,.2,.17,'sine',.32,58);}
            heart.scale.setScalar(.78+.36*Math.abs(Math.sin(k*8*Math.PI)));
          },lin);
          heart.visible=false;
          await play('La visite est finie. Bravo, petit chiot !',null,1.3,k=>{
            scope.position.set(.44+1.96*k,3.31+.49*k,1.04+.43*k);head.rotation.z=-.16*(1-k);
          });
        };
      }},
    chat:{name:'Le chaton',verb:'Peser',at:[7,-3.6],height:6,width:13,
      use:'Peser le chaton aide à suivre sa croissance.',
      how:'Son poids fait descendre le plateau de la balance. L’aiguille se déplace.',
      model(g,label){
        rbox(g,6,2.08,4,.48,mint,0,1.09,0);
        cylZ(g,1.01,.36,ink,0,1.14,2.02,36);
        cylZ(g,.88,.42,white,0,1.14,2.05,36);
        for(let i=-4;i<=4;i++){
          const tick=grp(g,0,1.14,2.28);tick.rotation.z=i*.48;
          box(tick,.073,.19,.04,ink,0,.68,0);
        }
        for(let i=-4;i<4;i++){
          const tick=grp(g,0,1.14,2.28);tick.rotation.z=(i+.5)*.48;
          box(tick,.036,.105,.04,blue,0,.72,0);
        }
        cylZ(g,.115,.1,ink,0,1.14,2.4);
        const needle=grp(g,0,1.14,2.34);
        rbox(needle,.13,.8,.08,.04,red,0,.28,0);
        const tray=grp(g,0,2.31,0);
        rbox(tray,6.52,.4,4.58,.2,cream,0,0,0);
        const kitten=grp(g,-4.6,.1,0);
        const head=face(kitten,'cat');
        rail(kitten,[[.68,.46,-.53],[1.64,.29,-.3],[2.12,.8,0],[1.88,1.36,0]],.22,0xff9634);
        oval(kitten,white,1.88,1.36,0,.26,.32,.25);
        const paws=grp(tray);
        for(const s of sides){
          oval(paws,mint,2.26*s,.21,.33,.37,.025,.32);
          for(let j=-1;j<=1;j++)oval(paws,mint,2.26*s+j*.31,.21,-.19+.11*j*j,.118,.025,.135);
        }
        freeze(paws);
        tray.position.y=2.61;needle.rotation.z=1.6;
        label(tray,'le plateau',2.45,.15,1);label(needle,'l’aiguille',0,.49,0);
        return async play=>{
          tray.position.y=2.61;needle.rotation.z=1.6;
          await play('Le chaton saute sur la balance.','le plateau',1.55,k=>{
            kitten.position.set(-4.6*(1-k),.1+2.7*k+1.98*Math.sin(k*Math.PI),0);
          });
          await play('Le plateau descend. Regarde l’aiguille !','l’aiguille',2.2,k=>{
            tray.position.y=2.61-.3*k;kitten.position.y=2.8-.3*k;
            needle.rotation.z=1.6-2.5*k-.44*Math.sin(k*4*Math.PI)*(1-k);
            head.rotation.z=.19*Math.sin(Math.PI*k);
          });
        };
      }},
    lapin:{name:'Le lapin',verb:'Soigner',at:[-7,5.5],height:7,width:12,
      use:'Le vétérinaire protège la patte du lapin avec un bandage.',
      how:'Le lapin reste tranquillement sur la table pendant les soins.',
      model(g,label){
        table(g,mint);
        const bunny=grp(g,0,1.98,0);
        const head=face(bunny,'rabbit');
        oval(bunny,white,-1.16,.65,-.88,.5,.47,.53);
        const bandages=Array.from({length:5},(_,i)=>cylY(bunny,.448,.17,i%2?blue:0x4ab7f7,.56,.45+i*.14,.55));
        bandages.forEach(o=>o.visible=false);
        const roll=ring(bunny,blue,2.3,.46,.91,.39,.19);
        label(bunny,'la patte',.55,.25,1.32);label(roll,'le bandage');
        return async play=>{
          bandages.forEach(o=>o.visible=false);
          await play('Voici la patte du lapin.','la patte',1.5,k=>head.rotation.z=.18*k);
          await play('Le vétérinaire pose le bandage.','le bandage',3.3,k=>{
            bandages.forEach((o,i)=>o.visible=i<5*k);
            roll.position.set(2.3-1.39*Math.sin(Math.PI*k),.46+.76*Math.sin(Math.PI*k),1.37);
            roll.rotation.z=4*k;head.rotation.z=.18*(1-k);
          });
        };
      }},
    perroquet:{name:'Le perroquet',verb:'Observer',at:[7,5.5],height:6,width:12,
      use:'Le vétérinaire observe les deux ailes du perroquet.',
      how:'Les longues plumes des ailes aident le perroquet à voler.',
      model(g,label){
        cylY(g,2.17,.36,mint,0,.24,0,32);cylY(g,.21,2.27,wood,0,1.43,0);
        rbox(g,5.2,.45,.46,.22,wood,0,2.52,0);
        const bird=grp(g,0,2.85,0);
        for(let i=-1;i<=1;i++)oval(bird,blue,i*.32,-.03,-.87,.31,1.58,.29).rotation.x=.47;
        oval(bird,green,0,1.42,0,1.08,1.46,1);
        oval(bird,gold,0,1.23,.47,.94,1.24,.69);
        oval(bird,green,0,2.74,.04,1.12,1.13,1.04);
        oval(bird,ink,0,2.39,1.02,.52,.61,.48);
        oval(bird,0xff9727,0,2.68,1.07,.58,.37,.45);
        const wings=sides.map(s=>{
          oval(bird,cream,.52*s,2.9,.78,.46,.48,.29);
          oval(bird,ink,.52*s,2.94,1.01,.22,.28,.14);
          oval(bird,white,.52*s+.06,3.03,1.12,.07,.07,.04);
          for(const j of [-1,0,1])oval(bird,0xff9727,s*.48+.15*j,-.05,.14,.09,.13,.35);
          const wing=grp(bird,s*.88,2,0);
          for(let i=0;i<5;i++){
            const feather=grp(wing);feather.rotation.z=s*(-.21+i*.18);
            oval(feather,i%2?blue:mint,0,-1.63,0,.33,1.46-i*.12,.21);
            oval(feather,gold,0,-1.13,.14,.29,.69,.19);
          }
          oval(wing,green,0,-.49,0,.58,.96,.46);freeze(wing);
          wing.rotation.z=.26*s;return wing;
        });
        label(wings[0],'les plumes',0,-1.78,0);label(wings[1],'l’aile',0,-.7,0);
        const open=k=>wings.forEach((w,i)=>w.rotation.z=sides[i]*(.26+1.38*k));
        return async play=>{
          await play('Le perroquet déploie ses ailes.','l’aile',1.6,open);
          await play('Ses plumes bougent ensemble !','les plumes',2.4,k=>open(.89+.11*Math.cos(6*Math.PI*k)),lin);
          await play('Il replie ses ailes.','l’aile',1.4,k=>open(1-k));
        };
      }}
  });
