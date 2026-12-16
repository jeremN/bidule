import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cellAt,turned,edit,emptyBoard,castle,validBoard} from '../src/components/buildingKit.ts';
import {encodeBackup,parseBackup,totals} from '../src/components/backup.ts';

test('La rotation conserve les seize colonnes et oriente les deux toits',()=>{
  for(let turn=0;turn<4;turn++){
    assert.deepEqual(emptyBoard().map((_,i)=>cellAt(i,turn)).sort((a,b)=>a-b),Object.keys(emptyBoard()).map(Number));
    for(let i=0;i<30;i++)assert.equal(turned(turned(i,turn),turn),i);
  }
  assert.equal(turned(18,1),24);
  assert.equal(cellAt(3,1),0);
});
test('Les tours ont quatre niveaux, le toit est au sommet et chaque pose est réversible',()=>{
  const base=emptyBoard();
  let current=base;
  for(const piece of [2,12,8,7]){
    const next=edit(current,3,piece);
    assert.deepEqual(edit(next,3,null),current);
    current=next;
  }
  assert.equal(typeof edit(current,3,1),'string');
  assert.equal(typeof edit(base,3,null),'string');
  assert.equal(typeof edit(edit(base,3,22),3,0),'string');
  assert.deepEqual(base,emptyBoard());
});
test('Carnet et brouillon de construction acceptent les plateaux valides uniquement',()=>{
  assert.ok(validBoard(castle));
  const entries={builds:JSON.stringify([{id:'blocks-123',board:castle}]),'bricks.blocks-123':JSON.stringify(emptyBoard()),'bricks.new':'null'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  assert.deepEqual(totals(entries,[])[2],['Constructions',1]);
  for(const stack of [[0,0,0,0,0],[24,3],[30],[-1],[1.2],['a']]){
    const board=emptyBoard();board[0]=stack;
    assert.throws(()=>encodeBackup({'bricks.new':JSON.stringify(board)},[]));
  }
  assert.throws(()=>encodeBackup({builds:'[{"id":"blocks-1","board":[]}]'},[]));
});
