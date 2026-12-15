import { test } from 'node:test';
import assert from 'node:assert/strict';
import { beats, arrangements, walk, markers } from '../src/components/movement.ts';

test('La percussion utilise mains et pied sur deux puis quatre pulsations',()=>{
  beats.forEach((rounds,level)=>{
    assert.equal(rounds.length,3);
    assert.deepEqual([...new Set(rounds.flat())].sort(),[0,1]);
    assert.ok(rounds.every(r=>r.length===2+level*2));
  });
});

test('Les balades changent de repère même entre deux trajets',()=>{
  for(const order of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,1,0],[2,0,1]]){
    for(const hard of [false,true]){
      const paths=[0,1,2].map(n=>walk(order,n,hard));
      const all=paths.flat();
      assert.equal(new Set(all).size,markers.length);
      assert.ok(paths.every(path=>new Set(path).size===(hard?3:2)));
      assert.ok(all.every((id,i)=>markers[id] && id!==all[i-1]));
    }
  }
});

test('Les objets tiennent sur le tapis sans se recouvrir',()=>{
  arrangements.forEach((rounds,level)=>{
    assert.equal(rounds.length,3);
    for(const {points,hint} of rounds){
      assert.equal(points.length,2+level);
      assert.ok(hint.includes('livre'));
      points.forEach(([x,y],i)=>{
        assert.ok(x>=13 && x<=87 && y>=21 && y<=79);
        assert.ok(points.slice(i+1).every(([a,b])=>Math.abs(a-x)>=26 || Math.abs(b-y)>=41));
      });
    }
  });
});
