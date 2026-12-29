CH.h10 = {
slug: 'doppler', court: 'l’effet Doppler', sur: 'sur l’effet Doppler', debut: 'Commence l’effet Doppler', src: ['progh'], ess: 1,
note: 'Les situations et leurs mesures sont inventées pour l’appli.',
act: { vd: 40 },
ACT: {
  sirene() {
    const m = act.vd / 100, cx = 160; let g = ''; for (let i = 1; i <= 6; i++) g += `<circle cx="${cx - m * i * 22}" cy="80" r="${i * 22}" fill="none" stroke="var(--bleu)" stroke-width="1.8"/>`;
    return `<h3>Une source qui avance</h3><svg viewBox="0 0 320 160" role="img" aria-label="Crêtes émises par une source en mouvement vers la droite">${g}<circle cx="${cx}" cy="80" r="7" fill="var(--orange)"/><path d="M${cx + 10} 80h${m * 30}" stroke="var(--orange)" stroke-width="4"/><text x="4" y="152">s’éloigne</text><text x="250" y="152">s’approche</text></svg><label>Vitesse : <b>${nb(m * 340, 0)} m/s</b><input type="range" data-i="vd" min="0" max="80" step="5" value="${act.vd}"></label><p>Sirène de 500 Hz, son à 340 m/s. Devant : <b>${nb(500 / (1 - m), 0)} Hz</b>, plus aigu. Derrière : <b>${nb(500 / (1 + m), 0)} Hz</b>, plus grave.</p>`;
  }
},
COMP: {
  obs: ['Reconnaître et expliquer', 1, 'Explique à quelqu’un pourquoi le son d’une sirène change quand elle passe.'],
  eta: ['Établir le décalage', 2, 'Refais la démonstration avec deux bips, sans regarder.'],
  vit: ['Mesurer une vitesse', 3, 'Isole la vitesse dans la formule, pour une source qui approche puis qui s’éloigne.']
},
LECONS: [
{ t: 'Un son qui change au passage', min: 7, b: [
  ['def', 'Effet Doppler', R`Variation de la fréquence **perçue** $f_R$ par rapport à la fréquence **émise** $f_E$, quand la distance entre l’émetteur et le récepteur varie. Le **décalage Doppler** est $\Delta f=f_R-f_E$.`],
  ['tab', 'Le sens du décalage', [['Ils se rapprochent', R`$f_R>f_E$ : son plus aigu, $\Delta f>0$`], ['Ils s’éloignent', R`$f_R<f_E$ : son plus grave, $\Delta f<0$`], ['Distance constante', R`$f_R=f_E$`]]],
  ['p', 'Une source qui avance **poursuit** ses propres crêtes : devant elle, les crêtes sont serrées ; derrière elle, elles sont écartées.'],
  ['act', 'sirene'],
  ['p', '**Applications :** radar de vitesse, échographie Doppler (vitesse du sang), vitesse d’un navire, vitesse d’éloignement d’une galaxie. Pour la lumière d’une étoile qui s’éloigne, les longueurs d’onde sont décalées vers le **rouge**.'],
  ['piege', 'La fréquence émise ne change pas : le conducteur entend toujours la même sirène. Et le son devient plus aigu, pas seulement plus fort.']],
  k: { q: 'Une ambulance s’éloigne. Le son perçu est…', o: ['plus grave', 'plus aigu', 'inchangé'], e: 'La fréquence perçue est plus petite que la fréquence émise.' } },
{ t: 'Établir la relation', min: 9, b: [
  ['p', R`Observateur **fixe**, émetteur mobile à la vitesse $v$ sur la droite qui les joint. L’onde se propage à la vitesse $c$, avec $v<c$. On suit deux crêtes émises à une période d’intervalle.`],
  ['dem', 'L’émetteur s’approche', [R`À $t=0$, l’émetteur est à la distance $d$ de l’observateur. La première crête arrive à $t_1=\dfrac dc$.`, R`La seconde crête est émise à $t=T_E$. L’émetteur a avancé de $vT_E$ : elle parcourt $d-vT_E$ et arrive à $t_2=T_E+\dfrac{d-vT_E}c$.`, R`La période perçue est $T_R=t_2-t_1=T_E-\dfrac{vT_E}c=T_E\left(1-\dfrac vc\right)$.`, R`Donc $f_R=\dfrac{f_E}{1-\frac vc}=f_E\,\dfrac c{c-v}$.`]],
  ['th', 'Résultat, observateur fixe', R`**Approche :** $f_R=f_E\,\dfrac c{c-v}$ et $\Delta f=f_E\,\dfrac v{c-v}$.
**Éloignement :** $f_R=f_E\,\dfrac c{c+v}$ et $\Delta f=-f_E\,\dfrac v{c+v}$.`],
  ['p', R`Si $v$ est très petite devant $c$, $|\Delta f|\approx f_E\,\dfrac vc$ dans les deux cas.`],
  ['meth', 'choisir la bonne formule', R`Vérifie avec le bon sens : en approche, $f_R$ doit être plus **grande** que $f_E$, donc le dénominateur doit être plus petit que le numérateur : $c-v$.`],
  ['piege', R`Ne retiens pas la formule sans la vérifier : une erreur de signe donne un son qui devient grave en approchant.`]],
  k: { q: R`Pour un émetteur qui s’approche, $T_R$ est…`, o: [R`plus petite que $T_E$`, R`plus grande que $T_E$`, R`égale à $T_E$`], e: 'La seconde crête a moins de chemin à faire.' } },
{ t: 'Mesurer une vitesse', min: 8, b: [
  ['ex', R`Un train passe en sifflant à $660\ \text{Hz}$. En approche, on mesure $720\ \text{Hz}$ ; $c=340\ \text{m/s}$. Quelle est sa vitesse ?`, [R`$f_R(c-v)=f_Ec$, donc $v=c\left(1-\dfrac{f_E}{f_R}\right)=c\,\dfrac{f_R-f_E}{f_R}$.`, R`$v=340\times\dfrac{60}{720}\approx28\ \text{m/s}$, soit environ $100\ \text{km/h}$.`]],
  ['p', R`**Quand l’onde se réfléchit** sur l’objet mobile (radar, échographie), le décalage est doublé. Pour une vitesse petite devant $c$ : $|\Delta f|\approx\dfrac{2f_Ev}c$. Cette relation est donnée dans les sujets.`],
  ['ex', R`Un sonar émet à $40\ \text{kHz}$ dans l’eau, où $c=1500\ \text{m/s}$. L’écho d’un navire est décalé de $80\ \text{Hz}$. Quelle est sa vitesse ?`, [R`$v=\dfrac{c\,\Delta f}{2f_E}=\dfrac{1500\times80}{2\times40\,000}=1{,}5\ \text{m/s}$.`]],
  ['p', R`**En astronomie :** pour une vitesse $v$ petite devant la vitesse de la lumière, $\dfrac{\Delta\lambda}\lambda\approx\dfrac vc$. Une longueur d’onde qui augmente indique un éloignement.`],
  ['piege', R`Convertis les kHz en Hz, et la vitesse en m/s. Pour l’expression exacte, on divise par $f_R$ en approche, et non par $f_E$.`]],
  k: { q: R`Le décalage de fréquence d’un écho double. La vitesse de l’objet…`, o: ['double', 'est divisée par deux', 'est multipliée par quatre'], e: R`$|\Delta f|$ est proportionnel à $v$.` } }
],
QUESTIONS: [
  ['obs', 'cou', 'Quand observe-t-on un effet Doppler ?', ['Quand la distance entre émetteur et récepteur varie', 'Quand la source est intense', 'Quand l’onde est diffractée', 'Quand le récepteur est loin'], 'Il faut un mouvement relatif.'],
  ['obs', 'jus', 'Une moto s’approche. La fréquence perçue est…', ['plus grande que la fréquence émise', 'plus petite', 'égale', 'nulle'], 'Les crêtes arrivent plus rapprochées.'],
  ['obs', 'jus', 'La lumière d’une galaxie est décalée vers le rouge. Que conclure ?', ['Elle s’éloigne', 'Elle s’approche', 'Elle est froide', 'Elle est immobile'], 'La longueur d’onde perçue est plus grande.'],
  ['obs', 'jus', 'Une voiture tourne autour de toi à distance constante, en klaxonnant. Tu entends…', ['la fréquence émise', 'un son plus aigu', 'un son plus grave', 'un son qui varie'], 'La distance ne change pas.'],
  ['eta', 'loi', R`Émetteur en approche, observateur fixe. Quelle est l’expression de $f_R$ ?`, [R`$f_E\,\dfrac c{c-v}$`, R`$f_E\,\dfrac c{c+v}$`, R`$f_E\,\dfrac{c-v}c$`, R`$f_E\,\dfrac vc$`], R`Le dénominateur est plus petit que $c$, donc $f_R>f_E$.`],
  ['eta', 'cal', R`$f_E=600\ \text{Hz}$, $v=40\ \text{m/s}$, $c=340\ \text{m/s}$, en approche. Que vaut $f_R$ ?`, [R`$680\ \text{Hz}$`, R`$537\ \text{Hz}$`, R`$640\ \text{Hz}$`, R`$529\ \text{Hz}$`], R`$600\times\dfrac{340}{300}$.`],
  ['eta', 'jus', R`Pendant une période $T_E$, de combien avance l’émetteur ?`, [R`$vT_E$`, R`$cT_E$`, R`$\dfrac v{T_E}$`, R`$(c-v)T_E$`], 'Vitesse multipliée par durée.'],
  ['vit', 'cal', R`$f_E=1000\ \text{Hz}$ et $\Delta f=50\ \text{Hz}$, avec $|\Delta f|\approx f_E\dfrac vc$ et $c=340\ \text{m/s}$. Que vaut $v$ ?`, [R`$17\ \text{m/s}$`, R`$6{,}8\ \text{m/s}$`, R`$34\ \text{m/s}$`, R`$50\ \text{m/s}$`], R`$340\times\dfrac{50}{1000}$.`],
  ['vit', 'jus', 'Pourquoi y a-t-il un facteur 2 pour un radar ?', ['L’onde fait un aller et un retour sur un objet mobile', 'Il y a deux radars', 'La lumière va deux fois plus vite', 'On mesure deux voitures'], 'L’objet reçoit une onde déjà décalée, puis la renvoie en mouvement.'],
  ['vit', 'uni', R`$28\ \text{m/s}$ correspondent à environ…`, [R`$100\ \text{km/h}$`, R`$7{,}8\ \text{km/h}$`, R`$28\ \text{km/h}$`, R`$280\ \text{km/h}$`], R`On multiplie par $3{,}6$.`]
],
OFFICIELS: [off('g1', 'Mesurer l’effet Doppler avec deux téléphones (exercice A)'), off('ag1', 'L’effet Doppler au service des bateaux (exercice B)')],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Une voiture de course', min: 20, intro: R`Une voiture roule en ligne droite vers un spectateur fixe, puis s’éloigne, à la vitesse constante $v=75\ \text{m/s}$. Son moteur émet un son de $400\ \text{Hz}$. $c=340\ \text{m/s}$.`, q: [
  { s: 'obs', q: '**1.** Décrire ce qu’entend le spectateur, avant et après le passage.', h: 'Aigu ou grave ?', c: ['Avant le passage, la voiture s’approche : le son est plus aigu que le son émis. Après, elle s’éloigne : le son est plus grave. La hauteur baisse au moment du passage.'], g: [[4, 'Les deux situations sont décrites', 'jus']] },
  { s: 'eta', q: '**2.** Calculer les deux fréquences perçues.', h: 'Une formule par situation.', c: [R`Approche : $f_R=400\times\dfrac{340}{340-75}\approx513\ \text{Hz}$.`, R`Éloignement : $f_R=400\times\dfrac{340}{340+75}\approx328\ \text{Hz}$.`], g: [[3, 'La fréquence en approche est juste', 'cal'], [3, 'La fréquence en éloignement est juste', 'cal']] },
  { s: 'eta', q: '**3.** Calculer les deux décalages. Sont-ils opposés ?', h: 'Fréquence perçue moins fréquence émise.', c: [R`$\Delta f_1=513-400=+113\ \text{Hz}$ et $\Delta f_2=328-400=-72\ \text{Hz}$.`, R`Ils ne sont pas opposés : $v$ n’est pas négligeable devant $c$, donc $c-v$ et $c+v$ sont très différents.`], g: [[2, 'Les décalages sont justes, avec leurs signes', 'cal'], [3, 'La différence est expliquée', 'jus']] },
  { s: 'vit', q: R`**4.** Une autre voiture, de même fréquence émise, est perçue à $450\ \text{Hz}$ en approche. Quelle est sa vitesse ?`, h: R`Isole $v$.`, c: [R`$f_R=f_E\dfrac c{c-v}\iff v=c\,\dfrac{f_R-f_E}{f_R}=340\times\dfrac{50}{450}\approx38\ \text{m/s}$, soit environ $136\ \text{km/h}$.`], g: [[3, 'L’expression littérale est établie', 'loi'], [2, 'La valeur est juste', 'cal']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Un drone qui klaxonne', min: 35, intro: R`Un drone muni d’un avertisseur de fréquence $f_E=2{,}000\ \text{kHz}$ vole en ligne droite vers un micro fixe, à la vitesse constante $v$. La vitesse du son est $c=340\ \text{m/s}$. Le micro enregistre $f_R=2{,}091\ \text{kHz}$.`, q: [
  { s: 'obs', q: '**1.** Le résultat est-il cohérent avec le mouvement du drone ?', h: 'Compare les fréquences.', c: [R`$f_R>f_E$ : le son est plus aigu, ce qui correspond à un émetteur qui **s’approche**. C’est cohérent.`], g: [[3, 'La cohérence est justifiée', 'jus']] },
  { s: 'eta', q: R`**2.** À $t=0$, le drone est à la distance $d$ du micro et émet une première crête. Il émet la suivante à $t=T_E$. Exprimer les dates d’arrivée $t_1$ et $t_2$ au micro.`, h: R`Entre les deux, le drone a avancé de $vT_E$.`, c: [R`$t_1=\dfrac dc$.`, R`À $t=T_E$, le drone est à la distance $d-vT_E$ : $t_2=T_E+\dfrac{d-vT_E}c$.`], g: [[2, 'La première date est juste', 'loi'], [3, 'La seconde est justifiée', 'jus']] },
  { s: 'eta', q: R`**3.** En déduire $T_R$, puis montrer que $f_R=f_E\,\dfrac c{c-v}$.`, h: R`$T_R=t_2-t_1$.`, c: [R`$T_R=T_E+\dfrac{d-vT_E}c-\dfrac dc=T_E\left(1-\dfrac vc\right)=T_E\,\dfrac{c-v}c$.`, R`$f_R=\dfrac1{T_R}=\dfrac1{T_E}\times\dfrac c{c-v}=f_E\,\dfrac c{c-v}$.`], g: [[2, 'La période perçue est juste', 'cal'], [2, 'La relation est démontrée', 'loi']] },
  { s: 'vit', q: '**4.** Calculer la vitesse du drone, en m/s puis en km/h.', h: 'Isole la vitesse avant de calculer.', c: [R`$v=c\,\dfrac{f_R-f_E}{f_R}=340\times\dfrac{0{,}091}{2{,}091}\approx14{,}8\ \text{m/s}$, soit environ $53\ \text{km/h}$.`], g: [[2, 'L’expression littérale est juste', 'loi'], [2, 'Les valeurs sont justes', 'uni']] },
  { s: 'vit', q: '**5.** Le drone dépasse le micro et s’éloigne à la même vitesse. Quelle fréquence le micro enregistre-t-il ?', h: R`Remplace $c-v$ par $c+v$.`, c: [R`$f_R'=2{,}000\times\dfrac{340}{340+14{,}8}\approx1{,}917\ \text{kHz}$, plus grave que le son émis.`], g: [[4, 'La fréquence est juste et commentée', 'cal']] }] }
]
};
