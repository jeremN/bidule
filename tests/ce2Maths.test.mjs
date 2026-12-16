import test from 'node:test';
import assert from 'node:assert/strict';
import {counts,units,countClue,problems,calculation,matches,measurement,figures,geometryHint,pointName} from '../src/components/ce2Maths.ts';
import {encodeBackup,parseBackup} from '../src/components/backup.ts';

test('Compteur CE2 : les indices conduisent à la cible sans sortir du compteur',()=>{
  for(const [start,target] of counts){
    let n=start;
    for(let i=0;n!==target&&i<30;i++){
      const hint=countClue(n,target);
      const column=units.findIndex(u=>hint.includes(u));
      assert.ok(column>=0);
      n+=(hint.includes('Avance')?1:-1)*10**(3-column);
      assert.ok(n>=0&&n<=10000);
    }
    assert.equal(n,target);
  }
});
test('Problèmes CE2 : les deux calculs sont liés et les partages exacts',()=>{
  assert.deepEqual(problems.map(p=>{
    const a=calculation(p,0),b=calculation(p,1);
    assert.equal(b.a,a.result);
    return [a.result,b.result];
  }),[[72,55],[423,327],[72,12],[245,293],[240,30],[7525,3875]]);
  for(const value of ['','3e1','30 mm','0x1e','3.0'])assert.ok(!matches(value,30));
  assert.ok(matches('30',30));
});
test('Mesures CE2 : graduations en cm et en mm',()=>{
  assert.deepEqual(Array.from({length:6},(_,i)=>measurement(i).answer),[2,4,30,25,43,57]);
});
test('Géoplan CE2 : tous les départs, sens, translations et quarts de tour',()=>{
  assert.equal(new Set(Array.from({length:25},(_,i)=>pointName(i))).size,25);
  for(const [i,{a,b,triangle}] of figures.entries()){
    for(const [w,h] of [[a,b],[b,a]])for(let x=0;x+w<5;x++)for(let y=0;y+h<5;y++){
      const start=x+5*y,pts=[start,start+w,...(triangle?[]:[start+w+5*h]),start+5*h];
      for(let j=0;j<pts.length;j++){
        pts.push(pts.shift());
        assert.equal(geometryHint(i,pts),'');
        assert.equal(geometryHint(i,[...pts].reverse()),'');
      }
    }
  }
  for(const pts of [[0,2,10,12],[0,2,12,12],[0,1,6,5],[0,2,27,25],[]])assert.ok(geometryHint(0,pts));
  assert.ok(geometryHint(2,[0,3,11]));
});
test('CE2 : reprise des quatre ateliers de maths',()=>{
  const entries={'ce2.math.0':'1','ce2.math.3':'6','ce1.math.2':'4'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const e of [{'ce2.math.4':'1'},{'ce2.math.0':'7'}])assert.throws(()=>encodeBackup(e,[]));
});
