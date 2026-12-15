import { test } from 'node:test';
import assert from 'node:assert/strict';
import { puzzles, tangramOrder, names, mirrors, reflect, towers } from '../src/components/geometry.ts';

function sides(poly){
  return poly.map(([x,y],i)=>{
    const [a,b]=poly[(i+1)%poly.length];
    return Math.round((x-a)**2+(y-b)**2);
  }).sort((a,b)=>a-b);
}
// A separating edge is sufficient for these convex polygons. Touching is allowed.
function separate(a,b){
  return a.some(([x,y],i)=>{
    const [u,v]=a[(i+1)%a.length];
    const project=([p,q])=>(p-x)*(v-y)-(q-y)*(u-x);
    return Math.max(...a.map(project))<=Math.min(...b.map(project))+1e-8 ||
      Math.max(...b.map(project))<=Math.min(...a.map(project))+1e-8;
  });
}
test('Les sept pièces du tangram gardent leurs dimensions et ne se chevauchent pas',()=>{
  puzzles.forEach(({pieces},step)=>{
    assert.equal(pieces.length,7);
    pieces.forEach((p,i)=>{
      assert.deepEqual(sides(p),sides(puzzles[0].pieces[i]));
      for(const q of pieces.slice(i+1))assert.ok(separate(p,q)||separate(q,p));
    });
    for(const hard of [false,true]){
      const tray=tangramOrder(step,hard).slice().reverse();
      assert.equal(new Set(tray).size,hard?5+step:3);
      for(const slot of tangramOrder(step,hard)){
        const index=tray.findIndex(i=>names[i]===names[slot]);
        assert.ok(index>=0);
        tray.splice(index,1);
      }
    }
  });
});
test('Les points reflétés sont uniques et à la même distance du trait',()=>{
  mirrors.forEach((patterns,level)=>patterns.forEach(pattern=>{
    const width=level+2;
    assert.equal(new Set(pattern).size,pattern.length);
    for(const i of pattern){
      const j=reflect(i,width);
      assert.ok(j>=0 && j<width*(width+1));
      assert.equal(Math.floor(j/width),Math.floor(i/width));
      assert.equal(i%width+j%width,width-1);
      assert.equal(reflect(j,width),i);
    }
  }));
});
test('Les tours ont quatre emplacements et restent visibles dans le cadre',()=>{
  for(const [back,left,right,front] of towers.flat()){
    assert.ok(back>=left && back>=right && back<=3);
    assert.ok(front<=Math.min(left,right));
  }
});
