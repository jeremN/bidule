import { grp, box, cylY, cylZ, rbox, rail, freeze } from '../kit/geo.js';
import { discovery, oval, ring, sides, ink, blue, red, cream, wood, gold, green } from '../kit/discovery.js';
import { pilot } from '../kit/pilot.js';
import { tone } from '../kit/audio.js';
import { sticker, mint, white } from './interiors.js';

const plank=0xec9e51,pink=0xf95a92;
function apple(g,x,y,z,color=red){
  const fruit=grp(g,x,y,z);
  for(const s of sides)oval(fruit,color,.21*s,0,0,.57,.72,.69).rotation.z=-s*.18;
  cylY(fruit,.066,.46,wood,0,.78,0).rotation.z=-.21;
  oval(fruit,0x269249,.33,.89,0,.38,.16,.18).rotation.z=.34;
  oval(fruit,cream,-.32,.32,.6,.095,.15,.044);
  return fruit;
}
function table(g){
  rbox(g,9,.36,4,.12,plank,0,1.8,0);
  for(let i=0;i<8;i++)box(g,1.1,1.76,3.8,i%2?wood:plank,(i-3.5)*1.1,.89,0);
  for(const s of sides)box(g,.24,1.78,.24,wood,4.27*s,.9,1.94);
  box(g,9,.24,.25,wood,0,.21,1.94);
}
function flower(g,x,y,z,color){
  const stem=grp(g,x,y,z);
  cylY(stem,.068,2.95,0x288749,0,1.48,0);
  for(const s of sides)oval(stem,green,.31*s,1.75+s*.23,0,.5,.18,.19).rotation.z=s*.64;
  const bloom=grp(stem,0,3,0);
  bloom.rotation.x=-.57;
  for(let j=0;j<7;j++){
    const a=2*Math.PI*j/7;
    oval(bloom,color,.49*Math.cos(a),.49*Math.sin(a),0,.41,.26,.17).rotation.z=a;
  }
  oval(bloom,gold,0,0,.14,.33,.33,.23);
  return stem;
}
function square(g,ctx){
  for(const s of sides){
    const stall=grp(g,7*s,0,-8);
    for(const t of sides)cylY(stall,.16,6.6,wood,t*4.77,3.3,0);
    for(let i=-5;i<=5;i++){
      const c=i%2?white:s<0?red:mint;
      rbox(stall,1.02,.37,4.6,.11,c,i,6.6,0).rotation.x=.17;
      cylZ(stall,.5,.23,c,i,6.16,2.23);
    }
    const tree=grp(g,s*13.8,0,-7.7);
    cylY(tree,.36,4,wood,0,2,0);
    for(let i=-1;i<=1;i++)oval(tree,i?green:0x289555,i*.79,4.62-i*i*.96,0,1.36,2,1.57);
    for(let i=-1;i<=1;i++)flower(g,s*13.9,0,i*1.65+3,i?white:pink);
    for(let i=0;i<5;i++)cylY(g,1.13,.09,cream,s*1.32,.05,-8+i*4,6);
  }
  pilot(g,ctx.onUpdate,-1.15,0,-3.6,3.42,'garden','point');
}
function basket(g,x,y,z){
  const b=grp(g,x,y,z);
  rbox(b,3.88,.18,2.74,.08,wood,0,.09,0);
  for(const s of sides){
    for(let j=0;j<3;j++){
      box(b,3.98,.32,.14,j%2?wood:plank,0,.23+j*.38,1.33*s);
      box(b,.16,.32,2.58,j%2?wood:plank,1.88*s,.23+j*.38,0);
    }
    for(const t of sides)box(b,.2,1.2,.24,wood,1.76*s,.6,t*1.21);
  }
  rail(b,[[-1.88,.8,-.81],[-1.88,2.05,-.81],[-1.23,2.71,-.81],[1.23,2.71,-.81],[1.88,2.05,-.81],[1.88,.8,-.81]],.11,wood);
}
export default discovery('marche','Le marché','Bonjour ! Deux pommes, s’il vous plaît. Allons faire les courses.',
 ['#f4daa6','#dcb075','#bd7848'],square,{
  etal:{name:'L’étal',verb:'Choisir',at:[-7,-3.9],height:5,width:12,
    use:'Je demande deux pommes au marchand.',how:'L’étal est la table où le marchand dispose les fruits et les légumes.',
    icon:sticker('<path fill="#f53131" d="M56 32C22 3 6 65 54 62Q78 59 56 32M67 30C101 2 116 65 65 61Q47 58 67 30Z"/><path fill="#73ce54" d="M60 32Q28 24 36 7Q56 5 60 32Q75 5 94 12Q96 29 60 32Z"/><path fill="#f4a24e" d="M14 48H106V71H14Z M15 59H105"/>'),
    model(g,label){
      const stall=grp(g);table(stall);
      basket(stall,2.25,2,0);
      for(const s of sides){
        apple(stall,-2.16+s*.9,2.69,-.99,green);
        box(stall,.24,1,3.59,wood,-2.16+s*2,2.46,0);
      }
      for(let j=0;j<2;j++)box(stall,4.17,.29,.2,plank,-2.16,2.16+j*.38,1.78);
      freeze(stall);
      const apples=sides.map(s=>freeze(apple(g,-2.16+s*.87,2.69,.75)));
      label(g,'la cagette',-2,2.56,1.78);label(g,'le panier',2.25,3,1.33);
      function move(i,k){
        apples[i].position.set(-2.16+sides[i]*.87+4.41*k,2.69+.22*k+2.35*Math.sin(k*Math.PI),.75-.48*k);
      }
      return async play=>{
        move(0,0);move(1,0);
        await play('Une pomme rouge.','la cagette',1.65,k=>move(1,k));
        await play('Et deux ! Merci !','le panier',1.65,k=>move(0,k));
      };
    }},
  balance:{name:'La balance',verb:'Peser',at:[7,-3.9],height:6,width:12,
    use:'La marchande pèse les deux pommes.',how:'Quand on ajoute une pomme, le plateau descend et l’aiguille tourne.',
    icon:sticker('<path fill="#54cbbb" d="M38 23H82L98 70H22Z"/><path fill="#deedff" d="M16 8H104L90 24H30Z"/><circle fill="#fff3cd" cx="60" cy="47" r="20"/><path stroke="#e84130" stroke-width="6" d="M60 47L71 36"/>'),
    model(g,label){
      const base=grp(g);
      rbox(base,6,.49,4,.22,ink,0,.29,0);
      rbox(base,5.36,3.22,3.69,.4,mint,0,1.87,0);
      cylZ(base,1.67,.31,ink,0,1.92,1.85,36);
      cylZ(base,1.51,.35,cream,0,1.92,1.86,36);
      for(let i=-6;i<=6;i++){
        const tick=grp(base,0,1.92,2.07);tick.rotation.z=i*.31;
        box(tick,.073,i%3?.18:.37,.08,i===0?red:ink,0,1.24,0);
      }
      cylZ(base,.22,.21,gold,0,1.92,2.19);
      freeze(base);
      const needle=grp(g,0,1.92,2.15),tray=grp(g,0,4.58,0);
      box(needle,.13,1.36,.1,red,0,.5,0);
      cylY(tray,.48,1.4,ink,0,-.7,0);
      cylY(tray,2.41,.25,white,0,0,0,36);
      ring(tray,blue,0,.14,0,2.34,.12).rotation.x=Math.PI/2;freeze(tray);
      const apples=sides.map(s=>freeze(apple(g,s*.88,5.42,0)));
      apples.forEach(a=>a.visible=false);
      label(needle,'l’aiguille',0,1,0);label(tray,'le plateau',-2,0,0);
      function weigh(n){
        tray.position.y=4.58-.36*n;
        needle.rotation.z=-.62*n;
        apples.forEach((a,i)=>{
          const k=Math.max(0,Math.min(1,(n-i)*1.4));
          a.visible=k>0;a.scale.setScalar(Math.max(.01,k));a.position.y=tray.position.y+.84+1.4*(1-k);
        });
      }
      return async play=>{
        weigh(0);
        await play('Une pomme sur le plateau.','le plateau',1.58,weigh);
        await play('Avec deux pommes, c’est plus lourd !','l’aiguille',1.85,k=>weigh(1+k));
      };
    }},
  caisse:{name:'La caisse',verb:'Payer',at:[7,6],height:5.7,width:13,
    use:'Je paie mes pommes et je prends mon panier.',how:'La caissière range la pièce dans le tiroir et me donne un ticket.',
    icon:sticker('<path fill="#4ab7f7" d="M25 25H94L106 68H14Z"/><path fill="#fff" d="M33 8H86V25H33Z"/><path fill="#f9cb34" d="M16 49H104V68H16Z"/><path d="M49 58H71M37 37H38M59 37H60M81 37H82" stroke-width="7"/>'),
    model(g,label){
      const frame=grp(g);
      table(frame);
      const register=grp(frame,-1.93,2,0);
      rbox(register,4.32,2.3,3.2,.29,blue,0,1.17,0);
      rbox(register,4.03,1.29,1.08,.22,ink,0,2.83,-.84);
      rbox(register,2.84,.77,.13,.06,mint,-.28,2.83,-.29);
      for(let i=0;i<5;i++)for(let j=0;j<2;j++)rbox(register,.55,.21,.53,.07,i===4?gold:white,(i-2)*.75,2.37,.25+j*.79);
      box(register,1.45,.14,.19,ink,.21,3.51,-.85);
      basket(frame,2.24,2,0);
      for(const s of sides)apple(frame,2.24+s*.87,2.92,.17);
      freeze(frame);
      const drawer=grp(g,-1.93,2.28,1.58);
      rbox(drawer,4,.93,.29,.12,ink,0,.45,0);
      box(drawer,1.41,.18,.24,gold,0,.48,.21);
      box(drawer,3.86,.21,2.51,ink,0,.1,-1.32);
      for(let i=-1;i<=1;i++)box(drawer,.12,.48,2.42,mint,i*1.02,.25,-1.32);
      freeze(drawer);
      const coin=grp(g,-1.38,4,3.2);
      cylZ(coin,.77,.14,gold,0,0,0,28);ring(coin,cream,0,0,.08,.56,.05);freeze(coin);
      const ticket=grp(g,-1.72,5.51,-.85);
      box(ticket,1.28,1.58,.08,white,0,.79,0);
      for(let i=0;i<4;i++)box(ticket,.9,.085,.09,ink,0,.29+i*.32,0);
      freeze(ticket);ticket.visible=false;
      label(coin,'la pièce',0,0,0,false);label(drawer,'le tiroir',0,.44,0);label(ticket,'le ticket',0,1,0,false);
      return async play=>{
        ticket.visible=false;coin.visible=true;coin.scale.setScalar(1);coin.position.y=4;
        tone(781,.55,.23,'sine',.14);
        await play('La caissière ouvre le tiroir.','le tiroir',1,k=>drawer.position.z=1.58+2.44*k);
        await play('Voici la pièce.','la pièce',1.36,k=>{
          coin.position.y=4-1.42*k;coin.scale.setScalar(1-.5*k);coin.rotation.x=k*Math.PI/2;
        });
        coin.visible=false;coin.rotation.x=0;ticket.visible=true;
        await play('Merci ! Voici ton ticket.','le ticket',1.52,k=>{
          drawer.position.z=4.02-2.44*k;ticket.scale.y=Math.max(.01,k);
        });
      };
    }},
  bouquet:{name:'Le bouquet',verb:'Composer',at:[-7,6],height:5,width:12,
    use:'La fleuriste réunit les fleurs en bouquet.',how:'Un ruban tient les tiges ensemble.',
    icon:sticker('<path stroke="#2d9a51" stroke-width="6" d="M60 70L30 28M60 70V21M60 70L90 28"/><circle cx="30" cy="28" r="16" fill="#ff7979"/><circle cx="60" cy="20" r="16" fill="#ffcc33"/><circle cx="90" cy="28" r="16" fill="#ff8abb"/><path fill="#f63736" d="M43 49L79 65V49L43 65Z"/>'),
    model(g,label,ctx){
      pilot(g,ctx.onUpdate,-3.8,0,0,2.78,'garden','point');
      const bunch=[red,white,pink,white,red].map((c,i)=>freeze(flower(g,i*1.48-2.24,0,0,c)));
      const bow=grp(g,.72,1.21,.38);
      for(const s of sides)oval(bow,blue,s*.5,0,0,.59,.41,.21).rotation.z=s*.25;
      oval(bow,gold,0,0,.19,.31,.31,.22);freeze(bow);bow.visible=false;
      label(g,'les tiges',.72,1.12,0,false);label(bow,'le ruban',0,0,0,false);
      return async play=>{
        bow.visible=false;
        await play('La fleuriste rassemble les tiges.','les tiges',2,k=>bunch.forEach((b,i)=>{
          b.position.x=.72+(i-2)*(1.48-1.8*k);
          b.position.y=k*(1.16-.17*(i-2)**2);
          b.rotation.z=-.57*(i-2)*k;
        }));
        bow.visible=true;
        await play('Un ruban pour tenir le bouquet !','le ruban',1.2,k=>bow.scale.setScalar(Math.max(.01,k)));
      };
    }}
 });
