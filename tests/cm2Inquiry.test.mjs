import test from 'node:test';
import assert from 'node:assert/strict';
import {subjects,dates,records,history,travel,journeys,labs,protocol} from '../src/components/cm2Inquiry.ts';
import {parseBackup,encodeBackup} from '../src/components/backup.ts';

test('Quatre enquêtes, quatre étapes avec des aides et des explications',()=>{
  assert.equal(subjects.length,4);
  assert.equal(records.length,dates.length);
  assert.deepEqual(dates.map(Number),[1830,1870,1890]);
  assert.deepEqual([history.length,travel.length,...labs.map(l=>l.questions.length+1)],[4,4,4,4]);
  for(const q of [...history,...travel,...labs.flatMap(l=>l.questions)]){
    assert.ok(q.hint&&q.why&&q.ask&&q.answers[q.key]);
    assert.equal(new Set(q.answers).size,q.answers.length);
  }
});
test('Les trajets incluent les correspondances, le budget et le retard',()=>{
  const times=journeys.map(j=>j.legs.reduce((s,l)=>s+l.minutes,0));
  assert.deepEqual(times,[37,29,45]);
  const pick=(k,t)=>assert.equal(travel[k].answers[travel[k].key],journeys[t.indexOf(Math.min(...t))].name);
  pick(0,times);
  pick(1,times.map((t,i)=>journeys[i].cost<=3&&t<=40?t:Infinity));
  times[1]+=15;
  pick(2,times);
});
test('Seule la variable étudiée change entre les deux séries',()=>{
  for(const i of [0,1]){
    for(const a of [true,false])for(const b of [true,false]){
      assert.equal(protocol(i,[a,b])==='',i===0?a&&!b:b&&!a);
    }
    const [a,b]=labs[i].values;
    assert.equal(a.length,3);assert.equal(b.length,3);
    assert.ok(b.every((v,k)=>i?v>a[k]:v<a[k]));
  }
  assert.equal(labs[0].values[0][1]-labs[0].values[1][1],6);
  assert.deepEqual(labs[1].values.map(row=>row.reduce((a,b)=>a+b)/3),[42,96]);
});
test('Les progrès des enquêtes voyagent avec ceux du CM1',()=>{
  const entries={'cm2.sciences.0':'2','cm2.sciences.3':'4','cm1.sciences.1':'3','cm1.culture.0':'1'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const e of [{'cm2.sciences.4':'2'},{'cm2.sciences.0':'5'}])assert.throws(()=>encodeBackup(e,[]));
});
