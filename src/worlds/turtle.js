import { grp, freeze, rail, cylY } from '../kit/geo.js';
import { oval, sides, ink, cream, ring } from '../kit/discovery.js';

const jade=0x40b79b,leaf=0x94d765,teal=0x197e78;
const icon=`<rect width="120" height="80" fill="#70dded"/>
<path d="M0 66Q32 51 77 65T120 61V80H0" fill="#ffdb88"/>
<g stroke="#233955" stroke-width="2.6" stroke-linejoin="round">
<path fill="#48bd95" d="M13 44Q0 68 35 50L68 54Q76 74 87 68L81 48Z"/>
<ellipse cx="92" cy="33" rx="19" ry="17" fill="#95de77"/>
<path d="M12 43Q38 -9 83 36Q49 69 12 43Z" fill="#278c71"/>
<path d="M17 40L34 34L43 17M34 34L47 47L64 32L59 19M64 32L79 36" fill="none" stroke="#addd64"/>
<path d="M62 43Q36 65 51 71Q69 69 76 48" fill="#7ddd97"/>
<circle cx="95" cy="29" r="5" fill="#fff"/><circle cx="96" cy="30" r="2"/><path d="M98 41Q106 43 109 37" fill="none"/>
</g><g stroke="white" fill="none" stroke-width="2"><circle cx="14" cy="21" r="6"/><circle cx="23" cy="9" r="3"/></g>`;

function crab(g){
  const c=grp(g,-2.3,.55,2.1);
  oval(c,0xff653e,0,0,0,.81,.47,.54);
  for(const s of sides){
    for(let i=0;i<3;i++) rail(c,[[s*.48,0,i*.3-.32],[s*(1.1-.1*i),-.12,i*.39-.4],[s*(1.2-.1*i),-.47,i*.45-.44]],.075,0xf16a36);
    oval(c,cream,s*.31,.44,.28,.19,.23,.19);
    oval(c,ink,s*.31,.47,.43,.09,.13,.09);
    rail(c,[[s*.58,0,.25],[s*.95,.34,.48]],.12,0xff6139);
    for(const a of [-1,1]) oval(c,0xff653e,s*.97+a*.14,.55,.49,.15,.33,.2).rotation.z=-a*.37;
  }
  freeze(c);
  return c;
}

export const turtle={
  name:'La tortue marine',verb:'Nager',at:[6,5],height:6,width:12,icon,
  use:'La tortue marine nage avec ses grandes nageoires.',
  how:'Elle a des poumons, comme toi. Elle remonte à la surface pour respirer.',
  model(g,label,ctx){
    const friend=crab(g), swimmer=grp(g),body=grp(swimmer);
    oval(body,cream,0,-.17,0,2.04,.59,1.52);
    oval(body,teal,0,.08,0,2.14,.99,1.57);
    // Raised scutes follow the curve of the shell.
    for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
      const plate=cylY(body,.69,.21,j===0?0x75b744:0x449949,i*1.12,1-.16*i*i-.22*j*j,j*.86,6);
      plate.scale.z=.53;plate.rotation.z=-.33*i;plate.rotation.x=.45*j;
    }
    for(let i=0;i<18;i++){
      const a=i*Math.PI/9;
      oval(body,leaf,2.02*Math.cos(a),-.04,1.51*Math.sin(a),.28,.13,.32);
    }
    oval(body,jade,-2.12,-.2,0,.6,.18,.21);
    oval(body,jade,1.95,-.18,0,.8,.44,.52);
    const head=grp(body,2.64,.06,0);
    oval(head,leaf,0,0,0,.89,.73,.77);
    oval(head,cream,.21,-.31,0,.71,.39,.66);
    for(const s of sides){
      oval(body,jade,-1.59,-.34,s*1.32,.81,.19,.44).rotation.y=s*.48;
      oval(head,cream,.25,.19,.6*s,.26,.3,.2);
      oval(head,ink,.33,.2,.708*s,.17,.22,.115);
      oval(head,0xffffff,.39,.27,.789*s,.055,.064,.04);
      oval(head,teal,.82,.16,.19*s,.044,.061,.05);
      rail(head,[[.9,-.15,0],[.82,-.24,s*.34],[.65,-.19,s*.49]],.029,ink);
      for(let i=0;i<3;i++) oval(head,teal,-.24-.17*i,.35-.17*i,s*.62,.082,.08,.08);
    }
    freeze(body);
    const fins=sides.map(s=>{
      const fin=grp(swimmer,.92,-.19,s*1.13);
      oval(fin,jade,-.29,0,s*.98,.62,.21,1.38).rotation.y=-s*.32;
      for(let i=0;i<4;i++)oval(fin,leaf,-.12-i*.18,.18,s*(.42+.41*i),.24,.056,.17);
      freeze(fin);return fin;
    });
    const ripple=ring(g,0xb6f8ff,3.55,5.39,0,1,.045);
    ripple.rotation.x=Math.PI/2;ripple.visible=false;
    let rise=0;
    ctx.onUpdate((dt,t)=>{
      swimmer.position.set(-1.28+2.03*rise,2.38+2.92*rise+.1*Math.sin(t*2),0);
      swimmer.rotation.z=.09*rise+.26*Math.sin(Math.PI*rise);
      fins.forEach((fin,i)=>fin.rotation.x=sides[i]*(.15+.45*Math.sin(t*3)));
      friend.position.x=-2.3+.64*Math.sin(t*1.4);
      ripple.visible=rise>.95;ripple.scale.setScalar(.78+.14*Math.sin(t*5));
    });
    label(fins[1],'la nageoire',-.2,0,1);label(swimmer,'les narines',3.47,.22,.18);
    return async play=>{
      await play('Ses nageoires poussent l’eau. Elle remonte !','la nageoire',2.8,k=>rise=k);
      await play('Le nez hors de l’eau, elle prend de l’air.','les narines',2,()=>{});
      await play('Et hop, elle replonge près du crabe.','la nageoire',2.7,k=>rise=1-k);
    };
  }
};
