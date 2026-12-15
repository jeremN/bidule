import { test } from 'node:test';
import assert from 'node:assert/strict';
import { englishCard, isTheme, vocabulary } from '../src/components/english.ts';
import { skills } from '../src/components/progress.ts';
import { foodNames } from '../src/components/health.ts';

test('Les quatre thèmes anglais proposent des images distinctes et des consignes traduites',()=>{
  assert.equal(Object.keys(vocabulary).length,4);
  for(const [game,entries] of Object.entries(vocabulary)){
    assert.ok(isTheme(game));
    assert.equal(skills[game][0],'anglais');
    assert.ok(entries.length>=3);
    const cards=entries.map((_,i)=>englishCard(game,i));
    for(const key of ['label','prompt','translation','explanation']){
      assert.equal(new Set(cards.map(card=>card[key])).size,entries.length);
    }
    for(const card of cards){
      assert.ok(card.prompt.includes(card.label));
      assert.ok(card.explanation.includes(card.label));
      assert.ok(card.translation.length>3);
    }
  }
  assert.ok(!isTheme('toString'));
});
test('Les neuf aliments conservent leur correspondance avec les images du jeu français',()=>{
  assert.deepEqual(vocabulary.foodWords.map(([,name])=>name.split(' ')[1]),foodNames.map(name=>name.toLowerCase()));
});
test('Les actions et les émotions se disent à la première personne',()=>{
  for(const game of ['actionWords','feelingWords']){
    vocabulary[game].forEach((_,i)=>{
      const card=englishCard(game,i);
      assert.equal(card.prompt,'Who is '+card.label+'?');
      assert.equal(card.explanation,'I’m '+card.label+'.');
    });
  }
});
