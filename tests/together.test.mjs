import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scenes, feelings, moods, organs, crossings, crossingRule } from '../src/components/together.ts';

test('Each friend can be heard or offered a concrete activity',()=>{
  assert.deepEqual(feelings.map(i=>moods[i]),['La tristesse','La colère','La peur','La joie']);
  assert.equal(feelings.length,scenes.length);
  for(const [event,emotion,listen,offer] of scenes){
    assert.ok(event && emotion && listen && offer && listen!==offer);
  }
});
test('Each organ has two questions and an explanation',()=>{
  assert.equal(new Set(organs.map(([name])=>name)).size,4);
  for(const [name,easy,hard,answer] of organs){
    assert.ok(easy!==hard && answer.startsWith(name));
  }
});
test('Crossing requires a green pedestrian signal, clear street and adult permission',()=>{
  for(const scene of crossings){
    if(scene.ready){
      assert.ok(scene.green && !scene.traffic && scene.story.includes('adulte'));
      assert.match(crossingRule(scene),/main dans la main/);
    }else assert.match(crossingRule(scene),/attend|reste/);
  }
  assert.ok(crossings.some(s=>s.green && s.traffic && !s.ready));
  assert.ok(crossings.some(s=>s.green && !s.traffic && !s.ready));
});
