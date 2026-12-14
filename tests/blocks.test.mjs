import {test} from 'node:test';
import assert from 'node:assert/strict';
import {plans,nextBlock,pieces} from '../src/components/blocks.ts';

for(const hard of [false,true]) {
  test('Every matching stack leads to a complete model, challenge='+hard,()=>{
    for(const {columns} of plans(hard)){
      const seen=new Set();
      function visit(heights) {
        const key=heights.join();
        if(seen.has(key)) return;
        seen.add(key);
        const id=nextBlock(columns,heights);
        if(id===undefined) return assert.deepEqual(heights,columns.map(c=>c.length));
        assert.ok(pieces[id]);
        const choices=columns.map((c,i)=>c[heights[i]]===id);
        assert.ok(choices.some(Boolean));
        choices.forEach((valid,i)=>{
          if(valid) visit(heights.map((n,j)=>i===j?n+1:n));
        });
      }
      visit(columns.map(()=>0));
    }
  });
}
