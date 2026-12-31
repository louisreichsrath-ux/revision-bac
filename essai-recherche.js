// Accueil, rubriques par intention, recherche, fiche de la veille (une page A4 pour chaque chapitre)
const { chromium } = require('playwright-core'), path = require('path'), fs = require('fs'), out = process.argv[2] || '/tmp/cap'; fs.mkdirSync(out, { recursive: true });
let ko = 0; const ok = (c, m) => { if (!c) { ko++; console.log('ÉCHEC', m); } };
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }), p = await (await b.newContext({ viewport: { width: 360, height: 800 } })).newPage(), err = []; p.on('pageerror', e => err.push(e.message));
  const F = path.join(out, 'essai-r.html'); fs.writeFileSync(F, fs.readFileSync(path.join(__dirname, 'revision-bac.html'), 'utf8').replace(/<script>\{\r?\n(?=[^]*$)/, '<script>\n').replace(/\n\}<\/script>(?![^]*<\/script>)/, '\n</script>'));
  await p.goto('file://' + F); await p.waitForTimeout(300); const go = r => p.evaluate(r => { location.hash = r; }, r).then(() => p.waitForTimeout(40)), txt = () => p.innerText('#app');
  const sain = async n => { const x = await p.evaluate(() => ({ k: document.querySelectorAll('main .katex-error').length, w: document.documentElement.scrollWidth, raw: (/\$|\*\*|undefined|NaN|\[object/.exec([...document.querySelectorAll('main')].map(m => { const c = m.cloneNode(true); c.querySelectorAll('.katex,style').forEach(e => e.remove()); return c.textContent; }).join(' ')) || [])[0] })); ok(!x.k && !x.raw && x.w <= 360, n + ' ' + JSON.stringify(x)); };
  // accueil : trois actions au plus, tout le reste dans « M’organiser »
  const n3 = () => p.evaluate(() => [...document.querySelectorAll('main section')].find(s => /^Aujourd/.test(s.textContent)).querySelectorAll('a.lien').length);
  await go('accueil'); await sain('accueil'); ok(await n3() >= 2 && await n3() <= 4, 'actions'); await p.screenshot({ path: out + '/r-accueil.png', fullPage: true });
  await go('organiser'); await sain('organiser'); ok(/Mes matières/.test(await txt()) && /emploi du temps/i.test(await txt()) && /Échéances/.test(await txt()), 'organiser complet'); await p.screenshot({ path: out + '/r-organiser.png', fullPage: true });
  await p.evaluate(() => { const K = PRETS[0]; S.ctrl.push({ m: K.mat, d: plus(jour(), 1), ch: [K.id], f: {}, court: 0 }); }); await go('accueil'); ok(/Fiche de la veille/.test(await txt()), 'veille de contrôle ' + (await txt()).slice(0, 300)); ok(await n3() <= 4, 'actions avec contrôle'); await p.screenshot({ path: out + '/r-accueil2.png', fullPage: true }); await p.evaluate(() => { S.ctrl = []; });
  await go('reviser'); await sain('reviser'); for (const g of ['Apprendre', 'S’entraîner', 'Se tester']) ok((await txt()).includes(g), g); await p.screenshot({ path: out + '/r-reviser.png', fullPage: true });
  ok(await p.evaluate(() => { const bad = GROUPES.flatMap(g => g[2]).filter(o => !ICOT[o[3] || o[0]] && !ICO[o[3] || o[0]]); return bad.length === 0; }), 'icônes');
  // recherche
  const RE = [['conjugue', /onjugu/, 'complexe'], ['intégration par parties', /par parties/i], ['TVI', /valeurs intermédiaires/i], ['kant', /Kant/], ['newton', /Newton/], ['emploi du temps', /emploi du temps/i], ['Bezout', /Bézout/i], ['ds', /DS type/], ['derivees', /ériv/], ['mode sombre', /./, 0], ['note du bac', /note du bac/], ['logarithme', /ogarithme/], ['graphcet', /./, 0], ['suites géométriques', /géométrique|suite/i]];
  for (const [q, re] of RE) { const r = await p.evaluate(q => trouve(q).slice(0, 4).map(o => o.k + ':' + o.t), q); if (process.env.V) console.log(q, r); if (re.source !== '.') ok(r.length && r.some(x => re.test(x)), 'recherche ' + q + ' ' + r); }
  await p.keyboard.press('Control+k'); await p.waitForTimeout(80); ok(await p.evaluate(() => document.activeElement.id === 'rq'), 'Ctrl+K et curseur'); await sain('recherche');
  await p.keyboard.type('continuité'); ok(await p.locator('#rres a.lien').count() > 1, 'résultats en direct'); await sain('résultats'); await p.screenshot({ path: out + '/r-recherche.png' });
  await p.fill('#rq', 'zzzz<b>'); ok(/Rien pour «\s*zzzz<b>\s*»/.test(await txt()), 'rien trouvé ' + JSON.stringify((await txt()).slice(80, 260))); await p.fill('#rq', 'kant'); await p.press('#rq', 'Enter'); await p.waitForTimeout(50); ok(!/recherche/.test(p.url()), 'Entrée ouvre'); await go('recherche'); ok(await p.inputValue('#rq') === 'kant', 'mots gardés');
  const morts = await p.evaluate(() => { const r = [...new Set(indexR().map(o => o.r))], ti = []; for (const x of r) { location.hash = x; ecran(); } return r.length; }); ok(morts > 150, 'index ' + morts);
  const vide = []; for (const r of await p.evaluate(() => [...new Set(indexR().filter(o => o.k !== 'Leçon').map(o => o.r))].filter((_, i) => i % 5 === 0))) { await go(r); if (/^(Bonjour|Terminale)/.test(await p.innerText('h1')) && r !== 'accueil') vide.push(r); } ok(!vide.length, 'adresses mortes ' + vide);
  const ms = await p.evaluate(() => { RIDX = null; const a = performance.now(); trouve('suite'); const c = performance.now(); trouve('loi binomiale'); return [c - a, performance.now() - c]; }); ok(ms[1] < 100, 'lenteur ' + ms);
  // fiche de la veille : une seule page pour chaque chapitre, toutes les définitions quand elles tiennent
  await go('veilles'); await sain('veilles'); const bilan = [];
  for (const K of await p.evaluate(() => PRETS.map(K => ({ s: K.slug, m: K.mat, id: K.id })))) {
    await go(K.s + '-veille'); await sain(K.s); const pdf = await p.pdf({ preferCSSPageSize: true, printBackground: true }), n = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length, c = await p.evaluate(id => { const c = composeV(chap(id) ? CH[id] : 0, []); return [c.t, c.n, c.p || 0, c.l.length]; }, K.id); bilan.push([K.s, n, ...c]); ok(n === 1, 'pages ' + K.s + ' ' + n);
    if (/continuite|complexes$|bonheur|mecanique|suites$/.test(K.s)) fs.writeFileSync(out + '/veille-' + K.s + '.pdf', pdf);
  }
  if (process.env.V) console.log(bilan.map(x => x.join(' ')).join('\n'), ms);
  const L = bilan.find(x => x[3]); if (L) { await go(L[0] + '-veille'); await p.evaluate(() => { document.querySelector('.veille details').open = true; }); await p.locator('[data-c=vles]').first().uncheck(); await p.waitForTimeout(50); ok(await p.locator('.a4 h3', { hasText: /^1\./ }).count() === 0, 'leçon retirée'); ok(await p.locator('[data-c=vles]').first().isVisible(), 'choix resté ouvert'); }
  await go('continuite-veille'); await p.screenshot({ path: out + '/r-veille.png', fullPage: true }); await p.evaluate(() => { S.reg.t = 'sombre'; document.documentElement.dataset.t = 'sombre'; }).catch(() => {}); fs.writeFileSync(out + '/veille-sombre.pdf', await p.pdf({ preferCSSPageSize: true, printBackground: true }));
  ok(!err.length, err.join(' | ')); await b.close(); console.log(ko ? ko + ' échec(s)' : 'Accueil, recherche et fiches de la veille : tout passe'); process.exit(ko ? 1 : 0);
})();
