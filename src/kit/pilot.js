import * as THREE from 'three';
import { grp, instanced } from './geo.js';
import { pilotPose } from './pilot-motion.js';

// Keep the skeleton in bird space. Only the single instanced mesh enters the scene.
export function pilot(parent, onUpdate, x, y, z, size, outfit, gesture) {
  const bird = grp(parent, x, y, z);
  bird.name = 'piaf';
  bird.userData.dynamic = true;
  bird.userData.outfit = outfit;
  bird.scale.setScalar(size);
  bird.rotation.y = -.65;
  const gold = 0xffd534, ink = 0x211c37, red = 0xff3932, orange = 0xff7815;
  const white = 0xfff9eb, blue = 0x3381de, green = 0x279c70;
  const body = new THREE.Group(), head = grp(body, 0, .45, 0);
  const bill = grp(head, .37, .04, 0), wings = [], eyes = [], parts = [];
  // Rest coordinates are absolute, even when the parent is a rotating joint.
  function oval(joint, color, x, y, z, w, h, d, tilt = 0) {
    const part = grp(joint);
    joint.updateWorldMatrix(true, false);
    part.position.copy(joint.worldToLocal(new THREE.Vector3(x, y, z)));
    part.rotation.z = tilt;
    part.scale.set(w, h, d);
    parts.push({part, color});
  }
  oval(body, gold, 0,.3,0, .35,.29,.32);
  oval(head, gold, .04,.63,0, .39,.36,.41);
  oval(body, red, 0,.39,0, .38,.085,.395);
  oval(body, red, -.5,.42,.08, .34,.055,.09,-.25);
  oval(body, red, -.48,.34,.08, .3,.045,.075,.14);
  oval(head, ink, .02,.72,0, .39,.064,.416);
  oval(head, orange, .47,.52,0, .16,.054,.14);
  oval(bill, orange, .46,.465,0, .13,.039,.127);
  for (const s of [-1,1]) {
    oval(body, orange, .085,.055,s*.15, .16,.06,.095);
    const wing = grp(body,-.14,.33,s*.32);
    wings.push(wing);
    oval(wing, 0xffad14, .02,.22,s*.34, .245,.116,.099,-.55);
    oval(wing, 0xffc326, .1,.22,s*.39, .186,.068,.07,-.38);
    oval(head, ink, .36,.72,s*.186, .114,.197,.197);
    oval(head, 0x54d8ff, .393,.72,s*.186, .106,.168,.168);
    const eye = grp(head,.42,.72,s*.186);
    eyes.push(eye);
    oval(eye, white, .423,.72,s*.186, .094,.133,.133);
    oval(eye, ink, .495,.72,s*.186, .055,.091,.065);
    oval(eye, white, .545,.76,s*.186, .019,.026,.026);
    if (outfit === 'music' || outfit === 'space') {
      oval(head, ink, -.04,.69,s*.4, .18,.19,.085);
      oval(head, outfit==='music'?red:white, -.04,.69,s*.46, .14,.15,.06);
      oval(head, blue, -.04,.69,s*.51, .08,.09,.024);
    }
  }
  if (outfit==='baker') {
    oval(head, white, .01,1,0, .31,.17,.34);
    for(const s of [-1,0,1])oval(head,white, .01,1.16-.05*Math.abs(s),s*.23, .29,.18,.2);
  } else if (outfit==='garden') {
    oval(head, 0xe89939, .01,.933,0, .53,.043,.6);
    oval(head, 0xffc463, .01,1,0, .31,.18,.31);
    oval(head, green, .01,.988,0, .33,.053,.33);
  } else if (outfit==='space') {
    oval(head, white, -.13,.73,0, .31,.39,.45);
    oval(head, white, .04,.951,0, .38,.14,.4);
    oval(body, white, 0,.24,0, .37,.18,.34);
  } else if (outfit==='medic'||outfit==='sailor') {
    oval(head, white, .015,.983,0, .31,.121,.34);
    oval(head, outfit==='sailor'?blue:green, .015,.932,0, .32,.048,.36);
    if(outfit==='sailor')oval(head,red,0,1.12,0,.08,.08,.08);
    else {
      oval(head,ink,.31,1,0,.038,.113,.113);
      oval(head,0xb7e6ff,.34,1,0,.021,.09,.09);
    }
  } else {
    oval(head, gold, -.08,.98,0, .07,.16,.055,.92);
    oval(head, gold, .025,.99,0, .055,.12,.05,-.25);
    if(outfit==='diver'){
      oval(head,blue,-.09,.86,.46,.045,.36,.045);
      oval(head,orange,-.09,1.2,.46,.055,.065,.055);
    }
  }
  const mesh = instanced(bird,new THREE.SphereGeometry(1,16,12),parts.length,i=>parts[i].color);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function pose(t) {
    const p = pilotPose(t,gesture,motion.matches);
    head.rotation.set(0,p.gaze,p.nod);
    wings[1].rotation.z = p.wing;
    wings[0].rotation.z = gesture==='sing'?p.wing:.08;
    bill.rotation.z = -p.beak*6;
    for(const eye of eyes)eye.scale.y=p.eye;
    body.updateMatrixWorld(true);
    parts.forEach(({part},i)=>mesh.setMatrixAt(i,part.matrixWorld));
    mesh.instanceMatrix.needsUpdate=true;
  }
  pose(0);
  let still=motion.matches;
  onUpdate((dt,t)=>{
    if(still&&motion.matches)return;
    still=motion.matches;
    pose(t);
  });
}
