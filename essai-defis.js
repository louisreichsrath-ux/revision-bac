// Challenges, bacs blancs et cours personnels : écrans sur téléphone, ouverture, notes, reprise, dépôt, relecture
const { chromium } = require('playwright-core'), path = require('path'), fs = require('fs'), out = process.argv[2] || '/tmp/cap'; fs.mkdirSync(out, { recursive: true });
let ko = 0; const ok = (c, m) => { if (!c) { ko++; console.log('ÉCHEC', m); } };
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }), p = await (await b.newContext({ viewport: { width: 360, height: 780 } })).newPage(), err = []; p.on('pageerror', e => err.push(e.message));
  const F = path.join(out, 'essai-d.html'); fs.writeFileSync(F, fs.readFileSync(path.join(__dirname, 'revision-bac.html'), 'utf8').replace(/<script>\{\r?\n(?=[^]*$)/, '<script>\n').replace(/\n\}<\/script>(?![^]*<\/script>)/, '\n</script>'));
  await p.goto('file://' + F); const go = r => p.evaluate(r => { location.hash = r }, r).then(() => p.waitForTimeout(40)), txt = () => p.innerText('body');
  const corrige = async () => { while (await p.$('[data-a=pvoir]')) await p.click('[data-a=pvoir]'); };
  const coche = async d => { const n = await p.$$eval('[data-c=pcrit]', l => l.length); for (let i = d; i < n; i++) await (await p.$$('[data-c=pcrit]'))[i].click(); await p.click('[data-a=pnoter]'); };
  const voir = async r => {
    await p.evaluate(() => document.querySelectorAll('details').forEach(d => d.open = true));
    const x = await p.evaluate(() => ({ k: document.querySelectorAll('.katex-error').length, mort: [...document.querySelectorAll('main a[href^="#"]')].map(a => a.getAttribute('href').slice(1)).filter(h => { const o = location.hash; history.replaceState(null, '', '#' + h); const e = ecran()[1] === V.accueil; history.replaceState(null, '', o); return e && h !== 'accueil'; }), raw: /\$|\*\*|\\[a-z]|undefined|NaN/.test([...document.querySelectorAll('main,header')].map(m => { const c = m.cloneNode(true); c.querySelectorAll('.katex,pre,code').forEach(e => e.replaceWith('')); return c.textContent }).join('')), w: document.documentElement.scrollWidth, m: [...document.querySelectorAll('.math')].filter(e => e.getBoundingClientRect().right > (e.closest('.carte,.copie,details,.retourq') || document.body).getBoundingClientRect().right + 1).map(e => e.textContent.slice(0, 60)) }));
    ok(!x.k && !x.raw && !x.mort.length && x.w <= 360 && !x.m.length, r + ' ' + JSON.stringify(x));
  };
  const L = await p.evaluate(() => [...DEFIS, ...BLANCS].map(e => ({ id: e.id, r: adr(e), max: totalMax(e), h: e.q.reduce((s, q) => s + (Array.isArray(q.h) ? q.h.length : 1), 0) })));
  for (const r of ['challenges', 'blancs', 'mes-cours', 'reviser', 'cours', 'planning', 'suites', 'challenge-poisson']) { await go(r); await voir(r); }
  ok(/pas encore cochés/.test(await txt()) && !(await p.$('[data-a=pvoir]')), 'challenge fermé');
  await p.evaluate(() => { CHAPITRES.forEach(c => S.vus[c.id] = 1); sauver(); }); await go('challenges'); await voir('challenges ouverts'); ok(!/Fermé/.test(await txt()), 'ouverture');
  for (const e of L) {
    await go(e.r); await voir(e.r); ok((await p.$$('details')).length === e.h, 'indices ' + e.id); await corrige(); await voir(e.r + ' corrigé');
    await coche(0); await voir(e.r + ' noté'); ok(await p.evaluate(([i, m]) => S.con.p[i].note === m, [e.id, e.max]), 'note ' + e.id);
  }
  ok(await p.evaluate(() => S.carnet.length === 0), 'carnet vide si tout est coché');
  await go('blancs'); await voir('blancs notés'); ok(/20\/20/.test(await txt()), 'moyenne de SI');
  // une ligne manquante : carnet pour un bac blanc, jamais pour un challenge
  for (const [r, n] of [['challenge-lente', 0], ['blanc-blancphilo', 1]]) {
    await go(r); await p.click('[data-a=prefaire]'); await corrige(); await coche(1); ok(await p.evaluate(n => S.carnet.length === n, n), 'carnet ' + r);
  }
  await go('blanc-blancsi'); await p.click('[data-a=hdeb]'); ok(/2 h (29|30)/.test(await txt()), 'chronomètre de 2 h 30'); await p.reload(); ok(/Temps restant/.test(await txt()), 'reprise du chronomètre'); await p.click('[data-a=hfin]');
  // cours personnel : refus si vide, ajout, texte non interprété, modification, relecture, retrait
  await go('mes-cours'); await p.click('[data-a=mcok]'); ok(/Colle d’abord/.test(await txt()), 'cours vide refusé');
  await p.fill('#mct', 'Cours <b>1</b>'); await p.click('[data-a=mcm][data-v=m]'); ok(await p.inputValue('#mct') === 'Cours <b>1</b>', 'titre gardé au changement de matière');
  await p.selectOption('#mcc', 'm5'); await p.fill('#mcx', 'Une suite <img src=x onerror=console.log(1)> et $a** b.\n\nDeuxième paragraphe.'); await p.click('[data-a=mcok]'); ok(/C’est rangé/.test(await txt()), 'cours ajouté');
  await go('suites'); ok(/Cours <b>1<\/b>/.test(await txt()), 'cours sur la page du chapitre'); await go('moncours-1'); ok(/<img src=x/.test(await txt()) && !(await p.$('main img')), 'texte affiché tel quel');
  await p.click('[data-a=mcmod]'); await p.waitForTimeout(60); ok(/Modifier ce cours/.test(await txt()) && /Deuxième/.test(await p.inputValue('#mcx')), 'modification');
  await p.fill('#mct', 'Cours 2'); await p.click('[data-a=mcok]'); ok(await p.evaluate(() => S.cours.length === 1 && S.cours[0].t === 'Cours 2'), 'cours modifié');
  await p.setInputFiles('#mcf', { name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('Un cours lu dans un fichier texte.') }); await p.waitForTimeout(60); ok(await p.inputValue('#mct') === 'notes' && /fichier texte/.test(await p.inputValue('#mcx')), 'fichier texte');
  await p.setInputFiles('#mcf', { name: 'c.pdf', mimeType: 'application/pdf', buffer: Buffer.from([37, 80, 68, 70, 0, 255, 254, 0]) }); await p.waitForTimeout(60); ok(/n’est pas du texte/.test(await txt()), 'fichier non texte refusé');
  ok(await p.evaluate(() => { const a = propre(JSON.parse(JSON.stringify(S))); return JSON.stringify(a.cours) === JSON.stringify(S.cours) && JSON.stringify(a.con) === JSON.stringify(S.con); }), 'relecture');
  ok(await p.evaluate(() => propre({ ...JSON.parse(JSON.stringify(S)), cours: undefined }).cours.length === 0), 'progrès d’avant la 2.0');
  await go('moncours-1'); await p.click('[data-a=mcsup]'); ok(await p.evaluate(() => S.cours.length === 1), 'confirmation demandée'); await p.click('[data-a=mcsup]'); await p.waitForTimeout(60); ok(await p.evaluate(() => S.cours.length === 0 && location.hash === '#mes-cours'), 'cours retiré');
  ok(!err.length, err.join()); await b.close(); console.log(ko ? ko + ' échec(s)' : 'Challenges, bacs blancs et cours : tout passe'); process.exit(ko ? 1 : 0);
})();
