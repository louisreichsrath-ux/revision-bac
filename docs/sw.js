const V = '3.5', N = 'revision-bac-' + V, F = ["manifest.webmanifest","icone.svg","icone-180.png","icone-512.png","polices/815f2b45c2.woff2","polices/77317e94e1.woff2","polices/487a8550a1.woff2","polices/9f5f3b1962.woff2","polices/b9085b897c.woff2","polices/76771e6a71.woff2","polices/102ae6b708.woff2","polices/8730283c5c.woff2","polices/7d9e68ba42.woff2","polices/6101c8766f.woff2","polices/b1cf4db6a2.woff2","polices/6f995d618f.woff2","polices/1d8774b5b0.woff2","polices/65fc66cab5.woff2","polices/2c9bf9d79d.woff2","polices/9b1f8c1694.woff2","polices/40d9e4e31b.woff2","polices/88350e88d3.woff2","polices/b244005083.woff2","polices/62b1d7a368.woff2","polices/0cc6297107.woff2","polices/13fc2282fc.woff2","polices/be5ebdc003.woff2","polices/1d12e7e1d0.woff2"], A = 'podcasts-bac', P = ["podcasts/h1-16wf2rt.mp3","podcasts/h10-1w15o7m.mp3","podcasts/h11-rn20ii.mp3","podcasts/h2-699iin.mp3","podcasts/h3-52a1ib.mp3","podcasts/h4-hpn00b.mp3","podcasts/h5-dxf1ji.mp3","podcasts/h6-8am3xa.mp3","podcasts/h7-114o00m.mp3","podcasts/h8-1e1s3f8.mp3","podcasts/h9-mtkp62.mp3","podcasts/m1-1hzkp3o.mp3","podcasts/m10-aqm27s.mp3","podcasts/m11-19yikjo.mp3","podcasts/m12-6jb369.mp3","podcasts/m13-1uti8ie.mp3","podcasts/m14-jd6gfb.mp3","podcasts/m15-ydv4v0.mp3","podcasts/m2-y8na4o.mp3","podcasts/m3-vlqlnv.mp3","podcasts/m4-148tcjd.mp3","podcasts/m5-1x0d0ts.mp3","podcasts/m6-pjs2nt.mp3","podcasts/m7-pdaik6.mp3","podcasts/m8-1v7196v.mp3","podcasts/m9-saw63d.mp3","podcasts/p1-ptc8q9.mp3","podcasts/p10-1wdwebc.mp3","podcasts/p11-x4ws18.mp3","podcasts/p12-1lkymwx.mp3","podcasts/p13-7ndau2.mp3","podcasts/p14-1qmxev1.mp3","podcasts/p15-7z7ex1.mp3","podcasts/p16-10x8a7y.mp3","podcasts/p17-kmpahh.mp3","podcasts/p18-rtqe4j.mp3","podcasts/p2-1yn92w1.mp3","podcasts/p3-10vhi8k.mp3","podcasts/p4-a5c5zj.mp3","podcasts/p5-kx89vx.mp3","podcasts/p6-3a9k3j.mp3","podcasts/p7-dgg8aj.mp3","podcasts/p8-1ce3k1h.mp3","podcasts/p9-1ww0k8e.mp3","podcasts/s1-15jabwj.mp3","podcasts/s10-1gt0pu5.mp3","podcasts/s11-yt6y3j.mp3","podcasts/s2-127hsuc.mp3","podcasts/s3-1352ppu.mp3","podcasts/s4-184ntmw.mp3","podcasts/s5-18wqxuk.mp3","podcasts/s6-3eaw9y.mp3","podcasts/s7-1v49ixc.mp3","podcasts/s8-z2042b.mp3","podcasts/s9-12f0hcm.mp3","podcasts/x1-1bh0o8m.mp3","podcasts/x10-17ocrxr.mp3","podcasts/x11-140hixq.mp3","podcasts/x2-1e9c7zd.mp3","podcasts/x3-13e340j.mp3","podcasts/x4-1bzvsg2.mp3","podcasts/x5-wzydvi.mp3","podcasts/x6-1e1884z.mp3","podcasts/x7-fbeb0w.mp3","podcasts/x8-mioxgq.mp3","podcasts/x9-jpfebj.mp3"];
// La page doit être celle de cette version : le site peut servir l’ancienne pendant quelques minutes
const page = async () => { for (const cache of ['default', 'reload']) { const r = await fetch('./', { cache }); if (r.ok && (await r.clone().text()).includes("VERSIONS = [\n  ['" + V + "'")) return r; } throw Error('page pas encore à jour'); };
self.addEventListener('install', e => e.waitUntil((async () => {
  const p = await page(), c = await caches.open(N);
  await Promise.all(F.map(async f => { const r = (f.startsWith('polices/') && await caches.match(f)) || await fetch(f, { cache: 'no-cache' }); if (!r.ok) throw Error(f); await c.put(f, r); }));
  await c.put('./', p); await self.skipWaiting(); // la page en dernier : sa présence veut dire que tout est là
})().catch(async x => { await caches.delete(N); throw x; })));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('revision-bac') && k !== N).map(k => caches.delete(k)))).then(async () => { if (await caches.has(A)) { const c = await caches.open(A); for (const q of await c.keys()) if (!P.some(f => q.url.endsWith('/' + f))) await c.delete(q); } await self.clients.claim(); }).catch(() => self.clients.claim())));
// Podcasts : lus pendant le téléchargement, rangés en entier, puis servis par morceaux (les lecteurs audio demandent des morceaux)
const enCours = {};
const son = async (q, e) => {
  const u = q.url.split('?')[0], c = await caches.open(A), m = /bytes=(\d+)-(\d*)/.exec(q.headers.get('range') || ''); let r = await c.match(u);
  if (!r && enCours[u]) { await enCours[u].catch(() => { }); r = await c.match(u); }
  if (!r) {
    const n = await fetch(u); if (!n.ok) return n; const copie = n.clone();
    const range = enCours[u] = c.put(u, copie).finally(() => { delete enCours[u]; }); e.waitUntil(range.catch(() => { }));
    const t = +n.headers.get('content-length'); if (!m) return n;
    if (+m[1] === 0 && !m[2] && t && !n.headers.get('content-encoding')) return new Response(n.body, { status: 206, headers: { 'content-type': 'audio/mpeg', 'accept-ranges': 'bytes', 'content-length': t, 'content-range': 'bytes 0-' + (t - 1) + '/' + t } });
    await range; r = await c.match(u);
  }
  if (!m) return r; const b = await r.blob(), a = +m[1], z = m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1;
  return a >= b.size ? new Response(null, { status: 416, headers: { 'content-range': 'bytes */' + b.size } }) : new Response(b.slice(a, z + 1), { status: 206, headers: { 'content-type': 'audio/mpeg', 'accept-ranges': 'bytes', 'content-length': z + 1 - a, 'content-range': 'bytes ' + a + '-' + z + '/' + b.size } });
};
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('version.json') || q.cache === 'reload' || q.cache === 'no-store') return;
  if (/\/podcasts\/[^/]+\.mp3$/.test(u.pathname)) return e.respondWith(son(q, e));
  e.respondWith((q.mode === 'navigate' ? caches.match('./') : caches.match(q, { ignoreSearch: true })).then(r => r || fetch(q)));
});
