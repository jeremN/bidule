import { test } from 'node:test';
import assert from 'node:assert/strict';
import { weekDays, outings, weekQuestions, subjects, actions, things, sentence, substances } from '../src/components/daily.ts';

test('La semaine boucle dans les deux sens et chaque jour possède une sortie',()=>{
  assert.equal(weekDays.length,7);
  assert.equal(new Set(outings.map(([path])=>path)).size,7);
  assert.deepEqual(weekQuestions(true).map(q=>q.target),[1,5,6,0]);
  for(const q of weekQuestions(false))assert.ok(q.prompt.includes(weekDays[q.target]));
});
test('Les 27 combinaisons donnent des phrases distinctes',()=>{
  const results=new Set();
  subjects.forEach((s,i)=>actions.forEach((a,j)=>things.forEach((t,k)=>{
    const text=sentence([i,j,k]);
    assert.equal(text,s+' '+a+' '+t+'.');results.add(text);
  })));
  assert.equal(results.size,27);
});
test('Les mélanges distinguent dissolution, dépôt et couche en surface',()=>{
  assert.deepEqual(Object.fromEntries(substances.map(([name,effect])=>[name,effect])),{sucre:'dissolved',sel:'dissolved',sable:'bottom',huile:'top'});
});
