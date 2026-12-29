CH.h1 = {
slug: 'mesure', court: 'la mesure et les incertitudes', sur: 'sur la mesure et les incertitudes', debut: 'Commence la mesure et les incertitudes', src: ['progh'], ess: 2,
note: 'Les séries de mesures sont inventées pour l’appli. Les formules d’incertitudes composées sont fournies dans les sujets.',
act: { ec: 12 },
ACT: {
  zscore() {
    const m = act.ec / 10, X = v => 160 + v * 38; let p = ''; for (let i = -40; i <= 40; i++) p += (i > -40 ? 'L' : 'M') + X(i / 10).toFixed(1) + ' ' + (120 - 95 * Math.exp(-i * i / 200)).toFixed(1);
    return `<h3>Compatible ou non ?</h3><svg viewBox="0 0 320 155" role="img" aria-label="Position de la valeur de référence par rapport à la mesure"><rect x="${X(-2)}" y="15" width="${X(2) - X(-2)}" height="105" fill="var(--pale)"/><path d="M8 120H312" stroke="var(--encre)"/><path d="${p}" fill="none" stroke="var(--bleu)" stroke-width="3"/><path d="M${X(m)} 15V126" stroke="var(--orange)" stroke-width="3"/><text x="${X(0)}" y="138" text-anchor="middle">mesure</text><text x="${X(-2)}" y="138" text-anchor="middle">−2u</text><text x="${X(2)}" y="138" text-anchor="middle">+2u</text></svg><label>Écart à la référence : <b>${nb(m, 1)} u</b><input type="range" data-i="ec" min="0" max="40" step="1" value="${act.ec}"></label><p>Le quotient vaut <b>${nb(m, 1)}</b>. ${m <= 2 ? 'Il est inférieur à 2 : la mesure est compatible avec la référence.' : 'Il dépasse 2 : la mesure n’est pas compatible avec la référence.'}</p>`;
  }
},
COMP: {
  ser: ['Exploiter une série de mesures', 1, 'Fais dix mesures de ton temps de réaction et trace l’histogramme.'],
  inc: ['Évaluer une incertitude-type', 2, 'Écris la formule de type A, puis deux exemples de type B.'],
  res: ['Écrire et comparer un résultat', 3, 'Réécris cinq résultats avec le bon nombre de chiffres, puis calcule le quotient.']
},
LECONS: [
{ t: 'Des mesures qui varient', min: 7, b: [
  ['p', 'Si tu mesures dix fois la même durée avec un chronomètre, tu n’obtiens pas dix fois la même valeur. Cette **variabilité** est normale. Elle vient de l’opérateur, de l’appareil, de la méthode et de l’environnement.'],
  ['tab', 'Résumer une série de n mesures', [['Moyenne', R`$\bar x=\dfrac{x_1+\cdots+x_n}n$ : la meilleure estimation`], ['Écart type', R`$s=\sqrt{\dfrac{\sum(x_i-\bar x)^2}{n-1}}$ : la dispersion`], ['Histogramme', 'Le nombre de mesures dans chaque intervalle']]],
  ['p', R`Ta calculatrice propose souvent deux écarts types. Pour une série de mesures, prends celui qui divise par $n-1$, souvent noté $s$ ou $S_x$.`],
  ['ex', 'Deux élèves mesurent la même longueur. Élève A : 20,1 ; 20,2 ; 20,1 ; 20,0 cm. Élève B : 19,6 ; 20,5 ; 20,1 ; 20,2 cm. Comparer.', ['Les deux moyennes valent 20,1 cm.', R`Écarts types : $s_A\approx0{,}08\ \text{cm}$ et $s_B\approx0{,}37\ \text{cm}$. Les mesures de B sont plus **dispersées** : sa méthode est moins fidèle.`]],
  ['piege', 'Une série peu dispersée peut être fausse : si le zéro de la règle est décalé, toutes les mesures le sont aussi.']],
  k: { q: 'Que mesure l’écart type ?', o: ['La dispersion des mesures', 'La vraie valeur', 'Le nombre de mesures'], e: 'Il est petit quand les valeurs sont groupées.' } },
{ t: 'L’incertitude-type', min: 9, b: [
  ['def', 'Incertitude-type', R`Notée $u(x)$, elle estime la dispersion des valeurs que l’on pourrait raisonnablement attribuer à la grandeur mesurée. Elle a la **même unité** que $x$.`],
  ['th', 'Type A : on dispose d’une série', R`Pour $n$ mesures indépendantes : $u(\bar x)=\dfrac s{\sqrt n}$.`],
  ['th', 'Type B : on n’a qu’une mesure', R`On utilise les informations sur l’appareil. Si la valeur est sûrement entre $x-a$ et $x+a$, on prend souvent $u(x)=\dfrac a{\sqrt3}$.`],
  ['ex', R`Une règle est graduée en millimètres. On lit $12{,}4\ \text{cm}$, à une demi-graduation près. Évaluer l’incertitude-type.`, [R`$a=0{,}5\ \text{mm}$, donc $u=\dfrac{0{,}5}{\sqrt3}\approx0{,}3\ \text{mm}=0{,}03\ \text{cm}$. C’est une évaluation de type B.`]],
  ['p', R`**Incertitudes composées.** Si $v=\dfrac dt$, le sujet donne par exemple : $\dfrac{u(v)}v=\sqrt{\left(\dfrac{u(d)}d\right)^2+\left(\dfrac{u(t)}t\right)^2}$. On remplace, puis on multiplie par $v$.`],
  ['p', R`**Avec Python**, on peut tirer au hasard des milliers de couples $(d\,;t)$ dans leurs intervalles, calculer $v$ à chaque fois, puis prendre l’écart type des résultats. Cette simulation donne la même information que la formule.`],
  ['piege', R`Pour diviser l’incertitude de type A par $2$, il faut $4$ fois plus de mesures, à cause de $\sqrt n$.`]],
  k: { q: R`$s=0{,}30\ \text s$ et $n=9$. Que vaut $u(\bar t)$ ?`, o: [R`$0{,}10\ \text s$`, R`$0{,}03\ \text s$`, R`$0{,}90\ \text s$`], e: R`$\dfrac{0{,}30}3$.` } },
{ t: 'Écrire et comparer un résultat', min: 8, b: [
  ['meth', 'écrire un résultat', R`1. Arrondis l’incertitude-type à un ou deux chiffres significatifs.
2. Arrondis la valeur au **même rang** décimal.
3. Donne les deux avec leur unité.`],
  ['ex', R`$\bar v=342{,}386\ \text{m/s}$ et $u=2{,}13\ \text{m/s}$. Écrire le résultat.`, [R`$u(v)=2\ \text{m/s}$, donc $v=342\ \text{m/s}$, avec $u(v)=2\ \text{m/s}$.`]],
  ['th', 'Comparer à une valeur de référence', R`On calcule le quotient $\dfrac{|x_{\text{mes}}-x_{\text{ref}}|}{u(x)}$. S’il est inférieur ou égal à $2$, la mesure est considérée comme **compatible** avec la référence.`],
  ['act', 'zscore'],
  ['ex', R`On mesure $g=9{,}77\ \text{m/s}^2$, avec $u(g)=0{,}03\ \text{m/s}^2$. La référence est $9{,}81\ \text{m/s}^2$. Conclure.`, [R`$\dfrac{|9{,}77-9{,}81|}{0{,}03}\approx1{,}3\leqslant2$ : la mesure est compatible avec la valeur de référence.`]],
  ['p', 'Si le quotient dépasse 2, on cherche une erreur : protocole, appareil mal réglé, ou incertitude sous-estimée.'],
  ['piege', R`Écrire $v=342{,}386\pm2\ \text{m/s}$ n’a pas de sens : les décimales sont inconnues.`]],
  k: { q: 'Le quotient vaut 3,5. Que conclure ?', o: ['La mesure n’est pas compatible avec la référence', 'La mesure est excellente', 'La référence est fausse'], e: 'On dépasse le seuil de 2.' } }
],
QUESTIONS: [
  ['ser', 'cou', 'Quelle grandeur est la meilleure estimation après une série de mesures ?', ['La moyenne', 'La première mesure', 'La plus grande', 'L’écart type'], 'L’écart type renseigne sur la dispersion.'],
  ['ser', 'jus', 'Deux séries ont la même moyenne. La première a un écart type plus petit. Elle est…', ['moins dispersée', 'plus proche de la vraie valeur, à coup sûr', 'plus longue', 'fausse'], 'Une erreur systématique peut toucher les deux séries.'],
  ['ser', 'cal', 'Mesures : 4,8 ; 5,0 ; 5,2. Quelle est la moyenne ?', ['5,0', '4,9', '5,1', '15,0'], R`$\dfrac{15{,}0}3$.`],
  ['inc', 'loi', 'Quelle est l’incertitude-type sur la moyenne de n mesures ?', [R`$\dfrac s{\sqrt n}$`, R`$\dfrac sn$`, R`$s\sqrt n$`, R`$s^2$`], 'C’est l’évaluation de type A.'],
  ['inc', 'cou', 'Une évaluation de type B utilise…', ['les informations sur l’appareil', 'une longue série de mesures', 'une moyenne', 'un histogramme'], 'On l’emploie quand on n’a qu’une mesure.'],
  ['inc', 'cal', R`Un appareil donne une valeur à $\pm0{,}6\ \text V$ près. Quelle est l’incertitude-type, avec $\dfrac a{\sqrt3}$ ?`, [R`Environ $0{,}35\ \text V$`, R`$0{,}6\ \text V$`, R`$0{,}2\ \text V$`, R`Environ $1{,}04\ \text V$`], R`$\dfrac{0{,}6}{\sqrt3}\approx0{,}35$.`],
  ['inc', 'jus', 'Par combien multiplier le nombre de mesures pour diviser l’incertitude par 3 ?', ['9', '3', '6', '27'], R`À cause de $\sqrt n$.`],
  ['res', 'uni', R`$u(m)=0{,}04\ \text g$ et $m=12{,}5837\ \text g$. Comment écrire $m$ ?`, [R`$12{,}58\ \text g$`, R`$12{,}5837\ \text g$`, R`$12{,}6\ \text g$`, R`$13\ \text g$`], 'On garde le même rang que l’incertitude.'],
  ['res', 'cal', R`$x=50{,}0$, $x_{\text{ref}}=51{,}2$, $u=0{,}8$. Que vaut le quotient ?`, [R`$1{,}5$`, R`$0{,}96$`, R`$1{,}2$`, R`$0{,}67$`], R`$\dfrac{1{,}2}{0{,}8}$ : compatible.`],
  ['res', 'jus', 'Le quotient vaut 0,4. Que conclure ?', ['Mesure et référence sont compatibles', 'La mesure est fausse', 'Il faut recommencer', 'L’incertitude est nulle'], R`$0{,}4\leqslant2$.`]
],
OFFICIELS: [off('me1', 'Comparer un résultat graphique et un calcul (exercice A, questions 5 à 7)')],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'La période d’un pendule', min: 20, intro: R`Un élève mesure dix fois la période d’un pendule, en secondes : $1{,}42$ ; $1{,}45$ ; $1{,}39$ ; $1{,}41$ ; $1{,}44$ ; $1{,}43$ ; $1{,}40$ ; $1{,}42$ ; $1{,}46$ ; $1{,}38$. La valeur théorique est $1{,}419\ \text s$.`, q: [
  { s: 'ser', q: '**1.** Calculer la moyenne et l’écart type.', h: 'Mode statistique de la calculatrice.', c: [R`$\bar T=\dfrac{14{,}20}{10}=1{,}420\ \text s$ et $s\approx0{,}026\ \text s$.`], g: [[2, 'La moyenne est juste', 'cal'], [3, 'L’écart type est le bon, avec son unité', 'uni']] },
  { s: 'inc', q: '**2.** Évaluer l’incertitude-type sur la moyenne. De quel type est cette évaluation ?', h: R`Divise par $\sqrt{10}$.`, c: [R`$u(\bar T)=\dfrac{0{,}026}{\sqrt{10}}\approx0{,}008\ \text s$. C’est une évaluation de **type A**, car elle s’appuie sur une série.`], g: [[3, 'L’incertitude est juste', 'cal'], [2, 'Le type est justifié', 'jus']] },
  { s: 'res', q: '**3.** Écrire correctement le résultat, puis le comparer à la valeur théorique.', h: 'Même rang décimal.', c: [R`$T=1{,}420\ \text s$, avec $u(T)=0{,}008\ \text s$.`, R`$\dfrac{|1{,}420-1{,}419|}{0{,}008}\approx0{,}1\leqslant2$ : la mesure est compatible avec la théorie.`], g: [[2, 'L’écriture respecte les chiffres significatifs', 'uni'], [3, 'Le quotient est calculé et interprété', 'jus']] },
  { s: 'inc', q: '**4.** Proposer une méthode pour réduire l’incertitude sans changer de chronomètre.', h: 'On peut mesurer plusieurs périodes d’un coup.', c: ['On mesure la durée de vingt périodes, puis on divise par vingt. L’erreur de déclenchement est divisée par vingt.', 'On peut aussi augmenter le nombre de mesures, mais le gain est plus lent.'], g: [[5, 'La méthode est pertinente et expliquée', 'jus']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Mesurer la vitesse du son', min: 30, intro: R`Deux micros sont séparés de $d=1{,}700\ \text m$. Un claquement est détecté par le premier, puis par le second, avec un retard $\Delta t$. Cinq mesures, en millisecondes : $4{,}96$ ; $5{,}02$ ; $4{,}91$ ; $4{,}99$ ; $4{,}97$. La distance est connue à $\pm5\ \text{mm}$ près. L’air est à $20\ °\text C$ ; valeur de référence : $343\ \text{m/s}$.
**Formule fournie :** $\dfrac{u(v)}v=\sqrt{\left(\dfrac{u(d)}d\right)^2+\left(\dfrac{u(\Delta t)}{\Delta t}\right)^2}$.`, q: [
  { s: 'ser', q: '**1.** Calculer le retard moyen, puis la vitesse du son mesurée.', h: 'Convertis les millisecondes.', c: [R`$\overline{\Delta t}=\dfrac{24{,}85}5=4{,}97\ \text{ms}$.`, R`$v=\dfrac{1{,}700}{4{,}97\times10^{-3}}\approx342\ \text{m/s}$.`], g: [[2, 'Le retard moyen est juste', 'cal'], [2, 'La vitesse est juste, en m/s', 'uni']] },
  { s: 'inc', q: '**2.** Évaluer l’incertitude-type sur le retard.', h: 'Type A.', c: [R`$s\approx0{,}041\ \text{ms}$, donc $u(\Delta t)=\dfrac{0{,}041}{\sqrt5}\approx0{,}018\ \text{ms}$.`], g: [[4, 'L’écart type et l’incertitude sont justes', 'cal']] },
  { s: 'inc', q: '**3.** Évaluer l’incertitude-type sur la distance.', h: R`Type B, avec $\dfrac a{\sqrt3}$.`, c: [R`$u(d)=\dfrac5{\sqrt3}\approx2{,}9\ \text{mm}$.`], g: [[3, 'La formule de type B est bien utilisée', 'loi']] },
  { s: 'inc', q: '**4.** Calculer l’incertitude-type sur la vitesse. Quelle mesure pèse le plus ?', h: 'Compare les deux termes sous la racine.', c: [R`$\dfrac{u(d)}d=\dfrac{2{,}9}{1700}\approx0{,}0017$ et $\dfrac{u(\Delta t)}{\Delta t}=\dfrac{0{,}018}{4{,}97}\approx0{,}0036$.`, R`$\dfrac{u(v)}v\approx\sqrt{0{,}0017^2+0{,}0036^2}\approx0{,}0040$, donc $u(v)\approx1{,}4\ \text{m/s}$.`, 'Le **retard** pèse le plus. C’est lui qu’il faut mieux mesurer, par exemple en éloignant les micros.'], g: [[3, 'Le calcul est juste', 'cal'], [2, 'Le terme dominant est identifié', 'jus']] },
  { s: 'res', q: '**5.** Écrire le résultat et le comparer à la référence.', h: 'Quotient et seuil de 2.', c: [R`$v=342{,}1\ \text{m/s}$, avec $u(v)=1{,}4\ \text{m/s}$.`, R`$\dfrac{|342{,}1-343|}{1{,}4}\approx0{,}7\leqslant2$ : la mesure est compatible avec la référence.`], g: [[2, 'Le résultat est bien écrit', 'uni'], [2, 'La compatibilité est justifiée', 'jus']] }] }
]
};
