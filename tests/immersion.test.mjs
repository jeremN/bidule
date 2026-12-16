import {test} from 'node:test';
import assert from 'node:assert/strict';
import {immersion,englishPlan} from '../src/kit/immersion.js';
import {missions,journey} from '../src/kit/missions.js';

test('La recherche et la phrase à dire reprennent les 24 mots dans les bonnes scènes',()=>{
  const nouns=new Set();
  for(const [slug,words] of Object.entries(immersion)){
    const plan=englishPlan(words);
    assert.deepEqual(plan.steps.map(s=>s[0]),missions[slug].steps.map(s=>s[0]));
    const trip=journey(plan);
    for(const [id,noun,clue,command,phrase] of words){
      assert.ok(clue&&command);
      assert.equal(trip.question,'Find the '+noun+'.');
      assert.ok(trip.choose(id));
      trip.finish(id);
      assert.equal(trip.result,phrase);
      assert.ok(phrase.toLowerCase().includes(noun));
      nouns.add(noun);
      trip.next();
    }
    assert.equal(trip.index,0);
  }
  assert.equal(nouns.size,24);
});
