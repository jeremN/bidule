import { test } from 'node:test';
import assert from 'node:assert/strict';
import { foodChoices, foodNames, teethToBrush, route } from '../src/components/health.ts';

test('La bouchée suit le tube digestif et chaque étape offre un indice et une explication',()=>{
  assert.deepEqual(route.map(row=>row[0]),['La bouche','L’œsophage','L’estomac','L’intestin grêle']);
  for(const [,question,answer] of route){
    assert.ok(question.endsWith('?'));
    assert.ok(answer.length>20);
  }
});
test('Les deux rangées forment un sourire complet, sans dent en double',()=>{
  for(const hard of [false,true]){
    const all=teethToBrush(2,hard);
    assert.deepEqual([...teethToBrush(0,hard),...teethToBrush(1,hard)],all);
    assert.equal(new Set(all).size,hard?12:8);
    assert.equal(teethToBrush(0,hard).length,all.length/2);
  }
});
test('Chaque plateau contient les trois aliments demandés et des intrus des deux autres familles',()=>{
  const answers=[['Pomme','Poire','Raisin'],['Carotte','Radis','Brocoli'],['Pain','Pâtes','Riz']];
  for(const hard of [false,true])answers.forEach((family,i)=>{
    const options=foodChoices(i,hard).map(id=>foodNames[id]);
    assert.equal(new Set(options).size,hard?9:5);
    assert.ok(family.every(name=>options.includes(name)));
    assert.ok(answers.every(group=>group.some(name=>options.includes(name))));
  });
});
