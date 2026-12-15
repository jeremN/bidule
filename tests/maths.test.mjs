import { test } from 'node:test';
import assert from 'node:assert/strict';
import { meadows, moves, hintDirection, motifs, splits } from '../src/components/maths.ts';

test('Every reachable meadow square has a legal route to the nest, including after detours',()=>{
  for(const board of meadows.flat()){
    const reachable=new Set([board.start]);
    for(const n of reachable){
      for(const to of moves(board,n)){
        if(to<0)continue;
        assert.ok(!board.trees.includes(to));
        assert.equal(Math.abs(to%board.size-n%board.size)+Math.abs(Math.floor(to/board.size)-Math.floor(n/board.size)),1);
        reachable.add(to);
      }
      let at=n;
      const visited=new Set();
      while(at!==board.goal){
        assert.ok(!visited.has(at));
        visited.add(at);
        at=moves(board,at)[hintDirection(board,at)];
        assert.ok(at>=0);
      }
    }
    assert.ok(reachable.has(board.goal));
  }
});

test('All splits leave fruit in both baskets and motifs use the available shapes',()=>{
  for(const level of [0,1]){
    for(const [total,red] of splits[level])assert.ok(red>0 && red<total && total<=(level?6:4));
    for(const pattern of motifs[level]){
      assert.equal(pattern.length,level+3);
      assert.ok(pattern.every(n=>[0,1,2].includes(n)));
      assert.ok(new Set(pattern).size>1);
    }
  }
});
