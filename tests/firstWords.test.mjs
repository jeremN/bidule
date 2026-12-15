import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sounds, pets, groups, syllablePairs, capitals, strokePoints } from '../src/components/firstWords.ts';

test('Each sound has a unique starting phoneme and a distinct example',()=>{
  assert.equal(new Set(sounds.map(pair=>pair[2])).size,sounds.length);
  assert.equal(new Set(sounds.flatMap(([a,b])=>[a,b])).size,sounds.length*2);
});
test('Every English request has one match among plausible alternatives',()=>{
  for(const hard of [false,true])for(let n=1;n<=(hard?4:3);n++)pets.forEach(([kind],i)=>{
    const choices=groups(i,n,hard);
    assert.equal(new Set(choices.map(c=>c.label)).size,hard?3:2);
    assert.equal(choices.filter(c=>c.kind===kind && c.count===n).length,1);
    assert.ok(choices.some(c=>c.kind===kind && c.count!==n));
    if(hard)assert.ok(choices.some(c=>c.kind!==kind && c.count===n));
  });
  assert.equal(groups(4,1,true)[0].translation,'une vache');
});
test('All 26 capital letters have continuous reachable strokes, including separate crossbars',()=>{
  assert.deepEqual(capitals.slice(0,6).map(m=>m.strokes.length),[1,1,1,2,3,3]);
  assert.equal(capitals.map(m=>m.letter).sort().join(""),"ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  for(const {strokes} of capitals)for(const segment of strokes){
    const points=strokePoints(segment,60);
    assert.deepEqual(Object.values(points[0]),segment[0]);
    assert.deepEqual(Object.values(points.at(-1)),segment.at(-1));
    points.forEach(({x,y},i)=>{
      if(i)assert.ok(Math.hypot(x-points[i-1].x,y-points[i-1].y)<16);
    });
  }
});
test('Les syllabes de départ sont distinctes et les réponses uniques',()=>{
  assert.equal(new Set(syllablePairs.map(row=>row[2])).size,syllablePairs.length);
  assert.equal(new Set(syllablePairs.map(row=>row[1])).size,syllablePairs.length);
});
test('Les tracés passent exactement par les angles et restent dans le cadre',()=>{
  for(const {strokes} of capitals)for(const stroke of strokes){
    const points=strokePoints(stroke,60);
    assert.equal(points.length,61);
    for(const [x,y] of stroke)assert.ok(points.some(p=>p.x===x && p.y===y));
    for(const {x,y} of points)assert.ok(x>30 && x<390 && y>30 && y<200);
  }
});
