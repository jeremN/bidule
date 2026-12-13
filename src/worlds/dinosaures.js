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
// Sweep elliptical sections along the spine so each tail tapers to a point.
function tailOf(parent,color){
  const tail=grp(parent,-1.15,1.56,0);
  const points=[],indices=[];
  for(let i=0;i<=24;i++){
    const t=i/24,r=.74*(1-t)**1.4+.04;
    for(let j=0;j<16;j++){
      const a=j*Math.PI/8,n=i*16+j,m=i*16+(j+1)%16;
      points.push(-2.87*t,-.58*Math.sin(Math.PI*t)+r*Math.cos(a),r*Math.sin(a));
      if(i)indices.push(n-16,n,m,m,m-16,n-16);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geo.setIndex(indices);geo.computeVertexNormals();
  add(tail,geo,color);
  oval(tail,color,-2.87,0,0,.05,.05,.05);
  return tail;
}
function spike(g,x,y,z,h,tilt,lean=0){
  add(g,new THREE.ConeGeometry(h*.21,h,14),cream,x,y,z).rotation.set(lean,0,tilt);
}
function friend(g,type){
  const rex=type==='rex',tri=type==='tri';
  const [color,spot]=rex?[0xff9226,0xc84828]:tri?[0x19cdc0,0x087d87]:[0xb285ea,0x7645ba];
  const body=grp(g,0,rex?.46:0,0);
  oval(body,color,0,1.6,0,1.91,1.24,1.06);
  oval(body,cream,.21,1.22,0,1.59,.88,.99);
  const tail=tailOf(body,color);
  for(const s of sides){
    for(const x of rex?[-.55]:[-1,.99]){
      const foot=grp(g,x,0,s*.71);
      oval(foot,color,0,rex?1.52:1,0,rex?.81:.52,rex?1.1:.88,.49).rotation.z=-.22;
      oval(foot,color,-.13,.66,0,.43,.65,.41).rotation.z=-.33;
      oval(foot,color,.13,.24,0,.69,.27,.54);
      for(let j=-1;j<=1;j++)oval(foot,cream,.69,.18,j*.25,.24,.14,.13);
      freeze(foot);
    }
    for(let i=-2;i<=2;i++){
      const y=2.24-.08*i*i;
      oval(body,spot,.54*i,y,s*(.90-.042*i*i),.18,i%2?.13:.23,.095);
    }
    if(rex){
      oval(body,color,1.37,1.64,.8*s,.24,.53,.2).rotation.z=.42;
      oval(body,color,1.74,1.26,.8*s,.41,.19,.19);
      for(const j of sides)spike(body,2.01,1.14,.8*s+j*.09,.32,Math.PI);
    }
  }
  const head=grp(body,1.27,rex?2.74:tri?1.92:1.52,0);
  oval(body,color,1.15,rex?2.31:1.6,0,.88,1.07,.79).rotation.z=-.56;
  if(tri){
    const shield=grp(head,.18,.36,0);shield.rotation.z=.39;
    oval(shield,spot,0,0,0,.36,1.43,1.39);
    for(let i=-5;i<=5;i++){
      const a=i*.38,y=Math.cos(a),z=Math.sin(a);
      oval(shield,cream,0,1.24*y,1.21*z,.21,.33,.32);
      oval(shield,color,.1,1.2*y,1.16*z,.23,.31,.31);
      oval(shield,gold,.32,1.12*y,1.08*z,.066,.132,.132);
    }
    for(const s of sides)spike(head,1.26,1.04,s*.53,1.23,-.68,s*.11);
    spike(head,2.18,.38,0,.77,-.44);
  }else if(!rex){
    for(let i=-3;i<=3;i++){
      const h=1.28-.08*i*i;
      const plate=grp(body,.54*i,2.72-.052*i*i,i%2?.15:-.15);
      plate.rotation.z=-i*.22;
      for(const s of sides){
        const r=s>0?.05:.54;
        add(plate,new THREE.CylinderGeometry(r,.55-r,h/2,5),s>0?0xff9637:0xf25632,0,h*(s>0?.75:.25),0).scale.z=.45;
      }
    }
    for(const s of sides)for(const x of [-2.64,-2.19])spike(tail,x,-.58*Math.sin(-x*Math.PI/2.87)+.28,.32*s,.97,.45,.86*s);
  }
  const face=grp(head,.87,0,0);
  if(!tri&&!rex)face.scale.setScalar(.76);
  oval(face,color,0,0,0,1.03,.96,.91);
  oval(face,color,.79,-.08,0,.99,.54,.79);
  const jaw=grp(face,.04,-.48,0);
  oval(jaw,cream,.79,-.21,0,.91,.29,.69);
  oval(jaw,0x8c293d,.85,-.045,0,.79,.13,.62);
  oval(jaw,0xff7780,1.14,.024,0,.41,.102,.41);
  for(const s of sides){
    oval(face,cream,.19,.19,s*.85,.31,.37,.14);
    oval(face,ink,.25,.19,s*.954,.2,.26,.09);
    oval(face,0xffffff,.31,.28,s*1.03,.07,.07,.035);
    oval(face,ink,1.54,.12,s*.37,.086,.084,.085);
    oval(face,spot,-.29,-.16,.864*s,.18,.106,.064);
    if(rex)for(let i=0;i<5;i++){
      const z=s*(.57-.031*(i-1)**2);
      spike(face,.62+.219*i,-.467,z,.29,Math.PI);
      spike(jaw,.71+.217*i,-.02,z*.91,.2,0);
    }
  }
  freeze(jaw);freeze(tail);
  return {head,tail,jaw};
}
function dinosaur(g,color){
  oval(g,color,0,1.45,0,1.84,1.19,1);
  oval(g,0xffdb79,.28,1.16,0,1.5,.87,.96);
  for(const s of sides)for(const x of [-1,.87]){
    oval(g,color,x,.78,s*.62,.54,.88,.48);
    oval(g,color,x+.06,.23,s*.62,.62,.28,.52);
    for(let i=-1;i<=1;i++)oval(g,cream,x+.55,.16,s*.62+i*.21,.13,.14,.12);
  }
  tailOf(g,color);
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
  for(const [x,z,h] of [[-13,-8,1.7],[13,-9,1.5],[-13,3,1],[13,1,1],[-5,10,.64],[5,10,.63]])palm(g,x,z,h);
  add(g,new THREE.CylinderGeometry(1.35,4,5.6,10),0x935438,0,2.8,-9);
  add(g,new THREE.CylinderGeometry(1.35,1.91,1.1,10),0xf0642f,0,5.13,-9);
  cylY(g,1.16,.2,gold,0,5.72,-9);
  for(let i=0;i<42;i++){
    const a=6.28*i/42;
    add(g,ICO,i%3?0x388b4f:0x839043,14*Math.cos(a),.2,10*Math.sin(a)).scale.set(1,.54+i%3*.25,1);
  }
}

export default discovery('dinosaures','Les dinosaures','Bienvenue dans la vallée des dinosaures ! Qui se cache dans l’œuf ?',
  ['#cbde72','#80bd53','#53964c'],landscape,{
  diplodocus:{name:'Le diplodocus',verb:'Nourrir',at:[-9,-5.2],height:6,width:13,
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
  triceratops:{name:'Le tricératops',verb:'Compter',at:[9,-5.2],height:4.7,width:10,
    use:'Le tricératops mangeait des plantes.',how:'Sa grande collerette couvrait son cou. Combien vois-tu de cornes ?',
    model(g,label){
      const {head}=friend(g,'tri');
      label(head,'les cornes',1.25,1.47,.5);
      return async play=>{
        await play('Une petite corne sur le nez…','les cornes',1.6,k=>head.rotation.y=-1.12*k);
        await play('Et deux grandes au-dessus des yeux. Ça fait trois !','les cornes',2.4,k=>head.rotation.z=-.24*Math.sin(k*4*Math.PI));
        await play('Bravo !',null,1,k=>head.rotation.y=-1.12*(1-k));
      };
    }},
  stegosaure:{name:'Le stégosaure',verb:'Balancer',at:[-9,6.6],height:4.5,width:10,
    use:'Le stégosaure mangeait des plantes.',how:'Il avait de grandes plaques sur le dos et quatre pointes au bout de la queue.',
    model(g,label){
      const {tail,head}=friend(g,'stego');
      label(g,'les plaques',0,3.54,0);label(tail,'les pointes',-2.44,.32,.38);
      return async play=>{
        await play('Regarde les plaques sur son dos !','les plaques',1.7,k=>head.rotation.z=-.32*Math.sin(k*Math.PI));
        await play('Sa queue se balance, avec ses quatre pointes !','les pointes',3,k=>tail.rotation.y=.83*Math.sin(4*Math.PI*k));
      };
    }},
  trex:{name:'Le T. rex',verb:'Ouvrir',at:[9,6.6],height:5,width:10,
    use:'Le tyrannosaure mangeait de la viande.',how:'Il avait de tout petits bras et une grande bouche avec des dents pointues.',
    model(g,label){
      const {head,jaw}=friend(g,'rex');
      label(jaw,'les dents',1,0,.5);
      return async play=>{
        await play('Il ouvre grand la bouche…','les dents',1.6,k=>{head.rotation.z=.32*k;jaw.rotation.z=-.95*k;});
        await play('Tu vois toutes ses dents ?','les dents',1.6,k=>head.rotation.y=-.66*Math.sin(k*Math.PI));
        await play('Et il referme sa bouche !',null,1,k=>{head.rotation.z=.32*(1-k);jaw.rotation.z=-.95*(1-k);});
      };
    }},
  oeuf:{name:'L’œuf',verb:'Éclore',at:[0,-2.5],height:5,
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
  fossile:{name:'Le fossile',verb:'Découvrir',at:[0,7],height:2.4,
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
      for(let i=-6;i<=6;i++)box(brush,.63,.61,.194,i%2?gold:0xffd988,0,0,i*.21);box(brush,.56,.45,2.74,ink,0,.48,0);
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
