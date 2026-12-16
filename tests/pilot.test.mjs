import {test} from 'node:test';
import assert from 'node:assert/strict';
import {pilotPose} from '../src/kit/pilot-motion.js';
import {readFileSync} from 'node:fs';

const gestures=['point','listen','wave','sing'];
test('le piaf conserve une pose lisible quand les mouvements sont réduits',()=>{
  for(const gesture of gestures){
    const pose=pilotPose(0,gesture,true);
    assert.deepEqual(pilotPose(3.54,gesture,true),pose);
    assert.equal(pose.eye,1);
    assert.ok(pose.wing>0);
  }
  assert.equal(new Set(gestures.map(g=>pilotPose(0,g,true).wing)).size,4);
});
test('les articulations restent bornées et les yeux se rouvrent après un clignement',()=>{
  for(const gesture of gestures){
    for(let i=0;i<720;i++){
      const p=pilotPose(i/60,gesture);
      assert.ok(p.eye>0 && p.eye<=1 && p.beak>=0 && p.beak<=.1);
      assert.ok(p.wing>=0 && p.wing<=2.1);
      assert.ok(Math.abs(p.nod)<.25 && Math.abs(p.gaze)<.3);
    }
    assert.ok(pilotPose(3.54,gesture).eye<.1);
    assert.equal(pilotPose(3.7,gesture).eye,1);
  }
});
test('les huit apparitions du piaf ont une tenue et un geste explicites',()=>{
  const outfits=new Set();
  for(const world of ['espace','aquarium','potager','musique','jouets','veterinaire','eau','boulangerie']){
    const source=readFileSync(new URL('../src/worlds/'+world+'.js',import.meta.url),'utf8');
    const [,outfit,gesture]=source.match(/pilot\(.*?'(\w+)','(\w+)'\)/);
    assert.ok(gestures.includes(gesture));
    outfits.add(outfit);
  }
  assert.equal(outfits.size,8);
});
