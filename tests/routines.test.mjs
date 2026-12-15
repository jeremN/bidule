import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dishes, forecasts, missing, outfits, remaining, wardrobe, washing } from '../src/components/routines.ts';

test('La météo associe deux accessoires distincts à chaque temps',()=>{
  const answers=[];
  forecasts.forEach((_,weather)=>{
    for(const second of [false,true]){
      const options=outfits(weather,second);
      assert.equal(new Set(options).size,3);
      assert.ok(options.every(i=>wardrobe[i]));
      answers.push(wardrobe[options[0]]);
    }
  });
  assert.deepEqual(answers,['Le bonnet','L’écharpe','Le parapluie','Les bottes','Le chapeau','Les lunettes de soleil']);
});

test('Chaque couvert peut être complété et chaque objet est utilisé',()=>{
  for(const offset of [0,1,2]){
    assert.deepEqual(missing(false,offset).flat().sort(),dishes.map((_,i)=>i));
    assert.deepEqual(missing(true,offset),[[0,1,2],[0,1,2]]);
  }
});

test('Les gestes déjà effectués disparaissent des deux niveaux du lavage',()=>{
  washing.forEach((_,step)=>{
    for(const hard of [false,true]){
      const options=remaining(step,hard);
      assert.equal(options.length,Math.min(hard?5:2,5-step));
      assert.equal(options[0],step);
      assert.ok(options.every(i=>washing[i] && i>=step));
    }
  });
  assert.deepEqual(remaining(5,true),[]);
});
