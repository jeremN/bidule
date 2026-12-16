import {test} from 'node:test';
import assert from 'node:assert/strict';
import {amount,digits,exchange,operations,plan,levels,buildNumbers,groups,slices,equalShare,checkFraction,mathsProgress} from '../src/components/ce1Maths.ts';
import {encodeBackup,parseBackup} from '../src/components/backup.ts';

test('Représenter de 0 à 1 000, défaire et reformer sans modifier le total',()=>{
  for(let n=0;n<=1000;n++){
    const row=digits(n);
    assert.equal(amount(row),n);
    for(let i=0;i<3;i++){
      const after=exchange(row,i,true);
      if(row[i+1]){
        assert.equal(amount(after),n);
        assert.deepEqual(exchange(after,i),row);
      }else assert.equal(after,null);
    }
  }
  assert.deepEqual(exchange([0,0,10,0],2),[0,0,0,1]);
});
test('Les retenues et les échanges successifs respectent la valeur de chaque colonne',()=>{
  for(const {a,b,sign} of operations){
    const steps=plan(a,b,sign);
    assert.deepEqual(steps[0].before,digits(a));
    assert.deepEqual(steps.at(-1).after,digits(a+sign*b));
    for(const {before,after,action} of steps){
      const swap=['split','group'].includes(action.kind);
      assert.equal(amount(after)-amount(before),swap?0:sign*action.count*10**action.index);
      assert.ok(after.every(n=>n>=0&&n<=19));
    }
  }
  assert.deepEqual(plan(302,17,-1).map(s=>s.action.kind),['split','split','take','take']);
  assert.deepEqual(plan(1000,1,-1).at(-1).after,[9,9,9,0]);
});
test('Les quatre ateliers ont six étapes et les parts sont strictement égales',()=>{
  for(const set of [buildNumbers,operations,groups,slices])assert.equal(set.length,levels);
  for(const {plates,each} of groups){
    const row=Array(plates).fill(each);
    assert.ok(equalShare(row,each));
    row[0]--;row[1]++;
    assert.ok(!equalShare(row,each));
  }
  for(const {parts,take} of slices){
    assert.ok(take>0&&take<parts);
    assert.equal(checkFraction(String(take),String(parts),take,parts),'');
    assert.match(checkFraction(String(parts),String(take),take,parts),/bas/);
    assert.match(checkFraction('',String(parts),take,parts),/haut/);
  }
});
test('La progression CE1 est limitée à six étapes pour chaque atelier',()=>{
  const entries={'ce1.math.0':'2','ce1.math.3':'6'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const v of ['7','12','-1','6.0','essai']){
    assert.equal(mathsProgress(v),0);
    assert.throws(()=>encodeBackup({'ce1.math.0':v},[]));
  }
  assert.throws(()=>encodeBackup({'ce1.math.4':'3'},[]));
});
