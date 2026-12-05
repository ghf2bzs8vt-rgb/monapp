const V='brazza-v1';
const FILES=['./','index.html','manifest.json','features.js','extras.js','prof.js','more.js','outils.js','pro.js','fun.js','congo.js','polish.js','IMG_1085.png','IMG_1086.png'];
self.addEventListener('install',e=>{
self.skipWaiting();
e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))));
});
self.addEventListener('activate',e=>{
e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
const r=e.request;
if(r.method!=='GET')return;
const u=new URL(r.url);
if(u.origin!==self.location.origin)return;
e.respondWith(
fetch(r,{cache:'no-cache'}).then(res=>{
if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp)).catch(()=>{});}
return res;
}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html')))
);
});
