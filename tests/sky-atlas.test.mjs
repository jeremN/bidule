import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sky,planets,skyChoices,orbitOf,angleAt,orbitPoint,spaceVisits} from '../src/components/skyAtlas.ts';
import {missions} from '../src/kit/missions.js';

test('Une étoile, huit planètes dans l’ordre et deux satellites de la Terre',()=>{
  assert.equal(sky.length,11);
  assert.deepEqual(planets.map(p=>p.id),['mercury','venus','earth','mars','jupiter','saturn','uranus','neptune']);
  for(const a of sky){
    const {center,traveller}=orbitOf(a);
    assert.equal(center.id,a.kind.startsWith('Satellite')?'earth':'sun');
    assert.equal(traveller.id,a.id==='sun'?'earth':a.id);
    assert.ok(a.fact&&a.more&&a.question.endsWith('?'));
  }
  assert.equal(sky[9].kind,'Satellite naturel');
  assert.equal(sky[10].kind,'Satellite artificiel');
});
test('Le déplacement reste sur son orbite et ignore la zone centrale',()=>{
  assert.equal(angleAt(160,136),null);
  for(let degree=0;degree<360;degree++){
    const angle=-degree*Math.PI/180;
    const {x,y}=orbitPoint(angle);
    assert.ok(Math.abs(Math.hypot(x-160,y-136)-106)<1e-8);
    assert.equal((360-Math.round(180*angleAt(x,y)/Math.PI))%360,degree);
  }
});
test('Chaque devinette propose trois images différentes et une seule réponse',()=>{
  const answers=new Set();
  sky.forEach((a,i)=>{
    const cards=skyChoices(i);
    assert.equal(new Set(cards).size,3);
    assert.ok(cards.includes(a));
    answers.add(cards.indexOf(a));
  });
  assert.equal(answers.size,3);
});
test('Les cinq accès spatiaux existent dans les trois missions',()=>{
  assert.equal(new Set(spaceVisits.map(s=>s.to)).size,3);
  assert.equal(spaceVisits.length,5);
  for(const {to,station} of spaceVisits)assert.ok(missions[to.slice(1)].steps.some(([key])=>key===station));
});
