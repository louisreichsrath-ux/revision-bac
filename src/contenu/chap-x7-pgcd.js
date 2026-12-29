// Maths expertes : PGCD, Bézout, Gauss
Object.assign(SRC, { ari2: ['Yvan Monka, « PGCD et nombres premiers »', 'https://www.maths-et-tiques.fr/telech/20ArithTE2.pdf'] });
CH.x7 = {
slug: 'pgcd', court: 'le PGCD, Bézout et Gauss', sur: 'sur le PGCD', titre: 'PGCD, Bézout et Gauss', debut: 'Commence le PGCD', src: ['proga', 'ari2'], ess: 3,
note: 'Revois la division euclidienne et les congruences avant ce chapitre.',
act: { eu: 0 },
ACT: {
  euclide() {
    const E = [[84, 30, 2, 24], [30, 24, 1, 6], [24, 6, 4, 0]], n = act.eu;
    return `<h3>L’algorithme d’Euclide, pas à pas</h3><p>On cherche le PGCD de 84 et 30.</p><div class="tab">${E.map((e, i) => `<p style="visibility:${i < n ? 'visible' : 'hidden'}">${e[0]} = ${e[1]} × ${e[2]} + <b>${e[3]}</b></p>`).join('')}</div><p>${n === 0 ? 'Divise le plus grand par le plus petit.' : n < 3 ? `Le reste est ${E[n - 1][3]}. On recommence avec ${E[n - 1][1]} et ${E[n - 1][3]}.` : 'Le reste est nul. Le PGCD est le dernier reste non nul : <b>6</b>.'}</p><div class="rang">${n < 3 ? bt('pasact', 'Division suivante', 'euclide,eu,1') : ''}${n ? bt('pasact', 'Recommencer', 'euclide,eu,=0', 'b2') : ''}</div>`;
  }
},
COMP: {
  pgc: ['PGCD et nombres premiers entre eux', 1, 'Liste les diviseurs communs de 24 et 36, puis retrouve le PGCD.'],
  alg: ['Algorithme d’Euclide', 1, 'Pose l’algorithme pour 462 et 180, sans calculatrice.'],
  bez: ['Théorème de Bézout', 2, 'Remonte un algorithme d’Euclide pour obtenir u et v.'],
  gau: ['Théorème de Gauss', 3, 'Écris l’hypothèse « a et b sont premiers entre eux » avant chaque utilisation.'],
  inv: ['Inverse modulo n et ax ≡ b [n]', 4, 'Trouve l’inverse de 7 modulo 26, puis vérifie-le.'],
  dio: ['Équations diophantiennes', 5, 'Refais une résolution complète : solution particulière, Gauss, réciproque.']
},
LECONS: [
{ t: 'Le PGCD et l’algorithme d’Euclide', min: 9, b: [
  ['def', 'PGCD', R`Soit $a$ et $b$ deux entiers relatifs non tous nuls. Le **PGCD** de $a$ et $b$ est le plus grand de leurs diviseurs communs. On le note $\mathrm{PGCD}(a\,;b)$. Si ce PGCD vaut $1$, on dit que $a$ et $b$ sont **premiers entre eux**.`],
  ['th', 'Le principe d’Euclide', R`Soit $a$ et $b$ deux entiers naturels non nuls, et $r$ le reste de la division euclidienne de $a$ par $b$. Alors $\mathrm{PGCD}(a\,;b)=\mathrm{PGCD}(b\,;r)$.`],
  ['dem', 'Mêmes diviseurs communs', [
    R`$a=bq+r$. Si $d$ divise $a$ et $b$, alors $d$ divise la combinaison $a-bq=r$. Donc $d$ divise $b$ et $r$.`,
    R`Réciproquement, si $d$ divise $b$ et $r$, alors $d$ divise $bq+r=a$. Donc $d$ divise $a$ et $b$.`,
    R`**Conclusion.** Les deux couples ont les mêmes diviseurs communs, donc le même PGCD.`]],
  ['act', 'euclide'],
  ['meth', 'calculer un PGCD', R`Divise $a$ par $b$, puis $b$ par le reste, et ainsi de suite jusqu’à un reste nul. Le PGCD est le **dernier reste non nul**.`],
  ['th', 'Se ramener à des nombres premiers entre eux', R`Si $d=\mathrm{PGCD}(a\,;b)$, alors $a=da'$ et $b=db'$, avec $a'$ et $b'$ premiers entre eux.`],
  ['piege', R`« Premiers entre eux » ne veut pas dire « premiers ». $8$ et $15$ ne sont premiers ni l’un ni l’autre, mais leur seul diviseur commun positif est $1$.`]],
  k: { q: R`Quel est le PGCD de $42$ et $30$ ?`, o: ['$6$', '$2$', '$3$'], e: R`$42=30+12$, $30=2\times12+6$ et $12=2\times6$. Le dernier reste non nul est $6$.` } },
{ t: 'Le théorème de Bézout', min: 9, b: [
  ['th', 'Relation de Bézout', R`Soit $a$ et $b$ deux entiers non tous nuls et $d$ leur PGCD. Il existe deux entiers relatifs $u$ et $v$ tels que $au+bv=d$.`],
  ['dem', 'Démonstration exigible', [
    R`Soit $E$ l’ensemble des entiers **strictement positifs** de la forme $ax+by$, avec $x$ et $y$ entiers relatifs. $E$ n’est pas vide : il contient $a^2+b^2$. Il a donc un plus petit élément $m=au+bv$.`,
    R`On divise $a$ par $m$ : $a=mq+r$ avec $0\leqslant r<m$. Alors $r=a-(au+bv)q=a(1-uq)+b(-vq)$ est de la forme $ax+by$.`,
    R`Si $r$ était strictement positif, il serait dans $E$ et plus petit que $m$ : impossible. Donc $r=0$ et $m$ divise $a$. De même, $m$ divise $b$. Donc $m\leqslant d$.`,
    R`Enfin, $d$ divise $a$ et $b$, donc $d$ divise $au+bv=m$, et $d\leqslant m$. **Conclusion.** $m=d$, c’est-à-dire $au+bv=d$.`]],
  ['th', 'Théorème de Bézout', R`$a$ et $b$ sont premiers entre eux **si et seulement si** il existe deux entiers relatifs $u$ et $v$ tels que $au+bv=1$.`],
  ['ex', R`Trouver deux entiers $u$ et $v$ tels que $23u+9v=1$.`, [
    R`Euclide : $23=9\times2+5$, $9=5\times1+4$ et $5=4\times1+1$.`,
    R`On remonte : $1=5-4=5-(9-5)=2\times5-9$.`,
    R`Or $5=23-2\times9$, donc $1=2(23-2\times9)-9=2\times23-5\times9$. **Conclusion.** $u=2$ et $v=-5$ conviennent.`]],
  ['piege', R`Si $au+bv=6$, on ne peut pas conclure que le PGCD est $6$ : il **divise** seulement $6$. L’équivalence n’existe que pour $1$.`]],
  k: { q: R`$n$ est un entier. $3(2n+1)-2(3n+1)=1$. Que peut-on conclure ?`, o: [R`$2n+1$ et $3n+1$ sont premiers entre eux.`, R`$2n+1$ et $3n+1$ sont premiers.`, R`$2n+1=1$`], e: R`C’est une relation de Bézout, avec $u=3$ et $v=-2$.` } },
{ t: 'Le théorème de Gauss', min: 8, b: [
  ['th', 'Théorème de Gauss', R`Soit $a$, $b$ et $c$ trois entiers non nuls. Si $a$ divise $bc$ **et** si $a$ et $b$ sont premiers entre eux, alors $a$ divise $c$.`],
  ['dem', 'Démonstration exigible', [
    R`$a$ et $b$ sont premiers entre eux. D’après le théorème de Bézout, il existe deux entiers $u$ et $v$ tels que $au+bv=1$.`,
    R`On multiplie par $c$ : $acu+bcv=c$.`,
    R`$a$ divise $acu$. Comme $a$ divise $bc$, $a$ divise aussi $bcv$. Donc $a$ divise leur somme. **Conclusion.** $a$ divise $c$.`]],
  ['th', 'Conséquence', R`Si $a$ et $b$ sont premiers entre eux et si $a$ et $b$ divisent $n$, alors $ab$ divise $n$.`],
  ['ex', R`Déterminer les couples d’entiers relatifs $(x\,;y)$ tels que $4x=9y$.`, [
    R`Soit $(x\,;y)$ un couple solution. $9$ divise $4x$. Or $9$ et $4$ sont premiers entre eux. D’après le théorème de Gauss, $9$ divise $x$ : il existe un entier $k$ tel que $x=9k$.`,
    R`Alors $4\times9k=9y$, donc $y=4k$.`,
    R`Réciproquement, $4\times9k=9\times4k$. **Conclusion.** Les solutions sont les couples $(9k\,;4k)$, avec $k$ entier relatif.`]],
  ['piege', R`Sans l’hypothèse « premiers entre eux », c’est faux : $6$ divise $4\times9=36$, mais $6$ ne divise ni $4$ ni $9$.`]],
  k: { q: R`$7$ divise $10n$. Pourquoi $7$ divise-t-il $n$ ?`, o: [R`$7$ et $10$ sont premiers entre eux (Gauss).`, R`$7$ est plus petit que $10$.`, R`$10n$ est pair.`], e: R`L’hypothèse du théorème de Gauss doit toujours être écrite.` } },
{ t: 'Inverse modulo n', min: 8, b: [
  ['def', 'Inverse modulo n', R`Un entier $u$ est un **inverse** de $a$ modulo $n$ si $au\equiv1\ [n]$.`],
  ['th', 'Existence', R`$a$ admet un inverse modulo $n$ si et seulement si $a$ et $n$ sont premiers entre eux.`],
  ['dem', 'C’est Bézout', [
    R`$au\equiv1\ [n]$ signifie qu’il existe un entier $k$ tel que $au-1=kn$, soit $au+n(-k)=1$.`,
    R`D’après le théorème de Bézout, de tels entiers $u$ et $k$ existent si et seulement si $a$ et $n$ sont premiers entre eux.`]],
  ['ex', R`Résoudre $5x\equiv3\ [12]$.`, [
    R`$5\times5=25\equiv1\ [12]$, donc $5$ est un inverse de $5$ modulo $12$.`,
    R`Si $5x\equiv3\ [12]$, alors $25x\equiv15\ [12]$, soit $x\equiv3\ [12]$.`,
    R`Réciproquement, si $x\equiv3\ [12]$, alors $5x\equiv15\equiv3\ [12]$. **Conclusion.** Les solutions sont les entiers $3+12k$, avec $k$ entier relatif.`]],
  ['piege', R`On ne divise pas une congruence par $5$ : on **multiplie** par un inverse de $5$. Et on vérifie la réciproque.`]],
  k: { q: R`Lequel de ces nombres a un inverse modulo $10$ ?`, o: ['$3$', '$4$', '$5$'], e: R`$3$ et $10$ sont premiers entre eux, et $3\times7=21\equiv1\ [10]$.` } },
{ t: 'Équations diophantiennes', min: 10, b: [
  ['p', R`Une équation **diophantienne** se résout dans les entiers. On étudie ici $ax+by=c$, avec $x$ et $y$ dans $\mathbb Z$.`],
  ['th', 'Quand y a-t-il des solutions ?', R`L’équation $ax+by=c$ a des solutions entières si et seulement si $\mathrm{PGCD}(a\,;b)$ divise $c$.`],
  ['meth', 'résoudre ax + by = c', R`**1.** Vérifie que le PGCD divise $c$, puis simplifie.
**2.** Trouve une solution particulière $(x_0\,;y_0)$.
**3.** Soustrais : $a(x-x_0)=b(y_0-y)$.
**4.** Applique le théorème de Gauss.
**5.** Vérifie la réciproque et conclus.`],
  ['ex', R`Résoudre dans $\mathbb Z^2$ l’équation $5x+3y=1$.`, [
    R`$(2\,;-3)$ est une solution particulière : $10-9=1$.`,
    R`$(x\,;y)$ est solution si et seulement si $5x+3y=5\times2+3\times(-3)$, soit $5(x-2)=3(-3-y)$.`,
    R`$3$ divise $5(x-2)$, et $3$ et $5$ sont premiers entre eux. D’après le théorème de Gauss, $3$ divise $x-2$ : il existe un entier $k$ tel que $x=2+3k$. Alors $5\times3k=3(-3-y)$, donc $y=-3-5k$.`,
    R`Réciproquement, $5(2+3k)+3(-3-5k)=1$. **Conclusion.** $S=\{(2+3k\,;-3-5k)\,,\ k\in\mathbb Z\}$.`]],
  ['piege', R`Le même entier $k$ sert pour $x$ et pour $y$. Ne prends pas deux lettres différentes.`]],
  k: { q: R`L’équation $6x+4y=7$ a-t-elle des solutions entières ?`, o: [R`Non, car $2$ ne divise pas $7$.`, R`Oui, une infinité.`, R`Oui, une seule.`], e: R`Le membre de gauche est toujours pair.` } }
],
QUESTIONS: [
['pgc','cal',R`Quel est le PGCD de $24$ et $36$ ?`,['$12$','$6$','$72$','$4$'],R`$36=24+12$ et $24=2\times12$.`],
['pgc','rai',R`Quels nombres sont premiers entre eux ?`,[R`$9$ et $16$`,R`$9$ et $15$`,R`$14$ et $21$`,R`$10$ et $25$`],R`$9=3^2$ et $16=2^4$ n’ont aucun facteur commun.`],
['pgc','cal',R`$a=6a'$ et $b=6b'$, avec $6=\mathrm{PGCD}(a\,;b)$. Que sait-on de $a'$ et $b'$ ?`,[R`Ils sont premiers entre eux.`,R`Ils sont premiers.`,R`Ils sont égaux.`,R`Leur PGCD est $6$.`],R`Sinon, un diviseur commun donnerait un PGCD plus grand que $6$.`],
['alg','cou',R`Dans l’algorithme d’Euclide, quel nombre est le PGCD ?`,[R`Le dernier reste non nul`,R`Le premier reste`,R`Le dernier quotient`,R`Le reste nul`],R`Le reste nul indique seulement que l’on s’arrête.`],
['alg','rai',R`$a=17b+5$, avec $b>5$. À quoi est égal $\mathrm{PGCD}(a\,;b)$ ?`,[R`$\mathrm{PGCD}(b\,;5)$`,R`$5$`,R`$\mathrm{PGCD}(17\,;5)$`,R`$b$`],R`$5$ est le reste de la division de $a$ par $b$.`],
['alg','cal',R`Quel est le PGCD de $105$ et $44$ ?`,['$1$','$11$','$5$','$17$'],R`$105=2\times44+17$, $44=2\times17+10$, $17=10+7$, $10=7+3$, $7=2\times3+1$.`],
['bez','rai',R`$12u+18v=1$ a-t-elle des solutions entières ?`,[R`Non, car le PGCD de $12$ et $18$ est $6$.`,R`Oui, une infinité.`,R`Oui, $u=-1$ et $v=1$.`,R`On ne peut pas savoir.`],R`$12u+18v$ est toujours un multiple de $6$.`],
['bez','rai',R`$au+bv=4$, avec $u$ et $v$ entiers. Que peut-on dire de $\mathrm{PGCD}(a\,;b)$ ?`,[R`Il divise $4$.`,R`Il est égal à $4$.`,R`Il est égal à $1$.`,R`C’est un multiple de $4$.`],R`Il peut valoir $1$, $2$ ou $4$.`],
['bez','cal',R`Quelle égalité prouve que $n$ et $n+1$ sont premiers entre eux ?`,[R`$(n+1)-n=1$`,R`$n(n+1)=n^2+n$`,R`$n+(n+1)=2n+1$`,R`$\dfrac{n+1}n=1+\dfrac1n$`],R`C’est Bézout avec les coefficients $1$ et $-1$.`],
['gau','hyp',R`Quelle hypothèse est indispensable pour déduire de « $a$ divise $bc$ » que $a$ divise $c$ ?`,[R`$a$ et $b$ sont premiers entre eux.`,R`$a$ est premier avec $c$.`,R`$b$ et $c$ sont premiers entre eux.`,R`$b$ est premier.`],R`$a$ ne partage aucun facteur avec $b$, donc tout vient de $c$.`],
['gau','rai',R`$3$ et $8$ divisent $n$. Pourquoi $24$ divise-t-il $n$ ?`,[R`$3$ et $8$ sont premiers entre eux.`,R`$24$ est pair.`,R`$3+8=11$.`,R`Ce n’est pas toujours vrai.`],R`Avec $4$ et $6$, qui ne sont pas premiers entre eux, la conclusion serait fausse : $12$.`],
['gau','cal',R`$5x=11y$ avec $x$ et $y$ entiers. Quelle est la forme de $x$ ?`,[R`$x=11k$`,R`$x=5k$`,R`$x=55k$`,R`$x=k$`],R`$11$ divise $5x$, et $11$ et $5$ sont premiers entre eux.`],
['inv','cal',R`Quel est un inverse de $3$ modulo $11$ ?`,['$4$','$3$','$8$',R`$\dfrac13$`],R`$3\times4=12\equiv1\ [11]$.`],
['inv','rai',R`$6$ a-t-il un inverse modulo $9$ ?`,[R`Non, car leur PGCD est $3$.`,R`Oui, c’est $3$.`,R`Oui, c’est $\dfrac16$.`,R`Oui, c’est $9$.`],R`$6u$ est congru à $0$, $3$ ou $6$ modulo $9$, jamais à $1$.`],
['inv','cal',R`$4$ est un inverse de $2$ modulo $7$. Quelles sont les solutions de $2x\equiv5\ [7]$ ?`,[R`$x\equiv6\ [7]$`,R`$x\equiv\dfrac52\ [7]$`,R`$x\equiv3\ [7]$`,R`$x\equiv5\ [7]$`],R`$x\equiv4\times5=20\equiv6\ [7]$. On vérifie : $2\times6=12\equiv5$.`],
['dio','rai',R`Quelle équation n’a pas de solution entière ?`,[R`$9x+6y=10$`,R`$9x+6y=12$`,R`$7x+5y=10$`,R`$2x+3y=1$`],R`$3$ divise $9x+6y$, mais $3$ ne divise pas $10$.`],
['dio','cal',R`Quel couple est une solution de $7x+4y=1$ ?`,[R`$(-1\,;2)$`,R`$(1\,;-2)$`,R`$(2\,;-3)$`,R`$(0\,;1)$`],R`$-7+8=1$.`],
['dio','rai',R`Les solutions de $7x+4y=1$ sont $(-1+4k\,;\dots)$. Quelle est la seconde coordonnée ?`,[R`$2-7k$`,R`$2+7k$`,R`$2-4k$`,R`$2+4k$`],R`$7\times4k+4\times(-7k)=0$ : les deux termes se compensent.`]
],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Euclide, Bézout, Gauss', min: 35, intro: 'Les quatre questions sont indépendantes.', q: [
  { s: 'alg', q: R`**1.** Déterminer le PGCD de $462$ et $180$ avec l’algorithme d’Euclide. En déduire une forme irréductible de $\dfrac{462}{180}$.`, h: R`$462=180\times2+102$.`, c: [
    R`$462=180\times2+102$ ; $180=102\times1+78$ ; $102=78\times1+24$ ; $78=24\times3+6$ ; $24=6\times4+0$.`,
    R`Le dernier reste non nul est $6$, donc $\mathrm{PGCD}(462\,;180)=6$.`,
    R`**Conclusion.** $\dfrac{462}{180}=\dfrac{77}{30}$, et $77$ et $30$ sont premiers entre eux.`], g: [[3, 'Toutes les divisions sont écrites.', 'cal'], [1, 'Le PGCD est 6.', 'con'], [1, 'La fraction irréductible est justifiée.', 'rai']] },
  { s: 'bez', q: R`**2.** Démontrer que, pour tout entier naturel $n$, $5n+3$ et $3n+2$ sont premiers entre eux.`, h: R`Cherche une combinaison qui fait disparaître $n$.`, c: [
    R`Soit $n$ un entier naturel. $5(3n+2)-3(5n+3)=15n+10-15n-9=1$.`,
    R`D’après le théorème de Bézout, avec les coefficients $5$ et $-3$, **conclusion** : $5n+3$ et $3n+2$ sont premiers entre eux.`], g: [[2, 'La combinaison vaut 1.', 'cal'], [2, 'Le théorème de Bézout est cité.', 'hyp']] },
  { s: 'inv', q: R`**3.** Vérifier que $15$ est un inverse de $7$ modulo $26$, puis résoudre $7x\equiv5\ [26]$.`, h: R`$7\times15=105$.`, c: [
    R`$7\times15=105=26\times4+1$, donc $7\times15\equiv1\ [26]$.`,
    R`Si $7x\equiv5\ [26]$, alors $15\times7x\equiv75\ [26]$, soit $x\equiv75\equiv23\ [26]$, car $75=2\times26+23$.`,
    R`Réciproquement, si $x\equiv23\ [26]$, alors $7x\equiv161\equiv5\ [26]$, car $161=6\times26+5$. **Conclusion.** Les solutions sont les entiers $23+26k$, avec $k\in\mathbb Z$.`], g: [[2, 'L’inverse est vérifié.', 'cal'], [2, 'J’ai multiplié par l’inverse.', 'rai'], [2, 'La réciproque et l’ensemble des solutions sont écrits.', 'con']] },
  { s: 'gau', q: R`**4.** Déterminer les couples d’entiers relatifs $(a\,;b)$ tels que $5a=7b$.`, h: R`$7$ divise $5a$.`, c: [
    R`Soit $(a\,;b)$ une solution. $7$ divise $5a$, et $7$ et $5$ sont premiers entre eux. D’après le théorème de Gauss, $7$ divise $a$ : il existe un entier $k$ tel que $a=7k$.`,
    R`Alors $35k=7b$, donc $b=5k$. Réciproquement, $5\times7k=7\times5k$.`,
    R`**Conclusion.** Les solutions sont les couples $(7k\,;5k)$, avec $k\in\mathbb Z$.`], g: [[2, 'Le théorème de Gauss est cité avec son hypothèse.', 'hyp'], [1, 'b est exprimé avec le même k.', 'cal'], [2, 'La réciproque et la conclusion sont écrites.', 'con']] }] },
{ id: 'bac', niv: 'Type contrôle', t: 'Deux signaux lumineux', min: 55, bac: 1, intro: R`Deux balises émettent des éclairs. La première en émet un à l’instant $5$ s, puis toutes les $17$ s. La seconde en émet un à l’instant $10$ s, puis toutes les $12$ s. On cherche les instants où les deux éclairs sont simultanés.`, q: [
  { s: 'bez', q: R`**A. 1.** Justifier que l’équation $(E_0)$ : $17x-12y=1$ a des solutions dans $\mathbb Z^2$.`, h: R`$17$ et $12$ sont premiers entre eux.`, c: [
    R`$17$ est un nombre premier et ne divise pas $12$, donc $17$ et $12$ sont premiers entre eux.`, R`D’après le théorème de Bézout, il existe deux entiers $u$ et $v$ tels que $17u+12v=1$. **Conclusion.** Le couple $(u\,;-v)$ est solution de $(E_0)$.`], g: [[1.5, 'Bézout est cité avec son hypothèse.', 'hyp']] },
  { s: 'alg', q: R`**A. 2.** À l’aide de l’algorithme d’Euclide, déterminer une solution particulière de $(E_0)$.`, h: R`$17=12+5$, $12=2\times5+2$, $5=2\times2+1$.`, c: [
    R`$17=12\times1+5$ ; $12=5\times2+2$ ; $5=2\times2+1$.`,
    R`On remonte : $1=5-2\times2=5-2(12-2\times5)=5\times5-2\times12=5(17-12)-2\times12=5\times17-7\times12$.`,
    R`**Conclusion.** $(5\,;7)$ est une solution : $85-84=1$.`], g: [[1, 'L’algorithme est posé.', 'cal'], [2, 'La remontée donne (5 ; 7), vérifié.', 'rai']] },
  { s: 'dio', q: R`**A. 3.** Résoudre $(E_0)$ dans $\mathbb Z^2$.`, h: R`Soustrais l’égalité obtenue avec $(5\,;7)$.`, c: [
    R`$(x\,;y)$ est solution si et seulement si $17x-12y=17\times5-12\times7$, soit $17(x-5)=12(y-7)$.`,
    R`$12$ divise $17(x-5)$, et $12$ et $17$ sont premiers entre eux. D’après le théorème de Gauss, $12$ divise $x-5$ : il existe $k\in\mathbb Z$ tel que $x=5+12k$. Alors $17\times12k=12(y-7)$, donc $y=7+17k$.`,
    R`Réciproquement, $17(5+12k)-12(7+17k)=85-84=1$. **Conclusion.** $S=\{(5+12k\,;7+17k)\,,\ k\in\mathbb Z\}$.`], g: [[1, 'La soustraction est écrite.', 'cal'], [2, 'Gauss est cité avec son hypothèse.', 'hyp'], [1, 'y est exprimé avec le même k.', 'cal'], [1, 'La réciproque et l’ensemble des solutions sont écrits.', 'con']] },
  { s: 'dio', q: R`**B. 1.** Montrer que chercher un éclair simultané revient à résoudre l’équation $(E_1)$ : $17x-12y=5$, avec $x$ et $y$ entiers naturels.`, h: R`Écris les instants des éclairs de chaque balise.`, c: [
    R`Les éclairs de la première balise ont lieu aux instants $5+17x$, ceux de la seconde aux instants $10+12y$, avec $x$ et $y$ entiers naturels.`,
    R`Ils sont simultanés si et seulement si $5+17x=10+12y$. **Conclusion.** Cela équivaut à $17x-12y=5$.`], g: [[1, 'Les deux familles d’instants sont écrites.', 'rai'], [1, 'L’équation est obtenue.', 'con']] },
  { s: 'dio', q: R`**B. 2.** Vérifier que $(1\,;1)$ est solution de $(E_1)$, puis résoudre $(E_1)$ dans $\mathbb N^2$.`, h: R`Même méthode qu’en A. 3.`, c: [
    R`$17-12=5$, donc $(1\,;1)$ est solution. $(x\,;y)$ est solution si et seulement si $17(x-1)=12(y-1)$.`,
    R`$12$ divise $17(x-1)$, et $12$ et $17$ sont premiers entre eux. D’après le théorème de Gauss, il existe un entier $k$ tel que $x=1+12k$, puis $y=1+17k$. Réciproquement, ces couples conviennent.`,
    R`$x$ et $y$ sont des entiers naturels si et seulement si $k\geqslant0$. **Conclusion.** Les solutions sont les couples $(1+12k\,;1+17k)$, avec $k\in\mathbb N$.`], g: [[1, 'La solution (1 ; 1) est vérifiée.', 'cal'], [2, 'Gauss et la réciproque sont écrits.', 'rai'], [1, 'La condition k ⩾ 0 est justifiée.', 'hyp']] },
  { s: 'dio', q: R`**B. 3.** Quels sont les instants des éclairs simultanés pendant les $1\,000$ premières secondes ?`, h: R`$t=5+17(1+12k)$.`, c: [
    R`Pour tout entier naturel $k$, l’instant est $t=5+17(1+12k)=22+204k$.`,
    R`$22+204k\leqslant1\,000$ équivaut à $k\leqslant\dfrac{978}{204}\approx4{,}8$, donc $k\in\{0\,;1\,;2\,;3\,;4\}$.`,
    R`**Conclusion.** Il y a cinq éclairs simultanés, aux instants $22$, $226$, $430$, $634$ et $838$ secondes.`], g: [[1, 't = 22 + 204k.', 'cal'], [1.5, 'Les cinq instants sont donnés avec leur unité.', 'con']] },
  { s: 'inv', q: R`**C.** Déduire de la partie A un inverse de $17$ modulo $12$, puis le reste de $5\times17^{2}$ dans la division par $12$.`, h: R`$17\times5-12\times7=1$.`, c: [
    R`$17\times5=1+12\times7$, donc $17\times5\equiv1\ [12]$ : $5$ est un inverse de $17$ modulo $12$.`,
    R`$5\times17^2=(5\times17)\times17\equiv17\equiv5\ [12]$, et $0\leqslant5<12$. **Conclusion.** Le reste est $5$.`], g: [[1, 'L’inverse est 5.', 'rai'], [1, 'Le reste est 5.', 'cal']] }] }
]
};
