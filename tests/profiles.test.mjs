import {test} from 'node:test';
import assert from 'node:assert/strict';
import {avatars, profiles, chooseProfile, save, read, complete, progress, challenge} from '../src/components/progress.ts';

function storage(t,data=[]){
  const values=new Map(data);
  const local={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:local});
  t.after(()=>delete globalThis.localStorage);
  return values;
}

test('Le piaf retrouve les anciennes clés et chaque enfant garde ses propres réglages et créations',t=>{
  const values=storage(t,[['bidule.puzzle','6'],['bidule.firstName','Léa'],['bidule.tales','t1011']]);
  assert.deepEqual(profiles(),[{id:0,name:'Léa',active:true}]);
  assert.equal(chooseProfile(2),false);
  assert.equal(chooseProfile(2,true),true);
  assert.equal(read('firstName'),null);
  assert.equal(read('tales'),null);
  assert.equal(progress('puzzle').count,0);
  complete('puzzle');
  save('level','plus');
  save('tales','t2221');
  save('firstName','Noé');
  assert.equal(chooseProfile(2,true),false);
  assert.equal(chooseProfile(0),true);
  assert.equal(challenge('puzzle'),false);
  assert.equal(progress('puzzle').count,6);
  assert.equal(read('tales'),'t1011');
  assert.equal(values.get('bidule.firstName'),'Léa');
  assert.equal(chooseProfile(2),true);
  assert.equal(read('firstName'),'Noé');
  assert.equal(read('tales'),'t2221');
  assert.equal(challenge('puzzle'),true);
  assert.equal(progress('puzzle').count,1);
});
test('Le changement par un autre onglet ne réattribue pas la partie en cours',t=>{
  const values=storage(t);
  for(let i=1;i<avatars.length;i++)assert.equal(chooseProfile(i,true),true);
  values.set('bidule.profiles','[0,1,2,3,4,5]');
  complete('busStop');
  assert.equal(values.get('bidule.busStop'),undefined);
  assert.equal(values.get('bidule.child.5.busStop'),'1');
  assert.equal(profiles().find(p=>p.active).id,5);
});
test('Une liste endommagée ou un refus de stockage ne mélange pas les carnets',t=>{
  const values=storage(t,[['bidule.profiles','[0,0]'],['bidule.tales','t0011']]);
  assert.deepEqual(profiles(),[]);
  assert.equal(save('tales',''),false);
  assert.equal(values.get('bidule.tales'),'t0011');
  values.delete('bidule.profiles');
  for(const id of [null,1.1,'2',-1,avatars.length])assert.equal(chooseProfile(id,true),false);
  globalThis.localStorage.setItem=()=>{throw Error('quota')};
  assert.equal(chooseProfile(1,true),false);
  assert.equal(read('tales'),'t0011');
});
