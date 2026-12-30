// Modèles à manipuler : lois vérifiées par un calcul séparé, défis, curseurs, glissement au doigt, temps, téléphone
const { chromium } = require('playwright-core'), path = require('path'), fs = require('fs'), out = process.argv[2] || '/tmp/cap'; fs.mkdirSync(out, { recursive: true });
let ko = 0; const ok = (c, m) => { if (!c) { ko++; console.log('ÉCHEC', m); } };
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }), p = await (await b.newContext({ viewport: { width: 360, height: 800 }, hasTouch: true })).newPage(), err = []; p.on('pageerror', e => err.push(e.message));
  const F = path.join(out, 'essai-m.html'); fs.writeFileSync(F, fs.readFileSync(path.join(__dirname, 'revision-bac.html'), 'utf8').replace(/<script>\{\r?\n(?=[^]*$)/, '<script>\n').replace(/\n\}<\/script>(?![^]*<\/script>)/, '\n</script>'));
  await p.goto('file://' + F); const go = r => p.evaluate(r => { location.hash = r; }, r).then(() => p.waitForTimeout(60));
  // réglages au hasard et extrêmes : aucune valeur absurde ; solutions justes ; aucun défi réussi au départ
  const e1 = await p.evaluate(() => {
    let e = []; const r = hasard(5);
    for (const [id, m] of Object.entries(MOD)) {
      if (!CH[id] || !m.t || !m.d || !m.hyp || m.defis.length < 2) e.push(id + ' incomplet');
      const D = q => m.dur ? m.dur(q) : 0, voir = (q, t) => { const c = m.calc(q, t), z = m.dess(q, t, c) + m.lect(q, t, c).flat().join() + m.lois(q, t, c).join() + m.dit(q, t, c) + (m.apres ? m.apres(q, t, c) : ''); if (/NaN|undefined|Infinity|\bnull\b/.test(z)) e.push(id + ' valeur absurde ' + JSON.stringify(q)); return c; };
      const q0 = mdep(m), t0 = Math.min(m.t0 || 0, D(q0)), c0 = voir(q0, t0); m.defis.forEach(([, f, sol], i) => { if (f(q0, t0, c0)) e.push(id + ' défi ' + i + ' déjà réussi'); const q = { ...q0, ...sol }, t = Math.min(sol.t ?? t0, D(q)); (m.par || []).forEach(x => { if (q[x[0]] !== mval(x, q[x[0]])) e.push(id + ' solution hors curseur ' + x[0]); }); if (!f(q, t, voir(q, t))) e.push(id + ' solution ' + i + ' fausse'); });
      for (let k = 0; k < 120; k++) { const q = mdep(m); (m.par || []).forEach(x => { const u = r(); q[x[0]] = u < .25 ? x[2] : u < .5 ? x[3] : mval(x, x[2] + r() * (x[3] - x[2])); }); (m.ch || []).forEach(x => { q[x[0]] = x[2][Math.floor(r() * x[2].length)][0]; }); voir(q, [0, 1, r()][k % 3] * D(q)); }
    } return e.concat(PRETS.filter(K => ['h', 's'].includes(K.mat) && !MOD[K.id]).map(K => K.nom + ' sans modèle'));
  }); ok(!e1.length, e1.slice(0, 8).join(' ; '));
  // lois recalculées autrement que dans l’appli
  const e2 = await p.evaluate(() => {
    const e = [], pr = (a, b, n, tol = 1e-3) => { if (Math.abs(a - b) > tol * Math.max(1, Math.abs(b))) e.push(n + ' ' + a + ' / ' + b); }, val = (id, q, t) => MOD[id].calc({ ...mdep(MOD[id]), ...q }, t);
    for (const [F, f, m, d] of [[50, 15, 20, 3], [80, 0, 5, 5], [30, 25, 12, 1.5], [10, 20, 20, 3]]) { let x = 0, v = 0; const h = 1e-4; for (let i = 0; i < 80000; i++) { const t = i * h, tr = t < d ? F : 0; let a = v > 0 ? (tr - f) / m : Math.max(0, tr - f) / m; v = Math.max(0, v + a * h); x += v * h; } const c = val('h3', { F, f, m, d }, 8); pr(c.x, x, 'traîneau x', 5e-3); pr(c.v, v, 'traîneau v', 5e-3); }
    for (const [E, r1, r2, r3, K] of [[12, 50, 100, 200, '1'], [24, 20, 20, 20, '1'], [7, 130, 60, 200, '0']]) { const c = val('s4', { E, r1, r2, r3, K }, 0); pr(c.i1, c.i2 + c.i3, 'nœud'); pr(E, r1 * c.i1 + r2 * c.i2, 'maille 1'); if (K === '1') pr(r2 * c.i2, r3 * c.i3, 'maille 2'); pr(E * c.i1, r1 * c.i1 ** 2 + r2 * c.i2 ** 2 + r3 * c.i3 ** 2, 'puissance'); }
    for (const [F, a, B, G] of [[800, 2, 6, 500], [1500, 6, 4, 1000], [300, 1.1, 3.2, 0]]) { const c = val('s6', { F, a, b: B, G }, 0); pr(c.RA + c.RB, F + G, 'PFS force'); pr(c.RA * B, F * (B - a) + G * (B - 3), 'PFS moment en B'); }
    { const m = MOD.h4, q = { v0: 9, al: 50, D: 6 }, em = t => { const c = m.calc(q, t); return .3 * (c.vx ** 2 + c.vy ** 2) + .6 * 9.81 * c.y; }; pr(em(.3), em(1.2), 'énergie du ballon'); pr(m.calc(q, m.dur(q)).y, 0, 'sol'); }
    { const m = MOD.h5, q = { a: 2000, b: 30000 }, o = m.orb(q), P = t => { const c = m.calc(q, t); return [c.A * (Math.cos(c.E) - c.e), c.A * Math.sqrt(1 - c.e ** 2) * Math.sin(c.E)]; }, aire = t => { let s = 0; for (let i = 0; i < 400; i++) { const u = P(t + i * .5 / 400), v = P(t + (i + 1) * .5 / 400); s += (u[0] * v[1] - u[1] * v[0]) / 2; } return s; }; pr(aire(.1) / aire(3), 1, 'loi des aires'); const c = m.calc(q, 1), h = 1e-4, u = P(1 - h), v = P(1 + h); pr(Math.hypot(v[0] - u[0], v[1] - u[1]) / (2 * h * 3600), c.v, 'vitesse du satellite'); }
    { const m = MOD.s7, q = { m: 500, a: .5, V: 1 }, l = m.loi(q); let x = 0; const n = 20000; for (let i = 0; i < n; i++) x += l.vit((i + .5) * l.T / n) * l.T / n; pr(x, 12, 'course de l’ascenseur'); pr(l.h(l.T / 3), (() => { let y = 0; for (let i = 0; i < n; i++) y += l.vit((i + .5) * l.T / 3 / n) * l.T / 3 / n; return y; })(), 'hauteur'); }
    { const c = val('s8', { B: '1', c: 25, K: 500, i: 0, a: 4 }, 60), d = 1200 * 9.81 * Math.sin(Math.atan(.04)); pr(c.fin, (1500 + d) / 560, 'erreur statique'); }
    { const m = MOD.s5, q = { r: 40, L: 90, N: 60 }, c = m.calc(q, .13), h = 1e-5; pr(c.v, (m.calc(q, .13 + h).x - m.calc(q, .13 - h).x) / 2 / h, 'vitesse du piston'); }
    { const f = val('h8', { r: 20, n: 1 }, 0).L - val('h8', { r: 40, n: 1 }, 0).L; pr(f, 6.0206, 'son'); pr(val('h9', { l: 600, b: .2, D: 2 }, 0).i, 6, 'interfrange'); pr(val('h11', { l: 400 }, 0).E, 3.108, 'photon'); pr(val('h7', { l: '.04', e: 10, Te: 0 }, 0).fi, 20 / .0275, 'flux'); const c = val('h6', { m: 1, P: 2000, k: 10 }, 100); pr(c.th, 20 + 180000 / 4180, 'bouilloire'); }
    return e; }); ok(!e2.length, e2.join(' ; '));
  ok(await p.evaluate(() => mtemps(MOD.h7, 72) === '72 h' && mtemps(MOD.h7, 30.5) === '30 h 30' && /^27 h/.test(MOD.h5.lect({ a: 40000, b: 40000 }, 0, MOD.h5.calc({ a: 40000, b: 40000 }, 0))[0][1])), 'durée de plus de 24 h');
  // chaque page : affichage, formules, largeur
  const slugs = await p.evaluate(() => PRETS.filter(K => MOD[K.id]).map(K => K.slug)); ok(slugs.length === 22, 'nombre ' + slugs.length);
  for (const s of slugs) { await go(s + '-modele'); const r = await p.evaluate(() => [!!document.querySelector('#mdes *'), document.documentElement.scrollWidth, document.querySelectorAll('.katex-error').length, document.querySelectorAll('#mloi .katex').length, [...document.querySelectorAll('.mloi .katex-html')].some(e => /\\/.test(e.textContent))]); ok(r[0] && r[1] <= 360 && !r[2] && r[3] && !r[4], s + ' ' + r); await p.click('[data-a=msol][data-v="1"]'); ok(await p.isVisible('text=Le modèle est réglé sur cette solution.'), s + ' solution'); }
  ok(await p.evaluate(() => Object.keys(S.mod).length === 0), 'une solution affichée ne compte pas');
  // curseur, défi réussi, sauvegarde
  await go('newton-modele'); const reg = (k, v) => p.$eval('#mr-' + k, (e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, String(v));
  await reg('f', 10); ok(/2 m\/s²/.test(await p.innerText('#mv2')) && await p.evaluate(() => (S.mod.h3 || []).join() === '1'), 'défi réussi au curseur'); ok(/Bravo/.test(await p.innerText('#mbra')), 'message');
  // doigt sur la force puis sur le traîneau
  const tire = async (i, dx) => { await p.$eval('#mp' + i, e => e.scrollIntoView({ block: 'center' })); const r = await (await p.$('#mp' + i)).boundingBox(), x = r.x + r.width / 2, y = r.y + r.height / 2; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y); await p.mouse.move(x + dx, y); await p.mouse.up(); };
  await tire(0, 21); ok(await p.evaluate(() => MO.p.F >= 65 && MO.p.F <= 80 && +$('mr-F').value === MO.p.F), 'force tirée'); const t0 = await p.evaluate(() => MO.t); await tire(1, 60); ok(await p.evaluate(t => MO.t > t + .5, t0), 'traîneau déplacé');
  // temps
  await p.click('#mjoue'); await p.waitForTimeout(350); await p.click('#mjoue'); const t1 = await p.evaluate(() => MO.t); await p.waitForTimeout(100); ok(await p.evaluate(t => MO.t === t && !MO.joue, t1), 'pause');
  await p.click('#mjoue'); await go('accueil'); ok(await p.evaluate(() => !MO.joue), 'arrêt en quittant');
  await go('circuits-modele'); await p.click('[data-a=mch][data-v="K,0"]'); ok(/pont diviseur/.test(await p.innerText('#mdit')), 'interrupteur'); await reg('r1', 100); ok(await p.evaluate(() => (S.mod.s4 || []).includes(1)), 'défi pendant l’animation');
  await go('modeles'); ok((await p.$$('.lien')).length >= 11 && /1 défi réussi/.test(await p.innerText('main')), 'liste'); await go('newton'); ok(await p.isVisible('text=Modèle à manipuler'), 'lien du chapitre');
  ok(await p.evaluate(() => { const o = JSON.parse(JSON.stringify(S)); o.mod.zz = [1]; o.mod.h4 = [0, 9, 'a', 0]; const m = propre(o).mod; return !m.zz && m.h4.join() === '0' && m.h3.join() === S.mod.h3.join() && Object.keys(propre({ v: 1 }).mod).length === 0; }), 'sauvegarde nettoyée');
  ok(!err.length, err.join()); await b.close(); console.log(ko ? ko + ' échec(s)' : '22 modèles : tout passe'); process.exit(ko ? 1 : 0);
})();
