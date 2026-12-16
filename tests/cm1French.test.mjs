import test from 'node:test';
import assert from 'node:assert/strict';
import {stages,stories,writingHint,evidenceHint,reviewItems} from '../src/components/cm1French.ts';
import {encodeBackup,parseBackup} from '../src/components/backup.ts';

test('CM1 : chaque interprétation s’appuie sur deux passages distincts, dans les deux ordres',()=>{
  assert.equal(stages.length,5);
  assert.equal(new Set(stories.map(s=>s.title)).size,6);
  for(const s of stories){
    assert.ok(s.answers[s.key]&&s.explanation&&s.hint);
    assert.equal(new Set(s.proof).size,2);
    for(const n of s.proof)assert.ok(s.lines[n]);
    assert.ok(evidenceHint(s,[]));
    assert.ok(evidenceHint(s,[s.proof[0]]));
    for(let i=0;i<s.lines.length;i++)for(let j=0;j<s.lines.length;j++){
      assert.equal(!evidenceHint(s,[i,j]),i!==j&&s.proof.includes(i)&&s.proof.includes(j));
    }
  }
});
test('CM1 : les six voix à la première personne et les relectures sont cohérentes',()=>{
  assert.deepEqual(stories.map(s=>s.parts.map(pair=>pair[0]).join(' ')),[
    'Je tiens ma boîte et cherche mes mots.','Je retrouve mon sac et détends mes épaules.',
    'Je montre le nid puis invite les enfants à me suivre.','Je me redresse et présente ma récolte.',
    'Je range ma balle et m’assois à distance.','Je déplie mon dessin et pense à mes amis.'
  ]);
  for(const s of stories){
    assert.ok(reviewItems(s)[1].includes(s.voice));
    assert.ok(s.parts.every(([a,b])=>a!==b));
  }
});
test('CM1 : aide à la révision du paragraphe',()=>{
  for(const t of ['','...','Je vois. Je sais...','Je rêve. Je me lève. Je vais'])assert.ok(writingHint(t));
  assert.match(writingHint('Je vois. je sais. Je cours.'),/majuscule/);
  assert.equal(writingHint('Écoute ! Les voilà. Où sont-ils ?'),'');
  assert.equal(writingHint('Je souris. « Tu viens ?» Je réponds oui.'),'');
});
test('CM1 : sauvegarder la progression sans le texte',()=>{
  const entries={'cm1.fr.5':'5','cm1.fr.0':'2','ce2.fr.5':'3'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const entry of [{'cm1.fr.6':'2'},{'cm1.fr.5':'6'},{'cm1.draft':'Mon texte.'}])assert.throws(()=>encodeBackup(entry,[]));
});
