import {test} from 'node:test';
import assert from 'node:assert/strict';
import {albums,wordParts} from '../src/components/albums.ts';

test('Les six albums ont chacun quatre doubles phrases et un monde à découvrir',()=>{
  assert.equal(new Set(albums.map(a=>a.id)).size,6);
  assert.equal(new Set(albums.map(a=>a.world)).size,6);
  for(const book of albums){
    assert.equal(book.pages.length,4);
    for(const lines of book.pages){
      assert.equal(lines.length,2);
      for(const line of lines){
        const chunks=wordParts(line);
        assert.equal(chunks.map(c=>c.text).join(''),line);
        assert.ok(chunks.some(c=>c.word));
        if(book.kind==='lecture')assert.ok(chunks.filter(c=>c.word).length<=5);
      }
    }
  }
});
test('Les mots gardent accents et apostrophes, sans faire lire les signes de ponctuation',()=>{
  assert.deepEqual(wordParts('L’eau ! Là…').filter(c=>c.word).map(c=>c.text),['L’eau','Là']);
});
