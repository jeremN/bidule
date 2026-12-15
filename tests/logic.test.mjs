import { test } from 'node:test';
import assert from 'node:assert/strict';
import { connect, dominoRounds, mazeRound, neighbours, peers, puzzle } from '../src/components/logic.ts';

test('Les murs sont symétriques et chaque indice ramène à l’étoile, même depuis une impasse',()=>{
  for(const hard of [false,true]){
    let length=0;
    for(let i=0;i<3;i++){
      const {start,goal,parent,exits,size}=mazeRound(i,hard);
      exits.forEach((sides,cell)=>{
        const adjacent=neighbours(cell,size);
        sides.forEach((open,d)=>{
          const other=adjacent[d];
          assert.equal(open,other>=0 && exits[other][(d+2)%4]);
        });
        const seen=new Set();
        for(let n=cell;n!==goal;n=parent[n]){
          assert.ok(!seen.has(n));seen.add(n);
          assert.ok(exits[n][neighbours(n,size).indexOf(parent[n])]);
        }
        if(cell===start){assert.ok(seen.size>length);length=seen.size;}
      });
    }
  }
});
test('Un seul domino convient, dans un sens ou dans l’autre',()=>{
  for(const level of dominoRounds)for(const {start,choices} of level){
    const matches=choices.map(tile=>connect(start[1],tile)).filter(Boolean);
    assert.equal(matches.length,1);
    assert.equal(matches[0][0],start[1]);
    for(const tile of choices)assert.deepEqual(connect(start[1],tile),connect(start[1],tile.slice().reverse()));
  }
});
test('Les six sudokus se résolvent sans deviner et respectent les trois contraintes',()=>{
  for(const hard of [false,true])for(let i=0;i<3;i++){
    const {given,values,order}=puzzle(i,hard);
    const board=given.slice();
    assert.equal(order.length,(hard?6:2)+i);
    for(const cell of order){
      assert.equal(board[cell],-1);
      const possible=[0,1,2,3].filter(n=>!board.some((v,j)=>v===n && peers(cell,j)));
      assert.deepEqual(possible,[values[cell]]);
      board[cell]=possible[0];
    }
    assert.deepEqual(board,values);
    for(const start of [0,1,2,3]){
      for(const group of [[0,1,2,3].map(n=>start*4+n),[0,4,8,12].map(n=>start+n),[0,1,4,5].map(n=>n+start%2*2+Math.floor(start/2)*8)]){
        assert.deepEqual(group.map(j=>board[j]).sort(),[0,1,2,3]);
      }
    }
  }
});
