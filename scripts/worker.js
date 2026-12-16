// The build prepends a content-addressed manifest for this exact release.
const scope=self.registration.scope;
const prefix='bidule-offline:'+scope+':';
const current=prefix+pack.version;
const addresses=new Set(pack.manifest.map(([path])=>new URL(path,scope).href));
let completed=0;
async function notify(type){
  const tabs=await self.clients.matchAll({includeUncontrolled:true,type:'window'});
  for(const tab of tabs)if(tab.url.startsWith(scope)){
    tab.postMessage({type,completed,total:pack.manifest.length,bytes:pack.bytes});
  }
}

async function download(repair=false){
  const cache=await caches.open(current);
  const queue=pack.manifest.slice();
  async function next(){
    while(queue.length){
      const [path,integrity]=queue.shift();
      const url=new URL(path,scope).href;
      const response=await fetch(url,{integrity,cache:'reload',mode:'same-origin'});
      if(!response.ok)throw Error(path);
      await cache.put(url,response);
      completed++;
      if(completed%10===0||!queue.length)await notify('bidule-progress');
    }
  }
  // A late progress event must not hide a failure or a retry button.
  const jobs=Array.from({length:6},()=>next().catch(error=>{
    queue.length=0;
    throw error;
  }));
  const failed=(await Promise.allSettled(jobs)).find(job=>job.status==='rejected');
  if(failed){
    if(!repair)await caches.delete(current);
    await notify('bidule-failed');
    throw failed.reason;
  }
}
self.addEventListener('install',event=>event.waitUntil(download()));

self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await self.clients.claim();
  for(const key of await caches.keys()){
    if(key.startsWith(prefix)&&key!==current)await caches.delete(key);
  }
  await notify('bidule-ready');
})()));

self.addEventListener('message',event=>{
  if(event.data==='bidule-apply'){
    event.waitUntil((async()=>{
      const tabs=await self.clients.matchAll({includeUncontrolled:true,type:'window'});
      if(tabs.some(t=>t.url.startsWith(scope)&&t.id!==event.source.id)){
        event.source.postMessage({type:'bidule-close-tabs'});
      }else await self.skipWaiting();
    })());
  }
  if(event.data==='bidule-repair'){
    completed=0;
    event.waitUntil(download(true).then(()=>notify('bidule-ready')));
  }
  if(event.data==='bidule-check'){
    event.waitUntil((async()=>{
      const keys=await (await caches.open(current)).keys();
      event.source.postMessage({type:keys.length===pack.manifest.length?'bidule-complete':'bidule-missing',bytes:pack.bytes});
    })());
  }
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||!request.url.startsWith(scope))return;
  const url=new URL(request.url);
  url.search=url.hash='';
  if(request.mode==='navigate'){
    url.pathname=url.pathname.replace(/\/index\.html$/,'/');
    if(!url.pathname.endsWith('/'))url.pathname+='/';
  }
  if(!addresses.has(url.href))return;
  event.respondWith(caches.match(url.href,{cacheName:current}).then(cached=>cached||fetch(request)));
});
