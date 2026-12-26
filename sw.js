// Garde l'app utilisable hors connexion. La page est rechargée depuis internet dès que possible.
const CACHE='conteur-e0fd79be',FILES=["./", "alegreya-400.woff2", "alegreya-500.woff2", "alegreya-700.woff2", "alegreya-800.woff2", "alegreya-sans-400.woff2", "alegreya-sans-500.woff2", "alegreya-sans-700.woff2", "alegreya-sans-800.woff2", "almendra-700.woff2", "grenze-gotisch-500.woff2", "grenze-gotisch-700.woff2", "pirata-one-400.woff2", "uncial-antiqua-400.woff2", "icone-180.png", "icone-192.png", "icone-512.png", "manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('conteur-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE);try{const a=new AbortController(),t=setTimeout(()=>a.abort(),4000),n=await fetch(r.url,{signal:a.signal,cache:'no-cache'});clearTimeout(t);if(n.ok)await c.put('./',n.clone());return n}catch{return(await c.match('./'))||Response.error()}})());return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r)))});
