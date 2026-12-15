import { test } from 'node:test';
import assert from 'node:assert/strict';
import { labels, natureRound } from '../src/components/wildlife.ts';

test('Chaque manche a des réponses accessibles et des images nommées',()=>{
  for(const game of ['habitats','animalGroups','foodChain'])for(const hard of [false,true]){
    for(let i=0;i<3;i++){
      const {sample,answers,options,clue,fact}=natureRound(game,i,hard);
      assert.equal(new Set(options).size,options.length);
      assert.ok([...sample,...options].every(id=>labels[id]));
      assert.ok(answers.length && answers.every(id=>options.includes(id)));
      assert.ok(clue && fact);
    }
  }
});
test('Les abris et les milieux se retrouvent dans les deux sens',()=>{
  for(let i=0;i<3;i++){
    const a=natureRound('habitats',i,false),b=natureRound('habitats',i,true);
    assert.deepEqual(a.answers,b.sample);
    assert.deepEqual(b.answers,a.sample);
  }
});
test('Les groupes sont distincts et les intrus viennent des deux autres groupes',()=>{
  const groups=[0,1,2].map(i=>natureRound('animalGroups',i,true).answers);
  assert.equal(new Set(groups.flat()).size,9);
  for(const hard of [false,true])groups.forEach((group,i)=>{
    const {options,answers}=natureRound('animalGroups',i,hard);
    assert.equal(options.length,hard?5+i:4);
    assert.deepEqual(options.filter(id=>group.includes(id)),answers);
    assert.ok(groups.every(members=>members.some(id=>options.includes(id))));
  });
});
test('Les chaînes partent du végétal et gardent le même sens aux deux niveaux',()=>{
  const paths=[['grass','rabbit','fox'],['leaf','caterpillar','tit'],['seed','mouse','owl']];
  for(const hard of [false,true])paths.forEach((path,i)=>{
    const {sample,answers}=natureRound('foodChain',i,hard);
    assert.deepEqual([...sample,...answers],path);
    assert.equal(answers.length,hard?3:2);
  });
});
