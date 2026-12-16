import { grp, box, cylZ, freeze, cylY, rbox, rail } from '../kit/geo.js';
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
    rbox(base,8.94,.26,1.69,.12,ink,0,3.28,-1.72);
    rbox(g,7.49,2,.48,.15,0x7735ba,0,1,-1.14);
    box(g,6.87,.15,.16,gold,0,.42,-.88);
    for(const s of sides){
      rbox(base,.35,1.2,2.92,.17,0x7735ba,s*4.15,.42,.31);
      cylY(g,.36,.19,gold,s*3,.16,1);
      cylY(g,.36,.19,gold,s*3,1.61,1);
    }
    // A little open songbook on the music stand.
    rbox(base,3.71,.16,.63,.07,gold,0,1.13,-.69);
    for(const s of sides){
      const page=grp(base,s*.78,1.96,-.73);page.rotation.y=s*.15;
      rbox(page,1.57,1.51,.1,.049,cream,0,0,0);
      for(let i=-2;i<=2;i++)box(page,1.29,.019,.02,wood,0,i*.16,.06);
      for(let i=-1;i<=1;i++){
        oval(page,ink,i*.41,i*s*.16,.08,.107,.079,.046);
        box(page,.037,.39,.042,ink,i*.41+.08,i*s*.16+.17,.084);
      }
    }
    box(base,7.88,.14,.16,gold,0,2.7,-.99);
    for(let i=-1;i<=1;i++)box(g,.29,.15,.85,gold,i*.61,.23,1.14);
  }
  if(!piano){
    for(let i=0;i<8;i++){
      const x=i-3.5;
      cylY(base,.337,.86-i*.066,palette[i],x,-.62+i*.033,0);
      cylZ(base,.19,.08,gold,x,0,1.77);
      cylZ(base,.105,.1,ink,x,0,1.78);
    }
    for(const x of [-3,3])for(const s of sides){
      cylZ(g,.37,.27,ink,x,.37,s*1.27);
      cylZ(g,.19,.31,red,x,.37,s*1.27);
    }
  }
  freeze(base);
  const keys=palette.map((color,i)=>{
    const key=grp(base,i-3.5,.58,0);
    const length=piano?2.75:4.6-i*.37;
    rbox(key,.94,.41,length,.12,piano?cream:color,0,0,0);
    if(piano && [0,1,3,4,5].includes(i))box(base,.39,.45,1.42,ink,i-3,.86,-.38);
    if(!piano)for(const s of sides)cylY(key,.084,.051,cream,0,.21,s*(length/2-.31));
    return key;
  });
  // The moving note follows pitch, even when sound is off.
  const note=grp(base);
  oval(note,blue,0,0,0,.34,.23,.17).rotation.z=.34;
  cylY(note,.058,.98,ink,.27,.46,0);
  oval(note,gold,.46,.78,0,.35,.13,.11).rotation.z=-.49;
  freeze(note);
  note.visible=false;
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
        note.visible=v>.015;
        note.position.set(i-3.5,(piano?1.64:2.6)+.19*i+.45*v,.72);
        keys.forEach((o,j)=>o.position.y=.58-(j===i?.22*v:0));
        hammer.position.set(i-3.5,1.95-1.08*v,0);
      }),lin);
  };
}
const harp={
  name:'La harpe',verb:'Pincer',at:[6,5.5],height:7,width:11,
  icon:`<rect width="120" height="80" fill="#723994"/><g stroke-linejoin="round" fill="none">
    <path d="M37 15V66M46 15V58M55 15V49M64 16V40M73 19V31" stroke="#fff5c9" stroke-width="3"/>
    <path d="M26 69V11Q49 21 65 13T92 20L33 69H17H52" stroke="#241c46" stroke-width="12"/>
    <path d="M26 69V11Q49 21 65 13T92 20L33 69H17H52" stroke="#ffbf35" stroke-width="7"/></g>`,
  use:'Pour jouer de la harpe, on pince ses cordes.',
  how:'Une corde vibre et fait un son. Écoute les notes monter, puis redescendre.',
  model(g,label){
    const frame=grp(g);
    rbox(frame,5.2,.56,2.4,.22,wood,-1,.3,0);
    cylY(frame,.31,6.35,gold,-3,3.55,0);
    for(const y of [.7,1,6.2,6.6])cylY(frame,.47,.23,red,-3,y,0);
    oval(frame,gold,-3,6.96,0,.49,.5,.49);
    rail(frame,[[-3,6.55,0],[-1,6.16,0],[1.9,6.76,0],[3,6.14,0]],.32,gold);
    rail(frame,[[-2.75,.41,0],[3,6.14,0]],.49,wood);
    for(const s of sides)rail(frame,[[-2.75,.41,.42*s],[3,6.14,.42*s]],.09,gold);
    const strings=notes.map((freq,i)=>{
      const x=-2.3+i*.63,bottom=x+3.16,top=x< -1?6.16-(x+1)*.195:6.16+(x+1)*.207;
      cylZ(frame,.122,.8,ink,x,top,0);
      const pivot=grp(g,x,(top+bottom)/2,0);
      cylY(pivot,.054,top-bottom,palette[i],0,0,0);
      const bead=oval(pivot,cream,0,0,0,.15,.15,.15);
      return {pivot,bead,freq};
    });
    freeze(frame);
    label(strings[0].pivot,'la grande corde');label(strings[7].pivot,'la petite corde');
    function playNotes(order){
      return rhythm(order,i=>{
        tone(strings[i].freq,0,.86,'triangle',.17);
        tone(strings[i].freq*2,0,.39,'sine',.055);
      },(i,v)=>strings.forEach(({pivot,bead},j)=>{
        const strength=i===j?v:0;
        pivot.position.z=strength*.16*Math.sin(v*18);
        bead.scale.setScalar(.15+strength*.24);
      }));
    }
    return async play=>{
      await play('De la grande corde à la petite, les notes montent.','la grande corde',3.6,playNotes([0,1,2,3,4,5,6,7]),lin);
      await play('Et maintenant, elles redescendent !','la petite corde',3.6,playNotes([7,6,5,4,3,2,1,0]),lin);
    };
  }
};

export default discovery('musique','La musique','Écoute le tambour, le piano, le xylophone et la harpe. Tu peux taper dans tes mains !',
  ['#ffe1a1','#cc8648','#995b32'],(g,ctx)=>{
    for(let i=-9;i<=9;i++)box(g,29,.026,.067,wood,0,.01,i);
    box(g,30,7,.6,0x452661,0,3.5,-10.32);
    for(const s of sides){
      for(let i=0;i<10;i++)cylY(g,.61,7.36,i%2?red:0xbb1b54,s*(14-i*.65),3.68,-9.6);
      for(let i=0;i<4;i++)cylY(g,.56,.53,0x60317e,s*14,.25,-5+4*i);
    }
    for(let i=-6;i<=6;i++)oval(g,gold,i*2.15,6.42,-8.94,.26,.26,.26);
    pilot(g,ctx.onUpdate,0,0,-5,2.3,'music','sing');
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
        for(let i=0;i<16;i++){
          const lug=grp(g);lug.rotation.y=i*Math.PI/8;
          for(const y of [.57,2.85]){
            rbox(lug,.26,.41,.26,.07,ink,0,y,2.57);
            cylZ(lug,.075,.09,gold,0,y,2.72);
          }
          box(lug,.66,.66,.09,i%2?blue:cream,.51,1.66,2.51).rotation.z=Math.PI/4;
          cylZ(lug,.17,.1,gold,.51,1.66,2.57);
        }
        freeze(g);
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
    xylophone:{name:'Le xylophone',verb:'Écouter',at:[-5.6,6],height:4,
      use:'Ses lames donnent des notes différentes.',how:'La grande lame donne un son grave. La petite donne un son aigu.',
      model:(g,label)=>keyboard(g,label,false)},
    harpe:harp
  });
