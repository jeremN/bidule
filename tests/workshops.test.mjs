import {test} from 'node:test';
import assert from 'node:assert/strict';
import {outline,tools} from '../src/components/shapes.ts';
import {encodeBackup,parseBackup} from '../src/components/backup.ts';

test('Formes fermées à la taille du geste, compatibles avec les tracés du carnet',()=>{
  const strokes=tools.map((tool,i)=>{
    const points=outline(tool,'110,100',6,'210,100');
    const vertices=points.split(' ');
    assert.equal(vertices.length,[1,49,5,4][i]);
    assert.equal(vertices[0],vertices.at(-1));
    if(i)assert.notEqual(outline(tool,'110,100',6),points);
    return {points,size:6,ink:'#123456'};
  });
  const entries={drawings:JSON.stringify([{id:'art-123',strokes}])};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
});

test('Les anciens airs et les nouveaux réglages sont transférables',()=>{
  const air={id:'air-123',keys:[0,7]};
  for(const settings of [{},{tempo:0,instrument:2},{tempo:2,instrument:0}]){
    const entries={tunes:JSON.stringify([{...air,...settings}]),'music-settings':'21'};
    assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  }
  for(const instrument of [-1,3,null,'1'])assert.throws(()=>encodeBackup({tunes:JSON.stringify([{...air,instrument}])},[]));
  assert.throws(()=>encodeBackup({'music-settings':'30'},[]));
});
