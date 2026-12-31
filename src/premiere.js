// ---------- Rappel de première : un soutien, sans test ni trace dans les progrès ----------
const ORI = { p: 'Première', s: 'Seconde', c: 'Collège' };
const notion = ([id, sert]) => { const N = PREMN[id]; return `<details data-d="pr-${id}"${U['hpr-' + id] ? ' open' : ''}><summary><span>${N.t}<small>${ORI[N.o]}</small></span></summary><div><p class="sert"><b>Dans ce chapitre.</b> ${T(sert)}</p>${N.b.map(bloc).join('')}<section class="copie"><h3>Exemple</h3><div>${blocTexte(N.x[0])}</div>${N.x[1].map(l => `<p>${T(l)}</p>`).join('')}</section></div></details>`; };
const lienPrem = K => PREM[K.id] ? `<section class="carte liste">${lien(K.slug + '-premiere', 'Rappel de première', pl(PREM[K.id].length, 'notion') + ' à relire si besoin, rien n’est noté')}</section>` : '';
const VP = {
  premieres() {
    const m = Object.entries(PROGRAMMES).filter(x => x[0] !== 'p'), c = U.mat && U.mat !== 'p' ? U.mat : chapSuivant().mat === 'p' ? 'm' : chapSuivant().mat, l = PRETS.filter(K => K.mat === c && PREM[K.id]);
    return tete('Rappel de première', 'Ce que tu as déjà vu et qui sert dans chaque chapitre', 'reviser') + `<main><div class="rang">${m.map(([k, p]) => puce('mat', k, p.nom, k === c)).join('')}</div><section class="carte liste">${l.map(K => lien(K.slug + '-premiere', K.nom, pl(PREM[K.id].length, 'notion'))).join('')}</section></main>`;
  },
  premiere(K) {
    const l = PREM[K.id] || [], o = l.every(x => U['hpr-' + x[0]]), g = new Set(l.map(x => PREMN[x[0]].o));
    return tete('Rappel de première', K.nom, K.slug) + `<main><div class="lecture"><section class="carte"><p>Ouvre seulement ce que tu as oublié. C’est un soutien : rien n’est noté et rien ne compte dans tes progrès.</p><div class="rang">${bt('prtout', o ? 'Tout replier' : 'Tout ouvrir', o ? '' : '1', 'b2')}</div></section><div class="pile rappel">${l.map(notion).join('')}</div><a class="bt" href="#${K.slug}-cours-1">Passer à la leçon 1</a>${sources([...(g.has('p') ? ['prog1'] : []), ...(g.has('s') ? ['prog2'] : []), ...(g.has('c') ? ['prog0'] : [])], 'Rappels et exemples rédigés pour l’appli, sur le programme de première suivi en 2025-2026.')}</div></main>`;
  }
};
const AP = { prtout(v) { PREM[ici().id].forEach(x => { U['hpr-' + x[0]] = v ? 1 : 0; }); } };
