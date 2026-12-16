import { train } from './workshop-extras.js';
import { Color } from 'three';
import { grp, box, cylZ, cylY, rbox, std, freeze } from '../kit/geo.js';
import { discovery, room, oval, sides, ink, blue, red, cream, gold, green } from '../kit/discovery.js';
import { tone } from '../kit/audio.js';
import { pilot } from '../kit/pilot.js';

function belt(g){
  rbox(g,10,.56,4,.2,ink,0,1.1,0);
  for(let i=-9;i<=9;i++)cylZ(g,.21,4.12,0xa9bbc9,i*.5,1.34,0);
  for(const s of sides){
    box(g,10,.38,.16,gold,0,1.2,s*2.08);
    for(const x of [-4,4]) box(g,.45,1,.48,blue,x,.5,s*1.6);
  }
  for(const s of sides){
    for(let i=-9;i<=9;i++)cylZ(g,.092,.08,ink,i*.5,1.24,s*2.18);
    rbox(g,1.4,.74,.36,.1,blue,3.8,.89,s*2.23);
    for(const j of sides)cylZ(g,.19,.16,j>0?green:red,3.8+j*.32,.92,s*2.44);
  }
  freeze(g);
}
function car(g,paint){
  const body=grp(g,0,1.55,0);
  rbox(body,5.4,1.18,2.38,.49,paint,0,1,0);
  rbox(body,2.94,1.5,2.04,.61,paint,-.26,1.78,0);
  rbox(body,2.62,1.06,2.11,.32,0x70d7f4,-.23,1.89,0);
  rbox(body,.74,.72,1.87,.22,0x70d7f4,1,1.85,0);
  rbox(body,5.55,.29,2.31,.1,cream,0,.68,0);
  box(body,.16,1.12,2.15,paint,-.44,1.91,0);
  for(const s of sides){
    oval(body,gold,2.62,1.22,s*.71,.16,.26,.26);
    for(const x of [-1.66,1.66])cylZ(body,.15,.41,ink,x,.74,s*1.2);
  }
  // Chrome grille, racing stripes and door hardware follow the paint carriage.
  rbox(body,.14,.42,1.04,.06,ink,2.68,1.08,0);
  for(let i=-3;i<=3;i++)box(body,.06,.33,.041,cream,2.76,1.08,i*.13);
  for(const s of sides){
    box(body,1.13,.027,.17,cream,1.85,1.592,s*.22);
    box(body,1.75,.026,.17,cream,-.26,2.535,s*.22);
    oval(body,red,-2.62,1.11,s*.72,.16,.2,.24);
    rbox(body,.34,.12,.08,.04,cream,-.16,1.32,s*1.19);
    oval(body,paint,.86,1.72,s*1.17,.23,.15,.23);
    oval(body,ink,.73,1.72,s*1.21,.1,.11,.15);
    cylZ(body,.43,.045,cream,0,.98,s*1.2);
    box(body,.11,.59,.05,blue,0,.98,s*1.23).rotation.z=-.42;
  }
  freeze(body);
  const wheels=[];
  for(const s of sides)for(const x of [-1.66,1.66]){
    const wheel=grp(body,x,.74,s*1.22);
    cylZ(wheel,.74,.42,ink,0,0,0,26);cylZ(wheel,.47,.45,cream,0,0,0,22);cylZ(wheel,.28,.5,gold,0,0,0,14);
    for(let i=0;i<18;i++){
      const lug=grp(wheel);lug.rotation.z=i*Math.PI/9;
      box(lug,.122,.059,.43,0x35455e,0,.744,0);
      if(i%3===0)cylZ(lug,.062,.07,ink,0,.369,.23*s);
    }
    cylZ(wheel,.13,.54,blue,0,0,0);
    freeze(wheel);
    wheels.push({wheel,s});
  }
  return wheels;
}
function present(g,x,y,z,color){
  rbox(g,2,1.72,2,.12,color,x,y+.86,z);
  rbox(g,2.16,.41,2.16,.08,color,x,y+1.6,z);
  box(g,.36,1.84,2.19,red,x,y+.92,z);
  box(g,2.19,1.84,.36,red,x,y+.92,z);
  for(const s of sides)oval(g,red,x+s*.32,y+2,z,.49,.21,.23).rotation.z=s*.43;
}
export default discovery('jouets','La fabrique de jouets','De la première roue au paquet cadeau, prépare une petite voiture !',
  ['#8ad6ec','#66a6cf','#4386ba'],(g,ctx)=>{
    room(g,0x7fbbd4,blue);
    for(const s of sides){
      for(let i=0;i<2;i++)present(g,s*(12+2*i),0,6,i%2?green:gold);
      for(const z of [-8,-1,3])present(g,s*14,0,z,blue);
    }
    const desk=grp(g,0,0,-6);
    rbox(desk,3,1.5,2,.2,blue,0,.75,0);
    pilot(desk,ctx.onUpdate,0,1.5,0,2,'pilot','wave');
  },{
    roues:{name:'Les roues',verb:'Assembler',at:[-7,-3],height:4.7,width:13,
      use:'Avec quatre roues, la petite voiture peut rouler.',how:'La machine place chaque roue sur une petite barre appelée axe.',
      model(g,label){
        belt(g);const vehicle=grp(g);const wheels=car(vehicle,red);
        for(const {wheel,s} of wheels)wheel.position.z=s*3.25;
        label(wheels[3].wheel,'la roue',0,0,.23);
        wheels.forEach(({wheel,s},i)=>label(wheel,String(i+1),0,.36,s*.22,false));
        return async play=>{
          for(const {wheel,s} of wheels)wheel.position.z=s*3.25;
          for(const [i,{wheel,s}] of wheels.entries()){
            await play(['Une roue…','Deux roues…','Trois roues…','Et quatre roues !'][i],String(i+1),1.2,k=>{
              wheel.position.z=s*(3.25-2.03*k);
              wheel.rotation.z=k*Math.PI*2;
            });
            tone(410+i*80,0,.12,'sine',.06,520+i*80);
          }
          await play('Clic ! Et maintenant, ça roule !',null,2,k=>{
            vehicle.position.x=-1.38*Math.sin(k*2*Math.PI);
            wheels.forEach(({wheel})=>wheel.rotation.z=-vehicle.position.x/.74);
          });
        };
      }},
    robot:{name:'Le robot',verb:'Peindre',at:[7,-3],height:7,width:13,
      use:'Ce robot donne sa couleur au jouet.',how:'Son bras déplace un petit pistolet qui pulvérise la peinture.',
      model(g,label){
        belt(g);const paint=std(red,.36,.15);car(g,paint);
        for(const x of [-4,4])box(g,.43,6,.47,blue,x,3,-1.7);
        box(g,8.5,.52,.62,ink,0,6,-1.7);
        const arm=grp(g,-3,6,0);
        rbox(arm,1,.86,2.6,.18,gold,0,0,-.8);cylY(arm,.29,1,ink,0,-.61,0);
        for(const x of [-4,4]){
          rbox(g,.96,1.52,.88,.14,gold,x,5.63,-1.7);
          for(let j=0;j<4;j++)box(g,.65,.085,.07,ink,x,5.16+j*.19,-1.24);
        }
        cylY(arm,.48,.34,blue,0,.5,0);
        cylY(arm,.41,.24,gold,0,-.97,0);
        for(let i=-1;i<=1;i++)cylY(arm,.079,.18,ink,i*.24,-1.15,0);
        const spray=Array.from({length:18},(_,i)=>oval(arm,blue,.84*Math.cos(i*2.4),-1.6,.74*Math.sin(i*2.4),.065,.13,.065));
        const set=k=>spray.forEach((d,i)=>{d.position.y=-1.1-(i/18+k*6)%1;d.visible=k>0&&k<1;});
        set(0);label(arm,'la buse',0,-1,0);
        return async play=>{
          await play('Le robot passe au-dessus du toit.','la buse',1.5,k=>{arm.position.x=-3+3*k;paint.color.setHex(red);});
          await play('Pschitt ! La voiture devient bleue.','la buse',2.8,k=>{
            arm.position.x=2.86*Math.sin(2*Math.PI*k);set(k);
            paint.color.setHex(red).lerp(blueColor,k);
          });
        };
      }},
    cadeau:{name:'Le cadeau',verb:'Emballer',at:[-5,5.5],height:5,width:10.4,elevation:.93,
      use:'La boîte protège le jouet pendant son voyage.',how:'On ferme le couvercle puis on ajoute un ruban et un joli nœud.',
      model(g,label){
        belt(g);
        // The wheel contact plane is 1.55 units above the model origin.
        const restingY=1.55*(1-.43);
        const toy=grp(g,-3.42,restingY,0);
        toy.scale.setScalar(.43);
        const wheels=car(toy,blue);
        const pack=grp(g,.8,1.56,0);
        const base=grp(pack);
        rbox(base,3.54,.18,2.4,.065,gold,0,.09,0);
        for(const s of sides){
          box(base,3.54,1.53,.1,gold,0,.82,s*1.17);
          box(base,.1,1.53,2.3,gold,s*1.72,.82,0);
        }
        freeze(base);
        const lid=grp(pack);
        rbox(lid,3.72,.38,2.58,.1,gold,0,1.71,0);
        const bow=grp(pack);
        box(bow,.4,1.95,2.61,red,0,.98,0);
        box(bow,3.75,1.95,.36,red,0,.98,0);
        for(const s of sides)oval(bow,red,s*.39,2.1,0,.55,.21,.23).rotation.z=s*.43;
        freeze(bow);
        lid.visible=bow.visible=false;
        label(base,'la boîte',1.5,1.42,1.15);
        label(bow,'le ruban',0,2,0,false);
        return async play=>{
          lid.visible=bow.visible=false;
          await play('On soulève la petite voiture bleue.','la boîte',1.7,k=>{
            toy.position.set(-3.42+4.22*Math.max(0,2*k-1),restingY+2.34*Math.min(1,2*k),0);
            wheels.forEach(({wheel})=>wheel.rotation.z=-2*k);
          });
          await play('Elle descend dans la boîte.','la boîte',1.25,k=>toy.position.y=restingY+2.34-2.15*k);
          lid.visible=true;
          await play('On pose le couvercle.','la boîte',1.2,k=>lid.position.y=2.2*(1-k));
          bow.visible=true;
          await play('Et un joli ruban pour finir !','le ruban',1.15,k=>bow.scale.setScalar(.01+.99*k));
        };
      }},
    train:train
  });
const blueColor=new Color(blue);
