import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {questions,narration,surprise} from '../src/components/questions.ts';
import {topics,classics} from '../src/components/science.ts';
import {missions} from '../src/kit/missions.js';

test('Neuf questions illustrées, trois étapes et deux prolongements par question',()=>{
  assert.equal(questions.length,9);
  assert.equal(new Set(questions.map(q=>q.id)).size,9);
  for(const q of questions){
    assert.ok(q.question.endsWith('?')&&q.answer&&q.together&&q.more&&q.reference);
    assert.ok(existsSync(new URL('../src/art/questions/'+q.id+'.webp',import.meta.url)));
    assert.equal(narration(q),q.question+' '+q.answer);
    assert.equal(q.steps.length,3);
    assert.equal(new Set(q.steps).size,3);
    assert.ok([...topics,...classics].includes(q.experiment));
    assert.ok(missions[q.world.slice(1)]);
  }
});
test('Une autre question offre tous les autres thèmes sans répétition immédiate',()=>{
  const n=questions.length;
  for(let i=0;i<n;i++){
    const choices=Array.from({length:n-1},(_,j)=>surprise(i,()=>(j+.4)/(n-1)));
    assert.deepEqual(choices,questions.map((_,k)=>k).filter(k=>k!==i));
  }
});
