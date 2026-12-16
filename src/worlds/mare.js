import { grp, cylY, rail, freeze, sph } from '../kit/geo.js';
import { discovery, oval, sides, ink, blue, red, wood, gold, green } from '../kit/discovery.js';
import { pilot } from '../kit/pilot.js';
import { tone } from '../kit/audio.js';
import { lin } from '../kit/tween.js';
import { sticker, white, mint } from './interiors.js';

const leaf=0x218348,lime=0xa7dd37,water=0x91f4ff;
// Small background pieces use the lighter sphere mesh from the geometry kit.
function detail(g,color,x,y,z,w,h,d){
  const piece=sph(g,.08,color,x,y,z);
  piece.scale.set(w,h,d);
  return piece;
}
function lily(g,x,z,size,bloom=false){
  const pad=grp(g,x,.08,z);pad.scale.setScalar(size);
  cylY(pad,1,.08,leaf,0,.03,0,24);
  for(let i=0;i<8;i++){
    const vein=grp(pad);vein.rotation.y=i*Math.PI/4;
    detail(vein,green,0,.07,.45,.024,.016,.43);
  }
  if(bloom){
    for(let i=0;i<9;i++){
      const petal=grp(pad);petal.rotation.y=i*2*Math.PI/9;
      detail(petal,i%2?0xf776ae:0xffbcdb,0,.37,.31,.16,.17,.48).rotation.x=-.59;
    }
    detail(pad,gold,0,.41,0,.31,.25,.31);
  }
}
function bank(g,ctx){
  for(const s of sides){
    for(let i=0;i<7;i++){
      const b=grp(g,s*(13.81+.34*Math.sin(i)),0,-8.6+2.86*i);
      detail(b,green,0,0,0,1.76,.49,2.38);
      detail(b,i%2?0x9593a0:0xc2b7a4,-s*1.14,.28,0,.72,.68,.85);
      for(let j=-1;j<=1;j++){
        const reed=grp(b,j*.48,.18,j*.33);
        reed.rotation.z=.24*j;
        cylY(reed,.067,3.8,leaf,0,1.9,0);
        detail(reed,wood,0,3.13,.01,.21,.76,.21);
        detail(reed,lime,.37,1,0,.16,1.33,.24).rotation.z=-.42;
      }
    }
    for(let i=0;i<5;i++){
      detail(g,0x189957,s*(1.55+i*2.7),.12,-10.28,1.9,.8,1.65);
      detail(g,green,s*(1.55+i*2.7),.68,-10.28,1.65,1.05,1.22);
    }
    lily(g,s*10.4,-7.5,1.54,true);lily(g,s*10.7,8.35,1.32,true);
    lily(g,s*2.45,1.18,1.18);
    for(let i=0;i<16;i++)detail(g,water,s*(1+((i*7)%11)),.029,-8+i*1.13,.68,.025,.089);
  }
  for(let i=0;i<6;i++)rail(g,[[-1.28,.53,-9+i*.97],[1.28,.53,-9+i*.97]],.51,wood);
  pilot(g,ctx.onUpdate,0,1.04,-5.27,2.63,'garden','listen');
}
function eyes(g,x,y,z,r){
  for(const s of sides){
    oval(g,white,s*x,y,z,r,r,r);
    oval(g,ink,s*x,y,z+.48*r,.79*r,.83*r,.68*r);
    oval(g,white,s*x+.22*r,y+.31*r,z+1.12*r,.18*r,.18*r,.1*r);
  }
}
function tadpole(g,x,y,z,scale){
  const larva=grp(g,x,y,z);larva.scale.setScalar(scale);
  const head=grp(larva);
  oval(head,ink,0,0,0,1.06,.87,1.15);eyes(head,.53,.26,.74,.34);
  oval(head,0x425976,0,.74,-.08,.61,.18,.64);freeze(head);
  const tail=grp(larva,0,0,-.65);
  oval(tail,0x49678a,0,0,-1.47,.38,.55,1.91);
  oval(tail,ink,0,0,-1.17,.41,.32,1.74);freeze(tail);
  return {larva,tail};
}
function frog(g){
  oval(g,green,0,1.52,-.13,1.41,1.34,1.54);
  oval(g,lime,0,1.46,.65,1.2,1.12,.88);
  oval(g,green,0,2.53,.39,1.86,1.04,1.46);
  oval(g,lime,0,2.13,.69,1.56,.66,1.27);
  eyes(g,1,3.15,.84,.67);
  for(const s of sides){
    oval(g,green,s,3.16,.5,.75,.75,.7);
    oval(g,leaf,s*.34,2.89,1.71,.085,.08,.08);
    oval(g,0xf79a88,s*1.29,2.49,1.48,.29,.16,.14);
    rail(g,[[0,2.27,1.96],[.67*s,2.32,1.85],[.91*s,2.47,1.69]],.052,ink);
    oval(g,green,1.35*s,1.09,-.42,.97,.79,1.14).rotation.z=s*.48;
    oval(g,leaf,1.56*s,.57,.07,.84,.24,1.02);
    oval(g,green,s*.87,1.26,.87,.36,.91,.44).rotation.z=s*.19;
    for(let i=-1;i<=1;i++)oval(g,lime,s*.94+i*.24,.49,1.39,.14,.12,.43).rotation.y=i*.31;
    for(let j=0;j<3;j++)oval(g,leaf,s*(1.29+j*.29),1.83,-.4,.15,.13,.16);
  }
  freeze(g);
}
export default discovery('mare','La mare','Viens observer la mare sans déranger ses habitants. Comment grandit la grenouille ?',
 ['#50d5dc','#0eabae','#166995'],bank,{
  oeufs:{name:'Les œufs',verb:'Observer',at:[-6.7,-4.4],height:3.2,width:11,elevation:.87,
    use:'De petits têtards sortent des œufs.',how:'Dans cette mare, la grenouille a pondu ses œufs dans l’eau. Les petits s’y développent pendant plusieurs jours.',
    icon:sticker([0,1,2,3,4,5].map(i=>'<circle fill="#9decfb" cx="'+(29+i%3*30)+'" cy="'+(23+Math.floor(i/3)*31)+'" r="15"/><circle fill="#344565" cx="'+(29+i%3*30)+'" cy="'+(23+Math.floor(i/3)*31)+'" r="7"/>').join('')),
    model(g,label){
      const eggs=[];
      for(let j=0;j<3;j++)for(let i=-1;i<=1;i++){
        const egg=grp(g,i*1.51+(j%2)*.48-.5,.39,j*1.41-1.78);
        oval(egg,water,0,0,0,.87,.74,.84);
        oval(egg,ink,0,.56,.27,.39,.39,.39);
        oval(egg,white,-.36,.53,.49,.11,.11,.11);
        freeze(egg);eggs.push(egg);
      }
      const babies=[6,8].map(i=>{
        const baby=tadpole(g,0,.53,0,.43);
        baby.larva.visible=false;baby.egg=eggs[i];return baby;
      });
      label(g,'les œufs',0,.87,-1);
      return async play=>{
        for(const b of babies){b.egg.visible=true;b.larva.visible=false}
        await play('Dans les œufs, les petits grandissent.','les œufs',1.8,k=>eggs.forEach(e=>e.scale.setScalar(1+.058*Math.sin(k*4*Math.PI))));
        await play('Quelques jours plus tard, deux têtards sortent !',null,2.9,k=>babies.forEach((b,i)=>{
          const s=sides[i];
          b.egg.visible=false;b.larva.visible=true;
          b.larva.position.set(b.egg.position.x+s*k*2,.53,1.04+2.3*k);
          b.larva.rotation.y=s*.78;b.tail.rotation.y=.56*Math.sin(6*Math.PI*k);
        }),lin);
      };
    }},
  tetard:{name:'Le têtard',verb:'Grandir',at:[6.5,-4.1],height:3,width:11,elevation:.82,
    use:'Le têtard nage avec sa queue.',how:'Au fil des semaines, les pattes arrière apparaissent, puis les pattes avant. La queue devient de plus en plus petite.',
    icon:sticker('<path fill="#375084" d="M66 31Q102 31 103 8Q116 52 65 54Z"/><ellipse cx="43" cy="41" rx="29" ry="25" fill="#263653"/><circle fill="white" cx="30" cy="35" r="9"/><circle cx="27" cy="36" r="4"/>'),
    model(g,label){
      const {larva,tail}=tadpole(g,0,1,1,1.31);larva.rotation.y=-.31;
      const legs=[-1,1].map(j=>{
        const pair=grp(larva,0,-.18,.54*j);
        for(const s of sides){
          rail(pair,[[s*.56,0,0],[s*1.32,.29,.17],[s*1.57,-.17,-.41]],.18,green);
          for(let i=-1;i<=1;i++)oval(pair,lime,s*1.61+i*.12,-.17,-.56,.084,.085,.28);
        }
        pair.visible=false;return freeze(pair);
      });
      label(tail,'la queue',0,0,-1.85);
      label(legs[0],'les pattes',1.32,.29,.17,false);
      return async play=>{
        legs.forEach(pair=>pair.visible=false);tail.scale.setScalar(1);
        await play('La queue remue pour nager.','la queue',1.8,k=>tail.rotation.y=.57*Math.sin(4*Math.PI*k),lin);
        for(const [i,pair] of legs.entries()){
          pair.visible=true;
          await play(i?'Puis deux pattes devant.':'Des semaines passent. Deux pattes poussent derrière.','les pattes',1.6,k=>pair.scale.setScalar(Math.max(.01,k)));
        }
        await play('La queue devient toute petite.','la queue',1.8,k=>tail.scale.setScalar(1-.73*k));
      };
    }},
  grenouille:{name:'La grenouille',verb:'Sauter',at:[-6.4,5.9],height:4.4,width:13,
    use:'La grenouille saute avec ses longues pattes arrière.',how:'La jeune grenouille a perdu sa queue. Elle peut bondir sur une feuille de nénuphar.',
    icon:sticker('<ellipse cx="60" cy="44" rx="42" ry="27" fill="#83d242"/><circle cx="39" cy="25" r="16" fill="white"/><circle cx="81" cy="25" r="16" fill="white"/><circle cx="39" cy="25" r="7"/><circle cx="81" cy="25" r="7"/><path fill="none" d="M41 49Q60 67 79 49"/>'),
    model(g,label){
      const pads=grp(g);
      for(const s of sides)lily(pads,s*2.83,0,2.75);
      freeze(pads);
      const animal=grp(g,-2.83,.08,0);frog(animal);
      label(animal,'les pattes',1.61,1.05,.26,false);label(g,'le nénuphar',-2.83,.25,1.96);
      return async play=>{
        animal.position.x=-2.83;
        await play('Elle plie ses pattes arrière.','les pattes',1.15,k=>animal.scale.y=1-.31*k);
        tone(215,0,.37,'sine',.14,520);
        await play('Hop ! Sur l’autre feuille !','le nénuphar',1.28,k=>{
          animal.scale.y=.69+.31*Math.min(1,5*k);
          animal.position.set(-2.83+5.66*k,.08+10*k*(1-k),0);
          animal.rotation.y=.73*Math.sin(k*Math.PI);
        },lin);
      };
    }},
  libellule:{name:'La libellule',verb:'Voler',at:[6.5,5.7],height:5,width:12,elevation:.85,
    use:'La libellule vole avec quatre ailes.',how:'Elle peut rester sur place en battant des ailes, puis changer de direction.',
    icon:sticker('<path fill="#96eaff" d="M60 35Q13 -5 9 23Q7 39 60 35Q12 39 18 58Q31 75 60 35Q89 75 102 58Q108 39 60 35Q113 39 111 23Q107 -5 60 35Z"/><rect fill="#368aea" x="55" y="12" width="10" height="62" rx="5"/><circle cx="60" cy="17" r="11" fill="#2bc1ac"/>'),
    model(g,label){
      const pads=grp(g);lily(pads,0,0,2.72);freeze(pads);
      const body=grp(g,0,1,0),shell=grp(body);
      for(let i=0;i<8;i++)oval(shell,i%2?blue:ink,0,0,-.47*i,.37-i*.025,.34-i*.022,.41);
      oval(shell,mint,0,0,.65,.59,.56,1);
      oval(shell,blue,0,0,1.74,.81,.56,.68);
      eyes(shell,.49,.21,1.91,.46);
      const wings=sides.map(s=>{
        const w=grp(body,s*.27,.2,.61);
        for(const j of sides){
          rail(shell,[[0,0,.78],[s*.75,-.26,.78+j*.46],[s*.96,-.73,.78+j*.68]],.055,ink);
          const joint=grp(w,0,0,j*.36);joint.rotation.y=-s*j*.26;
          oval(joint,water,1.94*s,0,0,2.04,.105,.55);
          rail(joint,[[0,0,0],[s*2,.11,0],[3.77*s,0,0]],.04,blue);
          oval(joint,red,3.39*s,.078,.19,.16,.033,.1);
        }
        return freeze(w);
      });
      freeze(shell);label(wings[0],'les ailes',-2,0,.68);
      function fly(k){
        wings.forEach((w,i)=>w.rotation.z=sides[i]*.66*Math.sin(k*Math.PI*22));
        body.position.y=1+2.36*Math.min(1,k*4,(1-k)*4);
        body.rotation.y=.9*Math.sin(k*2*Math.PI);
      }
      return async play=>{
        await play('Deux ailes de chaque côté. Ça fait quatre !','les ailes',2,k=>fly(k*.5),lin);
        await play('Elle tourne et se repose sur la feuille.',null,2,k=>fly(.5+.5*k),lin);
      };
    }}
 });
