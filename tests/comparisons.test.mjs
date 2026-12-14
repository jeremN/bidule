import { test } from 'node:test';
import assert from 'node:assert/strict';
import { comparisons } from '../src/components/manipulation.ts';

for (const hard of [false,true]) {
  test('Apple trays have a unique answer in each round, challenge='+hard,()=>{
    const [more,less,same]=comparisons(hard);
    assert.equal(more.target,Math.max(...more.options));
    assert.equal(less.target,Math.min(...less.options));
    assert.equal(same.target,same.model);
    for(const {options,target} of [more,less,same]){
      assert.equal(options.length,hard?3:2);
      assert.equal(new Set(options).size,options.length);
      assert.ok(options.includes(target));
      assert.ok(options.every(n=>n>=1 && n<=(hard?4:3)));
    }
  });
}
