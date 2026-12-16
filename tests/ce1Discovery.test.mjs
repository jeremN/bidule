import test from 'node:test';
import assert from 'node:assert/strict';
import {subjects,series,chats,needed,repeatStrip,validStrip,discoveryStep,rules} from '../src/components/ce1Discovery.ts';
import {vocabulary} from '../src/components/english.ts';
import {encodeBackup,parseBackup} from '../src/components/backup.ts';

test('CE1 : trois chronologies différentes et neuf comparaisons',()=>{
  assert.equal(subjects.length,5);
  assert.equal(series.length,3);
  for(const s of series){
    assert.deepEqual([...s.shuffle].sort(),[0,1,2]);
    assert.notDeepEqual(s.shuffle,[0,1,2]);
    assert.equal(new Set(s.notes).size,3);
    const values=s.dates.map(d=>Number(d.replace(/ h | avril/g,'')));
    assert.ok(values[0]<values[1]&&values[1]<values[2]);
    assert.deepEqual(s.probes.map(p=>p.key).sort(),[0,1,2]);
    for(const p of s.probes)assert.ok(p.why&&p.hint&&new Set(p.answers).size===3);
  }
});
test('CE1 : chaque réponse anglaise correspond au dessin',()=>{
  assert.equal(new Set(chats.map(c=>c.ask)).size,4);
  for(const c of chats){
    assert.equal(new Set(c.replies).size,3);
    assert.ok(c.replies[c.correct].includes(vocabulary[c.game][c.index][0]));
  }
});
test('CE1 : toutes les frises possibles se répètent sans perdre de symbole',()=>{
  for(const [stage,rule] of rules.entries()){
    let valid=0;
    for(let i=0;i<8**needed(stage);i++){
      const code=i.toString(8).padStart(needed(stage),'0');
      if(!validStrip(stage,code))continue;
      valid++;
      const strip=repeatStrip(stage,[...code].map(Number));
      assert.deepEqual(strip.slice(0,rule.length),strip.slice(rule.length));
      assert.equal(new Set(strip).size,needed(stage));
    }
    assert.equal(valid,stage===2?336:56);
  }
});
test('CE1 : import des frises et des étapes borné',()=>{
  const entries={'ce1.world.4':'4','ce1.strip.2':'072'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const [k,v] of [['world.4','5'],['world.5','2'],['strip.4','01'],['strip.1','11'],['strip.2','01'],['strip.3','08']]){
    assert.throws(()=>encodeBackup({['ce1.'+k]:v},[]));
  }
  assert.deepEqual([null,'0','1','4','04','5','NaN'].map(discoveryStep),[0,0,1,4,0,0,0]);
});
