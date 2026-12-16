import {test} from 'node:test';
import assert from 'node:assert/strict';
import {describeCell,crossing,puzzle,validLights} from '../src/components/fireflies.ts';
import {parseBackup,encodeBackup} from '../src/components/backup.ts';

test('Chaque paire de dessins désigne une seule case, quelle que soit la taille',()=>{
  for(const size of [2,3,4]){
    const cells=Array.from({length:size*size},(_,i)=>i);
    assert.equal(new Set(cells.map(i=>describeCell(i,size))).size,cells.length);
    for(const target of cells){
      const both=cells.filter(i=>{
        const {row,column}=crossing(i,target,size);
        return row&&column;
      });
      assert.deepEqual(both,[target]);
    }
  }
});
test('Deux grilles consécutives changent de cachettes même si le tirage se répète',()=>{
  for(const size of [2,3,4])for(const value of [0,.5,.999]){
    const first=puzzle(size,[],()=>value);
    const second=puzzle(size,first,()=>value);
    assert.notDeepEqual(new Set(first),new Set(second));
    for(const cells of [first,second]){
      assert.equal(cells.length,size);
      assert.ok(validLights(cells,size));
    }
  }
});
test('Sauvegardes des trois tailles, sans doublons ni positions hors du plateau',()=>{
  const entries={'lights.2':'[0,3]','lights.3':'[]','lights.4':'[5,15,12]'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const raw of ['[4]','[-1]','[1,1]','[0.5]','["1"]','{}'])assert.throws(()=>encodeBackup({'lights.2':raw},[]));
  assert.throws(()=>encodeBackup({'lights.5':'[]'},[]));
});
