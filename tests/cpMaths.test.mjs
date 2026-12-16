import {test} from 'node:test';
import assert from 'node:assert/strict';
import {problems,total,allowed,ready,move,advice,choices,mathStep} from '../src/components/cpMaths.ts';
import {encodeBackup,parseBackup} from '../src/components/backup.ts';

test('Une caisse vaut dix pommes et un échange conserve le total',()=>{
  for(let tens=0;tens<=10;tens++)for(let ones=0;ones<=19&&tens*10+ones<=100;ones++){
    const stock={tens,ones};
    for(let i=0;i<6;i++){
      const after=move(stock,i);
      if(after){
        assert.equal(total(after)-total(stock),[10,1,-10,-1,0,0][i]);
        assert.deepEqual(move(after,[2,3,0,1,5,4][i]),stock);
        assert.ok(after.ones>=0&&after.ones<=19&&after.tens>=0&&total(after)<=100);
      }
    }
  }
});
test('Les indices permettent de finir chacun des vingt exercices depuis toute position accessible',()=>{
  for(const [track,list] of problems.entries()){
    assert.equal(list.length,5);
    for(const task of list){
      assert.equal(task.goal,total(task.stock)+task.change);
      const answers=choices(task.goal);
      assert.equal(new Set(answers).size,3);
      assert.ok(answers.includes(task.goal)&&answers.every(n=>n>=0&&n<=100));
      const seen=new Set(),queue=[task.stock];
      for(const start of queue){
        const id=JSON.stringify(start);
        if(seen.has(id))continue;
        seen.add(id);
        if(ready(task,start))continue;
        for(let i=0;i<6;i++)if(allowed(track,task,start,i))queue.push(move(start,i));
        let s=start;
        for(let i=0;i<30&&!ready(task,s);i++){
          const action=advice(task,s);
          assert.ok(allowed(track,task,s,action),JSON.stringify({track,task,s,action}));
          s=move(s,action);
        }
        assert.ok(ready(task,s));
      }
    }
  }
});
test('Le carnet de maths ne conserve que la progression des quatre ateliers',()=>{
  const entries={'cp.math.0':'2','cp.math.3':'5'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const raw of ['10','-1','6','1.2','pomme']){
    assert.throws(()=>encodeBackup({'cp.math.0':raw},[]));
    assert.equal(mathStep(raw),0);
  }
  assert.throws(()=>encodeBackup({'cp.math.4':'3'},[]));
});
