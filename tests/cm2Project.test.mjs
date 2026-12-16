import test from 'node:test';
import assert from 'node:assert/strict';
import {titles,choices,news,plan,items,bag,readShow,display,speech,visitors,leaflet} from '../src/components/cm2Project.ts';
import {parseBackup,encodeBackup} from '../src/components/backup.ts';

test('Les 54 parcours de visite gardent les notices, les crédits et le bon ordre',()=>{
  let count=0;
  for(let n=0;n<3000;n++){
    const code=String(n).padStart(4,'0');
    const show=[...code].map(Number);
    if(!show.every((v,i)=>v<choices[i].length))continue;
    count++;assert.deepEqual(readShow(code),show);
    const cards=display(show),text=leaflet(show);
    assert.ok(text.startsWith(titles[show[0]]));
    assert.deepEqual(cards.map(c=>c.index),[show[1],1-show[1]]);
    assert.ok(text.indexOf(cards[0].artist)<text.indexOf(cards[1].artist));
    for(const c of cards){
      assert.ok(text.includes(c.credit));
      assert.ok(text.includes(choices[c.index+2][show[c.index+2]]));
    }
  }
  assert.equal(count,54);
});
test('La visite et les questions suivent le choix de la première œuvre',()=>{
  for(const first of [0,1]){
    const lines=speech(first);
    assert.match(lines[2],first?/sharks/:/wave/);
    assert.match(lines[3],first?/wave/:/sharks/);
    const qs=visitors(first);
    assert.match(qs[1].answers[qs[1].key],first?/Sharks/:/wave/);
    for(const q of [...news,...plan.filter(Boolean),...qs])assert.ok(q.answers[q.key]&&q.hint&&q.why);
  }
});
test('Seul le matériel utile le mercredi permet de fermer le sac',()=>{
  for(let mask=0;mask<2**items.length;mask++){
    const chosen=items.map((_,i)=>i).filter(i=>mask&(1<<i));
    assert.equal(bag(chosen.reverse())==='',mask===13);
  }
});
test('Les sauvegardes limitent le projet à ses quatre choix et aux progrès',()=>{
  const entries={'cm2.show':'2121','cm2.culture.0':'1','cm2.culture.3':'4','cm1.culture.0':'3'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const code of ['','000','00000','0200','0003','0000x']){
    assert.deepEqual(readShow(code),[0,0,0,0]);
    assert.throws(()=>encodeBackup({'cm2.show':code},[]));
  }
  for(const e of [{'cm2.culture.4':'0'},{'cm2.culture.2':'5'}])assert.throws(()=>encodeBackup(e,[]));
});
