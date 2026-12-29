// Maths expertes : matrices
CH.x10 = {
slug: 'matrices', court: 'les matrices', sur: 'sur les matrices', titre: 'Matrices', debut: 'Commence les matrices', src: ['progg', 'mat1', 'mat2'], ess: 3,
note: 'Le produit de matrices n’est pas commutatif. Garde cette phrase en tête pendant tout le chapitre.',
act: { mt: 0 },
ACT: {
  transfo() {
    const L = [['Identité', [1, 0, 0, 1], 'La figure ne bouge pas.'], ['Symétrie', [1, 0, 0, -1], 'Symétrie par rapport à l’axe des abscisses.'], ['Rotation', [0, -1, 1, 0], 'Rotation d’un quart de tour, sens direct, autour de O.'], ['Homothétie', [1.5, 0, 0, 1.5], 'Homothétie de centre O et de rapport 1,5.']], [nom, [a, b, c, d], txt] = L[act.mt], F = [[0.5, 0.5], [2, 0.5], [2, 1], [1, 1], [1, 2], [0.5, 2]], u = 32, P = f => 'M' + f.map(([x, y]) => (165 + u * x).toFixed(1) + ' ' + (110 - u * y).toFixed(1)).join('L') + 'Z';
    return `<h3>Une matrice agit sur le plan</h3>` + PLANZ(u, `<path d="${P(F)}" fill="var(--clair)" fill-opacity=".5" stroke="var(--clair)" stroke-width="2"/><path d="${P(F.map(([x, y]) => [a * x + b * y, c * x + d * y]))}" fill="var(--orange)" fill-opacity=".35" stroke="var(--orange)" stroke-width="3"/>`, nom) + `<p>${T(`$\\begin{pmatrix}x'\\\\y'\\end{pmatrix}=\\begin{pmatrix}${[a, b].map(v => nb(v, 1).replace(',', '{,}').replace('−', '-')).join('&')}\\\\${[c, d].map(v => nb(v, 1).replace(',', '{,}').replace('−', '-')).join('&')}\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix}$`)}</p><p>${txt}</p><div class="bts">${L.map((l, i) => bt('pasact', l[0], 'transfo,mt,=' + i, i === act.mt ? '' : 'b2')).join('')}</div>`;
  }
},
COMP: {
  ope: ['Somme, produit par un réel, taille', 1, 'Écris la taille de chaque matrice avant de calculer.'],
  pro: ['Produit de matrices', 1, 'Calcule AB puis BA pour deux matrices 2 × 2 de ton choix.'],
  inv: ['Matrice inverse', 2, 'Calcule ad − bc avant toute chose, puis vérifie que le produit donne I.'],
  sys: ['Systèmes linéaires', 2, 'Écris un système sous la forme AX = B, puis X = A⁻¹B.'],
  pui: ['Puissances d’une matrice', 3, 'Refais la récurrence Aⁿ = PDⁿP⁻¹.'],
  sui: ['Suites de matrices colonnes', 4, 'Cherche d’abord la colonne X telle que X = AX + C.']
},
LECONS: [
{ t: 'Calculer avec des matrices', min: 9, b: [
  ['def', 'Matrice', R`Une matrice de taille $n\times p$ est un tableau de nombres à $n$ lignes et $p$ colonnes. Elle est **carrée** d’ordre $n$ si $n=p$. Une matrice **colonne** a une seule colonne, une matrice **ligne** a une seule ligne.`],
  ['p', R`On additionne deux matrices de **même taille** coefficient par coefficient. Pour multiplier par un réel, on multiplie chaque coefficient.`],
  ['def', 'Produit', R`Le produit $AB$ existe si le nombre de **colonnes de $A$** est égal au nombre de **lignes de $B$**. Son coefficient ligne $i$, colonne $j$ s’obtient avec la ligne $i$ de $A$ et la colonne $j$ de $B$.`],
  ['ex', R`Calculer $AB$ et $BA$ avec $A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$ et $B=\begin{pmatrix}4&1\\2&0\end{pmatrix}$.`, [
    R`$AB=\begin{pmatrix}1\times4+2\times2&1\times1+2\times0\\0\times4+3\times2&0\times1+3\times0\end{pmatrix}=\begin{pmatrix}8&1\\6&0\end{pmatrix}$.`,
    R`$BA=\begin{pmatrix}4&11\\2&4\end{pmatrix}$. **Conclusion.** $AB\neq BA$.`]],
  ['th', 'Matrice identité', R`$I_2=\begin{pmatrix}1&0\\0&1\end{pmatrix}$ vérifie $AI_2=I_2A=A$ pour toute matrice carrée $A$ d’ordre $2$.`],
  ['act', 'transfo'],
  ['piege', R`En général, $AB\neq BA$. Et $AB=0$ n’entraîne pas $A=0$ ou $B=0$. Les réflexes sur les nombres ne marchent plus.`]],
  k: { q: R`$A$ est de taille $2\times3$ et $B$ de taille $3\times4$. Quelle est la taille de $AB$ ?`, o: [R`$2\times4$`, R`$3\times3$`, R`Le produit n’existe pas.`], e: R`Lignes de $A$, colonnes de $B$.` } },
{ t: 'Inverse et systèmes', min: 9, b: [
  ['def', 'Matrice inversible', R`Une matrice carrée $A$ d’ordre $n$ est **inversible** s’il existe une matrice $A^{-1}$ telle que $AA^{-1}=A^{-1}A=I_n$.`],
  ['th', 'Ordre 2', R`$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ est inversible si et seulement si $ad-bc\neq0$. Alors $A^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`],
  ['dem', 'Vérification', [
    R`$\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}=\begin{pmatrix}ad-bc&0\\0&ad-bc\end{pmatrix}=(ad-bc)I_2$, et de même dans l’autre ordre.`,
    R`Si $ad-bc\neq0$, on divise : $A$ est inversible.`,
    R`Si $ad-bc=0$ et si $A$ était inversible, en multipliant à gauche par $A^{-1}$ on obtiendrait $\begin{pmatrix}d&-b\\-c&a\end{pmatrix}=0$, donc $A=0$, qui n’est pas inversible. C’est impossible.`]],
  ['th', 'Système linéaire', R`Si $A$ est inversible, le système $AX=B$ a une unique solution : $X=A^{-1}B$.`],
  ['ex', R`Résoudre $\begin{cases}3x+2y=1\\4x+3y=2\end{cases}$.`, [
    R`Le système s’écrit $AX=B$ avec $A=\begin{pmatrix}3&2\\4&3\end{pmatrix}$, $X=\begin{pmatrix}x\\y\end{pmatrix}$ et $B=\begin{pmatrix}1\\2\end{pmatrix}$.`,
    R`$3\times3-2\times4=1\neq0$, donc $A$ est inversible et $A^{-1}=\begin{pmatrix}3&-2\\-4&3\end{pmatrix}$.`,
    R`$X=A^{-1}B=\begin{pmatrix}3-4\\-4+6\end{pmatrix}=\begin{pmatrix}-1\\2\end{pmatrix}$. **Conclusion.** $x=-1$ et $y=2$.`]],
  ['piege', R`$X=A^{-1}B$, et non $BA^{-1}$ : l’ordre compte. On n’écrit jamais $\dfrac BA$.`]],
  k: { q: R`$\begin{pmatrix}2&3\\4&6\end{pmatrix}$ est-elle inversible ?`, o: [R`Non, car $2\times6-3\times4=0$.`, R`Oui, car ses coefficients sont non nuls.`, R`Oui, car elle est carrée.`], e: R`Ses deux lignes sont proportionnelles.` } },
{ t: 'Puissances d’une matrice', min: 10, b: [
  ['def', 'Puissance', R`$A^n=A\times A\times\dots\times A$ ($n$ facteurs), et $A^0=I$.`],
  ['th', 'Matrice diagonale', R`Pour tout entier naturel $n$, $\begin{pmatrix}\lambda&0\\0&\mu\end{pmatrix}^n=\begin{pmatrix}\lambda^n&0\\0&\mu^n\end{pmatrix}$.`],
  ['th', 'Se ramener à une matrice diagonale', R`Si $A=PDP^{-1}$, avec $P$ inversible, alors, pour tout entier naturel $n$, $A^n=PD^nP^{-1}$.`],
  ['dem', 'Par récurrence', [
    R`Pour tout entier naturel $n$, on note $H(n)$ : « $A^n=PD^nP^{-1}$ ».`,
    R`**Initialisation.** $PD^0P^{-1}=PP^{-1}=I=A^0$ : $H(0)$ est vraie.`,
    R`**Hérédité.** Soit $n$ un entier naturel tel que $H(n)$ soit vraie. $A^{n+1}=A^n\times A=PD^nP^{-1}\times PDP^{-1}=PD^n\times D P^{-1}=PD^{n+1}P^{-1}$, car $P^{-1}P=I$.`,
    R`**Conclusion.** Par récurrence, $A^n=PD^nP^{-1}$ pour tout entier naturel $n$.`]],
  ['ex', R`Soit $T=\begin{pmatrix}2&1\\0&2\end{pmatrix}$. Conjecturer $T^n$ avec $T^2$ et $T^3$.`, [
    R`$T^2=\begin{pmatrix}4&4\\0&4\end{pmatrix}$ et $T^3=\begin{pmatrix}8&12\\0&8\end{pmatrix}$.`,
    R`On conjecture $T^n=\begin{pmatrix}2^n&n2^{n-1}\\0&2^n\end{pmatrix}$ pour $n\geqslant1$. **Attention :** il reste à le démontrer par récurrence.`]],
  ['piege', R`Pour une matrice **non diagonale**, on n’élève pas les coefficients à la puissance $n$.`]],
  k: { q: R`$D=\begin{pmatrix}3&0\\0&-1\end{pmatrix}$. Que vaut $D^4$ ?`, o: [R`$\begin{pmatrix}81&0\\0&1\end{pmatrix}$`, R`$\begin{pmatrix}12&0\\0&-4\end{pmatrix}$`, R`$\begin{pmatrix}81&1\\1&1\end{pmatrix}$`], e: R`$3^4=81$ et $(-1)^4=1$.` } },
{ t: 'Suites de matrices colonnes', min: 10, b: [
  ['p', R`Deux suites liées, comme $a_{n+1}=2a_n+b_n+1$ et $b_{n+1}=a_n+3b_n$, s’écrivent avec une seule relation : $U_{n+1}=AU_n+C$, où $U_n=\begin{pmatrix}a_n\\b_n\end{pmatrix}$.`],
  ['th', 'Cas où C est nulle', R`Si $U_{n+1}=AU_n$ pour tout entier naturel $n$, alors $U_n=A^nU_0$.`],
  ['meth', 'étudier Uₙ₊₁ = AUₙ + C', R`**1.** Cherche une matrice colonne $X$ telle que $X=AX+C$, soit $(I-A)X=C$.
**2.** Pose $V_n=U_n-X$. Alors $V_{n+1}=AV_n$.
**3.** Donc $V_n=A^nV_0$ et $U_n=A^n(U_0-X)+X$.
**4.** Calcule $A^n$, puis la limite de chaque coefficient.`],
  ['dem', 'Pourquoi V vérifie une relation plus simple', [
    R`Soit $n$ un entier naturel. $V_{n+1}=U_{n+1}-X=(AU_n+C)-(AX+C)$.`, R`**Conclusion.** $V_{n+1}=A(U_n-X)=AV_n$.`]],
  ['p', R`C’est la même idée que pour les suites arithmético-géométriques $u_{n+1}=au_n+b$ : on retire le point fixe.`],
  ['piege', R`$U_n=A^nU_0$, dans cet ordre. $U_0A^n$ n’a pas de sens : une colonne de $2$ lignes ne se multiplie pas à droite par une matrice $2\times2$.`]],
  k: { q: R`$U_{n+1}=AU_n$. Que vaut $U_5$ ?`, o: [R`$A^5U_0$`, R`$5AU_0$`, R`$U_0A^5$`], e: R`On multiplie cinq fois à gauche par $A$.` } }
],
QUESTIONS: [
['ope','cal',R`$2\begin{pmatrix}1&0\\3&-1\end{pmatrix}-\begin{pmatrix}0&1\\1&1\end{pmatrix}=\dots$`,[R`$\begin{pmatrix}2&-1\\5&-3\end{pmatrix}$`,R`$\begin{pmatrix}2&1\\5&-1\end{pmatrix}$`,R`$\begin{pmatrix}2&-1\\7&-3\end{pmatrix}$`,R`$\begin{pmatrix}1&-1\\2&-2\end{pmatrix}$`],R`On calcule coefficient par coefficient.`],
['ope','hyp',R`Quand peut-on additionner deux matrices ?`,[R`Quand elles ont la même taille`,R`Toujours`,R`Quand elles sont carrées`,R`Quand les colonnes de l’une égalent les lignes de l’autre`],R`La dernière condition est celle du produit.`],
['ope','cou',R`Quelle est la taille d’une matrice colonne à trois coefficients ?`,[R`$3\times1$`,R`$1\times3$`,R`$3\times3$`,R`$3$`],R`Trois lignes, une colonne.`],
['pro','cal',R`$\begin{pmatrix}2&1\\0&3\end{pmatrix}\begin{pmatrix}4\\5\end{pmatrix}=\dots$`,[R`$\begin{pmatrix}13\\15\end{pmatrix}$`,R`$\begin{pmatrix}8\\15\end{pmatrix}$`,R`$\begin{pmatrix}12\\15\end{pmatrix}$`,R`$(13\ \ 15)$`],R`$2\times4+1\times5=13$ et $0\times4+3\times5=15$.`],
['pro','rai',R`Pour deux matrices carrées $A$ et $B$, que vaut $(A+B)^2$ ?`,[R`$A^2+AB+BA+B^2$`,R`$A^2+2AB+B^2$`,R`$A^2+B^2$`,R`$2A+2B$`],R`$AB$ et $BA$ peuvent être différents.`],
['pro','rai',R`$AB=0$. Peut-on conclure que $A=0$ ou $B=0$ ?`,[R`Non`,R`Oui`,R`Oui, si elles sont carrées`,R`Oui, si leurs coefficients sont positifs`],R`$\begin{pmatrix}1&0\\0&0\end{pmatrix}\begin{pmatrix}0&0\\0&1\end{pmatrix}=0$.`],
['inv','cal',R`Quel est l’inverse de $\begin{pmatrix}2&1\\5&3\end{pmatrix}$ ?`,[R`$\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$`,R`$\begin{pmatrix}-2&1\\5&-3\end{pmatrix}$`,R`$\begin{pmatrix}3&1\\5&2\end{pmatrix}$`,R`$\begin{pmatrix}1/2&1\\1/5&1/3\end{pmatrix}$`],R`$ad-bc=6-5=1$. On échange la diagonale et on change les signes des autres.`],
['inv','rai',R`Pour quelles valeurs de $k$ la matrice $\begin{pmatrix}k&2\\8&k\end{pmatrix}$ n’est-elle pas inversible ?`,[R`$4$ et $-4$`,R`$4$ seulement`,'$0$','$16$'],R`$k^2-16=0$.`],
['inv','rai',R`$A^2=3I$. Quelle est l’inverse de $A$ ?`,[R`$\dfrac13A$`,R`$3A$`,R`$-A$`,R`$A$ n’est pas inversible.`],R`$A\times\dfrac13A=\dfrac13\times3I=I$.`],
['sys','cou',R`Quelle est l’écriture matricielle de $\begin{cases}x-2y=3\\4x+y=5\end{cases}$ ?`,[R`$\begin{pmatrix}1&-2\\4&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}3\\5\end{pmatrix}$`,R`$\begin{pmatrix}1&4\\-2&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}3\\5\end{pmatrix}$`,R`$\begin{pmatrix}1&2\\4&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}3\\5\end{pmatrix}$`,R`$\begin{pmatrix}3\\5\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}1&-2\\4&1\end{pmatrix}$`],R`Chaque ligne de la matrice correspond à une équation.`],
['sys','rai',R`$AX=B$ avec $A$ inversible. Comment obtient-on $X$ ?`,[R`En multipliant à gauche par $A^{-1}$`,R`En multipliant à droite par $A^{-1}$`,R`En divisant $B$ par $A$`,R`En soustrayant $A$`],R`$A^{-1}AX=A^{-1}B$, donc $X=A^{-1}B$.`],
['sys','cal',R`$A^{-1}=\begin{pmatrix}1&-1\\0&2\end{pmatrix}$ et $B=\begin{pmatrix}5\\3\end{pmatrix}$. Quelle est la solution de $AX=B$ ?`,[R`$\begin{pmatrix}2\\6\end{pmatrix}$`,R`$\begin{pmatrix}8\\6\end{pmatrix}$`,R`$\begin{pmatrix}5\\1\end{pmatrix}$`,R`$\begin{pmatrix}2\\3\end{pmatrix}$`],R`$5-3=2$ et $2\times3=6$.`],
['pui','cal',R`$J=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Que vaut $J^3$ ?`,[R`$\begin{pmatrix}1&3\\0&1\end{pmatrix}$`,R`$\begin{pmatrix}1&1\\0&1\end{pmatrix}$`,R`$\begin{pmatrix}3&3\\0&3\end{pmatrix}$`,R`$\begin{pmatrix}1&2\\0&1\end{pmatrix}$`],R`$J^2=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, puis on multiplie encore par $J$.`],
['pui','rai',R`$A=PDP^{-1}$. Pourquoi $A^2=PD^2P^{-1}$ ?`,[R`Au milieu, $P^{-1}P=I$ disparaît.`,R`Parce que $PD=DP$.`,R`Parce que $P^2=P$.`,R`Parce que $D$ est diagonale.`],R`$PDP^{-1}PDP^{-1}=PD\,I\,DP^{-1}$.`],
['pui','cal',R`$R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ est la matrice d’un quart de tour. Que vaut $R^4$ ?`,[R`$I_2$`,R`$-I_2$`,R`$R$`,R`La matrice nulle`],R`Quatre quarts de tour font un tour complet.`],
['sui','cou',R`$U_{n+1}=AU_n$ pour tout entier naturel $n$. Quelle est l’expression de $U_n$ ?`,[R`$A^nU_0$`,R`$nAU_0$`,R`$U_0A^n$`,R`$A^{n+1}U_0$`],R`Cela se démontre par récurrence.`],
['sui','cal',R`$X=AX+C$. Quelle équation faut-il résoudre pour trouver $X$ ?`,[R`$(I-A)X=C$`,R`$(1-A)X=C$`,R`$(A-I)X=C$`,R`$X(I-A)=C$`],R`$X-AX=IX-AX$. On écrit $I$, et non le nombre $1$.`],
['sui','rai',R`Pourquoi pose-t-on $V_n=U_n-X$, avec $X=AX+C$ ?`,[R`Pour obtenir $V_{n+1}=AV_n$`,R`Pour rendre $A$ inversible`,R`Pour que $V_0=0$`,R`Pour supprimer $A$`],R`Les deux matrices $C$ s’éliminent dans la soustraction.`]
],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Produit, inverse, système, puissance', min: 35, intro: R`On pose $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$, $B=\begin{pmatrix}1&-1\\0&2\end{pmatrix}$ et $J=\begin{pmatrix}1&1\\0&1\end{pmatrix}$.`, q: [
  { s: 'pro', q: R`**1.** Calculer $AB$ et $BA$. Que remarque-t-on ?`, h: R`Ligne par colonne.`, c: [
    R`Première ligne de $AB$ : $2\times1+1\times0=2$ et $2\times(-1)+1\times2=0$. Seconde ligne : $5\times1+3\times0=5$ et $5\times(-1)+3\times2=1$. Donc $AB=\begin{pmatrix}2&0\\5&1\end{pmatrix}$.`,
    R`$BA=\begin{pmatrix}2-5&1-3\\0+10&0+6\end{pmatrix}=\begin{pmatrix}-3&-2\\10&6\end{pmatrix}$. **Conclusion.** $AB\neq BA$ : le produit de matrices n’est pas commutatif.`], g: [[2, 'AB est juste.', 'cal'], [2, 'BA est juste.', 'cal'], [1, 'La non-commutativité est signalée.', 'con']] },
  { s: 'inv', q: R`**2.** Montrer que $A$ est inversible et déterminer $A^{-1}$.`, h: R`Calcule $ad-bc$.`, c: [
    R`$2\times3-1\times5=1\neq0$, donc $A$ est inversible.`, R`**Conclusion.** $A^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$.`], g: [[2, 'La condition ad − bc ≠ 0 est écrite.', 'hyp'], [2, 'L’inverse est juste.', 'cal']] },
  { s: 'sys', q: R`**3.** En déduire la solution du système $\begin{cases}2x+y=4\\5x+3y=7\end{cases}$.`, h: R`$X=A^{-1}\begin{pmatrix}4\\7\end{pmatrix}$.`, c: [
    R`Le système équivaut à $AX=C$, avec $X=\begin{pmatrix}x\\y\end{pmatrix}$ et $C=\begin{pmatrix}4\\7\end{pmatrix}$. $A$ est inversible, donc $X=A^{-1}C$.`,
    R`$X=\begin{pmatrix}3\times4-7\\-5\times4+2\times7\end{pmatrix}=\begin{pmatrix}5\\-6\end{pmatrix}$. **Conclusion.** Le système a une unique solution, $(5\,;-6)$.`], g: [[2, 'L’écriture matricielle est juste.', 'cou'], [1, 'A⁻¹ est placée à gauche.', 'rai'], [2, 'La solution est (5 ; −6).', 'con']] },
  { s: 'pui', q: R`**4.** Démontrer par récurrence que, pour tout entier naturel $n$, $J^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$.`, h: R`$J^{n+1}=J^n\times J$.`, c: [
    R`Pour tout entier naturel $n$, on note $P(n)$ : « $J^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$ ». **Initialisation.** $J^0=I_2=\begin{pmatrix}1&0\\0&1\end{pmatrix}$ : $P(0)$ est vraie.`,
    R`**Hérédité.** Soit $n$ un entier naturel tel que $P(n)$ soit vraie. $J^{n+1}=\begin{pmatrix}1&n\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&1+n\\0&1\end{pmatrix}$. Donc $P(n+1)$ est vraie.`,
    R`**Conclusion.** Par récurrence, l’égalité est vraie pour tout entier naturel $n$.`], g: [[2, 'P(n) est énoncée et P(0) vérifiée.', 'rai'], [3, 'Le produit de l’hérédité est juste.', 'cal'], [1, 'La récurrence est conclue.', 'con']] }] },
{ id: 'bac', niv: 'Type contrôle', t: 'Deux bassins qui se stabilisent', min: 60, bac: 1, intro: R`Deux bassins échangent de l’eau. Le jour $n$, leurs volumes, en mètres cubes, sont $a_n$ et $b_n$. On a $a_0=80$, $b_0=30$ et, pour tout entier naturel $n$ :
$a_{n+1}=0{,}5a_n+0{,}2b_n+19$ et $b_{n+1}=0{,}1a_n+0{,}4b_n+13$.
On pose $U_n=\begin{pmatrix}a_n\\b_n\end{pmatrix}$, $A=\begin{pmatrix}0{,}5&0{,}2\\0{,}1&0{,}4\end{pmatrix}$, $C=\begin{pmatrix}19\\13\end{pmatrix}$, $P=\begin{pmatrix}2&1\\1&-1\end{pmatrix}$ et $D=\begin{pmatrix}0{,}6&0\\0&0{,}3\end{pmatrix}$.`, q: [
  { s: 'sui', q: R`**1.** Vérifier que $U_{n+1}=AU_n+C$ pour tout entier naturel $n$, puis calculer $U_1$.`, h: R`Développe $AU_n+C$.`, c: [
    R`Soit $n$ un entier naturel. $AU_n+C=\begin{pmatrix}0{,}5a_n+0{,}2b_n+19\\0{,}1a_n+0{,}4b_n+13\end{pmatrix}=\begin{pmatrix}a_{n+1}\\b_{n+1}\end{pmatrix}=U_{n+1}$.`,
    R`$U_1=\begin{pmatrix}40+6+19\\8+12+13\end{pmatrix}$. **Conclusion.** $U_1=\begin{pmatrix}65\\33\end{pmatrix}$ : le premier bassin contient $65\ \text{m}^3$ et le second $33\ \text{m}^3$.`], g: [[1.5, 'La relation matricielle est vérifiée.', 'cal'], [1.5, 'U₁ est juste.', 'cal']] },
  { s: 'sys', q: R`**2.** Déterminer la matrice colonne $X$ telle que $X=AX+C$.`, h: R`$(I-A)X=C$, avec $I-A=\begin{pmatrix}0{,}5&-0{,}2\\-0{,}1&0{,}6\end{pmatrix}$.`, c: [
    R`$X=AX+C$ équivaut à $(I_2-A)X=C$. $I_2-A=\begin{pmatrix}0{,}5&-0{,}2\\-0{,}1&0{,}6\end{pmatrix}$, et $0{,}5\times0{,}6-0{,}2\times0{,}1=0{,}28\neq0$ : cette matrice est inversible.`,
    R`$X=\dfrac1{0{,}28}\begin{pmatrix}0{,}6&0{,}2\\0{,}1&0{,}5\end{pmatrix}\begin{pmatrix}19\\13\end{pmatrix}=\dfrac1{0{,}28}\begin{pmatrix}14\\8{,}4\end{pmatrix}$. **Conclusion.** $X=\begin{pmatrix}50\\30\end{pmatrix}$.`], g: [[1, 'L’équation (I − A)X = C est écrite.', 'rai'], [1, 'L’inversibilité est justifiée.', 'hyp'], [1, 'X est juste.', 'cal']] },
  { s: 'sui', q: R`**3.** On pose $V_n=U_n-X$. Démontrer que $V_{n+1}=AV_n$, puis que $V_n=A^nV_0$ pour tout entier naturel $n$.`, h: R`Soustrais $X=AX+C$.`, c: [
    R`Soit $n$ un entier naturel. $V_{n+1}=U_{n+1}-X=(AU_n+C)-(AX+C)=A(U_n-X)=AV_n$.`,
    R`On note $H(n)$ : « $V_n=A^nV_0$ ». $A^0V_0=V_0$, donc $H(0)$ est vraie. Soit $n$ tel que $H(n)$ soit vraie. $V_{n+1}=AV_n=A\times A^nV_0=A^{n+1}V_0$, donc $H(n+1)$ est vraie.`,
    R`**Conclusion.** Par récurrence, $V_n=A^nV_0$ pour tout entier naturel $n$.`], g: [[2, 'Vₙ₊₁ = AVₙ est démontré.', 'cal'], [2, 'La récurrence est complète.', 'rai']] },
  { s: 'inv', q: R`**4.** Déterminer $P^{-1}$, puis vérifier que $A=PDP^{-1}$.`, h: R`Pour $P$, $ad-bc=-3$.`, c: [
    R`$2\times(-1)-1\times1=-3\neq0$, donc $P$ est inversible et $P^{-1}=-\dfrac13\begin{pmatrix}-1&-1\\-1&2\end{pmatrix}=\dfrac13\begin{pmatrix}1&1\\1&-2\end{pmatrix}$.`,
    R`$PD=\begin{pmatrix}1{,}2&0{,}3\\0{,}6&-0{,}3\end{pmatrix}$ et $PDP^{-1}=\dfrac13\begin{pmatrix}1{,}5&0{,}6\\0{,}3&1{,}2\end{pmatrix}$.`,
    R`**Conclusion.** $PDP^{-1}=\begin{pmatrix}0{,}5&0{,}2\\0{,}1&0{,}4\end{pmatrix}=A$.`], g: [[2, 'P⁻¹ est justifiée et juste.', 'cal'], [2, 'Le produit PDP⁻¹ est détaillé.', 'cal']] },
  { s: 'pui', q: R`**5.** On admet que $A^n=PD^nP^{-1}$. Montrer que $V_n=\begin{pmatrix}20\times0{,}6^n+10\times0{,}3^n\\10\times0{,}6^n-10\times0{,}3^n\end{pmatrix}$.`, h: R`Calcule d’abord $P^{-1}V_0$.`, c: [
    R`$V_0=U_0-X=\begin{pmatrix}30\\0\end{pmatrix}$, donc $P^{-1}V_0=\dfrac13\begin{pmatrix}30\\30\end{pmatrix}=\begin{pmatrix}10\\10\end{pmatrix}$.`,
    R`$D^n$ est diagonale, donc $D^nP^{-1}V_0=\begin{pmatrix}10\times0{,}6^n\\10\times0{,}3^n\end{pmatrix}$.`,
    R`En multipliant à gauche par $P$, on obtient le résultat annoncé. **Vérification** pour $n=0$ : $\begin{pmatrix}30\\0\end{pmatrix}$.`], g: [[1, 'P⁻¹V₀ est calculé.', 'cal'], [2, 'Dⁿ et le dernier produit sont justes.', 'cal']] },
  { s: 'sui', q: R`**6.** Déterminer les limites de $(a_n)$ et de $(b_n)$. Interpréter.`, h: R`$U_n=V_n+X$.`, c: [
    R`Pour tout entier naturel $n$, $a_n=50+20\times0{,}6^n+10\times0{,}3^n$ et $b_n=30+10\times0{,}6^n-10\times0{,}3^n$.`,
    R`$-1<0{,}6<1$ et $-1<0{,}3<1$, donc $\displaystyle\lim_{n\to+\infty}0{,}6^n=\lim_{n\to+\infty}0{,}3^n=0$. Par opérations, $\displaystyle\lim_{n\to+\infty}a_n=50$ et $\displaystyle\lim_{n\to+\infty}b_n=30$.`,
    R`**Conclusion.** À long terme, le premier bassin se stabilise vers $50\ \text{m}^3$ et le second vers $30\ \text{m}^3$.`], g: [[1, 'aₙ et bₙ sont écrits en fonction de n.', 'cal'], [1, 'Les limites sont justifiées par −1 < q < 1.', 'hyp'], [1, 'Les limites sont interprétées avec l’unité.', 'con']] }] }
]
};
