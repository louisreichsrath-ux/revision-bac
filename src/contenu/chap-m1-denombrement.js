SRC.progde = ['Programme officiel de terminale, partie « Combinatoire et dénombrement »', PROGRAMMES.m.src];
CH.m1 = {
slug: 'denombrement', court: 'le dénombrement', sur: 'sur le dénombrement', debut: 'Commence le dénombrement', src: ['progde'], ess: 2,
note: 'Exemples et exercices rédigés pour l’appli.',
act: { pn: 5, pcol: 2 },
ACT: {
  pascal() {
    const N = act.pn, k = Math.min(act.pcol, N), L = [[1]]; for (let i = 1; i <= 8; i++) L.push([1, ...L[i - 1].slice(1).map((v, j) => v + L[i - 1][j]), 1]);
    let g = ''; for (let i = 0; i <= 8; i++) for (let j = 0; j <= i; j++) { const on = i === N && j === k, par = i === N - 1 && (j === k || j === k - 1); g += `<rect x="${163 + (j - i / 2) * 35 - 16}" y="${4 + i * 23}" width="32" height="20" rx="3" fill="${on ? 'var(--bleu)' : par ? 'var(--clair)' : 'var(--pale)'}"/><text x="${163 + (j - i / 2) * 35}" y="${18 + i * 23}" text-anchor="middle"${on ? ' style="fill:var(--carte)"' : ''}>${L[i][j]}</text>`; }
    return `<h3>Le triangle de Pascal</h3><svg viewBox="0 0 326 215" role="img" aria-label="Triangle de Pascal, ligne ${N}, colonne ${k}">${g}</svg><p>Choisir ${k} éléments parmi ${N} : <b>${L[N][k]}</b> façons.${k > 0 && k < N ? ` C’est la somme des deux cases au-dessus : ${L[N - 1][k - 1]} + ${L[N - 1][k]}.` : ' Sur les bords, il n’y a qu’une façon.'}</p><div class="rang">${bt('pasact', 'Ligne suivante', 'pascal,pn,=' + (N < 8 ? N + 1 : 1), 'b2')}${bt('pasact', 'Colonne suivante', 'pascal,pcol,=' + (k < N ? k + 1 : 0), 'b2')}</div>`;
  }
},
COMP: {
  pri: ['Principes additif et multiplicatif', 1, 'Pour trois situations, dis si tu additionnes (ou) ou si tu multiplies (puis).'],
  upl: ['Listes, avec ou sans répétition', 2, 'Compte les codes à 4 chiffres, puis ceux dont les chiffres sont tous différents.'],
  com: ['Combinaisons', 3, 'Calcule à la main 6 parmi 2, puis 10 parmi 3, en simplifiant avant de multiplier.'],
  pas: ['Triangle de Pascal et parties', 4, 'Écris les six premières lignes du triangle de Pascal sans modèle.'],
  mod: ['Choisir le bon modèle', 3, 'Pose toujours deux questions : l’ordre compte-t-il ? Peut-on répéter ?']
},
LECONS: [
{ t: 'Additionner ou multiplier', min: 7, b: [
  ['p', 'Dénombrer, c’est compter sans tout écrire. Deux principes suffisent pour commencer.'],
  ['th', 'Principe additif', R`Si des ensembles finis sont **deux à deux disjoints** (aucun élément commun), le nombre d’éléments de leur réunion est la somme de leurs nombres d’éléments.`],
  ['th', 'Principe multiplicatif', R`Le produit cartésien $E\times F$ est l’ensemble des couples $(x\,;y)$ avec $x\in E$ et $y\in F$. Si $E$ a $n$ éléments et $F$ en a $p$, alors $E\times F$ en a $n\times p$.`],
  ['tab', 'Le mot qui aide', [['« ou », sans élément commun', 'On additionne'], ['« puis », « et »', 'On multiplie']]],
  ['ex', 'Un menu propose 3 entrées, 4 plats et 2 desserts. Combien de repas complets peut-on composer ? Et si l’on ne prend qu’un seul plat de la carte ?', [R`Un repas complet est un triplet (entrée ; plat ; dessert). D’après le principe multiplicatif, il y en a $3\times4\times2=24$.`, R`Pour une seule assiette, on choisit une entrée, **ou** un plat, **ou** un dessert. Ces ensembles sont disjoints : $3+4+2=9$ choix.`]],
  ['piege', R`Si les ensembles ont des éléments communs, il faut retirer ce qui est compté deux fois : $\text{Card}(A\cup B)=\text{Card}(A)+\text{Card}(B)-\text{Card}(A\cap B)$.`]],
  k: { q: 'Un code est formé d’une lettre parmi 26, puis d’un chiffre parmi 10. Combien de codes ?', o: ['260', '36', '2610'], e: R`Une lettre **puis** un chiffre : $26\times10=260$.` } },
{ t: 'Les listes : avec ou sans répétition', min: 9, b: [
  ['def', 'k-uplet', R`Un $k$-uplet d’un ensemble $E$ est une liste **ordonnée** de $k$ éléments de $E$. Les répétitions sont permises.`],
  ['th', 'Nombre de k-uplets', R`Si $E$ a $n$ éléments, il y a $n^k$ $k$-uplets de $E$.`],
  ['th', 'k-uplets d’éléments distincts', R`Sans répétition, avec $1\leqslant k\leqslant n$, il y en a $n(n-1)\cdots(n-k+1)=\dfrac{n!}{(n-k)!}$.`],
  ['def', 'Factorielle et permutation', R`Pour $n\geqslant1$, $n!=n\times(n-1)\times\cdots\times2\times1$, et $0!=1$. Une **permutation** de $E$ est une liste de tous ses éléments, chacun une fois. Il y en a $n!$.`],
  ['ex', 'Combien de podiums (or, argent, bronze) sont possibles avec 8 coureurs ? Combien de classements complets ?', [R`Un podium est un triplet d’éléments distincts d’un ensemble à 8 éléments : $8\times7\times6=336$ podiums.`, R`Un classement complet est une permutation des 8 coureurs : $8!=40\,320$ classements.`]],
  ['piege', R`$n!$ croît très vite et ne se simplifie pas terme à terme : $\dfrac{10!}{8!}=10\times9=90$, et non $\left(\dfrac{10}8\right)!$.`]],
  k: { q: 'Combien de codes à 4 chiffres tous différents, avec les chiffres de 0 à 9 ?', o: [R`$10\times9\times8\times7$`, R`$10^4$`, R`$4!$`], e: 'Le deuxième chiffre n’a plus que 9 choix possibles, le troisième 8, le quatrième 7.' } },
{ t: 'Les combinaisons', min: 10, b: [
  ['def', 'Combinaison', R`Une combinaison de $k$ éléments d’un ensemble $E$ est une **partie** de $E$ à $k$ éléments. L’ordre ne compte pas et il n’y a pas de répétition.`],
  ['th', 'Nombre de combinaisons', R`Pour $0\leqslant k\leqslant n$, $\dbinom nk=\dfrac{n(n-1)\cdots(n-k+1)}{k!}=\dfrac{n!}{k!\,(n-k)!}$. On lit « $k$ parmi $n$ ».`],
  ['p', R`**Pourquoi diviser par $k!$ ?** Chaque partie à $k$ éléments donne $k!$ listes, une par ordre possible. On divise pour ne la compter qu’une fois.`],
  ['tab', 'À savoir par cœur', [[R`$\dbinom n0$ et $\dbinom nn$`, R`$1$`], [R`$\dbinom n1$`, R`$n$`], [R`$\dbinom n2$`, R`$\dfrac{n(n-1)}2$`], ['Symétrie', R`$\dbinom nk=\dbinom n{n-k}$`]]],
  ['meth', 'choisir le modèle', '**1.** L’ordre compte-t-il ? Si non, ce sont des combinaisons.\n**2.** S’il compte, peut-on répéter ? Oui : k-uplets. Non : k-uplets d’éléments distincts.'],
  ['ex', 'Une classe de 12 élèves élit un groupe de 3 délégués ayant le même rôle. Combien de groupes ? Combien contiennent Léo ?', [R`Les trois rôles sont identiques : un groupe est une partie à 3 éléments. Il y en a $\dbinom{12}3=\dfrac{12\times11\times10}{3\times2\times1}=220$.`, R`Si Léo est choisi, il reste à choisir 2 élèves parmi les 11 autres : $\dbinom{11}2=\dfrac{11\times10}2=55$ groupes.`]],
  ['piege', 'Président, secrétaire et trésorier : les rôles sont différents, donc l’ordre compte. Trois délégués identiques : il ne compte pas.']],
  k: { q: 'On tire 5 cartes en même temps dans un jeu de 32. Quel modèle ?', o: ['Les combinaisons', 'Les 5-uplets', 'Les permutations'], e: R`« En même temps » : pas d’ordre, pas de répétition. Il y a $\dbinom{32}5$ mains.` } },
{ t: 'Le triangle de Pascal', min: 10, b: [
  ['th', 'Relation de Pascal', R`Pour $1\leqslant k\leqslant n-1$, $\dbinom nk=\dbinom{n-1}{k-1}+\dbinom{n-1}k$.`],
  ['act', 'pascal'],
  ['dem', 'Démonstration de la relation de Pascal, par dénombrement', [R`Soit $E$ un ensemble à $n$ éléments et $a$ un élément de $E$. On compte les parties de $E$ à $k$ éléments.`, R`**Celles qui contiennent $a$ :** il reste à choisir $k-1$ éléments parmi les $n-1$ autres, soit $\dbinom{n-1}{k-1}$.`, R`**Celles qui ne contiennent pas $a$ :** on choisit $k$ éléments parmi les $n-1$ autres, soit $\dbinom{n-1}k$.`, R`Ces deux ensembles de parties sont disjoints et leur réunion les donne toutes. Le principe additif donne le résultat.`]],
  ['th', 'Nombre de parties d’un ensemble', R`Un ensemble à $n$ éléments a $2^n$ parties. Donc $\displaystyle\sum_{k=0}^n\dbinom nk=2^n$.`],
  ['dem', 'Démonstration de la somme, par dénombrement', [R`Pour former une partie de $E$, on décide pour chacun des $n$ éléments : je le prends (1) ou non (0). Une partie correspond donc à un unique $n$-uplet de $\{0\,;1\}$ : il y en a $2^n$.`, R`On compte aussi les parties selon leur nombre d’éléments $k$, de $0$ à $n$ : il y en a $\dbinom nk$ pour chaque $k$. Ces cas sont disjoints, donc le total est $\displaystyle\sum_{k=0}^n\dbinom nk$.`, 'Les deux nombres comptent le même ensemble : ils sont égaux.']],
  ['dem', 'Autre démonstration de la relation de Pascal, par le calcul', [R`Soit $1\leqslant k\leqslant n-1$. On écrit les deux termes avec des factorielles : $\dbinom{n-1}{k-1}+\dbinom{n-1}k=\dfrac{(n-1)!}{(k-1)!\,(n-k)!}+\dfrac{(n-1)!}{k!\,(n-1-k)!}$.`, R`On met au même dénominateur $k!\,(n-k)!$, car $k!=k\times(k-1)!$ et $(n-k)!=(n-k)\times(n-1-k)!$ : la somme vaut $\dfrac{(n-1)!\,\big(k+(n-k)\big)}{k!\,(n-k)!}$.`, R`Or $k+(n-k)=n$ et $n\times(n-1)!=n!$. La somme vaut donc $\dfrac{n!}{k!\,(n-k)!}=\dbinom nk$.`]],
  ['ex', 'Combien de mots de 8 bits contiennent exactement trois 1 ?', [R`Un tel mot est fixé par les 3 places des chiffres 1, choisies parmi 8 : $\dbinom83=\dfrac{8\times7\times6}6=56$ mots.`]]],
  k: { q: 'Combien de parties a un ensemble à 5 éléments ?', o: ['32', '25', '10'], e: R`$2^5=32$, en comptant la partie vide et l’ensemble entier.` } }
],
QUESTIONS: [
  ['pri', 'rai', 'Un lycée propose 5 clubs de sport et 3 clubs d’art. On s’inscrit à un seul club. Combien de choix ?', ['8', '15', '2', '125'], 'Un club de sport **ou** un club d’art, sans club commun : on additionne.'],
  ['pri', 'rai', 'On choisit un club de sport parmi 5 et un club d’art parmi 3. Combien de choix ?', ['15', '8', '125', '243'], R`Un couple (sport ; art) : $5\times3=15$.`],
  ['pri', 'hyp', 'Quand peut-on appliquer le principe additif directement ?', ['Quand les ensembles sont deux à deux disjoints', 'Quand les ensembles ont le même nombre d’éléments', 'Toujours', 'Quand l’ordre compte'], 'Sinon, les éléments communs sont comptés plusieurs fois.'],
  ['upl', 'cou', R`Combien y a-t-il de $k$-uplets d’un ensemble à $n$ éléments ?`, [R`$n^k$`, R`$k^n$`, R`$n!$`, R`$\dbinom nk$`], R`À chacune des $k$ places, il y a $n$ choix.`],
  ['upl', 'cal', 'Un mot de passe a 3 lettres, répétitions permises, dans un alphabet de 26 lettres. Combien de mots ?', [R`$26^3$`, R`$3^{26}$`, R`$26\times25\times24$`, R`$26\times3$`], 'Chaque place a 26 choix, indépendamment des autres.'],
  ['upl', 'cal', R`Que vaut $\dfrac{7!}{5!}$ ?`, ['42', '1,4', '2', '35'], R`$7!=7\times6\times5!$, donc le quotient vaut $42$.`],
  ['upl', 'rai', 'De combien de façons peut-on ranger 5 livres différents sur une étagère ?', ['120', '25', '5', '3125'], R`Ce sont les permutations de 5 éléments : $5!=120$.`],
  ['com', 'cal', R`Que vaut $\dbinom62$ ?`, ['15', '30', '12', '36'], R`$\dfrac{6\times5}2=15$.`],
  ['com', 'cou', R`À quoi est égal $\dbinom{20}{18}$ ?`, [R`$\dbinom{20}2$`, R`$\dbinom{18}{20}$`, R`$20\times18$`, R`$\dfrac{20!}{18!}$`], 'Choisir 18 éléments, c’est choisir les 2 que l’on laisse.'],
  ['com', 'rai', R`Pourquoi divise-t-on par $k!$ dans la formule des combinaisons ?`, [R`Chaque partie correspond à $k!$ listes ordonnées`, R`Il y a $k!$ éléments`, 'Pour obtenir un entier', 'Parce que les répétitions sont permises'], 'L’ordre ne compte pas : on regroupe les listes qui donnent la même partie.'],
  ['mod', 'rai', 'On élit un président et un trésorier, différents, parmi 10 personnes. Combien de possibilités ?', ['90', '45', '100', '20'], R`Les rôles sont différents, donc l’ordre compte : $10\times9=90$.`],
  ['mod', 'rai', 'On choisit 2 personnes parmi 10 pour ranger la salle. Combien de possibilités ?', ['45', '90', '100', '20'], R`Même rôle : $\dbinom{10}2=45$.`],
  ['mod', 'rai', 'On lance un dé 4 fois et l’on note les résultats dans l’ordre. Quel modèle ?', ['Les 4-uplets d’un ensemble à 6 éléments', 'Les combinaisons de 4 éléments parmi 6', 'Les permutations de 6 éléments', 'Les 6-uplets d’un ensemble à 4 éléments'], R`L’ordre compte et les répétitions sont possibles : $6^4$ résultats.`],
  ['pas', 'cou', R`Quelle est la relation de Pascal ?`, [R`$\dbinom nk=\dbinom{n-1}{k-1}+\dbinom{n-1}k$`, R`$\dbinom nk=\dbinom{n-1}{k}\times\dbinom{n-1}{k-1}$`, R`$\dbinom nk=\dbinom{n}{k-1}+\dbinom{n}{k+1}$`, R`$\dbinom nk=n\dbinom{n-1}k$`], 'Chaque case est la somme des deux cases de la ligne du dessus.'],
  ['pas', 'cal', R`Que vaut $\dbinom40+\dbinom41+\dbinom42+\dbinom43+\dbinom44$ ?`, ['16', '10', '24', '15'], R`C’est $2^4=16$ : le nombre de parties d’un ensemble à 4 éléments.`],
  ['pas', 'rai', R`Combien de mots de 5 bits contiennent exactement deux 1 ?`, ['10', '32', '20', '25'], R`On choisit les deux places des 1 : $\dbinom52=10$.`]
],
OFFICIELS: [],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Le code de l’antivol', min: 25, intro: 'Un antivol s’ouvre avec un code de 4 chiffres, chacun choisi entre 0 et 9.', q: [
  { s: 'upl', q: '**1.** Combien de codes sont possibles ?', h: 'Un code est une liste ordonnée. Peut-on répéter ?', c: [R`Un code est un 4-uplet de l’ensemble $\{0\,;1\,;\dots;9\}$, qui a 10 éléments.`, R`Il y a donc $10^4=10\,000$ codes possibles.`], g: [[2, 'L’objet à compter est nommé', 'rai'], [2, 'Le nombre est juste', 'cal']] },
  { s: 'upl', q: '**2.** Combien de codes ont quatre chiffres différents ?', h: 'Combien de choix reste-t-il à chaque place ?', c: [R`Ce sont les 4-uplets d’éléments distincts d’un ensemble à 10 éléments : $10\times9\times8\times7=5040$ codes.`], g: [[2, 'Le modèle sans répétition est justifié', 'rai'], [2, 'Le nombre est juste', 'cal']] },
  { s: 'pri', q: '**3.** Combien de codes contiennent au moins un chiffre répété ?', h: 'Passe par le contraire.', c: ['Tout code a soit quatre chiffres différents, soit au moins un chiffre répété. Ces deux cas sont disjoints.', R`Il y a donc $10\,000-5040=4960$ codes avec au moins une répétition.`], g: [[2, 'Le passage au contraire est justifié', 'rai'], [2, 'Le nombre est juste', 'cal']] },
  { s: 'mod', q: '**4.** Zoé a oublié l’ordre, mais elle sait que son code est formé des chiffres 1, 3, 7 et 9. Combien d’essais au maximum ? À 5 secondes par essai, combien de temps ?', h: 'Il s’agit de ranger 4 chiffres différents.', c: [R`Un code possible est une permutation de l’ensemble $\{1\,;3\,;7\,;9\}$ : il y en a $4!=24$.`, R`Le temps maximal est $24\times5=120$ secondes, soit **2 minutes**.`], g: [[2, 'Le mot permutation est justifié', 'cou'], [1, 'Le nombre est juste', 'cal'], [1, 'La durée répond à la question', 'con']] },
  { s: 'com', q: '**5.** Combien de codes contiennent exactement deux fois le chiffre 0 ?', h: 'Choisis d’abord les places des 0.', c: [R`On choisit les 2 places des zéros parmi 4 : $\dbinom42=6$ façons.`, R`Chacune des 2 autres places reçoit un chiffre de 1 à 9 : $9^2=81$ façons.`, R`D’après le principe multiplicatif, il y a $6\times81=486$ codes.`], g: [[2, 'Les places sont comptées avec une combinaison', 'rai'], [2, 'Le principe multiplicatif conclut le calcul', 'cal']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Une équipe de robotique', min: 35, intro: R`Un club de robotique compte 9 membres : 5 filles et 4 garçons. Il envoie une équipe de 4 personnes à un concours. Les quatre membres de l’équipe ont le même rôle.`, q: [
  { s: 'com', q: '**1.** Combien d’équipes peut-on former ?', h: 'L’ordre compte-t-il ?', c: [R`Une équipe est une partie à 4 éléments d’un ensemble à 9 éléments, car l’ordre ne compte pas.`, R`Il y a $\dbinom94=\dfrac{9\times8\times7\times6}{4\times3\times2\times1}=126$ équipes.`], g: [[2, 'La combinaison est justifiée', 'rai'], [2, 'Le calcul est juste', 'cal']] },
  { s: 'mod', q: '**2.** Combien d’équipes comptent exactement 2 filles et 2 garçons ?', h: 'Deux choix successifs.', c: [R`On choisit 2 filles parmi 5 : $\dbinom52=10$ façons. Puis 2 garçons parmi 4 : $\dbinom42=6$ façons.`, R`D’après le principe multiplicatif, il y a $10\times6=60$ équipes.`], g: [[2, 'Les deux choix sont séparés', 'rai'], [2, 'Le produit est justifié et juste', 'cal']] },
  { s: 'pri', q: '**3.** Combien d’équipes comptent au moins un garçon ?', h: 'Quel est le contraire ?', c: [R`Le contraire est « l’équipe ne compte que des filles » : $\dbinom54=5$ équipes.`, R`Il y a donc $126-5=121$ équipes avec au moins un garçon.`], g: [[2, 'Le contraire est bien formulé', 'rai'], [1, 'Le nombre est juste', 'cal']] },
  { s: 'com', q: '**4.** Maya et Nils ne veulent pas être ensemble dans l’équipe. Combien d’équipes conviennent ?', h: 'Compte les équipes qui contiennent les deux.', c: [R`Si Maya et Nils sont tous les deux dans l’équipe, on choisit les 2 autres membres parmi les 7 restants : $\dbinom72=21$ équipes.`, R`Les équipes qui conviennent sont les autres : $126-21=105$.`], g: [[2, 'Les équipes à écarter sont bien comptées', 'rai'], [1, 'La soustraction est justifiée', 'con']] },
  { s: 'upl', q: '**5.** L’équipe est choisie. Il faut maintenant un pilote et un programmeur, différents. Combien d’équipes avec ces deux rôles peut-on former en tout ?', h: 'Les rôles sont différents : l’ordre compte.', c: [R`Dans une équipe de 4, il y a $4\times3=12$ façons de choisir un pilote puis un programmeur.`, R`En tout, cela fait $126\times12=1512$ possibilités.`], g: [[2, 'L’ordre est pris en compte pour les rôles', 'rai'], [1, 'Le total est juste', 'cal']] },
  { s: 'pas', q: R`**6.** Soit $n$ un entier supérieur ou égal à $2$. Retrouver par le calcul que $\dbinom n2+\dbinom n1=\dbinom{n+1}2$.`, h: 'Écris chaque terme en fonction de n.', c: [R`Soit $n\geqslant2$. $\dbinom n2+\dbinom n1=\dfrac{n(n-1)}2+n=\dfrac{n(n-1)+2n}2=\dfrac{n(n+1)}2$.`, R`Or $\dbinom{n+1}2=\dfrac{(n+1)n}2$. L’égalité est donc démontrée pour tout entier $n\geqslant2$. C’est un cas de la relation de Pascal.`], g: [[2, 'Les expressions en fonction de n sont justes', 'cal'], [1, 'La conclusion est écrite pour tout n ⩾ 2', 'con']] }] }
]
};
