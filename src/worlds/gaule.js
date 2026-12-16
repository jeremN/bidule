import { LatheGeometry, Vector2 } from 'three';
import { grp, box, cylX, cylY, cylZ, rbox, freeze, add } from '../kit/geo.js';
import { discovery, oval, ring, sides, ink, blue, red, cream, wood, gold, green } from '../kit/discovery.js';
import { pilot } from '../kit/pilot.js';
import { lin } from '../kit/tween.js';
import { sticker, white } from './interiors.js';

const stone=0xeab984,ochre=0xc68856,clay=0xd35d33,water=0x44c6f5,leaf=0x207953;
function jug(g,x,y,z,size){
  const pot=grp(g,x,y,z);pot.scale.setScalar(size);
  const profile=[[0,0],[.69,0],[.69,.13],[.58,.22],[.84,.5],[1.04,1],[1.06,1.42],[.93,1.74],[.52,2.1],[.47,2.47],[.61,2.52],[.61,2.69],[.39,2.69],[.36,2.48],[.39,2],[.86,1.5],[.79,.67],[0,.24]];
  add(pot,new LatheGeometry(profile.map(p=>new Vector2(...p)),32),clay);
  for(const s of sides){
    const handle=ring(pot,clay,s*.86,1.99,0,.49,.11);
    handle.scale.y=.94;
  }
  for(const [h,r] of [[.77,.96],[1.53,1.035],[2.6,.59]])ring(pot,cream,0,h,0,r,.059).rotation.x=Math.PI/2;
  for(let i=0;i<12;i++){
    const motif=grp(pot);motif.rotation.y=i*Math.PI/6;
    box(motif,.29,.29,.064,cream,0,1.16,1.05).rotation.z=Math.PI/4;
  }
  return freeze(pot);
}
function town(g,ctx){
  for(const s of sides){
    const home=grp(g,s*7.6,0,-9.41);
    rbox(home,12.41,4.14,3.8,.12,cream,0,2.09,0);
    box(home,12.6,.74,3.86,clay,0,.52,0);
    for(let i=-2;i<=2;i++){
      const window=grp(home,i*2.52,0,2);
      box(window,1.49,i?1.56:3,.21,wood,0,i?2.36:1.5,0);
      if(i){
        box(window,1.22,1.31,.25,ink,0,2.36,0);
        for(let j=-1;j<=1;j++)box(window,.09,1.35,.1,wood,j*.34,2.36,.16);
      }else cylZ(window,.13,.19,gold,.42,1.29,.17);
    }
    for(const t of sides){
      const slope=grp(home,0,4.63,t*1.17);slope.rotation.x=t*.43;
      box(slope,13,.29,2.78,clay,0,0,0);
      for(let j=-12;j<=12;j++)cylZ(slope,.14,2.77,0xf4824b,j*.53,.13,0,8);
    }
    cylX(home,.21,13,clay,0,5.24,0);
    for(let j=-1;j<=1;j++){
      const tree=grp(g,s*13.7,0,4.8*j);
      cylY(tree,.28,2.52,wood,0,1.26,0);
      oval(tree,j?leaf:green,0,3.49,0,1.24,2.88,1.09);
      oval(tree,green,0,.23,0,1.93,.36,1.78);
    }
  }
  for(let i=0;i<13;i++)for(const s of sides)box(g,1.32,.08,1.39,i%2?stone:cream,s*.73,.04,-9.17+1.5*i);
  pilot(g,ctx.onUpdate,0,.09,-.85,3.17,'','point');
}
function arch(g,x){
  const bridge=grp(g,x,0,0);
  for(let i=0;i<13;i++){
    const block=grp(bridge,0,2.32,0);block.rotation.z=(i-6)*Math.PI/13;
    box(block,.47,.86,1.67,i%2?cream:stone,0,1.99,0);
  }
  for(const s of sides)for(let i=1;i<=3;i++)
    box(bridge,.41,1.21,1.5,stone,s*(2.29-.39*i),4.09+.18*i,0);
}
export default discovery('gaule','La Gaule romaine','Bienvenue en Gaule romaine, il y a près de deux mille ans ! Comment allait-on chercher de l’eau en ville ?',
 ['#ffda99','#d79561','#c07348'],town,{
  potier:{name:'Le potier',verb:'Façonner',at:[-7,5.68],height:5.54,width:12,
    use:'Le potier façonne une cruche en argile.',how:'Le potier fait tourner son tour. Il donne sa forme à l’argile puis ajoute les anses. La cruche doit sécher et cuire dans un four.',
    icon:sticker('<ellipse cx="60" cy="68" rx="43" ry="7" fill="#ca9751"/><path fill="none" stroke="#ad4926" stroke-width="8" d="M47 19Q12 11 35 45M73 19Q108 11 85 45"/><path fill="#ed7336" d="M44 7H76Q68 20 84 32Q97 48 75 63H45Q23 48 36 32Q52 20 44 7Z"/><path stroke="#ffe8b1" d="M32 39H88M34 49H86"/>'),
    model(g,label){
      const table=grp(g);
      cylY(table,2.41,.4,wood,0,.26,0,28);
      cylY(table,.51,1.37,ochre,0,1.09,0);
      for(const s of sides)cylY(table,.18,1.28,wood,1.43*s,.98,0);
      freeze(table);
      const wheel=grp(g,0,1.76,0);
      cylY(wheel,2.54,.38,wood,0,0,0,36);
      for(let i=0;i<12;i++)cylY(wheel,.12,.43,gold,2.22*Math.cos(i*Math.PI/6),0,2.22*Math.sin(i*Math.PI/6));
      const lump=oval(wheel,clay,0,.69,0,1.42,.55,1.42);
      const pot=jug(wheel,0,.2,0,1.32);
      pot.visible=false;
      label(g,'le tour',0,1.76,2.34);label(pot,'la cruche',0,1.6,0,false);
      return async play=>{
        lump.visible=true;pot.visible=false;
        await play('Sur le tour, l’argile prend forme.','le tour',3.24,k=>{
          wheel.rotation.y=k*4*Math.PI;
          lump.scale.set(1.42-.6*k,.55+k,1.42-.6*k);
          lump.position.y=.69+k;
          lump.visible=k<.35;pot.visible=k>=.35;
          pot.scale.y=.32+k;
        },lin);
        await play('Après le séchage et la cuisson, la cruche sera solide.','la cruche',1.72,k=>wheel.rotation.y=2*Math.PI*k);
      };
    }},
  aqueduc:{name:'L’aqueduc',verb:'Faire couler',at:[-7,-3.56],height:5.81,width:13,
    use:'Un aqueduc conduit l’eau jusqu’à la ville.',how:'Pour traverser un creux, le canal passe sur des arches. L’eau suit une pente très douce.',
    icon:sticker('<path fill="#eaba7a" d="M8 13H112V68H98V45A15 15 0 0 0 68 45V68H52V45A15 15 0 0 0 22 45V68H8Z"/><path stroke="#138adc" stroke-width="7" d="M8 11L112 16"/>'),
    model(g,label){
      const bridge=grp(g);
      for(let j=-1;j<=1;j++){
        for(let i=0;i<4;i++)box(bridge,.93,.56,1.83,i%2?stone:cream,j*4.74,.29+i*.58,0);
        box(bridge,1.29,.25,2.09,ochre,j*4.74,2.28,0);
        box(bridge,1.35,2.43,1.46,stone,j*4.74,3.59,0);
      }
      for(const s of sides)arch(bridge,s*2.37);
      box(bridge,10.68,.46,1.87,ochre,0,4.78,0);
      const channel=grp(g,0,5.26,0);channel.rotation.z=-.048;
      box(channel,10.65,.21,1.84,stone,0,0,0);
      for(const s of sides)box(channel,10.64,.52,.19,cream,0,.27,s*.84);
      freeze(bridge);freeze(channel);
      const stream=grp(channel,-5.24,.31,0);
      box(stream,10.48,.27,1.5,water,5.24,0,0);
      for(let i=0;i<8;i++)oval(stream,white,.78+i*1.28,.14,.33*(-1)**i,.35,.03,.095);
      freeze(stream);stream.scale.x=.01;
      label(g,'les arches',-2.37,4.22,0);label(channel,'le canal',2,.31,0,false);
      return async play=>{
        await play('L’eau avance dans le canal.','le canal',2.94,k=>stream.scale.x=.01+.99*k,lin);
        await play('Les arches portent le canal jusqu’à la ville.','les arches',1.56,k=>stream.position.y=.31+.054*Math.sin(k*2*Math.PI));
      };
    }},
  fontaine:{name:'La fontaine',verb:'Remplir',at:[7,-3.56],height:5.83,width:12,
    use:'On vient remplir sa cruche à la fontaine publique.',how:'Dans certaines villes de Gaule, l’aqueduc amenait l’eau jusqu’aux fontaines du quartier.',
    icon:sticker('<path fill="#df9c59" d="M42 8H78V55H42Z"/><circle cx="60" cy="24" r="13" fill="#f3c859"/><path fill="#51cded" d="M13 46H107L94 69H26Z"/><path fill="none" stroke="#1b85ed" stroke-width="7" d="M60 26Q84 22 85 56"/>'),
    model(g,label){
      const pool=grp(g);
      rbox(pool,7.36,.58,5.23,.18,ochre,0,.29,0);
      box(pool,6.83,.32,4.65,water,0,.68,0);
      for(const s of sides){
        box(pool,7.42,.84,.38,cream,0,.82,2.44*s);
        box(pool,.4,.86,4.62,stone,3.48*s,.82,0);
      }
      box(pool,3.38,4.72,1.34,stone,0,3,-1.69);
      box(pool,3.95,.36,1.82,cream,0,5.45,-1.69);
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6;
        oval(pool,ochre,1.03*Math.sin(a),3.88+1.03*Math.cos(a),-.91,.46,.51,.29);
      }
      cylZ(pool,1.06,.62,gold,0,3.88,-.73,28);
      for(const s of sides)oval(pool,ink,.41*s,4.16,-.38,.13,.19,.09);
      oval(pool,cream,0,3.64,-.39,.68,.39,.33);
      oval(pool,ink,0,3.92,-.1,.22,.14,.14);
      cylZ(pool,.21,1.4,wood,0,3.54,.49);
      freeze(pool);
      const juglet=jug(g,-2.14,.79,1.25,.84);
      const level=cylY(juglet,.348,.04,water,0,1.39,0);
      const jet=cylY(g,.12,2.71,water,0,2.17,1.25);
      label(g,'le bassin',2.52,.88,1.35);label(juglet,'la cruche',0,2,0,false);
      function fill(k){
        juglet.position.x=-2.14+2.14*k;
        const h=2.71-2.21*Math.min(1,Math.max(0,(k-.64)/.16));
        jet.scale.y=h;jet.position.y=3.54-h/2;
      }
      return async play=>{
        level.position.y=1.39;
        await play('L’eau arrive à la fontaine.','le bassin',1.75,fill);
        await play('La cruche se remplit.','la cruche',1.51,k=>level.position.y=1.39+1.23*k);
        await play('On rapporte l’eau à la maison.','la cruche',1.65,k=>fill(1-k));
      };
    }},
  mosaique:{name:'La mosaïque',verb:'Décorer',at:[7,5.68],height:2.4,width:12,elevation:1.04,
    use:'Le mosaïste assemble des petits morceaux de pierre.',how:'Ces petits morceaux s’appellent des tesselles. Ils forment un dessin sur le sol de certaines maisons.',
    icon:sticker('<rect x="22" y="5" width="76" height="70" rx="4" fill="#edb76e"/><path fill="#4089c9" d="M60 10L92 40L60 70L28 40Z"/><path fill="#fff" d="M60 25L75 40L60 55L45 40Z"/>'),
    model(g,label){
      const floor=grp(g);rbox(floor,8.52,.41,8.52,.19,stone,0,.22,0);
      const tiles=[];
      for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++){
        const d=Math.abs(x)+Math.abs(z),edge=Math.max(Math.abs(x),Math.abs(z))===4;
        const tile=rbox(edge?floor:g,.86,.27,.86,.06,edge?(d%2?clay:cream):[gold,red,cream,blue,cream,ochre,cream][d],x*.89,.56,z*.89);
        if(!edge){tiles.push(tile);tile.visible=false}
      }
      freeze(floor);
      label(g,'les tesselles',0,.67,3.59);
      return async play=>{
        await play('Des petits carrés de pierre.','les tesselles',2.91,k=>tiles.forEach((tile,i)=>{
          const progress=Math.max(0,Math.min(1,54*k-i));tile.visible=progress>0;
          tile.position.y=.56+2.2*(1-progress);
        }),lin);
        await play('Ils dessinent un losange bleu !',null,1.63,k=>tiles.forEach(t=>{
          if(Math.round((Math.abs(t.position.x)+Math.abs(t.position.z))/.89)===3)t.position.y=.56+.31*Math.sin(Math.PI*k);
        }));
      };
    }}
 });
