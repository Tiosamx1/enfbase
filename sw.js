const CACHE='enfbase-v44';
const FILES=['/','/index.html','/data.js','/data2.js','/data3.js','/data4.js','/data5.js','/data6.js','/data7.js','/data8.js','/data9.js','/data10.js','/data11.js','/data12.js','/glos1.js','/glos2.js','/glos3.js','/glos4.js','/glos5.js','/glos6.js','/glos7.js','/instr.js','/pcr.js','/mani.js','/img/mani/masc.jpg','/img/mani/fem.jpg','/app.js','/manifest.webmanifest','/icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).pathname.startsWith('/api/'))return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(h=>h||caches.match('/index.html'))))});
