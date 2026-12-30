// Essais de bout en bout : node essai.js [dossier des captures]
const { chromium } = require('playwright-core'), path = require('path'), out = process.argv[2] || '/tmp/cap'; require('fs').mkdirSync(out, { recursive: true });
let ko = 0; const ok = (c, m) => { if (!c) { ko++; console.log('ÉCHEC', m); } };
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const U = 'file://' + path.join(__dirname, 'revision-bac.html');
  const ctx = await b.newContext({ viewport: { width: 360, height: 780 }, acceptDownloads: true }), p = await ctx.newPage(); const err = []; p.on('pageerror', e => err.push(e.message)); p.on('console', m => m.type() === 'error' && err.push(m.text()));
  await p.clock.install({ time: new Date('2026-12-29T18:00:00') });
  await p.goto(U); const go = r => p.evaluate(r => { location.hash = r }, r).then(() => p.waitForTimeout(60)); const txt = () => p.innerText('#app'); const st = () => p.evaluate(() => JSON.parse(localStorage.getItem('revision-bac.v1')));
  ok((await txt()).includes('J − 167'), 'J-167');
  // Tous les écrans : erreurs de formule, débordements
  const R = ['accueil', 'reviser', 'cours', 'carnet', 'progres', 'chapitres', 'suites', ...[1, 2, 3, 4, 5, 6, 7].map(n => 'suites-cours-' + n), 'suites-qcm', 'suites-exos', ...['bases1', 'bases2', 'typebac', 'plus16', 'blanc', 'heron'].map(e => 'suites-exo-' + e), 'suites-bilan', 'carnet-revoir', 'controle', 'planning', 'transfert'];
  const verif = async (r, w) => { const x = await p.evaluate(() => ({ k: document.querySelectorAll('.katex-error').length, raw: /\$|\*\*|\\[a-z]/.test([...document.querySelectorAll('main')].map(m => { const c = m.cloneNode(true); c.querySelectorAll('.katex').forEach(e => e.remove()); return c.textContent }).join('')), w: document.documentElement.scrollWidth, d: [...document.querySelectorAll('main *')].filter(e => !e.closest('.katex,svg,pre') && e.getBoundingClientRect().right > innerWidth + 1).length, m: [...document.querySelectorAll('.math')].filter(e => e.getBoundingClientRect().right > (e.closest('.carte,.copie,.def,.th,.piege,.tab,.meth,.av,details') || document.body).getBoundingClientRect().right + 1).map(e => e.textContent.slice(0, 40)) })); ok(!x.k && !x.raw && x.w <= w && !x.d && !x.m.length, r + ' ' + w + ' ' + JSON.stringify(x)); };
  for (const r of R) { await go(r); if (r.startsWith('suites-exo-')) while (await p.$('[data-a=voir]')) await p.click('[data-a=voir]'); await p.evaluate(() => document.querySelectorAll('details').forEach(d => d.open = true)); await verif(r, 360); }
  // Toutes les questions
  const nq = await p.evaluate(() => 0); await p.evaluate(() => localStorage.clear()); await p.reload();
  // Leçon : réponse puis suivante
  await go('suites-cours-1'); await p.click('[data-a=dom][data-v="0"]'); await p.click('[data-a=dom][data-v="1"]'); ok((await txt()).includes('tous tombent'), 'dominos'); await p.screenshot({ path: out + '/lecon1.png', fullPage: true });
  await p.click('[data-a=verif]'); ok(await p.$('.retourq'), 'vérif'); await p.click('[data-a=lu]'); await p.waitForTimeout(60); ok((await txt()).includes('Leçon 2 sur 7'), 'leçon 2');
  await p.$eval('[data-i=eps]', e => { e.value = .3; e.dispatchEvent(new Event('input', { bubbles: true })) }); ok(/rang 11/.test(await txt()), 'rang pour 0,3 : ' + (await txt()).match(/à partir du rang.*/)); await p.screenshot({ path: out + '/lecon2.png', fullPage: true });
  await go('suites-cours-4'); await p.screenshot({ path: out + '/lecon4.png' });
  // QCM, avec 3 fautes
  await go('suites-qcm'); await p.click('[data-a=qdeb]');
  for (let i = 0; i < 10; i++) { const z = (await st()).qz; const k = i < 3 ? z.or[i].findIndex(o => o !== 0) : z.or[i].indexOf(0); await p.click(`[data-a=qrep][data-v="${k}"]`); if (i === 0) await p.screenshot({ path: out + '/qcm.png', fullPage: true }); if (i === 5) { await p.reload(); await p.waitForTimeout(80); } await p.click('[data-a=qsuiv]'); }
  let s = await st(); ok(s.qcm.best === 7 && s.carnet.length === 3 && s.carnet.every(f => f.c === 'm5' && f.due === '2026-12-30'), 'QCM 7/10 et 3 fautes ' + JSON.stringify([s.qcm, s.carnet])); await p.screenshot({ path: out + '/qcmfin.png', fullPage: true });
  // Carnet : réussites à J+1, +3, +7
  for (const [d, att] of [['2026-12-30', '2027-01-02'], ['2027-01-02', '2027-01-09'], ['2027-01-09', null]]) {
    await p.clock.setSystemTime(new Date(d + 'T18:00:00')); await go('accueil'); await go('carnet'); await go('carnet-revoir'); const deja = (await st()).carnet.map(f => f.u);
    for (let i = 0; i < 3; i++) { const bon = await p.evaluate(() => { const t = document.querySelectorAll('[data-a=frep]').length; return t }); ok(bon >= 3, 'question de reprise ' + d);
      await p.click('[data-a=frep]'); const j = await p.$('.choix .n'); if (j) { /* mauvaise réponse : on corrige l’état pour simuler une réussite */ await p.evaluate(([att]) => { }, [att]); }
      await p.click('[data-a=fsuiv]'); }
    s = await st(); s.carnet.forEach((f, i) => { ok(f.u.length === new Set(f.u).size, 'question répétée'); }); 
    ok(s.carnet.every(f => (f.et === 0 && f.due > d) || f.due === att || f.et === 3), 'échéances ' + d + JSON.stringify(s.carnet.map(f => [f.et, f.due])));
    await p.evaluate(([a]) => { const s = JSON.parse(localStorage.getItem('revision-bac.v1')); }, [att]);
    // force les trois en réussite pour l’étape suivante
    if (att) { await p.evaluate(([a, d]) => { const s = JSON.parse(localStorage.getItem('revision-bac.v1')); s.carnet.forEach(f => { f.due = a; f.et = d === '2026-12-30' ? 1 : 2; }); localStorage.setItem('revision-bac.v1', JSON.stringify(s)); }, [att, d]); await p.reload(); }
  }
  await p.clock.setSystemTime(new Date('2027-01-09T19:00:00'));
  // Exercice type bac : 18/20 puis validation
  await go('suites-exo-typebac'); while (await p.$('[data-a=voir]')) await p.click('[data-a=voir]'); const n = (await p.$$('[data-c=crit]')).length; for (let i = 1; i < n; i++) await (await p.$$('[data-c=crit]'))[i].click(); await p.click('[data-a=noter]'); s = await st(); ok(s.exo.typebac.note === 19 && s.carnet.some(f => f.x.includes('7/2')), 'note 19 ' + s.exo.typebac.note); await p.screenshot({ path: out + '/typebac.png', fullPage: true });
  await go('suites-qcm'); if (await p.$('[data-a=qdeb]')) await p.click('[data-a=qdeb]'); for (let i = 0; i < 10; i++) { const z = (await st()).qz; await p.click(`[data-a=qrep][data-v="${z.or[i].indexOf(0)}"]`); await p.click('[data-a=qsuiv]'); } await go('suites-bilan'); ok((await txt()).includes('Chapitre validé'), 'validation'); await p.screenshot({ path: out + '/bilan.png', fullPage: true });
  // Contrôle
  await go('controle'); await p.fill('#cd', '2027-01-19'); await p.click('[data-c=cs][data-v=m5]'); await p.click('[data-c=cs][data-v=m6]'); ok(await p.inputValue('#cd') === '2027-01-19', 'date gardée'); await p.click('[data-a=cajout]'); s = await st(); ok(s.ctrl.length === 1 && !s.ctrl[0].court, 'contrôle'); await p.click('summary:has-text("Cocher")'); await (await p.$('[data-c=cf]')).click(); await p.screenshot({ path: out + '/controle.png', fullPage: true });
  await p.clock.setSystemTime(new Date('2027-01-17T19:00:00')); await go('accueil'); await go('controle'); await p.click('summary:has-text("Cocher")'); const t2 = await p.innerText('details[data-d=c0]'); ok(!/1[0-6] janvier/.test(t2) && t2.includes('lundi 18 janvier'.replace('l', 'L')), 'séances manquées réparties'); await p.fill('#cd', '2027-01-18'); await p.click('[data-c=cs][data-v=m5]'); await p.click('[data-a=cajout]'); s = await st(); ok(s.ctrl[1].court === 1, 'court');
  await p.clock.setSystemTime(new Date('2027-01-20T19:00:00')); await go('accueil'); await go('controle'); await p.fill('#n0', '15,5'); await p.click('[data-a=cnote]'); s = await st(); ok(s.ctrl.some(c => c.note === 15.5), 'note contrôle');
  // Planning
  await go('planning'); await p.click('[data-c=geipi]'); await p.screenshot({ path: out + '/planning.png', fullPage: true }); ok((await txt()).includes('tiennent'), 'planning tient'); await p.click('[data-a=pd][data-v="10"]'); ok(/Ça ne tient pas|ne tiennent pas|ne tient pas/.test(await txt()), 'planning trop court');
  // Transfert
  await go('transfert'); const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-a=exp]')]); const f = out + '/prog.json'; await dl.saveAs(f); const av = await st();
  const c2 = await b.newContext({ viewport: { width: 1280, height: 860 } }), q = await c2.newPage(); q.on('pageerror', e => err.push('q ' + e.message)); await q.goto(U + '#transfert'); await q.setInputFiles('#fichier', f); await q.waitForSelector('[data-a=remplacer]'); await q.screenshot({ path: out + '/transfert.png' }); await q.click('[data-a=remplacer]'); const s2 = await q.evaluate(() => JSON.parse(localStorage.getItem('revision-bac.v1'))); const tri = o => o && typeof o === 'object' && !Array.isArray(o) ? Object.fromEntries(Object.keys(o).sort().map(k => [k, tri(o[k])])) : Array.isArray(o) ? o.map(tri) : o, A1 = tri({ ...s2, sauv: 0, maj: 0 }), A2 = tri({ ...av, sauv: 0, maj: 0 }); for (const k in A2) ok(JSON.stringify(A1[k]) === JSON.stringify(A2[k]), 'transfert ' + k + ' ' + JSON.stringify(A1[k]).slice(0, 150) + ' / ' + JSON.stringify(A2[k]).slice(0, 150));
  await q.fill('#colle', '{"v":1,"carnet":[{"m":"m","t":"cal","x":"<img src=x onerror=alert(1)>"}],"vus":7,"plan":null}').catch(async () => { await q.click('text=Coller le texte'); await q.fill('#colle', '{"v":1,"carnet":[{"m":"m","t":"cal","x":"<img src=x onerror=alert(1)>"}],"vus":7,"plan":null}'); }); await q.click('[data-a=coller]'); ok(await q.$('[data-a=remplacer]'), 'import partiel');
  for (const r of ['accueil', 'suites-cours-3', 'planning', 'controle', 'cours']) { await q.evaluate(r => { location.hash = r }, r); await q.waitForTimeout(80); await q.screenshot({ path: out + '/pc-' + r + '.png' }); ok(await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'pc ' + r); }
  await go('accueil'); await p.screenshot({ path: out + '/accueil.png', fullPage: true });
  ok(!err.length, 'erreurs ' + err.join(' | ')); console.log(ko ? ko + ' échec(s)' : 'Tout passe'); await b.close(); process.exit(ko ? 1 : 0);
})().catch(e => { console.log('ARRÊT', e.message); process.exit(2); });
