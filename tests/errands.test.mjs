import { test } from 'node:test';
import assert from 'node:assert/strict';
import { missing, orders, shoppingList, servings, supplies } from '../src/components/errands.ts';

test('Une liste accepte les produits dans tout ordre et respecte les quantités',()=>{
  orders.forEach((rounds,level)=>rounds.forEach(list=>{
    assert.equal(new Set(list).size,level+2);
    assert.ok(list.length<=6);
    const copy=list.slice().reverse();
    for(let i=0;i<list.length;i++){
      const left=missing(list,copy.slice(0,i));
      assert.ok(left.includes(copy[i]));
      assert.doesNotMatch(shoppingList(left),/undefined/);
    }
    assert.deepEqual(missing(list,copy),[]);
  }));
  assert.equal(shoppingList([0,2,2,0,0]),'trois pommes, deux carottes');
  assert.deepEqual(missing([0,0,1],[0,0,0]),[1]);
});
test('Les carottes se distribuent une par une ou par groupes égaux',()=>{
  servings.forEach((rounds,level)=>rounds.forEach(each=>{
    const rabbits=Array.from({length:2+level},(_,i)=>i);
    const stock=rabbits.flatMap(i=>Array(each).fill(i));
    assert.deepEqual(missing(stock,Array(each).fill(rabbits).flat()),[]);
    assert.ok(!missing(stock,Array(each).fill(0)).includes(0));
  }));
});
test('Le cartable accepte toutes les combinaisons sans doublons',()=>{
  for(let i=0;i<supplies.length;i++)for(let j=i+1;j<supplies.length;j++){
    assert.deepEqual(missing([i,j],[j,i]),[]);
    for(let k=j+1;k<supplies.length;k++){
      assert.deepEqual(missing([i,j,k],[k,k,i]),[j]);
      assert.deepEqual(missing([i,j,k],[k,i,j]),[]);
    }
  }
});
