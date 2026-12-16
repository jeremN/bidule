import { grp, cylY, cylZ, box, rbox, freeze, rail } from '../kit/geo.js';
import { discovery, oval, pine, ring, sides, ink, blue, red, cream, wood, gold } from '../kit/discovery.js';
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

const pump={
  name:'La pompe',verb:'Pomper',at:[-10,6.6],height:5,width:10,
  icon:`<rect width="120" height="80" fill="#9fe7ff"/><path d="M0 64H120V80H0" fill="#73cc6a"/>
    <g stroke="#243450" stroke-width="3" stroke-linejoin="round"><path fill="#ef5447" d="M34 65V18H52V29H83V38H75V35H52V65Z"/>
    <path d="M17 25L48 10L59 16M28 66H58" stroke-width="7"/><path fill="#ffd349" d="M61 49H99L95 69H65Z"/>
    <path d="M79 39V54" stroke="#2099eb" stroke-width="5"/></g>`,
  use:'La pompe fait monter l’eau de la rivière dans un seau.',
  how:'Quand tu bouges la poignée, un piston monte et descend dans le tube. L’eau finit par sortir du bec.',
  model(g,label){
    const deck=grp(g);
    for(let i=-5;i<=5;i++)rbox(deck,.69,.22,4,.06,wood,i*.7,.59,0);
    for(const s of sides)for(const z of [-1.6,1.6])cylY(deck,.23,1.02,cream,s*3.48,.51,z);
    cylY(deck,.32,1.45,ink,-1,1.1,0);
    cylY(deck,.6,3.35,red,-1,2.52,0);
    for(const y of [.91,1.4,3.52,4.12])cylY(deck,.73,.19,ink,-1,y,0);
    rail(deck,[[-.6,3.17,0],[1.84,3.17,0],[1.84,2.71,0]],.23,red);
    cylY(deck,.3,.19,gold,1.84,2.74,0);
    cylZ(deck,.25,1.47,gold,-1,4.51,0);
    const bucket=grp(deck,1.84,.76,0);
    cylY(bucket,1.09,.15,gold,0,0,0);
    for(let i=0;i<24;i++){
      const side=grp(bucket);side.rotation.y=i*Math.PI/12;
      box(side,.3,1.25,.12,gold,0,.62,1.04);
    }
    ring(bucket,ink,0,1.24,0,1.1,.07).rotation.x=Math.PI/2;
    for(const s of sides)cylZ(bucket,.14,.12,ink,0,1,s*1.11);
    rail(bucket,[[0,1,-1.09],[1.4,1.13,-1],[1.4,1.13,1],[0,1,1.09]],.063,ink);
    freeze(deck);
    const handle=grp(g,-1,4.51,0);
    rail(handle,[[.68,0,0],[-1.33,0,0],[-2.15,-.71,0]],.14,ink);
    cylZ(handle,.19,1.37,blue,-2.15,-.71,0);
    const piston=cylY(g,.12,1.16,cream,-.47,3.9,0);
    const flow=cylY(g,.159,1,water,1.84,2.31,0);
    const level=cylY(g,.99,.14,water,1.84,.94,0);
    flow.visible=false;
    label(handle,'la poignée',-2.15,-.71,0);label(g,'le bec',1.84,2.76,0);
    return async play=>{
      level.position.y=.94;
      await play('On monte et on baisse la poignée.','la poignée',2,k=>{
        handle.rotation.z=.51*Math.sin(k*4*Math.PI);piston.position.y=3.96+.53*Math.sin(handle.rotation.z);
      },lin);
      await play('L’eau sort du bec et remplit le seau !','le bec',3,k=>{
        handle.rotation.z=.51*Math.sin(k*6*Math.PI);piston.position.y=3.96+.53*Math.sin(handle.rotation.z);
        const h=.94+k*.94;
        level.position.y=h;flow.visible=k<1;
        flow.position.y=(2.72+h)/2;flow.scale.y=2.72-h;
        flow.scale.x=flow.scale.z=.14+.048*Math.sin(k*6*Math.PI);
      },lin);
    };
  }
};

export default discovery('eau','Le circuit de l’eau','Suis la rivière ! Fais monter le bateau et tourner la roue du moulin.',
  ['#acda68','#89c95d','#5f9847'],landscape,{
  cycle:{
    name:'Le cycle de l’eau',verb:'Observer',at:[0,-4],height:7,width:11,
    use:'L’eau voyage entre le lac, le ciel et la terre.',
    how:'Le soleil chauffe le lac. De l’eau s’évapore. En altitude, la vapeur refroidit et forme de minuscules gouttes.',
    icon:`<rect width="120" height="80" fill="#abe7ff"/><path fill="#72ca68" d="M0 56Q38 44 120 51V80H0Z"/>
      <g stroke="#243450" stroke-width="3" stroke-linejoin="round"><circle cx="23" cy="21" r="13" fill="#ffda38"/>
      <ellipse cx="46" cy="65" rx="39" ry="9" fill="#32bbf7"/><path d="M55 32Q39 20 60 17Q76 -6 92 15Q113 10 110 32Z" fill="#fffdf3"/>
      <path d="M36 54V29L28 38M36 29L44 38" stroke="#1469aa" fill="none"/>
      <path d="M68 39L64 49M82 42L78 52M96 38L92 48" stroke="#2179cd" stroke-width="5"/></g>`,
    model(g,label){
      const bank=grp(g);
      oval(bank,0xecc684,-1.45,.07,.45,2.52,.17,1.96);
      const lake=oval(g,water,-1.45,.18,.45,2.25,.18,1.69);
      for(let i=0;i<8;i++)oval(bank,0xacebff,-1.5+Math.sin(i*42)*1.41,.36,.45+Math.cos(i*13)*.75,.26,.018,.057);
      oval(bank,0x75b958,2.24,0,-.8,1.77,1.62,1.98);
      pine(bank,3.24,-1.32,.68);pine(bank,1.66,-1.61,.71);
      const stream=[[2.24,1.63,-.8],[2.12,1.51,-.08],[1.68,1.1,.62],[1.45,.39,1],[.18,.28,.97]];
      rail(bank,stream,.17,water);
      for(let i=0;i<5;i++)oval(bank,0x899aa6,2.32+.34*i,.13,1.02-.21*i,.24,.25,.31);
      const sun=grp(bank,-2.8,5.55,-.56);
      oval(sun,gold,0,0,0,.92,.92,.53);
      for(let i=0;i<10;i++){
        const ray=grp(sun);ray.rotation.z=i*Math.PI/5;
        box(ray,.15,.54,.24,gold,0,1.37,0);
      }
      freeze(bank);
      const cloud=grp(g,1.78,5.45,-.66);
      for(let i=-2;i<=2;i++)oval(cloud,0xf5fbff,i*.78,.31*Math.cos(i*2),0,1.04,1.1-.18*Math.abs(i),.87);
      freeze(cloud);
      const arrows=[-1,0,1].map(i=>{
        const a=grp(g,-1.38+i*.83,1,.45);
        rail(a,[[0,-.32,0],[0,.32,0]],.057,cream);
        rail(a,[[-.19,.1,0],[0,.32,0],[.19,.1,0]],.062,cream);
        freeze(a);a.visible=false;return a;
      });
      const rain=Array.from({length:18},(_,i)=>oval(g,blue,1.85+1.46*Math.sin(i*17),3,Math.cos(i*31)*.72,.062,.18,.062));
      rain.forEach(d=>d.visible=false);
      const flow=oval(g,0xe1ffff,0,0,0,.15,.15,.15);
      flow.visible=false;
      label(lake,'le lac',0,1,0);label(cloud,'le nuage');label(g,'le ruisseau',1.64,.95,.8);
      return async play=>{
        cloud.scale.setScalar(.05);
        await play('Le soleil chauffe le lac. Un peu d’eau monte en vapeur invisible.','le lac',3,k=>{
          arrows.forEach((a,i)=>{
            const f=(2*k+i/3)%1;
            a.visible=k<1;a.position.y=.76+3.46*f;a.position.x=-2.21+i*.83+1.6*f*f;
          });
        },lin);
        await play('En refroidissant, la vapeur forme de petites gouttes. Voilà un nuage !','le nuage',2,k=>cloud.scale.setScalar(.05+.95*k));
        await play('Les gouttes grossissent. Il pleut sur la colline.','le nuage',2.6,k=>{
          rain.forEach((d,i)=>{d.visible=k<1;d.position.y=4.82-3.24*((3*k+i/18)%1);});
        },lin);
        await play('Le ruisseau ramène une partie de l’eau au lac. Et ça recommence !','le ruisseau',2.6,k=>{
          const f=(2*k%1)*(stream.length-1),i=Math.floor(f);
          flow.visible=k<1;
          const v=stream[i+1];
          flow.position.set(...stream[i].map((n,j)=>n+(v[j]-n)*(f-i)));
          flow.position.y+=.13;
        },lin);
      };
    }},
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
      for(const s of sides){
        for(const x of [-.87,-.3,.27])box(boat,.35,.41,.035,0x69d9eb,x,1.39,s*.78);
        for(const x of [.89,1.34,1.79])cylY(boat,.028,.41,cream,x,1.01,s*.78);
        rail(boat,[[.86,1.21,s*.78],[1.8,1.21,s*.78],[1.8,1.21,0]],.04,cream);
        ring(boat,red,-.34,1.06,1.05*s,.265,.082);
        for(const x of [-.6,-.08])box(boat,.16,.13,.18,cream,x,1.06,s*1.05);
      }
      cylY(boat,.037,.89,ink,-.99,2.31,0);
      box(boat,.57,.31,.05,gold,-1.26,2.55,0);
      freeze(boat);pilot(boat,ctx.onUpdate,.02,1.84,0,.92,'sailor','point');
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
      for(let i=0;i<12;i++){
        const bolt=grp(wheel);bolt.rotation.z=i*Math.PI/6;
        cylZ(bolt,.094,.16,ink,0,2.1,.82);
        cylZ(bolt,.06,.16,gold,0,2.1,.89);
      }
      ring(wheel,ink,0,0,.72,1.84,.069);
      freeze(wheel);
      for(const s of sides){
        box(g,.22,4,.21,wood,2.31*s,2,.07);
        box(g,3.42,.19,.2,wood,s*1.38,4.62,.21).rotation.z=-s*.51;
        for(let i=0;i<7;i++)box(g,.13,.14,4.06,0xb32c25,s*(.14+i*.43),5.66-i*.24,-1.5).rotation.z=-s*.51;
      }
      box(g,5.1,.23,.19,wood,0,3.92,.1);
      cylZ(g,.43,.24,wood,0,4.51,.19);
      cylZ(g,.32,.26,0x93d9ec,0,4.51,.2);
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
      for(const s of sides){
        for(let i=-4;i<=4;i++)cylY(g,.048,.87,gold,i,4.74,s*.68);
        box(g,8.17,.096,.096,gold,0,5.16,s*.68);
      }
      const gates=grp(g),flow=grp(g,0,.18,1);
      for(const x of [-2.4,0,2.4]){
        cylY(gates,.092,2.27,0xd4d7de,x,4.24,0);
        rbox(g,1.21,.57,.98,.12,blue,x,4.59,0);
        ring(g,red,x,4.6,.57,.37,.075);
        for(const a of [0,Math.PI/2])box(g,.73,.081,.094,red,x,4.6,.57).rotation.z=a;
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
    }},
  pompe:pump
});
