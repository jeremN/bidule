import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {fossils,uncover,contrast,lengthText,traceText} from '../src/components/fossils.ts';

test('Six indices différents conduisent à six stations de la même île',()=>{
  const island=readFileSync(new URL('../src/worlds/dinosaures.js',import.meta.url),'utf8');
  assert.equal(new Set(fossils.map(f=>f.clue)).size,6);
  assert.equal(new Set(fossils.map(f=>f.id)).size,6);
  for(const a of fossils){
    assert.match(island,new RegExp('\\b'+a.id+': \\[','u'));
    assert.ok(existsSync(new URL('../src/art/fossiles/'+a.id+'.webp',import.meta.url)));
    assert.ok(a.seen&&a.imagined&&a.life&&traceText(a).includes(a.hint));
    assert.ok(a.age>65&&a.size>0);
  }
});
test('Les indices dégagés une fois le restent même si le pinceau repasse',()=>{
  let cells=[];
  for(const n of [0,0,1,1.3,-1,6,2,5,4,0,5,3])cells=uncover(cells,n);
  assert.deepEqual(cells,[0,1,2,5,4,3]);
});
test('Les quinze paires respectent les longueurs et la chronologie',()=>{
  assert.equal(lengthText(fossils.find(a=>a.id==='arch')),'50 centimètres');
  for(const [i,a] of fossils.entries())for(const b of fossils.slice(i+1)){
    assert.equal(contrast(a,b),contrast(b,a));
    assert.ok(contrast(a,b).startsWith((a.size>b.size?a:b).name));
    assert.ok(contrast(a,b).includes(a.age===b.age?'même époque':(a.age>b.age?a:b).name+' vivait'));
  }
});
