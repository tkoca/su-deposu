// Su Deposu: internet varsa her acilista guncel hali alir, yoksa telefondaki kopyayi acar
var C='sudeposu-v4',F=['./','index.html','manifest.webmanifest','ikon-180.png','ikon-192.png','ikon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F.map(function(u){return new Request(u,{cache:'reload'});}));}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;
 e.respondWith(caches.open(C).then(function(c){
  return fetch(e.request,{cache:'no-cache'}).then(function(n){if(n&&n.ok)c.put(e.request,n.clone());return n;})
   .catch(function(){return c.match(e.request,{ignoreSearch:true}).then(function(r){return r||c.match('index.html');});});}));});
