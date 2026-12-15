import { ConeGeometry, TorusGeometry } from 'three';
import { grp, add, freeze, anchor, cylY, rail, shadows, ICO } from '../kit/geo.js';
import { oval, sides, ink, gold, cream } from '../kit/discovery.js';
import { tw } from '../kit/tween.js';
import { tone, chime } from '../kit/audio.js';

export const caveData={
  goutte:{short:'La goutte',full:'La goutte d’eau',verb:'Observer',horn:'bell',
    use:'De l’eau s’infiltre dans la roche.',how:'Elle coule le long de la pointe et tombe dans la rivière.'},
  cristaux:{short:'Les cristaux',full:'Les cristaux',verb:'Éclairer',horn:'bell',
    use:'Des cristaux ont grandi dans la roche.',how:'Leurs côtés plats et lisses s’appellent des faces.'},
  salamandre:{short:'La salamandre',full:'La salamandre tachetée',verb:'Regarder',horn:'bell',
    use:'Elle se repose à l’abri près de l’eau.',how:'C’est un amphibien, comme la grenouille. On la regarde sans la toucher.'}
};
const art=shape=>'<rect width="120" height="80" fill="#243754"/><path fill="#407db5" d="M0 56Q38 47 120 58V80H0Z"/>'+shape;
export const caveArt={
  goutte:art('<ellipse cx="60" cy="65" rx="33" ry="7" stroke="#90efff" fill="none" stroke-width="4"/><path d="M60 7C48 25 40 33 40 42a20 20 0 0 0 40 0Q80 32 60 7" fill="#36caff" stroke="#c3ffff" stroke-width="3"/><path d="M55 32Q46 42 53 48" stroke="white" fill="none" stroke-width="5"/>'),
  cristaux:art('<path fill="#34ccbd" stroke="#bafffe" stroke-width="3" d="M40 68L23 43L24 28L40 34L51 48V21L61 7L72 21V45L87 29L99 27L97 42L77 68Z"/><path fill="#bafffe" d="M61 7L70 23L61 66ZM24 28L49 66L41 40Z"/>'),
  salamandre:art('<ellipse fill="#92bb92" cx="60" cy="59" rx="55" ry="18"/><path d="M16 31Q25 65 54 46T93 43M47 36L40 31M45 51L41 63M73 33L78 25M73 47L79 59" stroke="#14142b" stroke-width="12" stroke-linecap="round" fill="none"/><ellipse fill="#14142b" cx="90" cy="39" rx="17" ry="15"/><path stroke="#ffe244" stroke-width="7" stroke-dasharray="7 6" d="M28 45L47 50L76 35" fill="none"/><circle fill="white" cx="94" cy="35" r="5"/><circle cx="96" cy="35" r="3"/>')
};

export function exploreCave({makeStation,part,step}){
  function scene(id){
    const st=makeStation(id);
    st.g.position.y=-9.4;
    st.focusAt=anchor(st.g,0,3.55,0);
    st.tagAt=anchor(st.g,0,5,0);
    st.size={w:12,h:9};st.el=.23;
    return st;
  }
  const spring=scene('goutte');
  add(spring.g,new ConeGeometry(1.05,3,9),0xdba972,0,6.6,0).rotation.z=Math.PI;
  const drop=grp(spring.g,0,4.45,0);
  oval(drop,0x55e6ff,0,-.17,0,.49,.52,.49);
  add(drop,new ConeGeometry(.44,.9,16),0x55e6ff,0,.44,0);
  oval(drop,cream,-.17,-.05,.44,.081,.14,.05);
  freeze(drop);
  const ripple=add(spring.g,new TorusGeometry(1,.045,6,40),0xbefaff,0,.81,0);
  ripple.rotation.x=Math.PI/2;ripple.visible=false;
  part(spring,'eau','la stalactite',anchor(spring.g,0,6,.45),true);
  part(spring,'ronds','les ronds',anchor(spring.g,1,.84,0),false);
  spring.action=async()=>{
    await Promise.all([step('La goutte grossit au bout de la stalactite.','eau'),tw(1.6,k=>{
      drop.scale.setScalar(.05+.95*k);drop.position.y=5.1-.65*k;
    })]);
    await tw(.75,k=>drop.position.y=4.45-3.65*k*k,k=>k);
    tone(430,0,.19,'sine',.1,920);
    drop.visible=false;ripple.visible=true;
    await Promise.all([step('Ploc ! Regarde le rond s’agrandir.','ronds'),tw(2,k=>ripple.scale.setScalar(.1+2.55*k))]);
    ripple.visible=false;drop.position.y=4.45;drop.visible=true;
  };

  const geode=scene('cristaux');
  const gems=[-2,0,2].map((x,i)=>{
    const g=grp(geode.g,x,.65,0),h=i===1?3.79:2.9;
    g.rotation.z=-x*.22;
    cylY(g,.84,h,[0x40b8ff,0xbd87ef,0x31cbb2][i],0,h/2,0,6);
    add(g,new ConeGeometry(.84,1.31,6),0x9aefff,0,h+.65,0);
    for(const s of sides)rail(g,[[s*.73,0,.42],[s*.73,h,.42],[0,h+1.31,0]],.039,0xb7eaff);
    const star=grp(g,0,h,.78);
    for(const angle of [0,Math.PI/2])oval(star,cream,0,0,0,.12,.87,.12).rotation.z=angle;
    star.visible=false;
    part(geode,'face'+i,['le bleu','le violet','le vert'][i],anchor(g,0,h*.72,.74),i===1);
    return star;
  });
  geode.action=async()=>{
    for(const [i,star] of gems.entries()){
      star.visible=true;
      tone(520+i*125,0,.42,'sine',.07);
      await Promise.all([step(['La lumière fait briller le cristal bleu.','Puis le violet…','Et le vert !'][i],'face'+i),
        tw(1.5,k=>{star.rotation.z=k*Math.PI;star.scale.setScalar(.01+Math.sin(k*Math.PI));})]);
      star.visible=false;
    }
  };

  const cave=scene('salamandre');
  const rock=grp(cave.g);
  add(rock,ICO,0x688488,0,.84,0).scale.set(5,.72,2.1);
  for(const s of sides)add(rock,ICO,0x687387,-3,2,s*1.35).scale.set(1,1.45,.54);
  add(rock,ICO,0x8c9399,-3,3.55,0).scale.set(2.2,.74,2.12);
  freeze(rock);
  const animal=grp(cave.g,-1.7,1.87,.35);
  oval(animal,ink,0,0,0,1.38,.47,.54);
  oval(animal,ink,1.23,.14,0,.74,.51,.69);
  const legs=[];
  for(const s of sides){
    oval(animal,gold,1.32,.42,s*.49,.22,.21,.17);
    oval(animal,ink,1.37,.46,s*.59,.145,.165,.11);
    oval(animal,cream,1.41,.54,s*.66,.05,.05,.05);
    for(const x of [-.79,.65]){
      const foot=grp(animal,x,0,s*.36);
      rail(foot,[[0,0,0],[-.26,.04,s*.47],[.1,-.38,s*.68]],.13,ink);
      for(const j of [-1,0,1])rail(foot,[[.1,-.38,s*.68],[.33+j*.12,-.38,s*(.88-j*.09)]],.047,ink);
      legs.push({foot,side:s*Math.sign(x)});
    }
    for(let i=0;i<5;i++)oval(animal,gold,-.83+i*.43,.29,s*.32,.16,.13,.12);
  }
  const tail=grp(animal,-.94,0,0);
  for(let i=0;i<11;i++)oval(tail,i===4?gold:ink,-.22*i,0,.52*Math.sin(i*.27),.34-i*.014,.33-i*.026,.33-i*.025);
  part(cave,'abri','l’abri',anchor(rock,-3,3.6,.6),true);
  part(cave,'dos','les taches',anchor(animal,.3,.44,.25),true);
  cave.action=async()=>{
    await Promise.all([step('Elle sort de son abri.','abri'),tw(3,k=>{
      animal.position.x=-1.7+3.9*k;
      const swing=Math.sin(8*Math.PI*k);
      tail.rotation.y=.27*swing;
      legs.forEach(({foot,side})=>foot.rotation.y=side*.51*swing);
    })]);
    await Promise.all([step('Regarde ses taches jaunes !','dos'),tw(2,k=>animal.rotation.y=-.57*Math.sin(Math.PI*k))]);
    chime();
  };
  shadows(cave.g);
}
