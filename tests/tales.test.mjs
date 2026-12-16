import {test} from 'node:test';
import assert from 'node:assert/strict';
import {archive,compose,isTale,choices} from '../src/components/tales.ts';

test('Chaque combinaison produit un récit complet, avec le bon lieu et la bonne surprise',()=>{
  let paths=['t'];
  for(const options of choices)paths=paths.flatMap(prefix=>options.map((_,i)=>prefix+i));
  const unique=new Set();
  for(const path of paths){
    const t=compose(path);
    assert.equal(t.pages.length,4);
    assert.equal(t.world,['/foret','/mer','/montagne'][t.place]);
    assert.match(t.pages[2][1],[/dragon/,/robot/,/crabe/][t.object]);
    assert.match(t.pages[3][0],[/pied/,/bulles/,/yeux/][t.end]);
    assert.ok(t.pages[3][1].includes(t.title.split(' ')[0]));
    assert.ok(t.pages.flat().every(s=>s && !s.includes('undefined')));
    unique.add(t.pages.flat().join(' '));
  }
  assert.equal(unique.size,81);
});
test('Le carnet ignore doublons et choix inconnus',()=>{
  assert.deepEqual(archive(null),[]);
  assert.deepEqual(archive('t0120,t0120,t1234,t2001,'),['t0120','t2001']);
  for(const id of [null,12,'t000','0000','t00000','t0031',['t0111']]){
    assert.equal(isTale(id),false);
    assert.throws(()=>compose(id));
  }
});
