var V='wg321-1.0.202612270835-hub1230-td1230-gp1230-tp1230-srch1231';
var VER='1.0.202612270835-hub1230-td1230-gp1230-tp1230-srch1231';
var CORE=['./','index.html','spk.css','tts321.js','bgm321.js','data/countries.json','data/map.json','data/text.json','data/places.json','data/holymap.json','data/journeys.json','manifest.json','icon-192.png','img/cover-tc.jpg'];
function NK(u){var p=u.pathname,m;if(p.slice(-1)==='/')p+='index.html';m=p.match(/\/(sc|en)\/index\.html$/);if(m)return m[1]+'/index.html';return 'index.html'}
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(CORE.map(function(u){return fetch(new Request(u,{cache:'reload'})).then(function(r){if(r&&r.ok)return c.put(u,r)}).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V&&k.indexOf('wg321-')===0}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}).then(function(){return self.clients.matchAll({type:'window',includeUncontrolled:true})}).then(function(cs){cs.forEach(function(c){try{c.postMessage({t:'sw-updated',v:VER})}catch(x){}})}))});
self.addEventListener('message',function(e){if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',function(e){
 var r=e.request;if(r.method!=='GET')return;
 var u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.headers.get('range')||/\.(mp3|m4a|mp4|webm|wav)$/i.test(u.pathname))return;
 if(/version\.json$/.test(u.pathname)){e.respondWith(fetch(r,{cache:'no-store'}).catch(function(){return new Response('{}',{headers:{'Content-Type':'application/json'}})}));return}
 var fresh=r.mode==='navigate'||/\.(html|js|json|css)$/i.test(u.pathname)||u.pathname.slice(-1)==='/';
 if(fresh){
  e.respondWith(fetch(r,{cache:'no-cache'}).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r.mode==='navigate'?NK(u):r,cp)})}return res}).catch(function(){return caches.open(V).then(function(c){return c.match(r.mode==='navigate'?NK(u):r,{ignoreSearch:true}).then(function(h){return h||c.match('index.html')})})}));
  return;
 }
 e.respondWith(caches.open(V).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(hit){return hit||fetch(r).then(function(res){if(res&&res.ok)c.put(r,res.clone());return res})})}));
});
