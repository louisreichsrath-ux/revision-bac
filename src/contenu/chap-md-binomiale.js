SRC.progbi = ['Programme officiel de terminale, partie « Succession d’épreuves indépendantes, schéma de Bernoulli »', PROGRAMMES.m.src];
const BIN = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
CH.m13 = {
slug: 'binomiale', court: 'la loi binomiale', sur: 'sur la loi binomiale', debut: 'Commence la loi binomiale', src: ['progbi'], ess: 2,
note: 'Les situations et les données des exercices sont fictives.',
act: { bn: 10, bp: 50 },
ACT: {
  barres() {
    const n = act.bn, p = act.bp / 100, P = []; for (let k = 0; k <= n; k++) P.push(BIN(n, k) * p ** k * (1 - p) ** (n - k));
    const M = Math.max(...P), w = 280 / (n + 1), m = P.indexOf(M);
    return `<h3>La forme de la loi</h3><svg viewBox="0 0 320 190" role="img" aria-label="Diagramme en barres de la loi binomiale"><path d="M20 165H305" stroke="var(--encre)"/>${P.map((v, k) => `<rect x="${20 + k * w + w * .12}" y="${165 - v / M * 140}" width="${w * .76}" height="${v / M * 140}" fill="var(--${k === m ? 'orange' : 'bleu'})"/>${n <= 14 || k % 5 === 0 ? `<text x="${20 + k * w + w / 2}" y="182" text-anchor="middle">${k}</text>` : ''}`).join('')}</svg><label>n = <b>${n}</b><input type="range" data-i="bn" min="1" max="30" step="1" value="${n}"></label><label>p = <b>${nb(p, 2)}</b><input type="range" data-i="bp" min="5" max="95" step="5" value="${act.bp}"></label><p>L’espérance vaut np = <b>${nb(n * p, 2)}</b> et l’écart type √(np(1 − p)) ≈ <b>${nb(Math.sqrt(n * p * (1 - p)), 2)}</b>. La valeur la plus probable est proche de l’espérance.</p>`;
  }
},
COMP: {
  ind: ['Succession d’épreuves indépendantes', 1, 'Dessine l’arbre, puis multiplie les probabilités le long d’un chemin.'],
  sch: ['Reconnaître un schéma de Bernoulli', 2, 'Récite la rédaction complète : épreuve, succès, répétition, indépendance, X.'],
  cal: ['Calculer avec la loi binomiale', 3, 'Traduis « au moins », « au plus » et « entre » par des événements.'],
  esp: ['Espérance, variance et seuils', 4, 'Refais une recherche de seuil avec P(X ⩾ 1) = 1 − (1 − p)ⁿ.']
},
LECONS: [
{ t: 'Des épreuves indépendantes à la suite', min: 8, b: [
  ['def', 'Épreuves indépendantes', R`Des épreuves successives sont **indépendantes** quand le résultat de chacune ne dépend pas des autres. La probabilité d’une suite de résultats est alors le **produit** des probabilités de chaque résultat.`],
  ['p', R`Si les univers des $n$ épreuves sont $E_1,\ldots,E_n$, l’univers de la succession est le produit cartésien $E_1\times E_2\times\cdots\times E_n$. Un résultat est un $n$-uplet.`],
  ['ex', 'On lance un dé équilibré à six faces, puis une pièce équilibrée. Quelle est la probabilité d’obtenir un 6, puis pile ?', [R`Le dé et la pièce sont indépendants. L’univers est $\{1\,;\ldots\,;6\}\times\{P\,;F\}$.`, R`$P((6\,;P))=\dfrac16\times\dfrac12=\dfrac1{12}$.`]],
  ['tab', 'Avec ou sans remise', [['Tirages avec remise', 'La composition ne change pas : les tirages sont indépendants.'], ['Tirages sans remise', 'La composition change : les tirages ne sont pas indépendants.'], ['Très grande population', 'On assimile souvent des tirages sans remise à des tirages avec remise. L’énoncé le précise.']]],
  ['piege', R`$P(A\cap B)=P(A)\times P(B)$ exige l’indépendance. Sinon, $P(A\cap B)=P(A)\times P_A(B)$.`]],
  k: { q: 'On tire deux boules sans remise. Les tirages sont-ils indépendants ?', o: ['Non, le premier change la composition de l’urne', 'Oui, ce sont deux tirages', 'Oui, si les boules sont identiques au toucher'], e: 'Avec remise, ils seraient indépendants.' } },
{ t: 'Le schéma de Bernoulli', min: 9, b: [
  ['def', 'Épreuve de Bernoulli', R`C’est une épreuve à **deux issues** : le succès, de probabilité $p$, et l’échec, de probabilité $1-p$. La variable qui vaut $1$ en cas de succès et $0$ sinon suit la **loi de Bernoulli** de paramètre $p$. Son espérance est $p$ et sa variance $p(1-p)$.`],
  ['def', 'Schéma de Bernoulli', R`C’est la répétition de $n$ épreuves de Bernoulli **identiques et indépendantes**.`],
  ['th', 'Loi binomiale', R`La variable aléatoire $X$ qui compte les succès dans un schéma de $n$ épreuves de paramètre $p$ suit la loi binomiale $\mathcal B(n\,;p)$. Pour tout entier $k$ de $0$ à $n$ :
$P(X=k)=\dbinom nk\,p^k(1-p)^{n-k}$.`],
  ['dem', 'Démonstration exigible', [R`Un chemin de l’arbre contenant exactement $k$ succès contient $n-k$ échecs. Par indépendance, sa probabilité est $p^k(1-p)^{n-k}$.`, R`Il y a autant de tels chemins que de façons de placer les $k$ succès parmi les $n$ épreuves, soit $\dbinom nk$.`, 'Ces chemins sont des événements incompatibles : on additionne leurs probabilités, toutes égales.']],
  ['meth', 'justifier une loi binomiale', R`Écris les quatre éléments :
1. l’épreuve et ses **deux issues**, avec le succès et sa probabilité $p$ ;
2. la répétition $n$ fois de façon **identique et indépendante** ;
3. $X$ **compte** le nombre de succès ;
4. la conclusion : $X$ suit la loi $\mathcal B(n\,;p)$, avec les valeurs.`],
  ['piege', 'Sans le mot « indépendante », la justification est incomplète.']],
  k: { q: R`Combien de chemins contiennent exactement 2 succès sur 5 épreuves ?`, o: ['10', '25', '2'], e: R`$\dbinom52=10$.` } },
{ t: 'Calculer des probabilités', min: 9, b: [
  ['tab', 'Traduire l’énoncé', [['Au moins 3', R`$P(X\geqslant3)=1-P(X\leqslant2)$`], ['Au plus 3', R`$P(X\leqslant3)$`], ['Plus de 3', R`$P(X>3)=1-P(X\leqslant3)$`], ['Entre 3 et 7 compris', R`$P(X\leqslant7)-P(X\leqslant2)$`], ['Au moins 1', R`$1-P(X=0)=1-(1-p)^n$`]]],
  ['ex', R`$X$ suit la loi $\mathcal B(10\,;0{,}2)$. Calculer $P(X=3)$ et $P(X\geqslant1)$ au millième.`, [R`$P(X=3)=\dbinom{10}3\times0{,}2^3\times0{,}8^7\approx0{,}201$.`, R`$P(X\geqslant1)=1-P(X=0)=1-0{,}8^{10}\approx0{,}893$.`]],
  ['act', 'barres'],
  ['p', R`À la calculatrice, deux commandes suffisent : l’une donne $P(X=k)$, l’autre $P(X\leqslant k)$. Sur la copie, écris l’**événement** avant la valeur, jamais le nom de la touche.`],
  ['piege', R`$P(X<4)$ est $P(X\leqslant3)$ : $X$ ne prend que des valeurs entières.`]],
  k: { q: R`Comment calculer $P(X\geqslant5)$ ?`, o: [R`$1-P(X\leqslant4)$`, R`$1-P(X\leqslant5)$`, R`$P(X\leqslant5)$`], e: R`Le contraire de « au moins 5 » est « au plus 4 ».` } },
{ t: 'Espérance, variance et seuils', min: 9, b: [
  ['th', 'Espérance, variance, écart type', R`Si $X$ suit la loi $\mathcal B(n\,;p)$ : $E(X)=np$, $V(X)=np(1-p)$ et $\sigma(X)=\sqrt{np(1-p)}$.`],
  ['p', R`**Interpréter.** Sur un très grand nombre de répétitions de l’expérience, on compte **en moyenne** $np$ succès.`],
  ['meth', 'trouver un nombre d’épreuves', R`Pour que la probabilité d’au moins un succès dépasse un seuil $s$ :
1. Écris $1-(1-p)^n\geqslant s$, soit $(1-p)^n\leqslant1-s$.
2. Applique $\ln$, strictement croissante sur $]0\,;+\infty[$.
3. Divise par $\ln(1-p)<0$ en **changeant** le sens.
4. Conclus par un entier.`],
  ['ex', R`$p=0{,}1$. Combien d’épreuves faut-il pour avoir au moins un succès avec une probabilité d’au moins $0{,}95$ ?`, [R`$1-0{,}9^n\geqslant0{,}95\iff0{,}9^n\leqslant0{,}05\iff n\geqslant\dfrac{\ln0{,}05}{\ln0{,}9}\approx28{,}4$.`, 'Il faut au moins **29 épreuves**.']],
  ['ex', R`Intervalle de fluctuation : trouver $k$ tel que $P(X\leqslant k)\geqslant0{,}95$ pour $X$ de loi $\mathcal B(20\,;0{,}5)$.`, [R`On lit la table : $P(X\leqslant13)\approx0{,}942$ et $P(X\leqslant14)\approx0{,}979$. Le plus petit entier est $k=14$.`]],
  ['piege', R`$E(X)$ n’est pas toujours une valeur possible de $X$ : c’est une moyenne.`]],
  k: { q: R`$X$ suit $\mathcal B(50\,;0{,}4)$. Que vaut $E(X)$ ?`, o: ['20', '12', '30'], e: R`$np=50\times0{,}4=20$. La variance, elle, vaut $12$.` } }
],
QUESTIONS: [
  ['ind', 'cal', 'On lance trois fois une pièce équilibrée. Quelle est la probabilité d’obtenir trois fois pile ?', [R`$\dfrac18$`, R`$\dfrac13$`, R`$\dfrac32$`, R`$\dfrac16$`], R`$\left(\dfrac12\right)^3$, par indépendance.`],
  ['ind', 'hyp', 'Dans quel cas les tirages sont-ils indépendants ?', ['Avec remise', 'Sans remise', 'Simultanés', 'Toujours'], 'Avec remise, chaque tirage se fait dans la même urne.'],
  ['ind', 'not', R`Quel est l’univers de deux lancers d’un dé à six faces ?`, [R`$\{1\,;\ldots\,;6\}^2$`, R`$\{1\,;\ldots\,;6\}$`, R`$\{2\,;\ldots\,;12\}$`, R`$\{1\,;\ldots\,;36\}$`], 'Un résultat est un couple : il y en a 36.'],
  ['sch', 'cou', 'Une épreuve de Bernoulli a…', ['exactement deux issues', 'deux issues équiprobables', 'autant d’issues que de répétitions', 'une seule issue'], R`Les probabilités sont $p$ et $1-p$, pas forcément égales.`],
  ['sch', 'hyp', R`Que doit-on écrire pour justifier que $X$ suit une loi binomiale ?`, [R`Épreuves identiques et indépendantes, deux issues, $X$ compte les succès`, R`$X$ est positive`, R`$n$ est grand et $p$ petit`, 'Les épreuves sont différentes et indépendantes'], 'Les quatre éléments sont attendus par le correcteur.'],
  ['sch', 'rai', 'Laquelle de ces variables suit une loi binomiale ?', ['Le nombre de 6 en 10 lancers d’un dé', 'Le rang du premier 6', 'La somme de deux dés', 'Le plus grand résultat de 10 lancers'], 'Elle compte les succès dans un nombre fixé d’épreuves identiques et indépendantes.'],
  ['sch', 'cou', R`Dans $P(X=k)=\dbinom nkp^k(1-p)^{n-k}$, que compte $\dbinom nk$ ?`, [R`Les chemins contenant exactement $k$ succès`, 'Tous les chemins', R`Les chemins qui commencent par $k$ succès`, 'Les issues d’une épreuve'], R`Chacun a la probabilité $p^k(1-p)^{n-k}$.`],
  ['cal', 'cal', R`$X$ suit $\mathcal B(4\,;0{,}5)$. Que vaut $P(X=2)$ ?`, [R`$0{,}375$`, R`$0{,}5$`, R`$0{,}25$`, R`$0{,}0625$`], R`$\dbinom42\times0{,}5^4=\dfrac6{16}$.`],
  ['cal', 'rai', R`Comment écrire « plus de 6 succès » ?`, [R`$1-P(X\leqslant6)$`, R`$1-P(X\leqslant5)$`, R`$P(X\leqslant6)$`, R`$1-P(X\leqslant7)$`], '« Plus de 6 » veut dire strictement plus : 7, 8…'],
  ['cal', 'rai', R`Comment calculer $P(4\leqslant X\leqslant9)$ ?`, [R`$P(X\leqslant9)-P(X\leqslant3)$`, R`$P(X\leqslant9)-P(X\leqslant4)$`, R`$P(X\leqslant9)-P(X\geqslant4)$`, R`$P(X=9)-P(X=4)$`], R`On doit garder la valeur $4$.`],
  ['cal', 'cal', R`$X$ suit $\mathcal B(5\,;0{,}3)$. Quelle est la probabilité d’au moins un succès ?`, [R`$1-0{,}7^5$`, R`$1-0{,}3^5$`, R`$0{,}7^5$`, R`$5\times0{,}3$`], R`$P(X=0)=0{,}7^5$.`],
  ['esp', 'cal', R`$X$ suit $\mathcal B(100\,;0{,}2)$. Que vaut $\sigma(X)$ ?`, ['4', '16', '20', R`$\sqrt{20}$`], R`$V(X)=100\times0{,}2\times0{,}8=16$.`],
  ['esp', 'con', R`$E(X)=3{,}5$ pour le nombre de pièces défectueuses par lot. Comment l’interpréter ?`, [R`Sur un grand nombre de lots, il y en a en moyenne $3{,}5$ par lot`, R`Chaque lot en contient $3{,}5$`, R`Il y en a $3$ ou $4$ dans chaque lot`, R`La probabilité est $3{,}5\ \%$`], 'Une espérance est une moyenne à long terme.'],
  ['esp', 'rai', R`On résout $0{,}7^n\leqslant0{,}01$. On trouve…`, [R`$n\geqslant\dfrac{\ln0{,}01}{\ln0{,}7}$`, R`$n\leqslant\dfrac{\ln0{,}01}{\ln0{,}7}$`, R`$n\geqslant\ln\dfrac{0{,}01}{0{,}7}$`, R`$n\leqslant0{,}014$`], R`$\ln0{,}7<0$, donc le sens change.`],
  ['esp', 'cal', R`$X$ suit $\mathcal B(n\,;p)$ avec $E(X)=6$ et $V(X)=4{,}2$. Que vaut $p$ ?`, [R`$0{,}3$`, R`$0{,}7$`, R`$0{,}6$`, R`$0{,}42$`], R`$1-p=\dfrac{V(X)}{E(X)}=0{,}7$.`]
],
OFFICIELS: [['26-MATJ1JA1', 'exercice 2, page 4', 'Loi binomiale', BO + 'jour-1-517442.pdf#page=4'], ['26-MATJ2JA1', 'exercice 2, page 3', 'Loi binomiale', BO + 'jour-2-517439.pdf#page=3'], ['26-MATJ1AN1', 'exercice 1, pages 2 à 4', 'Loi binomiale et variance', BO + 'jour-1-517034.pdf#page=2']],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Justifier et calculer', min: 25, intro: 'Un joueur de basket réussit 70 % de ses lancers francs. Il en tire 12. On admet que ses lancers sont indépendants.', q: [
  { s: 'sch', q: R`**1.** On note $X$ le nombre de lancers réussis. Justifier que $X$ suit une loi binomiale et donner ses paramètres.`, h: 'Quatre éléments sont attendus.', c: [R`Un lancer est une épreuve de Bernoulli dont le succès « le lancer est réussi » a pour probabilité $p=0{,}7$.`, R`On la répète $n=12$ fois de façon identique et indépendante. $X$ compte le nombre de succès. Donc $X$ suit la loi binomiale $\mathcal B(12\,;0{,}7)$.`], g: [[2, 'L’épreuve, le succès et sa probabilité sont précisés', 'hyp'], [2, 'Répétition identique et indépendante, comptage, paramètres', 'hyp']] },
  { s: 'cal', q: R`**2.** Calculer, au millième, la probabilité qu’il réussisse exactement $9$ lancers.`, h: 'Écris la formule avant la valeur.', c: [R`$P(X=9)=\dbinom{12}9\times0{,}7^9\times0{,}3^3=220\times0{,}7^9\times0{,}3^3\approx0{,}240$.`], g: [[2, 'La formule est écrite avec les bonnes valeurs', 'not'], [2, 'La valeur est juste', 'cal']] },
  { s: 'cal', q: R`**3.** Calculer, au millième, la probabilité qu’il réussisse au moins $10$ lancers.`, h: R`$P(X\geqslant10)=1-P(X\leqslant9)$.`, c: [R`$P(X\geqslant10)=1-P(X\leqslant9)\approx0{,}253$, à la calculatrice.`], g: [[2, 'L’événement est bien traduit', 'rai'], [2, 'La valeur est juste', 'cal']] },
  { s: 'esp', q: R`**4.** Calculer $E(X)$ et $\sigma(X)$. Interpréter $E(X)$.`, h: 'La valeur moyenne n’est pas forcément entière.', c: [R`$E(X)=12\times0{,}7=8{,}4$. $V(X)=12\times0{,}7\times0{,}3=2{,}52$, donc $\sigma(X)=\sqrt{2{,}52}\approx1{,}59$.`, R`Sur un grand nombre de séries de $12$ lancers, il en réussit en moyenne $8{,}4$ par série.`], g: [[2, 'Les deux calculs sont justes', 'cal'], [2, 'L’interprétation parle d’une moyenne sur un grand nombre de séries', 'con']] },
  { s: 'esp', q: R`**5.** Combien de lancers faut-il au minimum pour que la probabilité d’en rater au moins un dépasse $0{,}99$ ?`, h: R`Le contraire est « tous réussis », de probabilité $0{,}7^n$.`, c: [R`Pour $n$ lancers, $1-0{,}7^n>0{,}99\iff0{,}7^n<0{,}01$.`, R`$\ln$ est strictement croissante sur $]0\,;+\infty[$ et $\ln0{,}7<0$, donc $n>\dfrac{\ln0{,}01}{\ln0{,}7}\approx12{,}9$. Il faut au moins **13 lancers**.`], g: [[2, 'L’inéquation est posée', 'rai'], [2, 'Elle est résolue, sens justifié, conclusion entière', 'con']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Contrôle de capteurs', min: 45, intro: R`Une usine fabrique des capteurs. $4\ \%$ sont défectueux. Un test automatique refuse $95\ \%$ des capteurs défectueux, mais aussi $2\ \%$ des capteurs conformes. On note $D$ : « le capteur est défectueux » et $R$ : « le capteur est refusé ».
Les résultats sont à donner au millième si nécessaire.`, q: [
  { s: 'ind', q: R`**1.** Montrer que $P(R)=0{,}0572$.`, h: 'Fais un arbre, puis cite la formule des probabilités totales.', c: [R`$D$ et $\overline D$ forment une partition de l’univers. D’après la formule des probabilités totales, $P(R)=P(D)\times P_D(R)+P(\overline D)\times P_{\overline D}(R)$.`, R`$P(R)=0{,}04\times0{,}95+0{,}96\times0{,}02=0{,}038+0{,}0192=0{,}0572$.`], g: [[2, 'La formule et la partition sont citées', 'hyp'], [1, 'Le calcul est juste', 'cal']] },
  { s: 'ind', q: R`**2.** Un capteur est refusé. Quelle est la probabilité qu’il soit conforme ? Commenter.`, h: R`On cherche $P_R(\overline D)$.`, c: [R`$P_R(\overline D)=\dfrac{P(\overline D\cap R)}{P(R)}=\dfrac{0{,}0192}{0{,}0572}\approx0{,}336$.`, 'Environ un capteur refusé sur trois est en fait conforme.'], g: [[2, 'La probabilité conditionnelle est juste', 'cal'], [1, 'Le commentaire est cohérent', 'con']] },
  { s: 'sch', q: R`**3.** On prélève au hasard $50$ capteurs dans la production, assez importante pour assimiler ce choix à un tirage avec remise. On note $X$ le nombre de capteurs refusés. Justifier que $X$ suit une loi binomiale et donner ses paramètres.`, h: R`Le succès est « le capteur est refusé ».`, c: [R`Tester un capteur est une épreuve de Bernoulli de succès $R$, de probabilité $0{,}0572$.`, R`Le choix est assimilé à un tirage avec remise : on répète $50$ fois cette épreuve de façon identique et indépendante. $X$ compte les succès, donc $X$ suit la loi $\mathcal B(50\,;0{,}0572)$.`], g: [[3, 'Les quatre éléments de la justification sont écrits', 'hyp']] },
  { s: 'cal', q: R`**4.** Calculer $P(X=2)$, puis la probabilité qu’au moins deux capteurs soient refusés.`, h: R`$P(X\geqslant2)=1-P(X\leqslant1)$.`, c: [R`$P(X=2)=\dbinom{50}2\times0{,}0572^2\times0{,}9428^{48}\approx0{,}237$.`, R`$P(X\geqslant2)=1-P(X\leqslant1)\approx0{,}788$.`], g: [[2, 'La première valeur est juste, formule écrite', 'cal'], [2, 'L’événement contraire est bien utilisé', 'rai']] },
  { s: 'esp', q: R`**5.** Calculer $E(X)$ et interpréter le résultat.`, h: R`$E(X)=np$.`, c: [R`$E(X)=50\times0{,}0572=2{,}86$. Sur un grand nombre de lots de $50$ capteurs, le test en refuse en moyenne $2{,}86$ par lot.`], g: [[1, 'L’espérance est juste', 'cal'], [1, 'L’interprétation est rédigée', 'con']] },
  { s: 'esp', q: R`**6.** On prélève maintenant $n$ capteurs. Déterminer la plus petite valeur de $n$ telle que la probabilité d’en voir au moins un refusé soit supérieure ou égale à $0{,}99$.`, h: R`$P(X_n\geqslant1)=1-0{,}9428^n$.`, c: [R`Le nombre $X_n$ de capteurs refusés suit $\mathcal B(n\,;0{,}0572)$. $P(X_n\geqslant1)=1-P(X_n=0)=1-0{,}9428^n$.`, R`$1-0{,}9428^n\geqslant0{,}99\iff0{,}9428^n\leqslant0{,}01\iff n\ln0{,}9428\leqslant\ln0{,}01$, car $\ln$ est strictement croissante sur $]0\,;+\infty[$.`, R`$\ln0{,}9428<0$, donc $n\geqslant\dfrac{\ln0{,}01}{\ln0{,}9428}\approx78{,}2$. La plus petite valeur est $n=79$.`], g: [[2, 'L’inéquation est posée avec l’événement contraire', 'rai'], [2, 'Le changement de sens est justifié', 'hyp'], [1, 'La conclusion est entière', 'con']] }] }
]
};
