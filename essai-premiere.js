// Rappel de première : tous les chapitres hors philosophie, affichage à 360 px, aucun effet sur les progrès
const { chromium } = require('playwright-core'), path = require('path'), fs = require('fs'), out = process.argv[2] || '/tmp/cap'; fs.mkdirSync(out, { recursive: true });
let ko = 0; const ok = (c, m) => { if (!c) { ko++; console.log('ÉCHEC', m); } };
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }), p = await (await b.newContext({ viewport: { width: 360, height: 800 } })).newPage(), err = []; p.on('pageerror', e => err.push(e.message));
  const F = path.join(out, 'essai-p.html'); fs.writeFileSync(F, fs.readFileSync(path.join(__dirname, 'revision-bac.html'), 'utf8').replace(/<script>\{\r?\n(?=[^]*$)/, '<script>\n').replace(/\n\}<\/script>(?![^]*<\/script>)/, '\n</script>'));
  await p.goto('file://' + F); await p.waitForTimeout(300); const go = r => p.evaluate(r => { location.hash = r; }, r).then(() => p.waitForTimeout(40)), av = await p.evaluate(() => JSON.stringify(S));
  const l = await p.evaluate(() => PRETS.filter(K => K.mat !== 'p').map(K => [K.slug, PREM[K.id].length]));
  for (const [s, n] of l) {
    await go(s + '-premiere'); ok(await p.locator('.rappel details').count() === n, 'nombre ' + s); ok(await p.locator('.rappel details[open]').count() === 0, 'replié ' + s); await p.click('[data-a=prtout]'); await p.waitForTimeout(20); ok(await p.locator('.rappel details[open]').count() === n, 'tout ouvrir ' + s);
    const x = await p.evaluate(() => { longues(); const c = document.querySelector('main').cloneNode(true); c.querySelectorAll('.katex,code,pre').forEach(e => e.remove()); return { k: document.querySelectorAll('.katex-error').length, w: document.documentElement.scrollWidth, raw: (/\$|\*\*|`|undefined|NaN|\[object|\\[a-z]/.exec(c.textContent) || [])[0], d: [...document.querySelectorAll('.rappel details')].filter(d => d.scrollWidth > d.clientWidth + 1).map(d => d.dataset.d) }; }); ok(!x.k && x.w <= 360 && !x.raw && !x.d.length, s + ' ' + JSON.stringify(x));
    if (/^(suites|algorithmes|derivation|trigo)$/.test(s)) await p.screenshot({ path: out + '/p-' + s + '.png', fullPage: true });
    await go(s); ok(await p.locator(`a[href="#${s}-premiere"]`).count() >= 1, 'lien ' + s);
  }
  await go('suites-premiere'); await p.screenshot({ path: out + '/p-replie.png' }); await p.locator('.rappel summary').nth(2).click(); ok(await p.locator('.rappel details[open]').count() === 1, 'une seule notion'); await go('suites'); await p.screenshot({ path: out + '/p-chapitre.png' });
  await go('premieres'); ok(await p.locator('main a.lien').count() === 15 && !/Philosophie/.test(await p.innerText('main')), 'liste'); await go('bonheur'); ok(await p.locator('a[href$=-premiere]').count() === 0, 'pas en philo');
  ok(await p.evaluate(() => JSON.stringify(S)) === av, 'aucune trace dans les progrès'); ok(await p.evaluate(() => trouve('rappel').length + trouve('al-kashi').length > 1), 'recherche');
  ok(!err.length, err.join(' | ')); await b.close(); console.log(ko ? ko + ' échec(s)' : l.length + ' rappels de première : tout passe'); process.exit(ko ? 1 : 0);
})();
