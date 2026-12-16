import test from 'node:test';
import assert from 'node:assert/strict';
import {decimal,parseDecimal,fractionHint,fractions,shop,price,garden,drawings,drawHint} from '../src/components/cm1Maths.ts';
import {encodeBackup,parseBackup} from '../src/components/backup.ts';

test('CM1 : lecture des centièmes, virgule française et point du pavé numérique',()=>{
  for(let n=0;n<=10000;n++)assert.equal(parseDecimal(decimal(n)),n);
  assert.equal(parseDecimal('1.50'),150);
  assert.equal(parseDecimal('0,07'),7);
  for(const s of ['1,','2.355','3e1','0x15','','.2','2 3','7 €'])assert.equal(parseDecimal(s),null);
});
test('CM1 : le coloriage et le décimal doivent correspondre à la fraction',()=>{
  const answers=[30,50,75,7,42,130];
  fractions.forEach((_,i)=>{
    const target=answers[i],raw=decimal(target);
    for(let n=0;n<=200;n++)assert.equal(fractionHint(i,n,raw)==='',n===target);
    assert.ok(fractionHint(i,target,'0'));
  });
});
test('CM1 : prix en centimes et comparaison des mesures sur les mêmes jardins',()=>{
  assert.deepEqual(shop.map((_,i)=>price(i)),[315,525,500,150,1635,665]);
  assert.deepEqual(Array.from({length:6},(_,i)=>garden(i).answer),[14,12,20,25,20,24]);
  for(let i=0;i<6;i+=2){
    const p=garden(i),a=garden(i+1);
    assert.deepEqual([p.w,p.h],[a.w,a.h]);
    assert.equal(p.answer,2*(p.w+p.h));
    assert.equal(a.answer,a.w*a.h);
  }
});
test('CM1 : les consignes guident chaque sommet et la symétrie de la maison',()=>{
  for(const [i,d] of drawings.entries()){
    assert.equal(new Set(d.points).size,d.instructions.length);
    assert.equal(drawHint(i,d.points),'');
    for(let j=0;j<d.points.length;j++){
      assert.match(drawHint(i,d.points.slice(0,j)),new RegExp('Sommet '+(j+1)));
      for(let n=0;n<25;n++){
        const variant=d.points.with(j,n);
        assert.equal(!drawHint(i,variant),n===d.points[j]);
      }
    }
  }
  const [a,b,c,d,e]=drawings[5].points;
  assert.equal(c%5,2);
  assert.equal((a+e)/2,22);
  assert.equal((b+d)/2,7);
});
test('CM1 : progression indépendante par atelier de maths',()=>{
  const entries={'cm1.math.0':'1','cm1.math.3':'6','ce2.math.2':'4'};
  assert.deepEqual(parseBackup(encodeBackup(entries,[]),[]).entries,entries);
  for(const e of [{'cm1.math.4':'1'},{'cm1.math.0':'7'}])assert.throws(()=>encodeBackup(e,[]));
});
