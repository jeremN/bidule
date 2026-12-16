import {test} from 'node:test';
import assert from 'node:assert/strict';
import {choicesForToday,review,skills,save,complete,chooseProfile,interests,games,snapshot} from '../src/components/progress.ts';
import {parseBackup,encodeBackup} from '../src/components/backup.ts';

const day=86400000,now=1700000000000;
function setup(t){
  const values=new Map();
  const local={get length(){return values.size},key:i=>Array.from(values.keys())[i],removeItem:k=>values.delete(k),
    getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:local});
  t.after(()=>delete globalThis.localStorage);
  t.mock.method(Date,'now',()=>now);
}
test('Aucune anticipation, puis priorité à la date, à l’aide, aux goûts et à l’heure',t=>{
  setup(t);
  save('interests','1');
  for(const id of ['words','animals','height'])complete(id,id==='height');
  assert.equal(choicesForToday(now+day-1).revisit.length,0);
  assert.deepEqual(choicesForToday(now+day).revisit.map(g=>g.id),['height']);
  save('series.height','1');
  save('review.height',String(now-1000));
  save('review.words',String(now));
  assert.equal(review('apprendre'),'words');
  save('review.animals',String(now-day));
  assert.equal(review('apprendre'),'animals');
  assert.equal(review('moyenne'),undefined);
});
test('Les dernières visites orientent les découvertes durant sept jours et les favoris prennent le relais',t=>{
  setup(t);
  save('visit./chantier',String(now));
  assert.equal(choicesForToday().suggestion,'words');
  assert.notEqual(choicesForToday(now+8*day).suggestion,'words');
  save('interests','1,0');
  assert.equal(choicesForToday().suggestion,'babies');
  complete('babies');
  assert.equal(choicesForToday().suggestion,'animals');
  complete('butterfly');
  save('review.butterfly',String(now+day+1));
  assert.equal(choicesForToday(now+1).grade,'moyenne');
  save('grade','grande');
  assert.equal(choicesForToday().suggestion,'burrow');
  assert.deepEqual(parseBackup(encodeBackup(snapshot(),games),games).entries,snapshot());
  chooseProfile(1,true);
  assert.equal(choicesForToday().grade,'apprendre');
  assert.equal(choicesForToday().played.length,0);
  chooseProfile(0);
  assert.equal(choicesForToday().grade,'grande');
  assert.throws(()=>encodeBackup({interests:'1,1'},games));
  assert.throws(()=>encodeBackup({grade:'abc'},games));
});
test('Les six thèmes ont une proposition pour chaque section et les jeux terminés sont exclus des découvertes',t=>{
  setup(t);
  for(const grade of ['apprendre','moyenne','grande']){
    save('grade',grade);
    for(const [index,theme] of interests.entries()){
      save('interests',String(index));
      const {suggestion}=choicesForToday();
      assert.equal(skills[suggestion][0],grade);
      assert.ok(theme.games.includes(suggestion));
    }
    for(const id of games.filter(id=>skills[id][0]===grade))save(id,'1');
    assert.equal(choicesForToday().suggestion,undefined);
  }
});
