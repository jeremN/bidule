import { grp, box, cylY, cylZ, rbox, rail, freeze } from '../kit/geo.js';
import { oval, ring, sides, ink, blue, red, cream, wood, gold, green } from '../kit/discovery.js';
import { lin } from '../kit/tween.js';

export const scale={
  name:'La balance',verb:'Peser',at:[6,5.6],height:6,width:11,
  icon:`<rect width="120" height="80" fill="#ffda96"/><path d="M0 65H120V80H0" fill="#bd7745"/>
    <g stroke="#243450" stroke-width="3" stroke-linejoin="round"><path fill="#f35f4f" d="M40 25H80L91 70H29Z"/>
    <circle cx="60" cy="49" r="17" fill="#fff4d9"/><path d="M60 49L69 38"/>
    <path d="M31 19Q58 -10 89 19Z" fill="white"/><path d="M22 17H98L81 30H39Z" fill="#a2d8e6"/></g>`,
  use:'La balance aide à mettre juste assez de farine dans la pâte.',
  how:'Plus on ajoute de farine, plus le bol appuie sur le ressort et fait tourner l’aiguille.',
  model(g,label){
    const base=grp(g);
    rbox(base,7.6,.38,4.2,.15,wood,0,1.53,0);
    for(const s of sides)for(const z of [-1,1])box(base,.4,1.5,.4,wood,s*3,.75,z*1.6);
    rbox(base,3.8,.4,2.7,.18,red,0,1.95,0);
    rbox(base,3,2.1,2.1,.42,red,0,2.99,0);
    cylZ(base,1.14,.36,ink,0,3.05,1.09,36);
    cylZ(base,1.03,.38,cream,0,3.05,1.1,36);
    for(let i=-5;i<=5;i++){
      const tick=grp(base,0,3.05,1.32);tick.rotation.z=i*.41;
      box(tick,.075,i%2?.15:.26,.06,i===2?green:ink,0,.84,0);
    }
    for(const s of sides){
      const bag=grp(base,s*2.75,1.73,-.6);
      rbox(bag,1.36,1.78,1.25,.25,cream,0,.91,0);
      rbox(bag,1.25,.21,.53,.08,gold,0,1.87,0);
      cylZ(bag,.4,.06,blue,0,.97,.63);
      for(let j=0;j<3;j++)oval(bag,gold,0,.78+.18*j,.69,.1,.13,.04).rotation.z=j%2?.45:-.45;
    }
    freeze(base);
    const needle=grp(g,0,3.05,1.4);
    box(needle,.094,.83,.09,red,0,.38,0);cylZ(needle,.14,.12,ink,0,0,.03);
    const bowl=grp(g,0,4.55,0);
    cylY(bowl,.42,.9,ink,0,-.55,0);
    for(let i=0;i<5;i++)cylY(bowl,1.32+i*.22,.19,0xaaceda,0,i*.16,0,32);
    const flour=oval(bowl,0xfffcf4,0,.7,0,2.05,.8,1.95);
    const scoop=grp(g,2.8,7.1,0);
    oval(scoop,gold,.52,0,0,.87,.29,.64);oval(scoop,cream,.5,.18,0,.74,.24,.53);
    rbox(scoop,1.73,.19,.3,.09,wood,1.97,.06,0);
    const grains=Array.from({length:18},(_,i)=>oval(g,cream,Math.sin(i*17)*.41,6,.45*Math.cos(i),.1,.13,.1));
    function fill(k){
      needle.rotation.z=1.64-2.46*k;bowl.position.y=4.55-.31*k;
      flour.scale.y=.06+.75*k;
    }
    fill(1);scoop.visible=false;grains.forEach(o=>o.visible=false);
    label(bowl,'le bol',1.8,.67,0);label(needle,'l’aiguille',0,.52,0);
    return async play=>{
      fill(0);scoop.visible=true;
      await play('On verse la farine dans le bol.','le bol',1.6,k=>{
        scoop.position.x=2.8*(1-k);scoop.rotation.z=k*.69;
      });
      await play('Regarde, l’aiguille tourne !','l’aiguille',2.6,k=>{
        fill(k);
        grains.forEach((o,i)=>{o.visible=k<.96;o.position.y=7.1-((k*5+i/18)%1)*(1.95-.4*k);});
      },lin);
      await play('Voilà la bonne quantité.','l’aiguille',1,k=>{
        scoop.rotation.z=.69*(1-k);scoop.position.x=2.8*k;scoop.visible=k<1;
      });
    };
  }
};

export const train={
  name:'Le petit train',verb:'Démarrer',at:[6.5,5.7],height:4,width:11,
  icon:`<rect width="120" height="80" fill="#99ddff"/><path d="M0 53H120V80H0" fill="#9cdc82"/>
    <g stroke="#243450" stroke-width="3" stroke-linejoin="round"><path fill="#ff6956" d="M16 17H57V55H16Z"/>
    <path fill="#ffda40" d="M58 31H94Q108 32 108 55H58ZM11 11H62V20H11Z"/><path d="M79 31V13H95V31M13 57H110" fill="#2279cb"/>
    <path d="M26 26H47V42H26Z" fill="white"/><g fill="#4a91f4"><circle cx="34" cy="58" r="14"/><circle cx="73" cy="58" r="10"/><circle cx="97" cy="58" r="10"/></g></g>`,
  use:'La locomotive tire deux wagons de cubes.',
  how:'Les petites roues suivent les rails. Les attelages relient les wagons.',
  model(g,label){
    const track=grp(g);
    cylY(track,4.38,.36,0x45966b,0,.23,0,64);
    for(let i=0;i<36;i++){
      const tie=grp(track);tie.rotation.y=i*Math.PI/18;
      box(tie,.25,.13,1.75,wood,0,.45,3.25);
    }
    for(const s of sides)ring(track,ink,0,.58,0,3.25+s*.53,.085).rotation.x=Math.PI/2;
    for(const [x,z,h] of [[-.67,-.47,1.7],[.68,.37,1.25]]){
      cylY(track,.16,h,wood,x,h/2+.4,z);
      oval(track,green,x,h+.46,z,.75,.9,.75);
      oval(track,0x9fe451,x,h+1,z,.59,.65,.59);
    }
    freeze(track);
    const cars=[red,blue,gold].map((c,i)=>{
      const pivot=grp(g),cart=grp(pivot,0,1.02,3.25);
      const shell=grp(cart);
      rbox(shell,2.1,.23,1.35,.1,c,0,.25,0);
      for(const s of sides)box(shell,.54,.11,.21,ink,s*1.17,.23,0);
      if(!i){
        rbox(shell,.95,1.33,1.25,.1,red,-.55,1,0);
        rbox(shell,1.24,.17,1.55,.08,gold,-.55,1.74,0);
        rbox(shell,1.14,.8,1.04,.36,blue,.51,.77,0);
        cylY(shell,.18,.51,ink,.74,1.28,0);cylY(shell,.26,.15,red,.74,1.56,0);
        for(const s of sides)box(shell,.59,.5,.07,0xa8efff,-.55,1.24,.62*s);
        oval(shell,cream,1.08,.72,0,.1,.21,.21);
      }else{
        for(const s of sides){
          rbox(shell,2.06,.43,.12,.05,c,0,.51,.61*s);
          rbox(shell,.85,.82,1,.08,s===1?green:red,.48*s,.82,0);
        }
      }
      freeze(shell);
      const wheels=[];
      for(const x of [-.65,.65])for(const s of sides){
        const w=grp(cart,x,0,s*.55);wheels.push(w);
        cylZ(w,.36,.19,ink,0,0,0);cylZ(w,.24,.21,cream,0,0,0);cylZ(w,.07,.23,red,0,.13,0);
      }
      return {pivot,cart,wheels};
    });
    function run(k){
      const angle=Math.PI*2*k+1;
      cars.forEach(({pivot,wheels},i)=>{
        pivot.rotation.y=angle-i*.79;
        wheels.forEach(w=>w.rotation.z=-angle*9);
      });
    }
    run(0);label(cars[0].cart,'la locomotive',0,1.44,0);label(cars[1].cart,'le wagon',0,.6,0);
    return async play=>{
      await play('La locomotive démarre.','la locomotive',2.4,k=>run(k*k*.25),lin);
      await play('Les wagons suivent dans le virage !','le wagon',2.4,k=>run(.25+k*.5),lin);
      await play('Un tour complet ! Le train ralentit.','la locomotive',2.4,k=>run(1-(1-k)**2*.25),lin);
    };
  }
};
