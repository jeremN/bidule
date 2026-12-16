import test from 'node:test';
import assert from 'node:assert/strict';
import {stages,stories,writingHint,reviewItems} from '../src/components/ce2French.ts';
import {encodeBackup,parseBackup} from '../src/components/backup.ts';

test('CE2 : le pronom est présent une fois dans la phrase, la justification renvoie à un extrait',()=>{
  assert.equal(stages.length,5);
  assert.equal(new Set(stories.map(s=>s.title)).size,6);
  assert.deepEqual(stories.map(s=>s.people[s.key]),['Inès','Zoé','L’abeille','Paul et Milo','Iris et Maïa','Ana et Lou']);
  for(const s of stories){
    assert.equal(s.lines[s.at].split(/\b/u).filter(w=>w===s.pronoun).length,1);
    assert.ok(s.lines[s.proof]&&s.reason&&s.why);
    assert.equal(new Set(s.people).size,3);
    assert.equal(reviewItems(s).length,3);
  }
});
test('CE2 : transformation du sujet, de ses adjectifs et du verbe',()=>{
  assert.deepEqual(stories.map(s=>s.plural.map(p=>p[0]).join(' ')),[
    'Les grandes ombres dansent.','Les petits sachets restent ouverts.',
    'Des abeilles rayées transportent du pollen.','Les voiles blanches apparaissent.',
    'Les chanteuses timides prennent le micro.','Les dessins colorés sèchent.'
  ]);
});
test('CE2 : deux phrases minimum, accents et ponctuation',()=>{
  for(const input of ['','...','Il arrive.','Il arrive...'])assert.match(writingHint(input),/deux phrases/);
  assert.match(writingHint('Il arrive. elle sourit.'),/majuscule/);
  assert.match(writingHint('Il arrive. Elle sourit'),/point/);
  assert.match(writingHint('Il arrive. Elle.'),/plusieurs mots/);
  assert.equal(writingHint('Écoute le bruit !\nOù est-il ?'),'');
});
test('CE2 : seuls les progrès par récit sont importés',()=>{
  const entries={'ce2.fr.5':'5','ce2.fr.0':'2','ce1.fr.5':'3'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const entry of [{'ce2.fr.6':'2'},{'ce2.fr.5':'6'},{'ce2.draft':'Mon texte.'}])assert.throws(()=>encodeBackup(entry,[]));
});
