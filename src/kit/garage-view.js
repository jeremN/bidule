import * as THREE from 'three';
import chantier from '../worlds/chantier.js';
import { studioMap } from './finish.js';
import { earthwork } from './earthwork.js';
import { grp, mat, box, pile, freeze, add, ICO, cylY } from './geo.js';
import { airliner, helicopter, propPlane } from './aircraft.js';
import { tgv } from './rail-kit.js';
import { shinkansen } from './urban-rail.js';

function constructionModel(id, root) {
  const st={g:root, wheels:[], tracks:[], links:[], A:{}, lastX:0};
  chantier.build({
    only:id, scene:root, makeStation:()=>st,
    part:(_,key,label,point)=>{st.A[key]=point;},
    roll:()=>{
      const dx=st.m.position.x-st.lastX;
      st.lastX=st.m.position.x;
      if(dx) for(const wheel of st.wheels) wheel.rotation.z-=dx/wheel.userData.r;
      st.tracks.forEach(track=>track.update(dx));
      st.links.forEach(link=>link.update());
    }
  });
  for(const child of root.children) if(child!==st.m) child.visible=false;
  st.m.position.set(0,0,0);
  st.lastX=0;
  return st;
}

function build(id, root) {
  if (chantier.order.includes(id)) {
    const st=constructionModel(id,root);
    return k=>{st.control(k); st.update?.(0);};
  }
  if(id==='tgv'){
    const train=tgv(root);
    const {set,min}=train.panto.userData;
    train.pantoB.userData.set(min);
    return k=>set(min+1.85*k);
  }
  if(id==='shinkansen'){
    const st={m:grp(root),wheels:[]};
    const doors=shinkansen(st);
    return doors;
  }
  if(id==='helico'){
    const h=helicopter(root,0xe14232);
    return k=>{
      h.position.y=5*k;
      h.userData.rotor.rotation.y=20*k;
      h.userData.tail.rotation.z=41*k;
    };
  }
  if(id==='helice'){
    const plane=propPlane(root,0xf35223);
    return k=>{plane.userData.prop.rotation.x=k*18;};
  }
  const plane=airliner(root,{tail:mat(0x287cd2)});
  const legs=plane.userData.gear.map(leg=>{
    const hinge=grp(plane,leg.position.x,1.485,leg.position.z);
    hinge.add(leg);
    leg.position.set(0,-1.485,0);
    return hinge;
  });
  return k=>legs.forEach(l=>{l.rotation.z=-1.52*k;l.visible=k<.99;});
}

function dispose(root){
  root.traverse(o=>{
    o.geometry?.dispose();
    for(const m of [o.material].flat()) {m?.map?.dispose();m?.dispose();}
  });
  root.clear();
}

// Render only on input or resize. The camera encloses the travel of each joint.
export function garageView(canvas) {
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(2,window.devicePixelRatio));
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  const scene=new THREE.Scene(), studio=studioMap(renderer);
  scene.environment=studio.texture;
  const sun=new THREE.DirectionalLight(0xfff1de,.78);
  sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);
  sun.shadow.bias=-.0003;
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.ShadowMaterial({opacity:.2}));
  floor.rotation.x=-Math.PI/2;
  floor.receiveShadow=true;
  scene.add(floor);
  scene.add(sun,new THREE.HemisphereLight(0xd5edff,0xdec7ba,.59));
  const camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,250);
  const root=grp(scene);
  let pose,job,angle=.43,frame=0;
  const center=new THREE.Vector3(),size=new THREE.Vector3();
  function draw(){
    frame=0;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!pose||!w||!h) return;
    const ratio=w/h, tilt=job ? .52 : .27;
    const a=Math.abs(Math.cos(angle)),b=Math.abs(Math.sin(angle));
    const height=job?Math.max(10.8,16/ratio):1.09*Math.max((size.x*a+size.z*b)/ratio,
      size.y*Math.cos(tilt)+(size.z*a+size.x*b)*Math.sin(tilt));
    camera.top=height/2;camera.bottom=-height/2;
    camera.right=height*ratio/2;camera.left=-camera.right;
    camera.position.set(Math.sin(angle),Math.tan(tilt),Math.cos(angle)).multiplyScalar(90).add(center);
    camera.lookAt(center);camera.updateProjectionMatrix();
    renderer.render(scene,camera);
  }
  function queue(){if(!frame) frame=requestAnimationFrame(draw);}
  function resize(){renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);queue();}
  const observer=new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  return {
    site(){
      dispose(root);
      job=site(root);
      angle=.49;
      center.set(-1,1.8,0);
      sun.position.set(-12,39,14);
      sun.target.position.set(3,0,0);sun.target.updateMatrixWorld();
      Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.1,far:80});
      sun.shadow.camera.updateProjectionMatrix();
    },
    work(step,k){
      if(!job)return;
      center.x=job(step,k);
      queue();
    },
    select(id){
      job=null;
      dispose(root);
      pose=build(id,root);
      const bounds=new THREE.Box3(),temp=new THREE.Box3();
      for(const k of [0,.25,.5,.75,1]){
        pose(k); root.updateMatrixWorld(true);
        root.traverseVisible(o=>{
          if(!o.isMesh) return;
          if(!o.geometry.boundingBox) o.geometry.computeBoundingBox();
          bounds.union(temp.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld));
        });
      }
      bounds.getCenter(center);bounds.getSize(size);
      floor.position.y=-.012;
      const r=size.length()*.7;
      sun.position.set(-r,3*r,r).add(center);
      sun.target.position.copy(center);sun.target.updateMatrixWorld();
      Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:.1,far:6*r});
      sun.shadow.camera.updateProjectionMatrix();
      root.traverse(o=>{if(o.isMesh)o.castShadow=true;});
      return chantier.data[id];
    },
    move(k,yaw){pose(k);angle=yaw;queue();},
    dispose(){
      observer.disconnect();cancelAnimationFrame(frame);
      dispose(root);studio.dispose();renderer.dispose();renderer.forceContextLoss();
    }
  };
}

function site(root) {
  const loader=constructionModel('pelleteuse',grp(root));
  const truck=constructionModel('camion',grp(root));
  const base=grp(root);
  box(base,25,.75,12,0x83ba56,3,-.83,0);
  box(base,24,.46,11,0xe5b678,3,-.24,0);
  box(base,23,.06,4.3,0x918b87,3,-.03,2.15);
  for(let i=-8;i<15;i+=2){
    box(base,1,.02,.12,0xffefb8,i,.01,4);
    box(base,.13,1.1,.13,0x945636,i,.54,-5);
    for(const y of [.42,.87])box(base,2,.19,.09,0xffdf9a,i+1,y,-4.88);
  }
  for(const x of [-7,-5,5,8,12,14]){
    box(base,.65,.1,.65,0x403952,x,.05,-.2);
    add(base,new THREE.ConeGeometry(.29,.83,10),0xff531e,x,.51,-.2);
    cylY(base,.16,.12,0xfffaeb,x,.55,-.2);
  }
  freeze(base);
  base.traverse(o=>{if(o.isMesh)o.receiveShadow=true;});
  const source=pile(root,3.65,-2.3,1),target=pile(root,6.35,2.15,1);
  const clods=Array.from({length:12},(_,i)=>add(root,ICO,i%2?0x80472a:0xaa6233));
  const arrow=grp(root);
  add(arrow,new THREE.ConeGeometry(.54,.65,4),0xffb400).rotation.z=Math.PI;
  box(arrow,.43,.45,.43,0xffd323,0,.49,0);
  root.traverse(o=>{if(o.isMesh && o.parent!==base)o.castShadow=true;});
  return (step,k)=>{
    const p=earthwork(step,k);
    loader.m.position.set(p.x,0,-2.3);
    loader.setPose(p);
    loader.tur.rotation.y=p.yaw;
    loader.ball.visible=p.ball>0;
    loader.ball.scale.setScalar(.52*p.ball);
    loader.update(0);
    truck.m.position.set(p.truck,0,2.15);
    truck.bed.rotation.z=p.bed;
    truck.dirt.visible=p.cargo>0;
    truck.dirt.scale.set(p.cargo,Math.sqrt(p.cargo),1);
    truck.update(0);
    source.scale.setScalar(p.source);
    target.visible=p.destination>0;
    target.scale.setScalar(p.destination);
    const unloading=step===4;
    clods.forEach((stone,i)=>{
      const f=(unloading?p.sliding:p.falling)*2-i/12;
      stone.visible=f>0&&f<1;
      if(!stone.visible)return;
      stone.scale.setScalar(.12+.05*(i%3));
      stone.position.set(unloading?7.4-f:1.55+.4*Math.cos(i),
        unloading?1.7-1.25*f*f:3.55-1.4*f*f,2.15+.56*Math.sin(i));
    });
    arrow.visible=step<5;
    if(arrow.visible)arrow.position.set(...[[-1,1,-2.3],[4.35,1.9,-2.3],[1,3.4,2.15],[6.35,1,2.15],[6.35,2,2.15]][step]);
    return p.center;
  };
}
