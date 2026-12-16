import test from 'node:test';
import assert from 'node:assert/strict';
import {stages,stories,fields,checks,quote,draftIssue,essay} from '../src/components/cm2French.ts';
import {parseBackup,encodeBackup} from '../src/components/backup.ts';

test('CM2 : six dossiers de deux voix avec un fait commun et deux points de vue',()=>{
  assert.equal(stages.length,5);
  assert.equal(new Set(stories.map(s=>s.title)).size,6);
  for(const s of stories){
    assert.notEqual(s.docs[0].author,s.docs[1].author);
    for(const q of [s.shared,s.contrast]){
      assert.equal(new Set(q.answers).size,3);
      assert.ok(q.hint&&q.answers[q.key]);
    }
    assert.equal(new Set(s.search).size,2);
  }
});
const parts=['Je propose une règle.','Le premier texte décrit un avantage.','Le second souligne un risque.','Nous pouvons essayer.'];
test('CM2 : les deux extraits cités sont intacts et attribués dans le fichier',()=>{
  for(const s of stories){
    const text=essay(s,parts);
    let at=text.indexOf(parts[0]);
    assert.ok(at>0);
    for(const [i,d] of s.docs.entries()){
      assert.ok(d.lines[d.quote]);
      const citation=quote(s,i);
      assert.ok(citation.includes(d.author)&&citation.includes(d.lines[d.quote]));
      assert.ok(text.indexOf(citation)>at);
      at=text.indexOf(parts[i+1]);
      assert.ok(at>text.indexOf(citation));
    }
    assert.ok(text.endsWith(parts[3]+'\n'));
  }
});
test('CM2 : la relecture identifie le champ à reprendre',()=>{
  assert.equal(checks.length,4);
  assert.equal(draftIssue(parts),'');
  fields.forEach((f,i)=>{
    for(const value of ['','Trop.','mon avis.','Sans point'])assert.ok(draftIssue(parts.with(i,value)).startsWith(f));
  });
});
test('CM2 : sauvegarde des étapes sans brouillon ni avis',()=>{
  const entries={'cm2.fr.5':'5','cm1.fr.5':'3','ce2.fr.3':'2'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const entry of [{'cm2.fr.6':'2'},{'cm2.fr.5':'6'},{'cm2.draft':'Mon avis.'}])assert.throws(()=>encodeBackup(entry,[]));
});
