import { grp, box, cylY, rbox, rail } from '../kit/geo.js';
import { discovery, oval, sides, ink, blue, red, cream, wood, gold, green } from '../kit/discovery.js';
import { tone } from '../kit/audio.js';
import { lin } from '../kit/tween.js';
import { pilot } from '../kit/pilot.js';

const palette=[red,0xff8726,gold,green,0x27ced1,blue,0xa259ec,0xff6085];
const notes=[262,294,330,349,392,440,494,523];
function rhythm(sequence,hit,move){
  let last=-1;
  return k=>{
    const t=k*sequence.length,index=Math.min(sequence.length-1,Math.floor(t));
    if(last!==index){hit(sequence[index]);last=index;}
    move(sequence[index],Math.sin(Math.PI*(t-index)));
  };
}
function keyboard(g,label,piano){
  const base=grp(g,0,piano?2:1,0);
  for(const x of [-3,3])for(const s of sides)box(g,.43,piano?2:1,.44,wood,x,piano?1:.5,s);
  rbox(base,8.65,.58,3.5,.18,piano?ink:wood,0,0,0);
  if(piano){
    rbox(base,8.69,3.6,1.44,.32,0x7735ba,0,1.48,-1.72);
    box(base,7.88,.14,.16,gold,0,2.7,-.99);
    for(let i=-1;i<=1;i++)box(g,.29,.15,.85,gold,i*.61,.23,1.14);
  }
  const keys=palette.map((color,i)=>{
    const key=grp(base,i-3.5,.58,0);
    const length=piano?2.75:4.6-i*.37;
    rbox(key,.94,.41,length,.12,piano?cream:color,0,0,0);
    if(piano && [0,1,3,4,5].includes(i))box(base,.39,.45,1.42,ink,i-3,.86,-.38);
    if(!piano)for(const s of sides)cylY(key,.084,.051,cream,0,.21,s*(length/2-.31));
    return key;
  });
  const hammer=grp(base,0,1.6,0);
  oval(hammer,red,0,0,0,.33,.33,.33);rail(hammer,[[0,0,0],[0,1,1.32]],.082,wood);
  hammer.visible=!piano;
  label(base,piano?'les touches':'les lames',0,.82,1);
  return async play=>{
    const seq=piano?[0,0,0,1,2,1,0,2,1,1,0]:[0,1,2,3,4,5,6,7];
    await play(piano?'Tu reconnais Au clair de la lune ?':'De la grande lame à la petite, les notes montent !',
      piano?'les touches':'les lames',seq.length*.45,rhythm(seq,i=>{
        tone(notes[i],.14,.44,piano?'triangle':'sine',.21);
        tone(notes[i]*(piano?2:3),.14,.19,'sine',.044);
      },(i,v)=>{
        keys.forEach((o,j)=>o.position.y=.58-(j===i?.22*v:0));
        hammer.position.set(i-3.5,1.95-1.08*v,0);
      }),lin);
  };
}
export default discovery('musique','La musique','Écoute le tambour, le piano et le xylophone. Tu peux taper dans tes mains !',
  ['#ffe1a1','#cc8648','#995b32'],(g,ctx)=>{
    for(let i=-9;i<=9;i++)box(g,29,.026,.067,wood,0,.01,i);
    box(g,30,7,.6,0x452661,0,3.5,-10.32);
    for(const s of sides){
      for(let i=0;i<10;i++)cylY(g,.61,7.36,i%2?red:0xbb1b54,s*(14-i*.65),3.68,-9.6);
      for(let i=0;i<4;i++)cylY(g,.56,.53,0x60317e,s*14,.25,-5+4*i);
    }
    for(let i=-6;i<=6;i++)oval(g,gold,i*2.15,6.42,-8.94,.26,.26,.26);
    pilot(g,ctx.onUpdate,0,0,-5,2.3);
  },{
    tambour:{name:'Le tambour',verb:'Jouer',at:[-7,-3],height:6,
      use:'Il donne le rythme de la musique.',how:'Les baguettes frappent la peau tendue. Elle vibre et on entend le son.',
      model(g,label){
        cylY(g,2.56,3,red,0,1.67,0,32);
        for(const y of [.3,3.1])cylY(g,2.71,.32,gold,0,y,0,32);
        for(let i=0;i<16;i++){
          const a=i*Math.PI/8;
          cylY(g,.081,2.9,cream,2.58*Math.cos(a),1.68,2.58*Math.sin(a));
        }
        const skin=cylY(g,2.46,.21,cream,0,3.25,0,32);
        const sticks=sides.map(s=>{
          const pivot=grp(g,s*2.3,4.85,0);
          rail(pivot,[[s*.34,.27,0],[-s*1.67,-1.24,0]],.106,wood);
          oval(pivot,gold,-s*1.67,-1.24,0,.28,.28,.28);pivot.rotation.z=-s*.7;
          return pivot;
        });
        label(g,'la peau',0,3.33,1);
        return async play=>play('Boum, boum ! Tape dans tes mains avec moi.','la peau',4,
          rhythm([0,1,0,1,0,0,1,1],i=>tone(i?154:110,.2,.23,'sine',.4,47),(i,v)=>{
            sticks.forEach((p,j)=>p.rotation.z=-sides[j]*.7*(1-(i===j?v:0)));
            skin.position.y=3.25-.045*v;
          }),lin);
      }},
    piano:{name:'Le piano',verb:'Écouter',at:[7,-3],height:5.7,
      use:'Avec le piano, on joue des mélodies.',how:'Chaque touche fait bouger un petit marteau qui frappe une corde.',
      model:(g,label)=>keyboard(g,label,true)},
    xylophone:{name:'Le xylophone',verb:'Écouter',at:[0,6],height:4,
      use:'Ses lames donnent des notes différentes.',how:'La grande lame donne un son grave. La petite donne un son aigu.',
      model:(g,label)=>keyboard(g,label,false)}
  });
