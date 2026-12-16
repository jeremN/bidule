import * as THREE from 'three';
import { grp, box, cylX, cylY, cylZ, rbox, add, freeze, rail, ICO } from '../kit/geo.js';
import { discovery, oval, sides, ink, blue, red, cream, wood, gold, green, ring } from '../kit/discovery.js';
import { turtle } from './turtle.js';
import { pilot } from '../kit/pilot.js';
import { lin } from '../kit/tween.js';

function fish(g,x,y,z,color){
  const f=grp(g,x,y,z);
  oval(f,color,0,0,0,1.34,.84,.54);
  for(const a of [-.61,.26])oval(f,cream,a,0,0,.19,a>0?.84:.77,a>0?.55:.5);
  for(const s of sides){
    oval(f,ink,.81,.19,.42*s,.19,.2,.11);
    oval(f,0xffffff,.87,.23,.5*s,.064,.071,.04);
    oval(f,color,0,-.16,.54*s,.45,.16,.28).rotation.z=.22;
  }
  oval(f,color,0,.69,0,.65,.38,.16);
  for(const s of sides){
    rail(f,[[1.27,-.17,.133*s],[1.14,-.24,.249*s],[.99,-.14,.36*s]],.03,ink);
    for(let i=-1;i<=1;i++)rail(f,[[.27,-.12,.69*s],[-.29,-.19+.078*i,.735*s]],.022,cream);
    oval(f,gold,.78,-.079,.433*s,.115,.07,.044);
    oval(f,color,-.24,-.69,.13*s,.37,.22,.105).rotation.z=.34;
  }
  for(let i=-2;i<=2;i++)oval(f,gold,.19*i,.87-.043*i*i,.1,.041,.19,.052).rotation.z=-.42;
  freeze(f);
  const tail=grp(f,-1.03,0,0);
  for(const s of sides)oval(tail,color,-.53,s*.23,0,.65,.34,.15).rotation.z=-s*.51;
  return {f,tail};
}
function reef(g,ctx){
  for(let i=0;i<32;i++){
    const a=2*Math.PI*i/32,x=14*Math.sin(a),z=10*Math.cos(a);
    add(g,ICO,i%2?0x447f98:0x9e81c3,x,.25,z).scale.set(1.37,.4+i%4*.19,1);
    const plant=grp(g,x,.24,z);
    for(let j=-1;j<=1;j++){
      const seg=oval(plant,[0xf77064,green,0x29b79f,gold][i%4],.37*j,1,0,.26,(z>6?.65:1.26)+.48*Math.sin(i+j),.24);
      seg.rotation.z=-j*.47;
    }
  }
  for(const [x,z] of [[-8,3],[7,6],[-4,-8],[11,-1]]){
    const star=grp(g,x,.17,z);
    for(let i=0;i<5;i++){
      const ray=grp(star);ray.rotation.y=i*2*Math.PI/5;
      oval(ray,0xf96839,.46,0,0,.68,.21,.286);
      for(let j=1;j<=3;j++)oval(ray,gold,.27*j,.18,0,.064,.06,.065);
    }
  }
  // A small coral garden in the gap between the school and the submarine.
  for(const [x,z,height,color] of [[-2,-6,2.4,0xff8167],[.2,-7,3.8,0xc96cdf],[2,-5.7,1.9,0xffb52c]]){
    const coral=grp(g,x,0,z);
    add(coral,ICO,0x55749b,0,.26,0).scale.set(1.63,.65,1.26);
    for(let i=0;i<5;i++){
      const branch=grp(coral,0,.38,0);branch.rotation.y=i*2.4;
      const h=height*(1-.12*i);
      rail(branch,[[0,0,0],[.57,h*.55,0],[.66,h,0]],.19,color);
      rail(branch,[[.57,h*.55,0],[1,h*.68,0],[1.14,h*.86,0]],.13,color);
      oval(branch,0xffddb5,.66,h,0,.2,.26,.2);
      oval(branch,color,1.14,h*.86,0,.14,.18,.14);
    }
  }
  const bubbles=grp(g);bubbles.userData.dynamic=true;
  const air=Array.from({length:38},(_,i)=>oval(bubbles,0x94efff,13*Math.sin(i*31),0,-9+2*Math.cos(i),.13,.14,.13));
  ctx.onUpdate((dt,t)=>air.forEach((b,i)=>b.position.y=(t*1.3+i*1.77)%9));
}
export default discovery('aquarium','L’aquarium','Plonge avec les poissons et pars à la recherche du trésor !',
  ['#ffd386','#78dadd','#327bab'],reef,{
  poissons:{name:'Les poissons',verb:'Nourrir',at:[-8,-4],height:6,
    use:'Les poissons nagent en remuant la queue.',how:'Ils se dirigent avec leurs nageoires pour attraper la nourriture.',
    model(g,label){
      const school=[fish(g,-1,3,0,0xff721d),fish(g,-3,1.62,1,gold),fish(g,-2,4.2,-1,0xff4a4b)];
      school.slice(1).forEach(({f})=>f.scale.setScalar(.66));
      const food=school.map(({f})=>oval(g,wood,2.1,5.6,f.position.z,.15,.15,.15));
      label(school[0].tail,'la queue');label(school[0].f,'la nageoire',0,-.12,.73);
      return async play=>{
        food.forEach(o=>o.visible=true);
        await play('Les petits grains descendent dans l’eau.','la nageoire',2,k=>food.forEach((o,i)=>{
          const f=school[i].f;
          o.position.y=5.6+(f.position.y-5.6)*k;
          f.position.x=-2+i*.2;
        }));
        await play('Un coup de queue et… miam !','la queue',2.4,k=>school.forEach(({f,tail},i)=>{
          f.position.x=-2+i*.2+(4.1-i*.2-1.23*f.scale.x)*k;
          tail.rotation.y=.72*Math.sin(k*26);food[i].visible=k<.97;
        }));
      };
    }},
  sousmarin:{name:'Le sous-marin',verb:'Plonger',at:[8,-4],height:7,width:14,
    use:'Il explore le fond de la mer.',how:'Pour descendre, il remplit des réservoirs avec de l’eau. Pour remonter, il chasse cette eau avec de l’air.',
    model(g,label,ctx){
      const sub=grp(g,0,3.8,0);
      oval(sub,gold,0,0,0,3.46,1.67,1.72);
      oval(sub,0x54ccea,2.62,0,0,1.12,1.17,1.19);
      rbox(sub,1.99,.92,1.56,.31,gold,-.51,1.57,0);
      rail(sub,[[-.55,1.9,0],[-.55,2.95,0],[.24,2.95,0]],.19,ink);
      cylX(sub,.31,.49,red,.34,2.95,0);
      for(const s of sides)for(const x of [-1.57,0,1.57]){
        const z=s*(x===0?1.69:1.5);
        cylZ(sub,.52,.21,ink,x,0,z,24);cylZ(sub,.41,.25,blue,x,0,z,22);
        oval(sub,cream,x+.12,.14,z+.13*s,.1,.1,.06);
      }
      ring(sub,ink,2.52,0,0,1.21,.083).rotation.y=Math.PI/2;
      ring(sub,red,-2.62,0,0,1.1,.115).rotation.y=Math.PI/2;
      for(const s of sides){
        rbox(sub,1.79,.16,1.35,.076,red,-2.27,-.21,1.27*s);
        cylX(sub,.263,.42,ink,2.62,-.69,.93*s);
        cylX(sub,.214,.45,cream,2.65,-.69,.93*s);
        for(let i=-2;i<=2;i++)box(sub,.12,.43,.09,ink,-.51+i*.27,1.67,.77*s);
        for(const x of [-1.57,0,1.57])for(let i=0;i<8;i++){
          const a=i*Math.PI/4;
          cylZ(sub,.038,.057,cream,x+.466*Math.sin(a),.466*Math.cos(a),s*(x===0?1.8:1.61));
        }
      }
      cylX(sub,.19,.09,blue,.59,2.95,0);
      cylY(sub,.31,.16,red,-.55,2.23,0);
      cylX(sub,.15,1,ink,-3.36,0,0);freeze(sub);
      pilot(sub,ctx.onUpdate,-.8,1.99,.52,1,'diver','point');
      const prop=grp(sub,-3.81,0,0);
      for(let i=0;i<3;i++){
        const arm=grp(prop);arm.rotation.x=2*Math.PI*i/3;
        oval(arm,red,0,.56,0,.17,.62,.27);
      }
      label(prop,'l’hélice');label(sub,'le périscope',.24,2.95,0);
      return async play=>{
        await play('On laisse entrer de l’eau. Le sous-marin descend.','l’hélice',2.4,k=>{
          sub.position.y=3.8-2*k;prop.rotation.x=20*k;sub.rotation.z=-.13*Math.sin(k*Math.PI);
        });
        await play('On chasse l’eau. Le périscope remonte vers la surface !','le périscope',2.5,k=>{
          sub.position.y=1.8+2*k;prop.rotation.x=20+20*k;
        });
      };
    }},
  epave:{name:'L’épave',verb:'Explorer',at:[-5,5],height:5,width:14,
    use:'Une épave est ce qui reste d’un bateau qui a coulé.',how:'De petits poissons peuvent se cacher dans la coque.',
    model(g,label){
      const hull=grp(g,-1,.81,-1.1);hull.rotation.z=-.19;
      for(let i=0;i<4;i++)rbox(hull,6+i*.59,.47,2.3+i*.31,.19,i%2?wood:0x874121,0,i*.46,0);
      for(let i=-2;i<=2;i++)cylZ(hull,.29,.12,ink,1.36*i,1.11,1.52);
      cylY(hull,.14,4,wood,-1,3,0);
      box(hull,3.13,.13,.15,wood,-1,4.6,0);
      box(hull,2.34,1.68,.09,cream,-1,3.62,0);
      for(const s of sides){
        rail(hull,[[-1,4.78,0],[-1+2.42*s,1.64,1.18]],.044,ink);
        for(let i=0;i<6;i++)box(hull,.14,.62,.14,wood,-3.3+i*1.32,1.83,s*1.53);
        box(hull,6.83,.14,.17,0x672c21,0,2.15,s*1.53);
      }
      for(let i=-2;i<=2;i++)ring(hull,gold,1.36*i,1.11,1.61,.29,.054);
      for(let i=-1;i<=1;i++)box(hull,.29,1.69,.024,red,-1+i*.78,3.62,.056);
      freeze(hull);
      const crab=grp(g,-.68,.46,1.58);
      oval(crab,red,0,0,0,.61,.36,.46);
      const claws=sides.map(s=>{
        for(let i=0;i<4;i++){
          const z=.31-i*.2;
          rail(crab,[[.39*s,0,z],[.76*s,.07,z],[.93*s,-.37,z*1.6]],.055,0xff8a32);
        }
        oval(crab,cream,.23*s,.33,.23,.132,.18,.12);
        oval(crab,ink,.23*s,.35,.33,.066,.094,.046);
        const claw=grp(crab,.42*s,0,.31);
        rail(claw,[[0,0,0],[.45*s,.31,.16]],.086,red);
        for(const t of sides)oval(claw,red,(.48+t*.105)*s,.42,.16,.118,.24,.14).rotation.z=-t*s*.39;
        return freeze(claw);
      });
      const chest=grp(g,2,0,1.8);
      rbox(chest,2.55,1.26,1.62,.16,wood,0,.65,0);
      for(const s of sides)box(chest,.18,1.32,1.7,gold,s*.87,.66,0);
      const lid=grp(chest,0,1.29,-.82);
      rbox(lid,2.64,.52,1.73,.19,red,0,.23,.82);box(lid,.42,.49,.21,gold,0,.16,1.68);
      for(const s of sides){
        rbox(lid,.2,.57,1.78,.09,gold,s*.87,.24,.82);
        for(let i=0;i<3;i++)cylZ(chest,.061,.084,ink,s*.87,.25+i*.39,.86);
      }
      box(chest,.46,.54,.11,gold,0,1.01,.85);
      cylZ(chest,.094,.1,ink,0,1.07,.91);
      box(chest,.074,.15,.1,ink,0,.97,.91);
      const coins=grp(chest,0,1.15,0);
      for(let i=0;i<22;i++)cylY(coins,.23,.09,gold,.91*Math.sin(i*31),i*.008,.56*Math.cos(i*13),12);
      const little=fish(g,-1,1.69,.06,gold);little.f.scale.setScalar(.49);
      label(crab,'le crabe',0,.32,0,false);
      label(chest,'le coffre',0,1,.75);label(hull,'la coque',-2,.94,1.5);
      return async play=>{
        lid.rotation.x=0;coins.position.y=1.15;
        await play('Un crabe marche de côté près de l’épave.','le crabe',2.3,k=>{
          crab.position.x=-.68-2.25*k;
          claws.forEach((c,i)=>c.rotation.z=.38*Math.sin(k*6*Math.PI)*sides[i]);
        });
        await play('Un petit poisson sort de sa cachette.','la coque',2.2,k=>{
          little.f.position.set(-1+4*k,1.7+1.33*k,2.2*k);little.tail.rotation.y=Math.sin(k*24);
        },lin);
        await play('Il nous montre un coffre rempli de pièces !','le coffre',2,k=>{
          lid.rotation.x=1.84*k;coins.position.y=1.15+.24*k;
        });
      };
    }},
  tortue:turtle
});
