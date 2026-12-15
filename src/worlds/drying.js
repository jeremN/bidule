import { grp, box, freeze, cylY, cylZ, rbox, rail } from '../kit/geo.js';
import { oval, sides, ink, blue, red, cream, wood, gold } from '../kit/discovery.js';

const mint=0x5bc7ac;
const icon=`<rect width="120" height="80" fill="#9fe7ff"/>
<circle cx="99" cy="15" r="13" fill="#ffda38"/>
<path d="M0 58Q48 45 120 59V80H0" fill="#9dd870"/>
<g stroke="#243450" stroke-width="3" stroke-linejoin="round">
<path d="M9 74V9M111 74V9" stroke-width="6"/><path d="M8 14Q60 20 112 14" fill="none"/>
<path d="M28 17L15 25L21 36L29 32V57H57V32L65 36L71 25L58 17Z" fill="#ff685b"/>
<path d="M29 40H57M29 48H57" stroke="#fff1cd" stroke-width="5"/>
<path d="M78 17H96V49Q97 66 74 61Q61 57 70 48L78 45Z" fill="#ffc340"/>
<path d="M32 11V22M55 11V22M85 10V21" stroke="#b86929" stroke-width="5"/>
</g>`;

function laundryBasket(g){
  const basket=grp(g,-2.55,0,1.76);
  rbox(basket,2.4,1.35,1.7,.26,0xfa9957,0,.72,0);
  rbox(basket,2.55,.18,1.86,.08,cream,0,1.37,0);
  for(const s of sides){
    for(let i=-3;i<=3;i++)rbox(basket,.14,.67,.06,.03,wood,i*.28,.69,s*.85);
    rail(basket,[[1.18*s,1.32,-.47],[1.33*s,1.78,-.47],[1.33*s,1.78,.47],[1.18*s,1.32,.47]],.07,ink);
  }
  for(let i=0;i<3;i++)rbox(basket,1.7,.29,1.26,.14,[mint,cream,blue][i],0,1.57+i*.27,0).rotation.y=.14*i;
  freeze(basket);
}

export const drying={
  name:'L’étendoir',verb:'Étendre',at:[6.5,6],height:5.7,width:11,icon,
  use:'Après le lavage, les vêtements sont mouillés.',
  how:'On les accroche avec des pinces. En séchant, l’eau passe dans l’air sous forme de vapeur invisible.',
  model(g,label,ctx){
    laundryBasket(g);
    const frame=grp(g);
    for(const s of sides){
      const x=s*3.86;
      rbox(frame,.66,.29,3.8,.14,mint,x,.2,0);
      cylY(frame,.135,5.25,cream,x,2.81,0);
      cylY(frame,.19,.56,blue,x,1.78,0);
      cylZ(frame,.34,.26,wood,x,5.14,0);
      cylZ(frame,.13,.31,gold,x,5.14,0);
      for(const z of [-1.4,1.4]){
        cylZ(frame,.26,.23,ink,x,.26,z);
        rail(frame,[[x,.3,z],[x,1.6,0]],.09,mint);
      }
    }
    freeze(frame);
    const bar=grp(g,0,5,0);
    rail(bar,[[-3.9,0,0],[3.9,0,0]],.065,ink);
    const clothes=[-2.53,0,2.53].map((x,i)=>{
      const fabric=grp(bar,x,0,0);
      const color=[gold,red,blue][i];
      if(i===1){
        rbox(fabric,1.96,2.44,.2,.09,color,0,-1.23,0);
        for(const s of sides)rbox(fabric,.86,1.11,.18,.08,color,1.12*s,-.62,0).rotation.z=.62*s;
        for(let j=0;j<2;j++)box(fabric,1.93,.19,.22,cream,0,-1.54-.44*j,0);
        oval(fabric,cream,0,-.08,.1,.44,.28,.05);
      }else{
        rbox(fabric,1.1,1.86,.24,.1,color,0,-.93,0);
        rbox(fabric,1.66,.86,.25,.12,color,-.24,-1.79,0);
        oval(fabric,cream,-.91,-1.8,0,.39,.42,.14);
        rbox(fabric,1.14,.36,.28,.1,cream,0,-.25,0);
      }
      freeze(fabric);
      return fabric;
    });
    const clips=[-2.53,-.73,.73,2.53].map(x=>{
      const clip=grp(bar,x,0,0);
      for(const s of sides)rbox(clip,.21,.76,.14,.05,wood,0,.06,s*.13).rotation.x=.18*s;
      cylZ(clip,.074,.39,ink,0,.13,0);
      return clip;
    });
    const drops=clothes.map(o=>oval(g,0x4abdf4,o.position.x,0,.05,.09,.16,.09));
    drops.forEach(d=>d.visible=false);
    let breeze=.12;
    ctx.onUpdate((dt,t)=>clothes.forEach((f,i)=>f.rotation.x=breeze*Math.sin(3*t+i*.55)));
    label(clips[2],'les pinces');label(clothes[1],'le tee-shirt',0,-1.25,0);
    return async play=>{
      bar.position.y=2.8;
      await play('Les pinces tiennent le linge.','les pinces',2.2,k=>{
        bar.position.y=2.8+2.2*k;
        clips.forEach(c=>c.position.y=1.1*Math.max(0,1-4*k));
        drops.forEach((d,i)=>{
          d.visible=k<.92;
          d.position.y=(bar.position.y-2.3)*(1-(k*3+i*.3)%1);
        });
      });
      await play('Le linge bouge dans le vent et sèche.','le tee-shirt',3,k=>{
        breeze=.12+.52*Math.sin(Math.PI*k);
      });
    };
  }
};
