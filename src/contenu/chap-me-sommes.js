SRC.progso = ['Programme officiel de terminale, partie « Sommes de variables aléatoires »', PROGRAMMES.m.src];
CH.m14 = {
slug: 'sommes', court: 'les sommes de variables aléatoires', sur: 'sur les sommes de variables aléatoires', debut: 'Commence les sommes de variables', src: ['progso'], ess: 2,
note: 'Les situations et les données des exercices sont fictives.',
act: { nd: 1 },
ACT: {
  des() {
    const n = act.nd; let D = [1]; for (let i = 0; i < n; i++) { const E = Array(D.length + 6).fill(0); D.forEach((v, j) => { for (let k = 1; k <= 6; k++) E[j + k] += v / 6; }); D = E; }
    const V = D.map((v, k) => [k, v]).filter(x => x[1] > 0), M = Math.max(...D), w = 280 / 6;
    return `<h3>La moyenne de n dés</h3><svg viewBox="0 0 330 190" role="img" aria-label="Loi de la moyenne de n dés"><path d="M20 165H315" stroke="var(--encre)"/>${V.map(([k, v]) => { const x = 25 + (k / n - 1) * w * 6 / 5; return `<path d="M${x.toFixed(1)} 165V${(165 - v / M * 140).toFixed(1)}" stroke="var(--bleu)" stroke-width="${Math.max(3, 24 / n)}"/>`; }).join('')}<path d="M${25 + 2.5 * w * 6 / 5} 165V10" stroke="var(--orange)" stroke-dasharray="5 4" stroke-width="2"/>${[1, 2, 3, 4, 5, 6].map(k => `<text x="${25 + (k - 1) * w * 6 / 5}" y="183" text-anchor="middle">${k}</text>`).join('')}</svg><label>Nombre de dés : <b>${n}</b><input type="range" data-i="nd" min="1" max="12" step="1" value="${n}"></label><p>L’espérance de la moyenne reste 3,5. Son écart type vaut <b>${nb(Math.sqrt(35 / 12 / n), 2)}</b> : la moyenne se resserre.</p>`;
  }
},
COMP: {
  esp: ['Espérance d’une somme', 1, 'Décompose la variable en somme de variables simples, puis additionne les espérances.'],
  var: ['Variance d’une somme', 2, 'Écris toujours l’hypothèse d’indépendance avant d’additionner deux variances.'],
  bin: ['Décomposer une loi binomiale', 3, 'Redémontre E(X) = np et V(X) = np(1 − p).'],
  ech: ['Échantillon : somme et moyenne', 4, 'Écris E et V de Sₙ, puis de Mₙ, sans confondre n et 1/n.']
},
LECONS: [
{ t: 'Additionner des variables, espérance', min: 8, b: [
  ['p', R`Soient $X$ et $Y$ deux variables aléatoires définies sur le même univers. $X+Y$ associe à chaque issue la somme des deux valeurs. Pour un réel $a$, $aX$ multiplie chaque valeur par $a$.`],
  ['th', 'Linéarité de l’espérance', R`Pour toutes variables aléatoires $X$ et $Y$ et tout réel $a$ :
$E(X+Y)=E(X)+E(Y)$ et $E(aX)=a\,E(X)$.
**Aucune** hypothèse d’indépendance n’est nécessaire.`],
  ['p', R`On en déduit $E(aX+b)=aE(X)+b$, car l’espérance d’une constante est cette constante.`],
  ['ex', R`Un jeu : on lance un dé équilibré, on gagne en euros le double du résultat, et on paie $8$ € pour jouer. Quel est le gain moyen ?`, [R`Soit $X$ le résultat du dé : $E(X)=\dfrac{1+2+3+4+5+6}6=3{,}5$. Le gain est $G=2X-8$.`, R`Par linéarité, $E(G)=2\times3{,}5-8=-1$. Le joueur perd en moyenne $1$ € par partie.`]],
  ['meth', 'décomposer une variable', '1. Écris la variable comme une somme de variables simples.\n2. Calcule l’espérance de chacune.\n3. Additionne, en citant la linéarité.'],
  ['piege', R`En général, $E(XY)\neq E(X)E(Y)$ : la linéarité concerne les sommes.`]],
  k: { q: R`$E(X)=4$ et $E(Y)=-1$. Que vaut $E(3X+Y)$ ?`, o: ['11', '9', 'Il faut savoir si X et Y sont indépendantes'], e: R`$3\times4+(-1)=11$, sans autre hypothèse.` } },
{ t: 'Variance d’une somme', min: 9, b: [
  ['def', 'Rappel : variance et écart type', R`$V(X)=E\left((X-E(X))^2\right)=E(X^2)-E(X)^2$ et $\sigma(X)=\sqrt{V(X)}$. Ils mesurent la dispersion autour de l’espérance.`],
  ['th', 'Multiplier par un réel', R`Pour tout réel $a$ : $V(aX)=a^2V(X)$ et $\sigma(aX)=|a|\,\sigma(X)$. De plus, $V(X+b)=V(X)$ pour tout réel $b$.`],
  ['def', 'Variables indépendantes', R`$X$ et $Y$ sont indépendantes si, pour toutes valeurs $x$ et $y$, $P(X=x\ \text{et}\ Y=y)=P(X=x)\times P(Y=y)$.`],
  ['meth', 'trouver la loi de X + Y', R`1. Liste les valeurs possibles de la somme.
2. Pour chaque valeur, liste **tous** les couples $(x\,;y)$ qui la donnent.
3. Si $X$ et $Y$ sont indépendantes, la probabilité d’un couple est le produit des deux probabilités. Additionne-les.
4. Vérifie que le total vaut $1$.`],
  ['ex', R`$X$ et $Y$ sont indépendantes. $X$ vaut $0$ ou $1$, avec les probabilités $0{,}4$ et $0{,}6$. $Y$ vaut $0$, $1$ ou $2$, avec les probabilités $0{,}5$, $0{,}3$ et $0{,}2$. Déterminer la loi de $S=X+Y$.`, [R`$S$ prend les valeurs $0$, $1$, $2$ et $3$. $P(S=0)=0{,}4\times0{,}5=0{,}2$ et $P(S=3)=0{,}6\times0{,}2=0{,}12$.`, R`$S=1$ s’obtient avec les couples $(0\,;1)$ et $(1\,;0)$ : $P(S=1)=0{,}4\times0{,}3+0{,}6\times0{,}5=0{,}42$.`, R`$S=2$ s’obtient avec $(0\,;2)$ et $(1\,;1)$ : $P(S=2)=0{,}4\times0{,}2+0{,}6\times0{,}3=0{,}26$.`, R`Vérification : $0{,}2+0{,}42+0{,}26+0{,}12=1$.`]],
  ['th', 'Additivité de la variance', R`Si $X$ et $Y$ sont **indépendantes**, alors $V(X+Y)=V(X)+V(Y)$.`],
  ['ex', R`$X$ et $Y$ sont indépendantes, $V(X)=9$ et $V(Y)=16$. Calculer $\sigma(X+Y)$ et $V(X-Y)$.`, [R`$V(X+Y)=9+16=25$, donc $\sigma(X+Y)=5$.`, R`$X-Y=X+(-Y)$ et $V(-Y)=(-1)^2V(Y)=16$. Comme $X$ et $-Y$ sont indépendantes, $V(X-Y)=25$.`]],
  ['piege', R`Les **variances** s’ajoutent, pas les écarts types : ici, $\sigma(X+Y)=5$ et non $3+4=7$.`]],
  k: { q: R`$V(X)=5$. Que vaut $V(2X)$ ?`, o: ['20', '10', '5'], e: R`$V(2X)=2^2V(X)$.` } },
{ t: 'La loi binomiale, une somme', min: 8, b: [
  ['p', R`Dans un schéma de $n$ épreuves de paramètre $p$, notons $X_i$ la variable qui vaut $1$ si l’épreuve numéro $i$ est un succès et $0$ sinon. Le nombre de succès est $X=X_1+X_2+\cdots+X_n$.`],
  ['th', 'Espérance et variance de la loi binomiale', R`Si $X$ suit $\mathcal B(n\,;p)$, alors $E(X)=np$ et $V(X)=np(1-p)$.`],
  ['dem', 'Démonstration exigible', [R`$X$ a la même loi que $X_1+\cdots+X_n$, où les $X_i$ sont **indépendantes** et suivent la loi de Bernoulli de paramètre $p$.`, R`$E(X_i)=1\times p+0\times(1-p)=p$. Par linéarité, $E(X)=np$.`, R`$X_i^2=X_i$, donc $V(X_i)=E(X_i^2)-E(X_i)^2=p-p^2=p(1-p)$.`, R`Les $X_i$ sont indépendantes, donc les variances s’ajoutent : $V(X)=np(1-p)$.`]],
  ['ex', R`$X$ et $Y$ indépendantes suivent $\mathcal B(10\,;0{,}5)$ et $\mathcal B(20\,;0{,}1)$. Calculer $E(X+Y)$ et $V(X+Y)$.`, [R`$E(X+Y)=5+2=7$, par linéarité.`, R`$X$ et $Y$ sont indépendantes : $V(X+Y)=10\times0{,}5\times0{,}5+20\times0{,}1\times0{,}9=2{,}5+1{,}8=4{,}3$.`]],
  ['piege', R`Dans cet exemple, $X+Y$ ne suit **pas** une loi binomiale : les probabilités de succès sont différentes.`]],
  k: { q: R`Pourquoi $E(X_i)=p$ pour une loi de Bernoulli ?`, o: [R`$1\times p+0\times(1-p)=p$`, 'Par indépendance', R`Parce que $n=p$`], e: R`$X_i$ ne prend que les valeurs $0$ et $1$.` } },
{ t: 'Échantillon, somme et moyenne', min: 9, b: [
  ['def', 'Échantillon', R`Un échantillon de taille $n$ d’une loi est une liste $(X_1,\ldots,X_n)$ de variables aléatoires **indépendantes** qui suivent toutes cette loi. On note $S_n=X_1+\cdots+X_n$ et $M_n=\dfrac{S_n}n$.`],
  ['tab', 'Échantillon d’espérance μ, de variance V', [['Somme', R`$E(S_n)=n\mu$, $V(S_n)=nV$, $\sigma(S_n)=\sqrt n\,\sigma$`], ['Moyenne', R`$E(M_n)=\mu$, $V(M_n)=\dfrac Vn$, $\sigma(M_n)=\dfrac\sigma{\sqrt n}$`]]],
  ['dem', 'Pourquoi la variance de la moyenne est divisée par n', [R`$M_n=\dfrac1nS_n$, donc $V(M_n)=\dfrac1{n^2}V(S_n)$.`, R`Les $X_i$ sont indépendantes, donc $V(S_n)=nV$. Ainsi $V(M_n)=\dfrac{nV}{n^2}=\dfrac Vn$.`]],
  ['act', 'des'],
  ['ex', R`Une pièce a une masse d’espérance $50$ g et d’écart type $2$ g. On prend un échantillon de $100$ pièces. Étudier la masse moyenne.`, [R`$E(M_{100})=50$ g et $\sigma(M_{100})=\dfrac2{\sqrt{100}}=0{,}2$ g : la moyenne est dix fois moins dispersée qu’une pièce seule.`]],
  ['piege', R`Pour diviser l’écart type de la moyenne par $2$, il faut multiplier la taille de l’échantillon par $4$.`]],
  k: { q: R`$V(X_i)=12$ et $n=4$. Que vaut $V(M_4)$ ?`, o: ['3', '48', '12'], e: R`$V(M_n)=\dfrac Vn$. La valeur $48$ est celle de $V(S_4)$.` } }
],
QUESTIONS: [
  ['esp', 'cal', R`$E(X)=10$. Que vaut $E(2X-5)$ ?`, ['15', '20', '5', '25'], R`$2\times10-5$.`],
  ['esp', 'hyp', R`Quand a-t-on $E(X+Y)=E(X)+E(Y)$ ?`, ['Toujours', R`Seulement si $X$ et $Y$ sont indépendantes`, 'Seulement si elles ont la même loi', 'Seulement si elles sont positives'], 'La linéarité ne demande aucune indépendance.'],
  ['esp', 'cal', 'On lance trois dés équilibrés à six faces. Quelle est l’espérance de la somme ?', [R`$10{,}5$`, R`$3{,}5$`, '18', '9'], R`$3\times3{,}5$, par linéarité.`],
  ['esp', 'con', R`L’espérance du gain algébrique d’un jeu est $-0{,}4$ €. Que peut-on conclure ?`, ['Le jeu est défavorable au joueur', 'Le joueur perd à chaque partie', 'Le jeu est équitable', 'Le joueur gagne 40 % des parties'], R`Il perd en moyenne $0{,}40$ € par partie, sur un grand nombre de parties.`],
  ['var', 'hyp', R`Quelle hypothèse faut-il pour écrire $V(X+Y)=V(X)+V(Y)$ ?`, [R`$X$ et $Y$ indépendantes`, 'Aucune', R`$E(X)=E(Y)$`, R`$X$ et $Y$ de même loi`], 'C’est la différence avec l’espérance.'],
  ['var', 'cal', R`$\sigma(X)=3$. Que vaut $\sigma(-2X)$ ?`, ['6', R`$-6$`, '12', '36'], R`$|{-2}|\times3$ : un écart type est positif.`],
  ['var', 'cal', R`$V(X)=7$. Que vaut $V(X+10)$ ?`, ['7', '17', '70', '700'], 'Ajouter une constante décale les valeurs sans changer la dispersion.'],
  ['var', 'cal', R`$X$ et $Y$ indépendantes ont pour variances $5$ et $3$. Que vaut $V(X-Y)$ ?`, ['8', '2', R`$-2$`, '34'], R`$V(-Y)=V(Y)$, donc les variances s’ajoutent.`],
  ['bin', 'cou', R`Une variable de loi $\mathcal B(n\,;p)$ s’écrit comme somme de…`, [R`$n$ variables de Bernoulli indépendantes de paramètre $p$`, R`$p$ variables de paramètre $n$`, R`$n$ variables égales`, 'deux variables indépendantes'], 'Chaque variable vaut 1 en cas de succès et 0 sinon.'],
  ['bin', 'cal', R`Quelle est la variance d’une loi de Bernoulli de paramètre $0{,}3$ ?`, [R`$0{,}21$`, R`$0{,}3$`, R`$0{,}09$`, R`$0{,}7$`], R`$p(1-p)=0{,}3\times0{,}7$.`],
  ['bin', 'rai', R`Dans la démonstration de $V(X)=np(1-p)$, où sert l’indépendance ?`, ['Pour additionner les variances', 'Pour additionner les espérances', R`Pour calculer $E(X_i)$`, R`Pour écrire $X_i^2=X_i$`], 'La linéarité de l’espérance n’en a pas besoin.'],
  ['ech', 'cou', R`Que vaut $E(M_n)$ pour un échantillon d’espérance $\mu$ ?`, [R`$\mu$`, R`$n\mu$`, R`$\dfrac\mu n$`, R`$\dfrac\mu{\sqrt n}$`], R`$\dfrac1n\times n\mu$.`],
  ['ech', 'cal', R`$\sigma=6$ et $n=9$. Que vaut $\sigma(M_9)$ ?`, ['2', R`$\dfrac23$`, '18', '54'], R`$\dfrac6{\sqrt9}$.`],
  ['ech', 'rai', R`On veut diviser $\sigma(M_n)$ par $10$. Par combien multiplier $n$ ?`, ['100', '10', R`$\sqrt{10}$`, '20'], R`$\sigma(M_n)=\dfrac\sigma{\sqrt n}$.`],
  ['ech', 'hyp', 'Que signifie « échantillon de taille n d’une loi » ?', ['n variables indépendantes de même loi', 'n variables de lois différentes', 'une variable répétée sans indépendance', 'n valeurs égales'], 'Les deux mots comptent : indépendantes et de même loi.']
],
OFFICIELS: [['26-MATJ1G11', 'exercice 1, pages 2 et 3', 'Loi binomiale, espérance et variance d’une moyenne', BO + 'jour-1-517247.pdf#page=2'], ['26-MATJ1AN1', 'exercice 1, pages 2 à 4', 'Loi binomiale et variance', BO + 'jour-1-517034.pdf#page=2'], ['26-MATJ2AN1', 'exercice 1, pages 2 et 3', 'Fréquence, espérance et variance', BO + 'jour-2-517037.pdf#page=2']],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Deux ateliers', min: 25, intro: R`Un atelier A produit chaque jour $X$ pièces refusées, avec $E(X)=5$ et $V(X)=4$. Un atelier B en produit $Y$, avec $E(Y)=8$ et $V(Y)=5$. Les deux ateliers travaillent indépendamment.`, q: [
  { s: 'esp', q: R`**1.** Calculer l’espérance du nombre total $T=X+Y$ de pièces refusées par jour.`, h: 'Aucune hypothèse n’est nécessaire.', c: [R`Par linéarité de l’espérance, $E(T)=E(X)+E(Y)=5+8=13$.`], g: [[3, 'La linéarité est citée et le résultat est juste', 'cou']] },
  { s: 'var', q: R`**2.** Calculer $V(T)$, puis $\sigma(T)$.`, h: 'Écris l’hypothèse avant la formule.', c: [R`$X$ et $Y$ sont indépendantes, donc $V(T)=V(X)+V(Y)=4+5=9$ et $\sigma(T)=\sqrt9=3$.`], g: [[2, 'L’indépendance est écrite', 'hyp'], [2, 'Variance et écart type sont justes', 'cal']] },
  { s: 'var', q: R`**3.** Une pièce refusée coûte $12$ € et le contrôle coûte $50$ € par jour. On note $C$ le coût total quotidien. Exprimer $C$ en fonction de $T$, puis calculer $E(C)$ et $\sigma(C)$.`, h: 'Ajouter une constante ne change pas l’écart type.', c: [R`$C=12T+50$. Par linéarité, $E(C)=12\times13+50=206$ €.`, R`$V(C)=12^2V(T)=144\times9=1296$, donc $\sigma(C)=36$ €.`], g: [[2, 'L’expression et l’espérance sont justes', 'cal'], [3, 'La variance utilise le carré du coefficient', 'cou']] },
  { s: 'ech', q: R`**4.** On étudie l’atelier A sur $25$ jours, supposés indépendants. On note $M$ le nombre moyen de pièces refusées par jour. Calculer $E(M)$ et $\sigma(M)$.`, h: R`$\sigma(M_n)=\dfrac\sigma{\sqrt n}$.`, c: [R`Les nombres quotidiens forment un échantillon de taille $25$, d’espérance $5$ et de variance $4$.`, R`$E(M)=5$ et $V(M)=\dfrac4{25}=0{,}16$, donc $\sigma(M)=0{,}4$.`], g: [[2, 'L’échantillon est identifié', 'hyp'], [2, 'Les deux valeurs sont justes', 'cal']] },
  { s: 'ech', q: R`**5.** Sur combien de jours faudrait-il faire la moyenne pour que $\sigma(M)\leqslant0{,}1$ ?`, h: R`Résous $\dfrac2{\sqrt n}\leqslant0{,}1$.`, c: [R`$n>0$ : $\dfrac2{\sqrt n}\leqslant0{,}1\iff\sqrt n\geqslant20\iff n\geqslant400$. Il faut au moins **400 jours**.`], g: [[4, 'L’inéquation est résolue et la conclusion donnée', 'cal']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'La tombola du lycée', min: 45, intro: R`Un ticket de tombola coûte $3$ €. Chaque ticket fait gagner $20$ € avec la probabilité $0{,}05$, $5$ € avec la probabilité $0{,}2$, et rien sinon. On note $X$ la somme gagnée avec un ticket, en euros, et $G=X-3$ le gain algébrique du joueur. Les tickets sont indépendants.`, q: [
  { s: 'esp', q: R`**1.** Donner la loi de $X$ et calculer $E(X)$, puis $E(G)$. Interpréter pour les organisateurs.`, h: 'La somme des probabilités vaut 1.', c: [R`$P(X=20)=0{,}05$, $P(X=5)=0{,}2$ et $P(X=0)=1-0{,}25=0{,}75$.`, R`$E(X)=20\times0{,}05+5\times0{,}2+0=2$. Par linéarité, $E(G)=E(X)-3=-1$.`, R`Les organisateurs gagnent en moyenne $1$ € par ticket.`], g: [[1, 'La loi est complète', 'not'], [2, 'Les espérances sont justes', 'cal'], [1, 'L’interprétation est donnée', 'con']] },
  { s: 'var', q: R`**2.** Montrer que $V(X)=21$. En déduire $V(G)$.`, h: R`$V(X)=E(X^2)-E(X)^2$.`, c: [R`$E(X^2)=20^2\times0{,}05+5^2\times0{,}2=20+5=25$, donc $V(X)=25-2^2=21$.`, R`Ajouter une constante ne change pas la variance : $V(G)=V(X-3)=21$.`], g: [[2, 'La variance est calculée', 'cal'], [1, 'V(G) est justifiée', 'cou']] },
  { s: 'ech', q: R`**3.** On vend $400$ tickets. On note $S$ le bénéfice total des organisateurs. Exprimer $S$ avec les gains $G_1,\ldots,G_{400}$ des joueurs, puis calculer $E(S)$ et $\sigma(S)$.`, h: 'Le bénéfice est l’opposé de la somme des gains.', c: [R`$S=-(G_1+G_2+\cdots+G_{400})$. Par linéarité, $E(S)=-400\times(-1)=400$ €.`, R`Les $G_i$ sont indépendantes : $V(S)=(-1)^2\times400\times21=8400$, donc $\sigma(S)=\sqrt{8400}\approx91{,}7$ €.`], g: [[1, 'S est bien exprimé', 'not'], [2, 'L’espérance est juste', 'cal'], [2, 'L’indépendance est citée pour la variance', 'hyp']] },
  { s: 'bin', q: R`**4.** Soit $N$ le nombre de tickets gagnant $20$ € parmi les $400$. Donner la loi de $N$, puis $E(N)$ et $V(N)$.`, h: 'Reconnais un schéma de Bernoulli.', c: [R`Chaque ticket est une épreuve de Bernoulli de succès « gagner $20$ € », de probabilité $0{,}05$. On la répète $400$ fois de façon identique et indépendante, et $N$ compte les succès : $N$ suit $\mathcal B(400\,;0{,}05)$.`, R`$E(N)=20$ et $V(N)=400\times0{,}05\times0{,}95=19$.`], g: [[2, 'La loi binomiale est justifiée', 'hyp'], [2, 'Espérance et variance sont justes', 'cal']] },
  { s: 'ech', q: R`**5.** On note $M_n$ le gain algébrique moyen d’un joueur sur $n$ tickets. Déterminer $E(M_n)$ et $V(M_n)$. Que se passe-t-il quand $n$ devient grand ?`, h: R`$V(M_n)=\dfrac Vn$.`, c: [R`$(G_1,\ldots,G_n)$ est un échantillon : $E(M_n)=-1$ et $V(M_n)=\dfrac{21}n$.`, R`$\displaystyle\lim_{n\to+\infty}\dfrac{21}n=0$ : la dispersion disparaît. Plus on joue, plus le gain moyen par ticket se rapproche de $-1$ €.`], g: [[2, 'Les deux expressions sont justes', 'cou'], [2, 'L’effet de n est interprété', 'con']] }] }
]
};
