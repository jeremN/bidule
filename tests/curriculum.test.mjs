import test from 'node:test';
import assert from 'node:assert/strict';
import { grades, sources } from '../src/components/curriculum.ts';
import { skills } from '../src/components/progress.ts';

test('La sélection des familles suit les huit classes et les trois cycles',()=>{
  assert.deepEqual(Object.keys(grades),['PS','MS','GS','CP','CE1','CE2','CM1','CM2']);
  assert.deepEqual(Object.values(grades).map(g=>g.cycle),[1,1,1,2,2,2,3,3]);
  for(const {cycle,topics} of Object.values(grades)){
    assert.equal(new URL(sources[cycle-1]).hostname,'eduscol.education.fr');
    assert.equal(new Set(topics.map(t=>t.title)).size,topics.length);
    assert.ok(topics.some(t=>/langues|Anglais/.test(t.title)));
    assert.ok(topics.some(t=>/mathématiques/i.test(t.title)));
    for(const {goal,idea,games,practice} of topics){
      assert.ok(goal && idea);
      assert.ok(games.every(id=>Object.hasOwn(skills,id)));
      if(practice)assert.ok(games.length && cycle===1);
    }
  }
});

test('Les programmes de 2026 sont appliqués par classe',()=>{
  for(const id of ['CE1','CE2'])assert.ok(grades[id].topics.some(t=>t.title==='Questionner le monde'));
  for(const id of ['CP','CM1','CM2'])assert.ok(grades[id].topics.some(t=>t.title==='Sciences et technologie'));
});
