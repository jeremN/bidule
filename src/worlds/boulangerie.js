import { scale } from './workshop-extras.js';
import * as THREE from 'three';
import { grp, box, cylY, cylZ, rbox, add, std, rail } from '../kit/geo.js';
import { discovery, oval, ring, sides, ink, red, cream, wood, gold } from '../kit/discovery.js';
import { pilot } from '../kit/pilot.js';

function loaf(g,x,y,z){
  const bread=grp(g,x,y,z);
  oval(bread,0xd97522,0,0,0,1.58,.81,.94);
  for(const k of [-.67,0,.67])oval(bread,0xffcf73,k,.54,0,.15,.22,.78).rotation.y=-.44;
  return bread;
}
function table(g){
  rbox(g,8,.35,5,.12,wood,0,1.52,0);
  for(const x of [-3,3])for(const s of sides)box(g,.47,1.6,.47,wood,x,.8,s*1.78);
}
export default discovery('boulangerie','La boulangerie','Du grain de blé au pain tout chaud, découvre la recette du boulanger !',
  ['#ffe293','#e7b265','#cc8240'],(g,ctx)=>{
    for(let i=0;i<54;i++){
      const x=-14+i%8*.87,z=2+Math.floor(i/8)*1.23;
      const h=1+.39*Math.sin(i*27);
      cylY(g,.055,h,wood,x,h/2,z,5);oval(g,gold,x,h,z,.19,.41,.19);
    }
    for(const x of [12.7])for(let i=0;i<3;i++){
      box(g,4,.21,2.2,wood,x,.7+i*1.44,7);
      loaf(g,x,1.21+i*1.44,7).scale.setScalar(.67);
      for(const s of sides)box(g,.17,4.7,.17,wood,x+s*1.88,2.35,6.1);
    }
    pilot(g,ctx.onUpdate,1,0,-6,2.5,'baker','wave');
  },{
    moulin:{name:'Le moulin',verb:'Moudre',at:[-8,-4],height:8,elevation:.94,width:11,
      use:'Le moulin transforme le blé en farine.',how:'Le vent fait tourner les ailes. Elles entraînent des pierres qui écrasent les grains.',
      model(g,label){
        add(g,new THREE.CylinderGeometry(1.8,2.76,6,24),cream,0,3,0);
        add(g,new THREE.ConeGeometry(2.28,2.3,24),red,0,7,0);
        rbox(g,1.46,2.24,.42,.18,wood,0,1.12,2.38);
        for(const s of sides){
          const window=grp(g);window.rotation.y=s*.89;
          rbox(window,.99,1.38,.22,.11,wood,0,3.26,2.21);
          box(window,.77,1.09,.12,0x88dafa,0,3.26,2.34);
          box(window,.09,1.12,.14,cream,0,3.26,2.41);
          box(window,.81,.1,.14,cream,0,3.26,2.41);
        }
        for(const y of [.26,2.39,5.88])cylY(g,2.81-y*.16,.16,wood,0,y,0);
        for(const y of [.33,.92])cylY(g,.96,.12,ink,2.64,y,1.85);
        for(let i=-2;i<=2;i++)box(g,.034,1.72,.05,0x753820,i*.26,1.03,2.6);
        cylZ(g,.102,.2,gold,.46,1.13,2.67);
        const fan=grp(g,0,4.86,2.81);
        cylZ(fan,.41,2,gold,0,0,-.6);
        for(let i=0;i<4;i++){
          const blade=grp(fan);blade.rotation.z=i*Math.PI/2+.63;
          box(blade,.19,4,.19,wood,0,2,0);
          box(blade,.98,2.91,.1,0xffdf8f,.42,2.39,0);
          for(let j=0;j<6;j++)box(blade,1.12,.08,.14,wood,.44,1+j*.56,0);
        }
        cylY(g,.93,1.14,wood,2.64,.57,1.85);
        const flour=oval(g,cream,2.64,1.1,1.85,.89,.45,.89);
        flour.scale.y=.02;
        const chute=grp(g,2.14,2.15,1.12);
        chute.rotation.x=.58;
        rbox(chute,1.09,.16,1.64,.06,wood,0,0,0);
        for(const s of sides)box(chute,.12,.43,1.64,wood,s*.49,.14,0);
        const stream=Array.from({length:18},(_,i)=>{
          const dust=oval(g,cream,2.22+.33*Math.sin(i*17),0,1.86+.12*Math.cos(i),.059,.09,.056);
          dust.visible=false;
          return dust;
        });
        label(fan,'les ailes');label(flour,'la farine',.41,0,0);
        return async play=>{
          await play('Le vent pousse les ailes du moulin.','les ailes',2,k=>{fan.rotation.z=-5*k;flour.scale.y=.02;});
          await play('Les grains écrasés deviennent de la farine !','la farine',3,k=>{
            fan.rotation.z=-5-7*k;flour.scale.y=.02+k*.61;
            stream.forEach((dust,i)=>{
              dust.visible=k>0&&k<1;
              dust.position.y=1.84-(.74-.41*k)*((i/18+k*7)%1);
            });
          });
        };
      }},
    petrin:{name:'Le pétrin',verb:'Pétrir',at:[7,-4],height:6,
      use:'Il mélange les ingrédients du pain.',how:'Son crochet étire et replie la pâte jusqu’à ce qu’elle soit souple.',
      model(g,label){
        table(g);rbox(g,6,.5,3.54,.21,red,0,1.95,0);
        rbox(g,1.55,4,2,.44,red,-2.14,3.9,0);
        rbox(g,5.26,1.36,2.23,.54,red,-.4,5.74,0);
        cylZ(g,.38,.19,ink,-1.94,5.72,1.1);
        ring(g,0xe3f4ff,.73,3.86,0,1.69,.097).rotation.x=Math.PI/2;
        for(const s of sides)ring(g,ink,.73+s*1.67,3.27,0,.36,.073);
        rbox(g,2.74,.61,.16,.07,cream,.14,5.76,1.12);
        for(let i=0;i<5;i++)cylZ(g,.117,.18,i<3?gold:ink,-.79+i*.45,5.76,1.2);
        cylZ(g,.27,.12,cream,-1.94,5.72,1.24);
        box(g,.07,.29,.07,ink,-1.88,5.81,1.33).rotation.z=-.56;
        const hook=grp(g,.73,5.18,0);
        rail(hook,[[0,0,0],[0,-1,0],[.6,-1.52,0],[.45,-2,0],[-.34,-2,0]],.12,ink);
        add(g,new THREE.CylinderGeometry(1.72,1.16,1.66,26),std(0xc5d5e5,.24,.52),.73,3,0);
        const dough=oval(g,cream,.73,3.84,0,1.45,.32,1.36);
        label(hook,'le crochet',0,-.87,0);label(dough,'la pâte');
        return async play=>{
          await play('Le crochet tourne et mélange la pâte.','le crochet',3,k=>{
            hook.rotation.y=k*22;dough.rotation.y=k*22;dough.scale.y=.3+.17*Math.sin(k*31);
          });
          await play('On laisse reposer la pâte. Elle gonfle !','la pâte',2,k=>dough.scale.y=.23+.61*k);
        };
      }},
    four:{name:'Le four',verb:'Cuire',at:[-3,5.5],height:5,
      use:'La chaleur du four cuit le pain.',how:'La pâte gonfle encore et sa croûte devient dorée.',
      model(g,label){
        rbox(g,7,4.7,4,.6,0xba4b2b,0,2.35,-1);
        for(const y of [.4,1.05,3.76,4.4])for(let j=-2;j<=2;j++)rbox(g,1.31,.56,.4,.12,0xdf7942,j*1.34,y,.94);
        rbox(g,5,2.36,.28,.62,ink,0,2.32,1.1);
        rbox(g,4.5,1.93,.24,.51,0xff7515,0,2.3,1.24);
        for(const s of sides){
          for(let i=0;i<3;i++)rbox(g,.83,.66,.48,.12,0xe8844a,2.99*s,1.64+.71*i,.99);
          box(g,.42,1.62,3.44,wood,s*1.78,.81,2.66);
        }
        rbox(g,1.4,1.72,1.36,.1,0xb44326,-1.81,5.26,-1.72);
        rbox(g,1.72,.28,1.65,.08,0xe8844a,-1.81,6.12,-1.72);
        cylZ(g,.55,.26,ink,0,4.12,1.21);
        cylZ(g,.46,.28,cream,0,4.12,1.23);
        const needle=grp(g,0,4.12,1.4);
        for(let i=-3;i<=3;i++){
          const mark=grp(g,0,4.12,1.39);mark.rotation.z=i*.55;
          box(mark,.042,.098,.04,ink,0,.35,0);
        }
        box(needle,.071,.34,.09,red,0,.14,0);
        cylZ(needle,.075,.11,ink,0,0,0);
        needle.rotation.z=1.15;
        const tray=grp(g,0,1.42,3.57);
        box(tray,4,.17,2.64,wood,0,0,0);box(tray,.25,.19,2.38,wood,0,0,2.32);
        const bread=loaf(tray,0,.51,0);
        const paint=std(cream,.8,0),crust=new THREE.Color(0xd97522);
        bread.children[0].material=paint;bread.scale.y=.46;
        label(g,'le four',0,4,1);label(bread,'le pain');
        return async play=>{
          paint.color.setHex(cream);bread.scale.y=.46;needle.rotation.z=1.15;
          await play('On glisse la pâte dans le four.','le four',1.4,k=>tray.position.z=3.57-2.51*k);
          await play('La croûte devient dorée !','le pain',2,k=>{
            needle.rotation.z=1.15-2.19*k;bread.scale.y=.46+.53*k;paint.color.setHex(cream).lerp(crust,k);
          });
          await play('Le boulanger sort le pain tout chaud.','le pain',1.5,k=>tray.position.z=1.06+2.51*k);
        };
      }},
    balance:scale
  });
