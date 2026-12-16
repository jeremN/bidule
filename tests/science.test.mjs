import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,investigations,topics,classics,resume,promptFor} from '../src/components/science.ts';
import {games} from '../src/components/progress.ts';

test('le laboratoire réunit des thèmes distincts et les expériences existantes',()=>{
  assert.equal(new Set([...topics,...classics]).size,13);
  assert.ok(classics.every(id=>games.includes(id)));
  for(const lab of Object.values(investigations)){
    assert.equal(new Set(lab.guesses).size,2);
    assert.equal(new Set(lab.results).size,2);
    assert.notEqual(lab.question,lab.compare);
  }
});
test('les deux prédictions mènent à la même observation et seul le défi compare les deux essais automatiquement',()=>{
  for(const topic of topics){
    const lab=investigations[topic];
    for(const second of [false,true]){
      for(const guess of [0,1]){
        const trial={second,guess,observed:false};
        assert.equal(promptFor(topic,trial,false),topic==='shadowSize'&&!second?'Allume la lampe !':lab.action+' !');
        trial.observed=true;
        assert.equal(promptFor(topic,trial,false),lab.results[Number(second)]);
        assert.equal(promptFor(topic,trial,true).includes(lab.why),second);
        assert.deepEqual(resume(JSON.stringify(trial)),trial);
      }
    }
  }
});
test('une sauvegarde illisible ou une observation sans prédiction redémarre le premier essai',()=>{
  for(const data of [null,'','{',JSON.stringify({...initial,guess:8}),JSON.stringify({...initial,observed:true})]){
    assert.deepEqual(resume(data),initial);
  }
});
