import { grp, box, freeze, cylY, cylZ, rbox, rail } from '../kit/geo.js';
import { discovery, room, oval, sides, ink, blue, red, cream, wood, gold, ring } from '../kit/discovery.js';
import { tone } from '../kit/audio.js';
import { drying } from './drying.js';
import { lin } from '../kit/tween.js';

const mint=0x5bc7ac,steel=0xaac0d7;
export default discovery('maison','La maison','De l’eau dans le lavabo, du linge qui tourne… Que se passe-t-il dans la maison ?',
  ['#eac88c','#dda974','#b67851'],g=>{
    room(g,0xffbf84,wood);
    for(const s of sides){
      const stand=grp(g,0,0,s<0?-2:0);
      rbox(stand,2,.63,2,.18,cream,s*12,1,4);
      for(const x of [-.7,.7])for(const z of [-.7,.7])box(stand,.19,1,.19,wood,s*12+x,.5,4+z);
      cylY(stand,.61,.92,red,s*12,1.77,4);
      for(let j=0;j<7;j++){
        const plant=grp(stand,s*12,2.16,4);plant.rotation.y=j*2.4;
        oval(plant,0x4baf57,.52,.62,0,.41,1.15,.25).rotation.z=-.66;
      }
    }
    // Une étagère basse entre le lavabo et la machine.
    const shelf=grp(g,0,0,-6.8);
    for(const s of sides)rbox(shelf,.22,3.1,2.1,.09,wood,s*2.15,1.55,0);
    for(const y of [.24,1.68,3.1])rbox(shelf,4.52,.23,2.16,.09,cream,0,y,0);
    for(let i=0;i<3;i++){
      rbox(shelf,2.2,.36,1.57,.14,[red,gold,mint][i],-.72,.56+i*.36,0);
      cylZ(shelf,.46,1.51,[mint,cream,blue][i],(i-1)*1.21,2.26,0);
      ring(shelf,ink,(i-1)*1.21,2.26,.759,.23,.033);
      const x=1.5-i*.67;
      cylY(shelf,.29,.88,[mint,blue,gold][i],x,3.66,0);
      cylY(shelf,.16,.2,cream,x,4.19,0);
      box(shelf,.37,.31,.06,cream,x,3.64,.27);
    }
    rail(g,[[-7,.56,-6],[-7,.56,-9],[7,.56,-9],[7,.56,-6]],.18,blue);
  },{
    lavabo:{name:'Le lavabo',verb:'Ouvrir',at:[-7,-4],height:5,
      use:'Au lavabo, on se lave les mains.',how:'L’eau propre arrive par un tuyau. L’eau sale repart par un autre.',
      model(g,label){
        rail(g,[[0,.44,-2],[0,.44,0],[0,2.35,0]],.36,steel);
        rail(g,[[-2,0,-1.4],[-2,2.14,-1.4],[0,2.14,-1.4],[0,3.48,-1.4]],.17,blue);
        rbox(g,6,.45,3.84,.22,cream,0,2.36,0);
        for(const s of sides){
          rbox(g,6,.86,.44,.17,cream,0,2.8,s*1.77);
          rbox(g,.44,.86,3.5,.17,cream,s*2.81,2.8,0);
        }
        cylY(g,.39,.03,ink,0,2.59,0);
        rail(g,[[0,3.12,-1.57],[0,4.79,-1.57],[0,4.79,0],[0,4.38,0]],.19,steel);
        for(const s of sides){
          rbox(g,.4,2.19,3.35,.14,mint,s*2.7,1.1,0);
          cylY(g,.43,.22,ink,0,1.34+s*.59,0);
          cylY(g,.257,.16,cream,-2,1.22+s*.66,-1.4);
          oval(g,steel,0,4.79,s*.79-.79,.204,.204,.204);
        }
        cylY(g,.29,.26,ink,0,4.43,0);
        cylY(g,.29,.1,steel,0,4.37,0);
        cylY(g,.26,.31,steel,0,4,-1.58);
        rbox(g,1.44,.17,.74,.08,steel,1.77,3.24,-1.67);
        rbox(g,1.16,.33,.62,.155,0xff947f,1.77,3.46,-1.67);
        for(let i=0;i<8;i++)cylY(g,.052,.045,steel,.26*Math.cos(i*.785),2.61,.26*Math.sin(i*.785));
        freeze(g);
        const handle=grp(g,0,4.04,-1.58);box(handle,1.1,.19,.28,red,.44,0,0);
        const water=cylY(g,.14,1.77,0x37bbff,0,3.48,0);water.visible=false;
        const pool=rbox(g,5.26,.12,3,.06,0x65d3ff,0,2.68,0);pool.visible=false;
        label(handle,'le robinet');label(g,'le tuyau',0,1,0);
        return async play=>{
          await play('On tourne le robinet, l’eau arrive !','le robinet',2,k=>{
            handle.rotation.y=k*1.5;water.visible=k>.15;pool.visible=k>.24;pool.position.y=2.64+.42*k;
          });
          await play('On ferme. L’eau repart dans le tuyau.','le tuyau',2,k=>{
            handle.rotation.y=1.5*(1-k);water.visible=k<.25;pool.position.y=3.06-.58*k;pool.visible=k<.97;
          });
        };
      }},
    linge:{name:'Le lave-linge',verb:'Laver',at:[7,-4],height:6,
      use:'Il nettoie les vêtements.',how:'Le tambour tourne pour brasser le linge avec l’eau et la lessive. Puis il tourne vite pour chasser l’eau.',
      model(g,label){
        rbox(g,5.6,5.9,4,.46,mint,0,3,0);
        rbox(g,5.28,.97,.17,.12,cream,0,5.18,2);
        cylZ(g,.35,.26,ink,1.88,5.18,2.11);
        box(g,1.42,.39,.12,blue,-1.24,5.18,2.19);
        cylZ(g,1.96,.28,ink,0,2.53,2.04,36);ring(g,steel,0,2.53,2.3,1.87,.22);
        cylZ(g,.266,.14,cream,1.88,5.18,2.24);
        box(g,.064,.22,.07,red,1.94,5.28,2.33).rotation.z=-.49;
        for(let i=0;i<3;i++)cylZ(g,.115,.15,i===2?gold:ink,.13+i*.43,5.18,2.18);

        rbox(g,.31,.94,.33,.15,cream,1.91,2.53,2.44);
        for(const x of [-1.94,1.94])rbox(g,.67,.23,3.4,.11,ink,x,.115,0);
        rbox(g,1.46,.65,.14,.06,steel,-1.67,.67,2.04);
        for(let i=0;i<4;i++)box(g,1.12,.049,.05,ink,-1.67,.47+i*.13,2.12);
        // Laundry waiting on the machine.
        for(let i=0;i<3;i++){
          rbox(g,2.56,.36,2.26,.17,[blue,gold,cream][i],-.86,6.11+i*.35,0);
          for(const s of sides)box(g,.11,.305,2.27,mint,-.86+s*.89,6.11+i*.35,0);
        }
        freeze(g);
        const progress=Array.from({length:5},(_,i)=>box(g,.13,.2,.05,cream,-1.67+i*.21,5.18,2.26));
        const indicate=k=>progress.forEach((lamp,i)=>lamp.visible=k*5>i);
        indicate(0);
        const drum=grp(g,0,2.53,2.27);
        for(const [i,color] of [red,gold,blue].entries()){
          const sock=grp(drum);sock.rotation.z=i*2.09;
          rbox(sock,.54,1.17,.19,.14,color,0,.98,0);
          rbox(sock,.92,.44,.2,.17,color,.18,.54,0);
          box(sock,.56,.14,.21,cream,0,1.32,0);
        }
        const foam=Array.from({length:14},(_,i)=>oval(drum,0xa6e7ff,1.43*Math.cos(i*2.4),1.43*Math.sin(i*2.4),.15,.19,.19,.13));
        foam.forEach(o=>o.visible=false);
        label(drum,'le tambour');
        return async play=>{
          await play('Les chaussettes tournent dans l’eau savonneuse.','le tambour',3,k=>{
            indicate(k/2);foam.forEach((o,i)=>o.visible=i<k*28);drum.rotation.z=k*2*Math.PI;
          });
          await play('Et maintenant, on essore !','le tambour',3,k=>{
            indicate(.5+k/2);drum.rotation.z=(1+4*k)*2*Math.PI;foam.forEach((o,i)=>o.visible=i>k*14);
          });
          tone(659,0,.18,'sine',.055);
          tone(880,.19,.25,'sine',.05);
          await play('Le linge est prêt à étendre !',null,.7,()=>{});
        };
      }},
    aspirateur:{name:'L’aspirateur',verb:'Aspirer',at:[-5.3,6],height:4.7,width:14,
      use:'Il ramasse les miettes et la poussière.',how:'Un ventilateur aspire l’air. L’air entraîne les miettes dans le tuyau jusqu’au bac.',
      model(g,label){
        rbox(g,11,.12,6,.06,blue,0,.08,0);
        for(const s of sides)box(g,10.6,.04,.16,gold,0,.16,s*2.61);
        const vac=grp(g);
        oval(vac,red,-2.36,1.22,0,1.68,1.1,1.28);
        for(const s of sides){
          cylZ(vac,.81,.24,ink,-2.77,.98,s*1.08,24);cylZ(vac,.55,.29,steel,-2.77,.98,s*1.08,24);
        }
        rail(vac,[[-3,1.9,0],[-3,2.56,0],[-1.85,2.56,0],[-1.85,2,0]],.11,ink);
        rail(vac,[[-1.17,1.34,0],[-.42,1.62,0],[.1,3.14,0],[.65,3.52,0],[1.16,3.46,0]],.21,ink);
        rail(vac,[[1.16,3.46,0],[2.12,.47,0]],.17,steel);
        rbox(vac,.96,.46,2.8,.14,ink,2.12,.42,0);
        for(const s of sides){
          cylZ(vac,.37,.31,ink,-2.77,.98,s*1.08);
          cylZ(vac,.22,.36,mint,-2.77,.98,s*1.08);
          for(let i=0;i<5;i++)box(vac,.071,.38,.16,ink,-2.09+i*.149,1.28,s*(1.22-i*.034));
          cylZ(vac,.155,.14,steel,2.12,.41,1.39*s);
        }
        cylY(vac,.24,.14,gold,-3.29,2.13,0);
        for(let i=-5;i<=5;i++)box(vac,.93,.12,.126,0x40516a,2.12,.226,i*.236);
        rbox(vac,.48,.19,2.37,.09,red,2.12,.66,0);
        for(let i=0;i<9;i++){
          const t=i/8;
          cylY(vac,.239,.088,0x475977,-.42+.52*t,1.62+1.52*t,0).rotation.z=-.33;
        }
        for(const t of [.09,.86])cylY(vac,.214,.31,ink,1.16+.96*t,3.46-2.99*t,0).rotation.z=.31;
        freeze(vac);
        const crumbs=Array.from({length:19},(_,i)=>oval(g,cream,1+i*.19,.28,Math.sin(i*13),.125,.11,.14));
        label(vac,'le tuyau',.5,3.4,0);label(vac,'la brosse',2,.47,1);
        return async play=>{
          await play('La brosse passe sur le tapis.','la brosse',3,k=>{
            vac.position.x=-1.85+4.49*k;
            crumbs.forEach(o=>o.visible=o.position.x>vac.position.x+2.35);
          },lin);
          await play('Les miettes sont dans le bac !','le tuyau',1.7,k=>vac.position.x=2.64*(1-k));
        };
      }},
    etendoir:drying
  });
