import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validRoad,closed,routeLine,demo,nextStep} from '../src/components/roadKit.ts';
import {encodeBackup,parseBackup} from '../src/components/backup.ts';

test('La route suit les cases voisines et accepte le retour au départ',()=>{
  for(const path of [demo,[0,1,6,5,0],[24,23,18,19,24]]){
    assert.ok(validRoad({path,vehicle:1}));
    assert.ok(closed(path));
    assert.match(routeLine(path),/ Z$/);
    for(let i=0;i<25;i++)assert.equal(nextStep(path,i),false);
  }
  assert.equal(routeLine([0,1]),'M50 50 L100 50 L150 50');
  assert.match(routeLine([0,1,6]),/Q150 50 150 100/);
});
test('Les sauts, diagonales, doubles passages et retours en arrière sont refusés',()=>{
  for(const path of [[4,5],[0,6],[1,1],[0,1,0],[0,1,2,7,6,1],[0,1,6,5,0,1],[-1],[25],[1.5]]){
    assert.equal(validRoad({path,vehicle:0}),false);
  }
});
test('Un circuit enregistré a un trajet jouable, le brouillon peut être vide',()=>{
  const circuit={id:'road-7',vehicle:2,path:demo};
  const entries={circuits:JSON.stringify([circuit]),'track.new':JSON.stringify({path:[],vehicle:0})};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const change of [{vehicle:3},{id:'invalid'},{path:[0]}]){
    assert.throws(()=>encodeBackup({circuits:JSON.stringify([{...circuit,...change}])},[]));
  }
});
