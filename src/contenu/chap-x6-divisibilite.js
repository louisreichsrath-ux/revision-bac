// Chapitre de maths expertes « Divisibilité, division euclidienne et congruences »
Object.assign(SRC, {
  proga: ['Programme officiel de maths expertes, partie « Arithmétique »', PROGRAMMES.x.src],
  ari: ['Yvan Monka, « Divisibilité et congruences »', 'https://www.maths-et-tiques.fr/telech/20ArithTE1.pdf']
});
CH.x6 = {
slug: 'divisibilite', court: 'la divisibilité et les congruences', sur: 'sur la divisibilité', titre: 'Divisibilité et congruences', debut: 'Commence l’arithmétique : la divisibilité', src: ['proga', 'ari'], ess: 3,
note: 'PGCD, Bézout, Gauss et nombres premiers viendront dans les deux chapitres suivants.',
act: { pk: 0 },
ACT: {
  horloge() {
    const k = act.pk; let r = 1; const vus = [1]; for (let i = 0; i < k; i++) { r = r * 3 % 7; vus.push(r); }
    const P = n => [165 + 74 * Math.sin(2 * Math.PI * n / 7), 100 - 74 * Math.cos(2 * Math.PI * n / 7)]; let l = ''; for (let i = 1; i < vus.length; i++) { const a = P(vus[i - 1]), b = P(vus[i]); l += `<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="var(--clair)" stroke-width="2"/>`; }
    return `<h3>Multiplie par 3, modulo 7</h3><svg viewBox="0 0 330 200" role="img" aria-label="3 puissance ${k} a pour reste ${r} modulo 7">${l}${[0, 1, 2, 3, 4, 5, 6].map(n => { const [x, y] = P(n), o = n === r; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${o ? 'var(--bleu)' : 'var(--carte)'}" stroke="var(--bleu)" stroke-width="2"/><text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="middle" style="font-size:15px;font-weight:600${o ? ';fill:var(--carte)' : ''}">${n}</text>`; }).join('')}</svg><p>${T(`$3^{${k}}\\equiv${r}\\ [7]$`)}. ${k < 6 ? 'Le reste 0 n’est jamais atteint.' : 'On est revenu à 1 : les restes recommencent toutes les 6 étapes.'}</p><div class="rang">${k < 12 ? bt('pasact', 'Multiplier par 3', 'horloge,pk,1') : ''}${k ? bt('pasact', 'Recommencer', 'horloge,pk,=0', 'b2') : ''}</div>`;
  }
},
COMP: {
  div: ['Définition de la divisibilité', 1, 'Écris « il existe un entier k tel que b = ka » avant tout calcul.'],
  comb: ['Combinaison linéaire', 1, 'Cherche une combinaison qui fait disparaître n, puis liste les diviseurs du nombre restant.'],
  euc: ['Division euclidienne', 2, 'Vérifie toujours les deux conditions : l’égalité et 0 ⩽ r < b.'],
  cong: ['Calculer avec des congruences', 3, 'Remplace chaque nombre par son reste avant de multiplier.'],
  pui: ['Reste d’une puissance', 4, 'Cherche la première puissance congrue à 1, puis divise l’exposant.'],
  cas: ['Disjonction des cas', 5, 'Dresse le tableau complet des restes, de 0 à n − 1.']
},
LECONS: [
{ t: 'Diviser dans ℤ', min: 8, b: [
  ['def', 'Divisibilité', R`Soit $a$ et $b$ deux entiers relatifs. On dit que $a$ **divise** $b$ s’il existe un entier relatif $k$ tel que $b=ka$. On note $a\mid b$. On dit aussi que $b$ est un **multiple** de $a$.`],
  ['p', R`Les diviseurs vont par paires de signes opposés. Les diviseurs de $6$ dans $\mathbb Z$ sont $-6$, $-3$, $-2$, $-1$, $1$, $2$, $3$ et $6$.`],
  ['th', 'Combinaison linéaire', R`Soit $a$, $b$ et $c$ trois entiers relatifs. Si $a$ divise $b$ et si $a$ divise $c$, alors, pour tous entiers relatifs $u$ et $v$, $a$ divise $ub+vc$.`],
  ['dem', 'Pourquoi ?', [
    R`$a$ divise $b$ et $c$, donc il existe deux entiers relatifs $k$ et $k'$ tels que $b=ka$ et $c=k'a$.`,
    R`Soit $u$ et $v$ deux entiers relatifs. $ub+vc=uka+vk'a=(uk+vk')a$, et $uk+vk'$ est un entier relatif.`,
    R`**Conclusion.** $a$ divise $ub+vc$.`]],
  ['ex', R`Déterminer les entiers relatifs $n$ tels que $n-2$ divise $n+5$.`, [
    R`Soit $n$ un entier relatif tel que $n-2$ divise $n+5$. Comme $n-2$ divise aussi $n-2$, il divise la différence $(n+5)-(n-2)=7$.`,
    R`Les diviseurs de $7$ dans $\mathbb Z$ sont $-7$, $-1$, $1$ et $7$. Donc $n\in\{-5\,;1\,;3\,;9\}$.`,
    R`**Réciproquement**, si $n-2$ divise $7$, alors $n-2$ divise $7+(n-2)=n+5$. Les quatre valeurs conviennent.`,
    R`**Conclusion.** Les entiers cherchés sont $-5$, $1$, $3$ et $9$.`]],
  ['piege', R`N’oublie ni les diviseurs **négatifs**, ni la **réciproque**. La première partie donne seulement des candidats.`]],
  k: { q: R`$n+1$ divise $n+1$ et $2n+7$. Que divise-t-il forcément ?`, o: ['$5$', '$6$', '$7$'], e: R`$(2n+7)-2(n+1)=5$. Cette combinaison fait disparaître $n$.` } },

{ t: 'La division euclidienne', min: 8, b: [
  ['th', 'Division euclidienne', R`Soit $a$ un entier relatif et $b$ un entier naturel **non nul**. Il existe un unique couple d’entiers $(q\,;r)$ tel que $a=bq+r$ **et** $0\leqslant r<b$.
$q$ est le **quotient** et $r$ est le **reste**.`],
  ['ex', R`Effectuer la division euclidienne de $-47$ par $6$.`, [
    R`On cherche le multiple de $6$ juste en dessous de $-47$ : $6\times(-8)=-48$.`,
    R`$-47=6\times(-8)+1$ et $0\leqslant1<6$.`,
    R`**Conclusion.** Le quotient est $-8$ et le reste est $1$.`]],
  ['piege', R`Le reste n’est **jamais négatif**. $-47=6\times(-7)-5$ est une égalité vraie, mais ce n’est pas la division euclidienne.`],
  ['th', 'Conséquence', R`Soit $b$ un entier naturel non nul. Tout entier relatif s’écrit sous une et une seule des formes $bq$, $bq+1$, …, $bq+(b-1)$, avec $q$ entier relatif. Par exemple, tout entier est de la forme $3q$, $3q+1$ ou $3q+2$.`],
  ['p', 'En Python, `a // b` donne le quotient et `a % b` donne le reste, y compris quand a est négatif et b strictement positif.']],
  k: { q: R`$125=11\times10+15$. Quel est le reste de la division euclidienne de $125$ par $11$ ?`, o: ['$4$', '$15$', '$10$'], e: R`$15$ n’est pas strictement inférieur à $11$. On écrit $125=11\times11+4$, avec $0\leqslant4<11$.` } },

{ t: 'Les congruences', min: 10, b: [
  ['def', 'Congruence modulo n', R`Soit $n$ un entier naturel non nul, $a$ et $b$ deux entiers relatifs. On dit que $a$ est **congru** à $b$ modulo $n$ si $n$ divise $a-b$. On note $a\equiv b\ [n]$.
Cela revient à dire que $a$ et $b$ ont le **même reste** dans la division euclidienne par $n$.`],
  ['th', 'Compatibilité avec les opérations', R`Si $a\equiv b\ [n]$ et $c\equiv d\ [n]$, alors :
• $a+c\equiv b+d\ [n]$ et $a-c\equiv b-d\ [n]$ ;
• $ac\equiv bd\ [n]$ ;
• pour tout entier naturel $p$, $a^p\equiv b^p\ [n]$.`],
  ['dem', 'Démonstration pour le produit', [
    R`$n$ divise $a-b$ et $c-d$. Or $ac-bd=ac-bc+bc-bd=c(a-b)+b(c-d)$.`,
    R`C’est une combinaison linéaire de $a-b$ et de $c-d$, donc $n$ divise $ac-bd$.`,
    R`**Conclusion.** $ac\equiv bd\ [n]$.`]],
  ['th', 'Congruence et reste', R`$r$ est le reste de la division euclidienne de $a$ par $n$ si et seulement si $a\equiv r\ [n]$ **et** $0\leqslant r<n$.`],
  ['ex', R`Déterminer le reste de la division euclidienne de $2026\times347$ par $9$.`, [
    R`$2026=9\times225+1$, donc $2026\equiv1\ [9]$. $347=9\times38+5$, donc $347\equiv5\ [9]$.`,
    R`Par produit, $2026\times347\equiv1\times5\ [9]$, c’est-à-dire $2026\times347\equiv5\ [9]$. Or $0\leqslant5<9$.`,
    R`**Conclusion.** Le reste est $5$.`]],
  ['piege', R`On ne **divise pas** une congruence. $2\times1\equiv2\times4\ [6]$, car $8-2=6$, mais $1$ n’est pas congru à $4$ modulo $6$.`]],
  k: { q: R`$a\equiv17\ [5]$. Quel est le reste de la division euclidienne de $a$ par $5$ ?`, o: ['$2$', '$17$', '$3$'], e: R`$17\equiv2\ [5]$, donc $a\equiv2\ [5]$, et $0\leqslant2<5$. Le nombre $17$ n’est pas un reste, car il est plus grand que $5$.` } },

{ t: 'Le reste d’une grande puissance', min: 8, b: [
  ['meth', 'Trouver le reste de aᵏ modulo n', R`**1.** Remplace $a$ par son reste modulo $n$.
**2.** Calcule les premières puissances jusqu’à obtenir $1$ (ou $-1$) : $a^p\equiv1\ [n]$.
**3.** Divise l’exposant par $p$ : $k=pq+r$.
**4.** Alors $a^k=\left(a^p\right)^q\times a^r\equiv a^r\ [n]$.`],
  ['act', 'horloge'],
  ['ex', R`Déterminer le reste de la division euclidienne de $2^{100}$ par $7$.`, [
    R`$2^3=8$, donc $2^3\equiv1\ [7]$.`,
    R`Or $100=3\times33+1$, donc $2^{100}=\left(2^3\right)^{33}\times2$. Par compatibilité avec les puissances et le produit, $2^{100}\equiv1^{33}\times2\ [7]$, donc $2^{100}\equiv2\ [7]$.`,
    R`Comme $0\leqslant2<7$, **conclusion** : le reste est $2$.`]],
  ['p', R`**Astuce.** $-1$ est aussi très pratique. Par exemple, $10\equiv-1\ [11]$, donc $10^k\equiv(-1)^k\ [11]$ : le reste vaut $1$ si $k$ est pair et $10$ si $k$ est impair.`],
  ['piege', R`Il n’existe pas toujours de puissance congrue à $1$. Modulo $6$, les puissances de $2$ valent $2$, $4$, $2$, $4$… : on cherche alors directement la répétition.`]],
  k: { q: R`$5^2\equiv1\ [8]$. À quoi est congru $5^{41}$ modulo $8$ ?`, o: ['$5$', '$1$', '$0$'], e: R`$41=2\times20+1$, donc $5^{41}=\left(5^2\right)^{20}\times5\equiv5\ [8]$.` } },

{ t: 'Raisonner par disjonction des cas', min: 9, b: [
  ['p', R`Modulo $n$, il n’y a que $n$ restes possibles. Pour démontrer une propriété **pour tout entier**, il suffit de traiter chaque reste : c’est un tableau de congruences.`],
  ['ex', R`Démontrer que, pour tout entier relatif $n$, $n(n^2+5)$ est divisible par $3$.`, [
    R`Soit $n$ un entier relatif. Il est congru à $0$, $1$ ou $2$ modulo $3$.`,
    R`Si $n\equiv0\ [3]$, alors $n(n^2+5)\equiv0\ [3]$.`,
    R`Si $n\equiv1\ [3]$, alors $n^2+5\equiv6\equiv0\ [3]$, donc $n(n^2+5)\equiv0\ [3]$.`,
    R`Si $n\equiv2\ [3]$, alors $n^2+5\equiv9\equiv0\ [3]$, donc $n(n^2+5)\equiv0\ [3]$.`,
    R`**Conclusion.** Dans tous les cas, $3$ divise $n(n^2+5)$.`]],
  ['ex', R`Démontrer le critère de divisibilité par $9$ pour un entier à trois chiffres $N=100a+10b+c$.`, [
    R`$10\equiv1\ [9]$ et $100=10^2\equiv1\ [9]$.`,
    R`Donc $N\equiv a+b+c\ [9]$ : $N$ et la somme de ses chiffres ont le même reste modulo $9$.`,
    R`**Conclusion.** $N$ est divisible par $9$ si et seulement si $a+b+c$ est divisible par $9$.`]],
  ['meth', 'Résoudre ax ≡ b [n] avec un tableau', R`Quand $n$ est petit, calcule le reste de $ax$ pour $x$ congru à $0$, $1$, …, $n-1$. Lis les restes qui conviennent, puis écris les solutions : $x=x_0+kn$, avec $k$ entier relatif.`],
  ['piege', R`Le tableau doit contenir **tous** les restes. Vérifier la propriété pour quelques valeurs de $n$ ne démontre rien.`]],
  k: { q: R`Pour démontrer une propriété sur $n$ modulo $5$, combien de cas faut-il traiter ?`, o: ['$5$', '$4$', R`Une infinité`], e: R`Les restes possibles sont $0$, $1$, $2$, $3$ et $4$ : cinq cas. On peut aussi utiliser $-2$, $-1$, $0$, $1$ et $2$, plus simples à élever au carré.` } }
],
QUESTIONS: [
['div','cou',R`Que signifie « $a$ divise $b$ » dans $\mathbb Z$ ?`,[R`Il existe un entier relatif $k$ tel que $b=ka$.`,R`Il existe un entier relatif $k$ tel que $a=kb$.`,R`$\dfrac ab$ est un entier.`,R`$a$ est plus petit que $b$.`],R`$b$ est un multiple de $a$ : c’est $\dfrac ba$ qui est entier (si $a\neq0$), pas $\dfrac ab$.`],
['div','cal',R`Combien $10$ a-t-il de diviseurs dans $\mathbb Z$ ?`,['$8$','$4$','$2$','$10$'],R`$1$, $2$, $5$, $10$ et leurs opposés.`],
['div','rai',R`$a$ divise $b$ et $b$ divise $c$. Que peut-on conclure ?`,[R`$a$ divise $c$.`,R`$c$ divise $a$.`,R`$a=c$`,R`Rien.`],R`$b=ka$ et $c=k'b$, donc $c=k'ka$, avec $k'k$ entier.`],
['div','rai',R`$n$ est un entier relatif. Pourquoi $n(n+1)$ est-il pair ?`,[R`L’un des deux entiers consécutifs $n$ et $n+1$ est pair.`,R`Parce que $n$ est pair.`,R`Parce que $n^2+n$ est un carré.`,R`Il n’est pas toujours pair.`],R`Si $n$ est pair, le produit est pair. Si $n$ est impair, $n+1$ est pair, donc le produit aussi.`],

['comb','rai',R`$n+3$ divise $3n+4$. Que divise $n+3$ ?`,['$5$','$13$','$4$','$1$'],R`$3(n+3)-(3n+4)=9-4=5$.`],
['comb','cal',R`Quels sont les entiers relatifs $n$ tels que $n$ divise $n+3$ ?`,[R`$-3$, $-1$, $1$ et $3$`,R`$1$ et $3$`,R`$3$`,R`$-3$, $-1$, $0$, $1$ et $3$`],R`$n$ divise $(n+3)-n=3$. Les diviseurs de $3$ dans $\mathbb Z$ sont $\pm1$ et $\pm3$, et ils conviennent tous.`],
['comb','hyp',R`On a montré : « si $n-1$ divise $n+4$, alors $n-1$ divise $5$ ». Que reste-t-il à faire ?`,[R`Lister les diviseurs de $5$, puis vérifier la réciproque.`,R`Rien, c’est terminé.`,R`Calculer $n+4$ pour $n=5$.`,R`Montrer que $5$ est premier.`],R`L’implication donne des candidats. Il faut vérifier que chacun convient.`],
['comb','rai',R`Un entier $d$ divise $2n+1$ et $3n+5$. Quel nombre $d$ divise-t-il aussi ?`,['$7$','$13$','$4$','$6$'],R`$2(3n+5)-3(2n+1)=10-3=7$.`],

['euc','cal',R`Quel est le reste de la division euclidienne de $-20$ par $7$ ?`,['$1$','$-6$','$6$','$-1$'],R`$-20=7\times(-3)+1$ et $0\leqslant1<7$.`],
['euc','cou',R`Quelle condition doit vérifier le reste $r$ dans la division de $a$ par $b$ ($b>0$) ?`,[R`$0\leqslant r<b$`,R`$0<r\leqslant b$`,R`$0\leqslant r\leqslant b$`,R`$r<q$`],R`Le reste peut être nul, mais il est strictement inférieur au diviseur.`],
['euc','cal',R`$a=12q+7$, avec $q$ entier. Quel est le reste de la division euclidienne de $a$ par $4$ ?`,['$3$','$7$','$1$','$0$'],R`$a=4\times3q+4+3=4(3q+1)+3$ et $0\leqslant3<4$.`],
['euc','rai',R`$a$ a pour reste $5$ dans la division par $8$. Quel est le reste de $a+6$ ?`,['$3$','$11$','$5$','$6$'],R`$a=8q+5$, donc $a+6=8q+11=8(q+1)+3$.`],

['cong','cou',R`$a\equiv b\ [n]$ signifie que…`,[R`$n$ divise $a-b$.`,R`$a-b$ divise $n$.`,R`$n$ divise $a+b$.`,R`$a$ est le reste de $b$ modulo $n$.`],R`C’est la définition. Cela équivaut à dire que $a$ et $b$ ont le même reste dans la division par $n$.`],
['cong','cal',R`Quel est le reste de $38\times53$ dans la division par $5$ ?`,['$4$','$2$','$1$','$3$'],R`$38\equiv3$ et $53\equiv3\ [5]$. Le produit est congru à $9$, donc à $4$.`],
['cong','rai',R`$2x\equiv4\ [6]$. Que peut-on conclure ?`,[R`$x\equiv2\ [6]$ ou $x\equiv5\ [6]$`,R`$x\equiv2\ [6]$ seulement`,R`$x=2$`,R`$x\equiv4\ [6]$`],R`On ne divise pas une congruence. Avec un tableau : $x=2$ donne $4$ et $x=5$ donne $10\equiv4$.`],
['cong','cal',R`$x\equiv3\ [7]$. À quoi est congru $x^2-2x$ modulo $7$ ?`,['$3$','$9$','$2$','$0$'],R`$x^2-2x\equiv9-6\ [7]$, donc $x^2-2x\equiv3\ [7]$.`],

['pui','cal',R`$3^4\equiv1\ [10]$. Quel est le chiffre des unités de $3^{50}$ ?`,['$9$','$1$','$3$','$7$'],R`$50=4\times12+2$, donc $3^{50}\equiv3^2\equiv9\ [10]$.`],
['pui','cal',R`Quel est le reste de $6^{2027}$ dans la division par $5$ ?`,['$1$','$6$','$0$','$2$'],R`$6\equiv1\ [5]$, donc $6^{2027}\equiv1\ [5]$.`],
['pui','cal',R`Quel est le reste de $8^{15}$ dans la division par $9$ ?`,['$8$','$1$','$0$','$-1$'],R`$8\equiv-1\ [9]$, donc $8^{15}\equiv(-1)^{15}\equiv-1\equiv8\ [9]$. Le reste est positif : $8$.`],
['pui','rai',R`$a^5\equiv1\ [n]$. À quoi est congru $a^{5k+2}$, pour tout entier naturel $k$ ?`,[R`$a^2$`,'$1$',R`$2a$`,R`$a^{k+2}$`],R`$a^{5k+2}=\left(a^5\right)^k\times a^2\equiv1\times a^2\ [n]$.`],

['cas','cal',R`Quels sont les restes possibles de $n^2$ modulo $4$ ?`,[R`$0$ et $1$`,R`$0$, $1$, $2$ et $3$`,R`$0$ et $2$`,R`$1$ et $3$`],R`$0^2\equiv0$, $1^2\equiv1$, $2^2=4\equiv0$ et $3^2=9\equiv1$.`],
['cas','rai',R`Un entier dont le chiffre des unités est $7$ peut-il être un carré ?`,[R`Non : modulo $10$, un carré est congru à $0$, $1$, $4$, $5$, $6$ ou $9$.`,R`Oui, par exemple $17$.`,R`Oui, mais seulement s’il est assez grand.`,R`Non, car $7$ est premier.`],R`On calcule les carrés des dix restes : $0$, $1$, $4$, $9$, $6$, $5$, $6$, $9$, $4$, $1$. Le $7$ n’apparaît pas.`],
['cas','cal',R`Quelles sont les solutions de $3x\equiv1\ [5]$ ?`,[R`$x=2+5k$, avec $k$ entier relatif`,R`$x=2$`,R`$x=\dfrac13$`,R`$x=1+5k$, avec $k$ entier relatif`],R`Le tableau des restes de $3x$ donne $0$, $3$, $1$, $4$, $2$ : seul $x\equiv2\ [5]$ convient.`],
['cas','hyp',R`On a vérifié que $n^2+n+1$ n’est pas divisible par $5$ pour $n=0$, $1$, $2$, $3$ et $4$. Peut-on conclure pour tout entier ?`,[R`Oui, car tout entier est congru à l’un de ces cinq nombres modulo $5$.`,R`Non, il faudrait vérifier tous les entiers.`,R`Oui, car cinq exemples suffisent toujours.`,R`Non, il manque $n=5$.`],R`$0$, $1$, $2$, $3$ et $4$ représentent tous les restes modulo $5$. C’est la compatibilité des congruences qui permet de conclure : il faut l’écrire.`]
],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Diviser, calculer un reste, traiter les cas', min: 25, intro: 'Les trois questions sont indépendantes.', q: [
  { s: 'comb', q: R`**1.** Déterminer les entiers relatifs $n$ tels que $n+3$ divise $2n+13$.`, h: R`$2n+13=2(n+3)+7$.`, c: [
    R`Soit $n$ un entier relatif tel que $n+3$ divise $2n+13$. Comme $n+3$ divise $n+3$, il divise $(2n+13)-2(n+3)=7$.`,
    R`Les diviseurs de $7$ dans $\mathbb Z$ sont $-7$, $-1$, $1$ et $7$, donc $n\in\{-10\,;-4\,;-2\,;4\}$.`,
    R`Réciproquement, si $n+3$ divise $7$, alors $n+3$ divise $2(n+3)+7=2n+13$. **Conclusion.** Les entiers cherchés sont $-10$, $-4$, $-2$ et $4$.`], g: [[2, 'J’ai utilisé une combinaison linéaire pour obtenir 7.', 'rai'], [2, 'J’ai pensé aux diviseurs négatifs.', 'hyp'], [1, 'Les quatre valeurs sont justes.', 'cal'], [2, 'J’ai vérifié la réciproque et conclu.', 'con']] },
  { s: 'pui', q: R`**2.** Déterminer le reste de la division euclidienne de $38^{50}$ par $7$.`, h: R`$38\equiv3\ [7]$ et $3^6\equiv1\ [7]$.`, c: [
    R`$38=7\times5+3$, donc $38\equiv3\ [7]$ et $38^{50}\equiv3^{50}\ [7]$.`,
    R`$3^2=9\equiv2\ [7]$, donc $3^6=\left(3^2\right)^3\equiv2^3\equiv1\ [7]$. Or $50=6\times8+2$, donc $3^{50}=\left(3^6\right)^8\times3^2\equiv3^2\equiv2\ [7]$.`,
    R`Comme $0\leqslant2<7$, **conclusion** : le reste est $2$.`], g: [[2, 'J’ai remplacé 38 par 3 modulo 7.', 'rai'], [2, 'J’ai trouvé une puissance congrue à 1.', 'cal'], [1, 'J’ai divisé l’exposant par 6.', 'cal'], [1, 'J’ai précisé 0 ⩽ 2 < 7 avant de conclure.', 'hyp']] },
  { s: 'cas', q: R`**3.** Démontrer que, pour tout entier relatif $n$, $n^5-n$ est divisible par $5$.`, h: R`Cinq cas. Utilise $-2$, $-1$, $0$, $1$ et $2$.`, c: [
    R`Soit $n$ un entier relatif. Il est congru à $0$, $1$, $2$, $-2$ ou $-1$ modulo $5$. On écrit $n^5-n=n(n^4-1)$.`,
    R`Si $n\equiv0\ [5]$, alors $n(n^4-1)\equiv0\ [5]$.`,
    R`Si $n\equiv1$ ou $n\equiv-1\ [5]$, alors $n^4\equiv1\ [5]$, donc $n^4-1\equiv0\ [5]$.`,
    R`Si $n\equiv2$ ou $n\equiv-2\ [5]$, alors $n^4\equiv16\equiv1\ [5]$, donc $n^4-1\equiv0\ [5]$.`,
    R`**Conclusion.** Dans tous les cas, $n^5-n\equiv0\ [5]$ : $5$ divise $n^5-n$.`], g: [[2, 'J’ai annoncé les cinq restes possibles.', 'hyp'], [3, 'Chaque cas est traité sans erreur.', 'cal'], [2, 'J’ai conclu pour tout entier relatif n.', 'con']] }] },

{ id: 'controle', niv: 'Type contrôle', t: 'Puissances de 4 et code-barres', min: 50, bac: 1, intro: R`Les parties A et B sont indépendantes.
**Partie B.** Un code-barres EAN-13 est formé de $13$ chiffres $c_1$, $c_2$, …, $c_{13}$. Il est valide si $S=(c_1+c_3+\dots+c_{13})+3(c_2+c_4+\dots+c_{12})$ est divisible par $10$.`, q: [
  { s: 'pui', q: R`**A. 1.** Déterminer, selon les valeurs de l’entier naturel $n$, le reste de la division euclidienne de $4^n$ par $9$.`, h: R`Calcule $4^3$ modulo $9$.`, c: [
    R`$4^0=1$, $4^1=4$, $4^2=16\equiv7\ [9]$ et $4^3\equiv7\times4\equiv28\equiv1\ [9]$.`,
    R`Soit $n$ un entier naturel. On écrit $n=3k+r$ avec $r\in\{0\,;1\,;2\}$. Alors $4^n=\left(4^3\right)^k\times4^r\equiv4^r\ [9]$.`,
    R`**Conclusion.** Le reste est $1$ si $n=3k$, $4$ si $n=3k+1$ et $7$ si $n=3k+2$, avec $k$ entier naturel.`], g: [[1.5, 'J’ai montré que 4³ ≡ 1 [9].', 'cal'], [1.5, 'J’ai écrit n = 3k + r et utilisé les puissances.', 'rai'], [1, 'Les trois restes sont donnés.', 'con']] },
  { s: 'pui', q: R`**A. 2.** En déduire le reste de la division euclidienne de $2026^{2026}$ par $9$, puis celui de $4^{2026}$ par $9$.`, h: R`$2026\equiv1\ [9]$ et $2026=3\times675+1$.`, c: [
    R`$2026=9\times225+1$, donc $2026\equiv1\ [9]$ et $2026^{2026}\equiv1\ [9]$. Le reste est $1$.`,
    R`$2026=3\times675+1$, donc, d’après A. 1, le reste de $4^{2026}$ est $4$.`,
    R`**Conclusion.** Les restes sont $1$ et $4$.`], g: [[1, '2026 ≡ 1 [9], donc le premier reste est 1.', 'cal'], [1, '2026 = 3 × 675 + 1, donc le second reste est 4.', 'cal']] },
  { s: 'div', q: R`**A. 3.** Démontrer par récurrence que, pour tout entier naturel $n$, $9$ divise $4^n+6n-1$.`, h: R`Calcule $4^{n+1}+6(n+1)-1-4\left(4^n+6n-1\right)$.`, c: [
    R`Pour tout entier naturel $n$, on note $P(n)$ : « $9$ divise $4^n+6n-1$ ».`,
    R`**Initialisation.** $4^0+0-1=0$ et $9$ divise $0$, donc $P(0)$ est vraie.`,
    R`**Hérédité.** Soit $n$ un entier naturel tel que $P(n)$ soit vraie. $4^{n+1}+6(n+1)-1=4\left(4^n+6n-1\right)-24n+4+6n+5=4\left(4^n+6n-1\right)+9(1-2n)$.`,
    R`$9$ divise $4^n+6n-1$ et $9$ divise $9(1-2n)$, donc $9$ divise leur combinaison linéaire. Donc $P(n+1)$ est vraie.`,
    R`**Conclusion.** Par récurrence, pour tout entier naturel $n$, $9$ divise $4^n+6n-1$.`], g: [[1, 'P(n) est énoncée et P(0) vérifiée.', 'rai'], [2, 'J’ai fait apparaître 4ⁿ + 6n − 1 et un multiple de 9.', 'cal'], [1, 'J’ai justifié par une combinaison linéaire.', 'rai'], [1, 'J’ai écrit la conclusion de la récurrence.', 'con']] },
  { s: 'cong', q: R`**B. 1.** Un code commence par $4\,006\,381\,333\,93$, dans cet ordre, puis se termine par un chiffre $c_{13}$ effacé. Déterminer $c_{13}$.`, h: R`Calcule $S$ en fonction de $c_{13}$, puis raisonne modulo $10$.`, c: [
    R`Les chiffres sont $4$, $0$, $0$, $6$, $3$, $8$, $1$, $3$, $3$, $3$, $9$, $3$, puis $c_{13}$.`,
    R`Rangs impairs, sans $c_{13}$ : $4+0+3+1+3+9=20$. Rangs pairs : $0+6+8+3+3+3=23$. Donc $S=20+c_{13}+3\times23=89+c_{13}$.`,
    R`Le code est valide si $89+c_{13}\equiv0\ [10]$, donc $c_{13}\equiv-89\equiv1\ [10]$. Comme $0\leqslant c_{13}\leqslant9$, $c_{13}=1$. **Conclusion.** Le chiffre effacé est $1$.`], g: [[1.5, 'La somme 89 + c₁₃ est juste.', 'cal'], [1.5, 'J’ai conclu avec 0 ⩽ c₁₃ ⩽ 9.', 'hyp']] },
  { s: 'cas', q: R`**B. 2.** On remplace par erreur un seul chiffre d’un code valide. Montrer que le code obtenu n’est pas valide.`, h: R`Si le chiffre change de $d$, avec $1\leqslant|d|\leqslant9$, $S$ change de $d$ ou de $3d$.`, c: [
    R`Soit $d$ la différence entre le nouveau chiffre et l’ancien. $d$ est un entier et $1\leqslant|d|\leqslant9$. La somme augmente de $d$ (rang impair) ou de $3d$ (rang pair). Comme $S\equiv0\ [10]$, la nouvelle somme est congrue à $d$ ou à $3d$ modulo $10$.`,
    R`**Rang impair.** $1\leqslant|d|\leqslant9$, donc $10$ ne divise pas $d$.`,
    R`**Rang pair.** Si $10$ divisait $3d$, il diviserait $7\times3d=21d$, donc aussi $21d-20d=d$, ce qui est impossible.`,
    R`**Conclusion.** Dans les deux cas, la nouvelle somme n’est pas divisible par $10$ : l’erreur est détectée.`], g: [[2, 'J’ai traduit l’erreur par d ou 3d, avec 1 ⩽ |d| ⩽ 9.', 'rai'], [1, 'Le cas du rang impair est justifié.', 'rai'], [2, 'J’ai démontré que 10 ne divise pas 3d.', 'rai'], [1, 'J’ai conclu dans les deux cas.', 'con']] }] },

{ id: 'plus16', niv: 'Pour viser plus de 16', t: 'Des carrés et des impossibilités', min: 45, intro: 'Les congruences permettent de démontrer qu’une équation n’a aucune solution entière.', q: [
  { s: 'cas', q: R`**1.** Montrer qu’un entier de la forme $4k+3$, avec $k$ entier naturel, n’est jamais la somme de deux carrés d’entiers.`, h: R`Quels sont les restes d’un carré modulo $4$ ?`, c: [
    R`Soit $n$ un entier relatif. Si $n$ est congru à $0$, $1$, $2$ ou $3$ modulo $4$, alors $n^2$ est congru à $0$, $1$, $0$ ou $1$. Un carré est donc congru à $0$ ou à $1$ modulo $4$.`,
    R`Par somme, $a^2+b^2$ est congru à $0$, $1$ ou $2$ modulo $4$, pour tous entiers $a$ et $b$.`,
    R`Or $4k+3\equiv3\ [4]$. **Conclusion.** Un entier de la forme $4k+3$ n’est pas la somme de deux carrés.`], g: [[3, 'Le tableau des carrés modulo 4 est complet.', 'cal'], [2, 'J’ai listé les sommes possibles.', 'rai'], [1, 'J’ai conclu.', 'con']] },
  { s: 'cas', q: R`**2.** Montrer que l’équation $x^2-5y^2=3$ n’a pas de solution avec $x$ et $y$ entiers relatifs.`, h: R`Raisonne modulo $5$.`, c: [
    R`On raisonne par l’absurde. Supposons qu’il existe deux entiers relatifs $x$ et $y$ tels que $x^2-5y^2=3$. Comme $5y^2\equiv0\ [5]$, on aurait $x^2\equiv3\ [5]$.`,
    R`Or, si $x$ est congru à $0$, $1$, $2$, $3$ ou $4$ modulo $5$, $x^2$ est congru à $0$, $1$, $4$, $4$ ou $1$. Jamais à $3$ : c’est une contradiction.`,
    R`**Conclusion.** L’équation n’a pas de solution entière.`], g: [[2, 'J’ai réduit l’équation modulo 5.', 'rai'], [3, 'Le tableau des carrés modulo 5 est complet.', 'cal'], [1, 'J’ai conclu par l’absurde.', 'con']] },
  { s: 'cas', q: R`**3.** Soit $a$, $b$ et $c$ trois entiers tels que $a^2+b^2=c^2$. Montrer que $3$ divise au moins l’un des entiers $a$ et $b$.`, h: R`Suppose que ni $a$ ni $b$ n’est divisible par $3$.`, c: [
    R`Modulo $3$, $0^2\equiv0$, $1^2\equiv1$ et $2^2=4\equiv1$. Un carré est donc congru à $0$ ou à $1$ modulo $3$, et le carré d’un entier non divisible par $3$ est congru à $1$.`,
    R`On raisonne par l’absurde. Supposons que $3$ ne divise ni $a$ ni $b$. Alors $a^2+b^2\equiv1+1\equiv2\ [3]$, donc $c^2\equiv2\ [3]$. C’est impossible, car un carré est congru à $0$ ou à $1$.`,
    R`**Conclusion.** $3$ divise au moins l’un des entiers $a$ et $b$.`], g: [[3, 'Le tableau des carrés modulo 3 est complet.', 'cal'], [4, 'Le raisonnement par l’absurde est complet.', 'rai'], [1, 'J’ai conclu « au moins l’un ».', 'con']] }] }
]
};
