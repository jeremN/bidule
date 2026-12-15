import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { journey, missions } from '../src/kit/missions.js';

for(const [world,plan] of Object.entries(missions)){
  test(world+' · les trois scènes existent et chaque action doit finir avant la suite',()=>{
    const space=['espace','orbite','lune-mars'].includes(world);
    const files=space?['espace','space-missions']:[world];
    const source=files.map(file=>readFileSync(new URL('../src/worlds/'+file+'.js',import.meta.url),'utf8')).join('\n');
    assert.equal(new Set(plan.steps.map(([id])=>id)).size,3);
    const trip=journey(plan);
    for(const [index,[id,question,result]] of plan.steps.entries()){
      assert.match(source,new RegExp('\\b'+id+'\\s*:\\s*(?:\\{\\s*(?:short|name):|(?:mission|flight|swim)\\()'));
      assert.ok(question.endsWith('?') && result);
      assert.equal(trip.index,index);
      assert.equal(trip.phase,'choose');
      assert.equal(trip.choose(plan.steps[(index+1)%3][0]),false);
      trip.finish(id);
      assert.equal(trip.phase,'choose');
      assert.equal(trip.choose(id),true);
      assert.equal(trip.choose(id),false);
      trip.next();
      trip.finish('other');
      assert.equal(trip.phase,'ready');
      trip.finish(id);
      assert.equal(trip.phase,index===2?'done':'next');
      trip.next();
    }
    assert.equal(trip.index,0);
    assert.equal(trip.phase,'choose');
  });
}
