/* Service worker — App RGO HJ. Aumente VERSION a cada atualização publicada. */
const VERSION = 'rgo-hj-v1.9.6';
const SHELL = ['./','index.html','app.js','data.js','voice.js','v13.js','datefield.js','tev.js','gineco.js','img/popq/pelve-sagital-blausen.jpg','img/popq/pelve-sagital-histerectomia.jpg','tabelas-data.js','tabelas.js','avaliacao-config.js','avaliacao.js','manifest.json','fonts/inter.woff2','fonts/outfit.woff2','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/icon-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // rede primeiro, sempre conferindo com o servidor (ignora o cache de 10 min do GitHub); sem internet, usa o cache
  e.respondWith(fetch(e.request.url, {cache: 'no-cache'}).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
