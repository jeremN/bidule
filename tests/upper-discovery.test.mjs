import {test} from 'node:test';
import assert from 'node:assert/strict';
import {panels,scrambled,turn,walks,directions,describe,places,onRamp,records,objects} from '../src/components/upperDiscovery.ts';

test('Chaque vitrail peut être reproduit en tournant seulement les pièces mal orientées',()=>{
  panels.forEach((levels,hard)=>levels.forEach(model=>{
    let board=scrambled(model,!!hard);
    assert.equal(model.length,hard?9:4);
    assert.notDeepEqual(board,model);
    for(let i=0;i<model.length;i++){
      for(let j=0;j<3&&board[i]!==model[i];j++)board=turn(board,i);
    }
    assert.deepEqual(board,model);
  }));
});
test('Les plans suivent les chemins sans saut ni retour sur une case visitée',()=>{
  for(const route of walks.flat()){
    assert.equal(new Set(route).size,route.length);
    assert.ok(route.every(i=>places[i]));
    const lines=directions(route);
    route.slice(1).forEach((id,i)=>{
      const prev=route[i];
      assert.equal(Math.abs(prev%3-id%3)+Math.abs(Math.floor(prev/3)-Math.floor(id/3)),1);
      assert.ok(describe(route).includes(lines[i]+', vers '+places[id]));
    });
  }
});
test('Le changement de position du même rouleau change son mouvement',()=>{
  assert.equal(objects[2].rolls,true);
  assert.equal(objects[3].rolls,false);
  for(const [id,item] of objects.entries()){
    let last=onRamp(id,0);
    for(let t=1;t<=100;t++){
      const point=onRamp(id,t/100);
      assert.ok(point.x>=last.x&&point.y>=last.y);
      last=point;
    }
    assert.equal(last.rotation>360,item.rolls);
    assert.equal(last.y,132);
    assert.deepEqual(onRamp(id,2),last);
  }
});
test('Le carnet conserve même les hypothèses contredites et ignore les entrées invalides',()=>{
  const guesses=objects.map(({rolls},id)=>({id,guess:!rolls}));
  assert.deepEqual(records(JSON.stringify(guesses)),guesses);
  assert.deepEqual(records(JSON.stringify([guesses[0],null,guesses[2]])),[guesses[0]]);
  for(const raw of [null,'','{}','[null]','[{"id":0,"guess":42}]','[{"id":44,"guess":false}]'])assert.deepEqual(records(raw),[]);
});
