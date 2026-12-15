import * as THREE from 'three';
import { board } from './diorama.js';
import { grp, box, cylY, add, anchor, freeze, shadows, sph, rbox } from './geo.js';
import { chime } from './audio.js';
import { tw, easeSine } from './tween.js';

export const ink=0x243450, red=0xf04139, gold=0xffbb27, blue=0x2279cb, cream=0xfff0cf, wood=0xb76634, green=0x64bf48;
export const sides=[-1,1];
export function oval(p,color,x,y,z,w,h,d){
  const o=sph(p,1,color,x,y,z);
  o.scale.set(w,h,d);
  return o;
}
export function ring(p,color,x,y,z,r,t){
  return add(p,new THREE.TorusGeometry(r,t,8,32),color,x,y,z);
}
export function pine(p,x,z,h){
  cylY(p,.17*h,2*h,wood,x,h,z,9);
  for(let i=0;i<3;i++) add(p,new THREE.ConeGeometry((1.1-.2*i)*h,1.9*h,9),[0x208664,0x32ae68,green][i],x,(1.6+i*.7)*h,z);
}
export function room(p,wall,trim){
  for(const s of sides){
    rbox(p,15.9,6,.45,.2,wall,7.8*s,3,-11.4);
    for(let i=0;i<4;i++){
      const x=s*(2+3.8*i);
      box(p,3.2,3.2,.26,trim,x,3.8,-11.14);
      box(p,2.88,2.86,.28,0x81dffa,x,3.8,-11.11);
      box(p,.12,3,.12,cream,x,3.8,-10.92);
      box(p,3,.12,.12,cream,x,3.85,-10.92);
    }
    box(p,.4,2.2,17,wall,15.6*s,1.1,-.8);
    box(p,.53,.2,17,trim,15.6*s,2.24,-.8);
  }
  box(p,31.6,.25,.68,trim,0,6,-11.4);
  for(let i=0;i<10;i++) box(p,29,.018,.055,trim,0,.01,-9+2*i);
}

// All coordinates are relative to the front of the tabletop.
const yaw=Math.PI/4;
function position(x,z){
  return {x:(x+z)*Math.SQRT1_2,z:(z-x)*Math.SQRT1_2,yaw};
}
export function discovery(id,title,welcome,paint,decorate,activities,{halfWidth=16,halfDepth=12,corner=3}={}){
  const order=Object.keys(activities),cfg={},data={},icons={};
  order.forEach((key,i)=>{
    const {name,verb,use,how,at}=activities[key];
    cfg[key]=position(...at);
    data[key]={short:name,full:name,verb,use,how,horn:'bell'};
    icons[key]=activities[key].icon || '<circle cx="60" cy="40" r="20" fill="#ffda3b"/>';
  });
  return {
    id,title,subtitle:welcome,welcome,order,data,icons,cfg,
    // New illustrated SVG cards do not occupy a row in the original sprite strip.
    artOrder:order.filter(key=>!activities[key].icon),
    forest:false,tufts:false,
    radius:26,outerColor:0x1d385a,sky:0x1d385a,backLabel:'Tout voir',
    overview:{w:37,h:25,focus:[0,2,0],az:yaw+.08,elevation:32,pins:true},
    ground:{base:paint,floorY:-3.24,surface:(scene,r)=>board(scene,r,halfWidth,halfDepth,corner,0,(_,layer)=>{
      layer(-.015,.82,0,0x975333);layer(-.835,.24,.05,0xffbb4e);
      layer(-1.075,1.8,0,0x345075);layer(-2.875,.36,-.3,ink);
    })},
    build(ctx){
      const decor=grp(ctx.scene);decor.rotation.y=yaw;
      decorate(decor,ctx);
      shadows(decor);freeze(decor);
      for(const key of order){
        const {height,width=12,model,elevation,base=0,heading=0}=activities[key];
        const st=ctx.makeStation(key);
        st.g.position.y=base;
        // Mirror left-facing animals so head turns still point towards the child.
        const facing=Math.cos(heading)<0?-1:1;
        const tilt=Math.asin(Math.sin(heading))*facing;
        st.g.rotation.y+=tilt;
        const g=grp(st.g);st.m=g;g.scale.x=facing;
        st.size={w:width,h:Math.max(height+3,width*.73)};
        st.focusAt=anchor(st.g,0,height*.43,0);
        st.tagAt=anchor(st.g,0,height+.5,0);
        st.az=yaw+.32*facing+tilt*.5;st.el=elevation;
        const label=(obj,name,x=0,y=0,z=0,idle=true)=>ctx.part(st,name,name,anchor(obj,x,y,z),idle);
        const play=model(g,label,ctx);
        shadows(g);
        st.action=async()=>{
          await play(async(text,part,duration,animate,ease=easeSine)=>{
            await Promise.all([ctx.step(text,part),tw(duration,animate,ease)]);
          });
          chime();
        };
      }
    }
  };
}
