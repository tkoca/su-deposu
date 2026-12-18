// Su Deposu: bir kez acildiktan sonra internetsiz calisir; internet varken yeni surumu arka planda alir
var C='sudeposu-v1',F=['./','index.html','manifest.webmanifest','ikon-180.png','ikon-192.png','ikon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;
 e.respondWith(caches.open(C).then(function(c){return c.match(e.request,{ignoreSearch:true}).then(function(r){
  var net=fetch(e.request).then(function(n){if(n&&n.ok)c.put(e.request,n.clone());return n;}).catch(function(){return r;});
  return r||net;});}));});
