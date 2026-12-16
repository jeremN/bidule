import { test } from 'node:test';
import assert from 'node:assert/strict';
import { targets, beatWords, ranks } from '../src/components/middle.ts';
import { games, skills } from '../src/components/progress.ts';

import { groups, middleGroups, upperGroups } from '../src/components/lessons.ts';

test('Each school activity appears exactly once in the right menu',()=>{
  for(const [section,rows] of [['apprendre',groups],['moyenne',middleGroups],['grande',upperGroups]]){
    assert.deepEqual(rows.flatMap(([,ids])=>ids).sort(),games.filter(id=>skills[id][0]===section).sort());
  }
});

test('Each middle section round has a reachable answer and distinct spoken words',()=>{
  for(const hard of [false,true]){
    const words=[...beatWords];
    for(const n of targets('beats',hard)){
      const i=words.findIndex(([,count])=>count===n);
      assert.ok(i>=0 && n<=3);
      words.splice(i,1);
    }
    for(const n of targets('ordinal',hard)) assert.ok(ranks[n-1] && n<=(hard?6:3));
    for(const n of targets('harvest',hard)) assert.ok(n>0 && n<=(hard?6:4));
  }
});

import { places, treasures, tale, riddles } from '../src/components/oral.ts';

test('Each of the 54 story starters names the chosen hero, place and treasure',()=>{
  const results=new Set();
  for(const hero of Object.keys(riddles)){
    places.forEach(([,where],p)=>treasures.forEach(([,name,,easy,hard],t)=>{
      const story=tale(hero,p,t);
      assert.ok(story.includes(hero) && story.includes(where) && story.includes(name));
      assert.ok(easy.includes('?') && hard.includes('?'));
      results.add(story);
    }));
  }
  assert.equal(results.size,54);
});
