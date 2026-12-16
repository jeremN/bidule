import {createHash} from 'node:crypto';
import {readdir,readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

export async function buildWorker(root){
  const files=(await readdir(root,{recursive:true,withFileTypes:true}))
    .filter(f=>f.isFile()&&f.name!=='sw.js')
    .map(f=>join(f.parentPath,f.name).slice(root.length+1).replaceAll('\\','/')).sort();
  if(!files.includes('index.html'))throw Error('Missing prerendered home page');
  const template=await readFile(new URL('./worker.js',import.meta.url),'utf8');
  let bytes=0;
  const manifest=[];
  for(const name of files){
    const data=await readFile(join(root,name));
    bytes+=data.length;
    const url='./'+name.replace(/(^|\/)index\.html$/,'$1');
    const digest=createHash('sha256').update(data).digest('base64');
    manifest.push([url,'sha256-'+digest]);
  }
  const version=createHash('sha256').update(template).update(JSON.stringify(manifest)).digest('hex').slice(0,20);
  const info={version,manifest,bytes};
  await writeFile(join(root,'sw.js'),'const pack='+JSON.stringify(info)+';\n'+template);
  return info;
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const pack=await buildWorker(fileURLToPath(new URL('../dist/client',import.meta.url)));
  console.log('Offline pack',pack.version,pack.manifest.length,'files',pack.bytes,'bytes');
}
