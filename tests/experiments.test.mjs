import { test } from 'node:test';
import assert from 'node:assert/strict';
import { weighing, tilt, beans, changes } from '../src/components/experiments.ts';

test('La balance penche vers le côté le plus lourd et chaque fruit a un seul équilibre',()=>{
  for(const tasks of weighing){
    assert.ok(tasks.some(t=>t.load>t.mass) && tasks.some(t=>t.load<t.mass));
    for(const {mass,load} of tasks){
      assert.ok(load>=0 && load<=6 && load!==mass);
      assert.deepEqual([0,1,2,3,4,5,6].filter(n=>tilt(mass,n)===0),[mass]);
      for(let n=0;n<=6;n++)assert.equal(Math.sign(tilt(mass,n)),Math.sign(mass-n));
    }
  }
});
test('Les indices correspondent aux observations des trois paires de pots',()=>{
  assert.deepEqual(beans.map(b=>b.labels[b.answer]),['Terre humide','Au chaud','Dans le noir']);
});
test('Les expériences suivent l’eau de la glace aux gouttes de condensation',()=>{
  assert.deepEqual(changes.map(c=>[c.from,c.cold,c.to]),[
    ['liquid',true,'ice'],['ice',false,'liquid'],['liquid',false,'air'],['air',true,'drops']
  ]);
  changes.slice(1).forEach((c,i)=>assert.equal(c.from,changes[i].to));
});
