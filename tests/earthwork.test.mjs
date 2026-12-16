import test from 'node:test';
import assert from 'node:assert/strict';
import { earthwork, steps } from '../src/kit/earthwork.js';

test('le geste est borné et les positions sont continues entre deux consignes',()=>{
  steps.forEach((_,i)=>{
    assert.deepEqual(earthwork(i,-1),earthwork(i,0));
    assert.deepEqual(earthwork(i,2),earthwork(i,1));
    assert.deepEqual(earthwork(i,1),earthwork(i+1,0));
  });
});

test('la terre passe du tas au godet, puis au camion et au sol',()=>{
  const start=earthwork(0,0), ready=earthwork(1,0), dug=earthwork(2,0);
  assert.ok(start.x<ready.x && dug.source<ready.source);
  assert.equal(dug.ball,1);
  assert.equal(dug.cargo,0);
  const loaded=earthwork(3,0);
  assert.equal(loaded.ball,0);
  assert.equal(loaded.cargo,1);
  assert.ok(earthwork(4,0).truck>loaded.truck);
  assert.ok(earthwork(4,.6).bed>.9);
  const end=earthwork(5,0);
  assert.equal(end.cargo,0);
  assert.equal(end.bed,0);
  assert.equal(end.destination,1);
});
