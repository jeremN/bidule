import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fits, puzzles, shapes, specimens, paths, pitches } from '../src/components/lab.ts';

test('Each missing piece can be placed by quarter turns and accepts its symmetries',()=>{
  puzzles.forEach(({piece,turn},scene)=>{
    shapes.forEach((_,i)=>{
      const matches=[0,1,2,3].filter(n=>fits(scene,i,(turn+1+n)%4));
      assert.deepEqual(matches,i!==piece?[]:i===1?[1,3]:[3]);
    });
  });
});
test('Both levels contain magnetic and nonmagnetic objects',()=>{
  for(const n of [4,6]){
    const results=specimens.slice(0,n).map(([,sticks])=>sticks);
    assert.ok(results.includes(true) && results.includes(false));
  }
  assert.equal(specimens.find(([name])=>name.includes('aluminium'))[1],false);
});
test('All four melodic contours are distinct and match the pitches played',()=>{
  const slopes=paths.map(({notes})=>notes.slice(1).map((n,i)=>Math.sign(pitches[n]-pitches[notes[i]])));
  assert.deepEqual(slopes,[[1,1],[-1,-1],[1,-1],[-1,1]]);
});
