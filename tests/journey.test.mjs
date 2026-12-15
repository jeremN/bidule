import { test } from 'node:test';
import assert from 'node:assert/strict';
import { stations, lengths, calendar, visits } from '../src/components/journey.ts';

test('Each train stop starts with the previous passengers and has a playable total',()=>{
  stations.forEach((route,level)=>{
    let count=route[0][0];
    for(const [start,change] of route){
      assert.equal(start,count);
      count+=change;
      assert.ok(count>=1 && count<=(level?6:4));
    }
    assert.ok(route.some(([,n])=>n<0) && route.some(([,n])=>n>0));
  });
});
test('The six cubes can measure every plank',()=>{
  for(const n of lengths.flat())assert.ok(Number.isInteger(n) && n>0 && n<=6);
});
test('Tomorrow becomes today, and today becomes yesterday',()=>{
  for(const hard of [false,true])for(let i=0;i<3;i++){
    const {today,answer,options,offset}=calendar(i,hard);
    assert.ok(options.every(n=>visits[n]));
    assert.ok(options.includes(answer));
    assert.equal(answer-today,offset);
    if(i>0)assert.equal(today-1,calendar(i-1,hard).today);
  }
});
