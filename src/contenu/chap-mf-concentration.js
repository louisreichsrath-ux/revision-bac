SRC.progco = ['Programme officiel de terminale, partie « Concentration, loi des grands nombres »', PROGRAMMES.m.src];
CH.m15 = {
slug: 'concentration', court: 'la loi des grands nombres', sur: 'sur la loi des grands nombres', debut: 'Commence la loi des grands nombres', src: ['progco'], ess: 2,
note: 'Les situations et les données des exercices sont fictives. L’activité utilise de vrais tirages au hasard faits par ton appareil.',
act: { tirs: [] },
ACT: {
  pieces() {
    const T = act.tirs || [], n = T.length, X = i => 30 + i / Math.max(50, n) * 280; let s = 0, p = ''; T.forEach((v, i) => { s += v; if (n < 300 || i % Math.ceil(n / 300) === 0 || i === n - 1) p += (p ? 'L' : 'M') + X(i + 1).toFixed(1) + ' ' + (170 - s / (i + 1) * 150).toFixed(1); });
    return `<h3>La fréquence se stabilise</h3><svg viewBox="0 0 330 200" role="img" aria-label="Fréquence de pile selon le nombre de lancers"><path d="M30 175V15M30 170H320" stroke="var(--encre)"/><path d="M30 95H320" stroke="var(--orange)" stroke-dasharray="5 4" stroke-width="2"/><text x="4" y="99">0,5</text><path d="${p || 'M30 95'}" fill="none" stroke="var(--bleu)" stroke-width="2.5"/></svg><p>${n ? `${n} lancers, ${s} fois pile : fréquence <b>${nb(s / n, 3)}</b>.` : 'Lance une pièce équilibrée simulée et regarde la fréquence de pile.'}</p><div class="bts">${bt('lancer', '+ 10 lancers', '10', 'b2')}${bt('lancer', '+ 500 lancers', '500', 'b2')}${bt('lancer', 'Recommencer', '0', 'b2')}</div>`;
  }
},
COMP: {
  bt: ['Inégalité de Bienaymé-Tchebychev', 1, 'Écris E(X), V(X) et δ avant d’appliquer l’inégalité.'],
  con: ['Inégalité de concentration', 2, 'Applique Bienaymé-Tchebychev à Mₙ et retrouve V/(nδ²).'],
  lgn: ['Loi des grands nombres', 3, 'Énonce le théorème avec sa limite, puis donne un exemple.'],
  tai: ['Taille d’un échantillon', 4, 'Pose V/(nδ²) ⩽ risque, puis isole n.']
},
LECONS: [
{ t: 'Majorer un écart à l’espérance', min: 9, b: [
  ['p', R`Quand on connaît seulement l’espérance et la variance, peut-on dire quelque chose sur la probabilité d’être **loin** de l’espérance ? Oui, on peut la majorer.`],
  ['th', 'Inégalité de Bienaymé-Tchebychev', R`Soit $X$ une variable aléatoire d’espérance $\mu$ et de variance $V$. Pour tout réel $\delta>0$ :
$P(|X-\mu|\geqslant\delta)\leqslant\dfrac V{\delta^2}$.`],
  ['tab', 'Bien lire les événements', [[R`$|X-\mu|\geqslant\delta$`, R`$X\leqslant\mu-\delta$ ou $X\geqslant\mu+\delta$`], [R`$|X-\mu|<\delta$`, R`$\mu-\delta<X<\mu+\delta$`], ['Événement contraire', R`$P(|X-\mu|<\delta)\geqslant1-\dfrac V{\delta^2}$`]]],
  ['ex', R`$X$ a pour espérance $50$ et pour variance $16$. Minorer $P(40<X<60)$.`, [R`$40<X<60\iff|X-50|<10$. On applique l’inégalité de Bienaymé-Tchebychev avec $\delta=10$.`, R`$P(|X-50|\geqslant10)\leqslant\dfrac{16}{100}=0{,}16$, donc $P(40<X<60)\geqslant1-0{,}16=0{,}84$.`]],
  ['p', R`Avec $\delta=k\sigma$, on obtient $P(|X-\mu|\geqslant k\sigma)\leqslant\dfrac1{k^2}$. L’inégalité est **universelle**, mais souvent large : la vraie probabilité peut être bien plus petite.`],
  ['piege', R`Elle donne une **majoration**, pas la valeur. Si $\dfrac V{\delta^2}\geqslant1$, elle n’apprend rien.`]],
  k: { q: R`$\mu=20$, $V=4$. Que donne l’inégalité pour $P(|X-20|\geqslant5)$ ?`, o: [R`Elle est au plus $0{,}16$`, R`Elle vaut $0{,}16$`, R`Elle est au moins $0{,}8$`], e: R`$\dfrac4{25}=0{,}16$ : c’est un majorant.` } },
{ t: 'L’inégalité de concentration', min: 8, b: [
  ['p', R`On prend un échantillon $(X_1,\ldots,X_n)$ d’espérance $\mu$ et de variance $V$. Sa moyenne est $M_n=\dfrac{X_1+\cdots+X_n}n$.`],
  ['th', 'Inégalité de concentration', R`Pour tout réel $\delta>0$ et tout entier $n\geqslant1$ :
$P(|M_n-\mu|\geqslant\delta)\leqslant\dfrac V{n\delta^2}$.`],
  ['dem', 'D’où elle vient', [R`$(X_1,\ldots,X_n)$ est un échantillon, donc $E(M_n)=\mu$ et $V(M_n)=\dfrac Vn$.`, R`On applique l’inégalité de Bienaymé-Tchebychev à $M_n$ : $P(|M_n-\mu|\geqslant\delta)\leqslant\dfrac{V(M_n)}{\delta^2}=\dfrac V{n\delta^2}$.`]],
  ['ex', R`On lance $1000$ fois une pièce équilibrée. Majorer la probabilité que la fréquence de pile s’écarte de $0{,}5$ d’au moins $0{,}05$.`, [R`Chaque lancer suit une loi de Bernoulli de paramètre $0{,}5$ : $\mu=0{,}5$ et $V=0{,}25$. Les lancers sont indépendants.`, R`$P(|M_{1000}-0{,}5|\geqslant0{,}05)\leqslant\dfrac{0{,}25}{1000\times0{,}05^2}=0{,}1$.`]],
  ['piege', R`$\delta$ est au **carré**, mais pas $n$. Et $V$ est la variance d’une seule variable, pas celle de la moyenne.`]],
  k: { q: R`Quand $n$ est multiplié par $10$, le majorant $\dfrac V{n\delta^2}$ est…`, o: ['divisé par 10', 'divisé par 100', 'multiplié par 10'], e: R`$n$ est au dénominateur, sans carré.` } },
{ t: 'La loi des grands nombres', min: 7, b: [
  ['th', 'Loi des grands nombres', R`Soit $(X_1,\ldots,X_n)$ un échantillon d’une loi d’espérance $\mu$, et $M_n$ sa moyenne. Pour tout réel $\delta>0$ :
$\displaystyle\lim_{n\to+\infty}P(|M_n-\mu|\geqslant\delta)=0$.`],
  ['dem', 'Preuve en deux lignes', [R`Une probabilité est positive. Avec l’inégalité de concentration, $0\leqslant P(|M_n-\mu|\geqslant\delta)\leqslant\dfrac V{n\delta^2}$.`, R`$\displaystyle\lim_{n\to+\infty}\dfrac V{n\delta^2}=0$. On conclut avec le théorème des gendarmes.`]],
  ['act', 'pieces'],
  ['p', R`**Ce que cela justifie.** Quand on répète une expérience un grand nombre de fois, la fréquence observée est proche de la probabilité. C’est le principe des simulations et des sondages.`],
  ['piege', R`Le hasard n’a pas de mémoire. Après dix piles de suite, la probabilité d’obtenir face au lancer suivant est toujours $0{,}5$. C’est la **moyenne** qui se stabilise, pas les lancers qui se compensent.`]],
  k: { q: 'Une pièce équilibrée vient de donner cinq fois pile. Au lancer suivant…', o: ['pile a encore une chance sur deux', 'face est plus probable', 'pile est plus probable'], e: 'Les lancers sont indépendants.' } },
{ t: 'Choisir la taille d’un échantillon', min: 9, b: [
  ['meth', 'trouver une taille d’échantillon', R`On veut $P(|M_n-\mu|\geqslant\delta)\leqslant r$, où $r$ est le risque accepté.
1. Donne $\mu$, $V$ et $\delta$.
2. Écris l’inégalité de concentration.
3. Il **suffit** que $\dfrac V{n\delta^2}\leqslant r$.
4. Isole $n$ : $n\geqslant\dfrac V{r\delta^2}$. Conclus par un entier.`],
  ['ex', R`On veut estimer une proportion $p$ à moins de $0{,}03$ près, avec un risque d’au plus $5\ \%$. Quelle taille suffit, sans rien savoir sur $p$ ?`, [R`Chaque réponse suit une loi de Bernoulli de paramètre $p$ : $V=p(1-p)$. Or $p\mapsto p-p^2$ admet pour maximum $\dfrac14$ sur $[0\,;1]$, en $p=\dfrac12$. Donc $V\leqslant\dfrac14$.`, R`$P(|M_n-p|\geqslant0{,}03)\leqslant\dfrac{0{,}25}{n\times0{,}03^2}$. Il suffit que $\dfrac{0{,}25}{0{,}0009\,n}\leqslant0{,}05$.`, R`$n\geqslant\dfrac{0{,}25}{0{,}05\times0{,}0009}\approx5555{,}6$ : une taille de **5556** suffit.`]],
  ['p', R`« Suffit » ne veut pas dire « est nécessaire » : l’inégalité est large, et une taille plus petite convient souvent en pratique.`],
  ['piege', R`Écris « il suffit que », pas « il faut que ». Et arrondis toujours $n$ à l’entier **supérieur**.`]],
  k: { q: R`Pour diviser l’écart $\delta$ par $2$ avec le même risque, la taille suffisante est multipliée par…`, o: ['4', '2', '8'], e: R`$\delta$ est au carré dans $n\geqslant\dfrac V{r\delta^2}$.` } }
],
QUESTIONS: [
  ['bt', 'cou', R`Quel est le majorant donné par l’inégalité de Bienaymé-Tchebychev ?`, [R`$\dfrac V{\delta^2}$`, R`$\dfrac\sigma{\delta^2}$`, R`$\dfrac V\delta$`, R`$\dfrac{\delta^2}V$`], R`$V$ est la variance et $\delta$ l’écart, au carré.`],
  ['bt', 'cal', R`$\mu=100$, $\sigma=5$. Majorer $P(|X-100|\geqslant20)$.`, [R`$0{,}0625$`, R`$0{,}0125$`, R`$0{,}25$`, R`$0{,}9375$`], R`$V=25$ et $\dfrac{25}{400}=0{,}0625$.`],
  ['bt', 'rai', R`$E(X)=30$. À quoi correspond l’événement $\{24<X<36\}$ ?`, [R`$|X-30|<6$`, R`$|X-30|\geqslant6$`, R`$|X-30|<12$`, R`$|X-6|<30$`], R`L’intervalle est centré en $30$ et de rayon $6$.`],
  ['bt', 'rai', R`On trouve $P(|X-\mu|\geqslant\delta)\leqslant1{,}8$. Que conclure ?`, ['Rien : toute probabilité est au plus 1', 'Une erreur de calcul', R`La probabilité est $1$`, R`La probabilité est $0{,}8$`], R`L’inégalité est vraie, mais inutile quand $\dfrac V{\delta^2}\geqslant1$.`],
  ['con', 'cou', R`Quel majorant donne l’inégalité de concentration pour $P(|M_n-\mu|\geqslant\delta)$ ?`, [R`$\dfrac V{n\delta^2}$`, R`$\dfrac{nV}{\delta^2}$`, R`$\dfrac V{n^2\delta}$`, R`$\dfrac V{\delta^2}$`], R`Car $V(M_n)=\dfrac Vn$.`],
  ['con', 'cal', R`$V=2$, $n=100$, $\delta=0{,}5$. Quel est le majorant ?`, [R`$0{,}08$`, R`$0{,}04$`, R`$0{,}8$`, R`$0{,}02$`], R`$\dfrac2{100\times0{,}25}$.`],
  ['con', 'hyp', R`Quelle hypothèse porte sur $X_1,\ldots,X_n$ ?`, ['Elles sont indépendantes et de même loi', 'Elles sont positives', 'Elles suivent une loi binomiale', 'Leur variance vaut 1'], 'C’est la définition d’un échantillon.'],
  ['lgn', 'cou', 'Que dit la loi des grands nombres ?', [R`La probabilité que $M_n$ s’écarte de $\mu$ d’au moins $\delta$ tend vers $0$`, R`$M_n=\mu$ pour $n$ assez grand`, 'Les résultats finissent par se compenser', R`$X_n$ tend vers $\mu$`], 'C’est la probabilité de l’écart qui tend vers 0.'],
  ['lgn', 'rai', 'À la roulette, le rouge est sorti 8 fois de suite. Que faut-il en penser pour le tour suivant ?', ['Cela ne change rien à sa probabilité', 'Le noir est plus probable', 'Le rouge est plus probable', 'Le noir est certain'], 'Les tours sont indépendants.'],
  ['lgn', 'con', 'On simule 100 000 fois une expérience et on trouve une fréquence de 0,312. Que peut-on dire ?', ['La probabilité est sans doute proche de 0,312', 'La probabilité vaut exactement 0,312', 'On ne peut rien dire', 'La probabilité vaut 0,3'], 'La loi des grands nombres justifie l’estimation, pas l’égalité.'],
  ['tai', 'cal', R`$V=1$, $\delta=0{,}1$, risque $0{,}05$. Quelle taille suffit ?`, ['2000', '200', '20 000', '100'], R`$n\geqslant\dfrac1{0{,}05\times0{,}01}=2000$.`],
  ['tai', 'rai', R`Pourquoi peut-on majorer $p(1-p)$ par $\dfrac14$ ?`, [R`C’est le maximum de $p-p^2$ sur $[0\,;1]$`, R`Car $p\leqslant\dfrac14$`, 'Par indépendance', R`Car $p=\dfrac12$ toujours`], R`Il est atteint en $p=\dfrac12$.`],
  ['tai', 'con', R`On trouve $n\geqslant1234{,}2$. Que conclure ?`, ['Une taille de 1235 suffit', 'Une taille de 1234 suffit', 'Il faut exactement 1234 personnes', R`$n=1234{,}2$`], 'On prend l’entier supérieur, et la condition est suffisante.']
],
OFFICIELS: [['26-MATJ2ME1', 'exercice 3, pages 4 et 5', 'Inégalité de Bienaymé-Tchebychev', BO + 'jour-2-517817.pdf#page=4'], ['26-MATJ2AN1', 'exercice 1, pages 2 et 3', 'Fréquence d’un échantillon', BO + 'jour-2-517037.pdf#page=2']],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Remplir des bouteilles', min: 25, intro: R`Une machine remplit des bouteilles. Le volume $X$, en $\text{cL}$, a pour espérance $75$ et pour écart type $0{,}4$. Une bouteille est conforme si $74<X<76$.`, q: [
  { s: 'bt', q: R`**1.** Écrire l’événement « la bouteille est conforme » avec une valeur absolue.`, h: R`L’intervalle est centré en $75$.`, c: [R`$74<X<76\iff-1<X-75<1\iff|X-75|<1$.`], g: [[3, 'L’écriture est justifiée', 'not']] },
  { s: 'bt', q: R`**2.** Montrer que la probabilité qu’une bouteille soit conforme est au moins $0{,}84$.`, h: 'Passe par l’événement contraire.', c: [R`$E(X)=75$ et $V(X)=0{,}4^2=0{,}16$. D’après l’inégalité de Bienaymé-Tchebychev avec $\delta=1$, $P(|X-75|\geqslant1)\leqslant\dfrac{0{,}16}{1^2}=0{,}16$.`, R`Donc $P(74<X<76)=1-P(|X-75|\geqslant1)\geqslant1-0{,}16=0{,}84$.`], g: [[2, 'L’inégalité est nommée, avec espérance, variance et δ', 'hyp'], [2, 'La majoration est juste', 'cal'], [2, 'Le passage au contraire est rédigé', 'rai']] },
  { s: 'con', q: R`**3.** On prélève $100$ bouteilles, de volumes indépendants. On note $M$ le volume moyen. Majorer $P(|M-75|\geqslant0{,}1)$.`, h: R`$V(M)=\dfrac{0{,}16}{100}$.`, c: [R`Les volumes forment un échantillon de taille $100$. D’après l’inégalité de concentration, $P(|M-75|\geqslant0{,}1)\leqslant\dfrac{0{,}16}{100\times0{,}1^2}=0{,}16$.`], g: [[2, 'L’échantillon et le théorème sont cités', 'hyp'], [3, 'Le majorant est juste', 'cal']] },
  { s: 'tai', q: R`**4.** Quelle taille d’échantillon suffit pour que ce risque soit d’au plus $0{,}02$ ?`, h: R`Il suffit que $\dfrac{0{,}16}{n\times0{,}01}\leqslant0{,}02$.`, c: [R`$P(|M_n-75|\geqslant0{,}1)\leqslant\dfrac{0{,}16}{0{,}01n}=\dfrac{16}n$. Il suffit que $\dfrac{16}n\leqslant0{,}02$, soit $n\geqslant800$.`, 'Un échantillon de **800 bouteilles** suffit.'], g: [[3, 'La condition est posée et résolue', 'cal'], [3, 'La conclusion dit « suffit » et donne un entier', 'con']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Un sondage avant une élection', min: 45, intro: R`Dans une ville très peuplée, une proportion inconnue $p$ des électeurs soutient le projet de piscine. On interroge au hasard $n$ électeurs. Le choix est assimilé à un tirage avec remise. Pour tout $i$, $X_i=1$ si la personne $i$ soutient le projet, et $X_i=0$ sinon. On note $S_n=X_1+\cdots+X_n$ et $F_n=\dfrac{S_n}n$ la fréquence observée.`, q: [
  { s: 'lgn', q: R`**1.** Donner la loi de $X_i$, son espérance et sa variance, puis la loi de $S_n$.`, h: 'Reconnais une loi de Bernoulli, puis un schéma.', c: [R`$X_i$ suit la loi de Bernoulli de paramètre $p$ : $E(X_i)=p$ et $V(X_i)=p(1-p)$.`, R`Les $X_i$ sont indépendantes et de même loi. $S_n$ compte les succès dans un schéma de $n$ épreuves de paramètre $p$, donc $S_n$ suit $\mathcal B(n\,;p)$.`], g: [[2, 'La loi de Bernoulli et ses paramètres sont donnés', 'cou'], [2, 'La loi binomiale est justifiée', 'hyp']] },
  { s: 'con', q: R`**2.** Montrer que $E(F_n)=p$ et $V(F_n)=\dfrac{p(1-p)}n$.`, h: R`$F_n=\dfrac1nS_n$.`, c: [R`Par linéarité, $E(F_n)=\dfrac1nE(S_n)=\dfrac{np}n=p$.`, R`$V(F_n)=\dfrac1{n^2}V(S_n)=\dfrac{np(1-p)}{n^2}=\dfrac{p(1-p)}n$.`], g: [[1, 'L’espérance est démontrée', 'rai'], [2, 'La variance utilise le carré de 1/n', 'cal']] },
  { s: 'tai', q: R`**3.** Montrer que, pour tout $p\in[0\,;1]$, $p(1-p)\leqslant\dfrac14$.`, h: R`Calcule $\dfrac14-p(1-p)$.`, c: [R`Pour tout $p\in[0\,;1]$, $\dfrac14-p(1-p)=p^2-p+\dfrac14=\left(p-\dfrac12\right)^2\geqslant0$. Donc $p(1-p)\leqslant\dfrac14$.`], g: [[3, 'L’inégalité est démontrée', 'rai']] },
  { s: 'con', q: R`**4.** En déduire que, pour tout $\delta>0$, $P(|F_n-p|\geqslant\delta)\leqslant\dfrac1{4n\delta^2}$.`, h: 'Bienaymé-Tchebychev, puis la question 3.', c: [R`D’après l’inégalité de Bienaymé-Tchebychev appliquée à $F_n$, pour tout $\delta>0$, $P(|F_n-p|\geqslant\delta)\leqslant\dfrac{V(F_n)}{\delta^2}=\dfrac{p(1-p)}{n\delta^2}$.`, R`D’après la question 3, $\dfrac{p(1-p)}{n\delta^2}\leqslant\dfrac1{4n\delta^2}$, car $n\delta^2>0$.`], g: [[2, 'Le théorème est cité et appliqué à la fréquence', 'hyp'], [1, 'La majoration est conclue', 'con']] },
  { s: 'tai', q: R`**5.** Quelle taille suffit pour que $F_n$ soit à moins de $0{,}05$ de $p$ avec une probabilité d’au moins $0{,}95$ ?`, h: 'Le risque est 0,05.', c: [R`On veut $P(|F_n-p|<0{,}05)\geqslant0{,}95$, c’est-à-dire $P(|F_n-p|\geqslant0{,}05)\leqslant0{,}05$.`, R`Il suffit que $\dfrac1{4n\times0{,}0025}=\dfrac{100}n\leqslant0{,}05$, soit $n\geqslant2000$. Interroger **2000 personnes** suffit.`], g: [[2, 'La condition est traduite avec le contraire', 'rai'], [2, 'La taille est juste', 'cal']] },
  { s: 'lgn', q: R`**6.** On interroge $2000$ personnes et $1140$ soutiennent le projet. Peut-on penser que le projet est majoritaire ?`, h: R`Calcule la fréquence, puis regarde l’écart avec $0{,}5$.`, c: [R`La fréquence observée est $\dfrac{1140}{2000}=0{,}57$. Or la fréquence d’un tel échantillon est à moins de $0{,}05$ de $p$ avec une probabilité d’au moins $0{,}95$.`, R`Si c’est le cas ici, $p>0{,}57-0{,}05=0{,}52>0{,}5$. On peut donc penser, avec un faible risque d’erreur, que le projet est majoritaire. Ce n’est pas une certitude.`], g: [[2, 'La fréquence et l’intervalle sont utilisés', 'rai'], [1, 'La conclusion est prudente', 'con']] }] }
]
};
