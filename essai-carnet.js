// Une faute réellement réussie trois fois de suite : J+1, +3, +7, puis corrigée. Et capture de l’exercice à taille réelle.
const { chromium } = require('playwright-core'); (async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }), p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage(), K = 'revision-bac.v1';
  await p.clock.install({ time: new Date('2026-12-29T23:30:00') }); await p.goto('file://' + __dirname + '/revision-bac.html#carnet'); await p.waitForTimeout(80);
  await p.selectOption('#ft', 'hyp'); await p.fill('#fx', 'Oublié « majorée »'); await p.click('[data-a=fajout]');
  const st = () => p.evaluate(K => JSON.parse(localStorage.getItem(K)), K); let r = [(await st()).carnet[0].due];
  for (const d of ['2026-12-30', '2027-01-02', '2027-01-09']) { await p.clock.setSystemTime(new Date(d + 'T08:00:00')); const snap = await p.evaluate(K => localStorage.getItem(K), K);
    for (let k = 0; k < 60; k++) { await p.evaluate(([K, s]) => { localStorage.setItem(K, s); location.hash = 'carnet-revoir' }, [K, snap]); await p.reload(); await p.waitForTimeout(30); await p.click('[data-a=frep]'); if (!await p.$('.choix .n')) break; } const f = (await st()).carnet[0]; r.push([f.et, f.due, f.u.length]); }
  console.log(JSON.stringify(r)); await p.evaluate(() => { location.hash = 'suites-exo-typebac' }); await p.waitForTimeout(80); await (await p.$$('[data-a=voir]'))[5].click(); await p.screenshot({ path: '/tmp/cap/exo1.png' }); await p.locator('.copie').first().scrollIntoViewIfNeeded(); await p.evaluate(() => document.querySelector('.copie').scrollIntoView()); await p.screenshot({ path: '/tmp/cap/exo2.png' });
  await p.setViewportSize({ width: 1280, height: 860 }); await p.evaluate(() => { location.hash = 'suites-cours-3' }); await p.waitForTimeout(80); await p.screenshot({ path: '/tmp/cap/pc-lecon3.png', fullPage: true }); await b.close(); })();
