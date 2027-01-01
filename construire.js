// Assemble l’appli en un seul fichier HTML, utilisable hors connexion : node construire.js
const fs = require('fs'), path = require('path'), ici = __dirname, L = (...p) => fs.readFileSync(path.join(ici, ...p), 'utf8'), b64 = (...p) => fs.readFileSync(path.join(ici, 'node_modules', ...p)).toString('base64');
const kcss = L('node_modules/katex/dist/katex.min.css').replace(/src:url\(fonts\/([\w-]+)\.woff2\)[^;}]*/g, (_, f) => `src:url(data:font/woff2;base64,${b64('katex/dist/fonts', f + '.woff2')}) format("woff2")`);
const police = (nom, pkg, g) => ['latin', 'latin-ext'].filter(s => s === 'latin').map(s => `@font-face{font-family:'${nom}';font-weight:${g};font-display:swap;src:url(data:font/woff2;base64,${b64('@fontsource', pkg, 'files', `${pkg}-${s}-${g}-normal.woff2`)}) format("woff2")}`).join('');
const js = ['contenu/versions', 'contenu/programme', 'contenu/suites-cours', 'contenu/suites-questions', 'contenu/suites-exercices', 'contenu/chapitres', 'contenu/reperes', 'contenu/videos', ...fs.readdirSync(path.join(ici, 'src/contenu')).filter(f => f.startsWith('chap-')).sort().map(f => 'contenu/' + f.slice(0, -3)), ...['maths', 'expertes', 'sciences', 'philo'].map(f => 'contenu/ds-' + f).filter(f => fs.existsSync(path.join(ici, 'src', f + '.js'))), 'contenu/ex-maths', 'contenu/concours', 'contenu/defis', 'contenu/blancs', 'contenu/grandoral', 'contenu/echeances', 'contenu/demos', 'contenu/premiere', 'parle', 'outils', 'ecole', 'modeles', 'modeles-si', 'calcul', 'bac', 'verif', 'demos', 'premiere', 'recherche', 'veille', 'visite', 'app'].map(f => L('src', f + '.js')).join('\n').replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»'); // guillemets insécables
// Une source définie deux fois sous le même nom fausserait la citation d’un autre chapitre
{ const vu = {}; for (const m of js.matchAll(/(?:^|[\s{])(?:SRC\.)?(prog[a-z]+)(?::| =) \[/g)) { if (vu[m[1]]) throw Error('source en double : ' + m[1]); vu[m[1]] = 1; } }
// Podcasts enregistrés : fabriqués par outils-voix/, un fichier par chapitre. Le nom suit le texte lu
const PODS = fs.existsSync(path.join(ici, 'podcasts.json')) ? JSON.parse(L('podcasts.json')) : {}, PODF = Object.entries(PODS).map(([k, x]) => `podcasts/${k}-${x.h}.mp3`);
const M = { KATEXCSS: kcss, POLICES: police('IBM Plex Sans', 'ibm-plex-sans', 400) + police('IBM Plex Sans', 'ibm-plex-sans', 600) + police('IBM Plex Sans', 'ibm-plex-sans', 700) + police('IBM Plex Sans Condensed', 'ibm-plex-sans-condensed', 600), STYLE: L('src/style.css'), KATEX: L('node_modules/katex/dist/katex.min.js'), APPLI: 'const PODS = ' + JSON.stringify(PODS) + ';\n' + js };
const html = L('src/index.html').replace(/\/\*(KATEXCSS|POLICES|STYLE|KATEX|APPLI)\*\//g, (_, k) => M[k].replace(/<\/script/gi, '<\\/script'));
fs.writeFileSync(path.join(ici, 'revision-bac.html'), html); console.log('revision-bac.html', Math.round(html.length / 1024) + ' Ko');
// Version web : mêmes contenus, plus l’installation sur l’écran d’accueil et le mode hors connexion
const S = path.join(ici, 'docs'); fs.mkdirSync(S, { recursive: true });
// Polices à part : la page s’affiche avant leur arrivée. Le nom suit le contenu, donc une police inchangée n’est pas téléchargée deux fois
fs.rmSync(path.join(S, 'polices'), { recursive: true, force: true }); fs.mkdirSync(path.join(S, 'polices'));
const POL = [], web = html.replace(/url\(data:font\/woff2;base64,([A-Za-z0-9+/=]+)\)/g, (_, d) => { const f = 'polices/' + require('crypto').createHash('sha1').update(d).digest('hex').slice(0, 10) + '.woff2'; if (!POL.includes(f)) { POL.push(f); fs.writeFileSync(path.join(S, f), Buffer.from(d, 'base64')); } return `url(${f})`; });
fs.writeFileSync(path.join(S, 'index.html'), web.replace('</title>', '</title>\n<meta name="robots" content="noindex">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icone.svg">\n<link rel="apple-touch-icon" href="icone-180.png">').replace(/<\/body>(?![\s\S]*<\/body>)/, "<script>if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));</script>\n</body>"));
fs.writeFileSync(path.join(S, 'manifest.webmanifest'), JSON.stringify({ name: 'Révision Bac', short_name: 'Révision Bac', lang: 'fr', start_url: './', scope: './', display: 'standalone', background_color: '#EDF1F2', theme_color: '#10242E', icons: [180, 512].map(t => ({ src: `icone-${t}.png`, sizes: `${t}x${t}`, type: 'image/png' })) }, null, 1));
fs.writeFileSync(path.join(S, 'icone.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#10242E"/><path d="M104 392h304" stroke="#fff" stroke-width="14"/><g fill="#8DB9E2"><circle cx="128" cy="330" r="26"/><circle cx="214" cy="238" r="26"/><circle cx="300" cy="184" r="26"/></g><circle cx="386" cy="156" r="30" fill="#fff"/></svg>');
fs.writeFileSync(path.join(S, '.nojekyll'), '');
const [v, d, n] = new Function(L('src/contenu/versions.js') + ';return VERSIONS[0]')();
fs.writeFileSync(path.join(S, 'version.json'), JSON.stringify({ v, d, n }));
// Copie locale d’abord : l’appli s’ouvre sans attendre le réseau. Une nouvelle version se range à part, en entier, puis sert à l’ouverture suivante
fs.writeFileSync(path.join(S, 'sw.js'), `const V = '${v}', N = 'revision-bac-' + V, F = ${JSON.stringify(['manifest.webmanifest', 'icone.svg', 'icone-180.png', 'icone-512.png', ...POL])}, A = 'podcasts-bac', P = ${JSON.stringify(PODF)};
// La page doit être celle de cette version : le site peut servir l’ancienne pendant quelques minutes
const page = async () => { for (const cache of ['default', 'reload']) { const r = await fetch('./', { cache }); if (r.ok && (await r.clone().text()).includes("VERSIONS = [\\n  ['" + V + "'")) return r; } throw Error('page pas encore à jour'); };
self.addEventListener('install', e => e.waitUntil((async () => {
  const p = await page(), c = await caches.open(N);
  await Promise.all(F.map(async f => { const r = (f.startsWith('polices/') && await caches.match(f)) || await fetch(f, { cache: 'no-cache' }); if (!r.ok) throw Error(f); await c.put(f, r); }));
  await c.put('./', p); await self.skipWaiting(); // la page en dernier : sa présence veut dire que tout est là
})().catch(async x => { await caches.delete(N); throw x; })));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('revision-bac') && k !== N).map(k => caches.delete(k)))).then(async () => { if (await caches.has(A)) { const c = await caches.open(A); for (const q of await c.keys()) if (!P.some(f => q.url.endsWith('/' + f))) await c.delete(q); } await self.clients.claim(); }).catch(() => self.clients.claim())));
// Podcasts : lus pendant le téléchargement, rangés en entier, puis servis par morceaux (les lecteurs audio demandent des morceaux)
const enCours = {};
const son = async (q, e) => {
  const u = q.url.split('?')[0], c = await caches.open(A), m = /bytes=(\\d+)-(\\d*)/.exec(q.headers.get('range') || ''); let r = await c.match(u);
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
  if (/\\/podcasts\\/[^/]+\\.mp3$/.test(u.pathname)) return e.respondWith(son(q, e));
  e.respondWith((q.mode === 'navigate' ? caches.match('./') : caches.match(q, { ignoreSearch: true })).then(r => r || fetch(q)));
});
`);
