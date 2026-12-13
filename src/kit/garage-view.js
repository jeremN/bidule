import * as THREE from 'three';
import chantier from '../worlds/chantier.js';
import { studioMap } from './finish.js';
import { grp, mat } from './geo.js';
import { airliner, helicopter, propPlane } from './aircraft.js';
import { tgv } from './rail-kit.js';
import { shinkansen } from './urban-rail.js';

function build(id, root) {
  const st={g:root, wheels:[], tracks:[], links:[], A:{}, lastX:0};
  if (chantier.order.includes(id)) {
    chantier.build({
      only:id, scene:root, makeStation:()=>st,
      part:(_,key,label,point)=>{st.A[key]=point;},
      roll:()=>{
        const dx=st.m.position.x-st.lastX;
        st.lastX=st.m.position.x;
        if(dx) for(const wheel of st.wheels) wheel.rotation.z-=dx/wheel.userData.r;
        st.links.forEach(link=>link.update());
      }
    });
    for(const child of root.children) if(child!==st.m) child.visible=false;
    st.m.position.set(0,0,0);
    st.lastX=0;
    return k=>{st.control(k); st.update?.(0);};
  }
  if(id==='tgv'){
    const train=tgv(root);
    const {set,min}=train.panto.userData;
    train.pantoB.userData.set(min);
    return k=>set(min+1.85*k);
  }
  if(id==='shinkansen'){
    st.m=grp(root);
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
  const sun=new THREE.DirectionalLight(0xfff1de,1.1);
  sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);
  sun.shadow.bias=-.0003;
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.ShadowMaterial({opacity:.2}));
  floor.rotation.x=-Math.PI/2;
  floor.receiveShadow=true;
  scene.add(floor);
  scene.add(sun,new THREE.HemisphereLight(0xe4f6ff,0xf6d8ce,.86));
  const camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,250);
  const root=grp(scene);
  let pose,angle=.43,frame=0;
  const center=new THREE.Vector3(),size=new THREE.Vector3();
  function draw(){
    frame=0;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!pose||!w||!h) return;
    const ratio=w/h, tilt=.27;
    const a=Math.abs(Math.cos(angle)),b=Math.abs(Math.sin(angle));
    const height=1.09*Math.max((size.x*a+size.z*b)/ratio,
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
    select(id){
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
