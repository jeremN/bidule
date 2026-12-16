import {test} from 'node:test';
import assert from 'node:assert/strict';
import {strokes,follow,problems} from '../src/components/upperPractice.ts';
import {pen} from '../src/components/upperWords.ts';
import {grades} from '../src/components/curriculum.ts';

test('La barre du t et le point du i commencent par un nouveau geste',()=>{
  for(const [letter,model] of Object.entries(pen)){
    const parts=strokes(model);
    assert.equal(parts.length,letter==='i'||letter==='t'?2:1);
    assert.ok(parts.every(d=>d.startsWith('M')));
  }
});
test('Un écart ne fait pas perdre le tracé et le croisement ne saute pas la boucle',()=>{
  const points=Array.from({length:51},(_,i)=>({x:i<26?i:50-i,y:0}));
  assert.equal(follow(points,0,{x:0,y:0},5),0);
  assert.equal(follow(points,4,{x:4,y:19},5),4);
  assert.equal(follow(points,4,{x:8,y:0},5),8);
  assert.equal(follow(points,46,{x:1,y:0},5),50);
});
test('Les problèmes sont représentables sur les cases et toutes les transformations sont réversibles',()=>{
  for(const hard of [false,true]){
    const max=hard?10:6;
    const bus=problems('busStop',hard);
    assert.ok(bus.some(p=>p.change<0)&&bus.some(p=>p.change>0));
    for(const task of bus){
      assert.equal(task.start+task.change,task.answer);
      assert.ok(task.answer>0&&task.answer<=max&&task.start<=max);
    }
    for(const task of problems('burrow',hard)){
      assert.equal(task.visible+task.answer,task.start);
      assert.ok(task.visible>0&&task.answer>0&&task.start<=max);
    }
    if(hard)assert.ok(bus.some(p=>p.answer===10));
  }
  assert.deepEqual(grades.GS.topics[1].games,['burrow','busStop']);
});
