import {test} from 'node:test';
import assert from 'node:assert/strict';
import {advice,gardens,initial,step,run,hint,won,limit} from '../src/components/piafCode.ts';
import {encodeBackup,parseBackup} from '../src/components/backup.ts';

test('Les six jardins se résolvent avec dix blocs, répétitions comprises',()=>{
  for(const g of gardens){
    const moves=hint(g,initial(g)),code=[];
    for(let i=0;i<moves.length;i++){
      if(moves[i]===moves[i+1])code.push(moves[i++]+4);
      else code.push(moves[i]);
    }
    assert.ok(code.length<=limit);
    const frames=run(g,code);
    assert.equal(frames.length,moves.length+1);
    assert.ok(won(g,frames.at(-1)));
    assert.deepEqual(frames.map(f=>f.at),run(g,moves).map(f=>f.at));
  }
  assert.ok(hint(gardens[5],initial(gardens[5])).length>limit);
});
test('Chaque pas compte, y compris le second pas du même bloc',()=>{
  const [start,first,second]=run(gardens[0],[7]);
  assert.deepEqual(start.left,[7]);
  assert.deepEqual(first.left,[]);
  assert.equal(first.block,second.block);
  assert.equal(second.beat,2);
  assert.ok(won(gardens[0],second));
  const failed=run(gardens[0],[4,3]);
  assert.equal(failed.length,3);
  assert.match(failed.at(-1).error,/sort/);
  assert.equal(failed.at(-1).at,5);
  assert.match(run(gardens[1],[3,1]).at(-1).error,/mare/);
});
test('L’indice tient compte des fruits restants après un détour',()=>{
  for(const g of gardens){
    for(let d=0;d<4;d++){
      const s=step(g,initial(g),d);
      if(s.error)continue;
      assert.ok(won(g,run(g,[d,...hint(g,s)]).at(-1)));
    }
  }
  assert.ok(!won(gardens[0],run(gardens[0],[1,3,3,2]).at(-1)));
});
test('Les programmes locaux valident les jardins et les instructions',()=>{
  const entries={'garden.1':'[7]','garden.6':'[0,4,5,6,7,3]'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const value of [[8],[-1],[0.2],['0'],Array(11).fill(0)])assert.throws(()=>encodeBackup({'garden.1':JSON.stringify(value)},[]));
  assert.throws(()=>encodeBackup({'garden.7':'[]'},[]));
});

test('Les indices permettent de finir les jardins sans dépasser la capacité',()=>{
  for(const g of gardens){
    const code=[];
    for(let i=0;i<limit&&!won(g,run(g,code).at(-1));i++){
      const {slot,direction,twice}=advice(g,code);
      assert.equal(slot,code.length);
      code.push(direction+(twice?4:0));
    }
    assert.ok(won(g,run(g,code).at(-1)));
  }
  const fix=advice(gardens[5],[0,3,0,3,0,3,0,3,0,3]);
  assert.ok(fix.slot<9);
});
