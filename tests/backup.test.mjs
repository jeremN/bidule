import {test} from 'node:test';
import assert from 'node:assert/strict';
import {games,snapshot,installBook,swapBooks,canSwap,profiles,chooseProfile,read,save} from '../src/components/progress.ts';
import {encodeBackup,parseBackup,totals} from '../src/components/backup.ts';

const drawing=[{ink:'#282443',size:6,points:'-2,1 44,43'},{ink:'piaf',size:61,points:'34,46'}];
const entries={firstName:'Alix',voice:'off',pairs:'auto',level:'plus',puzzle:'2','series.puzzle':'1','review.puzzle':'1765000000000',
  tags:'off','visit./lune-mars':'1700000000000',tales:'t0111,t1222','story.t0111':'1','page.lune':'3:1',
  tunes:JSON.stringify([{id:'air-123',keys:[3,7,0]}]),'music-draft':'07',drawings:JSON.stringify([{id:'art-123',strokes:drawing}]),
  'draft.art-123':JSON.stringify(drawing),'draft.new':'null',rolls:'[{"id":0,"guess":false}]',
  'lab.shadowSize':'{"observed":false,"guess":null,"second":true}','lab.shadowSize.done':'yes'};

function storage(t){
  const values=new Map([['bidule.puzzle','3'],['bidule.firstName','Léa'],['other','x']]);
  const local={get length(){return values.size},key:i=>Array.from(values.keys())[i],removeItem:k=>values.delete(k),
    getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:local});
  t.after(()=>delete globalThis.localStorage);
  return values;
}
test('Transfert des paramètres, jeux, visites, expériences, livres, créations et brouillons',()=>{
  const parsed=parseBackup(encodeBackup(entries,games),games);
  assert.deepEqual(parsed.entries,entries);
  assert.deepEqual(totals(entries,games).map(pair=>pair[1]),[2,1,1,1,2]);
});
test('Les formats et clés incompatibles sont écartés avant toute écriture',()=>{
  const valid=JSON.parse(encodeBackup(entries,games));
  for(const text of ['','null','[]',JSON.stringify({...valid,version:2})])assert.throws(()=>parseBackup(text,games));
  for(const [k,v] of [['profiles','[0]'],['child.2.firstName','Sam'],['slots.0','1'],['__proto__','test'],['puzzle',1],
    ['puzzle','-1'],['tales','t4444'],['rolls','[{}]'],['draft.new','[{"points":1}]'],['tunes','[{"id":"air-1","keys":[8]}]'],
    ['drawings','[{"id":"art-1","strokes":[{"ink":"bad","size":10,"points":"1,2"}]}]']]){
    assert.throws(()=>parseBackup(JSON.stringify({...valid,entries:{[k]:v}}),games));
  }
});
test('Le retour conserve les ajouts faits après import et ne modifie aucun autre profil',t=>{
  const values=storage(t);
  assert.equal(canSwap(),false);
  assert.equal(chooseProfile(1,true),true);
  save('firstName','Mia');
  installBook({firstName:'Milo'});
  chooseProfile(0);
  const old=snapshot();
  assert.deepEqual(old,{puzzle:'3',firstName:'Léa'});
  installBook(entries);
  assert.deepEqual(snapshot(),entries);
  assert.equal(canSwap(),true);
  assert.equal(profiles()[0].name,'Alix');
  save('puzzle','7');
  swapBooks();
  assert.deepEqual(snapshot(),old);
  swapBooks();
  assert.equal(read('puzzle'),'7');
  for(let i=0;i<6;i++)installBook({firstName:'Test '+i});
  swapBooks();
  assert.deepEqual(snapshot(),{firstName:'Test 4'});
  chooseProfile(1);
  assert.equal(read('firstName'),'Milo');
  swapBooks();
  assert.equal(read('firstName'),'Mia');
  assert.equal(values.get('other'),'x');
});
test('Une interruption en cours de copie ou au moment de la bascule laisse les deux carnets disponibles',t=>{
  const values=storage(t);
  const old=snapshot();
  installBook({firstName:'Noé'});
  const stable=new Map(values);
  const writer=localStorage.setItem;
  for(const key of ['.voice','slots.0']){
    localStorage.setItem=(k,v)=>{if(k.endsWith(key))throw Error('quota');writer(k,v)};
    assert.throws(()=>installBook(entries));
    assert.deepEqual(values,stable);
    assert.deepEqual(snapshot(),{firstName:'Noé'});
  }
  localStorage.setItem=writer;
  swapBooks();
  assert.deepEqual(snapshot(),old);
});
test('Un onglet ouvert sur le même profil ne peut écraser une restauration',t=>{
  const values=storage(t);
  assert.equal(read('firstName'),'Léa');
  values.set('bidule.copy.0.1.firstName','Noé');
  values.set('bidule.slots.0','10');
  assert.equal(save('firstName','Mia'),false);
  assert.equal(values.get('bidule.copy.0.1.firstName'),'Noé');
  assert.equal(values.get('bidule.firstName'),'Léa');
});
