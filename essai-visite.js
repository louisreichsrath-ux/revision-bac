// Visite guidée : chaque étape montre un élément visible, la bulle ne le cache pas, et rien n’entre dans les progrès
const { chromium } = require('playwright-core'), path = require('path'), fs = require('fs'), out = process.argv[2] || '/tmp/cap'; fs.mkdirSync(out, { recursive: true });
let ko = 0; const ok = (c, m) => { if (!c) { ko++; console.log('ÉCHEC', m); } };
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }), F = path.join(out, 'essai-g.html'); let total = 0;
  fs.writeFileSync(F, fs.readFileSync(path.join(__dirname, 'revision-bac.html'), 'utf8').replace(/<script>\{\r?\n(?=[^]*$)/, '<script>\n').replace(/\n\}<\/script>(?![^]*<\/script>)/, '\n</script>'));
  const parcours = async ([nom, w, h, riche, taille]) => {
    const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage(), K = (c, m) => ok(c, nom + ' ' + m); p.on('pageerror', e => K(0, 'erreur ' + e.message)); p.setDefaultTimeout(4000);
    await p.goto('file://' + F); await p.waitForTimeout(300); const go = r => p.evaluate(r => { location.hash = r; }, r).then(() => p.waitForTimeout(50)), txt = () => p.innerText('#app');
    if (riche) { await p.evaluate(t => { regle('taille', t); const E = etat(CH.m5); E.lec = { 1: 1, 2: 1 }; E.qcm = { best: 8, n: 1 }; S.der = 'm5'; CHAPITRES.forEach(c => { S.vus[c.id] = 1; }); ajouteFaute('m', 'cal', Object.keys(CH.m5.COMP)[0], 'Essai', 'm5'); S.carnet.forEach(f => { f.due = jour(); }); S.ctrl.push({ m: 'm', d: plus(jour(), 2), ch: ['m5'], f: {}, court: 0 }); S.plan.ok = 1; sauver(); }, taille); await p.reload(); await p.waitForTimeout(200); K(/Nouveau : la visite guidée/.test(await txt()), 'annonce'); await p.screenshot({ path: `${out}/g-${nom}-annonce.png` }); await p.click('a[href="#visite"]'); }
    else { K(/Bienvenue/.test(await txt()), 'invitation'); await p.screenshot({ path: `${out}/g-${nom}-invite.png`, fullPage: true }); await p.click('[data-a=vplus]'); K(/t’attend dans les Paramètres/.test(await txt()), 'plus tard'); await p.reload(); await p.waitForTimeout(150); K(!/Bienvenue/.test(await txt()), 'ne revient pas'); await go('parametres'); await p.click('a[href="#visite"]'); }
    const gav = await p.evaluate(() => localStorage.getItem(CLE)), av = await p.evaluate(() => JSON.stringify(S)), L = await p.evaluate(() => VISITES.map(v => [v[0], v[3].length]));
    for (const [id, n] of L) {
      await p.waitForTimeout(40); await p.click(`[data-a=vgo][data-v=${id}] >> nth=0`);
      for (let i = 0; i < n; i++) {
        await p.waitForTimeout(nom === 'tel' ? 260 : 60); total++; const ou = `${id} ${i + 1}`;
        const x = await p.evaluate(() => { const e = VG.v && VG.v[3][VG.i], c = e && cibleV(e[1]), B = $('vbulle').getBoundingClientRect(), z = c && c.getBoundingClientRect(), v = $('vcorps'), co = document.querySelector('.vcorps'); const h = z ? Math.max(0, Math.min(z.bottom, innerHeight) - Math.max(z.top, 0)) : 0, ch = z ? Math.max(0, Math.min(z.right, B.right) - Math.max(z.left, B.left)) * Math.max(0, Math.min(z.bottom, B.bottom) - Math.max(z.top, B.top)) : 0; const t = co.cloneNode(true); t.querySelectorAll('.katex').forEach(q => q.remove()); return { libre: z ? B.top - Math.max(z.top, 0) : 0, i: VG.i, c: !!c, h, cache: z ? ch / (z.width * Math.min(z.height, innerHeight)) : 1, dedans: B.left >= 0 && B.top >= 0 && B.right <= innerWidth + .5 && B.bottom <= innerHeight + .5, w: document.documentElement.scrollWidth <= innerWidth, defile: co.scrollHeight > co.clientHeight + 1, brut: /\$|undefined|NaN/.test(t.textContent) || !!co.querySelector('.katex-error') }; });
        K(x.i === i && x.c && x.h > 20 && (x.cache < .35 || x.libre > 150) && x.dedans && x.w && !x.brut, ou + ' ' + JSON.stringify(x));
        if (x.defile && process.env.V) console.log(nom, ou, 'bulle à faire défiler');
        if (nom === 'tel' || nom === 'pc' && i % 3 === 0) await p.screenshot({ path: `${out}/g-${nom}-${id}-${i + 1}.png` });
        if (await p.$('#vbulle [data-g=rep]')) { await p.evaluate(j => document.querySelectorAll('#vbulle [data-g=rep]')[VG.x.or.findIndex(o => j ? o === 0 : o !== 0)].click(), !riche); K(await p.$(riche ? '#vbulle .retourq.non' : '#vbulle .retourq.oui'), ou + ' essai'); if (nom === 'tel') { await p.waitForTimeout(250); await p.screenshot({ path: `${out}/g-essai-${id}.png` }); } }
        if (await p.$('#vbulle [data-g=tourne]')) { await p.click('[data-g=tourne]'); await p.click('[data-g=su] >> nth=2'); K(/1, 3, 7/.test(await p.innerText('#vbulle')), 'fiche'); }
        if (await p.$('#vf')) { await p.fill('#vf', '95'); K(await p.evaluate(() => /F = 95/.test($('vfr').textContent)), 'curseur'); }
        K(await p.evaluate(() => { const B = $('vbulle').getBoundingClientRect(); return B.bottom <= innerHeight + .5 && B.top >= 0; }), ou + ' bulle après essai');
        await p.click('[data-g=suiv]');
      }
      await p.waitForTimeout(60); K(/partie terminée/.test(await txt()) && !await p.$('#vg') && !await p.evaluate(() => $('app').inert), 'fin ' + id);
    }
    K(await p.evaluate(() => JSON.stringify(S)) === av, 'les progrès ont bougé'); await p.screenshot({ path: `${out}/g-${nom}-parties.png`, fullPage: true });
    // QCM de fin
    await p.click('a[href="#visite-qcm"] >> nth=0'); await p.waitForTimeout(50); for (let i = 0; i < 7; i++) { await p.evaluate(j => document.querySelectorAll('[data-a=vqrep]')[U.vq.or[U.vq.i].findIndex(o => j ? o === 0 : o !== 0)].click(), i > 1); if (!i) await p.screenshot({ path: `${out}/g-${nom}-qcm.png` }); await p.click('[data-a=vqsuiv]'); }
    K(/5 \/ 7/.test(await txt()) && await p.$$eval('[data-a=vgo]', l => l.length) === 2, 'résultat du QCM'); await p.screenshot({ path: `${out}/g-${nom}-resultat.png`, fullPage: true });
    // reprise, clavier, retour, départ ailleurs
    await go('visite'); K(/Tu connais l’appli/.test(await txt()), 'tout est vu'); await p.click('[data-a=vgo][data-v=org]'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(60); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(60); await p.keyboard.press('Escape'); await p.waitForTimeout(60); K(/Étape 3|Vue ✓/.test(await txt()) && !await p.$('#vg') && p.url().endsWith('#visite'), 'quitter au clavier');
    await p.reload(); await p.waitForTimeout(150); await p.click('[data-a=vgo][data-v=org]'); await p.waitForTimeout(60); K(await p.evaluate(() => VG.i) === 2, 'reprise à l’étape 3'); await p.keyboard.press('Control+k'); await p.waitForTimeout(40); K(await p.$('#vg') && !p.url().endsWith('recherche'), 'Ctrl+K bloqué');
    for (let i = 0; i < 8; i++) await p.keyboard.press('Tab'); K(await p.evaluate(() => $('vbulle').contains(document.activeElement)), 'Tab reste dans la bulle'); await go('carnet'); K(!await p.$('#vg') && !await p.evaluate(() => $('app').inert), 'départ ailleurs');
    K(await p.evaluate(() => trouve('tutoriel').some(o => o.r === 'visite')), 'recherche'); K(await p.evaluate(() => localStorage.getItem(CLE)) === gav, 'progrès enregistrés intacts'); await p.close();
  };
  await Promise.all([['tel', 360, 740, 0], ['tel-riche', 390, 844, 1, 130], ['pc', 1280, 800, 0], ['pc-riche', 1440, 900, 1, 115], ['tablette', 820, 1100, 1, 100]].map(parcours));
  await b.close(); console.log(ko ? ko + ' échec(s)' : total + ' étapes vérifiées : tout passe'); process.exit(ko ? 1 : 0);
})();
