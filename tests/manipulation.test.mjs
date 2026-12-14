import { test } from 'node:test';
import assert from 'node:assert/strict';
import { feedback, rounds } from '../src/components/manipulation.ts';

for (const hard of [false,true]) {
  for (const game of ['basket','snack','height','train']) {
    test(game+' / '+(hard?'challenge':'discovery'),()=>{
      const tasks=rounds(game,hard);
      assert.equal(tasks.length,3);
      for(const task of tasks) {
        const {target,options}=task;
        assert.ok(target.length>0 && target.length<=4);
        assert.equal(feedback(task,target),'');
        assert.ok(feedback(task,target.slice(1)));
        if(game==='basket') {
          assert.match(feedback(task,[...target,0]),/Enlève/);
        } else {
          assert.ok(target.every(n=>options.includes(n)));
          if(game==='snack') assert.equal(feedback(task,[...target].reverse()),'');
          else assert.ok(feedback(task,[(target[0]+1)%3,...target.slice(1)]));
        }
      }
    });
  }
}
