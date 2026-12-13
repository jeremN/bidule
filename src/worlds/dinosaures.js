import * as THREE from 'three';
import { grp, cylY, box, add, freeze, rod, ICO, rail } from '../kit/geo.js';
import { V3 } from '../kit/util.js';
import { discovery, oval, sides, ink, green, cream, wood, gold } from '../kit/discovery.js';

function palm(g,x,z,h){
  const tree=grp(g,x,0,z);tree.scale.setScalar(h);
  for(let i=0;i<6;i++)cylY(tree,.28-.018*i,.55,wood,0,.26+i*.5,0,9);
  for(let i=0;i<9;i++){
    const leaf=grp(tree,0,3,0);leaf.rotation.y=i*2.4;
    oval(leaf,i%2?green:0x199956,.77,0,0,1.08,.14,.36).rotation.z=i%2?.28:-.36;
  }
}
function dinosaur(g,color){
  oval(g,color,0,1.45,0,1.84,1.19,1);
  oval(g,0xffdb79,.28,1.16,0,1.5,.87,.96);
  for(const s of sides)for(const x of [-1,.87]){
    oval(g,color,x,.78,s*.62,.54,.88,.48);
    oval(g,color,x+.06,.23,s*.62,.62,.28,.52);
    for(let i=-1;i<=1;i++)oval(g,cream,x+.55,.16,s*.62+i*.21,.13,.14,.12);
  }
  for(let i=0;i<12;i++){
    const r=.71-i*.053;
    oval(g,color,-1.34-i*.22,1.48-.65*Math.sin(i*.27),0,r+.12,r,r);
  }
  for(let i=0;i<6;i++)oval(g,0x21916c,-1.54+i*.52,1.93+.68*Math.sin(i*.56),0,.22,.33,.15);
  const neck=grp(g,1.07,1.79,0);
  oval(neck,color,.33,1.38,0,.64,2,.61).rotation.z=-.22;
  const head=grp(neck,.68,3,0);
  oval(head,color,0,0,0,1.12,.93,.92);
  oval(head,color,.76,-.28,0,.94,.61,.8);
  oval(head,0xffdb79,.78,-.59,0,.85,.36,.78);
  for(const s of sides){
    oval(head,cream,.28,.18,s*.79,.35,.42,.18);
    oval(head,ink,.38,.18,s*.92,.205,.28,.095);
    oval(head,0xffffff,.45,.28,s,.071,.085,.045);
    oval(head,ink,1.46,-.085,.34*s,.084,.085,.083);
    rail(head,[[.68,-.38,.8*s],[.95,-.5,.78*s],[1.38,-.46,.57*s]],.03,ink);
    for(let i=0;i<3;i++)oval(neck,0x218e63,.2+i*.13,.68+i*.6,.603*s,.17,.22,.05);
  }
  freeze(head);
  return {neck,head};
}
function landscape(g){
  for(const [x,z,h] of [[-13,-8,1.7],[13,-7,1.5],[-13,3,1],[13,4,1],[-8,9,.69],[9,9,.78]])palm(g,x,z,h);
  add(g,new THREE.CylinderGeometry(1.35,4,5.6,10),0x935438,0,2.8,-8);
  add(g,new THREE.CylinderGeometry(1.35,1.91,1.1,10),0xf0642f,0,5.13,-8);
  cylY(g,1.16,.2,gold,0,5.72,-8);
  for(let i=0;i<42;i++){
    const a=6.28*i/42;
    add(g,ICO,i%3?0x388b4f:0x839043,14*Math.cos(a),.2,10*Math.sin(a)).scale.set(1,.54+i%3*.25,1);
  }
}

export default discovery('dinosaures','Les dinosaures','Bienvenue dans la vallée des dinosaures ! Qui se cache dans l’œuf ?',
  ['#cbde72','#80bd53','#53964c'],landscape,{
  diplodocus:{name:'Le diplodocus',verb:'Nourrir',at:[-8,-3],height:6,width:13,
    use:'Ce grand dinosaure mangeait des plantes.',how:'Son long cou lui permettait de chercher les feuilles loin de ses pattes.',
    model(g,label){
      const {neck,head}=dinosaur(g,0x82c933);
      const bush=grp(g,4.1,1.55,0);
      cylY(g,.19,1.74,wood,4.1,.87,0);
      for(let i=0;i<9;i++)oval(bush,i%2?green:0x248849,0,.13*i,0,1.04,.23,.47).rotation.y=i*2.4;
      label(neck,'le cou',.3,1.1,.6);label(bush,'les feuilles');
      return async play=>{
        bush.scale.setScalar(1);
        await play('Il penche son long cou vers les feuilles.','le cou',1.8,k=>neck.rotation.z=-1.05*k);
        await play('Croc, croc ! Il les attrape avec ses dents.','les feuilles',1.8,k=>{
          bush.scale.setScalar(1-.7*k);head.rotation.z=.19*Math.sin(6*Math.PI*k);
        });
        await play('Et il relève la tête.','le cou',1.3,k=>neck.rotation.z=-1.05*(1-k));
      };
    }},
  oeuf:{name:'L’œuf',verb:'Éclore',at:[8,-3],height:5,
    use:'Les dinosaures pondaient des œufs.',how:'Quand le bébé est prêt, il brise sa coquille pour sortir.',
    model(g,label){
      for(let i=0;i<20;i++){
        const twig=grp(g);twig.rotation.y=i*2.4;
        oval(twig,i%2?wood:0xd9a24a,2.2,.22+i%3*.17,0,.34,.23,1.34);
      }
      const egg=grp(g,0,2,0),lid=grp(egg);
      for(const s of sides){
        const half=s>0?lid:egg;
        add(half,new THREE.SphereGeometry(1.7,30,14,0,Math.PI*2,s>0?0:Math.PI/2,Math.PI/2),cream).scale.y=1.18;
        for(let i=0;i<12;i++){
          const a=i*2.4,y=.34+i%3*.55,r=1.7*Math.sqrt(1-(y/2)**2);
          oval(half,0xbf8749,r*Math.cos(a),s*y,r*Math.sin(a),.23,.19,.24);
        }
      }
      const baby=grp(g);dinosaur(baby,0xff9926);baby.scale.setScalar(.52);baby.visible=false;
      label(egg,'la coquille',0,1,1);
      return async play=>{
        lid.visible=true;lid.position.y=0;baby.visible=false;
        await play('Chut… La coquille bouge !','la coquille',1.8,k=>egg.rotation.z=.15*Math.sin(k*8*Math.PI));
        baby.visible=true;
        await play('Coucou, petit dinosaure !',null,2,k=>{
          lid.position.y=3*k;lid.visible=k<.7;baby.position.y=1.73*k;baby.scale.setScalar(.17+.37*k);
        });
      };
    }},
  fossile:{name:'Le fossile',verb:'Découvrir',at:[0,6],height:2.4,
    use:'Les fossiles sont des traces de la vie d’autrefois.',how:'Avec un pinceau, on enlève doucement le sable pour voir les os.',
    model(g,label){
      oval(g,0xbc7741,0,.12,0,5,.36,3.8);
      const bones=grp(g,0,.54,0);
      for(let i=0;i<16;i++){
        const x=-3.75+i*.4;
        oval(bones,cream,x,0,.4*Math.sin(x),.26,.19,.23);
        if(i>5&&i<13)oval(bones,cream,x,0,.3*Math.sin(x),.115,.165,1.47-.06*(i-9)**2);
      }
      oval(bones,cream,3,.14,.32,1.15,.42,.92);
      for(const s of sides){
        oval(bones,ink,3,.51,.32+s*.42,.31,.095,.23);
        for(const x of [-1.4,1])rod(bones,new V3(x,0,0),new V3(x+.57,0,s*2),.15,cream);
      }
      const sand=Array.from({length:11},(_,i)=>oval(g,0xe9a957,i*.8-4,.74,0,.77,.66,2.96-.087*(i-5)**2));
      const brush=grp(g,-4,1.35,0);
      box(brush,.65,.56,2.8,gold,0,0,0);box(brush,.56,.45,2.74,ink,0,.48,0);
      cylY(brush,.21,1.75,wood,0,1.45,0);
      label(brush,'le pinceau',0,1,0);
      return async play=>{
        sand.forEach(o=>o.visible=true);
        await play('On brosse tout doucement.','le pinceau',3.5,k=>{
          brush.position.set(-4+8.5*k,1.27,Math.sin(k*30)*.66);
          sand.forEach((o,i)=>{o.visible=i/11>=k;o.scale.y=Math.max(.02,.66*Math.min(1,(i/11-k)*9));});
        });
        await play('Regarde, on voit le squelette !',null,1,k=>brush.position.x=4.5+.6*k);
      };
    }}
});
