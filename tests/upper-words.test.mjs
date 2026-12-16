import {test} from 'node:test';
import assert from 'node:assert/strict';
import {letters,pen,pool,task,words,sounds,matches} from '../src/components/upperWords.ts';
import {grades} from '../src/components/curriculum.ts';
import {skills} from '../src/components/progress.ts';

test('La grande section du guide renvoie aux activités de langage dédiées',()=>{
  const ids=grades.GS.topics[0].games;
  assert.ok(ids.length>=5);
  for(const id of ids)assert.equal(skills[id][0],'grande');
});
test('Chaque son cible apparaît dans une seule syllabe orale',()=>{
  sounds.forEach(([word,sound],index)=>{
    const {units,position}=task('soundHunt',index);
    assert.deepEqual(units.filter(u=>u.includes(sound)),[units[position]]);
    assert.equal(units.join(''),word);
  });
});
test('Les syllabes et lettres permettent de former chaque mot même quand une lettre se répète',()=>{
  for(const [word,units] of Object.entries(words))assert.equal(word,units.join(''));
  for(const hard of [false,true])for(const game of ['soundHunt','joinParts','movable']){
    const ids=pool(game,hard);
    assert.ok(ids.length>=3);
    for(const i of ids){
      const {units,word}=task(game,i);
      if(game!=='movable')assert.equal(units.length,hard?3:2);
      const tiles=[...units].reverse();
      const picks=tiles.map((_,j)=>tiles.length-j-1);
      assert.equal(matches(units,tiles,picks),true,word);
      assert.equal(matches(units,tiles,picks.slice(1)),false);
    }
  }
  assert.equal(matches(['m','o','t','o'],['m','o','t','o'],[0,1,2,1]),false);
});
test('Chaque lettre a un modèle de tracé distinct',()=>{
  assert.equal(new Set(Object.values(pen)).size,letters.length);
  for(const key of letters)assert.match(pen[key],/^M/);
});
