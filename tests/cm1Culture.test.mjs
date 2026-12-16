import test from 'node:test';
import assert from 'node:assert/strict';
import {subjects,quizzes,trips,labels,works,latin,glossary,timeline} from '../src/components/cm1Culture.ts';
import {encodeBackup,parseBackup} from '../src/components/backup.ts';
test('CM1 : lecture des sources et des questions',()=>{
  assert.equal(subjects.length,4);
  for(const [term] of glossary)assert.ok(latin.includes(term));
  for(const quiz of quizzes){
    assert.equal(quiz.length,4);
    for(const q of quiz){
      assert.ok(q.ask&&q.hint&&q.why&&q.answers[q.key]);
      assert.equal(new Set(q.answers).size,3);
    }
  }
});
test('Trajets sans attente de durée égale',()=>{
  assert.deepEqual(trips.map(t=>t.minutes.reduce((s,n)=>s+n,0)),[25,25]);
  for(const t of trips)assert.equal(t.steps.length,t.minutes.length);
});
test('Musée : détails, crédits, étiquettes et classement des quatre documents',()=>{
  assert.deepEqual(labels.map(l=>l.kind),[0,1,1,0]);
  for(const w of works){
    assert.ok(w.credit.includes('CC0'));
    assert.equal(w.details.length,3);
    for(const [name,x,y] of w.details)assert.ok(name&&x>0&&x<100&&y>0&&y<100);
  }
  assert.ok(timeline([0,2,3,1]));
  for(const order of [[],[0,2,3],[0,2,3,1,1],[0,1,2,3],[0,3,2,1]])assert.ok(!timeline(order));
});
test('CM1 : import des étapes de culture',()=>{
  const entries={'cm1.culture.0':'1','cm1.culture.3':'4','ce2.world.4':'3'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const e of [{'cm1.culture.4':'1'},{'cm1.culture.0':'5'}])assert.throws(()=>encodeBackup(e,[]));
});
