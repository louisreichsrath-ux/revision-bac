// Maths expertes : chaînes de Markov
CH.x11 = {
slug: 'markov', court: 'les chaînes de Markov', sur: 'sur les chaînes de Markov', titre: 'Chaînes de Markov', debut: 'Commence les chaînes de Markov', src: ['progg', 'gra2'], ess: 3,
note: 'Dans ce chapitre, les distributions sont des matrices lignes. On multiplie donc par P à droite.',
act: { mk: 0 },
ACT: {
  meteo() {
    let a = 0, b = 1; for (let i = 0; i < act.mk; i++) [a, b] = [0.9 * a + 0.4 * b, 0.1 * a + 0.6 * b];
    const B = (x, v, c, t) => `<rect x="${x}" y="${170 - 140 * v}" width="70" height="${140 * v}" fill="${c}"/><text x="${x + 35}" y="${160 - 140 * v}" text-anchor="middle" style="font-size:15px;font-weight:600">${nb(v, 3)}</text><text x="${x + 35}" y="190" text-anchor="middle">${t}</text>`;
    return `<h3>La distribution se stabilise</h3><svg viewBox="0 0 330 200" role="img" aria-label="Distribution après ${act.mk} étapes">${B(70, a, 'var(--orange)', 'Soleil')}${B(190, b, 'var(--bleu)', 'Pluie')}<path d="M30 170H300" stroke="var(--encre)"/><path d="M60 58H150M180 142H270" stroke="var(--encre)" stroke-dasharray="5 4"/></svg><p>Jour <b>${act.mk}</b>. On part d’un jour de pluie. Soleil après soleil : 0,9. Soleil après pluie : 0,4.</p><p>Les pointillés marquent 0,8 et 0,2 : ${act.mk < 6 ? 'la distribution s’en rapproche.' : 'on y est presque, quel que soit le départ.'}</p><div class="rang">${act.mk < 12 ? bt('pasact', 'Jour suivant', 'meteo,mk,1') : ''}${act.mk ? bt('pasact', 'Recommencer', 'meteo,mk,=0', 'b2') : ''}</div>`;
  }
},
COMP: {
  gra: ['Graphe pondéré associé', 1, 'Vérifie que la somme des probabilités qui partent de chaque sommet vaut 1.'],
  tra: ['Matrice de transition', 1, 'Écris le titre des lignes « de » et des colonnes « vers ».'],
  dis: ['Distribution après n étapes', 2, 'Calcule π₁ puis π₂ avant d’écrire la formule πₙ = π₀Pⁿ.'],
  coe: ['Interpréter un coefficient de Pⁿ', 2, 'Traduis un coefficient par une phrase : « partant de i, être en j après n étapes ».'],
  nva: ['Distribution invariante', 3, 'N’oublie jamais l’équation « la somme vaut 1 ».'],
  asy: ['Comportement à long terme', 4, 'Étudie une suite pₙ₊₁ = apₙ + b et retrouve la distribution invariante.']
},
LECONS: [
{ t: 'Un système qui change d’état', min: 9, b: [
  ['p', R`Chaque matin, un vélo en libre-service est soit en ville, soit en réparation. Demain, il sera dans l’un de ces états avec une probabilité qui dépend seulement de l’état d’aujourd’hui.`],
  ['def', 'Chaîne de Markov', R`Une **chaîne de Markov** est une suite de variables aléatoires $X_0$, $X_1$, $X_2$… à valeurs dans un ensemble fini d’états. L’état à l’étape $n+1$ ne dépend que de l’état à l’étape $n$, et non de tout le passé. Les probabilités de passage sont les mêmes à chaque étape.`],
  ['def', 'Graphe et matrice de transition', R`On représente la chaîne par un **graphe orienté pondéré** : les sommets sont les états, et la flèche de $i$ vers $j$ porte la probabilité $p_{ij}=P_{X_n=i}(X_{n+1}=j)$.
La **matrice de transition** $P$ a pour coefficient $p_{ij}$ à la ligne $i$ et à la colonne $j$.`],
  ['ex', R`Un vélo en ville (V) part en réparation (R) le lendemain avec la probabilité $0{,}1$. Un vélo en réparation revient en ville avec la probabilité $0{,}4$. Écrire la matrice de transition.`, [
    R`Depuis V : $0{,}1$ vers R, donc $0{,}9$ vers V. Depuis R : $0{,}4$ vers V, donc $0{,}6$ vers R.`,
    R`**Conclusion.** Dans l’ordre V, R : $P=\begin{pmatrix}0{,}9&0{,}1\\0{,}4&0{,}6\end{pmatrix}$.`]],
  ['piege', R`La somme des coefficients de chaque **ligne** vaut $1$. Celle des colonnes, pas forcément.`]],
  k: { q: R`Que représente le coefficient ligne $2$, colonne $1$ de $P$ ?`, o: [R`La probabilité de passer de l’état $2$ à l’état $1$`, R`La probabilité de passer de l’état $1$ à l’état $2$`, R`La probabilité d’être dans l’état $2$`], e: R`Ligne : départ. Colonne : arrivée.` } },
{ t: 'La distribution après n étapes', min: 10, b: [
  ['def', 'Distribution', R`La **distribution** à l’étape $n$ est la matrice ligne $\pi_n$ dont les coefficients sont les probabilités d’être dans chaque état. $\pi_0$ est la distribution initiale.`],
  ['th', 'Relation fondamentale', R`Pour tout entier naturel $n$, $\pi_{n+1}=\pi_nP$ et $\pi_n=\pi_0P^n$.`],
  ['dem', 'Avec les probabilités totales', [
    R`Les événements $\{X_n=i\}$ forment une partition de l’univers. D’après la formule des probabilités totales, $P(X_{n+1}=j)$ est la somme, pour tous les états $i$, de $P(X_n=i)\times p_{ij}$.`,
    R`C’est le coefficient de la colonne $j$ du produit $\pi_nP$. Donc $\pi_{n+1}=\pi_nP$.`,
    R`Une récurrence donne alors $\pi_n=\pi_0P^n$ : $\pi_{n+1}=\pi_0P^n\times P=\pi_0P^{n+1}$.`]],
  ['th', 'Coefficients de Pⁿ', R`Le coefficient ligne $i$, colonne $j$ de $P^n$ est la probabilité d’être dans l’état $j$ après $n$ étapes, en partant de l’état $i$.`],
  ['ex', R`Avec les vélos, on part d’un vélo en ville. Calculer $\pi_2$.`, [
    R`$\pi_0=(1\ \ 0)$ et $\pi_1=\pi_0P=(0{,}9\ \ 0{,}1)$.`,
    R`$\pi_2=\pi_1P=(0{,}9\times0{,}9+0{,}1\times0{,}4\ \ \ 0{,}9\times0{,}1+0{,}1\times0{,}6)=(0{,}85\ \ 0{,}15)$.`,
    R`**Conclusion.** Après deux jours, le vélo est en ville avec la probabilité $0{,}85$.`]],
  ['piege', R`$\pi_n$ est une **ligne** : on écrit $\pi_nP$, et non $P\pi_n$. Vérifie que la somme de $\pi_n$ vaut $1$.`]],
  k: { q: R`$\pi_1=(0{,}5\ \ 0{,}5)$ et $P=\begin{pmatrix}0{,}8&0{,}2\\0{,}6&0{,}4\end{pmatrix}$. Que vaut $\pi_2$ ?`, o: [R`$(0{,}7\ \ 0{,}3)$`, R`$(0{,}5\ \ 0{,}5)$`, R`$(0{,}4\ \ 0{,}1)$`], e: R`$0{,}5\times0{,}8+0{,}5\times0{,}6=0{,}7$.` } },
{ t: 'La distribution invariante', min: 9, b: [
  ['def', 'Distribution invariante', R`Une distribution $\pi$ est **invariante** si $\pi P=\pi$. Si le système l’atteint, sa distribution ne change plus.`],
  ['act', 'meteo'],
  ['meth', 'déterminer une distribution invariante', R`**1.** Écris $\pi=(a\ \ b)$, avec $a\geqslant0$, $b\geqslant0$ et $a+b=1$.
**2.** Traduis $\pi P=\pi$ par un système.
**3.** Ses équations sont liées : garde-en une et ajoute $a+b=1$.
**4.** Résous, puis vérifie.`],
  ['ex', R`Déterminer la distribution invariante pour $P=\begin{pmatrix}0{,}9&0{,}1\\0{,}4&0{,}6\end{pmatrix}$.`, [
    R`Soit $\pi=(a\ \ b)$ avec $a+b=1$. $\pi P=\pi$ donne $0{,}9a+0{,}4b=a$, soit $0{,}4b=0{,}1a$, donc $a=4b$. La seconde équation, $0{,}1a+0{,}6b=b$, donne la même égalité.`,
    R`Avec $a+b=1$, $5b=1$, donc $b=0{,}2$ et $a=0{,}8$.`,
    R`**Conclusion.** La distribution invariante est $\pi=(0{,}8\ \ 0{,}2)$.`]],
  ['p', R`Un état est invariant pour la **distribution**, pas pour chaque vélo : les vélos continuent à changer d’état, mais les proportions restent les mêmes.`],
  ['piege', R`Sans l’équation $a+b=1$, tu trouves une infinité de solutions, dont $(0\ \ 0)$, qui n’est pas une distribution.`]],
  k: { q: R`$\pi P=\pi$ donne $a=3b$. Quelle est la distribution invariante ?`, o: [R`$(0{,}75\ \ 0{,}25)$`, R`$(3\ \ 1)$`, R`$(0{,}25\ \ 0{,}75)$`], e: R`$a+b=1$ donne $4b=1$.` } },
{ t: 'Et à long terme ?', min: 9, b: [
  ['p', R`Pour une chaîne à deux états, on note $a_n$ la probabilité d’être dans le premier état. Comme $b_n=1-a_n$, la relation $\pi_{n+1}=\pi_nP$ devient une suite arithmético-géométrique.`],
  ['ex', R`Pour les vélos, exprimer $a_n$ en fonction de $n$, puis calculer sa limite.`, [
    R`Soit $n$ un entier naturel. $a_{n+1}=0{,}9a_n+0{,}4b_n=0{,}9a_n+0{,}4(1-a_n)=0{,}5a_n+0{,}4$.`,
    R`On pose $v_n=a_n-0{,}8$. $v_{n+1}=0{,}5a_n+0{,}4-0{,}8=0{,}5(a_n-0{,}8)=0{,}5v_n$. La suite $(v_n)$ est géométrique de raison $0{,}5$, donc $a_n=0{,}8+(a_0-0{,}8)\times0{,}5^n$.`,
    R`$-1<0{,}5<1$, donc $\displaystyle\lim_{n\to+\infty}a_n=0{,}8$, **quelle que soit** la valeur de $a_0$. **Conclusion.** La distribution tend vers $(0{,}8\ \ 0{,}2)$.`]],
  ['th', 'À retenir', R`Si la suite $(\pi_n)$ converge, sa limite est une distribution invariante.`],
  ['p', R`**Où trouve-t-on ces chaînes ?** Pannes d’une machine, files d’attente, diffusion d’un gaz entre deux récipients, classement des pages web. Dans ce dernier cas, le « surfeur » choisit un lien au hasard, et la distribution invariante donne l’importance de chaque page.`],
  ['piege', R`La convergence n’est pas automatique. Avec $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, le système change d’état à chaque étape : si $\pi_0=(1\ \ 0)$, $\pi_n$ alterne et n’a pas de limite, alors que $(0{,}5\ \ 0{,}5)$ est invariante.`]],
  k: { q: R`$a_{n+1}=0{,}3a_n+0{,}35$. Quelle est la limite de $(a_n)$ ?`, o: [R`$0{,}5$`, R`$0{,}35$`, R`$0$`], e: R`Le point fixe vérifie $\ell=0{,}3\ell+0{,}35$, donc $0{,}7\ell=0{,}35$.` } }
],
QUESTIONS: [
['gra','rai',R`D’un sommet partent des flèches de poids $0{,}2$ et $0{,}5$, et une boucle. Quel est le poids de la boucle ?`,[R`$0{,}3$`,R`$0{,}7$`,'$1$',R`$0{,}1$`],R`La somme des probabilités qui partent d’un sommet vaut $1$.`],
['gra','cou',R`Que signifie une boucle de poids $0{,}6$ sur l’état $A$ ?`,[R`En partant de $A$, on y reste avec la probabilité $0{,}6$.`,R`On est en $A$ avec la probabilité $0{,}6$.`,R`On arrive en $A$ avec la probabilité $0{,}6$.`,R`On quitte $A$ avec la probabilité $0{,}6$.`],R`C’est une probabilité conditionnelle.`],
['gra','cou',R`Qu’est-ce qui caractérise une chaîne de Markov ?`,[R`L’état suivant ne dépend que de l’état actuel.`,R`L’état suivant dépend de tout le passé.`,R`Tous les états sont équiprobables.`,R`Le système finit par s’arrêter.`],R`On dit parfois qu’elle est sans mémoire.`],
['tra','cal',R`$P=\begin{pmatrix}0{,}7&x\\0{,}2&0{,}8\end{pmatrix}$ est une matrice de transition. Que vaut $x$ ?`,[R`$0{,}3$`,R`$0{,}8$`,R`$0{,}1$`,R`$0{,}2$`],R`La somme de la première ligne vaut $1$.`],
['tra','cou',R`Quelle matrice peut être une matrice de transition ?`,[R`$\begin{pmatrix}0{,}5&0{,}5\\1&0\end{pmatrix}$`,R`$\begin{pmatrix}0{,}5&0{,}6\\0{,}5&0{,}4\end{pmatrix}$`,R`$\begin{pmatrix}1{,}2&-0{,}2\\0{,}5&0{,}5\end{pmatrix}$`,R`$\begin{pmatrix}0{,}5&0{,}4\\0{,}5&0{,}5\end{pmatrix}$`],R`Coefficients entre $0$ et $1$, et somme de chaque ligne égale à $1$.`],
['tra','rai',R`États dans l’ordre $A$, $B$, $C$. Où lit-on la probabilité de passer de $C$ à $A$ ?`,[R`Ligne $3$, colonne $1$`,R`Ligne $1$, colonne $3$`,R`Ligne $3$, colonne $3$`,R`Ligne $1$, colonne $1$`],R`Ligne : départ. Colonne : arrivée.`],
['dis','cou',R`Quelle relation est juste ?`,[R`$\pi_{n+1}=\pi_nP$`,R`$\pi_{n+1}=P\pi_n$`,R`$\pi_{n+1}=\pi_n+P$`,R`$\pi_{n+1}=\pi_nP^n$`],R`$\pi_n$ est une matrice ligne.`],
['dis','cal',R`$\pi_0=(0\ \ 1)$ et $P=\begin{pmatrix}0{,}9&0{,}1\\0{,}3&0{,}7\end{pmatrix}$. Que vaut $\pi_1$ ?`,[R`$(0{,}3\ \ 0{,}7)$`,R`$(0{,}9\ \ 0{,}1)$`,R`$(0{,}1\ \ 0{,}7)$`,R`$(0\ \ 0{,}7)$`],R`Partir de l’état $2$ revient à lire la ligne $2$.`],
['dis','rai',R`Quel théorème donne $\pi_{n+1}=\pi_nP$ ?`,[R`La formule des probabilités totales`,R`Le théorème de Bézout`,R`L’inégalité de Bienaymé-Tchebychev`,R`Le théorème des valeurs intermédiaires`],R`Les états possibles à l’étape $n$ forment une partition de l’univers.`],
['coe','rai',R`Le coefficient ligne $1$, colonne $2$ de $P^3$ vaut $0{,}42$. Quelle est l’interprétation juste ?`,[R`En partant de l’état $1$, on est dans l’état $2$ après $3$ étapes avec la probabilité $0{,}42$.`,R`En partant de l’état $2$, on est dans l’état $1$ après $3$ étapes avec la probabilité $0{,}42$.`,R`On passe trois fois de l’état $1$ à l’état $2$.`,R`On est dans l’état $2$ avec la probabilité $0{,}42^3$.`],R`Exposant : nombre d’étapes. Ligne : départ. Colonne : arrivée.`],
['coe','cal',R`$P=\begin{pmatrix}0{,}5&0{,}5\\0{,}2&0{,}8\end{pmatrix}$. Partant de l’état $1$, quelle est la probabilité d’y être après deux étapes ?`,[R`$0{,}35$`,R`$0{,}25$`,R`$0{,}5$`,R`$0{,}1$`],R`$0{,}5\times0{,}5+0{,}5\times0{,}2=0{,}35$.`],
['coe','rai',R`Quelle est la somme des coefficients d’une ligne de $P^5$ ?`,['$1$','$5$',R`Cela dépend de $P$.`,'$0$'],R`En partant de l’état $i$, on est forcément dans l’un des états après $5$ étapes.`],
['nva','cou',R`Quelle égalité définit une distribution invariante ?`,[R`$\pi P=\pi$`,R`$P\pi=\pi$`,R`$\pi P=0$`,R`$\pi P=P$`],R`Une étape de plus ne change rien à la distribution.`],
['nva','cal',R`$P=\begin{pmatrix}0{,}5&0{,}5\\0{,}25&0{,}75\end{pmatrix}$. Quelle est la distribution invariante ?`,[R`$\left(\dfrac13\ \ \dfrac23\right)$`,R`$\left(\dfrac12\ \ \dfrac12\right)$`,R`$\left(\dfrac23\ \ \dfrac13\right)$`,R`$(1\ \ 2)$`],R`$0{,}5a+0{,}25b=a$ donne $b=2a$, puis $3a=1$.`],
['nva','hyp',R`Quelle équation ne faut-il pas oublier en cherchant $\pi=(a\ \ b\ \ c)$ ?`,[R`$a+b+c=1$`,R`$abc=1$`,R`$a=b=c$`,R`$a+b+c=0$`],R`Sinon, on trouve une infinité de solutions.`],
['asy','cal',R`$a_{n+1}=0{,}6a_n+0{,}1$. Quelle est la limite de $(a_n)$ ?`,[R`$0{,}25$`,R`$0{,}1$`,R`$0{,}6$`,'$0$'],R`$\ell=0{,}6\ell+0{,}1$, donc $0{,}4\ell=0{,}1$.`],
['asy','rai',R`$(\pi_n)$ converge vers $\pi$. Que peut-on dire de $\pi$ ?`,[R`Elle est invariante.`,R`Elle est égale à $\pi_0$.`,R`Ses coefficients sont tous égaux.`,R`Elle est nulle.`],R`On passe à la limite dans $\pi_{n+1}=\pi_nP$.`],
['asy','rai',R`$P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ et $\pi_0=(1\ \ 0)$. La suite $(\pi_n)$ converge-t-elle ?`,[R`Non, elle alterne entre deux valeurs.`,R`Oui, vers $(0{,}5\ \ 0{,}5)$.`,R`Oui, vers $(1\ \ 0)$.`,R`Oui, vers $(0\ \ 1)$.`],R`Il y a une distribution invariante, mais pas de convergence depuis ce départ.`]
],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'La disponibilité d’une machine', min: 30, intro: R`Chaque jour, une machine est en marche (état $1$) ou en panne (état $2$). Si elle est en marche, elle tombe en panne le lendemain avec la probabilité $0{,}1$. Si elle est en panne, elle est réparée pour le lendemain avec la probabilité $0{,}4$. On note $\pi_n$ la distribution le jour $n$.`, q: [
  { s: 'tra', q: R`**1.** Représenter le graphe pondéré et écrire la matrice de transition $P$.`, h: R`Deux sommets, quatre flèches.`, c: [
    R`Du sommet $1$ partent une boucle de poids $0{,}9$ et une flèche vers $2$ de poids $0{,}1$. Du sommet $2$ partent une flèche vers $1$ de poids $0{,}4$ et une boucle de poids $0{,}6$.`,
    R`**Conclusion.** $P=\begin{pmatrix}0{,}9&0{,}1\\0{,}4&0{,}6\end{pmatrix}$.`], g: [[2, 'Le graphe a ses quatre flèches pondérées.', 'cou'], [2, 'La matrice est juste, lignes de somme 1.', 'cal']] },
  { s: 'dis', q: R`**2.** La machine est en marche le jour $0$. Calculer $\pi_1$ et $\pi_2$. Interpréter.`, h: R`$\pi_{n+1}=\pi_nP$.`, c: [
    R`$\pi_0=(1\ \ 0)$, donc $\pi_1=\pi_0P=(0{,}9\ \ 0{,}1)$.`,
    R`$\pi_2=\pi_1P=(0{,}81+0{,}04\ \ \ 0{,}09+0{,}06)=(0{,}85\ \ 0{,}15)$.`,
    R`**Conclusion.** Le jour $2$, la machine est en marche avec la probabilité $0{,}85$.`], g: [[1, 'π₀ est écrite.', 'cou'], [3, 'π₁ et π₂ sont justes.', 'cal'], [1, 'Une phrase interprète le résultat.', 'con']] },
  { s: 'coe', q: R`**3.** Calculer le coefficient ligne $2$, colonne $1$ de $P^2$ et l’interpréter.`, h: R`Ligne $2$ de $P$ multipliée par la colonne $1$ de $P$.`, c: [
    R`$0{,}4\times0{,}9+0{,}6\times0{,}4=0{,}36+0{,}24=0{,}6$.`, R`**Conclusion.** Une machine en panne aujourd’hui est en marche dans deux jours avec la probabilité $0{,}6$.`], g: [[3, 'Le calcul est détaillé.', 'cal'], [2, 'Départ, arrivée et nombre d’étapes sont précisés.', 'con']] },
  { s: 'nva', q: R`**4.** Déterminer la distribution invariante et l’interpréter.`, h: R`N’oublie pas $a+b=1$.`, c: [
    R`Soit $\pi=(a\ \ b)$ avec $a\geqslant0$, $b\geqslant0$ et $a+b=1$. $\pi P=\pi$ équivaut à $0{,}9a+0{,}4b=a$ et $0{,}1a+0{,}6b=b$, soit $0{,}1a=0{,}4b$ dans les deux cas, donc $a=4b$.`,
    R`Avec $a+b=1$, $b=0{,}2$ et $a=0{,}8$. **Conclusion.** $\pi=(0{,}8\ \ 0{,}2)$ : si la distribution est celle-ci un jour, la machine est en marche avec la probabilité $0{,}8$ tous les jours suivants.`], g: [[2, 'Le système est écrit.', 'cal'], [2, 'L’équation a + b = 1 est utilisée.', 'hyp'], [2, 'La distribution est juste et interprétée.', 'con']] }] },
{ id: 'bac', niv: 'Type contrôle', t: 'Un robot sur trois postes', min: 55, bac: 1, intro: R`Un robot se déplace entre trois postes alignés $A$, $B$ et $C$. À chaque étape :
• depuis $A$, il reste en $A$ ou va en $B$, avec la même probabilité ;
• depuis $B$, il y reste avec la probabilité $0{,}5$, sinon il va en $A$ ou en $C$ avec la même probabilité ;
• depuis $C$, il reste en $C$ ou va en $B$, avec la même probabilité.
On note $\pi_n=(a_n\ \ b_n\ \ c_n)$ la distribution après $n$ étapes. Au départ, le robot est en $A$.`, q: [
  { s: 'tra', q: R`**1.** Représenter le graphe pondéré et écrire la matrice de transition $P$, dans l’ordre $A$, $B$, $C$.`, h: R`Depuis $B$ : $0{,}25$ vers $A$ et $0{,}25$ vers $C$.`, c: [
    R`Du sommet $A$ partent une boucle et une flèche vers $B$, de poids $0{,}5$. Du sommet $B$ partent une boucle de poids $0{,}5$ et deux flèches de poids $0{,}25$. Du sommet $C$ partent une boucle et une flèche vers $B$, de poids $0{,}5$.`,
    R`**Conclusion.** $P=\begin{pmatrix}0{,}5&0{,}5&0\\0{,}25&0{,}5&0{,}25\\0&0{,}5&0{,}5\end{pmatrix}$.`], g: [[1.5, 'Le graphe est complet et pondéré.', 'cou'], [1.5, 'La matrice est juste.', 'cal']] },
  { s: 'dis', q: R`**2.** Calculer $\pi_1$ et $\pi_2$.`, h: R`$\pi_0=(1\ \ 0\ \ 0)$.`, c: [
    R`$\pi_1=\pi_0P=(0{,}5\ \ 0{,}5\ \ 0)$.`,
    R`$\pi_2=\pi_1P=(0{,}25+0{,}125\ \ \ 0{,}25+0{,}25\ \ \ 0{,}125)$. **Conclusion.** $\pi_2=(0{,}375\ \ 0{,}5\ \ 0{,}125)$, de somme $1$.`], g: [[1.5, 'π₁ est juste.', 'cal'], [2.5, 'π₂ est juste et sa somme est vérifiée.', 'cal']] },
  { s: 'coe', q: R`**3.** En déduire le coefficient ligne $1$, colonne $3$ de $P^2$. L’interpréter et retrouver le résultat par un raisonnement direct.`, h: R`Un seul chemin mène de $A$ à $C$ en deux étapes.`, c: [
    R`$\pi_2=\pi_0P^2$ avec $\pi_0=(1\ \ 0\ \ 0)$ : $\pi_2$ est la première ligne de $P^2$. Le coefficient est $0{,}125$.`,
    R`En partant de $A$, la probabilité d’être en $C$ après deux étapes est $0{,}125$. Le seul chemin est $A\to B\to C$, de probabilité $0{,}5\times0{,}25=0{,}125$. **Conclusion.** Les deux méthodes concordent.`], g: [[1, 'π₂ est reconnue comme la première ligne de P².', 'rai'], [1, 'L’interprétation est juste.', 'con'], [1, 'Le chemin A, B, C est utilisé.', 'rai']] },
  { s: 'dis', q: R`**4.** Démontrer que, pour tout entier $n\geqslant1$, $b_n=0{,}5$.`, h: R`Exprime $b_{n+1}$ en fonction de $a_n$, $b_n$ et $c_n$.`, c: [
    R`Soit $n$ un entier naturel. $\pi_{n+1}=\pi_nP$ donne $b_{n+1}=0{,}5a_n+0{,}5b_n+0{,}5c_n=0{,}5(a_n+b_n+c_n)$.`,
    R`Or $a_n+b_n+c_n=1$, car $\pi_n$ est une distribution. Donc $b_{n+1}=0{,}5$ pour tout entier naturel $n$. **Conclusion.** $b_n=0{,}5$ pour tout entier $n\geqslant1$.`], g: [[1.5, 'bₙ₊₁ est exprimé avec la colonne 2 de P.', 'cal'], [1.5, 'La somme 1 est utilisée et l’indice est bien géré.', 'hyp']] },
  { s: 'asy', q: R`**5.** Montrer que, pour tout entier $n\geqslant1$, $a_{n+1}=0{,}5a_n+0{,}125$. En déduire $a_n$ en fonction de $n$ et sa limite.`, h: R`Pose $v_n=a_n-0{,}25$.`, c: [
    R`Soit $n\geqslant1$. $a_{n+1}=0{,}5a_n+0{,}25b_n=0{,}5a_n+0{,}125$, d’après 4.`,
    R`On pose $v_n=a_n-0{,}25$. $v_{n+1}=0{,}5a_n+0{,}125-0{,}25=0{,}5(a_n-0{,}25)=0{,}5v_n$. La suite $(v_n)$ est géométrique de raison $0{,}5$ et de premier terme $v_1=0{,}5-0{,}25=0{,}25$.`,
    R`Pour tout $n\geqslant1$, $a_n=0{,}25+0{,}25\times0{,}5^{n-1}$. Comme $-1<0{,}5<1$, **conclusion** : $\displaystyle\lim_{n\to+\infty}a_n=0{,}25$.`], g: [[1, 'La relation est démontrée.', 'cal'], [2, 'La suite géométrique et son premier terme v₁ sont justes.', 'rai'], [1, 'La limite est justifiée.', 'hyp']] },
  { s: 'nva', q: R`**6.** Vérifier que $\pi=(0{,}25\ \ 0{,}5\ \ 0{,}25)$ est une distribution invariante. Que peut-on dire de la position du robot à long terme ?`, h: R`Calcule $\pi P$.`, c: [
    R`$\pi P=(0{,}125+0{,}125\ \ \ 0{,}125+0{,}25+0{,}125\ \ \ 0{,}125+0{,}125)=(0{,}25\ \ 0{,}5\ \ 0{,}25)=\pi$, et la somme vaut $1$ : $\pi$ est invariante.`,
    R`De plus, $a_n\to0{,}25$, $b_n=0{,}5$ et $c_n=1-a_n-b_n\to0{,}25$. **Conclusion.** À long terme, le robot est au poste $B$ une fois sur deux environ, et aux postes $A$ et $C$ une fois sur quatre chacun.`], g: [[1.5, 'πP = π est calculé.', 'cal'], [1.5, 'La limite de (πₙ) est interprétée.', 'con']] }] }
]
};
