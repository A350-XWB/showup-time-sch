const V='skd-v2.27',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
// 설치할 때 브라우저 HTTP 캐시를 건너뛰고 서버의 새 파일을 받음
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^skd-/.test(x)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// 화면(HTML)은 인터넷 우선 → 실패하면 저장본, 나머지는 저장본 우선
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 if(/\/crew\//.test(new URL(q.url).pathname))return; /* V2.25 교대표 링크 페이지(crew/)는 따로 저장 */
 const html=q.mode==='navigate'||/\/(index\.html)?(\?.*)?$/.test(new URL(q.url).pathname);
 if(html){e.respondWith(fetch(q,{cache:'no-store'}).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put('index.html',c))}return r}).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q)))});
