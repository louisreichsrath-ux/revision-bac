CH.h8 = {
slug: 'son', court: 'l’intensité sonore', sur: 'sur l’intensité sonore', debut: 'Commence l’intensité sonore', src: ['progh'], ess: 1,
note: 'Les situations sont inventées pour l’appli.',
act: { ds: 1 },
ACT: {
  distance() {
    const d = [1, 2, 4, 8, 16, 32][act.ds], L = 90 - 20 * Math.log10(d), X = act.ds * 48 + 40;
    return `<h3>Éloigne-toi de l’enceinte</h3><svg viewBox="0 0 320 130" role="img" aria-label="Niveau sonore à ${d} m d’une enceinte"><rect x="8" y="60" width="22" height="40" fill="var(--encre)"/><circle cx="19" cy="80" r="7" fill="var(--carte)"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${40 + i * 48} 100V94" stroke="var(--encre)"/><text x="${40 + i * 48}" y="118" text-anchor="middle">${[1, 2, 4, 8, 16, 32][i]} m</text>`).join('')}<path d="M34 100H300" stroke="var(--encre)"/><rect x="${X - 9}" y="${95 - (L - 50) * 1.8}" width="18" height="${(L - 50) * 1.8}" fill="var(--orange)"/><text x="${X}" y="${88 - (L - 50) * 1.8}" text-anchor="middle">${nb(L, 0)} dB</text></svg><label>Distance : <b>${d} m</b><input type="range" data-i="ds" min="0" max="5" step="1" value="${act.ds}"></label><p>À 1 m, le niveau est de 90 dB. À ${d} m, l’intensité est divisée par ${d * d}, et le niveau vaut <b>${nb(L, 0)} dB</b>. Chaque doublement de distance enlève 6 dB.</p>`;
  }
},
COMP: {
  int: ['Intensité et niveau sonore', 1, 'Passe trois fois de I à L, puis trois fois de L à I.'],
  add: ['Ajouter des sources', 2, 'Calcule le niveau de 2, 4 et 10 sources identiques.'],
  att: ['Atténuations', 3, 'Retrouve par le calcul les 6 dB perdus quand la distance double.']
},
LECONS: [
{ t: 'Intensité et niveau sonore', min: 8, b: [
  ['def', 'Intensité sonore', R`Puissance sonore reçue par unité de surface : $I=\dfrac PS$, en $\text W\cdot\text m^{-2}$. Le seuil d’audibilité, à $1\ \text{kHz}$, est $I_0=1{,}0\times10^{-12}\ \text W\cdot\text m^{-2}$.`],
  ['th', 'Niveau d’intensité sonore', R`$L=10\log\left(\dfrac I{I_0}\right)$, en décibels (dB). Réciproquement : $I=I_0\times10^{\frac L{10}}$.`],
  ['p', R`$\log$ est le logarithme **décimal** : $\log(10^x)=x$, et $10^{\log x}=x$ pour $x>0$. Il vérifie $\log(ab)=\log a+\log b$.`],
  ['ex', R`Calculer le niveau d’un son d’intensité $2{,}0\times10^{-6}\ \text W\cdot\text m^{-2}$, puis l’intensité d’un son de $85\ \text{dB}$.`, [R`$L=10\log\left(\dfrac{2{,}0\times10^{-6}}{1{,}0\times10^{-12}}\right)=10\log(2{,}0\times10^6)\approx63\ \text{dB}$.`, R`$I=1{,}0\times10^{-12}\times10^{8{,}5}\approx3{,}2\times10^{-4}\ \text W\cdot\text m^{-2}$.`]],
  ['tab', 'Repères', [['0 dB', 'Seuil d’audibilité'], ['60 dB', 'Conversation, environ'], ['120 dB', 'Seuil de douleur, environ']]],
  ['piege', R`Un niveau de $0\ \text{dB}$ n’est pas l’absence de son : $I=I_0$.`]],
  k: { q: R`Quand $I$ est multipliée par $10$, le niveau…`, o: ['augmente de 10 dB', 'est multiplié par 10', 'augmente de 1 dB'], e: R`$10\log10=10$.` } },
{ t: 'Plusieurs sources', min: 7, b: [
  ['p', R`Quand plusieurs sources indépendantes émettent, les **intensités** s’ajoutent : $I=I_1+I_2$. Les niveaux en décibels ne s’ajoutent pas.`],
  ['ex', R`Une machine produit $70\ \text{dB}$. Quel est le niveau de deux machines identiques, au même endroit ?`, [R`$I_{\text{tot}}=2I$, donc $L_{\text{tot}}=10\log\left(\dfrac{2I}{I_0}\right)=10\log2+10\log\left(\dfrac I{I_0}\right)$.`, R`$L_{\text{tot}}\approx3+70=73\ \text{dB}$. Doubler le nombre de sources identiques ajoute $3\ \text{dB}$.`]],
  ['tab', 'n sources identiques', [['2 sources', R`$+3\ \text{dB}$`], ['4 sources', R`$+6\ \text{dB}$`], ['10 sources', R`$+10\ \text{dB}$`], [R`$n$ sources`, R`$+10\log n$`]]],
  ['meth', 'additionner deux niveaux différents', R`1. Passe aux intensités : $I=I_0\times10^{\frac L{10}}$.
2. Additionne-les.
3. Reviens au niveau avec le logarithme.`],
  ['piege', R`$60\ \text{dB}+60\ \text{dB}$ donne $63\ \text{dB}$, pas $120\ \text{dB}$.`]],
  k: { q: 'Dix violons identiques jouent. Un seul donnerait 65 dB. Quel niveau ?', o: ['75 dB', '650 dB', '68 dB'], e: R`$65+10\log10$.` } },
{ t: 'Deux façons d’atténuer', min: 8, b: [
  ['def', 'Atténuation', R`Diminution du niveau sonore entre deux points, ou entre l’avant et l’après d’une paroi : $A=L_{\text{avant}}-L_{\text{après}}$, en dB.`],
  ['tab', 'Deux causes', [['Géométrique', 'L’énergie se répartit sur une surface de plus en plus grande quand on s’éloigne.'], ['Par absorption', 'Le milieu ou la paroi absorbe une partie de l’énergie.']]],
  ['th', 'Source émettant dans toutes les directions', R`À la distance $d$, l’énergie traverse une sphère de surface $4\pi d^2$ : $I=\dfrac P{4\pi d^2}$. L’intensité est inversement proportionnelle au **carré** de la distance.`],
  ['dem', 'Doubler la distance', [R`$I(2d)=\dfrac{I(d)}4$, donc $L(2d)=10\log\left(\dfrac{I(d)}{4I_0}\right)=L(d)-10\log4\approx L(d)-6\ \text{dB}$.`]],
  ['act', 'distance'],
  ['ex', R`Une sirène donne $100\ \text{dB}$ à $5{,}0\ \text m$. Quel niveau à $50\ \text m$, sans absorption ?`, [R`La distance est multipliée par $10$, donc l’intensité est divisée par $100$ : $L=100-10\log100=80\ \text{dB}$.`]],
  ['p', R`**Isolation :** un mur d’atténuation $40\ \text{dB}$ divise l’intensité transmise par $10^4$.`],
  ['piege', 'L’atténuation géométrique existe même sans absorption : l’énergie est diluée, pas perdue.']],
  k: { q: 'La distance est multipliée par 3. L’intensité est…', o: ['divisée par 9', 'divisée par 3', 'divisée par 6'], e: R`Elle varie comme $\dfrac1{d^2}$.` } }
],
QUESTIONS: [
  ['int', 'cal', R`Quel est le niveau d’un son d’intensité $1{,}0\times10^{-5}\ \text W\cdot\text m^{-2}$ ?`, [R`$70\ \text{dB}$`, R`$50\ \text{dB}$`, R`$7\ \text{dB}$`, R`$-50\ \text{dB}$`], R`$10\log10^7$.`],
  ['int', 'cal', R`Quelle est l’intensité d’un son de $90\ \text{dB}$ ?`, [R`$10^{-3}\ \text W\cdot\text m^{-2}$`, R`$10^{-9}\ \text W\cdot\text m^{-2}$`, R`$90\ \text W\cdot\text m^{-2}$`, R`$10^{-1}\ \text W\cdot\text m^{-2}$`], R`$10^{-12}\times10^9$.`],
  ['int', 'cou', 'Quelle est l’unité de l’intensité sonore ?', [R`$\text W\cdot\text m^{-2}$`, 'dB', 'W', 'Hz'], 'Le décibel est l’unité du niveau.'],
  ['int', 'cal', R`$I$ est multipliée par $1000$. De combien augmente $L$ ?`, [R`$30\ \text{dB}$`, R`$1000\ \text{dB}$`, R`$3\ \text{dB}$`, R`$100\ \text{dB}$`], R`$10\log10^3$.`],
  ['add', 'jus', 'Pour ajouter deux sons, qu’additionne-t-on ?', ['Les intensités', 'Les niveaux en dB', 'Les fréquences', 'Les distances'], 'On revient ensuite au niveau avec le logarithme.'],
  ['add', 'cal', R`Une machine donne $80\ \text{dB}$. Quatre machines identiques donnent…`, [R`$86\ \text{dB}$`, R`$320\ \text{dB}$`, R`$84\ \text{dB}$`, R`$92\ \text{dB}$`], R`$10\log4\approx6$.`],
  ['add', 'cal', R`Cent voix identiques produisent $75\ \text{dB}$. Quel est le niveau d’une seule ?`, [R`$55\ \text{dB}$`, R`$0{,}75\ \text{dB}$`, R`$65\ \text{dB}$`, R`$73\ \text{dB}$`], R`$75-10\log100$.`],
  ['att', 'cou', 'Quand on s’éloigne d’une source en plein air, l’atténuation est surtout…', ['géométrique', 'par absorption', 'par réflexion', 'nulle'], 'L’énergie se répartit sur une surface plus grande.'],
  ['att', 'cal', R`$L=88\ \text{dB}$ à $2\ \text m$. Quel niveau à $4\ \text m$ ?`, [R`$82\ \text{dB}$`, R`$44\ \text{dB}$`, R`$85\ \text{dB}$`, R`$86\ \text{dB}$`], 'La distance double : on perd environ 6 dB.'],
  ['att', 'cal', R`Un mur atténue de $30\ \text{dB}$. Par combien divise-t-il l’intensité ?`, ['1000', '30', '300', '3'], R`$10^{\frac{30}{10}}$.`]
],
OFFICIELS: [off('me2', 'Niveau sonore dans une salle de classe (exercice A)'), off('ag2', 'Un camping près d’une route (exercice A)')],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Un concert en plein air', min: 20, intro: R`Une enceinte émet dans toutes les directions une puissance sonore $P=2{,}0\ \text W$. $I_0=1{,}0\times10^{-12}\ \text W\cdot\text m^{-2}$. On donne $I=\dfrac P{4\pi d^2}$.`, q: [
  { s: 'att', q: '**1.** Calculer l’intensité sonore, puis le niveau, à 10 m.', h: 'Remplace dans la formule, puis prends le logarithme.', c: [R`$I=\dfrac{2{,}0}{4\pi\times10^2}\approx1{,}6\times10^{-3}\ \text W\cdot\text m^{-2}$.`, R`$L=10\log\left(\dfrac{1{,}6\times10^{-3}}{1{,}0\times10^{-12}}\right)\approx92\ \text{dB}$.`], g: [[3, 'L’intensité est juste', 'cal'], [2, 'Le niveau est juste', 'cal']] },
  { s: 'att', q: '**2.** Sans refaire tout le calcul, donner le niveau à 20 m, puis à 100 m.', h: 'Utilise les rapports de distances.', c: [R`À $20\ \text m$, la distance double : $92-6=86\ \text{dB}$.`, R`À $100\ \text m$, elle est multipliée par $10$ : l’intensité est divisée par $100$, donc $92-20=72\ \text{dB}$.`], g: [[4, 'Les deux niveaux sont justifiés', 'jus']] },
  { s: 'add', q: '**3.** On utilise maintenant quatre enceintes identiques, au même endroit. Quel est le niveau à 10 m ?', h: 'Les intensités s’ajoutent.', c: [R`$I_{\text{tot}}=4I$, donc $L_{\text{tot}}=92+10\log4\approx98\ \text{dB}$.`], g: [[3, 'L’addition des intensités est justifiée', 'loi'], [2, 'Le niveau est juste', 'cal']] },
  { s: 'att', q: R`**4.** Avec les quatre enceintes, à quelle distance le niveau tombe-t-il à $80\ \text{dB}$ ?`, h: R`Calcule d’abord l’intensité à $80\ \text{dB}$.`, c: [R`$I=10^{-12}\times10^8=1{,}0\times10^{-4}\ \text W\cdot\text m^{-2}$.`, R`$d=\sqrt{\dfrac{4\times2{,}0}{4\pi\times1{,}0\times10^{-4}}}\approx80\ \text m$.`], g: [[2, 'L’intensité est juste', 'cal'], [4, 'La distance est isolée et juste', 'cal']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Une pompe à chaleur trop bruyante', min: 30, intro: R`Une pompe à chaleur produit $62\ \text{dB}$ à $1{,}0\ \text m$. La fenêtre du voisin est à $8{,}0\ \text m$. On suppose que l’intensité est inversement proportionnelle au carré de la distance. La nuit, on veut que la pompe seule ne dépasse pas $35\ \text{dB}$ devant la fenêtre. $I_0=1{,}0\times10^{-12}\ \text W\cdot\text m^{-2}$.`, q: [
  { s: 'int', q: '**1.** Calculer l’intensité sonore à 1,0 m.', h: R`$I=I_0\times10^{\frac L{10}}$.`, c: [R`$I_1=1{,}0\times10^{-12}\times10^{6{,}2}\approx1{,}6\times10^{-6}\ \text W\cdot\text m^{-2}$.`], g: [[3, 'L’intensité est juste, avec son unité', 'cal']] },
  { s: 'att', q: '**2.** Montrer que le niveau devant la fenêtre est d’environ 44 dB.', h: R`$I_8=\dfrac{I_1}{64}$.`, c: [R`$I_8=I_1\times\left(\dfrac{1{,}0}{8{,}0}\right)^2=\dfrac{1{,}6\times10^{-6}}{64}\approx2{,}5\times10^{-8}\ \text W\cdot\text m^{-2}$.`, R`$L_8=10\log\left(\dfrac{2{,}5\times10^{-8}}{1{,}0\times10^{-12}}\right)\approx44\ \text{dB}$.`], g: [[2, 'La loi en carré inverse est utilisée', 'loi'], [2, 'Le niveau est juste', 'cal']] },
  { s: 'att', q: '**3.** Comment s’appelle cette atténuation ? L’objectif est-il atteint ?', h: 'Est-ce une absorption ?', c: [R`C’est l’atténuation **géométrique**. $44\ \text{dB}>35\ \text{dB}$ : l’objectif n’est pas atteint, il manque $9\ \text{dB}$.`], g: [[1, 'Le nom est juste', 'cou'], [2, 'La conclusion compare les valeurs', 'jus']] },
  { s: 'att', q: R`**4.** On envisage un écran absorbant. Par quel facteur doit-il diviser l’intensité ?`, h: R`$10^{\frac A{10}}$.`, c: [R`Il doit atténuer d’au moins $9\ \text{dB}$ : facteur $10^{0{,}9}\approx8$. L’écran ne doit laisser passer qu’un huitième de l’intensité, environ $13\ \%$.`], g: [[3, 'Le facteur est juste et interprété', 'cal']] },
  { s: 'att', q: '**5.** Sans écran, à quelle distance faudrait-il placer la pompe ?', h: 'Il faut perdre 27 dB depuis 1 m.', c: [R`$62-35=27\ \text{dB}$ à perdre depuis $1{,}0\ \text m$ : $20\log d=27$, donc $d=10^{1{,}35}\approx22\ \text m$.`], g: [[4, 'La distance est justifiée', 'cal']] },
  { s: 'add', q: R`**6.** Avec l’écran, la pompe produit $35\ \text{dB}$ à la fenêtre. Le bruit de fond de la nuit est aussi de $35\ \text{dB}$. Quel est le niveau total ?`, h: 'Deux intensités égales.', c: [R`Les intensités s’ajoutent : $I_{\text{tot}}=2I$, donc $L_{\text{tot}}=35+3=38\ \text{dB}$.`], g: [[3, 'Le niveau total est justifié', 'loi']] }] }
]
};
