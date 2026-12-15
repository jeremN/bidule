import {test} from 'node:test';
import assert from 'node:assert/strict';
import {letters,alphabetChoices} from '../src/components/letters.ts';

test('Initials retain accents and duplicate letters while skipping separators',()=>{
  assert.deepEqual(letters(' E\u0301lé-Anna '),[...'ÉLÉANNA']);
  for(const name of [null,'','123']) assert.deepEqual(letters(name),[...'PIAF']);
});
test('Repeated letters and short names still have distinct options',()=>{
  for(const name of ['I','Lili','Ana','Ève','AAA']) for(const hard of [true,false]){
    for(const c of letters(name)){
      const choices=alphabetChoices(letters(name),c,hard);
      assert.equal(new Set(choices).size,hard?3:2);
      assert.equal(choices.filter(x=>x===c).length,1);
    }
  }
});
