import { test } from 'node:test';
import assert from 'node:assert/strict';
import { caseChoices, letterNames, stages, peaks, zigzag } from '../src/components/discover.ts';

test('Each letter has one printed match and a spoken name',()=>{
  const alphabet=Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  for(const hard of [false,true])for(let i=0;i<26;i++){
    alphabet.push(alphabet.shift());
    const tasks=caseChoices(alphabet,hard);
    assert.equal(tasks.length,hard?5:3);
    for(const {target,choices} of tasks){
      assert.ok(letterNames[target.charCodeAt(0)-65]);
      assert.equal(new Set(choices).size,hard?4:2);
      assert.equal(choices.filter(c=>c.toUpperCase()===target).length,1);
    }
  }
});

test('All turns stay inside the board and adjacent samples are reachable',()=>{
  for(const hard of [false,true])for(let step=0;step<3;step++){
    const heights=peaks(step,hard);
    for(let i=1;i<=40;i++){
      const y=zigzag(heights,i/40);
      assert.ok(y>=54 && y<=176);
      assert.ok(Math.hypot(316/40,y-zigzag(heights,(i-1)/40))<23);
    }
  }
});

test('The butterfly develops through four illustrated stages',()=>{
  assert.deepEqual(stages.map(s=>s[0]),['L’œuf','La chenille','La chrysalide','Le papillon']);
});
