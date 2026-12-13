import * as THREE from 'three';
import { grp, box, cylY, cylZ, add, rail } from '../kit/geo.js';
import { discovery, oval, sides, ink, blue, red, cream, wood, gold, green, pine } from '../kit/discovery.js';
import { lin } from '../kit/tween.js';

function cloud(g,x,y,z,color){
  const c=grp(g,x,y,z);
  for(let i=-2;i<=2;i++)oval(c,color,i*1.14,.28*Math.cos(i*1.61),0,1.45,1.48-.34*Math.abs(i),1.32);
  return c;
}
function shower(g,snow){
  const drops=Array.from({length:44},(_,i)=>oval(g,snow?0xf9fdff:blue,
    3.42*Math.sin(i*17),0,1.58*Math.cos(i*5),snow?.106:.06,snow?.106:.28,snow?.106:.06));
  return k=>drops.forEach((o,i)=>{
    o.visible=k>0&&k<1;
    o.position.y=5.8*(1-(k*(snow?2:5)+i/44)%1);
    if(snow)o.position.x=3.42*Math.sin(i*17)+.47*Math.sin(k*17+i);
  });
}
function flower(g,x,z,color){
  cylY(g,.067,1.33,green,x,.67,z,7);
  for(let i=0;i<6;i++)oval(g,color,x+.33*Math.cos(i*1.047),1.4+.33*Math.sin(i*1.047),z,.28,.28,.15);
  cylZ(g,.25,.35,gold,x,1.4,z);
}
export default discovery('meteo','La météo','Observe les nuages ! Que se passe-t-il quand le soleil revient après la pluie ?',
  ['#b2dc73','#65c577','#39805e'],g=>{
    for(const x of [-12,-6,0,6,12]){
      add(g,new THREE.ConeGeometry(4.6,6,7),0x526783,x,3,-8);
      add(g,new THREE.ConeGeometry(1.69,2.2,7),0xf4f8ff,x,4.92,-8);
    }
    for(const s of sides)for(let i=0;i<5;i++)pine(g,s*(12.6+Math.sin(i*14)),1.64*i,.85+.3*Math.cos(i));
    for(let i=-6;i<=6;i++)flower(g,i*2,9,i%2?red:cream);
    oval(g,0xe6faff,7,.13,-2,6.6,.32,4.9);
  },{
    pluie:{name:'La pluie',verb:'Arroser',at:[-7,-3],height:7,
      use:'La pluie apporte de l’eau aux plantes.',how:'Dans le nuage, les petites gouttes se rejoignent. Elles grossissent et tombent.',
      model(g,label){
        const c=cloud(g,0,5.75,0,0x869dbc),rain=shower(g,false);rain(0);
        const garden=grp(g);
        for(let i=-2;i<=2;i++)flower(garden,i*1.31,Math.cos(i),[red,0xff8cdf,cream,red,0x975cf8][i+2]);
        const puddle=oval(g,0x4abcf7,0,.05,1,1.34,.1,.79);
        label(c,'le nuage');label(garden,'les fleurs',0,1.65,0);
        return async play=>{
          await play('Les gouttes de pluie tombent du nuage.','le nuage',3,k=>{
            rain(k);garden.scale.y=.35;puddle.scale.x=.22+k*2.7;
          },lin);
          await play('Avec de l’eau et du temps, les fleurs grandissent !','les fleurs',2,k=>garden.scale.y=.35+.95*k);
        };
      }},
    couleurs:{name:'L’arc-en-ciel',verb:'Découvrir',at:[0,5],height:6,width:14,
      use:'Il apparaît quand le soleil éclaire les gouttes de pluie.',how:'Les gouttes séparent les couleurs cachées dans la lumière du soleil.',
      model(g,label){
        const sun=grp(g,-4,4,-1);
        oval(sun,gold,0,0,0,1,1,.6);
        for(let i=0;i<12;i++){
          const ray=grp(sun);ray.rotation.z=i*Math.PI/6;box(ray,.17,.63,.24,gold,0,1.39,0);
        }
        const bands=[red,0xff8521,0xffde26,green,0x3fddff,blue,0x964fff].map((c,i)=>
          add(g,new THREE.TorusGeometry(5-.32*i,.183,8,48,Math.PI),c,0,.24,0));
        for(const s of sides)cloud(g,s*4,.71,.26,0xf5fbff).scale.setScalar(.52);
        label(sun,'le soleil');label(g,'les couleurs',0,4,.28);
        return async play=>{
          bands.forEach(b=>b.visible=false);
          await play('Le soleil ressort derrière les gouttes.','le soleil',1.5,k=>sun.position.y=1.2+3.4*k);
          await play('Rouge, orange, jaune, vert, bleu… et violet !','les couleurs',3.3,k=>bands.forEach((b,i)=>{
            b.visible=k*7>=i;b.scale.y=Math.max(.02,Math.min(1,k*7-i));
          }),lin);
        };
      }},
    neige:{name:'La neige',verb:'Neiger',at:[7,-2],height:7,
      use:'La neige est faite de tout petits cristaux de glace.',how:'Quand il fait assez froid, les flocons restent sur le sol et on peut faire des boules.',
      model(g,label){
        const c=cloud(g,0,6.3,0,0xf5fbff),snow=shower(g,true);snow(0);
        const man=grp(g,0,.34,0);
        oval(man,0xffffff,0,1.25,0,1.48,1.33,1.48);oval(man,0xffffff,0,3,0,1.04,1.04,1.04);
        cylY(man,1.08,.32,red,0,2.39,0,24);
        for(const s of sides){
          oval(man,ink,s*.37,3.15,.94,.13,.15,.13);
          rail(man,[[s,1.7,0],[s*2,2.34,0],[s*2.3,2.86,0]],.085,wood);
        }
        add(man,new THREE.ConeGeometry(.19,1,12),0xff8124,0,2.92,1.39).rotation.x=Math.PI/2;
        cylY(man,1,.19,ink,0,3.82,0);cylY(man,.72,.86,ink,0,4.26,0);
        label(c,'les flocons');label(man,'le bonhomme',0,2,1.2);
        return async play=>{
          man.scale.setScalar(.01);
          await play('Les flocons se posent sur le sol.','les flocons',3,snow,lin);
          await play('Deux boules de neige, une carotte et un chapeau !','le bonhomme',2,k=>man.scale.setScalar(.01+.99*k));
        };
      }}
  });
