import {test} from 'node:test';
import assert from 'node:assert/strict';
import {trails,checkPick,trailProgress} from '../src/components/cpDiscovery.ts';
import {encodeBackup,parseBackup} from '../src/components/backup.ts';

test('Six thèmes de quatre étapes avec un indice et un prolongement familial',()=>{
  assert.equal(trails.length,6);
  for(const trail of trails){
    assert.ok(trail.family);
    assert.equal(trail.tasks.length,4);
    for(const t of trail.tasks){
      assert.ok(t.prompt&&t.result&&t.hint);
      if(t.adjust){
        assert.ok(t.temperatures.length===1&&t.adjust>=0&&t.adjust<=30);
        continue;
      }
      assert.ok(t.path.length>0);
      assert.equal(t.choices.length,new Set(t.choices).size);
      for(const [i,n] of t.path.entries()){
        assert.ok(t.choices[n]);
        assert.equal(t.choices.filter((_,k)=>checkPick(t,i,k)).length,1);
        assert.ok(checkPick(t,i,n));
      }
      assert.ok(!checkPick(t,t.path.length,0));
    }
  }
});
test('Les trajets suivent les rues et le retour reprend le détour en sens inverse',()=>{
  const paths=trails[0].tasks.map(t=>t.path);
  for(const path of paths)for(const [i,n] of path.slice(1).entries()){
    const last=path[i];
    assert.equal(Math.abs(n%3-last%3)+Math.abs(Math.floor(n/3)-Math.floor(last/3)),1);
  }
  assert.deepEqual(paths[3],paths[2].toReversed());
});
test('Les consignes anglaises acceptent les répétitions et le thermomètre se règle par degrés',()=>{
  assert.ok(trails[5].tasks.every(t=>t.lang==='en-GB'));
  assert.deepEqual(trails[5].tasks[2].path,[2,2]);
  const temps=trails[3].tasks;
  for(const t of temps.slice(0,2))assert.equal(parseInt(t.choices[t.path[0]]),t.temperatures[0]);
  assert.equal(temps[3].adjust,temps[3].temperatures[0]+4);
});
test('Les sauvegardes limitent les étapes et numéros de thème',()=>{
  const entries={'cp.world.0':'2','cp.world.5':'4'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const raw of ['10','-1','5','1.2','pomme']){
    assert.throws(()=>encodeBackup({'cp.world.0':raw},[]));
    assert.equal(trailProgress(raw),0);
  }
  assert.throws(()=>encodeBackup({'cp.world.6':'3'},[]));
});
test('La chronologie requiert de lire les étiquettes et les dates',()=>{
  const times=trails[1].tasks;
  assert.equal(new Set(times.map(t=>t.path.join(','))).size,4);
  const ordered=times.map(t=>t.path.map(i=>t.choices[i]));
  assert.deepEqual(ordered[0],['Petit déjeuner','Déjeuner','Dîner']);
  assert.deepEqual(ordered[1],['Mardi','Mercredi','Jeudi']);
  for(const row of ordered.slice(2)){
    const dates=row.map(s=>parseInt(s));
    assert.deepEqual(dates,dates.toSorted((a,b)=>a-b));
  }
});
