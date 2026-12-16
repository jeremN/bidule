import {test} from 'node:test';
import assert from 'node:assert/strict';
import {anatomy,explanation,riddles} from '../src/components/anatomy.ts';
import {organs} from '../src/components/together.ts';

test('La silhouette et les activités de maternelle partagent les mêmes repères',()=>{
  assert.equal(anatomy.length,6);
  assert.equal(new Set(anatomy.map(p=>p.icon)).size,6);
  assert.equal(new Set(anatomy.map(p=>p.id)).size,6);
  organs.forEach(([name],icon)=>assert.equal(anatomy.find(p=>p.icon===icon).name,name));
  for(const p of anatomy){
    assert.ok(p.question.endsWith('?')&&p.hint&&p.more&&p.chapter);
    assert.equal(explanation(p),p.name+'. '+p.role+' '+p.tryIt);
    assert.ok(!explanation(p).includes('..'));
  }
});
test('Une partie de devinettes visite les six régions une fois sans modifier la silhouette',()=>{
  const order=anatomy.map(p=>p.id);
  for(const value of [0,.5,.999]){
    const cards=riddles(()=>value);
    assert.notEqual(cards,anatomy);
    assert.deepEqual(cards.map(p=>p.id).sort(),[...order].sort());
    assert.deepEqual(anatomy.map(p=>p.id),order);
  }
});
