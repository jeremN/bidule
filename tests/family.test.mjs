import {test} from 'node:test';
import assert from 'node:assert/strict';
import {family} from '../src/components/family.ts';
import {choicesForToday,skills,interests,save} from '../src/components/progress.ts';

test('Les six thèmes conduisent à des fiches avec trois vrais prolongements de même niveau',()=>{
  assert.equal(family.length,interests.length);
  const variants=new Set();
  for(const sheet of family){
    assert.ok(sheet.title&&sheet.material&&sheet.goal&&sheet.prompt&&sheet.trace&&sheet.start);
    for(const [j,grade] of ['apprendre','moyenne','grande'].entries()){
      assert.equal(skills[sheet.games[j]][0],grade);
      variants.add(sheet.steps[j]);
    }
  }
  assert.equal(variants.size,18);
});
test('La fiche suit le dernier favori, puis un monde récent, sans ajout au suivi scolaire',t=>{
  const data=new Map();
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)}});
  t.after(()=>delete globalThis.localStorage);
  save('visit./musique',String(Date.now()));
  assert.equal(choicesForToday().theme,3);
  save('interests','0,2,1');
  assert.equal(choicesForToday().theme,1);
  save('interests','');
  assert.equal(choicesForToday().theme,3);
  assert.equal(data.size,2);
});
