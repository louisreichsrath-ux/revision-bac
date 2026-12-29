CH.s8 = {
slug: 'asservis', court: 'les systèmes asservis', sur: 'sur les systèmes asservis', debut: 'Commence les systèmes asservis', src: ['progs'], ess: 2,
note: 'Le programme limite l’étude calculatoire au régime permanent, avec un correcteur proportionnel. Les systèmes chiffrés sont inventés pour l’appli.',
act: { kp: 2 },
ACT: {
  gain() {
    const K = act.kp, fin = K / (1 + K), tau = 2 / (1 + K), X = t => 25 + t * 48, Y = s => 150 - s * 120; let p = '';
    for (let i = 0; i <= 60; i++) p += (i ? 'L' : 'M') + X(i / 10).toFixed(1) + ' ' + Y(fin * (1 - Math.exp(-i / 10 / tau))).toFixed(1);
    return `<h3>Règle le correcteur</h3><p>La consigne vaut 1. Le modèle utilisé est du premier ordre, avec un gain de 1 et un retour unitaire.</p><svg viewBox="0 0 330 175" role="img" aria-label="Réponse pour K égal ${nb(K)}, valeur finale ${nb(fin, 2)}"><path d="M25 10V150H320" fill="none" stroke="var(--encre)" stroke-width="1.5"/><path d="M25 ${Y(1)}H320" stroke="var(--orange)" stroke-width="2" stroke-dasharray="6 5"/><path d="${p}" fill="none" stroke="var(--bleu)" stroke-width="3"/><text x="30" y="22" fill="currentColor">Consigne</text><text x="225" y="168" fill="currentColor">Temps (s)</text></svg><label>Correcteur K = <b>${nb(K)}</b><input type="range" data-i="kp" min="0.5" max="20" step="0.5" value="${K}"></label><p>Valeur finale : <b>${nb(fin, 2)}</b>. Erreur statique : <b>${nb(100 / (1 + K))} %</b>. ${K >= 19 ? 'L’erreur est faible, mais elle n’est pas nulle.' : 'Augmente K : que devient l’erreur ?'}</p>`;
  }
},
COMP: {
  voc: ['Vocabulaire et schéma-bloc', 1, 'Décris un radiateur à thermostat avec les mots consigne, sortie, erreur et perturbation.'],
  btf: ['Relation entre consigne et sortie', 2, 'Refais la démonstration de la boucle fermée en partant de l’erreur.'],
  err: ['Erreur statique et correcteur', 3, 'Calcule l’erreur pour trois valeurs de K et compare.'],
  per: ['Lire les performances sur une courbe', 4, 'Trace une réponse et repère valeur finale, dépassement et temps de réponse.']
},
LECONS: [
{ t: 'Pourquoi asservir ?', min: 8, b: [
  ['def', 'Système asservi', 'Système qui **mesure** sa sortie, la **compare** à la consigne et agit pour réduire l’écart.'],
  ['p', 'Un grille-pain à minuterie ne mesure pas la couleur du pain : c’est une commande en **chaîne directe**. Un régulateur de vitesse mesure la vitesse et corrige sans cesse : c’est une commande en **boucle fermée**.'],
  ['tab', 'Les mots à connaître', [['Consigne', 'La valeur demandée'], ['Sortie', 'La valeur réellement obtenue'], ['Capteur', 'Il mesure la sortie'], ['Comparateur', 'Il calcule l’erreur : consigne moins mesure'], ['Correcteur', 'Il transforme l’erreur en ordre de commande'], ['Perturbation', 'Une action extérieure qui modifie la sortie : une côte, le vent']]],
  ['ex', 'Décrire un régulateur de vitesse de voiture avec ces mots.', ['**Consigne :** la vitesse choisie, 110 km/h.', '**Sortie :** la vitesse réelle.', '**Capteur :** le capteur de vitesse des roues.', '**Erreur :** 110 km/h moins la vitesse mesurée.', '**Correcteur :** le calculateur, qui demande plus ou moins de puissance au moteur.', '**Perturbation :** la pente de la route ou le vent.']],
  ['piege', 'La perturbation n’est pas l’erreur. La perturbation est une **cause** extérieure, l’erreur est l’**écart** qui en résulte.']],
  k: { q: 'Que fait le comparateur ?', o: ['Il calcule consigne moins mesure', 'Il mesure la sortie', 'Il alimente le moteur'], e: 'Sa sortie est l’erreur, envoyée au correcteur.' } },
{ t: 'Du schéma-bloc à la formule', min: 11, b: [
  ['p', R`Dans un schéma-bloc, chaque rectangle multiplie son entrée par un **gain**. Un cercle fait une somme ou une différence. On travaille ici en **régime permanent** : la sortie ne varie plus.`],
  ['p', '```\nE →(+)─ ε →[ K ]→[ A ]─┬→ S\n    (−)                │\n     └──────[ B ]──────┘\n```'],
  ['tab', 'Lire ce schéma', [[R`$E$ et $S$`, 'Consigne et sortie'], [R`$\varepsilon$`, 'Erreur, ou écart, en sortie du comparateur'], [R`$K$`, 'Gain du correcteur proportionnel'], [R`$A$`, 'Gain du système commandé'], [R`$B$`, 'Gain du capteur']]],
  ['ex', R`Exprimer $S$ en fonction de $E$.`, [
    R`**Chaîne directe :** $S=KA\,\varepsilon$.`, R`**Comparateur :** $\varepsilon=E-BS$.`,
    R`On remplace : $S=KA(E-BS)$, donc $S+KAB\,S=KA\,E$.`, R`$S=\dfrac{KA}{1+KAB}\,E$.`]],
  ['th', 'Gain en boucle fermée', R`$\dfrac SE=\dfrac{\text{gain de la chaîne directe}}{1+\text{gain de la boucle ouverte}}=\dfrac{KA}{1+KAB}$`],
  ['p', R`Le gain de la **boucle ouverte** est le produit de tous les gains de la boucle : $KAB$. Si $KAB$ est très grand devant $1$, alors $S\approx\dfrac EB$ : la sortie dépend surtout du capteur, d’où l’importance d’un bon capteur.`],
  ['piege', 'Le signe est + au dénominateur car le comparateur fait une **différence**.']],
  k: { q: R`Quel est le gain en boucle fermée si $K=3$, $A=3$ et $B=1$ ?`, o: [R`$0{,}9$`, R`$9$`, R`$1$`], e: R`$\dfrac{9}{1+9}=0{,}9$.` } },
{ t: 'L’erreur statique et le correcteur proportionnel', min: 11, b: [
  ['def', 'Correcteur proportionnel', R`Il multiplie l’erreur par un gain $K$ : plus l’écart est grand, plus il agit.`],
  ['def', 'Erreur statique', 'Écart qui subsiste entre la consigne et la mesure une fois le régime permanent atteint.'],
  ['ex', R`Exprimer l’erreur statique du schéma précédent.`, [R`$\varepsilon=E-BS=E-\dfrac{KAB}{1+KAB}E$.`, R`$\varepsilon=\dfrac{E}{1+KAB}$.`, R`Pour $KAB=9$, l’erreur vaut $10\ \%$ de la consigne.`]],
  ['act', 'gain'],
  ['p', R`**Pourquoi l’erreur n’est-elle pas nulle ?** Dans ce modèle, si l’erreur était nulle, la commande $K\varepsilon$ serait nulle aussi, et la sortie retomberait à zéro. Il faut donc un petit écart pour entretenir l’action.`],
  ['tab', 'Le compromis', [['K faible', 'Réponse lente, erreur importante'], ['K élevé', 'Erreur plus faible, mais risque de dépassements et d’oscillations sur un système réel']]],
  ['piege', R`Avec ce modèle, augmenter $K$ **réduit** l’erreur sans l’annuler. Écris « diminue », pas « supprime ».`]],
  k: { q: 'Un correcteur proportionnel plus fort…', o: ['réduit l’erreur statique', 'annule toujours l’erreur', 'augmente l’erreur statique'], e: R`$\varepsilon=\dfrac{E}{1+KAB}$ diminue quand $K$ augmente.` } },
{ t: 'Lire une courbe et choisir un réglage', min: 9, b: [
  ['tab', 'Trois performances', [['Stabilité', 'La sortie se stabilise autour d’une valeur finale, sans osciller sans fin'], ['Rapidité', 'Le temps de réponse à 5 % : durée au bout de laquelle la sortie reste à moins de 5 % de sa valeur finale'], ['Précision', 'L’écart final avec la consigne']]],
  ['def', 'Dépassement', R`$D=\dfrac{s_{\max}-s_{\text{finale}}}{s_{\text{finale}}}$, souvent donné en pourcentage.`],
  ['meth', 'choisir un correcteur', '1. Relever dans le cahier des charges chaque critère et sa limite.\n2. Lire sur chaque courbe la valeur finale, le dépassement et le temps de réponse.\n3. Éliminer les réglages qui ne respectent pas un critère, en disant lequel.\n4. Conclure avec des valeurs.'],
  ['ex', R`Une réponse a pour consigne $10$, pour valeur finale $9{,}6$ et pour maximum $10{,}8$. Calculer l’erreur relative et le dépassement.`, [R`Erreur relative : $\dfrac{10-9{,}6}{10}=4\ \%$.`, R`Dépassement : $\dfrac{10{,}8-9{,}6}{9{,}6}=12{,}5\ \%$.`]],
  ['piege', 'Le dépassement et le temps de réponse à 5 % se mesurent par rapport à la **valeur finale**. L’erreur se mesure par rapport à la **consigne**.']],
  k: { q: 'Le temps de réponse à 5 % se lit par rapport…', o: ['à la valeur finale', 'à la consigne, dans tous les cas', 'au maximum'], e: 'On trace une bande de ± 5 % autour de la valeur finale.' } }
],
QUESTIONS: [
  ['voc', 'cou', 'Qu’est-ce qui distingue une boucle fermée d’une chaîne directe ?', ['La sortie est mesurée et comparée à la consigne', 'Il y a un moteur', 'Il n’y a pas de consigne', 'Elle consomme moins'], 'La boucle de retour contient un capteur.'],
  ['voc', 'jus', 'Un drone doit rester à 10 m. Une rafale le fait descendre. La rafale est…', ['une perturbation', 'une consigne', 'une erreur', 'un correcteur'], 'C’est une cause extérieure. L’erreur est l’écart d’altitude qui en résulte.'],
  ['voc', 'cou', 'Que reçoit le correcteur en entrée ?', ['L’erreur', 'La sortie', 'La perturbation', 'La puissance du moteur'], 'Il transforme l’erreur en ordre de commande.'],
  ['voc', 'sch', 'Où se place le capteur dans le schéma-bloc ?', ['Dans la chaîne de retour', 'Avant la consigne', 'Entre le correcteur et le moteur', 'Après la perturbation, en dehors de la boucle'], 'Il ramène l’image de la sortie vers le comparateur.'],
  ['btf', 'loi', R`Chaîne directe de gain $G$, retour de gain $B$. Le gain en boucle fermée est…`, [R`$\dfrac{G}{1+GB}$`, R`$\dfrac{G}{1-GB}$`, R`$\dfrac{1}{1+GB}$`, R`$G+B$`], R`On part de $S=G(E-BS)$.`],
  ['btf', 'cal', R`$K=4$, $A=5$, $B=1$. Que vaut $\dfrac SE$ ?`, [R`$\dfrac{20}{21}$`, R`$20$`, R`$\dfrac{1}{21}$`, R`$\dfrac{20}{19}$`], R`$\dfrac{KA}{1+KAB}=\dfrac{20}{21}$.`],
  ['btf', 'jus', R`Si $KAB$ est très grand devant $1$, la sortie vaut environ…`, [R`$\dfrac EB$`, R`$KA\,E$`, R`$0$`, R`$B\,E$`], R`$\dfrac{KA}{1+KAB}\approx\dfrac{KA}{KAB}=\dfrac1B$.`],
  ['btf', 'cou', 'Le régime permanent, c’est quand…', ['la sortie ne varie plus', 'le système démarre', 'la consigne est nulle', 'le système oscille'], 'Avant, on parle de régime transitoire.'],
  ['err', 'loi', R`Quelle est l’erreur statique avec une boucle ouverte de gain $KAB$ ?`, [R`$\dfrac{E}{1+KAB}$`, R`$\dfrac{KAB\,E}{1+KAB}$`, R`$KAB\,E$`, R`$E(1+KAB)$`], R`$\varepsilon=E-BS$.`],
  ['err', 'cal', R`Le gain de boucle ouverte vaut $24$. Quelle est l’erreur statique relative ?`, [R`$4\ \%$`, R`$24\ \%$`, R`$96\ \%$`, R`$1\ \%$`], R`$\dfrac{1}{1+24}=\dfrac1{25}=4\ \%$.`],
  ['err', 'jus', 'Quel est le risque si on augmente beaucoup K sur un système réel ?', ['Des oscillations', 'Une erreur plus grande', 'Une réponse toujours plus lente', 'La consigne change'], 'La précision s’améliore, mais la stabilité peut se dégrader.'],
  ['err', 'cou', 'Que fait un correcteur proportionnel ?', ['Il multiplie l’erreur par une constante', 'Il annule la perturbation', 'Il mesure la sortie', 'Il additionne toutes les erreurs passées'], R`Sa sortie est $K\varepsilon$.`],
  ['per', 'cal', R`Consigne $50$, valeur finale $48$. Quelle est l’erreur relative ?`, [R`$4\ \%$`, R`$2\ \%$`, R`$96\ \%$`, R`$48\ \%$`], R`$\dfrac{50-48}{50}=4\ \%$.`],
  ['per', 'cal', R`Valeur finale $20$, maximum $23$. Quel est le dépassement ?`, [R`$15\ \%$`, R`$3\ \%$`, R`$13\ \%$`, R`$23\ \%$`], R`$\dfrac{23-20}{20}=15\ \%$.`],
  ['per', 'jus', 'Le cahier des charges interdit tout dépassement. Une courbe monte au-dessus de sa valeur finale, puis redescend.', ['Ce réglage est à éliminer', 'Ce réglage convient s’il est rapide', 'On ne peut rien dire', 'Il faut changer la consigne'], 'Un seul critère non respecté suffit à éliminer un réglage.'],
  ['per', 'cou', 'La précision d’un système asservi se juge…', ['sur l’écart final avec la consigne', 'sur la durée du régime transitoire', 'sur le nombre d’oscillations', 'sur la puissance du moteur'], 'La durée concerne la rapidité, les oscillations la stabilité.']
],
OFFICIELS: [off('me1', 'Questions 1.3 et 1.4 : choix du correcteur d’un catamaran'), off('g2', 'Question 1.6 : réglage du correcteur de l’angle de braquage')],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'La vitesse d’un treuil', min: 30, intro: R`Un treuil doit tourner à une vitesse choisie. Un capteur mesure la vitesse, et un correcteur proportionnel de gain $K$ commande le moteur.
En régime permanent, le moteur a un gain $A=2{,}0$ (en rad/s par volt) et le retour est unitaire ($B=1$). La consigne est $E=45\ \text{rad/s}$.`, q: [
  { s: 'voc', q: '**1.** Identifier la consigne, la sortie, l’erreur, et proposer une perturbation.', h: 'Qu’est-ce qui peut freiner un treuil ?', c: ['**Consigne :** la vitesse demandée, 45 rad/s. **Sortie :** la vitesse réelle du treuil.', '**Erreur :** la différence entre la consigne et la vitesse mesurée.', '**Perturbation :** le poids de la charge à lever, qui freine le treuil.'], g: [[2, 'Consigne, sortie et erreur sont justes', 'cou'], [1, 'La perturbation est une cause extérieure', 'jus']] },
  { s: 'voc', q: '**2.** Tracer le schéma-bloc de l’asservissement.', h: 'Comparateur, correcteur, moteur, puis retour.', c: ['Le schéma part de la consigne E, passe par le comparateur, puis par les blocs K et A jusqu’à la sortie S. Le retour va de S au signe moins du comparateur.', '```\nE →(+)─ ε →[ K ]→[ A ]─┬→ S\n    (−)                │\n     └─────────────────┘\n```'], g: [[2, 'Les blocs sont dans le bon ordre', 'sch'], [2, 'Le retour arrive sur le signe moins', 'sch']] },
  { s: 'btf', q: R`**3.** Établir l’expression de $S$ en fonction de $E$, $K$ et $A$.`, h: R`Pars de $\varepsilon=E-S$.`, c: [R`Chaîne directe : $S=KA\,\varepsilon$. Comparateur, avec un retour unitaire : $\varepsilon=E-S$.`, R`$S=KA(E-S)$, donc $S(1+KA)=KA\,E$.`, R`Or $1+KA\neq0$ car $K>0$ et $A>0$. Donc $S=\dfrac{KA}{1+KA}\,E$.`], g: [[2, 'Les deux relations de départ sont écrites', 'loi'], [2, 'Le calcul est complet', 'cal']] },
  { s: 'err', q: R`**4.** On règle $K=4{,}0$ (en volts par rad/s). Calculer $S$, puis l’erreur en pourcentage.`, h: R`Calcule d’abord $KA$.`, c: [R`$KA=4{,}0\times2{,}0=8{,}0$, donc $S=\dfrac89\times45=40\ \text{rad/s}$.`, R`$\varepsilon=45-40=5\ \text{rad/s}$, soit $\dfrac5{45}\approx11\ \%$ de la consigne.`], g: [[2, 'La sortie est juste, avec l’unité', 'cal'], [2, 'L’erreur relative est juste', 'cal']] },
  { s: 'err', q: R`**5.** Quelle valeur minimale de $K$ donne une erreur d’au plus $2\ \%$ ? Quel risque faut-il vérifier ensuite ?`, h: R`L’erreur relative vaut $\dfrac{1}{1+KA}$.`, c: [R`$\dfrac{\varepsilon}{E}=\dfrac{1}{1+KA}$. On veut $\dfrac{1}{1+2K}\leqslant0{,}02$.`, R`Comme $1+2K>0$, cela équivaut à $1+2K\geqslant50$, donc $K\geqslant24{,}5$.`, 'Un gain élevé peut provoquer des oscillations : il faut vérifier la **stabilité** et le dépassement par un essai ou une simulation.'], g: [[2, 'L’inéquation est posée', 'loi'], [2, 'La valeur minimale est juste', 'cal'], [1, 'Le risque d’oscillation est cité', 'jus']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Le ventilateur d’un respirateur', min: 40, intro: R`Le ventilateur d’un respirateur médical doit tourner à $100\ \text{rad/s}$, même si le tuyau se bouche en partie. En régime permanent :
- le moteur a un gain $A=10\ \text{rad/s/V}$ ;
- le capteur a un gain $B=0{,}050\ \text{V/(rad/s)}$ ;
- le correcteur a un gain $K$ (sans unité) ;
- la consigne est une tension $U_e=5{,}0\ \text{V}$ ;
- quand le tuyau est en partie bouché, la vitesse baisse de $D=30\ \text{rad/s}$ en l’absence d’asservissement.
On modélise donc la sortie par $S=KA\,\varepsilon-D$.
**Cahier des charges, tuyau en partie bouché :** erreur sur la vitesse d’au plus $7\ \%$ ; dépassement d’au plus $10\ \%$ ; temps de réponse à $5\ \%$ d’au plus $0{,}5\ \text{s}$.`, q: [
  { s: 'voc', q: R`**1.** Quelle est la perturbation ? Vérifier que la consigne de $5{,}0\ \text{V}$ correspond bien à $100\ \text{rad/s}$.`, h: 'Compare la consigne et la tension du capteur.', c: ['La perturbation est l’obstruction partielle du tuyau, qui fait baisser la vitesse.', R`À $100\ \text{rad/s}$, le capteur délivre $0{,}050\times100=5{,}0\ \text{V}$ : c’est bien la consigne.`], g: [[1, 'La perturbation est identifiée', 'cou'], [2, 'La correspondance est vérifiée avec le gain du capteur', 'jus']] },
  { s: 'btf', q: R`**2.** Montrer que $S=\dfrac{KA\,U_e-D}{1+KAB}$.`, h: R`$\varepsilon=U_e-BS$.`, c: [R`Comparateur : $\varepsilon=U_e-BS$. On remplace dans $S=KA\,\varepsilon-D$ :`, R`$S=KA\,U_e-KAB\,S-D$, donc $S(1+KAB)=KA\,U_e-D$.`, R`Comme $1+KAB>0$, $S=\dfrac{KA\,U_e-D}{1+KAB}$.`], g: [[1, 'L’erreur est exprimée avec le gain du capteur', 'loi'], [3, 'Le calcul littéral est complet', 'cal']] },
  { s: 'err', q: R`**3.** On choisit $K=38$. Calculer la vitesse sans obstruction, puis avec obstruction.`, h: R`Calcule d’abord $KAB$.`, c: [R`$KA=380$ et $KAB=380\times0{,}050=19$, donc $1+KAB=20$.`, R`Sans obstruction ($D=0$) : $S=\dfrac{380\times5{,}0}{20}=95\ \text{rad/s}$.`, R`Avec obstruction : $S=\dfrac{1900-30}{20}=93{,}5\ \text{rad/s}$.`], g: [[2, 'La vitesse sans obstruction est juste', 'cal'], [2, 'La vitesse avec obstruction est juste', 'cal']] },
  { s: 'err', q: '**4.** De combien l’asservissement réduit-il l’effet de la perturbation ? Commenter.', h: 'Compare les deux baisses de vitesse.', c: [R`Sans asservissement, la vitesse baisse de $30\ \text{rad/s}$. Avec, elle baisse de $95-93{,}5=1{,}5\ \text{rad/s}$.`, R`L’effet de la perturbation est divisé par $\dfrac{30}{1{,}5}=20$, c’est-à-dire par $1+KAB$. L’asservissement protège le patient d’une obstruction partielle.`], g: [[2, 'Le facteur 20 est trouvé', 'cal'], [1, 'Le commentaire relie le résultat à l’usage', 'jus']] },
  { s: 'per', q: R`**5.** Une simulation avec obstruction donne les résultats suivants. Choisir le réglage, en justifiant.
**$K=10$** : vitesse finale $78{,}3\ \text{rad/s}$, dépassement $0\ \%$, temps de réponse $0{,}9\ \text{s}$.
**$K=38$** : vitesse finale $93{,}5\ \text{rad/s}$, dépassement $8\ \%$, temps de réponse $0{,}3\ \text{s}$.
**$K=100$** : vitesse finale $97{,}5\ \text{rad/s}$, dépassement $45\ \%$, temps de réponse $0{,}8\ \text{s}$.`, h: 'Vérifie les trois critères pour chaque réglage.', c: [R`**$K=10$ :** l’erreur vaut $\dfrac{100-78{,}3}{100}\approx22\ \%>7\ \%$, et $0{,}9\ \text{s}>0{,}5\ \text{s}$. Ce réglage est éliminé.`, R`**$K=100$ :** l’erreur vaut $2{,}5\ \%$, mais le dépassement ($45\ \%$) et le temps de réponse ($0{,}8\ \text{s}$) sont trop grands. Ce réglage est éliminé.`, R`**$K=38$ :** erreur de $6{,}5\ \%\leqslant7\ \%$, dépassement de $8\ \%\leqslant10\ \%$ et temps de réponse de $0{,}3\ \text{s}\leqslant0{,}5\ \text{s}$.`, R`On choisit **$K=38$**, le seul réglage qui respecte les trois critères.`], g: [[2, 'Les erreurs sont calculées par rapport à la consigne', 'cal'], [2, 'Chaque réglage éliminé l’est avec un critère et une valeur', 'jus'], [2, 'La conclusion cite les trois critères', 'jus']] }] }
]
};
