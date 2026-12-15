import * as THREE from 'three';
import { grp, box, cylY, cylZ, rail, add, freeze, shadows } from '../kit/geo.js';
import { oval, pine, ink, cream, blue, red, wood, gold, sides } from '../kit/discovery.js';
import { say, tone, weatherSound, stopWeatherSound } from '../kit/audio.js';
import { forecasts, weatherSymbol } from './forecast.js';
import { lin } from '../kit/tween.js';

export const stationIcon = `<rect width="120" height="80" fill="#95deff"/>
<path d="M0 64Q30 49 67 63T120 47V80H0" fill="#74c95d"/>
<g stroke="#282443" stroke-width="3" stroke-linejoin="round"><path fill="#fff" d="M35 69V11H41V69Z"/>
<path d="M38 12L103 27V42L38 35Z" fill="#ff6552"/>
<path d="M55 16L66 18V38L55 37ZM81 22L91 24V41L81 40Z" fill="#fff"/>
<circle cx="38" cy="10" r="5" fill="#ffcd38"/><path d="M24 70H53" stroke-width="6"/></g>`;

function chalet(g,x,z,size,paint) {
  const h=grp(g,x,0,z);
  h.scale.setScalar(size);
  box(h,3,2.2,2.5,cream,0,1.1,0);
  box(h,3.2,.37,2.65,wood,0,.2,0);
  box(h,.68,1.45,.17,paint,0,.9,1.31);
  oval(h,gold,.19,.89,1.42,.074,.074,.074);
  for(const s of sides){
    box(h,2.25,.25,3.16,paint,s*.9,2.62,0).rotation.z=-s*.55;
    for(let i=0;i<5;i++)box(h,2.26,.08,.066,wood,s*.9,2.77,i*.62-1.24).rotation.z=-s*.55;
    box(h,.75,.88,.13,ink,s*.94,1.31,1.28);
    for(const j of sides)box(h,.25,.68,.15,gold,s*.94+.17*j,1.31,1.29);
    box(h,.12,.87,.89,ink,s*1.52,1.21,.09);
    box(h,.14,.67,.67,gold,s*1.53,1.21,.09);
  }
  for(let i=0;i<6;i++)box(h,3-.48*i,.18,2.5,wood,0,2.24+i*.16,0);
  box(h,.49,1.4,.51,red,1.06,2.88,-.73);
  box(h,.64,.19,.66,cream,1.06,3.58,-.73);
}

export function valley(g,flower) {
  for(let i=-3;i<=3;i++){
    const x=i*4.25, height=5.1+2.7*Math.abs(Math.sin(i*2.15+.6));
    add(g,new THREE.ConeGeometry(3.55,height,7),i%2?0x536987:0x7584a3,x,height/2,-8.5);
    add(g,new THREE.ConeGeometry(1.33,height*.37,7),0xf4f8ff,x,height*.82,-8.5);
  }
  for(let i=0;i<26;i++){
    const x=i%2 ? 13.35+Math.sin(i) : -13.6+.8*Math.cos(i);
    pine(g,x,-6+Math.floor(i/2)*1.14,.65+.34*Math.cos(2*i));
  }
  for(let i=0;i<19;i++)pine(g,-12+i*1.32,-5.4+.68*Math.sin(i*17),.54+.22*Math.cos(i));
  for(let i=0;i<18;i++)flower(g,-11+1.24*i,9.9+.44*Math.sin(i),[red,cream,0xfa7dc9][i%3]);
  // Stream, sand banks, pool and a tiny timber bridge.
  const stream=[[-1,.05,-9],[-1,.05,-4],[1,.05,-1],[-1,.05,2],[-6,.05,4],[-8,.05,6]];
  for(const [width,color] of [[1.21,0xf5c777],[.91,0x39b6d6]]){
    rail(g,stream.map(([x,,z])=>[x,-width+.16,z]),width,color);
    oval(g,color,-8,width===1.21?.04:.12,6,3.4+width,.11,1.82+width);
  }
  for(let i=0;i<7;i++)box(g,.48,.21,1.45,wood,-1.44+i*.48,.44+.16*Math.cos((i-3)*.51),1.01);
  for(const s of sides){
    for(const j of sides)cylY(g,.093,1.32,wood,j*1.32,.71,1+s*.69);
    rail(g,[[-1.32,1.22,1+s*.69],[0,1.4,1+s*.69],[1.32,1.22,1+s*.69]],.066,cream);
  }
  for(let i=0;i<13;i++)oval(g,0xb6f8ff,-8+Math.sin(i*21)*2.87,.224,6+Math.cos(i*13)*1.52,.42,.023,.052);
  for(let i=0;i<12;i++)oval(g,i%2?ink:0x94a2ae,-8+4.19*Math.sin(i*.48),.17,6+2.83*Math.cos(i*.48),.36,.27,.25);
  const village=grp(g);
  village.name="valley-houses";
  chalet(village,-10,-2,.92,red);chalet(village,-6.8,-1,.78,blue);chalet(village,-9,1.4,.68,0x23867e);
  freeze(village);
  village.userData.dynamic=true;
  for(let i=0;i<13;i++)oval(g,cream,-7+i*.47,.065,1.1+.44*Math.sin(i*.48),.26,.085,.22);
  for(let i=0;i<8;i++)box(g,1.1,.13,.14,wood,4+i,.68,1.5);
  for(let i=0;i<9;i++)cylY(g,.11,1.16,wood,3.5+i,.58,1.5);
  oval(g,0xc0e68b,7,.01,-2,5.1,.38,3.57);
}

export const instruments={
  name:'La station',verb:'Mesurer',at:[7,6],height:5,width:10,
  use:'Change la mesure avec le bouton ↻, puis glisse le curseur.',
  how:'Observe les coupelles, le thermomètre et le niveau de l’eau.',
  model(g,label,ctx){
    const fixed=grp(g);
    box(fixed,7,.3,3.4,0x668496,0,.16,0);
    box(fixed,6.85,.13,3.25,cream,0,.36,0);
    cylY(fixed,.14,4.55,ink,0,2.53,0);
    for(let i=0;i<4;i++)cylY(fixed,.15,.46,cream,0,.76+i*.89,0);
    const rotor=grp(g,0,4.68,0);
    cylY(rotor,.26,.51,gold,0,0,0);
    for(let i=0;i<3;i++){
      const arm=grp(rotor);arm.rotation.y=i*2*Math.PI/3;
      box(arm,2,.1,.11,ink,1,0,0);
      add(arm,new THREE.SphereGeometry(.48,16,10,0,Math.PI),red,1.86,0,0);
      cylZ(arm,.44,.03,ink,1.86,0,0);
    }
    const sock=grp(g,0,3.15,0);
    for(let i=0;i<5;i++)add(sock,new THREE.CylinderGeometry(.52-.054*(i+1),.52-.054*i,.56,16),i%2?cream:red,.28+.56*i,0,0).rotation.z=-Math.PI/2;
    box(fixed,1.28,3.44,.44,ink,-2.36,2.14,.7);
    box(fixed,1.1,3.25,.46,cream,-2.36,2.14,.72);
    for(let i=0;i<10;i++)box(fixed,i%3?.21:.35,.044,.08,ink,-2.08,1.09+i*.255,.96);
    oval(fixed,red,-2.57,.96,.98,.28,.28,.22);
    const mercury=box(g,.19,2,.16,red,-2.57,2,1.02);
    const glass=new THREE.MeshPhongMaterial({color:0xb0f2ff,transparent:true,opacity:.35,depthWrite:false});
    cylY(g,.63,1.84,glass,2.28,1.43,.77,24);
    const fill=cylY(g,.54,.04,blue,2.28,.53,.77,24);
    for(const y of [.51,2.36])cylY(fixed,.72,.13,ink,2.28,y,.77,24);
    for(let i=0;i<6;i++)box(fixed,.35,.042,.08,ink,2.28,.74+.25*i,1.41);
    freeze(fixed);
    label(rotor,'l’anémomètre');label(mercury,'le thermomètre');label(fill,'le pluviomètre');
    let speed=10;
    ctx.meters=(wind,temp,rain)=>{
      speed=wind;
      mercury.scale.y=.25+(temp+10)*.05;
      mercury.position.y=.99+mercury.scale.y/2;
      fill.scale.y=.035+rain*.08;
      fill.position.y=.55+fill.scale.y/2;
      sock.rotation.z=-1.38+1.36*Math.min(1,wind/51);
    };
    ctx.onUpdate(dt=>{if(!ctx.still)rotor.rotation.y+=dt*speed*.14;});
    return async play=>{
      await play('L’anémomètre mesure la vitesse du vent.','l’anémomètre',2,()=>{},lin);
      await play('Le thermomètre indique si l’air est chaud ou froid.','le thermomètre',2,()=>{},lin);
      await play('Le pluviomètre recueille les gouttes de pluie.','le pluviomètre',2,()=>{},lin);
    };
  }
};



function whirlwind(parent) {
  const funnel=grp(parent,1.8,.12,-2);
  // A curved column widening towards the cloud, with spiral streamlines.
  function point(t,a,r=1) {
    const radius=(.29+1.68*t*t)*r;
    return new THREE.Vector3(.58*Math.sin(t*5)+radius*Math.cos(a),7.8*t,radius*Math.sin(a));
  }
  const vertices=[],faces=[];
  for(let i=0;i<=36;i++)for(let j=0;j<20;j++){
    const a=20*i+j,b=20*i+(j+1)%20;
    vertices.push(...point(i/36,j*Math.PI/10).toArray());
    if(i<36)faces.push(a,a+20,b,b,a+20,b+20);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geo.setIndex(faces);geo.computeVertexNormals();
  add(funnel,geo,0x697594);
  for(let j=0;j<4;j++){
    const points=Array.from({length:90},(_,i)=>point(i/89,i*.22+j*Math.PI/2,1.04));
    add(funnel,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),88,.062,5,false),j%2?0xc1ccdc:0x9fafc3);
  }
  for(let i=0;i<16;i++)oval(funnel,0xc49962,Math.sin(i*2.4)*1.12,.17+.18*Math.sin(i),Math.cos(i*2.4)*1.12,.48,.32,.49);
  freeze(funnel);
  return funnel;
}

function atmosphere(ctx) {
  const sky=grp(ctx.scene);sky.rotation.y=Math.PI/4;
  const cloud=grp(sky,0,8,-2);
  const cloudPaint=new THREE.MeshLambertMaterial();
  for(let i=0;i<21;i++){
    const x=(i%7-3)*2.12;
    oval(cloud,cloudPaint,x,.45*Math.sin(i)+1.4*Math.cos(x*.23),Math.floor(i/7)*1.52-1.6,2.1,1.36+.5*Math.cos(i),1.75);
  }
  freeze(cloud);
  const bolt=grp(sky,-3,0,-1);
  const glow=new THREE.MeshBasicMaterial({color:0xfff39c});
  rail(bolt,[[0,8,0],[-1.2,5,0],[.32,5.25,0],[-1.12,1.3,0]],.16,glow);
  rail(bolt,[[-.48,3.06,0],[.56,2.63,0],[1,1.8,0]],.085,glow);
  const funnel=whirlwind(sky);
  const mist=grp(sky);
  const haze=new THREE.MeshBasicMaterial({transparent:true,opacity:.27,depthWrite:false,color:0xe9f9ff});
  for(let i=0;i<12;i++){
    const o=oval(mist,haze,Math.sin(i*4)*8,1+Math.cos(i)*.56,1.45*i-8,6.6,1.12,2.74);
    o.layers.set(1);
  }
  const grove=[];
  for(const [x,z] of [[-12,3],[-5,2],[-4,-3],[3.5,2],[11,1],[10,-4],[12,7],[-12,-5]]){
    const tree=grp(sky,x,0,z);
    cylY(tree,.19,2.64,wood,0,1.33,0,8);
    for(const s of sides)rail(tree,[[0,1.39,0],[s*.89,2.66,0]],.103,wood);
    const leaves=grp(tree,0,2.73,0);
    for(let i=0;i<6;i++)oval(leaves,0x7ec847,.8*Math.sin(i*2),i*.25-.32,.56*Math.cos(i*2),.92,1.03,.96);
    freeze(leaves);grove.push({tree,leaves});
  }
  const sun=grp(sky,-9,9,-7);
  const bright=new THREE.MeshBasicMaterial({color:gold});
  oval(sun,bright,0,0,0,1.46,1.46,1.46);
  const rays=grp(sun);
  for(let i=0;i<12;i++){
    const pivot=grp(rays);pivot.rotation.z=i*Math.PI/6;
    box(pivot,.22,.74,.2,bright,0,2.13,0);
  }
  freeze(rays);
  const lights=grp(sky);
  for(const [x,z] of [[-10,-2],[-6.8,-1],[-9,1.4]]){
    const lamp=grp(lights,x+1.57,0,z+1.26);
    cylY(lamp,.072,1.95,ink,0,1,0);
    oval(lamp,glow,0,2,0,.24,.31,.24);
    cylY(lamp,.32,.1,ink,0,2.29,0);
  }
  const snow=grp(sky);
  for(let i=0;i<28;i++)oval(snow,0xf2fcff,Math.sin(i*11)*11,.065,Math.sin(i*7)*8,2.4,.15,1.87);
  freeze(snow);

  const particles=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),new THREE.MeshBasicMaterial(),230);
  sky.add(particles);
  const dummy=new THREE.Object3D();
  const sunLight=ctx.scene.children.find(o=>o.isDirectionalLight&&o.castShadow);
  const hemi=ctx.scene.children.find(o=>o.isHemisphereLight);
  shadows(cloud);shadows(funnel);
  let mode='soleil',wind=5,time=0,thunder=false,autumn=false;
  function change(id,speed,season,night) {
    if(mode!==id){time=0;thunder=false;}
    mode=id;wind=speed;autumn=season===2;
    const dark=['tornade','orage','tempete','grele'].includes(id);
    sun.visible=night||['soleil','vent'].includes(id);
    rays.visible=!night;bright.color.setHex(night?0xfffbe0:gold);
    lights.visible=night;
    cloud.visible=dark||['pluie','neige'].includes(id);
    cloudPaint.color.setHex(dark?0x626886:id==='neige'?0xf4f8ff:0x91a9c5);
    cloud.scale.set(1,id==='tornade'?.72:1,id==='tornade'?.68:1);
    cloud.position.y=id==='tornade'?9.5:8;
    funnel.scale.set(1.22,1.22,1.22);
    funnel.visible=id==='tornade';
    bolt.visible=id==='orage';
    mist.visible=id==='brume';
    snow.visible=season===3||id==='neige';
    sunLight.intensity=night?.22:dark?.61:1.26;
    hemi.intensity=night?.58:1;
    ctx.scene.background.setHex(night?0x091328:dark?0x263957:0x497eac);
    for(const {leaves} of grove){
      leaves.scale.setScalar(season===3?.6:1);
      const paint=new THREE.Color([0xf595ba,0x7ec847,0xff9632,0xf4fbff][season]);
      leaves.traverse(o=>{if(o.isMesh){
        if(!o.userData.own){o.material=o.material.clone();o.userData.own=true;}
        o.material.color.copy(paint);
      }});
    }
    particles.visible=!['soleil','brume'].includes(id);
    particles.count=id==='tornade'?54:id==='vent'?65:230;
    particles.material.color.setHex(id==='vent'||id==='tornade'?(autumn?0xff9632:0xb6e747):
      id==='grele'||id==='neige'?0xffffff:0x6dd9ff);
  }
  function update(dt,still){
    if(!still)time+=dt;
    const t=time;
    const force=Math.min(1,wind/95);
    grove.forEach(({tree},i)=>{tree.rotation.z=-force*(.31+.12*Math.sin(t*4+i));});
    mist.position.x=1.5*Math.sin(t*.52);
    funnel.rotation.y=-t*2.7;
    cloud.position.x=Math.sin(t*.45)*.55;
    if(mode==='orage'){
      const phase=t%6;
      bolt.visible=phase<1.6;
      if(phase<.6)thunder=false;
      if(phase>=1.1&&!thunder){tone(102,0,.92,'sine',.065,38);thunder=true;}
    }
    if(!particles.visible)return;
    for(let i=0;i<particles.count;i++){
      const leaf=mode==='vent'||mode==='tornade';
      const hail=mode==='grele',flake=mode==='neige';
      const k=(i*.618+t*(flake?.23:leaf?.42:1.13))%1;
      const x=7.6*Math.sin(i*14.15),z=5*Math.cos(i*7.31);
      if(mode==='tornade'){
        const angle=i*12+t*6,r=1.65+2.35*k*k;
        dummy.position.set(1.8+r*Math.cos(angle),k*9.5,-2+r*Math.sin(angle));
      }else if(leaf)dummy.position.set(27*k-13.5,2+1.42*Math.sin(i+t*4),z);
      else {
        const y=hail&&k>.8?.16+1.26*Math.sin((k-.8)*Math.PI*5):7.8*(1-k/(hail?.8:1));
        dummy.position.set(x+force*k*6-1,y,z-1.8);
      }
      dummy.rotation.set(leaf?t*3+i:0,0,leaf?t*5+i:force*.66);
      if(leaf)dummy.scale.set(.24,.098,.12);
      else if(hail||flake)dummy.scale.setScalar(hail?.133:.092);
      else dummy.scale.set(.043,.33,.043);
      dummy.updateMatrix();
      particles.setMatrixAt(i,dummy.matrix);
    }
    particles.instanceMatrix.needsUpdate=true;
  }
  return {change,update};
}

export function weatherControls(ctx,reduceMotion){
  ctx.still=reduceMotion;
  const effects=atmosphere(ctx);
  const element=document.createElement('section');
  element.className='weather-panel';
  element.setAttribute('aria-label','Le temps dans la vallée');
  element.innerHTML=`<div class="weather-switches" role="group" aria-label="Choisir le temps">
    ${Object.entries(forecasts).map(([id,[name]])=>`<button data-forecast="${id}" title="${name}" aria-label="${name}">${weatherSymbol(id)}</button>`).join('')}
    </div>
    <div class="weather-cycle"><button class="season"></button><button class="daylight"></button></div>
    <div class="weather-gauge">
      <button class="meter-kind"></button>
      <input type="range" min="0" max="100" step="1"/>
      <output></output>
    </div>
    <p aria-live="polite"></p>`;
  const find=s=>element.querySelector(s);
  const seasonBtn=find('.season'),dayBtn=find('.daylight'),range=find('input'),meter=find('.meter-kind');
  const controls=[['Vent',0,100,'km/h'],['Air',-10,35,'°C'],['Pluie',0,20,'mm']];
  const seasons=['🌷 Printemps','🌻 Été','🍂 Automne','⛄ Hiver'];
  let forecast='soleil', season=0, night=false, selected=null, instrument=0;
  let readings=[5,17,0];
  const houses=ctx.scene.getObjectByName('valley-houses');
  const buttons=element.querySelectorAll('[data-forecast]');
  function render(){
    const viewing=selected==='station';
    element.hidden=!!selected&&!viewing;
    find('.weather-switches').hidden=!!selected;
    find('.weather-cycle').hidden=!!selected;
    find('.weather-gauge').hidden=!viewing;
    find('p').hidden=!!selected;
    find('p').textContent=night && forecast==='soleil' ? 'Le ciel est dégagé. On voit la lune.' : forecasts[forecast][2];
    seasonBtn.textContent=seasons[season];
    dayBtn.textContent=night?'🌙 Nuit':'☀️ Jour';
    dayBtn.setAttribute('aria-pressed',String(night));
    for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.forecast===forecast));
    const [name,min,max,unit]=controls[instrument];
    meter.textContent=name+' ↻';
    meter.setAttribute('aria-label','Changer de mesure. '+name);
    range.setAttribute('aria-label',['Vitesse du vent','Température de l’air','Quantité de pluie'][instrument]);
    range.min=min;range.max=max;range.value=readings[instrument];
    find('output').textContent=readings[instrument]+' '+unit;
    range.setAttribute('aria-valuetext',find('output').textContent);
    ctx.meters(...readings);
    houses.visible=selected!=='pluie';
    effects.change(selected?'soleil':forecast,readings[0],selected==='neige'?3:season,selected==='couleurs'?false:night);
    for(const st of ctx.stations){
      st.g.visible=selected ? st.id===selected :
        st.id==='station'||(st.id==='neige'&&forecast==='neige')||(st.id==='couleurs'&&forecast==='soleil'&&!night&&season===0);
    }
  }
  function temperature(){
    return forecast==='neige'?-3:[17,28,12,2][season]-(night?6:0);
  }
  for(const button of buttons)button.onclick=()=>{
    forecast=button.dataset.forecast;
    if(forecast==='soleil')night=false;
    const [,,text,speed,depth]=forecasts[forecast];
    readings=[speed,temperature(),depth];
    render();weatherSound(forecast);say(text);
  };
  seasonBtn.onclick=()=>{
    season=(season+1)%4;readings[1]=temperature();render();
    say(['Au printemps, les arbres fleurissent.','En été, le feuillage est vert.','En automne, les feuilles changent de couleur.','En hiver, la neige recouvre la vallée.'][season]);
  };
  dayBtn.onclick=()=>{
    night=!night;readings[1]=temperature();render();
    say(night?'La nuit tombe. Les réverbères s’allument.':'Le jour se lève.');
  };
  meter.onclick=()=>{
    instrument=(instrument+1)%3;render();
    say(['Fais tourner les coupelles avec le vent.','Change la température et regarde le thermomètre.','Remplis le pluviomètre avec de la pluie.'][instrument]);
  };
  range.oninput=()=>{
    readings[instrument]=Number(range.value);
    ctx.meters(...readings);
    find('output').textContent=range.value+' '+controls[instrument][3];
    range.setAttribute('aria-valuetext',find('output').textContent);
  };
  ctx.onUpdate(dt=>effects.update(dt,reduceMotion));
  return {element,prepareMission(){
    stopWeatherSound();
    element.hidden=true;
    houses.visible=false;
    effects.change('soleil',5,0,false);
    for(const st of ctx.stations)st.g.visible=st.id!=='station';
  },select(id){
    stopWeatherSound();
    if(selected==='station'&&id!=='station')readings=[forecasts[forecast][3],temperature(),forecasts[forecast][4]];
    selected=id;instrument=0;render();
  }};
}
