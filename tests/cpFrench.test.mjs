import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readings,units,review,addTile,textFor,frenchStep} from '../src/components/cpFrench.ts';
import {parseBackup,encodeBackup} from '../src/components/backup.ts';

test('Les six leçons se composent entièrement avec les syllabes et mots proposés',()=>{
  assert.equal(readings.length,6);
  for(const [i,l] of readings.entries()){
    assert.equal(units(l.word).join(''),l.word);
    assert.ok('aéiou'.includes(l.word[1]));
    assert.equal(units(l.word)[0],l.word.slice(0,2));
    assert.ok(units(l.word).every(s=>l.bank.includes(s)));
    const parts=l.line.slice(0,-1).split(' ');
    assert.equal(parts.length,4);
    assert.equal(parts[1],l.verb);
    assert.equal(parts[3],l.word);
    assert.equal([...parts,'.'].reduce((s,w)=>addTile(s,w,true),''),l.line);
    assert.equal(textFor(i).filter(line=>line.includes(parts[0])).length,1);
    assert.ok(l.question.includes(parts[0]));
    assert.ok(l.second.endsWith(l.other+'.'));
  }
});
test('Relecture des accents, de la casse, du point et des espaces',()=>{
  const text='Léo répare le vélo.';
  assert.equal(review('  Léo   répare le vélo . ',text),'');
  assert.match(review('vélo','vélo'),/^$/);
  for(const [s,reason] of [['velo',/accent/],['Vélo',/minuscule/],['véloé',/trop/],['véto',/numéro 3/]])assert.match(review(s,'vélo'),reason);
  for(const [s,reason] of [[text.slice(0,-1),/point/],[text.toLowerCase(),/majuscule/],[text.replace(' le','le'),/espaces/],['Léo pose le vélo.',/numéro 2/]])assert.match(review(s,text),reason);
});
test('La sauvegarde contient uniquement une étape par leçon de français CP',()=>{
  const entries={'cp.fr.0':'2','cp.fr.5':'5'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const key of ['cp.fr.6','cp.fr.-1','cp.fr.22'])assert.throws(()=>encodeBackup({[key]:'1'},[]));
  for(const v of ['6','texte','05']){assert.throws(()=>encodeBackup({'cp.fr.0':v},[]));assert.equal(frenchStep(v),0);}
});
