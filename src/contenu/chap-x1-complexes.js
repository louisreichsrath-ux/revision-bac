// Chapitre de maths expertes « Complexes : point de vue algébrique »
Object.assign(SRC, {
  progx: ['Programme officiel de maths expertes, partie « Nombres complexes »', PROGRAMMES.x.src],
  nc1: ['Yvan Monka, « Les nombres complexes », partie 1', 'https://www.maths-et-tiques.fr/telech/20NC1.pdf']
});
CH.x1 = {
slug: 'complexes', court: 'les nombres complexes', sur: 'sur les nombres complexes', titre: 'Complexes, calcul algébrique', debut: 'Découvre les nombres complexes', src: ['progx', 'nc1'], ess: 3,
note: 'Ce chapitre s’arrête au calcul algébrique. Module, argument et forme exponentielle viendront dans les chapitres suivants.',
act: { pi: 0 },
ACT: {
  puis() {
    const n = act.pi, L = ['1', 'i', '−1', '−i'], P = [[235, 100], [165, 30], [95, 100], [165, 170]];
    return `<h3>Calcule les puissances de i</h3><svg viewBox="0 0 330 200" role="img" aria-label="i puissance ${n} vaut ${L[n % 4]}"><circle cx="165" cy="100" r="70" fill="none" stroke="var(--trait)" stroke-dasharray="4 4"/>${P.map(([x, y], k) => `<circle cx="${x}" cy="${y}" r="22" fill="${k === n % 4 ? 'var(--bleu)' : 'var(--carte)'}" stroke="var(--bleu)" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" style="font-size:16px;font-weight:600${k === n % 4 ? ';fill:var(--carte)' : ''}">${L[k]}</text>`).join('')}</svg><p>${T(`$\\mathrm i^{${n}}=${['1', '\\mathrm i', '-1', '-\\mathrm i'][n % 4]}$`)}${n >= 4 ? ', car ' + n + ' = 4 × ' + Math.floor(n / 4) + (n % 4 ? ' + ' + n % 4 : '') + '.' : '.'} Les valeurs reviennent toutes les 4 étapes.</p><div class="rang">${bt('pasact', 'Multiplier par i', 'puis,pi,1')}${n ? bt('pasact', 'Recommencer', 'puis,pi,=0', 'b2') : ''}</div>`;
  }
},
COMP: {
  alg: ['Forme algébrique et opérations', 1, 'Développe comme avec des réels, puis remplace i² par −1.'],
  conj: ['Conjugué', 2, 'Récite les propriétés du conjugué et vérifie-les avec z = 2 + 3i.'],
  inv: ['Inverse et quotient', 3, 'Multiplie en haut et en bas par le conjugué du dénominateur.'],
  eq: ['Équations dans ℂ', 4, 'Demande-toi d’abord si l’équation contient z̄ : si oui, pose z = a + ib.'],
  car: ['Réel ou imaginaire pur', 2, 'Écris les deux caractérisations : z = z̄ et z = −z̄.'],
  bin: ['Formule du binôme', 5, 'Écris la ligne du triangle de Pascal avant de développer.']
},
LECONS: [
{ t: 'L’ensemble ℂ et ses opérations', min: 9, b: [
  ['p', R`Aucun nombre réel n’a pour carré $-1$. On construit un ensemble plus grand, noté $\mathbb C$, qui contient $\mathbb R$ et un nombre $\mathrm i$ tel que $\mathrm i^2=-1$.`],
  ['def', 'Forme algébrique', R`Tout nombre complexe $z$ s’écrit de façon **unique** $z=a+\mathrm ib$, avec $a$ et $b$ **réels**.
$a$ est la **partie réelle**, notée $\mathrm{Re}(z)$. $b$ est la **partie imaginaire**, notée $\mathrm{Im}(z)$.
Si $b=0$, $z$ est réel. Si $a=0$, $z$ est **imaginaire pur**.`],
  ['piege', R`La partie imaginaire est un nombre **réel**. Pour $z=3-5\mathrm i$, $\mathrm{Im}(z)=-5$, et non $-5\mathrm i$.`],
  ['th', 'Égalité', R`Deux nombres complexes sont égaux si et seulement si ils ont la même partie réelle **et** la même partie imaginaire. En particulier, $a+\mathrm ib=0$ (avec $a$ et $b$ réels) équivaut à $a=0$ et $b=0$.`],
  ['p', R`On calcule comme avec des nombres réels, en remplaçant $\mathrm i^2$ par $-1$.`],
  ['ex', R`Écrire sous forme algébrique $z=(2+3\mathrm i)(1-4\mathrm i)$.`, [
    R`$z=2-8\mathrm i+3\mathrm i-12\,\mathrm i^2$.`,
    R`Or $\mathrm i^2=-1$, donc $z=2-5\mathrm i+12$.`,
    R`**Conclusion.** $z=14-5\mathrm i$. Sa partie réelle est $14$ et sa partie imaginaire est $-5$.`]],
  ['act', 'puis'],
  ['piege', R`Il n’y a pas d’ordre dans $\mathbb C$ : on n’écrit jamais $z>0$ ni $z_1<z_2$ avec des nombres complexes non réels.`]],
  k: { q: R`Quelle est la partie imaginaire de $z=(1+\mathrm i)^2$ ?`, o: ['$2$', R`$2\mathrm i$`, '$0$'], e: R`$(1+\mathrm i)^2=1+2\mathrm i+\mathrm i^2=2\mathrm i$. La partie réelle est $0$ et la partie imaginaire est le réel $2$.` } },

{ t: 'Le conjugué', min: 9, b: [
  ['def', 'Conjugué', R`Soit $z=a+\mathrm ib$, avec $a$ et $b$ réels. Le **conjugué** de $z$ est $\overline z=a-\mathrm ib$.`],
  ['th', 'Propriétés', R`Pour tous nombres complexes $z$ et $z'$ et tout entier naturel $n$ :
• $\overline{\overline z}=z$ et $\overline{z+z'}=\overline z+\overline{z'}$ ;
• $\overline{zz'}=\overline z\times\overline{z'}$ et $\overline{z^n}=\left(\overline z\right)^n$ ;
• si $z\neq0$, $\overline{\left(\dfrac1z\right)}=\dfrac1{\overline z}$.`],
  ['th', 'Trois égalités très utiles', R`Si $z=a+\mathrm ib$ avec $a$ et $b$ réels :
• $z+\overline z=2a=2\,\mathrm{Re}(z)$ ;
• $z-\overline z=2\mathrm ib=2\mathrm i\,\mathrm{Im}(z)$ ;
• $z\,\overline z=a^2+b^2$, réel positif.`],
  ['th', 'Reconnaître un réel, un imaginaire pur', R`$z$ est réel si et seulement si $z=\overline z$.
$z$ est imaginaire pur si et seulement si $z=-\overline z$.`],
  ['dem', 'Démonstration au programme : conjugué d’un produit', [
    R`Soit $z=a+\mathrm ib$ et $z'=a'+\mathrm ib'$, avec $a$, $b$, $a'$ et $b'$ réels.`,
    R`$zz'=(aa'-bb')+\mathrm i(ab'+a'b)$, donc $\overline{zz'}=(aa'-bb')-\mathrm i(ab'+a'b)$.`,
    R`$\overline z\times\overline{z'}=(a-\mathrm ib)(a'-\mathrm ib')=aa'-\mathrm iab'-\mathrm ia'b+\mathrm i^2bb'=(aa'-bb')-\mathrm i(ab'+a'b)$.`,
    R`**Conclusion.** $\overline{zz'}=\overline z\times\overline{z'}$.`]],
  ['dem', 'Démonstration au programme : conjugué d’un inverse, d’une puissance', [
    R`**Inverse.** Soit $z$ un complexe non nul. $z\times\dfrac1z=1$, donc $\overline z\times\overline{\left(\dfrac1z\right)}=\overline1=1$. Or $\overline z\neq0$, donc $\overline{\left(\dfrac1z\right)}=\dfrac1{\overline z}$.`,
    R`**Puissance.** Pour tout entier naturel $n$, on note $P(n)$ : « $\overline{z^n}=\left(\overline z\right)^n$ ». $P(0)$ est vraie, car $\overline1=1$.`,
    R`Soit $n$ un entier naturel tel que $P(n)$ soit vraie. $\overline{z^{n+1}}=\overline{z^n\times z}=\overline{z^n}\times\overline z=\left(\overline z\right)^n\times\overline z=\left(\overline z\right)^{n+1}$. Donc $P(n+1)$ est vraie.`,
    R`**Conclusion.** Par récurrence, pour tout entier naturel $n$, $\overline{z^n}=\left(\overline z\right)^n$.`]],
  ['ex', R`Montrer que, pour tout nombre complexe $z$, $Z=z^2+\overline z^{\,2}$ est réel.`, [
    R`Soit $z$ un nombre complexe. $\overline Z=\overline{z^2}+\overline{\overline z^{\,2}}=\overline z^{\,2}+z^2=Z$.`,
    R`**Conclusion.** $Z=\overline Z$, donc $Z$ est réel.`]]],
  k: { q: R`Quel est le conjugué de $z=\mathrm i(2+\mathrm i)$ ?`, o: [R`$-1-2\mathrm i$`, R`$-1+2\mathrm i$`, R`$1-2\mathrm i$`], e: R`On écrit d’abord la forme algébrique : $z=2\mathrm i+\mathrm i^2=-1+2\mathrm i$. Donc $\overline z=-1-2\mathrm i$.` } },

{ t: 'Inverse et quotient', min: 8, b: [
  ['th', 'Inverse d’un complexe non nul', R`Tout nombre complexe $z=a+\mathrm ib$ non nul a un unique inverse : $\dfrac1z=\dfrac{\overline z}{z\,\overline z}=\dfrac{a-\mathrm ib}{a^2+b^2}$.`],
  ['meth', 'Écrire un quotient sous forme algébrique', R`**1.** Vérifie que le dénominateur n’est pas nul.
**2.** Multiplie le numérateur et le dénominateur par le **conjugué du dénominateur**.
**3.** Le dénominateur devient le réel $a^2+b^2$. Sépare la partie réelle et la partie imaginaire.`],
  ['ex', R`Écrire sous forme algébrique $z=\dfrac{5+\mathrm i}{2-3\mathrm i}$.`, [
    R`Le dénominateur $2-3\mathrm i$ n’est pas nul. On multiplie par son conjugué : $z=\dfrac{(5+\mathrm i)(2+3\mathrm i)}{(2-3\mathrm i)(2+3\mathrm i)}$.`,
    R`Numérateur : $10+15\mathrm i+2\mathrm i+3\,\mathrm i^2=7+17\mathrm i$. Dénominateur : $2^2+3^2=13$.`,
    R`**Conclusion.** $z=\dfrac7{13}+\dfrac{17}{13}\mathrm i$.`]],
  ['piege', R`$(2-3\mathrm i)(2+3\mathrm i)=2^2+3^2$, avec un **plus**. En effet, $-(3\mathrm i)^2=-9\,\mathrm i^2=+9$.`]],
  k: { q: R`Quelle est la forme algébrique de $\dfrac1{\mathrm i}$ ?`, o: [R`$-\mathrm i$`, R`$\mathrm i$`, '$-1$'], e: R`$\dfrac1{\mathrm i}=\dfrac{-\mathrm i}{\mathrm i\times(-\mathrm i)}=\dfrac{-\mathrm i}{1}=-\mathrm i$. Vérification : $\mathrm i\times(-\mathrm i)=-\mathrm i^2=1$.` } },

{ t: 'Résoudre une équation dans ℂ', min: 9, b: [
  ['meth', 'Quelle méthode choisir ?', R`• L’équation contient seulement $z$, au premier degré : isole $z$ comme avec des réels, puis écris le quotient sous forme algébrique.
• L’équation contient $z$ **et** $\overline z$ : pose $z=x+\mathrm iy$ avec $x$ et $y$ **réels**, puis identifie les parties réelles et les parties imaginaires.`],
  ['ex', R`Résoudre dans $\mathbb C$ l’équation $2z+\mathrm i=\mathrm iz+3$.`, [
    R`Soit $z$ un nombre complexe. L’équation équivaut à $2z-\mathrm iz=3-\mathrm i$, c’est-à-dire à $(2-\mathrm i)z=3-\mathrm i$.`,
    R`Comme $2-\mathrm i\neq0$, elle équivaut à $z=\dfrac{3-\mathrm i}{2-\mathrm i}=\dfrac{(3-\mathrm i)(2+\mathrm i)}{2^2+1^2}=\dfrac{6+3\mathrm i-2\mathrm i+1}5=\dfrac{7+\mathrm i}5$.`,
    R`**Conclusion.** L’équation a une unique solution : $\dfrac75+\dfrac15\mathrm i$.`]],
  ['ex', R`Résoudre dans $\mathbb C$ l’équation $z+2\overline z=6+\mathrm i$.`, [
    R`On pose $z=x+\mathrm iy$, avec $x$ et $y$ réels. Alors $z+2\overline z=x+\mathrm iy+2x-2\mathrm iy=3x-\mathrm iy$.`,
    R`L’équation équivaut à $3x-\mathrm iy=6+\mathrm i$. Comme $x$ et $y$ sont réels, on identifie : $3x=6$ et $-y=1$, donc $x=2$ et $y=-1$.`,
    R`**Conclusion.** L’équation a une unique solution : $2-\mathrm i$.`]],
  ['piege', R`Pour identifier les parties réelles et imaginaires, il faut avoir écrit que $x$ et $y$ sont **réels**. C’est l’hypothèse qui coûte le plus de points.`]],
  k: { q: R`Pour résoudre $3z-\overline z=4\mathrm i$, que faut-il faire d’abord ?`, o: [R`Poser $z=x+\mathrm iy$ avec $x$ et $y$ réels.`, R`Diviser par $3$.`, R`Écrire $2z=4\mathrm i$.`], e: R`$z$ et $\overline z$ ne se regroupent pas directement. Avec $z=x+\mathrm iy$, on obtient $2x+4\mathrm iy=4\mathrm i$, donc $x=0$ et $y=1$ : la solution est $\mathrm i$.` } },

{ t: 'La formule du binôme', min: 10, b: [
  ['p', R`On note $\dbinom nk$ (« $k$ parmi $n$ ») les coefficients du **triangle de Pascal**. Ils vérifient $\dbinom n0=\dbinom nn=1$ et, pour $1\leqslant k\leqslant n$, $\dbinom n{k-1}+\dbinom nk=\dbinom{n+1}k$.`],
  ['tab', 'Triangle de Pascal', [['$n=2$', '$1\\quad2\\quad1$'], ['$n=3$', '$1\\quad3\\quad3\\quad1$'], ['$n=4$', '$1\\quad4\\quad6\\quad4\\quad1$'], ['$n=5$', '$1\\quad5\\quad10\\quad10\\quad5\\quad1$']]],
  ['th', 'Formule du binôme', R`Pour tous nombres complexes $a$ et $b$ et tout entier naturel $n$ : $(a+b)^n=\displaystyle\sum_{k=0}^n\binom nk a^{n-k}\,b^k$.`],
  ['ex', R`Écrire sous forme algébrique $(1+2\mathrm i)^3$.`, [
    R`D’après la formule du binôme avec $n=3$ : $(1+2\mathrm i)^3=1^3+3\times1^2\times2\mathrm i+3\times1\times(2\mathrm i)^2+(2\mathrm i)^3$.`,
    R`Or $(2\mathrm i)^2=-4$ et $(2\mathrm i)^3=8\,\mathrm i^3=-8\mathrm i$. Donc $(1+2\mathrm i)^3=1+6\mathrm i-12-8\mathrm i$.`,
    R`**Conclusion.** $(1+2\mathrm i)^3=-11-2\mathrm i$.`]],
  ['dem', 'Démonstration au programme, par récurrence', [
    R`Soit $a$ et $b$ deux nombres complexes. Pour tout entier naturel $n$, on note $P(n)$ : « $(a+b)^n=\displaystyle\sum_{k=0}^n\binom nk a^{n-k}b^k$ ».`,
    R`**Initialisation.** $(a+b)^0=1$ et la somme vaut $\dbinom00a^0b^0=1$, donc $P(0)$ est vraie.`,
    R`**Hérédité.** Soit $n$ un entier naturel tel que $P(n)$ soit vraie. On développe $(a+b)^{n+1}=a\,(a+b)^n+b\,(a+b)^n$.`,
    R`Pour $1\leqslant k\leqslant n$, le terme en $a^{n+1-k}b^k$ apparaît deux fois : avec le coefficient $\dbinom nk$ dans $a(a+b)^n$ et le coefficient $\dbinom n{k-1}$ dans $b(a+b)^n$. Leur somme est $\dbinom{n+1}k$.`,
    R`Les termes $a^{n+1}$ et $b^{n+1}$ ont pour coefficient $1$, qui est égal à $\dbinom{n+1}0$ et à $\dbinom{n+1}{n+1}$. Donc $P(n+1)$ est vraie.`,
    R`**Conclusion.** Par récurrence, la formule est vraie pour tout entier naturel $n$.`]],
  ['piege', R`Les puissances de $\mathrm i$ se suivent dans l’ordre $1$, $\mathrm i$, $-1$, $-\mathrm i$. Écris-les avant de remplacer, pour éviter les erreurs de signe.`]],
  k: { q: R`Dans le développement de $(a+b)^4$, quel est le coefficient de $a^2b^2$ ?`, o: ['$6$', '$4$', '$2$'], e: R`La ligne $n=4$ du triangle de Pascal est $1$, $4$, $6$, $4$, $1$. Le terme $a^2b^2$ correspond à $k=2$ : $\dbinom42=6$.` } }
],
QUESTIONS: [
['alg','cal',R`Quelle est la forme algébrique de $(3-2\mathrm i)(1+\mathrm i)$ ?`,[R`$5+\mathrm i$`,R`$1+\mathrm i$`,R`$3-2\mathrm i$`,R`$5-\mathrm i$`],R`$3+3\mathrm i-2\mathrm i-2\,\mathrm i^2=3+\mathrm i+2=5+\mathrm i$.`],
['alg','cou',R`$z=-4+7\mathrm i$. Que vaut $\mathrm{Im}(z)$ ?`,['$7$',R`$7\mathrm i$`,'$-4$','$-7$'],R`La partie imaginaire est le réel qui multiplie $\mathrm i$ : $7$.`],
['alg','cal',R`Que vaut $\mathrm i^{2027}$ ?`,[R`$-\mathrm i$`,R`$\mathrm i$`,'$1$','$-1$'],R`$2027=4\times506+3$, donc $\mathrm i^{2027}=\left(\mathrm i^4\right)^{506}\times\mathrm i^3=\mathrm i^3=-\mathrm i$.`],
['alg','hyp',R`$x$ et $y$ sont réels et $x+2+\mathrm i(y-1)=0$. Que peut-on conclure ?`,[R`$x=-2$ et $y=1$`,R`$x=2$ et $y=-1$`,R`$x+y=-1$`,R`On ne peut pas conclure avec une seule équation.`],R`$x+2$ et $y-1$ sont réels. Un complexe est nul si et seulement si ses parties réelle et imaginaire sont nulles.`],

['conj','cal',R`$z=5-2\mathrm i$. Que vaut $z\,\overline z$ ?`,['$29$','$21$',R`$25-4\mathrm i$`,R`$10$`],R`$z\,\overline z=a^2+b^2=25+4=29$.`],
['conj','cou',R`Quelle égalité est vraie pour tous complexes $z$ et $z'$ ?`,[R`$\overline{zz'}=\overline z\times\overline{z'}$`,R`$\overline{zz'}=\overline z\times z'$`,R`$\overline{z+z'}=z+\overline{z'}$`,R`$\overline{\mathrm iz}=\mathrm i\,\overline z$`],R`Le conjugué d’un produit est le produit des conjugués. Pour la dernière : $\overline{\mathrm iz}=\overline{\mathrm i}\times\overline z=-\mathrm i\,\overline z$.`],
['conj','cal',R`Quel est le conjugué de $\dfrac{1+\mathrm i}{3-\mathrm i}$ ?`,[R`$\dfrac{1-\mathrm i}{3+\mathrm i}$`,R`$\dfrac{1-\mathrm i}{3-\mathrm i}$`,R`$\dfrac{3-\mathrm i}{1+\mathrm i}$`,R`$-\dfrac{1+\mathrm i}{3-\mathrm i}$`],R`Le conjugué d’un quotient est le quotient des conjugués.`],
['conj','cal',R`Que vaut $z+\overline z$ si $z=\sqrt3-8\mathrm i$ ?`,[R`$2\sqrt3$`,R`$-16\mathrm i$`,'$0$',R`$\sqrt3$`],R`$z+\overline z=2\,\mathrm{Re}(z)=2\sqrt3$.`],

['inv','cal',R`Quelle est la forme algébrique de $\dfrac1{3+4\mathrm i}$ ?`,[R`$\dfrac3{25}-\dfrac4{25}\mathrm i$`,R`$\dfrac13+\dfrac14\mathrm i$`,R`$\dfrac3{25}+\dfrac4{25}\mathrm i$`,R`$\dfrac37-\dfrac47\mathrm i$`],R`$\dfrac1{3+4\mathrm i}=\dfrac{3-4\mathrm i}{3^2+4^2}=\dfrac{3-4\mathrm i}{25}$.`],
['inv','cal',R`Quelle est la forme algébrique de $\dfrac{1+\mathrm i}{1-\mathrm i}$ ?`,[R`$\mathrm i$`,'$1$',R`$-\mathrm i$`,R`$2\mathrm i$`],R`$\dfrac{(1+\mathrm i)^2}{(1-\mathrm i)(1+\mathrm i)}=\dfrac{2\mathrm i}2=\mathrm i$.`],
['inv','rai',R`Par quoi multiplier le numérateur et le dénominateur de $\dfrac{4}{-1+5\mathrm i}$ ?`,[R`$-1-5\mathrm i$`,R`$1-5\mathrm i$, l’opposé`,R`$-1+5\mathrm i$`,R`$5\mathrm i$`],R`Le conjugué change le signe de la partie imaginaire seulement : $-1-5\mathrm i$. Le dénominateur devient $1+25=26$.`],
['inv','hyp',R`Pour quels complexes $z$ le nombre $\dfrac{z+1}{z-2\mathrm i}$ est-il défini ?`,[R`Pour tout $z\neq2\mathrm i$`,R`Pour tout $z\neq-1$`,R`Pour tout $z$ non réel`,R`Pour tout $z\neq0$`],R`Le dénominateur $z-2\mathrm i$ ne doit pas être nul, donc $z\neq2\mathrm i$.`],

['eq','cal',R`Quelle est la solution dans $\mathbb C$ de $\mathrm iz=2-3\mathrm i$ ?`,[R`$-3-2\mathrm i$`,R`$3-2\mathrm i$`,R`$-3+2\mathrm i$`,R`$3+2\mathrm i$`],R`$z=\dfrac{2-3\mathrm i}{\mathrm i}=(2-3\mathrm i)\times(-\mathrm i)=-2\mathrm i+3\,\mathrm i^2=-3-2\mathrm i$.`],
['eq','cal',R`Quelle est la solution de $2z+\overline z=9-2\mathrm i$ ?`,[R`$3-2\mathrm i$`,R`$3+2\mathrm i$`,R`$3-\dfrac23\mathrm i$`,R`$9-2\mathrm i$`],R`Avec $z=x+\mathrm iy$ : $3x+\mathrm iy=9-2\mathrm i$, donc $x=3$ et $y=-2$.`],
['eq','rai',R`Combien l’équation $z+\overline z=6$ a-t-elle de solutions dans $\mathbb C$ ?`,[R`Une infinité`,R`Une seule`,R`Deux`,R`Aucune`],R`$z+\overline z=2\,\mathrm{Re}(z)$, donc $\mathrm{Re}(z)=3$. La partie imaginaire est libre : toutes les solutions sont $3+\mathrm iy$, avec $y$ réel.`],
['eq','not',R`Quelle phrase faut-il écrire avant d’identifier les parties réelles et imaginaires ?`,[R`On pose $z=x+\mathrm iy$, avec $x$ et $y$ réels.`,R`On pose $z=x+\mathrm iy$, avec $x$ et $y$ complexes.`,R`On pose $z=x$.`,R`Aucune, c’est évident.`],R`L’identification n’est valable que si $x$ et $y$ sont réels.`],

['car','rai',R`Comment montrer qu’un complexe $Z$ est réel ?`,[R`En montrant que $\overline Z=Z$.`,R`En montrant que $\overline Z=-Z$.`,R`En montrant que $Z\,\overline Z$ est réel.`,R`En montrant que $Z^2$ est réel.`],R`$Z\,\overline Z$ est toujours réel, et $\mathrm i^2$ est réel alors que $\mathrm i$ ne l’est pas. Seule la première égalité caractérise les réels.`],
['car','cal',R`Pour quelle valeur du réel $m$ le nombre $z=(2+\mathrm i)(m-\mathrm i)$ est-il réel ?`,['$2$','$-2$',R`$\dfrac12$`,'$0$'],R`$z=2m-2\mathrm i+m\mathrm i+1=(2m+1)+\mathrm i(m-2)$. $z$ est réel si et seulement si $m-2=0$.`],
['car','rai',R`Soit $z$ un complexe. Que peut-on dire de $z-\overline z$ ?`,[R`Il est imaginaire pur.`,R`Il est réel.`,R`Il est nul.`,R`Il est égal à $2z$.`],R`$z-\overline z=2\mathrm i\,\mathrm{Im}(z)$, donc sa partie réelle est nulle.`],
['car','rai',R`$z$ est imaginaire pur. Que peut-on dire de $z^2$ ?`,[R`C’est un réel négatif ou nul.`,R`C’est un réel positif.`,R`C’est un imaginaire pur.`,R`C’est un complexe quelconque.`],R`$z=\mathrm ib$ avec $b$ réel, donc $z^2=-b^2\leqslant0$.`],

['bin','cal',R`Quelle est la forme algébrique de $(1+\mathrm i)^4$ ?`,['$-4$','$4$',R`$4\mathrm i$`,R`$1+\mathrm i^4$`],R`$(1+\mathrm i)^2=2\mathrm i$, donc $(1+\mathrm i)^4=(2\mathrm i)^2=-4$. Avec le binôme : $1+4\mathrm i-6-4\mathrm i+1=-4$.`],
['bin','cou',R`Combien de termes contient le développement de $(a+b)^7$ avec la formule du binôme ?`,['$8$','$7$','$14$','$2^7$'],R`$k$ va de $0$ à $7$ : cela fait $8$ termes.`],
['bin','cal',R`Dans $(x+2)^3$, quel est le coefficient de $x$ ?`,['$12$','$6$','$8$','$3$'],R`Le terme est $\dbinom32\,x\times2^2=3\times4\,x=12x$.`],
['bin','cal',R`Quelle est la forme algébrique de $(2-\mathrm i)^3$ ?`,[R`$2-11\mathrm i$`,R`$8+\mathrm i$`,R`$2+11\mathrm i$`,R`$14-13\mathrm i$`],R`$8+3\times4\times(-\mathrm i)+3\times2\times(-\mathrm i)^2+(-\mathrm i)^3=8-12\mathrm i-6+\mathrm i=2-11\mathrm i$, car $(-\mathrm i)^3=\mathrm i$.`]
],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Calculer et résoudre dans ℂ', min: 25, intro: 'Donne chaque résultat sous forme algébrique.', q: [
  { s: 'alg', q: R`**1.** Écrire sous forme algébrique $A=(4-\mathrm i)^2-\mathrm i(3+2\mathrm i)$.`, h: R`Identité remarquable, puis $\mathrm i^2=-1$.`, c: [R`$(4-\mathrm i)^2=16-8\mathrm i+\mathrm i^2=15-8\mathrm i$ et $\mathrm i(3+2\mathrm i)=3\mathrm i+2\,\mathrm i^2=-2+3\mathrm i$.`, R`$A=15-8\mathrm i-(-2+3\mathrm i)=17-11\mathrm i$. **Conclusion.** $A=17-11\mathrm i$.`], g: [[2, '(4 − i)² = 15 − 8i.', 'cal'], [2, 'A = 17 − 11i, avec les signes justes.', 'cal']] },
  { s: 'inv', q: R`**2.** Écrire sous forme algébrique $B=\dfrac{7-\mathrm i}{1+2\mathrm i}$.`, h: R`Conjugué du dénominateur.`, c: [R`Le dénominateur $1+2\mathrm i$ n’est pas nul. $B=\dfrac{(7-\mathrm i)(1-2\mathrm i)}{1^2+2^2}=\dfrac{7-14\mathrm i-\mathrm i+2\,\mathrm i^2}5=\dfrac{5-15\mathrm i}5$.`, R`**Conclusion.** $B=1-3\mathrm i$.`], g: [[2, 'J’ai multiplié par le conjugué du dénominateur.', 'rai'], [3, 'B = 1 − 3i.', 'cal']] },
  { s: 'eq', q: R`**3.** Résoudre dans $\mathbb C$ l’équation $(3+\mathrm i)z-2=z+4\mathrm i$.`, h: R`Regroupe les termes en $z$.`, c: [R`Soit $z$ un nombre complexe. L’équation équivaut à $(3+\mathrm i-1)z=2+4\mathrm i$, c’est-à-dire à $(2+\mathrm i)z=2+4\mathrm i$.`, R`Comme $2+\mathrm i\neq0$, elle équivaut à $z=\dfrac{2+4\mathrm i}{2+\mathrm i}=\dfrac{(2+4\mathrm i)(2-\mathrm i)}5=\dfrac{4-2\mathrm i+8\mathrm i+4}5=\dfrac{8+6\mathrm i}5$.`, R`**Conclusion.** L’équation a une unique solution : $\dfrac85+\dfrac65\mathrm i$.`], g: [[2, 'J’ai isolé z en précisant 2 + i ≠ 0.', 'hyp'], [2, 'Le quotient est juste.', 'cal'], [1, 'J’ai conclu par une phrase.', 'con']] },
  { s: 'eq', q: R`**4.** Résoudre dans $\mathbb C$ l’équation $5z-3\overline z=4-16\mathrm i$.`, h: R`Pose $z=x+\mathrm iy$, avec $x$ et $y$ réels.`, c: [R`On pose $z=x+\mathrm iy$, avec $x$ et $y$ réels. $5z-3\overline z=5x+5\mathrm iy-3x+3\mathrm iy=2x+8\mathrm iy$.`, R`L’équation équivaut à $2x+8\mathrm iy=4-16\mathrm i$. Comme $x$ et $y$ sont réels, on identifie : $2x=4$ et $8y=-16$, donc $x=2$ et $y=-2$.`, R`**Conclusion.** L’équation a une unique solution : $2-2\mathrm i$.`], g: [[2, 'J’ai écrit « x et y réels ».', 'hyp'], [3, 'L’identification et le calcul sont justes.', 'cal'], [1, 'J’ai conclu par une phrase.', 'con']] }] },

{ id: 'controle', niv: 'Type contrôle', t: 'Équations, quotient et puissances', min: 50, bac: 1, intro: 'Les trois parties sont indépendantes.', q: [
  { s: 'eq', q: R`**1. a.** Résoudre dans $\mathbb C$ l’équation $(1+\mathrm i)z=4-2\mathrm i$.`, h: R`Divise par $1+\mathrm i$.`, c: [R`Comme $1+\mathrm i\neq0$, l’équation équivaut à $z=\dfrac{4-2\mathrm i}{1+\mathrm i}=\dfrac{(4-2\mathrm i)(1-\mathrm i)}{1^2+1^2}=\dfrac{4-4\mathrm i-2\mathrm i+2\,\mathrm i^2}2=\dfrac{2-6\mathrm i}2$.`, R`**Conclusion.** L’équation a une unique solution : $1-3\mathrm i$.`], g: [[1, 'J’ai précisé 1 + i ≠ 0.', 'hyp'], [1.5, 'La solution 1 − 3i est juste.', 'cal'], [0.5, 'J’ai conclu par une phrase.', 'con']] },
  { s: 'eq', q: R`**1. b.** Résoudre dans $\mathbb C$ l’équation $2z-\mathrm i\,\overline z=4+\mathrm i$.`, h: R`$\mathrm i\,\overline z=\mathrm i(x-\mathrm iy)=y+\mathrm ix$.`, c: [R`On pose $z=x+\mathrm iy$, avec $x$ et $y$ réels. $\mathrm i\,\overline z=\mathrm i(x-\mathrm iy)=y+\mathrm ix$, donc $2z-\mathrm i\,\overline z=(2x-y)+\mathrm i(2y-x)$.`, R`Comme $x$ et $y$ sont réels, l’équation équivaut au système $2x-y=4$ et $2y-x=1$. La seconde égalité donne $x=2y-1$. En remplaçant : $4y-2-y=4$, donc $y=2$, puis $x=3$.`, R`**Conclusion.** L’équation a une unique solution : $3+2\mathrm i$.`], g: [[1, 'J’ai posé z = x + iy avec x et y réels.', 'hyp'], [1.5, 'Le système obtenu est juste.', 'cal'], [1.5, 'Le système est résolu et j’ai conclu.', 'cal']] },
  { s: 'inv', q: R`**2. a.** Pour tout complexe $z\neq-1$, on pose $Z=\dfrac{z-2\mathrm i}{z+1}$, avec $z=x+\mathrm iy$, $x$ et $y$ réels. Montrer que $\mathrm{Im}(Z)=\dfrac{y-2x-2}{(x+1)^2+y^2}$.`, h: R`Le dénominateur est $(x+1)+\mathrm iy$. Multiplie par son conjugué.`, c: [R`$Z=\dfrac{x+\mathrm i(y-2)}{(x+1)+\mathrm iy}$. Comme $z\neq-1$, le dénominateur n’est pas nul. On multiplie par son conjugué : $Z=\dfrac{\big(x+\mathrm i(y-2)\big)\big((x+1)-\mathrm iy\big)}{(x+1)^2+y^2}$.`, R`Dans le numérateur, la partie imaginaire est $-xy+(y-2)(x+1)=-xy+xy+y-2x-2=y-2x-2$.`, R`**Conclusion.** Comme $(x+1)^2+y^2$ est réel, $\mathrm{Im}(Z)=\dfrac{y-2x-2}{(x+1)^2+y^2}$.`], g: [[1, 'J’ai multiplié par le conjugué (x + 1) − iy.', 'rai'], [2, 'Le développement est juste.', 'cal'], [1, 'J’ai rappelé que le dénominateur est un réel non nul.', 'hyp']] },
  { s: 'car', q: R`**2. b.** En déduire à quelle condition sur $x$ et $y$ le nombre $Z$ est réel.`, h: R`$Z$ est réel si et seulement si $\mathrm{Im}(Z)=0$. N’oublie pas $z\neq-1$.`, c: [R`$Z$ est réel si et seulement si $\mathrm{Im}(Z)=0$, c’est-à-dire $y-2x-2=0$ avec $z\neq-1$.`, R`**Conclusion.** $Z$ est réel si et seulement si $y=2x+2$ et $(x\,;y)\neq(-1\,;0)$.`], g: [[1.5, 'J’ai écrit l’équivalence avec Im(Z) = 0.', 'rai'], [1.5, 'J’ai exclu z = −1 dans la conclusion.', 'hyp']] },
  { s: 'bin', q: R`**3. a.** Calculer $(1+\mathrm i)^2$, puis $(1+\mathrm i)^4$.`, h: R`$(1+\mathrm i)^4=\big((1+\mathrm i)^2\big)^2$.`, c: [R`$(1+\mathrm i)^2=1+2\mathrm i+\mathrm i^2=2\mathrm i$. Donc $(1+\mathrm i)^4=(2\mathrm i)^2=4\,\mathrm i^2=-4$.`, R`**Conclusion.** $(1+\mathrm i)^2=2\mathrm i$ et $(1+\mathrm i)^4=-4$.`], g: [[1, '(1 + i)² = 2i.', 'cal'], [1, '(1 + i)⁴ = −4.', 'cal']] },
  { s: 'alg', q: R`**3. b.** Démontrer que, pour tout entier naturel $k$, $(1+\mathrm i)^{4k}$ est réel, puis écrire $(1+\mathrm i)^{2026}$ sous forme algébrique.`, h: R`$2026=4\times506+2$.`, c: [R`Soit $k$ un entier naturel. $(1+\mathrm i)^{4k}=\big((1+\mathrm i)^4\big)^k=(-4)^k$, qui est réel.`, R`Or $2026=4\times506+2$, donc $(1+\mathrm i)^{2026}=(1+\mathrm i)^{4\times506}\times(1+\mathrm i)^2=(-4)^{506}\times2\mathrm i=4^{506}\times2\mathrm i$, car $506$ est pair.`, R`$4^{506}=2^{1012}$. **Conclusion.** $(1+\mathrm i)^{2026}=2^{1013}\,\mathrm i$.`], g: [[1.5, 'J’ai montré que (1 + i)^(4k) = (−4)^k.', 'rai'], [1, 'J’ai écrit 2026 = 4 × 506 + 2.', 'cal'], [1.5, 'Le résultat 2^1013 i est juste.', 'cal']] }] },

{ id: 'plus16', niv: 'Pour viser plus de 16', t: 'Racines carrées et sommes du binôme', min: 45, intro: 'Deux problèmes classiques, qui préparent les chapitres suivants.', q: [
  { s: 'eq', q: R`**1.** Résoudre dans $\mathbb C$ l’équation $z^2=5+12\mathrm i$.`, h: R`Pose $z=x+\mathrm iy$. Tu obtiens $x^2-y^2=5$ et $xy=6$.`, c: [
    R`On pose $z=x+\mathrm iy$, avec $x$ et $y$ réels. $z^2=x^2-y^2+2\mathrm ixy$. L’équation équivaut à $x^2-y^2=5$ et $2xy=12$.`,
    R`$xy=6$, donc $x\neq0$ et $y=\dfrac6x$. En remplaçant : $x^2-\dfrac{36}{x^2}=5$, c’est-à-dire $x^4-5x^2-36=0$.`,
    R`On pose $X=x^2\geqslant0$ : $X^2-5X-36=0$. Le discriminant vaut $25+144=169$ et les solutions sont $9$ et $-4$. Comme $X\geqslant0$, $x^2=9$, donc $x=3$ ou $x=-3$. On obtient alors $y=2$ ou $y=-2$.`,
    R`**Conclusion.** L’équation a deux solutions : $3+2\mathrm i$ et $-3-2\mathrm i$.`], g: [[2, 'J’ai obtenu le système par identification, avec x et y réels.', 'hyp'], [3, 'J’ai résolu l’équation en x² et écarté −4.', 'rai'], [2, 'Les deux solutions sont données.', 'con']] },
  { s: 'bin', q: R`**2.** Calculer $(1+\mathrm i)^8$ de deux façons. En déduire la valeur de $\dbinom80-\dbinom82+\dbinom84-\dbinom86+\dbinom88$.`, h: R`D’un côté $\big((1+\mathrm i)^4\big)^2$, de l’autre la formule du binôme.`, c: [
    R`D’une part, $(1+\mathrm i)^4=-4$, donc $(1+\mathrm i)^8=(-4)^2=16$.`,
    R`D’autre part, d’après la formule du binôme, $(1+\mathrm i)^8=\displaystyle\sum_{k=0}^8\binom8k\mathrm i^k$. Les termes de rang pair sont réels, avec $\mathrm i^0=1$, $\mathrm i^2=-1$, $\mathrm i^4=1$, $\mathrm i^6=-1$ et $\mathrm i^8=1$. Les termes de rang impair sont imaginaires purs.`,
    R`Les coefficients sont réels : on identifie les parties réelles. **Conclusion.** $\dbinom80-\dbinom82+\dbinom84-\dbinom86+\dbinom88=16$. Vérification : $1-28+70-28+1=16$.`], g: [[2, 'J’ai trouvé (1 + i)⁸ = 16.', 'cal'], [3, 'J’ai séparé les rangs pairs et impairs dans le binôme.', 'rai'], [2, 'J’ai identifié les parties réelles et conclu.', 'con']] },
  { s: 'car', q: R`**3.** Montrer que, pour tout entier naturel $n$, $S_n=(1+\mathrm i)^n+(1-\mathrm i)^n$ est réel.`, h: R`Compare $S_n$ et son conjugué.`, c: [
    R`Soit $n$ un entier naturel. On a $\overline{1+\mathrm i}=1-\mathrm i$, donc $\overline{(1+\mathrm i)^n}=(1-\mathrm i)^n$ et $\overline{(1-\mathrm i)^n}=(1+\mathrm i)^n$.`,
    R`Donc $\overline{S_n}=(1-\mathrm i)^n+(1+\mathrm i)^n=S_n$.`,
    R`**Conclusion.** Pour tout entier naturel $n$, $\overline{S_n}=S_n$, donc $S_n$ est réel.`], g: [[2, 'J’ai utilisé le conjugué d’une puissance.', 'cou'], [2, 'J’ai montré que le conjugué de Sₙ est Sₙ.', 'rai'], [2, 'J’ai conclu pour tout entier naturel n.', 'con']] }] }
]
};
