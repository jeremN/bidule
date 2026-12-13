import { grp, cylY, cylZ, box, rbox, freeze, rail } from '../kit/geo.js';
import { discovery, pine, ring, sides, ink, blue, red, cream, wood, gold } from '../kit/discovery.js';
import { pilot } from '../kit/pilot.js';
import { lin } from '../kit/tween.js';

const water=0x26b9ec;
function pool(g,x,z,w,d){
  rbox(g,w,.17,d,.08,water,x,.1,z);
  for(let i=0;i<12;i++)box(g,.48,.016,.06,0xa6f3ff,x+Math.sin(i*31)*(w*.45),.19,z+Math.cos(i*13)*d*.43);
}
function landscape(g){
  pool(g,0,6,30,4.6);pool(g,-8,0,4.6,9);pool(g,8,0,5,9);
  for(const x of [-13,-11,-4,-1,2,5,11,13]) pine(g,x,-9,1+.38*Math.cos(x));
  for(const x of [-14,-12,-4,4,12,14]) pine(g,x,1,.75);
  for(let i=-6;i<=6;i++) rbox(g,2,.48,.68,.18,0xbeb9a3,i*2,.24,8.65);
  for(const x of [-8,8]){
    for(let i=-5;i<=5;i++) box(g,.45,.12,6,wood,x+i*.48,.6,1);
    for(const z of [-1,3]) box(g,5.4,.15,.18,cream,x,1.28,z);
    for(const z of [-1,3]) for(const s of sides)cylY(g,.12,1.5,wood,x+2.35*s,.75,z);
  }
}

export default discovery('eau','Le circuit de l’eau','Suis la rivière ! Fais monter le bateau et tourner la roue du moulin.',
  ['#acda68','#89c95d','#5f9847'],landscape,{
  ecluse:{name:'L’écluse',verb:'Monter',at:[0,6],height:5,width:18,
    use:'Elle aide le bateau à changer de hauteur.',how:'Quand l’eau remplit le bassin, le bateau monte avec elle, comme dans un ascenseur.',
    model(g,label,ctx){
      const poolG=grp(g,0,1.64,0);
      box(poolG,8,.35,4,water,0,0,0);
      const boat=grp(poolG,0,.15,0);
      rbox(boat,3.8,.74,1.94,.34,red,0,.33,0);
      rbox(boat,4,.34,2,.16,blue,0,.73,0);
      rbox(boat,2,.94,1.48,.2,cream,-.3,1.25,0);
      rbox(boat,2.2,.15,1.72,.07,red,-.3,1.8,0);
      cylY(boat,.24,1,ink,-1.47,1.39,0);cylY(boat,.27,.25,red,-1.47,1.94,0);
      for(const s of sides){
        for(const x of [-.87,-.3,.27])box(boat,.46,.54,.04,ink,x,1.38,s*.75);
        for(const x of [-1.4,0,1.4])ring(boat,ink,x,.74,s*1.03,.22,.07);
        box(g,8.8,2.1,.34,0xada99d,0,1.05,s*2.15);
        for(let i=-4;i<=4;i++)box(g,.21,2.38,.42,wood,i,1.19,s*2.15);
      }
      freeze(boat);pilot(boat,ctx.onUpdate,.02,1.84,0,.92);
      const gates=sides.map(s=>{
        const gate=grp(g,4,0,2*s);
        for(let i=0;i<5;i++)box(gate,.25,2.28,.39,wood,0,1.14,-s*(.2+.4*i));
        for(const y of [.5,1.75]) box(gate,.29,.12,2,ink,0,y,-s);
        return gate;
      });
      box(g,8,1.92,4,water,8,.96,0);box(g,.28,2.12,4,wood,-4,1.06,0);
      label(boat,'le bateau',0,1.6,0);label(gates[1],'les portes',0,2,-1);
      return async play=>{
        boat.position.x=0;poolG.position.y=.24;gates.forEach(o=>o.rotation.y=0);
        await play('L’eau entre et soulève le bateau.','le bateau',2.7,k=>poolG.position.y=.24+1.505*k);
        await play('Les deux côtés sont au même niveau. On ouvre les portes !','les portes',1.6,k=>gates.forEach((o,i)=>o.rotation.y=-sides[i]*1.57*k));
        await play('Le bateau peut repartir !','le bateau',2.2,k=>boat.position.x=5.94*k);
      };
    }},
  roue:{name:'Le moulin',verb:'Tourner',at:[-8,-5],height:6,
    use:'Le moulin utilise la force de l’eau.',how:'En poussant les grandes planches, l’eau fait tourner la roue.',
    model(g,label){
      pool(g,0,1,7,6);
      rbox(g,5,4,3,.14,cream,0,2,-1.5);
      for(const s of sides)box(g,3.4,.32,4,red,s*1.4,4.8,-1.5).rotation.z=-s*.51;
      const wheel=grp(g,0,2.75,1);
      for(const z of [-.65,.65])ring(wheel,wood,0,0,z,2.1,.18);
      cylZ(wheel,.4,3,ink,0,0,-.5);
      cylZ(wheel,.23,3.1,gold,0,0,-.5);
      for(let i=0;i<12;i++){
        const arm=grp(wheel);arm.rotation.z=i*Math.PI/6;
        box(arm,.18,2.2,.28,wood,0,1,0);
        box(arm,.16,.68,1.6,0xf5a445,0,2.12,0);
      }
      freeze(wheel);
      label(wheel,'la roue',0,0,.94);
      box(g,1.1,.28,2.72,wood,-2.16,4.35,-.28);
      box(g,.93,.12,2.72,water,-2.16,4.54,-.28);
      const drops=Array.from({length:12},()=>cylY(g,.115,.44,water,-2.16,.22,1));
      return async play=>{
        await play('L’eau tombe sur les planches. La roue tourne !','la roue',4,k=>{
          wheel.rotation.z=k*4*Math.PI;
          drops.forEach((d,i)=>d.position.y=.25+4.4*(1-(k*5+i/12)%1)**.7);
        },lin);
        drops.forEach(d=>d.position.y=.22);
      };
    }},
  barrage:{name:'Le barrage',verb:'Ouvrir',at:[8,-5],height:5,
    use:'Il retient l’eau pour former un lac.',how:'Ses portes s’appellent des vannes. Quand on les lève, l’eau passe en dessous.',
    model(g,label){
      pool(g,0,1.8,8,5);box(g,8,3.4,3.8,blue,0,1.7,-2.1);
      for(const x of [-3.6,-1.2,1.2,3.6])rbox(g,.65,4.1,2,.14,0xd4d7de,x,2.05,0);
      box(g,8,.4,1.6,ink,0,4.1,0);
      rail(g,[[-3.8,4.2,.7],[-3.8,4.98,.7],[3.8,4.98,.7],[3.8,4.2,.7]],.06,gold);
      const gates=grp(g),flow=grp(g,0,.18,1);
      for(const x of [-2.4,0,2.4]){
        box(gates,1.88,3.86,.34,red,x,2,.32);
        for(let i=0;i<6;i++)box(gates,1.8,.09,.13,ink,x,.36+i*.6,.54);
        for(let i=-2;i<=2;i++)rbox(flow,.36,2.74,.33,.13,i%2?water:0x81eeff,x+.34*i,.93,.35).rotation.x=-.69;
      }
      flow.scale.y=.01;
      label(gates,'les vannes',0,2,.5);
      return async play=>{
        const set=k=>{gates.position.y=k*2;flow.scale.y=.01+k;};
        await play('Les vannes montent. L’eau jaillit !','les vannes',2,set);
        await play('On referme les vannes pour garder l’eau du lac.','les vannes',2,k=>set(1-k));
      };
    }}
});
