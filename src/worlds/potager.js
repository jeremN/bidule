import { ConeGeometry } from 'three';
import { grp, box, cylY, add, freeze, rail, rbox } from '../kit/geo.js';
import { discovery, oval, ring, sides, ink, blue, red, cream, wood, gold, green } from '../kit/discovery.js';
import { pilot } from '../kit/pilot.js';
import { lin } from '../kit/tween.js';

const leaf=0x248946, soil=0x84472d, orange=0xff8522;

function leaves(g,x,y,z,size=1){
  const crown=grp(g,x,y,z);
  crown.scale.setScalar(size);
  for(let i=0;i<7;i++){
    const sprig=grp(crown);sprig.rotation.y=i*2.4;
    oval(sprig,i%2?green:leaf,.47,.74,0,.32,1,.21).rotation.z=-.42-i*.065;
  }
}
function flower(g,x,h,z,color){
  cylY(g,.09,h,leaf,x,h/2,z);
  for(const s of sides)oval(g,green,x+s*.43,h*.5,z,.24,.68,.18).rotation.z=-s*.85;
  const bloom=grp(g,x,h,z);bloom.rotation.x=-.59;
  for(let i=0;i<8;i++){
    const petal=grp(bloom);petal.rotation.z=i*Math.PI/4;
    oval(petal,color,0,.66,0,.37,.61,.22);
  }
  oval(bloom,gold,0,0,.18,.55,.55,.34);
}
function landscape(g,ctx){
  for(const y of [.65,1.79])box(g,29,.28,.18,wood,0,y,-10.9);
  for(let i=-9;i<=9;i++)rbox(g,.98,2.7,.19,.09,cream,i*1.52,1.35,-10.74);
  for(const s of sides){
    for(let i=0;i<8;i++)leaves(g,s*14.15,0,-8+i*2.4,.84+.24*Math.cos(i));
    for(let i=-2;i<=2;i++)rbox(g,2.15,.18,1.59,.08,0xffd798,s*(1.62+2.55*(i+2)),.09,.4);
    for(let i=0;i<3;i++)flower(g,s*(11+i),3.7+.61*Math.sin(i),-8.6,gold);
    rbox(g,10.5,.4,6,.17,wood,s*7,.23,-5);
    rbox(g,10,.34,5.48,.15,soil,s*7,.36,-5);
  }
  for(let i=0;i<8;i++)rbox(g,2.48,.18,1.94,.08,0xffd798,0,.1,-8.6+2.53*i);
  pilot(g,ctx.onUpdate,-.2,.22,-4,2.4,'garden','point');
}
function bed(g){
  const frame=grp(g);
  rbox(frame,10.5,3.8,5.6,.24,soil,0,1.91,-.6);
  for(const s of sides){
    for(let j=0;j<4;j++)box(frame,.26,.88,5.74,wood,s*5.25,.51+j*.94,-.6);
    box(frame,.42,4.2,.44,0xe29d4e,s*5.22,2.1,2.25);
  }
  for(let i=0;i<26;i++)oval(frame,i%2?0xb57241:0x633922,4.68*Math.sin(17*i),1.85+1.6*Math.cos(23*i),2.18,.18,.12,.068);
  for(let i=-2;i<=2;i++){
    leaves(frame,i*1.92,3.75,-1.7,.85);
    for(const s of sides)rail(frame,[[i*1.92,3.81,2.22],[i*1.92+.19*s,3.34,2.25],[i*1.92+.67*s,3.05,2.25]],.045,0xffdf97);
  }
  freeze(frame);
}

export default discovery('potager','Le potager','Au-dessus et sous la terre, qui habite le potager ?',
  ['#a9d951','#8bc65c','#66b34e'],landscape,{
    arrosoir:{name:'L’arrosoir',verb:'Arroser',at:[-7,-5],height:6,width:13,
      use:'La plante a besoin d’eau et de lumière pour grandir.',
      how:'Les racines prennent de l’eau dans la terre. Regarde le pied de tomate pousser en accéléré !',
      model(g,label){
        const can=grp(g,-2.75,3.25,0);
        cylY(can,1.28,2.37,blue,0,0,0,32);
        cylY(can,1.12,.1,ink,0,1.19,0);
        for(const y of [-1.12,1.16])ring(can,0x62dafa,0,y,0,1.26,.1).rotation.x=Math.PI/2;
        ring(can,blue,-1.15,.18,0,1.03,.22);
        rail(can,[[.9,-.76,0],[3.1,1.26,0]],.28,blue);
        oval(can,cream,3.14,1.27,0,.25,.58,.58).rotation.z=.73;
        freeze(can);
        const vine=grp(g,2,.52,0);
        cylY(vine,.12,4.42,leaf,0,2.21,0);
        for(let i=0;i<5;i++){
          const s=i%2?1:-1;
          oval(vine,leaf,s*.63,1.2+i*.72,0,.94,.33,.41).rotation.z=s*.51;
          if(i<3){
            oval(vine,red,s*.78,1.11+i*.94,.58,.69,.66,.69);
            leaves(vine,s*.78,1.67+i*.94,.58,.23);
          }
        }
        freeze(vine);
        const drops=Array.from({length:15},()=>oval(g,0x52ceff,0,0,0,.11,.21,.11));
        drops.forEach(d=>d.visible=false);
        label(can,'le bec',3.1,1.25,0);label(vine,'les tomates',.78,2,.58);
        return async play=>{
          vine.scale.setScalar(.32);
          await play('On incline l’arrosoir.','le bec',1.25,k=>can.rotation.z=-.78*k);
          await play('L’eau pénètre dans la terre.','le bec',2.4,k=>drops.forEach((d,i)=>{
            const f=(k*3+i/15)%1;
            d.visible=k<.99;d.position.set(.49+1.25*f,.61+1.32*(1-f*f),.46*Math.cos(i));
          }),lin);
          await play('Au fil des jours, les tomates grossissent !','les tomates',2.6,k=>{
            vine.scale.setScalar(.32+.68*k);can.rotation.z=-.78*(1-k);
          });
        };
      }},
    abeille:{name:'L’abeille',verb:'Butiner',at:[7,-5],height:6,width:13,
      use:'L’abeille cherche du nectar dans les fleurs.',
      how:'Du pollen se colle à ses poils. Elle en transporte d’une fleur à l’autre.',
      model(g,label,ctx){
        const garden=grp(g);
        for(let i=-2;i<=2;i++)flower(garden,i*1.88,i%2?2.45:3.37,i%2?-1.26:.45,i%2?cream:0xff6997);
        freeze(garden);
        const bee=grp(g,-3.6,5.35,1);
        oval(bee,gold,0,0,0,1.19,.8,.76);
        for(const x of [-.61,.12])oval(bee,ink,x,0,0,.23,x<0?.74:.82,x<0?.7:.78);
        oval(bee,gold,.99,.08,0,.68,.68,.66);
        const wings=sides.map(s=>{
          oval(bee,ink,1.3,.24,s*.51,.17,.22,.11);
          oval(bee,cream,1.35,.31,s*.6,.05,.06,.04);
          rail(bee,[[1.18,.52,s*.22],[1.41,.97,s*.46]],.046,ink);
          oval(bee,ink,1.41,.97,s*.46,.079,.079,.079);
          for(let j=-1;j<=1;j++){
            const x=j*.48;
            rail(bee,[[x,-.39,s*.38],[x-.15,-.68,s*.66],[x-.36,-.9,s*.6]],.048,ink);
          }
          const wing=grp(bee,-.12,.52,.23*s);
          oval(wing,0xbaf8ff,-.13,.53,s*.44,.65,.82,.16).rotation.x=s*.72;
          oval(wing,0x8cddf4,-.71,.31,s*.31,.43,.48,.12).rotation.x=s*.72;
          return freeze(wing);
        });
        ctx.onUpdate((dt,t)=>wings.forEach((o,i)=>o.rotation.x=sides[i]*.42*Math.sin(17*t)));
        const pollen=grp(bee);
        for(let i=0;i<7;i++)oval(pollen,0xffbe15,.39*Math.sin(i),-.71,.51*Math.cos(i),.15,.15,.15);
        const deposited=grp(g,3.76,3.63,.88);
        for(let i=0;i<8;i++)oval(deposited,0xfff897,.36*Math.cos(i*2.4),.31*Math.sin(i*2.4),.08,.14,.14,.14);
        freeze(deposited);
        deposited.visible=pollen.visible=false;
        label(bee,'les ailes',0,1,0);label(g,'la fleur',3.75,4.14,.11);
        return async play=>{
          deposited.visible=pollen.visible=false;
          await play('Un peu de pollen se colle à l’abeille.','les ailes',2,k=>{
            bee.position.set(-3.6,5.35-1.09*k,1.45);pollen.visible=k>.7;
          });
          await play('Elle emporte le pollen sur une autre fleur.','la fleur',3.4,k=>{
            bee.position.set(-3.6+7.25*k,4.26+2.54*Math.sin(k*Math.PI),1.45);pollen.visible=k<.96;
          });
          deposited.visible=true;
          await play('Le pollen reste sur la fleur.','la fleur',2.6,k=>{
            bee.rotation.y=Math.PI*Math.min(1,k*6)+Math.PI*Math.max(0,6*k-5);
            bee.position.set(3.65-7.25*k,4.26+1.09*k+1.53*Math.sin(Math.PI*k),1.45);
          });
        };
      }},
    carotte:{name:'La carotte',verb:'Récolter',at:[-7,5.4],height:7,width:14,
      use:'La partie orange de la carotte est une racine.',
      how:'La racine grossit sous terre. Les feuilles vertes poussent au-dessus.',
      model(g,label){
        bed(g);
        const carrots=[-3,0,3].map(x=>{
          const root=grp(g,x,3.66,2.31);
          const cone=add(root,new ConeGeometry(.85,2.85,18),orange,0,-1.36,0);
          cone.rotation.z=Math.PI;
          oval(root,orange,0,-.08,0,.85,.39,.85);
          for(let j=0;j<4;j++)oval(root,0xe35c1c,.17*(j%2?1:-1),-.38-j*.45,.67-.13*j,.28,.044,.085);
          leaves(root,0,.08,0,1.21);freeze(root);return root;
        });
        const main=carrots[1];
        label(main,'les feuilles',0,1.56,0);label(main,'la racine',0,-1.15,.57);
        return async play=>{
          main.position.y=3.66;
          await play('Sous la terre, la racine grossit.','la racine',2.6,k=>main.scale.setScalar(.27+.73*k));
          await play('On tire doucement… Voilà la carotte !','les feuilles',2.3,k=>{
            main.position.y=3.66+3.12*k;main.rotation.z=.12*Math.sin(4*Math.PI*k);
          });
        };
      }},
    ver:{name:'Le ver de terre',verb:'Creuser',at:[7,5.4],height:4.7,width:14,elevation:16*Math.PI/180,
      use:'Le ver de terre creuse des galeries.',
      how:'Il allonge son corps puis le raccourcit. Ses galeries laissent passer l’air et l’eau.',
      model(g,label){
        bed(g);
        const path=x=>1.83+.69*Math.sin(x*1.35);
        const tunnel=Array.from({length:41},(_,i)=>oval(g,0x492423,-4+i*.2,path(-4+i*.2),2.25,.57,.53,.2));
        const worm=Array.from({length:14},(_,i)=>{
          const part=grp(g);const r=i===0?.48:i===5?.42:.34;
          oval(part,i===5?0xd54764:0xff8993,0,0,0,r,r,r);
          if(!i)for(const x of [-.15,.15])oval(part,ink,x,.1,.414,.061,.092,.04);
          return part;
        });
        function move(k){
          const x=-1.42+5.46*k;
          tunnel.forEach((o,i)=>o.visible=-4+i*.2<=x);
          worm.forEach((o,i)=>{
            const u=x-i*(.192+.027*Math.sin(22*k-i*.26));
            o.position.set(u,path(u),2.64);
          });
        }
        move(.62);
        label(worm[0],'la tête');label(g,'la galerie',-3,path(-3),2.36);
        return async play=>{
          await play('Le ver de terre avance.','la tête',3,k=>move(k*.55),lin);
          await play('Regarde la galerie derrière lui !','la galerie',2.7,k=>move(.55+.45*k),lin);
        };
      }}
  });
