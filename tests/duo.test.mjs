import { test } from 'node:test';
import assert from 'node:assert/strict';
import { picnic, memories, secret, instruction, toys, spots } from '../src/components/duo.ts';

test('La description et le récit proposent des relances sans évaluer la parole',()=>{
  assert.equal(new Set(picnic.map(p=>p.name)).size,3);
  assert.equal(memories.length,3);
  for(const {prompt,extra,example} of picnic){
    assert.ok(prompt.endsWith('?') && extra.endsWith('?') && example.endsWith('.'));
  }
  for(const {questions,extra} of memories){
    assert.equal(questions.length,3);
    assert.equal(extra.length,3);
    assert.ok([...questions,...extra].every(q=>q.endsWith('?')));
  }
});
test('Les 18 consignes secrètes sont réalisables sans superposition et dans le bon ordre',()=>{
  for(const hard of [false,true])for(let offset=0;offset<3;offset++){
    const first=[];
    for(let i=0;i<3;i++){
      const target=secret(i,hard,offset);
      first.push(target[0]);
      assert.equal(target.length,hard?2:1);
      assert.equal(new Set(target).size,target.length);
      const text=instruction(i,target);
      target.forEach((place,j)=>{
        assert.ok(spots[place]);
        assert.equal(text.split('. ')[j].replace(/\.$/,''),'Pose '+toys[(i+j)%3].name+' '+spots[place]);
      });
    }
    assert.equal(new Set(first).size,3);
  }
});
