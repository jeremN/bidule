import test from 'node:test';
import assert from 'node:assert/strict';
import {subjects,years,coast,events,history,chains,days,report,news,roles,rolePlan} from '../src/components/ce2Discovery.ts';
import {labels} from '../src/components/wildlife.ts';
import {encodeBackup,parseBackup} from '../src/components/backup.ts';

test('La baie et son journal donnent des repères cohérents',()=>{
  assert.equal(subjects.length,5);
  assert.deepEqual(years.map(y=>events.filter(e=>e.year<=y).length),[1,3,4]);
  assert.equal(events[3].year-events[2].year,parseInt(history[1].answers[history[1].key]));
  for(const q of [...coast,...history,...chains.map(c=>c.question)]){
    assert.ok(q.hint&&q.why&&q.ask&&q.answers[q.key]);
    assert.equal(new Set(q.answers).size,3);
  }
});
test('Les quatre chaînes sont illustrées et deux prédateurs peuvent partager une proie',()=>{
  assert.equal(chains.length,4);
  for(const {links} of chains){
    assert.equal(new Set(links).size,3);
    for(const id of links)assert.ok(labels[id]);
  }
  assert.deepEqual(chains.slice(2).map(c=>c.links.slice(1)),[['mouse','owl'],['mouse','fox']]);
});
test('Le bulletin énonce en anglais les trois jours, le ciel et les températures',()=>{
  assert.deepEqual(days.map((_,i)=>report(i)),['On Monday, it’s sunny. It’s eighteen degrees.','On Tuesday, it’s rainy. It’s twelve degrees.','On Wednesday, it’s cloudy. It’s fifteen degrees.']);
});
test('Les trois tâches suivent les rôles pour les quatre émissions',()=>{
  for(let i=0;i<4;i++){
    for(const order of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,1,0],[2,0,1]]){
      const plan=rolePlan(order,i);
      assert.deepEqual(plan.map(p=>p.role),order.map(j=>roles[j]));
      assert.deepEqual(plan.map(p=>p.task),order.map(j=>news[i][j]));
    }
    for(const order of [[1,2],[1,1,2],[0,1,3]])assert.deepEqual(rolePlan(order,i),[]);
  }
});
test('CE2 : la progression des cinq thèmes se restaure sans écraser le CE1',()=>{
  const entries={'ce2.world.0':'2','ce2.world.4':'4','ce1.world.4':'1'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const e of [{'ce2.world.5':'2'},{'ce2.world.0':'5'}])assert.throws(()=>encodeBackup(e,[]));
});
