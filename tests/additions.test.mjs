import {test} from 'node:test';
import assert from 'node:assert/strict';
import {additions} from '../src/components/manipulation.ts';

for(const hard of [false,true]) test('Adding apples, challenge='+hard,()=>{
  const tasks=additions(hard);
  assert.equal(tasks.length,3);
  assert.equal(new Set(tasks.map(t=>[t.start,t.extra].join())).size,3);
  for(const {start,extra,total,options} of tasks){
    assert.ok(start>0 && extra>0);
    assert.equal(start+extra,total);
    assert.equal(options.length,hard?3:2);
    assert.equal(new Set(options).size,options.length);
    assert.ok(options.includes(total));
    assert.ok(options.every(n=>n>=1 && n<=(hard?4:3)));
  }
});
