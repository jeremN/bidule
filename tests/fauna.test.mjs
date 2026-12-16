import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {animals,topics,describe,compare,worlds,families} from '../src/components/fauna.ts';
import {labels} from '../src/components/wildlife.ts';
import {missions} from '../src/kit/missions.js';

test('Neuf espèces illustrées et quatre entrées par fiche',()=>{
  assert.equal(animals.length,9);
  assert.equal(new Set(animals.map(a=>a.id)).size,9);
  assert.equal(new Set(animals.map(a=>a.clue)).size,9);
  assert.deepEqual(topics.map(t=>t.id),['home','move','food','young']);
  for(const a of animals){
    assert.equal(a.name,labels[a.id]);
    assert.ok(worlds[a.world]&&missions[a.world]);
    assert.ok(existsSync(new URL('../src/art/faune/'+a.id+'.webp',import.meta.url)));
    assert.ok(a.clue.endsWith('?')&&a.more&&a.observe&&a.species&&a.latin);
    for(const t of topics)assert.ok(a[t.id]&&describe(a,t.id).endsWith(a[t.id]));
  }
});
test('Les 36 paires comparent des traits distinctifs ou un caractère commun',()=>{
  let shared=0,different=0;
  for(const [i,a] of animals.entries())for(const b of animals.slice(i+1)){
    if(a.group===b.group){
      assert.equal(compare(a,b),families[a.group].common);
      assert.equal(compare(a,b),compare(b,a));
      shared++;
    }else{
      for(const [left,right] of [[a,b],[b,a]]){
        const phrase=compare(left,right);
        assert.ok(phrase.startsWith(left.name+' '+families[left.group].trait));
        assert.ok(phrase.endsWith(right.name.toLowerCase()+' '+families[right.group].trait+'.'));
      }
      different++;
    }
  }
  assert.equal(shared,9);assert.equal(different,27);
});
