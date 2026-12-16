import test from 'node:test';
import assert from 'node:assert/strict';
import {ratios,ratioPlan,thousandths,matches,ribbons,ribbon,decimals,estimate,plans,initialPlan,repairHint} from '../src/components/cm2Maths.ts';
import {parseBackup,encodeBackup} from '../src/components/backup.ts';

test('CM2 : les deux méthodes conservent les proportions et donnent le même résultat',()=>{
  const results=[375,22.5,900,120,875,1.5];
  for(const [i,{a,b,factor=1}] of ratios.entries()){
    const x=ratioPlan(i,0),y=ratioPlan(i,1);
    assert.equal(x.target,y.target);
    assert.equal(x.result,results[i]);
    assert.equal(x.result,y.result);
    assert.equal(Math.round(100*x.mid*x.target),Math.round(100*x.result));
    assert.equal(Math.round(100*(factor*b+y.mid)),Math.round(100*y.result));
    assert.equal(x.column,1);
    assert.equal(y.column,a/2);
  }
});
test('CM2 : les parts des deux rubans gardent leur valeur',()=>{
  for(const [i,[a,b,c,d,sign]] of ribbons.entries()){
    const r=ribbon(i);
    assert.equal(r.x*b,a*r.den);
    assert.equal(r.y*d,c*r.den);
    assert.equal(r.answer*b*d,(a*d+sign*c*b)*r.den);
    assert.ok(r.answer>=0&&r.answer<=2*r.den);
    for(let n=1;n<r.den;n++)assert.ok(n%b||n%d);
  }
});
test('CM2 : calculs, ordres de grandeur et millièmes',()=>{
  const results=['3,550','3.625','4,06','0,325','7,50','1.8'];
  assert.deepEqual(decimals.map((_,i)=>estimate(i)),[1,1,2,0,2,1]);
  for(const [i,n] of results.entries())assert.ok(matches(n,decimals[i].answer));
  for(const s of ['0.0001','1,',',5','3e1','0xff',''])assert.equal(thousandths(s),null);
});
test('CM2 : un seul sommet est déplacé par plan, la correction restaure la figure',()=>{
  const targets=[18,15,6,2,14,8];
  for(const [i,p] of plans.entries()){
    const initial=initialPlan(i);
    assert.equal(initial[p.index],p.wrong);
    assert.deepEqual(initial.with(p.index,targets[i]),p.points);
    assert.equal(new Set(initial).size,p.points.length);
    for(let j=0;j<p.points.length;j++)for(let k=0;k<25;k++){
      assert.equal(!repairHint(i,j,k),j===p.index&&k===targets[i]);
    }
    assert.ok(p.reasons[p.key]);
  }
});
test('CM2 : reprise des quatre ateliers en conservant les maths du CM1',()=>{
  const entries={'cm2.math.0':'2','cm2.math.3':'6','cm1.math.0':'3'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const e of [{'cm2.math.4':'2'},{'cm2.math.0':'7'}])assert.throws(()=>encodeBackup(e,[]));
});
