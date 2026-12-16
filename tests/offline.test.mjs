import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,rm,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {buildWorker} from '../scripts/offline.mjs';

test('La liste hors connexion est stable, versionnée et couvre les URL directes',async t=>{
  const root=await mkdtemp(join(tmpdir(),'bidule-'));
  t.after(()=>rm(root,{recursive:true,force:true}));
  await assert.rejects(buildWorker(root));
  await mkdir(join(root,'lire'));
  await writeFile(join(root,'index.html'),'Accueil');
  await writeFile(join(root,'lire/index.html'),'Histoires');
  await writeFile(join(root,'jeu.js'),'Hello');
  const first=await buildWorker(root);
  assert.deepEqual(first.manifest.map(([url])=>url),['./','./jeu.js','./lire/']);
  assert.ok(first.manifest.every(([,hash])=>hash.startsWith('sha256-')));
  assert.deepEqual(await buildWorker(root),first);
  await writeFile(join(root,'lire/index.html'),'Un nouveau livre');
  const next=await buildWorker(root);
  assert.notEqual(next.version,first.version);
  assert.ok((await readFile(join(root,'sw.js'),'utf8')).includes(next.version));
});
