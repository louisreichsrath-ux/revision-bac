// Maths expertes : graphes
Object.assign(SRC, {
  progg: ['Programme officiel de maths expertes, partie « Graphes et matrices »', PROGRAMMES.x.src],
  gra1: ['Yvan Monka, « Graphes », chapitre 1', 'https://www.maths-et-tiques.fr/telech/20graphe1.pdf'],
  gra2: ['Yvan Monka, « Graphes », chapitre 2', 'https://www.maths-et-tiques.fr/telech/20graphe2.pdf'],
  mat1: ['Yvan Monka, « Matrices », chapitre 1', 'https://www.maths-et-tiques.fr/telech/20mat1.pdf'],
  mat2: ['Yvan Monka, « Matrices », chapitre 2', 'https://www.maths-et-tiques.fr/telech/20mat2.pdf']
});
CH.x9 = {
slug: 'graphes', court: 'les graphes', sur: 'sur les graphes', titre: 'Graphes', debut: 'Commence les graphes', src: ['progg', 'gra1'], ess: 3,
note: 'Les graphes de ce chapitre ne sont pas orientés. Les graphes orientés servent pour les chaînes de Markov.',
act: { gl: 0 },
ACT: {
  ponts() {
    const S = { A: [165, 25], B: [165, 100], C: [165, 175], D: [290, 100] }, q = (a, b, c) => `<path d="M${S[a][0]} ${S[a][1]}Q${c[0]} ${c[1]} ${S[b][0]} ${S[b][1]}" fill="none" stroke="var(--encre)" stroke-width="3"/>`, plus = act.gl;
    const deg = { A: 3 + (plus > 0), B: 5, C: 3 + (plus > 0), D: 3 }, imp = Object.values(deg).filter(d => d % 2).length;
    return `<h3>Les ponts de Königsberg</h3><svg viewBox="0 0 330 200" role="img" aria-label="Graphe à quatre sommets et ${7 + plus} arêtes">${q('A', 'B', [110, 62])}${q('A', 'B', [220, 62])}${q('B', 'C', [110, 138])}${q('B', 'C', [220, 138])}${q('A', 'D', [255, 30])}${q('C', 'D', [255, 170])}${q('B', 'D', [228, 100])}${plus ? `<path d="M165 25Q-30 100 165 175" fill="none" stroke="var(--orange)" stroke-width="4"/>` : ''}${Object.entries(S).map(([n, [x, y]]) => `<circle cx="${x}" cy="${y}" r="17" fill="${deg[n] % 2 ? 'var(--bleu)' : 'var(--vert)'}"/><text x="${x}" y="${y + 5}" text-anchor="middle" style="font-size:15px;font-weight:600;fill:var(--carte)">${deg[n]}</text>`).join('')}</svg><p>Chaque sommet est une rive ou une île, chaque arête est un pont. Le nombre écrit est le degré.</p><p>${plus ? '<b>Avec ce huitième pont</b>, il ne reste que 2 sommets de degré impair : on peut passer une seule fois sur chaque pont.' : `<b>${imp} sommets</b> ont un degré impair : impossible de passer une seule fois sur chaque pont.`}</p><div class="rang">${plus ? bt('pasact', 'Retirer ce pont', 'ponts,gl,=0', 'b2') : bt('pasact', 'Ajouter un pont', 'ponts,gl,=1')}</div>`;
  }
},
COMP: {
  voc: ['Vocabulaire des graphes', 1, 'Dessine un graphe d’ordre 5 et nomme deux sommets adjacents.'],
  deg: ['Degrés', 1, 'Vérifie sur trois graphes que la somme des degrés est le double du nombre d’arêtes.'],
  cha: ['Chaînes et connexité', 2, 'Écris une chaîne et sa longueur en comptant les arêtes, pas les sommets.'],
  mat: ['Matrice d’adjacence', 3, 'Écris la matrice d’un graphe, puis vérifie qu’elle est symétrique.'],
  nbc: ['Nombre de chaînes', 3, 'Calcule M² et retrouve un coefficient en listant les chaînes.'],
  mod: ['Modéliser une situation', 4, 'Dis toujours ce que représentent les sommets et les arêtes.']
},
LECONS: [
{ t: 'Sommets, arêtes, degrés', min: 8, b: [
  ['def', 'Graphe', R`Un **graphe** est formé de sommets, reliés ou non par des arêtes. Son **ordre** est le nombre de ses sommets. Deux sommets reliés par une arête sont **adjacents**.`],
  ['def', 'Degré', R`Le **degré** d’un sommet est le nombre d’arêtes dont il est une extrémité.`],
  ['th', 'Somme des degrés', R`La somme des degrés des sommets d’un graphe est égale au double du nombre d’arêtes.`],
  ['dem', 'Pourquoi ?', [
    R`Chaque arête a deux extrémités. Dans la somme des degrés, elle est donc comptée exactement deux fois.`,
    R`**Conclusion.** Cette somme vaut deux fois le nombre d’arêtes. En particulier, elle est toujours paire.`]],
  ['def', 'Graphe complet', R`Un graphe est **complet** si deux sommets distincts sont toujours adjacents. Un graphe complet d’ordre $n$ a $\dfrac{n(n-1)}2$ arêtes.`],
  ['ex', R`Dans un groupe de $7$ personnes, chacune peut-elle serrer la main d’exactement $3$ autres ?`, [
    R`On modélise par un graphe : les sommets sont les personnes, une arête relie deux personnes qui se serrent la main.`,
    R`Chaque sommet serait de degré $3$, donc la somme des degrés vaudrait $7\times3=21$. Or elle est toujours paire.`,
    R`**Conclusion.** C’est impossible.`]],
  ['piege', R`Un dessin n’est pas unique : deux arêtes peuvent se croiser sans créer de sommet. Seules comptent les liaisons.`]],
  k: { q: R`Un graphe a des sommets de degrés $2$, $2$, $3$, $3$ et $4$. Combien a-t-il d’arêtes ?`, o: ['$7$', '$14$', '$5$'], e: R`La somme des degrés vaut $14$, soit deux fois le nombre d’arêtes.` } },
{ t: 'Chaînes et graphes connexes', min: 8, b: [
  ['def', 'Chaîne', R`Une **chaîne** est une suite de sommets où chacun est adjacent au suivant. Sa **longueur** est le nombre d’arêtes parcourues. Elle est **fermée** si elle revient à son point de départ.`],
  ['def', 'Graphe connexe', R`Un graphe est **connexe** si deux sommets quelconques peuvent toujours être reliés par une chaîne.`],
  ['th', 'Passer une fois par chaque arête', R`Un graphe connexe admet une chaîne passant une et une seule fois par chaque arête si et seulement si le nombre de sommets de degré impair est $0$ ou $2$. (Théorème d’Euler, admis. Ce n’est pas un contenu du programme, mais un problème possible.)`],
  ['act', 'ponts'],
  ['p', R`S’il y a deux sommets de degré impair, la chaîne part de l’un et arrive à l’autre. S’il n’y en a aucun, on peut revenir au point de départ.`],
  ['p', R`**Pourquoi l’imparité gêne-t-elle ?** Chaque fois que l’on traverse un sommet, on utilise deux arêtes : une pour arriver, une pour repartir. Un sommet de degré impair est donc forcément un départ ou une arrivée.`],
  ['piege', R`La chaîne $A-B-C-B$ a une longueur de $3$ : on compte les **arêtes**, et une même arête peut être parcourue deux fois.`]],
  k: { q: R`Un graphe connexe a $4$ sommets de degré impair. Peut-on parcourir chaque arête une et une seule fois ?`, o: ['Non', 'Oui, en partant d’un sommet impair', 'Oui, avec retour au départ'], e: R`Il en faut exactement $0$ ou $2$.` } },
{ t: 'La matrice d’adjacence', min: 11, b: [
  ['def', 'Matrice d’adjacence', R`On numérote les sommets de $1$ à $n$. La **matrice d’adjacence** $M$ est le tableau de $n$ lignes et $n$ colonnes dont le coefficient $m_{ij}$, ligne $i$ et colonne $j$, est le nombre d’arêtes reliant le sommet $i$ au sommet $j$.`],
  ['p', R`Pour un graphe non orienté, $m_{ij}=m_{ji}$ : la matrice est symétrique par rapport à sa diagonale.`],
  ['def', 'Produit de matrices', R`Le coefficient ligne $i$, colonne $j$ du produit $AB$ s’obtient en multipliant terme à terme la ligne $i$ de $A$ par la colonne $j$ de $B$, puis en additionnant. $M^2=M\times M$, $M^3=M^2\times M$, etc.`],
  ['th', 'Nombre de chaînes', R`Soit $M$ la matrice d’adjacence d’un graphe et $n\geqslant1$ un entier. Le coefficient ligne $i$, colonne $j$ de $M^n$ est le nombre de chaînes de longueur $n$ qui vont du sommet $i$ au sommet $j$.`],
  ['ex', R`Un graphe a pour sommets $A$, $B$ et $C$, et pour arêtes $AB$ et $BC$. Combien y a-t-il de chaînes de longueur $2$ de $A$ à $C$, et de $B$ à $B$ ?`, [
    R`$M=\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}$ et $M^2=\begin{pmatrix}1&0&1\\0&2&0\\1&0&1\end{pmatrix}$.`,
    R`Coefficient ligne $1$, colonne $3$ : $1$. C’est $A-B-C$. Coefficient ligne $2$, colonne $2$ : $2$. Ce sont $B-A-B$ et $B-C-B$.`,
    R`**Conclusion.** Il y en a $1$ de $A$ à $C$ et $2$ de $B$ à $B$.`]],
  ['piege', R`On n’élève pas chaque coefficient au carré. $M^2$ se calcule ligne par colonne.`]],
  k: { q: R`Que donne la somme des coefficients de la ligne $2$ de $M$, dans un graphe sans boucle ?`, o: [R`Le degré du sommet $2$`, R`L’ordre du graphe`, R`Le nombre total d’arêtes`], e: R`Chaque $1$ de la ligne correspond à une arête partant du sommet $2$.` } },
{ t: 'Démontrer et modéliser', min: 9, b: [
  ['dem', 'Le nombre de chaînes, démonstration exigible', [
    R`Pour tout entier $n\geqslant1$, on note $P(n)$ : « pour tous $i$ et $j$, le coefficient ligne $i$, colonne $j$ de $M^n$ est le nombre de chaînes de longueur $n$ de $i$ à $j$ ».`,
    R`**Initialisation.** Une chaîne de longueur $1$ est une arête. $P(1)$ est la définition de $M$.`,
    R`**Hérédité.** Soit $n\geqslant1$ tel que $P(n)$ soit vraie. Une chaîne de longueur $n+1$ de $i$ à $j$ est une chaîne de longueur $n$ de $i$ à un sommet $k$, suivie d’une arête de $k$ à $j$.`,
    R`Pour un sommet $k$ fixé, il y en a $c_{ik}\times m_{kj}$, où $c_{ik}$ est le coefficient de $M^n$. On additionne pour tous les sommets $k$ : on obtient exactement le coefficient ligne $i$, colonne $j$ de $M^n\times M=M^{n+1}$.`,
    R`**Conclusion.** Par récurrence, $P(n)$ est vraie pour tout entier $n\geqslant1$.`]],
  ['meth', 'modéliser par un graphe', R`**1.** Dis ce que représente un sommet.
**2.** Dis à quelle condition deux sommets sont reliés.
**3.** Traduis la question : degré, chaîne, connexité, nombre de chaînes.
**4.** Conclus dans les mots de l’énoncé.`],
  ['tab', 'Des situations de SI', [['Réseau informatique', 'Sommets : machines. Arêtes : câbles. Connexité : tout le monde communique.'], ['Itinéraires', 'Sommets : carrefours. Arêtes : routes.'], ['Carte électronique', 'Sommets : composants. Arêtes : pistes.']]],
  ['piege', R`« Je fais un graphe » ne suffit pas. Sans la signification des sommets et des arêtes, le modèle n’est pas défini.`]],
  k: { q: R`Quelle question revient à demander si un graphe est connexe ?`, o: ['Peut-on aller de toute station à toute autre ?', 'Combien y a-t-il de stations ?', 'Quelle station est la plus fréquentée ?'], e: R`Connexe : deux sommets quelconques sont reliés par une chaîne.` } }
],
QUESTIONS: [
['voc','cou',R`Qu’est-ce que l’ordre d’un graphe ?`,[R`Le nombre de ses sommets`,R`Le nombre de ses arêtes`,R`Son plus grand degré`,R`La longueur de sa plus longue chaîne`],R`Un graphe d’ordre $5$ a cinq sommets.`],
['voc','cal',R`Combien un graphe complet d’ordre $6$ a-t-il d’arêtes ?`,['$15$','$30$','$6$','$36$'],R`$\dfrac{6\times5}2=15$.`],
['voc','rai',R`Dans un graphe complet d’ordre $n$, quel est le degré de chaque sommet ?`,[R`$n-1$`,R`$n$`,R`$2n$`,R`$\dfrac{n(n-1)}2$`],R`Chaque sommet est relié à tous les autres.`],
['deg','rai',R`Un graphe peut-il avoir exactement trois sommets de degré impair ?`,[R`Non, la somme des degrés serait impaire.`,R`Oui, toujours.`,R`Oui, s’il est complet.`,R`Seulement s’il est d’ordre $3$.`],R`Le nombre de sommets de degré impair est toujours pair.`],
['deg','cal',R`Un graphe a $10$ arêtes et tous ses sommets sont de degré $4$. Quel est son ordre ?`,['$5$','$10$','$40$','$4$'],R`$4n=2\times10$, donc $n=5$.`],
['deg','cal',R`Un graphe a pour arêtes $AB$, $AC$, $AD$ et $BC$. Quel est le degré de $A$ ?`,['$3$','$4$','$2$','$1$'],R`$A$ est une extrémité de $AB$, $AC$ et $AD$.`],
['cha','cal',R`Quelle est la longueur de la chaîne $A-B-D-B-C$ ?`,['$4$','$5$','$3$','$2$'],R`Quatre arêtes, dont $BD$ parcourue deux fois.`],
['cha','rai',R`Un graphe a un sommet de degré $0$ et cinq autres sommets. Est-il connexe ?`,[R`Non`,R`Oui`,R`Oui, s’il a assez d’arêtes`,R`On ne peut pas savoir.`],R`Le sommet isolé n’est relié à aucun autre.`],
['cha','rai',R`Les degrés d’un graphe connexe sont $2$, $2$, $3$, $3$ et $4$. Que peut-on dire ?`,[R`Une chaîne passe une seule fois par chaque arête, en partant d’un sommet de degré $3$.`,R`Aucune chaîne ne passe une seule fois par chaque arête.`,R`On peut revenir au départ.`,R`Le graphe est complet.`],R`Il y a exactement deux sommets de degré impair.`],
['mat','rai',R`Pourquoi la matrice d’adjacence d’un graphe non orienté est-elle symétrique ?`,[R`Une arête de $i$ à $j$ est aussi une arête de $j$ à $i$.`,R`Tous les degrés sont égaux.`,R`Elle ne contient que des $0$ et des $1$.`,R`Le graphe est connexe.`],R`$m_{ij}=m_{ji}$.`],
['mat','cal',R`Une matrice d’adjacence sans boucle a pour coefficients huit $1$ et des $0$. Combien y a-t-il d’arêtes ?`,['$4$','$8$','$16$','$2$'],R`Chaque arête est comptée deux fois.`],
['mat','cou',R`Quelle est la taille de la matrice d’adjacence d’un graphe d’ordre $4$ qui a $5$ arêtes ?`,[R`$4$ lignes et $4$ colonnes`,R`$5$ lignes et $5$ colonnes`,R`$4$ lignes et $5$ colonnes`,R`$5$ lignes et $4$ colonnes`],R`Lignes et colonnes correspondent aux sommets.`],
['nbc','cou',R`Que donne le coefficient ligne $1$, colonne $4$ de $M^3$ ?`,[R`Le nombre de chaînes de longueur $3$ du sommet $1$ au sommet $4$`,R`Le nombre de chaînes de longueur $4$ du sommet $1$ au sommet $3$`,R`Le nombre d’arêtes entre $1$ et $4$`,R`La plus courte distance de $1$ à $4$`],R`L’exposant est la longueur, la ligne est le départ, la colonne est l’arrivée.`],
['nbc','rai',R`Dans un graphe sans boucle ni arête multiple, que représente le coefficient ligne $i$, colonne $i$ de $M^2$ ?`,[R`Le degré du sommet $i$`,R`Toujours $1$`,R`L’ordre du graphe`,R`Toujours $0$`],R`Les chaînes $i-k-i$ correspondent aux voisins $k$ de $i$.`],
['nbc','rai',R`Le coefficient ligne $2$, colonne $5$ est nul dans $M$ et $M^2$, et vaut $3$ dans $M^3$. Que conclure ?`,[R`La plus courte chaîne de $2$ à $5$ a pour longueur $3$.`,R`Les sommets $2$ et $5$ sont adjacents.`,R`Il n’y a aucune chaîne de $2$ à $5$.`,R`Le graphe n’est pas connexe.`],R`Il n’y a pas de chaîne plus courte, et il y en a trois de longueur $3$.`],
['mod','rai',R`On relie deux pays s’ils ont une frontière commune. Que représente le degré d’un sommet ?`,[R`Le nombre de pays voisins`,R`La superficie du pays`,R`Le nombre de villes`,R`La longueur des frontières`],R`Une arête représente une frontière commune.`],
['mod','rai',R`Un robot doit passer par chaque couloir une fois exactement. Quelle notion utiliser ?`,[R`Les degrés des sommets et le théorème d’Euler`,R`Le graphe complet`,R`La matrice inverse`,R`Le nombre de sommets seulement`],R`Les couloirs sont les arêtes, les croisements sont les sommets.`],
['mod','cal',R`Dans un tournoi, $8$ équipes se rencontrent toutes une fois. Combien y a-t-il de matchs ?`,['$28$','$56$','$64$','$16$'],R`C’est un graphe complet d’ordre $8$ : $\dfrac{8\times7}2$ arêtes.`]
],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Un réseau de cinq machines', min: 30, intro: R`Cinq machines $A$, $B$, $C$, $D$ et $E$ sont reliées par les câbles $AB$, $AC$, $BC$, $BD$, $CD$ et $DE$. On modélise ce réseau par un graphe.`, q: [
  { s: 'deg', q: R`**1.** Donner l’ordre du graphe et le degré de chaque sommet. Vérifier avec le nombre d’arêtes.`, h: R`Compte les câbles qui partent de chaque machine.`, c: [
    R`Les sommets sont les cinq machines : l’ordre est $5$. Les degrés de $A$, $B$, $C$, $D$ et $E$ sont $2$, $3$, $3$, $3$ et $1$.`,
    R`**Vérification.** Leur somme est $12$, le double du nombre d’arêtes, $6$.`], g: [[1, 'L’ordre est 5.', 'cou'], [2, 'Les cinq degrés sont justes.', 'cal'], [1, 'La vérification est faite.', 'rai']] },
  { s: 'cha', q: R`**2.** Le graphe est-il complet ? Est-il connexe ?`, h: R`Cherche une chaîne qui passe par tous les sommets.`, c: [
    R`$A$ et $E$ ne sont pas adjacents, donc le graphe n’est pas complet.`, R`La chaîne $A-B-C-D-E$ passe par tous les sommets, donc deux sommets quelconques peuvent être reliés. **Conclusion.** Le graphe est connexe, mais pas complet.`], g: [[1, 'Un contre-exemple prouve qu’il n’est pas complet.', 'rai'], [2, 'La connexité est justifiée par une chaîne.', 'rai']] },
  { s: 'mat', q: R`**3.** Écrire la matrice d’adjacence $M$, les sommets étant rangés dans l’ordre alphabétique.`, h: R`Cinq lignes, cinq colonnes, matrice symétrique.`, c: [
    R`$M=\begin{pmatrix}0&1&1&0&0\\1&0&1&1&0\\1&1&0&1&0\\0&1&1&0&1\\0&0&0&1&0\end{pmatrix}$`, R`La somme de chaque ligne redonne le degré du sommet.`], g: [[3, 'Les coefficients sont justes.', 'cal'], [1, 'La matrice est symétrique, avec des zéros sur la diagonale.', 'cou']] },
  { s: 'nbc', q: R`**4.** Calculer le coefficient ligne $1$, colonne $4$ de $M^2$. L’interpréter et citer les chaînes correspondantes.`, h: R`Ligne $1$ de $M$ multipliée par la colonne $4$ de $M$.`, c: [
    R`La ligne $1$ est $(0\ 1\ 1\ 0\ 0)$ et la colonne $4$ contient $0$, $1$, $1$, $0$, $1$. Le coefficient vaut $0+1+1+0+0=2$.`,
    R`**Conclusion.** Il y a deux chaînes de longueur $2$ de $A$ à $D$ : $A-B-D$ et $A-C-D$.`], g: [[2, 'Le calcul ligne par colonne est écrit.', 'cal'], [1.5, 'L’interprétation donne départ, arrivée et longueur.', 'con'], [1.5, 'Les deux chaînes sont citées.', 'rai']] },
  { s: 'mod', q: R`**5.** Un technicien veut suivre chaque câble une et une seule fois sans interruption. Est-ce possible ?`, h: R`Compte les sommets de degré impair.`, c: [
    R`Le graphe est connexe. Les sommets de degré impair sont $B$, $C$, $D$ et $E$ : il y en a quatre.`,
    R`D’après le théorème d’Euler, il en faudrait $0$ ou $2$. **Conclusion.** Ce n’est pas possible.`], g: [[2, 'Les sommets de degré impair sont comptés.', 'cal'], [2, 'Le théorème d’Euler est cité, avec la connexité.', 'hyp']] }] },
{ id: 'bac', niv: 'Type contrôle', t: 'Compter des chaînes et des triangles', min: 45, bac: 1, intro: R`Un graphe a pour sommets $A$, $B$, $C$ et $D$, et pour arêtes $AB$, $AC$, $AD$, $BC$ et $CD$. On range les sommets dans l’ordre alphabétique et on note $M$ sa matrice d’adjacence.
On donne $M^3=\begin{pmatrix}4&5&5&5\\5&2&5&2\\5&5&4&5\\5&2&5&2\end{pmatrix}$.`, q: [
  { s: 'mat', q: R`**1.** Représenter le graphe et écrire la matrice $M$.`, h: R`Seuls $B$ et $D$ ne sont pas adjacents.`, c: [
    R`On place les quatre sommets et on trace les cinq arêtes. Seuls $B$ et $D$ ne sont pas reliés.`, R`$M=\begin{pmatrix}0&1&1&1\\1&0&1&0\\1&1&0&1\\1&0&1&0\end{pmatrix}$`], g: [[1, 'Le graphe est juste.', 'cou'], [2, 'La matrice est juste.', 'cal']] },
  { s: 'nbc', q: R`**2.** Calculer $M^2$.`, h: R`$M^2$ est symétrique et sa diagonale donne les degrés.`, c: [
    R`On calcule ligne par colonne. Par exemple, ligne $1$, colonne $3$ : $0\times1+1\times1+1\times0+1\times1=2$.`,
    R`$M^2=\begin{pmatrix}3&1&2&1\\1&2&1&2\\2&1&3&1\\1&2&1&2\end{pmatrix}$`, R`**Vérification.** La diagonale contient les degrés $3$, $2$, $3$ et $2$.`], g: [[1, 'Un calcul est détaillé.', 'rai'], [3, 'La matrice est juste.', 'cal']] },
  { s: 'nbc', q: R`**3.** Combien y a-t-il de chaînes de longueur $3$ de $B$ à $D$ ? Les citer.`, h: R`Ligne $2$, colonne $4$ de $M^3$.`, c: [
    R`$B$ est le sommet $2$ et $D$ le sommet $4$. Le coefficient ligne $2$, colonne $4$ de $M^3$ est $2$.`,
    R`**Conclusion.** Il y a deux chaînes : $B-A-C-D$ et $B-C-A-D$.`], g: [[1.5, 'Le bon coefficient est lu.', 'rai'], [1.5, 'Les deux chaînes sont citées.', 'con']] },
  { s: 'nbc', q: R`**4.** Démontrer que, pour tout graphe de matrice d’adjacence $M$ et tout entier $n\geqslant1$, le coefficient ligne $i$, colonne $j$ de $M^n$ est le nombre de chaînes de longueur $n$ de $i$ à $j$.`, h: R`Récurrence. Décompose une chaîne selon son avant-dernier sommet.`, c: [
    R`Pour tout entier $n\geqslant1$, on note $P(n)$ la propriété, pour tous les sommets $i$ et $j$. **Initialisation.** Une chaîne de longueur $1$ est une arête : $P(1)$ est vraie par définition de $M$.`,
    R`**Hérédité.** Soit $n\geqslant1$ tel que $P(n)$ soit vraie. On note $c_{ik}$ les coefficients de $M^n$. Une chaîne de longueur $n+1$ de $i$ à $j$ est formée d’une chaîne de longueur $n$ de $i$ à un sommet $k$, puis d’une arête de $k$ à $j$.`,
    R`Pour chaque $k$, il y a $c_{ik}\times m_{kj}$ possibilités. Le nombre total est la somme de ces produits pour tous les sommets $k$ : c’est le coefficient ligne $i$, colonne $j$ de $M^n\times M=M^{n+1}$. Donc $P(n+1)$ est vraie.`,
    R`**Conclusion.** Par récurrence, $P(n)$ est vraie pour tout entier $n\geqslant1$.`], g: [[1, 'La propriété et l’initialisation sont écrites.', 'rai'], [2, 'La chaîne est décomposée selon son avant-dernier sommet.', 'rai'], [2, 'La somme des produits est reconnue comme un produit de matrices.', 'cal'], [1, 'La conclusion de la récurrence est écrite.', 'con']] },
  { s: 'mod', q: R`**5.** Un **triangle** est formé de trois sommets reliés deux à deux. Expliquer pourquoi la somme des coefficients diagonaux de $M^3$ vaut six fois le nombre de triangles. En déduire ce nombre.`, h: R`De combien de façons parcourt-on un triangle en revenant au départ ?`, c: [
    R`Un coefficient diagonal de $M^3$ compte les chaînes fermées de longueur $3$ qui partent d’un sommet et y reviennent. Une telle chaîne parcourt forcément un triangle.`,
    R`Chaque triangle est compté pour ses $3$ sommets de départ et dans $2$ sens, donc $6$ fois.`,
    R`La somme est $4+2+4+2=12$. **Conclusion.** Il y a $\dfrac{12}6=2$ triangles : $ABC$ et $ACD$.`], g: [[2.5, 'Le facteur 6 est expliqué.', 'rai'], [1.5, 'Les deux triangles sont donnés.', 'con']] }] }
]
};
