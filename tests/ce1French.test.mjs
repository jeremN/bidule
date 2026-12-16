import {test} from 'node:test';
import assert from 'node:assert/strict';
import {tales,correctOrder,draftHint,eventOrder,solution,storyStep} from '../src/components/ce1French.ts';
import {parseBackup,encodeBackup} from '../src/components/backup.ts';

test('Six récits avec deux questions et un passage à retrouver',()=>{
  assert.equal(new Set(tales.map(t=>t.title)).size,6);
  for(const [i,t] of tales.entries()){
    for(const quiz of [t.literal,t.infer]){
      assert.equal(new Set(quiz.answers).size,3);
      assert.ok(quiz.answers[quiz.key]&&quiz.why&&t.lines[quiz.line]);
    }
    assert.deepEqual(eventOrder(i).toSorted(),[0,1,2]);
    assert.notDeepEqual(eventOrder(i),[0,1,2]);
    assert.ok(t.fix.some((_,j)=>correctOrder(i,j)));
    assert.ok(t.fix.every(([a,b])=>a!==b));
    assert.equal(draftHint(solution(t)),'');
  }
});
test('Les accords corrigés produisent les phrases attendues',()=>{
  assert.deepEqual(tales.map(solution),['Les ailes sont mouillées.','Zoé frappe dans ses mains.','Deux petites feuilles apparaissent.',
    'La souris tient deux noisettes.','Les ailes du moulin tournent.','Sa sœur regarde les étoiles.']);
});
test('Relecture guidée, sans notation de la rédaction',()=>{
  for(const s of ['Élise rit !','Où est-il ?','Le piaf chante.','  Éloi arrive… '])assert.equal(draftHint(s),'');
  assert.match(draftHint('Zoé'),/deux mots/);
  assert.match(draftHint('il court.'),/majuscule/);
  assert.match(draftHint('Le vent souffle'),/point/);
});
test('CE1, une étape par récit et aucun texte libre dans les sauvegardes',()=>{
  const entries={'ce1.fr.0':'2','ce1.fr.5':'5'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const raw of ['10','-1','6','1.2','ma phrase']){
    assert.throws(()=>encodeBackup({'ce1.fr.0':raw},[]));
    assert.equal(storyStep(raw),0);
  }
  assert.throws(()=>encodeBackup({'ce1.fr.6':'3'},[]));
});
