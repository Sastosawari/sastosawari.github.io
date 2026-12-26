var V='ss-v11',FILES=['./','index.html','style.css','data.js','long.js','fares.js','dropdown.js','geo.js','points.js','proof.js','calc.js','longui.js','check.js','apps.js','ui.js','logo.png','builder.jpg','about.html','manifest.webmanifest','install.js','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
/* Fresh from the network when it answers. On a weak signal the saved copy is shown after WAIT ms
   and the download carries on, so the next open has the new version. */
var WAIT=3000,slowUntil=0;
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  var net=fetch(e.request).then(function(r){
    if(!r.ok)return r;
    var c=r.clone();
    return caches.open(V).then(function(x){return x.put(e.request,c)}).catch(function(){}).then(function(){return r});
  });
  e.waitUntil(net.catch(function(){}));
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(saved){
    if(!saved)return net;
    var fresh=net.then(function(r){return r.ok?r:saved},function(){return saved});
    if(Date.now()<slowUntil)return saved;
    var t,late=new Promise(function(done){t=setTimeout(function(){slowUntil=Date.now()+30000;done(saved)},WAIT)});
    return Promise.race([fresh,late]).then(function(r){clearTimeout(t);return r});
  }));
});
