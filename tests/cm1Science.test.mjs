import test from 'node:test';
import assert from 'node:assert/strict';
import {tracks,species,links,edgeIndex,web,debates,portraits,properties,riddles,reply} from '../src/components/cm1Science.ts';
import {parseBackup,encodeBackup} from '../src/components/backup.ts';
test('CM1 : positions à intervalles réguliers et trajectoire circulaire',()=>{
  function gaps(step){
    const dots=tracks[step].dots;
    return dots.slice(1).map(([x],i)=>x-dots[i][0]);
  }
  assert.deepEqual(gaps(0),[65,65,65,65]);
  for(const [x,y] of tracks[1].dots)assert.ok(Math.abs(Math.hypot(x-160,y-98)-80)<1);
  assert.deepEqual(gaps(2),[26,52,78,104]);
  assert.deepEqual(gaps(3),[104,78,52,26]);
});
test('CM1 : les relations du pré se construisent de la nourriture vers le consommateur',()=>{
  let end=0;
  for(const q of web){
    assert.equal(q.first,end);
    end=q.end;
  }
  assert.equal(end,links.length);
  assert.deepEqual(links.map(([a,b])=>[species[a],species[b]]),[
    ['grass','rabbit'],['seed','mouse'],['rabbit','fox'],['mouse','fox'],['mouse','owl']
  ]);
  for(const [i,[a,b]] of links.entries()){
    assert.equal(edgeIndex(a,b),i);
    assert.equal(edgeIndex(b,a),-1);
  }
  for(const q of [...tracks,...web])assert.ok(q.answers[q.key]&&q.hint&&q.why);
});
test('CM1 : deux règles défendables et une objection par proposition',()=>{
  assert.equal(debates.length,4);
  for(const d of debates)for(const items of [d.voices,d.rules,d.reasons,d.limits])assert.equal(new Set(items).size,2);
});
test('CM1 : les trois questions identifient les quatre animaux',()=>{
  assert.equal(new Set(properties.map(row=>row.join())).size,4);
  assert.deepEqual(riddles.map(r=>portraits[r.id]),['owl','fox','rabbit','duck']);
  assert.equal(reply(1,0),'Yes, it does.');
  assert.equal(reply(0,2),'No, it can’t.');
  assert.equal(reply(2,2),'Yes, it can.');
  assert.equal(reply(3,1),'No, it doesn’t.');
});
test('CM1 : les étapes sont indépendantes des parcours précédents',()=>{
  const entries={'cm1.sciences.0':'2','cm1.sciences.3':'4','cm1.culture.0':'3'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const e of [{'cm1.sciences.4':'2'},{'cm1.sciences.0':'5'}])assert.throws(()=>encodeBackup(e,[]));
});
