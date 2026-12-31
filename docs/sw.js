const V = '3.3', N = 'revision-bac-' + V, F = ["manifest.webmanifest","icone.svg","icone-180.png","icone-512.png","polices/815f2b45c2.woff2","polices/77317e94e1.woff2","polices/487a8550a1.woff2","polices/9f5f3b1962.woff2","polices/b9085b897c.woff2","polices/76771e6a71.woff2","polices/102ae6b708.woff2","polices/8730283c5c.woff2","polices/7d9e68ba42.woff2","polices/6101c8766f.woff2","polices/b1cf4db6a2.woff2","polices/6f995d618f.woff2","polices/1d8774b5b0.woff2","polices/65fc66cab5.woff2","polices/2c9bf9d79d.woff2","polices/9b1f8c1694.woff2","polices/40d9e4e31b.woff2","polices/88350e88d3.woff2","polices/b244005083.woff2","polices/62b1d7a368.woff2","polices/0cc6297107.woff2","polices/13fc2282fc.woff2","polices/be5ebdc003.woff2","polices/1d12e7e1d0.woff2"];
// La page doit être celle de cette version : le site peut servir l’ancienne pendant quelques minutes
const page = async () => { for (const cache of ['default', 'reload']) { const r = await fetch('./', { cache }); if (r.ok && (await r.clone().text()).includes("VERSIONS = [\n  ['" + V + "'")) return r; } throw Error('page pas encore à jour'); };
self.addEventListener('install', e => e.waitUntil((async () => {
  const p = await page(), c = await caches.open(N);
  await Promise.all(F.map(async f => { const r = (f.startsWith('polices/') && await caches.match(f)) || await fetch(f, { cache: 'no-cache' }); if (!r.ok) throw Error(f); await c.put(f, r); }));
  await c.put('./', p); await self.skipWaiting(); // la page en dernier : sa présence veut dire que tout est là
})().catch(async x => { await caches.delete(N); throw x; })));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('revision-bac') && k !== N).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('version.json') || q.cache === 'reload' || q.cache === 'no-store') return;
  e.respondWith((q.mode === 'navigate' ? caches.match('./') : caches.match(q, { ignoreSearch: true })).then(r => r || fetch(q)));
});
