// Maths expertes : nombres premiers et petit théorème de Fermat
CH.x8 = {
slug: 'premiers', court: 'les nombres premiers', sur: 'sur les nombres premiers', titre: 'Nombres premiers et Fermat', debut: 'Commence les nombres premiers', src: ['proga', 'ari2'], ess: 3,
note: 'Ce chapitre utilise les théorèmes de Bézout et de Gauss.',
act: { cr: 0 },
ACT: {
  crible() {
    const L = [2, 3, 5, 7], n = act.cr, dejà = L.slice(0, n), r = [];
    for (let i = 1; i <= 60; i++) { const raye = i > 1 && dejà.some(p => i % p === 0 && i > p), pr = dejà.includes(i) || (n === 4 && i > 1 && !raye); const x = 6 + (i - 1) % 10 * 32, y = 4 + Math.floor((i - 1) / 10) * 30; r.push(`<rect x="${x}" y="${y}" width="29" height="26" rx="4" fill="${pr ? 'var(--bleu)' : raye || i === 1 ? 'var(--pale)' : 'var(--carte)'}" stroke="var(--clair)"/><text x="${x + 14.5}" y="${y + 18}" text-anchor="middle" style="font-size:13px${pr ? ';fill:var(--carte);font-weight:600' : raye || i === 1 ? ';opacity:.4' : ''}">${i}</text>`); }
    return `<h3>Le crible d’Ératosthène</h3><svg viewBox="0 0 330 184" role="img" aria-label="Nombres de 1 à 60, après avoir rayé les multiples de ${dejà.join(', ') || 'aucun nombre'}">${r.join('')}</svg><p>${n === 0 ? '1 n’est pas premier. Commence par rayer les multiples de 2.' : n < 4 ? `Les multiples de ${L[n - 1]} sont rayés, sauf ${L[n - 1]}. Le premier nombre restant est ${L[n]}.` : 'On s’arrête à 7, car 11 × 11 dépasse 60. Tous les nombres restants sont premiers.'}</p><div class="rang">${n < 4 ? bt('pasact', 'Rayer les multiples de ' + L[n], 'crible,cr,1') : ''}${n ? bt('pasact', 'Recommencer', 'crible,cr,=0', 'b2') : ''}</div>`;
  }
},
COMP: {
  pre: ['Reconnaître un nombre premier', 1, 'Teste 97, 119 et 157 en t’arrêtant à la racine carrée.'],
  inf: ['Infinité des nombres premiers', 1, 'Récite la démonstration d’Euclide sans support.'],
  dec: ['Décomposition en facteurs premiers', 2, 'Décompose 360, 504 et 1 001.'],
  div: ['Diviseurs et PGCD', 2, 'Compte les diviseurs de 72 avec la formule, puis dresse la liste.'],
  fer: ['Petit théorème de Fermat', 3, 'Écris « p premier et p ne divise pas a » avant chaque utilisation.'],
  chi: ['Chiffrement', 4, 'Chiffre et déchiffre un mot de quatre lettres avec 5x + 8 modulo 26.']
},
LECONS: [
{ t: 'Reconnaître un nombre premier', min: 9, b: [
  ['def', 'Nombre premier', R`Un entier naturel est **premier** s’il a exactement deux diviseurs positifs : $1$ et lui-même. $0$ et $1$ ne sont pas premiers.`],
  ['th', 'Test de primalité', R`Soit $n$ un entier, $n\geqslant2$. Si $n$ n’est pas premier, il a un diviseur premier $p$ tel que $p\leqslant\sqrt n$.
Donc, si aucun nombre premier inférieur ou égal à $\sqrt n$ ne divise $n$, alors $n$ est premier.`],
  ['act', 'crible'],
  ['ex', R`Le nombre $149$ est-il premier ?`, [
    R`$12^2=144$ et $13^2=169$, donc $12<\sqrt{149}<13$. On teste $2$, $3$, $5$, $7$ et $11$.`,
    R`$149$ est impair, la somme de ses chiffres est $14$, il ne finit ni par $0$ ni par $5$. $149=7\times21+2$ et $149=11\times13+6$.`,
    R`**Conclusion.** Aucun nombre premier inférieur ou égal à $\sqrt{149}$ ne divise $149$ : il est premier.`]],
  ['th', 'Une infinité', R`L’ensemble des nombres premiers est infini.`],
  ['dem', 'Démonstration exigible', [
    R`On raisonne par l’absurde. Supposons qu’il n’y ait qu’un nombre fini de nombres premiers : $p_1$, $p_2$, …, $p_n$.`,
    R`On pose $N=p_1\times p_2\times\dots\times p_n+1$. $N\geqslant2$, donc $N$ a un diviseur premier. C’est l’un des $p_i$.`,
    R`Or $p_i$ divise $N$ et divise $p_1\times\dots\times p_n$, donc il divise leur différence, $1$. C’est impossible.`,
    R`**Conclusion.** Il y a une infinité de nombres premiers.`]],
  ['piege', R`Dans cette preuve, $N$ n’est pas forcément premier. On dit seulement qu’il a un diviseur premier.`]],
  k: { q: R`Pour savoir si $131$ est premier, jusqu’à quel nombre premier faut-il tester ?`, o: ['$11$', '$131$', '$65$'], e: R`$11^2=121$ et $12^2=144$, donc $\sqrt{131}<12$.` } },
{ t: 'La décomposition en facteurs premiers', min: 9, b: [
  ['th', 'Existence et unicité', R`Tout entier $n\geqslant2$ s’écrit comme un produit de nombres premiers. Cette décomposition est unique, à l’ordre des facteurs près.`],
  ['ex', R`Décomposer $360$.`, [
    R`$360=2\times180=2^2\times90=2^3\times45$, et $45=3^2\times5$.`, R`**Conclusion.** $360=2^3\times3^2\times5$.`]],
  ['th', 'Diviseurs', R`Si $n=p_1^{a_1}\times\dots\times p_k^{a_k}$, les diviseurs positifs de $n$ sont les $p_1^{b_1}\times\dots\times p_k^{b_k}$ avec $0\leqslant b_i\leqslant a_i$. Il y en a $(a_1+1)\times\dots\times(a_k+1)$.`],
  ['p', R`$360$ a donc $4\times3\times2=24$ diviseurs positifs.`],
  ['meth', 'PGCD avec les décompositions', R`Garde les facteurs premiers **communs**, chacun avec le **plus petit** exposant. Par exemple, $360=2^3\times3^2\times5$ et $84=2^2\times3\times7$ donnent $\mathrm{PGCD}=2^2\times3=12$.`],
  ['piege', R`N’oublie pas le $+1$ de chaque exposant : l’exposant $0$ est permis, sinon $1$ ne serait pas compté.`]],
  k: { q: R`Combien $2^4\times7$ a-t-il de diviseurs positifs ?`, o: ['$10$', '$4$', '$5$'], e: R`$(4+1)(1+1)=10$.` } },
{ t: 'Le petit théorème de Fermat', min: 9, b: [
  ['th', 'Petit théorème de Fermat', R`Soit $p$ un nombre **premier** et $a$ un entier.
• Si $p$ ne divise pas $a$, alors $a^{p-1}\equiv1\ [p]$.
• Dans tous les cas, $a^p\equiv a\ [p]$.`],
  ['ex', R`Déterminer le reste de $2^{2026}$ dans la division par $11$.`, [
    R`$11$ est premier et ne divise pas $2$. D’après le petit théorème de Fermat, $2^{10}\equiv1\ [11]$.`,
    R`$2026=10\times202+6$, donc $2^{2026}=\left(2^{10}\right)^{202}\times2^6\equiv64\ [11]$.`,
    R`$64=11\times5+9$ et $0\leqslant9<11$. **Conclusion.** Le reste est $9$.`]],
  ['ex', R`Démontrer que $n^5-n$ est divisible par $10$ pour tout entier naturel $n$.`, [
    R`Soit $n$ un entier naturel. $5$ est premier, donc $n^5\equiv n\ [5]$ : $5$ divise $n^5-n$.`,
    R`$n^5$ et $n$ ont la même parité, donc $2$ divise $n^5-n$.`,
    R`$2$ et $5$ sont premiers entre eux. D’après une conséquence du théorème de Gauss, **conclusion** : $10$ divise $n^5-n$.`]],
  ['piege', R`Le théorème demande que $p$ soit premier. Et sa réciproque est fausse : $341=11\times31$ n’est pas premier, et pourtant $2^{340}\equiv1\ [341]$.`]],
  k: { q: R`À quoi est congru $5^{12}$ modulo $13$ ?`, o: ['$1$', '$5$', '$0$'], e: R`$13$ est premier et ne divise pas $5$.` } },
{ t: 'Chiffrer un message', min: 10, b: [
  ['p', R`On code les lettres par $A\to0$, $B\to1$, …, $Z\to25$. Un **chiffrement affine** remplace $x$ par le reste $y$ de $ax+b$ modulo $26$.`],
  ['th', 'Quand peut-on déchiffrer ?', R`On peut déchiffrer si et seulement si $a$ et $26$ sont premiers entre eux. On multiplie alors $y-b$ par un inverse de $a$ modulo $26$.`],
  ['ex', R`On chiffre avec $y\equiv5x+8\ [26]$. Déchiffrer la lettre R.`, [
    R`$5\times21=105=4\times26+1$, donc $21$ est un inverse de $5$ modulo $26$.`,
    R`R correspond à $17$. $5x\equiv17-8\equiv9\ [26]$, donc $x\equiv21\times9\equiv189\equiv7\ [26]$, car $189=7\times26+7$.`,
    R`**Conclusion.** La lettre est H. On vérifie : $5\times7+8=43\equiv17\ [26]$.`]],
  ['p', R`**Le chiffrement RSA** repose sur deux grands nombres premiers $p$ et $q$. On publie $n=pq$ et un entier $e$. Le secret est un inverse $d$ de $e$ modulo $(p-1)(q-1)$. Pour le trouver, il faut connaître $p$ et $q$ : or décomposer un très grand $n$ demande un temps de calcul énorme.`],
  ['piege', R`Dans RSA, l’inverse se calcule modulo $(p-1)(q-1)$, **pas** modulo $n$.`]],
  k: { q: R`Quelle valeur de $a$ permet un chiffrement affine déchiffrable modulo $26$ ?`, o: ['$9$', '$13$', '$6$'], e: R`$26=2\times13$. Seul $9$ n’a ni le facteur $2$ ni le facteur $13$.` } }
],
QUESTIONS: [
['pre','cal',R`Lequel de ces nombres est premier ?`,['$97$','$91$','$87$','$51$'],R`$91=7\times13$, $87=3\times29$ et $51=3\times17$.`],
['pre','cou',R`Pourquoi $1$ n’est-il pas premier ?`,[R`Il n’a qu’un seul diviseur positif.`,R`Il est impair.`,R`Il est trop petit.`,R`Il est premier.`],R`Un nombre premier a exactement **deux** diviseurs positifs.`],
['pre','rai',R`$n=251$. On a testé $2$, $3$, $5$, $7$, $11$ et $13$ sans trouver de diviseur. Que conclure ?`,[R`$251$ est premier, car $17^2>251$.`,R`Rien, il faut tester tous les nombres jusqu’à $250$.`,R`$251$ n’est pas premier.`,R`Il faut encore tester $17$ et $19$.`],R`$17^2=289$ : il suffit de tester jusqu’à $\sqrt{251}<16$.`],
['inf','rai',R`Dans la preuve d’Euclide, que vérifie $N=p_1p_2\dots p_n+1$ ?`,[R`Aucun des $p_i$ ne le divise.`,R`Il est toujours premier.`,R`Il est pair.`,R`Il est divisible par tous les $p_i$.`],R`Sinon, $p_i$ diviserait $1$.`],
['inf','rai',R`Quel raisonnement utilise-t-on pour montrer qu’il y a une infinité de nombres premiers ?`,[R`Un raisonnement par l’absurde`,R`Une récurrence`,R`Une disjonction de cas`,R`Un contre-exemple`],R`On suppose qu’ils sont en nombre fini, et on aboutit à une contradiction.`],
['inf','cal',R`$2\times3\times5\times7\times11\times13+1=30\,031=59\times509$. Que montre cet exemple ?`,[R`Le nombre $N$ de la preuve n’est pas toujours premier.`,R`La preuve d’Euclide est fausse.`,R`$59$ n’est pas premier.`,R`Il n’y a que six nombres premiers.`],R`Il a cependant un diviseur premier qui n’est pas dans la liste : $59$.`],
['dec','cal',R`Quelle est la décomposition de $504$ ?`,[R`$2^3\times3^2\times7$`,R`$2^2\times3^2\times14$`,R`$2^3\times3\times21$`,R`$2^3\times63$`],R`$504=8\times63$ et $63=9\times7$. Tous les facteurs doivent être premiers.`],
['dec','rai',R`$n=2^a\times3^b$ est un carré parfait. Que peut-on dire de $a$ et $b$ ?`,[R`Ils sont pairs.`,R`Ils sont égaux.`,R`Ils sont impairs.`,R`Ils sont premiers.`],R`Si $n=m^2$, chaque exposant de $n$ est le double de celui de $m$.`],
['dec','rai',R`$p$ est premier et divise $ab$. Que peut-on conclure ?`,[R`$p$ divise $a$ ou $p$ divise $b$.`,R`$p$ divise $a$ et $b$.`,R`$p=a$ ou $p=b$.`,R`Rien.`],R`Si $p$ ne divise pas $a$, il est premier avec $a$. Gauss donne alors que $p$ divise $b$.`],
['div','cal',R`Combien $72=2^3\times3^2$ a-t-il de diviseurs positifs ?`,['$12$','$6$','$5$','$10$'],R`$(3+1)(2+1)=12$.`],
['div','cal',R`Quel est le PGCD de $2^3\times5\times7$ et $2\times5^2\times11$ ?`,['$10$','$70$','$40$','$110$'],R`Facteurs communs, plus petits exposants : $2\times5$.`],
['div','rai',R`Un entier a exactement trois diviseurs positifs. Quelle est sa forme ?`,[R`$p^2$, avec $p$ premier`,R`$p^3$, avec $p$ premier`,R`$pq$, avec $p$ et $q$ premiers distincts`,R`$3p$, avec $p$ premier`],R`$a+1=3$ donne un seul facteur premier, d’exposant $2$.`],
['fer','hyp',R`Quelles hypothèses permettent d’écrire $a^{p-1}\equiv1\ [p]$ ?`,[R`$p$ est premier et ne divise pas $a$.`,R`$a$ est premier.`,R`$p$ est impair.`,R`$a$ et $p$ sont pairs.`],R`Si $p$ divise $a$, alors $a^{p-1}\equiv0\ [p]$.`],
['fer','cal',R`Quel est le reste de $3^{30}$ dans la division par $7$ ?`,['$1$','$3$','$2$','$0$'],R`$3^6\equiv1\ [7]$ et $30=6\times5$.`],
['fer','rai',R`$2^{340}\equiv1\ [341]$. Peut-on en conclure que $341$ est premier ?`,[R`Non, la réciproque du théorème est fausse.`,R`Oui, d’après Fermat.`,R`Oui, car $340$ est pair.`,R`Non, car $341$ est pair.`],R`$341=11\times31$.`],
['chi','cal',R`On chiffre avec $y\equiv3x+1\ [26]$. Quelle est l’image de D (rang $3$) ?`,['K','J','L','D'],R`$3\times3+1=10$, qui correspond à K.`],
['chi','rai',R`Pourquoi $a=2$ ne convient-il pas pour un chiffrement affine modulo $26$ ?`,[R`Deux lettres différentes peuvent avoir la même image.`,R`Le calcul est trop simple.`,R`$2$ est premier.`,R`$2$ est trop petit.`],R`Par exemple, $x=0$ et $x=13$ donnent la même image.`],
['chi','rai',R`Sur quelle difficulté repose la sécurité de RSA ?`,[R`Décomposer un très grand nombre en deux facteurs premiers`,R`Additionner de grands nombres`,R`Trouver un nombre pair`,R`Calculer un reste`],R`Multiplier $p$ et $q$ est rapide. Les retrouver à partir de $pq$ est très long.`]
],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Primalité, décomposition, Fermat', min: 35, intro: 'Les quatre questions sont indépendantes.', q: [
  { s: 'pre', q: R`**1.** Les nombres $221$ et $223$ sont-ils premiers ?`, h: R`$\sqrt{223}<15$.`, c: [
    R`$221=13\times17$, donc $221$ n’est pas premier.`,
    R`$15^2=225>223$, donc on teste $2$, $3$, $5$, $7$, $11$ et $13$. $223$ est impair, la somme de ses chiffres est $7$ et il finit par $3$. $223=7\times31+6$, $223=11\times20+3$ et $223=13\times17+2$.`,
    R`**Conclusion.** $221$ n’est pas premier, $223$ est premier.`], g: [[1, 'Un diviseur de 221 est donné.', 'cal'], [2, 'La limite √223 est justifiée.', 'hyp'], [2, 'Tous les nombres premiers jusqu’à 13 sont testés.', 'cal']] },
  { s: 'dec', q: R`**2.** Décomposer $504$ et $540$ en produits de facteurs premiers. En déduire leur PGCD et le nombre de diviseurs positifs de $504$.`, h: R`$504=8\times63$ et $540=4\times135$.`, c: [
    R`$504=2^3\times3^2\times7$ et $540=2^2\times3^3\times5$.`,
    R`Les facteurs communs, avec leur plus petit exposant, donnent $\mathrm{PGCD}(504\,;540)=2^2\times3^2=36$.`,
    R`**Conclusion.** Le PGCD est $36$ et $504$ a $(3+1)(2+1)(1+1)=24$ diviseurs positifs.`], g: [[2, 'Les deux décompositions sont justes.', 'cal'], [2, 'Le PGCD est justifié par les exposants.', 'rai'], [2, 'Le nombre de diviseurs est 24.', 'cal']] },
  { s: 'fer', q: R`**3.** Déterminer le reste de $3^{100}$ dans la division par $7$.`, h: R`$100=6\times16+4$.`, c: [
    R`$7$ est premier et ne divise pas $3$. D’après le petit théorème de Fermat, $3^6\equiv1\ [7]$.`,
    R`$3^{100}=\left(3^6\right)^{16}\times3^4\equiv81\equiv4\ [7]$, car $81=7\times11+4$. **Conclusion.** Comme $0\leqslant4<7$, le reste est $4$.`], g: [[2, 'Fermat est cité avec ses deux hypothèses.', 'hyp'], [2, 'Le reste est justifié.', 'cal']] },
  { s: 'fer', q: R`**4.** Démontrer que, pour tout entier naturel $n$, $42$ divise $n^7-n$.`, h: R`$42=6\times7$, et $n^7-n=(n-1)n(n+1)(n^4+n^2+1)$.`, c: [
    R`Soit $n$ un entier naturel. $7$ est premier, donc $n^7\equiv n\ [7]$ : $7$ divise $n^7-n$.`,
    R`$n^7-n=n(n^6-1)=n(n^2-1)(n^4+n^2+1)=(n-1)n(n+1)(n^4+n^2+1)$. Parmi trois entiers consécutifs, l’un est multiple de $3$ et au moins un est pair. $2$ et $3$ étant premiers entre eux, $6$ divise $n^7-n$.`,
    R`$6$ et $7$ sont premiers entre eux et divisent $n^7-n$. **Conclusion.** Leur produit, $42$, divise $n^7-n$.`], g: [[1.5, 'La divisibilité par 7 vient de Fermat.', 'rai'], [2, 'La divisibilité par 6 est démontrée.', 'rai'], [1.5, 'J’ai écrit que 6 et 7 sont premiers entre eux.', 'hyp']] }] },
{ id: 'bac', niv: 'Type contrôle', t: 'Un petit chiffrement RSA', min: 55, bac: 1, intro: R`On prend $p=5$ et $q=11$, et on pose $n=pq$ et $m=(p-1)(q-1)$. La clé publique est le couple $(n\,;e)$ avec $e=7$. Un message est un entier $x$ tel que $0\leqslant x<n$. On le chiffre par $y$, le reste de $x^7$ dans la division par $n$.`, q: [
  { s: 'dec', q: R`**1.** Calculer $n$ et $m$.`, h: R`$m=4\times10$.`, c: [R`$n=5\times11=55$ et $m=4\times10=40$.`, R`**Conclusion.** $n=55$ et $m=40$.`], g: [[1.5, 'n = 55 et m = 40.', 'cal']] },
  { s: 'chi', q: R`**2.** Justifier que $7$ admet un inverse modulo $40$, puis vérifier que $d=23$ convient.`, h: R`$7\times23=161$.`, c: [
    R`$7$ est premier et ne divise pas $40$, donc $7$ et $40$ sont premiers entre eux : $7$ admet un inverse modulo $40$.`,
    R`$7\times23=161=4\times40+1$, donc $7\times23\equiv1\ [40]$. **Conclusion.** $d=23$ est un inverse de $7$ modulo $40$.`], g: [[1.5, 'L’existence est justifiée.', 'hyp'], [1.5, 'La vérification est faite.', 'cal']] },
  { s: 'chi', q: R`**3.** Chiffrer le message $x=2$.`, h: R`$2^7=128$.`, c: [R`$2^7=128=2\times55+18$ et $0\leqslant18<55$.`, R`**Conclusion.** Le message chiffré est $y=18$.`], g: [[1.5, 'La division par 55 est écrite.', 'cal'], [1, 'y = 18.', 'con']] },
  { s: 'fer', q: R`**4.** Démontrer que, pour tout entier naturel $x$, $x^{161}\equiv x\ [5]$.`, h: R`Traite à part le cas où $5$ divise $x$. $160=4\times40$.`, c: [
    R`Soit $x$ un entier naturel. **Premier cas :** $5$ divise $x$. Alors $x\equiv0\ [5]$ et $x^{161}\equiv0\ [5]$, donc $x^{161}\equiv x\ [5]$.`,
    R`**Second cas :** $5$ ne divise pas $x$. $5$ est premier, donc, d’après le petit théorème de Fermat, $x^4\equiv1\ [5]$. Alors $x^{161}=\left(x^4\right)^{40}\times x\equiv x\ [5]$.`,
    R`**Conclusion.** Dans les deux cas, $x^{161}\equiv x\ [5]$.`], g: [[1.5, 'Le cas où 5 divise x est traité.', 'rai'], [1.5, 'Fermat est cité avec ses hypothèses.', 'hyp'], [1, 'L’exposant 161 = 4 × 40 + 1 est utilisé.', 'cal'], [1, 'La conclusion réunit les deux cas.', 'con']] },
  { s: 'fer', q: R`**5.** On démontre de même que $x^{161}\equiv x\ [11]$. En déduire que, pour tout entier naturel $x$, $x^{161}\equiv x\ [55]$.`, h: R`$5$ et $11$ divisent $x^{161}-x$.`, c: [
    R`Soit $x$ un entier naturel. $5$ divise $x^{161}-x$ et $11$ divise $x^{161}-x$.`,
    R`$5$ et $11$ sont premiers entre eux. D’après une conséquence du théorème de Gauss, leur produit $55$ divise $x^{161}-x$.`,
    R`**Conclusion.** $x^{161}\equiv x\ [55]$.`], g: [[1.5, 'Les congruences sont traduites en divisibilité.', 'rai'], [1.5, 'J’ai écrit que 5 et 11 sont premiers entre eux.', 'hyp'], [1, 'La congruence modulo 55 est conclue.', 'con']] },
  { s: 'chi', q: R`**6.** Expliquer comment retrouver $x$ à partir de $y$ et de $d=23$.`, h: R`$y\equiv x^7\ [55]$.`, c: [
    R`$y\equiv x^7\ [55]$, donc $y^{23}\equiv\left(x^7\right)^{23}\equiv x^{161}\equiv x\ [55]$, d’après 5.`,
    R`Comme $0\leqslant x<55$, **conclusion** : $x$ est le reste de $y^{23}$ dans la division par $55$.`], g: [[1, 'y²³ ≡ x [55] est démontré.', 'rai'], [1, 'La condition 0 ⩽ x < 55 est utilisée.', 'hyp']] },
  { s: 'chi', q: R`**7.** Avec $n=55$, ce chiffrement est-il sûr ? Que faut-il changer ?`, h: R`Que peut faire un espion qui connaît $n$ et $e$ ?`, c: [
    R`Non. L’espion décompose facilement $55=5\times11$, calcule $m=40$, puis un inverse de $7$ modulo $40$ : il obtient $d=23$.`,
    R`**Conclusion.** Il faut choisir $p$ et $q$ premiers et très grands, pour que la décomposition de $n$ soit hors de portée des ordinateurs.`], g: [[1, 'L’attaque est décrite.', 'rai'], [1, 'La solution est donnée.', 'con']] }] }
]
};
