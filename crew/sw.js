/* 교대표 링크 페이지(crew/) 오프라인 저장 — 화면은 인터넷 우선, 안 되면 저장본. SKD 앱 저장소와 따로 */
const V='crew-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>fetch(new Request('index.html',{cache:'reload'})).then(r=>{if(r.ok)return c.put('index.html',r)})).catch(()=>{}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^crew-/.test(x)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const p=new URL(q.url).pathname;
 if(q.mode==='navigate'||/\/crew\/(index\.html)?$/.test(p)){e.respondWith(fetch(q,{cache:'no-store'}).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put('index.html',c))}return r}).catch(()=>caches.open(V).then(x=>x.match('index.html'))));}});
