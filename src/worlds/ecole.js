import { grp, box, cylX, cylY, cylZ, rbox, freeze, rail } from '../kit/geo.js';
import { discovery, oval, sides, ink, blue, red, cream, wood, gold, green } from '../kit/discovery.js';
import { pilot } from '../kit/pilot.js';
import { tone } from '../kit/audio.js';
import { lin } from '../kit/tween.js';
import { interior, sticker, mint, white } from './interiors.js';

function classroom(g,ctx){
  interior(g,true);
  pilot(g,ctx.onUpdate,-1.7,0,-4,3.3,'','point');
  for(const s of sides){
    const mat=grp(g,s*7,0,6.1);
    oval(mat,s===1?mint:blue,0,.045,0,6.1,.06,4.5);
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8;
      oval(mat,gold,5.43*Math.cos(a),.088,3.96*Math.sin(a),.24,.03,.24);
    }
  }
}
function stand(g){
  for(const s of sides){
    rbox(g,.48,5.9,.61,.16,wood,s*4,2.96,0);
    rbox(g,.92,.44,3.9,.2,wood,s*4,.23,0);
    for(const y of [.65,5.54])cylZ(g,.12,.1,gold,s*4,y,.32);
  }
}
export default discovery('ecole','L’école','Bonjour ! La maîtresse nous accueille. On range le cartable avant de jouer.',
 ['#ffe2a1','#ebbc84','#bd7346'],classroom,{
  cartable:{name:'Le cartable',verb:'Accrocher',at:[-7,-4.1],height:6,width:12,
    use:'Je range mon cartable au porte-manteau.',how:'La petite poignée du sac se glisse sur le crochet.',
    icon:sticker('<path fill="none" d="M46 22V9H74V22"/><rect x="22" y="16" width="76" height="55" rx="12" fill="#ed3f37"/><rect x="22" y="16" width="76" height="30" rx="12" fill="#ff7751"/><path fill="#ffc638" d="M36 39h11v18H36zM73 39h11v18H73z"/>'),
    model(g,label){
      const rack=grp(g);stand(rack);
      for(let j=-2;j<=2;j++)rbox(rack,1.61,5.4,.42,.13,cream,j*1.6,3,-.25);
      for(let j=-1;j<=1;j++){
        cylZ(rack,.47,.25,[blue,red,green][j+1],3*j,5,.05);
        rail(rack,[[3*j,5,.12],[3*j,5,.91],[3*j,5.39,.91]],.12,ink);
        oval(rack,gold,3*j,5.39,.91,.2,.2,.2);
      }
      freeze(rack);
      const bag=grp(g,0,.08,2);
      rbox(bag,4,3.18,1.25,.42,red,0,1.6,0);
      rbox(bag,4.07,1.63,1.42,.34,0xff653b,0,2.49,.04);
      rail(bag,[[-.84,3.12,0],[-.65,4,0],[.65,4,0],[.84,3.12,0]],.14,ink);
      for(const s of sides){
        rbox(bag,1.58,1.1,.46,.17,0xc22330,s*.91,.84,.64);
        rbox(bag,.48,1.25,.25,.11,wood,s*.91,1.76,.86);
        rbox(bag,.62,.49,.19,.09,gold,s*.91,1.43,1);
        cylZ(bag,.095,.07,ink,s*.91,1.45,1.1);
      }
      cylZ(bag,.52,.1,white,0,2.52,.78);
      cylZ(bag,.34,.12,gold,0,2.52,.8);
      freeze(bag);
      label(bag,'la poignée',0,4,0);label(g,'le crochet',0,5,.91,false);
      return async play=>{
        bag.position.set(0,.08,2);
        await play('Je soulève le cartable par la poignée.','la poignée',1.45,k=>bag.position.y=.08+1.84*k);
        await play('Je passe la poignée derrière le crochet.','le crochet',1.6,k=>{
          bag.position.z=2-1.42*Math.min(1,k*1.6);
          bag.position.y=1.92-.66*Math.max(0,k*2-1);
        });
      };
    }},
  boulier:{name:'Le boulier',verb:'Compter',at:[-7,6.1],height:6,width:12,
    use:'Je fais glisser trois boules.',how:'Chaque fois que je dis un nombre, je déplace une seule boule.',
    icon:sticker('<path fill="none" d="M21 10v60h78V10M21 20h78M21 39h78M21 58h78"/>'+[0,1,2].map(j=>[0,1,2].map(i=>'<circle cx="'+(33+i*17+(j===1?20:0))+'" cy="'+(20+19*j)+'" r="8" fill="'+['#ff5540','#ffbe22','#4dc898'][j]+'"/>').join('')).join('')),
    model(g,label){
      const frame=grp(g),beads=[];stand(frame);
      for(let j=0;j<3;j++){
        const y=4.94-j*1.78;
        cylX(frame,.12,8,ink,0,y,0);
        for(let i=0;i<3;i++){
          const bead=oval(j?frame:g,[red,gold,mint][j],-.82-1.14*i,y,0,.54,.73,.73);
          if(!j)beads.push(bead);
        }
      }
      freeze(frame);
      label(beads[1],'les boules');
      return async play=>{
        beads.forEach((b,i)=>b.position.x=-.82-1.14*i);
        for(const [i,b] of beads.entries()){
          tone([392,494,587][i],.6,.33,'sine',.17);
          await play(['Une boule rouge.','Deux boules rouges.','Trois boules rouges !'][i],'les boules',1.15,k=>b.position.x=-.82-1.14*i+3.92*k);
        }
      };
    }},
  tableau:{name:'Le tableau',verb:'Dessiner',at:[7,-4.1],height:6,width:12,
    use:'Je dessine une maison à la craie.',how:'Un carré pour les murs et un triangle pour le toit.',
    icon:sticker('<rect x="10" y="8" width="100" height="64" rx="6" fill="#ffad52"/><path fill="#165845" d="M17 15h86v50H17z"/><path stroke="white" fill="none" d="M42 57V37H78V57ZM37 37L60 21L83 37"/>'),
    model(g,label){
      const board=grp(g);stand(board);
      rbox(board,8,5.45,.42,.19,wood,0,3.21,0);
      box(board,7.44,4.98,.11,0x195749,0,3.21,.25);
      box(board,7.64,.21,.84,wood,0,.68,.57);
      for(let i=0;i<3;i++)cylX(board,.09,.75,[white,red,gold][i],2+i*.71,.88,.67);
      cylZ(board,.57,.06,gold,-2.61,4.6,.31);freeze(board);
      const chalk=cylZ(g,.15,1.1,white,-1.24,1.25,.92);
      const points=[[-1.24,1.25],[1.24,1.25],[1.24,3.73],[-1.24,3.73],[-1.24,1.25],[-1.24,3.73],[0,5.06],[1.24,3.73]];
      const strokes=points.slice(1).map(([x,y],i)=>{
        const [u,v]=points[i],line=grp(g,u,v,.36);
        line.rotation.z=Math.atan2(y-v,x-u);
        const length=Math.hypot(y-v,x-u);
        cylX(line,.084,length,white,length/2,0,0);line.visible=false;return line;
      });
      const trace=t=>strokes.forEach((line,i)=>{
        const k=Math.min(1,Math.max(0,t-i));
        line.visible=k>0;line.scale.x=k;
        if(t>=i){
          const [x,y]=points[i],[u,v]=points[i+1];
          chalk.position.set(x+(u-x)*k,y+(v-y)*k,.92);
        }
      });
      label(chalk,'la craie');
      return async play=>{
        await play('Je trace les quatre côtés du carré.','la craie',3.1,k=>trace(k*4),lin);
        await play('Un triangle dessus, voilà le toit !',null,2,k=>trace(4+3*k),lin);
      };
    }},
  musique:{name:'Le triangle',verb:'Faire sonner',at:[7,6.1],height:6,width:12,
    use:'Je joue de la musique avec un triangle.',how:'La baguette touche le métal et le fait vibrer. Écoute le son qui dure.',
    icon:sticker('<path fill="none" stroke-width="7" d="M82 61H20L55 8L92 58"/><path stroke="#ff7535" stroke-width="8" d="M61 40L103 27"/>'),
    model(g,label){
      const frame=grp(g);
      rbox(frame,7,.54,3,.2,wood,0,.28,-1);
      cylY(frame,.18,6,blue,0,3,-1);
      rail(frame,[[0,6,-1],[0,6,.5],[0,5.38,.5]],.12,red);freeze(frame);
      const triangle=grp(g,0,5.38,.5);
      rail(triangle,[[2.04,-4.18,0],[-2.63,-4.18,0],[0,0,0],[2.5,-3.96,0]],.2,0xb0ccdc);
      const stick=grp(g,3.8,3,.8);
      cylX(stick,.13,3,ink,-1.5,0,0);
      cylX(stick,.24,1.21,red,-.4,0,0);
      stick.rotation.z=-.66;
      label(g,'le triangle',-2,2,.5);label(stick,'la baguette',-.8,0,0);
      return async play=>{
        await play('La baguette touche le triangle.','la baguette',.72,k=>stick.rotation.z=-.66+1.22*k);
        tone(1480,0,2.3,'sine',.11);tone(2340,0,1.48,'sine',.046);
        await play('Ting ! Le métal vibre.','le triangle',2.45,k=>{
          stick.rotation.z=.56-1.22*Math.min(1,k*5);
          triangle.rotation.z=.18*Math.sin(k*17)*(1-k);
        },lin);
      };
    }}
 });
