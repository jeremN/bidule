import { test } from 'node:test';
import assert from 'node:assert/strict';
import { targets, beatWords, ranks } from '../src/components/middle.ts';
import { games, skills } from '../src/components/progress.ts';

test('Each middle section round has a reachable answer and distinct spoken words',()=>{
  const section=games.filter(id=>skills[id][0]==='moyenne');
  assert.deepEqual(section.sort(),['beats','harvest','ordinal']);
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
