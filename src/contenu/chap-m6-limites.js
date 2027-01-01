// Chapitre « Limites de fonctions »
Object.assign(SRC, {
  progf: ['Programme officiel de terminale, partie « Limites des fonctions »', PROGRAMMES.m.src],
  lim1: ['Yvan Monka, « Limites des fonctions », partie 1', 'https://www.maths-et-tiques.fr/telech/20LimitesFct1.pdf'],
  lim2: ['Yvan Monka, « Limites des fonctions », partie 2', 'https://www.maths-et-tiques.fr/telech/20LimitesFct2.pdf']
});
CH.m6 = {
slug: 'limites', court: 'les limites de fonctions', sur: 'sur les limites de fonctions', debut: 'Commence les limites de fonctions', src: ['progf', 'lim1', 'lim2'], ess: 3,
note: 'Le programme admet les opérations sur les limites. Les asymptotes obliques y figurent comme approfondissement.',
act: { zx: 0 },
ACT: {
  asym() {
    const h = [1, .5, .1, .01, .001][act.zx], g = 2 + 1 / h, d = 2 - 1 / h, f = x => 2 + 1 / (x - 1), X = x => 165 + (x - 1) * 38, Y = y => 100 - (y - 2) * 19; let a = '', b = '';
    for (let x = -3; x <= .79; x += .05) a += (a ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1); for (let x = 1.21; x <= 5; x += .05) b += (b ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1);
    const p = (x, y) => Math.abs(y - 2) < 5.1 ? `<circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="var(--orange)"/>` : '';
    return `<h3>Approche x de 1, des deux côtés</h3><svg viewBox="0 0 330 200" role="img" aria-label="Courbe de 2 + 1/(x − 1) et ses deux asymptotes"><path d="M165 4v192M10 100h312" stroke="var(--orange)" stroke-dasharray="5 4"/><path d="${a}${b}" fill="none" stroke="var(--bleu)" stroke-width="2.5"/>${p(1 + h, g)}${p(1 - h, d)}<text x="170" y="196">x = 1</text><text x="14" y="94">y = 2</text></svg><p>${T(R`Ici $f(x)=2+\dfrac1{x-1}$.`)} À droite : f(${nb(1 + h, 3)}) = <b>${nb(g, 0)}</b>. À gauche : f(${nb(1 - h, 3)}) = <b>${nb(d, 0)}</b>.</p><div class="rang">${act.zx < 4 ? bt('pasact', 'Se rapprocher de 1', 'asym,zx,1') : '<p>Les valeurs dépassent tout nombre donné : +∞ à droite, −∞ à gauche.</p>' + bt('pasact', 'Recommencer', 'asym,zx,=0', 'b2')}</div>`;
  }
},
COMP: {
  def: ['Limite à l’infini et asymptote horizontale', 1, 'Écris la phrase complète : limite, puis équation de la droite asymptote.'],
  pt: ['Limite en un point et asymptote verticale', 2, 'Refais le tableau de signes du dénominateur avant de conclure.'],
  op: ['Opérations sur les limites', 3, 'Écris la limite de chaque morceau avant de conclure par somme, produit ou quotient.'],
  ind: ['Formes indéterminées', 3, 'Refais l’exemple de la leçon 3 sans regarder, en factorisant par le terme dominant.'],
  cmp: ['Comparaison et gendarmes', 4, 'Écris l’encadrement, l’intervalle où il est vrai, puis le nom du théorème.'],
  exp: ['Exponentielle et croissances comparées', 4, 'Recopie les quatre limites de l’exponentielle et refais la démonstration de la leçon 4.']
},
LECONS: [
{ t: 'La limite à l’infini', min: 8, b: [
  ['p', R`On observe $f(x)$ quand $x$ devient aussi grand qu’on veut. La fonction doit être définie sur un intervalle de la forme $[a\,;+\infty[$.`],
  ['def', 'Limite finie en +∞', R`La fonction $f$ a pour limite le réel $\ell$ en $+\infty$ si tout intervalle ouvert contenant $\ell$ contient toutes les valeurs $f(x)$ pour $x$ assez grand. On note $\displaystyle\lim_{x\to+\infty}f(x)=\ell$.`],
  ['def', 'Asymptote horizontale', R`Si $\displaystyle\lim_{x\to+\infty}f(x)=\ell$, la droite d’équation $y=\ell$ est **asymptote horizontale** à la courbe de $f$ en $+\infty$. Même définition en $-\infty$.`],
  ['def', 'Limite infinie en +∞', R`La fonction $f$ a pour limite $+\infty$ en $+\infty$ si tout intervalle $[A\,;+\infty[$ contient toutes les valeurs $f(x)$ pour $x$ assez grand.`],
  ['tab', 'Limites de référence', [[R`$x^2$, $x^3$, $\sqrt x$, $\mathrm e^x$ en $+\infty$`, R`$+\infty$`], [R`$x^2$ en $-\infty$`, R`$+\infty$`], [R`$x^3$ en $-\infty$`, R`$-\infty$`], [R`$\dfrac1x$, $\dfrac1{x^2}$ en $\pm\infty$ ; $\dfrac1{\sqrt x}$ en $+\infty$`, '$0$'], [R`$\mathrm e^x$ en $-\infty$`, '$0$']]],
  ['ex', R`Soit $f$ la fonction définie sur $]0\,;+\infty[$ par $f(x)=3-\dfrac2x$. Étudier la limite de $f$ en $+\infty$ et interpréter graphiquement.`, [
    R`La fonction $f$ est définie sur $]0\,;+\infty[$ : on peut étudier sa limite en $+\infty$.`,
    R`On a $\displaystyle\lim_{x\to+\infty}\frac1x=0$. Par produit, $\displaystyle\lim_{x\to+\infty}\left(-\frac2x\right)=0$. Par somme, $\displaystyle\lim_{x\to+\infty}f(x)=3$.`,
    R`**Conclusion.** La droite d’équation $y=3$ est asymptote horizontale à la courbe de $f$ en $+\infty$.`]],
  ['piege', R`Une fonction n’a pas toujours une limite. Les fonctions $\cos$ et $\sin$ n’en ont pas en $+\infty$ : elles continuent d’osciller entre $-1$ et $1$.`]],
  k: { q: R`$\displaystyle\lim_{x\to-\infty}f(x)=-2$. Que peut-on dire de la courbe de $f$ ?`, o: [R`La droite d’équation $y=-2$ est asymptote horizontale en $-\infty$.`, R`La droite d’équation $x=-2$ est asymptote verticale.`, R`La courbe passe par le point $(-2\,;0)$.`], e: R`$-2$ est une limite de $f(x)$, donc une ordonnée : la droite est horizontale, d’équation $y=-2$.` } },

{ t: 'La limite en un point', min: 8, b: [
  ['p', R`On étudie aussi $f(x)$ quand $x$ s’approche d’un réel $a$ où la fonction n’est pas définie, par exemple une valeur qui annule un dénominateur.`],
  ['act', 'asym'],
  ['def', 'Limite finie en a', R`La fonction $f$ a pour limite le réel $\ell$ en $a$ si tout intervalle ouvert contenant $\ell$ contient toutes les valeurs $f(x)$ pour $x$ assez proche de $a$ dans l’ensemble de définition. On note $\displaystyle\lim_{x\to a}f(x)=\ell$.`],
  ['ex', R`Soit $f$ la fonction définie sur $\mathbb R\setminus\{3\}$ par $f(x)=\dfrac{x^2-9}{x-3}$. Étudier la limite de $f$ en $3$.`, [
    R`Le numérateur et le dénominateur tendent vers $0$ : on ne peut pas conclure directement.`,
    R`Pour tout réel $x\neq3$, $f(x)=\dfrac{(x-3)(x+3)}{x-3}=x+3$. Donc $\displaystyle\lim_{x\to3}f(x)=6$.`,
    R`**Conclusion.** La limite en $3$ est finie, alors que $f(3)$ n’existe pas. Il n’y a pas d’asymptote verticale.`]],
  ['def', 'Limite infinie en a', R`La fonction $f$ a pour limite $+\infty$ en $a$ si tout intervalle $[A\,;+\infty[$ contient toutes les valeurs $f(x)$ pour $x$ assez proche de $a$ dans l’ensemble de définition.
On distingue la limite **à droite** ($x>a$) et la limite **à gauche** ($x<a$), qui peuvent être différentes.`],
  ['def', 'Asymptote verticale', R`Si $f$ a une limite infinie en $a$, à gauche ou à droite, la droite d’équation $x=a$ est **asymptote verticale** à la courbe de $f$.`],
  ['meth', 'Quotient dont le dénominateur tend vers 0', R`**1.** Calcule la limite du numérateur. Elle doit être non nulle.
**2.** Étudie le **signe** du dénominateur de chaque côté de $a$.
**3.** Conclus avec la règle des signes, à gauche puis à droite.`],
  ['ex', R`Soit $f$ la fonction définie sur $\mathbb R\setminus\{2\}$ par $f(x)=\dfrac{x-5}{x-2}$. Étudier les limites de $f$ en $2$ et interpréter.`, [
    R`On a $\displaystyle\lim_{x\to2}(x-5)=-3$ et $\displaystyle\lim_{x\to2}(x-2)=0$.`,
    R`**À droite.** Pour tout $x>2$, $x-2>0$. Le numérateur tend vers $-3<0$ et le dénominateur tend vers $0$ en restant positif. Par quotient, $\displaystyle\lim_{\substack{x\to2\\x>2}}f(x)=-\infty$.`,
    R`**À gauche.** Pour tout $x<2$, $x-2<0$. Par quotient, $\displaystyle\lim_{\substack{x\to2\\x<2}}f(x)=+\infty$.`,
    R`**Conclusion.** La droite d’équation $x=2$ est asymptote verticale à la courbe de $f$.`]],
  ['piege', R`On n’écrit jamais « $\dfrac{-3}{0}$ » sur une copie. On écrit que le dénominateur tend vers $0$ en restant positif, ou en restant négatif.`]],
  k: { q: R`Soit $f(x)=\dfrac{4}{3-x}$ pour $x\neq3$. Quelle est la limite de $f$ en $3$ à droite ?`, o: [R`$-\infty$`, R`$+\infty$`, '$0$'], e: R`Pour $x>3$, $3-x<0$. Le numérateur vaut $4>0$ et le dénominateur tend vers $0$ en restant négatif : la limite est $-\infty$.` } },

{ t: 'Opérations et formes indéterminées', min: 10, b: [
  ['p', R`Les règles sont les mêmes que pour les suites : elles valent en $+\infty$, en $-\infty$ et en un réel $a$.`],
  ['tab', 'Opérations (ℓ et ℓ′ réels)', [[R`$f\to\ell$ et $g\to\ell'$`, R`somme : $\ell+\ell'$ ; produit : $\ell\ell'$ ; quotient : $\dfrac\ell{\ell'}$ si $\ell'\neq0$`], [R`$f\to\ell$ et $g\to\pm\infty$`, R`somme : $\pm\infty$ ; quotient $\dfrac fg$ : $0$ ; produit : $\pm\infty$ si $\ell\neq0$, avec la règle des signes`], [R`$f\to+\infty$ et $g\to+\infty$`, R`somme et produit : $+\infty$`], [R`$f\to+\infty$ et $g\to-\infty$`, R`produit : $-\infty$ ; somme : forme indéterminée`], [R`$f\to\pm\infty$ et $g\to\ell'\neq0$`, R`quotient $\dfrac fg$ : $\pm\infty$, avec la règle des signes`], [R`$f\to\ell\neq0$ ou $f\to\pm\infty$, et $g\to0$ en gardant un signe constant`, R`quotient $\dfrac fg$ : $\pm\infty$, avec la règle des signes`]]],
  ['piege', R`**Quatre formes indéterminées** : « $\infty-\infty$ », « $0\times\infty$ », « $\dfrac\infty\infty$ » et « $\dfrac00$ ». Il faut transformer l’expression avant de conclure.`],
  ['meth', 'Factoriser par le terme prépondérant', R`En $+\infty$ ou en $-\infty$, mets en facteur la plus grande puissance de $x$, au numérateur et au dénominateur. Précise que $x\neq0$.`],
  ['ex', R`Soit $f$ la fonction définie sur $\mathbb R$ par $f(x)=\dfrac{2x^2-5x}{x^2+3}$. Déterminer la limite de $f$ en $-\infty$.`, [
    R`Le numérateur et le dénominateur tendent vers $+\infty$ : c’est une forme indéterminée.`,
    R`Pour tout réel $x<0$, $f(x)=\dfrac{x^2\left(2-\frac5x\right)}{x^2\left(1+\frac3{x^2}\right)}=\dfrac{2-\frac5x}{1+\frac3{x^2}}$.`,
    R`Or $\displaystyle\lim_{x\to-\infty}\frac5x=0$ et $\displaystyle\lim_{x\to-\infty}\frac3{x^2}=0$. Par somme, le numérateur tend vers $2$ et le dénominateur vers $1$.`,
    R`**Conclusion.** Par quotient, $\displaystyle\lim_{x\to-\infty}f(x)=2$. La droite d’équation $y=2$ est asymptote horizontale en $-\infty$.`]],
  ['th', 'Limite d’une fonction composée', R`Si $\displaystyle\lim_{x\to a}u(x)=b$ et $\displaystyle\lim_{X\to b}g(X)=c$, alors $\displaystyle\lim_{x\to a}g(u(x))=c$. Ici, $a$, $b$ et $c$ sont des réels, $+\infty$ ou $-\infty$.`],
  ['ex', R`Déterminer la limite en $+\infty$ de la fonction $g$ définie sur $\mathbb R$ par $g(x)=\mathrm e^{-3x+1}$.`, [
    R`On pose $X=-3x+1$. On a $\displaystyle\lim_{x\to+\infty}(-3x+1)=-\infty$.`,
    R`Or $\displaystyle\lim_{X\to-\infty}\mathrm e^X=0$.`,
    R`**Conclusion.** Par composition, $\displaystyle\lim_{x\to+\infty}g(x)=0$.`]]],
  k: { q: R`Quelle est la limite en $-\infty$ de $x^3+4x^2$ ?`, o: [R`$-\infty$`, R`$+\infty$`, R`Elle n’existe pas : c’est une forme indéterminée.`], e: R`Pour $x\neq0$, $x^3+4x^2=x^3\left(1+\dfrac4x\right)$. La parenthèse tend vers $1$ et $x^3$ tend vers $-\infty$ : par produit, la limite est $-\infty$.` } },

{ t: 'Comparer, et l’exponentielle', min: 11, b: [
  ['th', 'Comparaison et gendarmes', R`Soit $\ell$ un réel. Si, pour $x$ assez grand :
• $f(x)\geqslant g(x)$ et $\displaystyle\lim_{x\to+\infty}g(x)=+\infty$, alors $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$ ;
• $f(x)\leqslant g(x)$ et $\displaystyle\lim_{x\to+\infty}g(x)=-\infty$, alors $\displaystyle\lim_{x\to+\infty}f(x)=-\infty$ ;
• $g(x)\leqslant f(x)\leqslant h(x)$, avec $g$ et $h$ de même limite $\ell$, alors $\displaystyle\lim_{x\to+\infty}f(x)=\ell$.`],
  ['ex', R`Déterminer la limite en $+\infty$ de la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=\dfrac{\sin x}x$.`, [
    R`Soit $x$ un réel strictement positif. On a $-1\leqslant\sin x\leqslant1$. En divisant par $x>0$ : $-\dfrac1x\leqslant f(x)\leqslant\dfrac1x$.`,
    R`Or $\displaystyle\lim_{x\to+\infty}\left(-\frac1x\right)=0$ et $\displaystyle\lim_{x\to+\infty}\frac1x=0$.`,
    R`**Conclusion.** D’après le théorème des gendarmes, $\displaystyle\lim_{x\to+\infty}f(x)=0$.`]],
  ['dem', 'Démonstration au programme : limites de l’exponentielle', [
    R`Soit $g$ la fonction définie sur $\mathbb R$ par $g(x)=\mathrm e^x-x$. Elle est dérivable sur $\mathbb R$ et, pour tout réel $x$, $g'(x)=\mathrm e^x-1$. Donc $g'(x)\geqslant0$ si et seulement si $x\geqslant0$ : $g$ a pour minimum $g(0)=1$ sur $\mathbb R$.`,
    R`Ainsi, pour tout réel $x$, $\mathrm e^x-x\geqslant1>0$, donc $\mathrm e^x>x$. Or $\displaystyle\lim_{x\to+\infty}x=+\infty$. Par comparaison, $\displaystyle\lim_{x\to+\infty}\mathrm e^x=+\infty$.`,
    R`En $-\infty$, on pose $X=-x$ : $\mathrm e^x=\dfrac1{\mathrm e^X}$, et $X$ tend vers $+\infty$ quand $x$ tend vers $-\infty$. Par quotient, $\displaystyle\lim_{x\to-\infty}\mathrm e^x=0$.`]],
  ['th', 'Croissances comparées', R`Pour tout entier naturel $n$ : $\displaystyle\lim_{x\to+\infty}\frac{\mathrm e^x}{x^n}=+\infty$ et $\displaystyle\lim_{x\to-\infty}x^n\mathrm e^x=0$.
« L’exponentielle l’emporte sur les puissances. »`],
  ['dem', 'Démonstration au programme : eˣ/xⁿ en +∞', [
    R`**Cas $n=1$.** Soit $\varphi$ la fonction définie sur $[0\,;+\infty[$ par $\varphi(x)=\mathrm e^x-\dfrac{x^2}2$. Elle est dérivable et $\varphi'(x)=\mathrm e^x-x>0$, d’après la démonstration précédente. Donc $\varphi$ est strictement croissante sur $[0\,;+\infty[$.`,
    R`Pour tout réel $x>0$, $\varphi(x)>\varphi(0)=1>0$, donc $\mathrm e^x>\dfrac{x^2}2$. En divisant par $x>0$ : $\dfrac{\mathrm e^x}x>\dfrac x2$. Par comparaison, $\displaystyle\lim_{x\to+\infty}\frac{\mathrm e^x}x=+\infty$.`,
    R`**Cas $n\geqslant2$.** Pour tout réel $x>0$, $\dfrac{\mathrm e^x}{x^n}=\left(\dfrac{\mathrm e^{x/n}}x\right)^n=\left(\dfrac1n\times\dfrac{\mathrm e^{x/n}}{x/n}\right)^n$.`,
    R`On pose $X=\dfrac xn$, qui tend vers $+\infty$. D’après le cas $n=1$, $\dfrac{\mathrm e^X}X$ tend vers $+\infty$. Comme $\dfrac1n>0$, par produit puis par composition avec la puissance $n$, $\displaystyle\lim_{x\to+\infty}\frac{\mathrm e^x}{x^n}=+\infty$.`]],
  ['ex', R`Déterminer la limite en $+\infty$ de la fonction $f$ définie sur $\mathbb R$ par $f(x)=(x+3)\mathrm e^{-x}$.`, [
    R`$x+3$ tend vers $+\infty$ et $\mathrm e^{-x}$ tend vers $0$ : c’est une forme indéterminée « $0\times\infty$ ». On transforme.`,
    R`Pour tout réel $x>0$, $f(x)=x\,\mathrm e^{-x}+3\,\mathrm e^{-x}=\dfrac1{\frac{\mathrm e^x}x}+3\,\mathrm e^{-x}$.`,
    R`Par croissances comparées, $\displaystyle\lim_{x\to+\infty}\frac{\mathrm e^x}x=+\infty$, donc le premier terme tend vers $0$. De plus, $\displaystyle\lim_{x\to+\infty}3\,\mathrm e^{-x}=0$.`,
    R`**Conclusion.** Par somme, $\displaystyle\lim_{x\to+\infty}f(x)=0$ : l’axe des abscisses est asymptote horizontale en $+\infty$.`]]],
  k: { q: R`Quelle est la limite en $-\infty$ de $x^2\,\mathrm e^x$ ?`, o: ['$0$', R`$+\infty$`, R`$-\infty$`], e: R`$x^2$ tend vers $+\infty$ et $\mathrm e^x$ vers $0$ : c’est une forme indéterminée. Par croissances comparées, l’exponentielle l’emporte et la limite est $0$.` } },

{ t: 'Rédiger une limite sans perdre de points', min: 6, b: [
  ['p', R`Une limite se justifie. Le correcteur cherche trois choses : l’ensemble de définition, l’opération ou le théorème utilisé, et la phrase d’interprétation.`],
  ['av', R`$\lim f=3$ donc asymptote $3$.`, R`On a $\displaystyle\lim_{x\to+\infty}f(x)=3$, donc la droite d’équation $y=3$ est asymptote horizontale à la courbe de $f$ en $+\infty$.`, R`On précise où l’on prend la limite, et on donne une **équation** de droite.`],
  ['av', R`$\dfrac{x^2}{x^2}=1$ donc la limite est $1$.`, R`Pour tout réel $x>0$, on factorise par $x^2$, puis on donne la limite de chaque terme et on conclut par quotient.`, R`Une limite ne se lit pas : la factorisation doit être écrite, avec la condition sur $x$.`],
  ['av', R`$\dfrac{1}{0^+}=+\infty$`, R`Pour tout $x>2$, $x-2>0$ et $\displaystyle\lim_{x\to2}(x-2)=0$. Par quotient, $\displaystyle\lim_{\substack{x\to2\\x>2}}\frac1{x-2}=+\infty$.`, R`On justifie le signe du dénominateur, sans diviser par $0$.`],
  ['av', R`L’exponentielle gagne, donc $0$.`, R`Par croissances comparées, $\displaystyle\lim_{x\to-\infty}x\,\mathrm e^x=0$.`, R`On cite la propriété par son nom et on écrit la limite utilisée.`]],
  k: { q: R`Quelle phrase est rédigée correctement ?`, o: [R`$\displaystyle\lim_{x\to+\infty}f(x)=0$, donc la droite d’équation $y=0$ est asymptote horizontale à la courbe de $f$ en $+\infty$.`, R`$f$ tend vers $0$, donc $0$ est asymptote.`, R`$\displaystyle\lim_{x\to+\infty}f(x)=0$, donc la courbe de $f$ coupe l’axe des abscisses.`], e: R`Il faut la limite complète et l’équation de la droite. Une courbe peut s’approcher de l’axe des abscisses sans jamais le couper.` } }
],
QUESTIONS: [
['def','cou',R`$\displaystyle\lim_{x\to+\infty}f(x)=5$. Quelle droite est asymptote à la courbe de $f$ ?`,[R`La droite d’équation $y=5$`,R`La droite d’équation $x=5$`,R`La droite d’équation $y=5x$`,R`Aucune, car $5$ n’est pas infini`],R`Limite finie en l’infini : asymptote horizontale, d’équation $y=5$.`],
['def','cou',R`Que signifie $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$ ?`,[R`Tout intervalle $[A\,;+\infty[$ contient $f(x)$ pour tout $x$ assez grand.`,R`La fonction $f$ est croissante sur $\mathbb R$.`,R`Pour tout réel $x$, $f(x)\geqslant x$.`,R`$f(x)$ dépasse $1000$ pour au moins une valeur de $x$.`],R`Il faut dépasser **tout** réel $A$, et rester au-dessus. Une fonction peut tendre vers $+\infty$ sans être croissante, comme $x+2\sin x$.`],
['def','cou',R`Quelle fonction n’a pas de limite en $+\infty$ ?`,[R`$x\mapsto\cos x$`,R`$x\mapsto\dfrac{\cos x}x$`,R`$x\mapsto\mathrm e^{-x}$`,R`$x\mapsto x+\cos x$`],R`$\cos x$ oscille entre $-1$ et $1$. Les autres tendent vers $0$, $0$ et $+\infty$.`],
['def','cal',R`Quelle est la limite en $-\infty$ de $f(x)=4-\dfrac3{x^2}$ ?`,['$4$',R`$+\infty$`,'$1$',R`$-\infty$`],R`$\displaystyle\lim_{x\to-\infty}\frac3{x^2}=0$. Par somme, la limite est $4$.`],

['pt','rai',R`Quelle est la limite de $\dfrac{-2}{x-1}$ en $1$ à droite ?`,[R`$-\infty$`,R`$+\infty$`,'$0$','$-2$'],R`Pour $x>1$, $x-1>0$ et $x-1$ tend vers $0$. Le numérateur est négatif : la limite est $-\infty$.`],
['pt','cou',R`$\displaystyle\lim_{\substack{x\to-4\\x>-4}}f(x)=+\infty$. Que peut-on dire de la courbe de $f$ ?`,[R`La droite d’équation $x=-4$ est asymptote verticale.`,R`La droite d’équation $y=-4$ est asymptote horizontale.`,R`La courbe passe par le point d’abscisse $-4$.`,R`Il n’y a pas d’asymptote, car on ne connaît pas la limite à gauche.`],R`Une limite infinie d’un seul côté suffit pour une asymptote verticale.`],
['pt','rai',R`Quelle est la limite de $\dfrac1{(x-3)^2}$ en $3$ ?`,[R`$+\infty$, des deux côtés`,R`$+\infty$ à droite et $-\infty$ à gauche`,'$0$',R`$\dfrac19$`],R`$(x-3)^2$ tend vers $0$ et reste strictement positif pour tout $x\neq3$ : la limite est $+\infty$ des deux côtés.`],
['pt','hyp',R`Soit $f(x)=\dfrac{x+1}{x^2-4}$. Où chercher des asymptotes verticales ?`,[R`En $-2$ et en $2$`,R`En $-1$`,R`En $4$`,R`En $-1$, en $-2$ et en $2$`],R`$f$ est définie sur $\mathbb R\setminus\{-2\,;2\}$. En $-2$ et en $2$, le dénominateur s’annule et le numérateur ne s’annule pas.`],

['op','cal',R`Quelle est la limite en $+\infty$ de $(1-x)\,\mathrm e^x$ ?`,[R`$-\infty$`,R`$+\infty$`,'$0$',R`C’est une forme indéterminée.`],R`$1-x$ tend vers $-\infty$ et $\mathrm e^x$ vers $+\infty$ : par produit, la limite est $-\infty$.`],
['op','cal',R`Quelle est la limite en $+\infty$ de $\dfrac{3}{\mathrm e^x+1}$ ?`,['$0$','$3$',R`$\dfrac32$`,R`$+\infty$`],R`Le dénominateur tend vers $+\infty$ et le numérateur est constant : par quotient, la limite est $0$.`],
['op','cal',R`Quelle est la limite en $+\infty$ de $\mathrm e^{2-x}$ ?`,['$0$',R`$+\infty$`,R`$\mathrm e^2$`,R`$-\infty$`],R`$2-x$ tend vers $-\infty$ et $\displaystyle\lim_{X\to-\infty}\mathrm e^X=0$. Par composition, la limite est $0$.`],
['op','cal',R`Quelle est la limite en $0$ à droite de $\mathrm e^{1/x}$ ?`,[R`$+\infty$`,'$1$','$0$',R`$\mathrm e$`],R`$\dfrac1x$ tend vers $+\infty$ en $0$ à droite et $\displaystyle\lim_{X\to+\infty}\mathrm e^X=+\infty$ : par composition, la limite est $+\infty$.`],

['ind','cou',R`Quel cas est une forme indéterminée ?`,[R`$f\to0$ et $g\to+\infty$, pour le produit $fg$`,R`$f\to0$ et $g\to+\infty$, pour le quotient $\dfrac fg$`,R`$f\to-\infty$ et $g\to-\infty$, pour la somme $f+g$`,R`$f\to3$ et $g\to-\infty$, pour le produit $fg$`],R`« $0\times\infty$ » est indéterminée. Les autres limites sont $0$, $-\infty$ et $-\infty$.`],
['ind','cal',R`Quelle est la limite en $+\infty$ de $\dfrac{x^2+1}{3x^3-x}$ ?`,['$0$',R`$\dfrac13$`,R`$+\infty$`,'$-1$'],R`Pour $x>1$, le quotient vaut $\dfrac{x^2\left(1+\frac1{x^2}\right)}{x^3\left(3-\frac1{x^2}\right)}=\dfrac1x\times\dfrac{1+\frac1{x^2}}{3-\frac1{x^2}}$. Il tend vers $0\times\dfrac13=0$.`],
['ind','cal',R`Quelle est la limite en $+\infty$ de $x-\sqrt x$ ?`,[R`$+\infty$`,'$0$',R`$-\infty$`,'$1$'],R`Pour $x>0$, $x-\sqrt x=x\left(1-\dfrac1{\sqrt x}\right)$. La parenthèse tend vers $1$ : par produit, la limite est $+\infty$.`],
['ind','rai',R`Pour lever l’indétermination de $\dfrac{5x^2-x}{2x^2+7}$ en $-\infty$, que faut-il écrire ?`,[R`Pour tout réel $x<0$, on factorise par $x^2$ en haut et en bas.`,R`On remplace $x$ par $-\infty$.`,R`On dit que les $x^2$ se simplifient, donc la limite est $\dfrac52$.`,R`On dérive le numérateur et le dénominateur.`],R`La factorisation justifie tout : on obtient $\dfrac{5-\frac1x}{2+\frac7{x^2}}$, qui tend vers $\dfrac52$. Le résultat seul ne suffit pas.`],

['cmp','rai',R`Pour tout réel $x\geqslant1$, $f(x)\leqslant-x^2$. Que peut-on conclure ?`,[R`$\displaystyle\lim_{x\to+\infty}f(x)=-\infty$`,R`$\displaystyle\lim_{x\to+\infty}f(x)=+\infty$`,R`$f$ est décroissante sur $[1\,;+\infty[$.`,R`On ne peut rien conclure.`],R`$-x^2$ tend vers $-\infty$ et $f(x)$ est en dessous : par comparaison, $f(x)$ tend vers $-\infty$.`],
['cmp','cal',R`Quelle est la limite en $+\infty$ de $2+\dfrac{\cos x}{x^2}$ ?`,['$2$','$3$',R`Elle n’existe pas.`,R`$+\infty$`],R`Pour $x>0$, $2-\dfrac1{x^2}\leqslant2+\dfrac{\cos x}{x^2}\leqslant2+\dfrac1{x^2}$. D’après le théorème des gendarmes, la limite est $2$.`],
['cmp','rai',R`Comment justifier que $x+\sin x$ tend vers $+\infty$ en $+\infty$ ?`,[R`Pour tout réel $x$, $x+\sin x\geqslant x-1$, puis comparaison.`,R`$\sin x$ tend vers $1$, puis somme.`,R`$\sin x$ tend vers $0$, puis somme.`,R`Avec le théorème des gendarmes.`],R`$\sin x$ n’a pas de limite : on ne peut pas utiliser la somme. La minoration par $x-1$ suffit. Les gendarmes servent pour une limite finie.`],
['cmp','hyp',R`Pour tout réel $x>0$, $1\leqslant f(x)\leqslant1+x$. Que peut-on dire de la limite de $f$ en $+\infty$ ?`,[R`Rien : les deux bornes n’ont pas la même limite.`,R`Elle vaut $1$.`,R`Elle vaut $+\infty$.`,R`Elle existe, mais on ne connaît pas sa valeur.`],R`$1$ et $1+x$ tendent vers $1$ et $+\infty$ : l’hypothèse des gendarmes n’est pas vérifiée. En $0$, en revanche, l’encadrement donnerait la limite $1$.`],

['exp','cou',R`Quelle est la limite en $+\infty$ de $\dfrac{\mathrm e^x}{x^5}$ ?`,[R`$+\infty$`,'$0$','$1$',R`C’est une forme indéterminée, donc il n’y a pas de limite.`],R`Par croissances comparées, l’exponentielle l’emporte sur toute puissance de $x$.`],
['exp','cal',R`Quelle est la limite en $+\infty$ de $\mathrm e^x-x$ ?`,[R`$+\infty$`,'$0$','$1$',R`$-\infty$`],R`Pour $x>0$, $\mathrm e^x-x=x\left(\dfrac{\mathrm e^x}x-1\right)$. Par croissances comparées, la parenthèse tend vers $+\infty$, donc le produit aussi.`],
['exp','cal',R`Quelle est la limite en $-\infty$ de $(x+2)\,\mathrm e^x$ ?`,['$0$',R`$-\infty$`,R`$+\infty$`,'$2$'],R`$(x+2)\,\mathrm e^x=x\,\mathrm e^x+2\,\mathrm e^x$. Par croissances comparées, $x\,\mathrm e^x$ tend vers $0$, et $2\,\mathrm e^x$ aussi. Par somme, la limite est $0$.`],
['exp','cal',R`Quelle est la limite en $+\infty$ de $\dfrac{\mathrm e^x-1}{\mathrm e^x+2}$ ?`,['$1$','$0$',R`$-\dfrac12$`,R`$+\infty$`],R`On factorise par $\mathrm e^x>0$ : $\dfrac{1-\mathrm e^{-x}}{1+2\mathrm e^{-x}}$. Comme $\mathrm e^{-x}$ tend vers $0$, la limite est $1$.`]
],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Quatre limites et leurs asymptotes', min: 25, intro: 'Dans chaque cas, étudie la limite demandée. Interprète le résultat quand il donne une asymptote.', q: [
  { s: 'ind', q: R`**1.** $f$ est définie sur $\mathbb R$ par $f(x)=\dfrac{1-6x^2}{2x^2+x+1}$. Limite en $+\infty$.`, h: R`Factorise par $x^2$, pour $x>0$.`, c: [
    R`Pour tout réel $x>0$, $f(x)=\dfrac{x^2\left(\frac1{x^2}-6\right)}{x^2\left(2+\frac1x+\frac1{x^2}\right)}=\dfrac{\frac1{x^2}-6}{2+\frac1x+\frac1{x^2}}$.`,
    R`Or $\displaystyle\lim_{x\to+\infty}\frac1x=0$ et $\displaystyle\lim_{x\to+\infty}\frac1{x^2}=0$. Par somme, le numérateur tend vers $-6$ et le dénominateur vers $2$.`,
    R`**Conclusion.** Par quotient, $\displaystyle\lim_{x\to+\infty}f(x)=-3$. La droite d’équation $y=-3$ est asymptote horizontale à la courbe de $f$ en $+\infty$.`], g: [[1, 'J’ai précisé x > 0 (ou x ≠ 0) avant de factoriser.', 'hyp'], [3, 'La factorisation et la limite −3 sont justes.', 'cal'], [1, 'J’ai donné l’équation y = −3 de l’asymptote.', 'con']] },
  { s: 'pt', q: R`**2.** $g$ est définie sur $]-1\,;+\infty[$ par $g(x)=\dfrac{x-2}{x+1}$. Limite en $-1$.`, h: R`Quel est le signe de $x+1$ sur $]-1\,;+\infty[$ ?`, c: [
    R`On a $\displaystyle\lim_{x\to-1}(x-2)=-3$ et $\displaystyle\lim_{x\to-1}(x+1)=0$.`,
    R`Pour tout $x\in\,]-1\,;+\infty[$, $x+1>0$. Le numérateur tend vers un nombre négatif et le dénominateur tend vers $0$ en restant positif.`,
    R`**Conclusion.** Par quotient, $\displaystyle\lim_{\substack{x\to-1\\x>-1}}g(x)=-\infty$. La droite d’équation $x=-1$ est asymptote verticale à la courbe de $g$.`], g: [[2, 'J’ai justifié le signe de x + 1 sur l’intervalle.', 'rai'], [2, 'J’ai trouvé −∞, sans écrire de division par 0.', 'cal'], [1, 'J’ai donné l’équation x = −1 de l’asymptote.', 'con']] },
  { s: 'cmp', q: R`**3.** $h$ est définie sur $]0\,;+\infty[$ par $h(x)=\dfrac{3x+\cos x}x$. Limite en $+\infty$.`, h: R`Écris $h(x)=3+\dfrac{\cos x}x$, puis encadre.`, c: [
    R`Soit $x$ un réel strictement positif. $h(x)=3+\dfrac{\cos x}x$ et $-1\leqslant\cos x\leqslant1$. En divisant par $x>0$ puis en ajoutant $3$ : $3-\dfrac1x\leqslant h(x)\leqslant3+\dfrac1x$.`,
    R`Or $\displaystyle\lim_{x\to+\infty}\left(3-\frac1x\right)=3$ et $\displaystyle\lim_{x\to+\infty}\left(3+\frac1x\right)=3$.`,
    R`**Conclusion.** D’après le théorème des gendarmes, $\displaystyle\lim_{x\to+\infty}h(x)=3$. La droite d’équation $y=3$ est asymptote horizontale en $+\infty$.`], g: [[2, 'J’ai écrit l’encadrement en précisant x > 0.', 'hyp'], [2, 'J’ai donné les deux limites et cité le théorème des gendarmes.', 'rai'], [1, 'J’ai conclu avec l’asymptote.', 'con']] },
  { s: 'exp', q: R`**4.** $k$ est définie sur $\mathbb R$ par $k(x)=(2x-1)\,\mathrm e^x$. Limite en $-\infty$.`, h: R`Développe, puis utilise les croissances comparées.`, c: [
    R`$2x-1$ tend vers $-\infty$ et $\mathrm e^x$ tend vers $0$ : c’est une forme indéterminée.`,
    R`Pour tout réel $x$, $k(x)=2x\,\mathrm e^x-\mathrm e^x$. Par croissances comparées, $\displaystyle\lim_{x\to-\infty}x\,\mathrm e^x=0$. De plus, $\displaystyle\lim_{x\to-\infty}\mathrm e^x=0$.`,
    R`**Conclusion.** Par produit et par somme, $\displaystyle\lim_{x\to-\infty}k(x)=0$. L’axe des abscisses est asymptote horizontale en $-\infty$.`], g: [[1, 'J’ai développé pour lever l’indétermination.', 'rai'], [2, 'J’ai cité les croissances comparées avec la limite utilisée.', 'cou'], [2, 'J’ai trouvé 0 et conclu par une phrase.', 'con']] }] },

{ id: 'typebac', niv: 'Type bac', t: 'Une exponentielle, puis un modèle', min: 50, bac: 1, intro: R`**Partie A.** Soit $f$ la fonction définie sur $\mathbb R$ par $f(x)=(x^2-2x)\,\mathrm e^{-x}$.
**Partie B.** La surface d’un étang couverte par des nénuphars, en milliers de m², est modélisée par $p(t)=\dfrac5{1+4\,\mathrm e^{-t}}$, où $t\geqslant0$ est le temps en mois.`, q: [
  { s: 'op', q: R`**A. 1.** Déterminer la limite de $f$ en $-\infty$.`, h: R`Cherche la limite de chaque facteur. Pour $x^2-2x$, factorise.`, c: [
    R`Pour tout réel $x<0$, $x^2-2x=x^2\left(1-\dfrac2x\right)$. Or $\displaystyle\lim_{x\to-\infty}x^2=+\infty$ et $\displaystyle\lim_{x\to-\infty}\left(1-\frac2x\right)=1$. Par produit, $\displaystyle\lim_{x\to-\infty}(x^2-2x)=+\infty$.`,
    R`De plus, $\displaystyle\lim_{x\to-\infty}(-x)=+\infty$ et $\displaystyle\lim_{X\to+\infty}\mathrm e^X=+\infty$. Par composition, $\displaystyle\lim_{x\to-\infty}\mathrm e^{-x}=+\infty$.`,
    R`**Conclusion.** Par produit, $\displaystyle\lim_{x\to-\infty}f(x)=+\infty$.`], g: [[1, 'J’ai justifié la limite de x² − 2x.', 'rai'], [1, 'J’ai justifié la limite de e⁻ˣ par composition.', 'rai'], [0.5, 'J’ai conclu : +∞.', 'con']] },
  { s: 'exp', q: R`**A. 2.** Déterminer la limite de $f$ en $+\infty$ et interpréter graphiquement.`, h: R`Écris $f(x)=\dfrac{x^2}{\mathrm e^x}-2\,\dfrac x{\mathrm e^x}$.`, c: [
    R`Pour tout réel $x>0$, $f(x)=\dfrac{x^2}{\mathrm e^x}-2\times\dfrac x{\mathrm e^x}$.`,
    R`Par croissances comparées, $\displaystyle\lim_{x\to+\infty}\frac{\mathrm e^x}{x^2}=+\infty$ et $\displaystyle\lim_{x\to+\infty}\frac{\mathrm e^x}x=+\infty$. En passant à l’inverse, $\displaystyle\lim_{x\to+\infty}\frac{x^2}{\mathrm e^x}=0$ et $\displaystyle\lim_{x\to+\infty}\frac x{\mathrm e^x}=0$.`,
    R`**Conclusion.** Par produit et par somme, $\displaystyle\lim_{x\to+\infty}f(x)=0$. La droite d’équation $y=0$ est asymptote horizontale à la courbe de $f$ en $+\infty$.`], g: [[1, 'J’ai transformé l’expression pour faire apparaître eˣ/x² et eˣ/x.', 'rai'], [1, 'J’ai cité les croissances comparées.', 'cou'], [0.5, 'J’ai donné l’équation de l’asymptote.', 'con']] },
  { s: 'exp', q: R`**A. 3.** On admet que $f$ est dérivable sur $\mathbb R$. Montrer que, pour tout réel $x$, $f'(x)=(-x^2+4x-2)\,\mathrm e^{-x}$.`, h: R`C’est un produit $uv$, avec $v(x)=\mathrm e^{-x}$ et $v'(x)=-\mathrm e^{-x}$.`, c: [
    R`Pour tout réel $x$, $f(x)=u(x)v(x)$ avec $u(x)=x^2-2x$ et $v(x)=\mathrm e^{-x}$. On a $u'(x)=2x-2$ et $v'(x)=-\mathrm e^{-x}$.`,
    R`Donc $f'(x)=u'(x)v(x)+u(x)v'(x)=(2x-2)\,\mathrm e^{-x}-(x^2-2x)\,\mathrm e^{-x}=(2x-2-x^2+2x)\,\mathrm e^{-x}$.`,
    R`**Conclusion.** Pour tout réel $x$, $f'(x)=(-x^2+4x-2)\,\mathrm e^{-x}$.`], g: [[1, 'J’ai cité la formule du produit avec u, v, u′ et v′.', 'cou'], [1, 'Le calcul est complet jusqu’à la forme demandée.', 'cal']] },
  { s: 'op', q: R`**A. 4.** Dresser le tableau de variations de $f$ sur $\mathbb R$, avec les limites.`, h: R`$\mathrm e^{-x}>0$ : le signe de $f'(x)$ est celui du trinôme.`, c: [
    R`Pour tout réel $x$, $\mathrm e^{-x}>0$, donc $f'(x)$ a le signe de $-x^2+4x-2$. Le discriminant vaut $16-8=8>0$ et les racines sont $x_1=2-\sqrt2$ et $x_2=2+\sqrt2$. Le coefficient de $x^2$ est négatif : le trinôme est positif entre les racines et négatif à l’extérieur.`,
    R`Donc $f$ est strictement décroissante sur $]-\infty\,;2-\sqrt2]$, strictement croissante sur $[2-\sqrt2\,;2+\sqrt2]$ et strictement décroissante sur $[2+\sqrt2\,;+\infty[$.`,
    R`Valeurs approchées : $f(2-\sqrt2)\approx-0{,}46$ et $f(2+\sqrt2)\approx0{,}16$.`,
    R`**Conclusion.** Dans le tableau, $f$ descend de $+\infty$ à $f(2-\sqrt2)$, monte jusqu’à $f(2+\sqrt2)$, puis descend vers $0$.`], g: [[1, 'J’ai justifié le signe de f′(x) par e⁻ˣ > 0.', 'rai'], [1.5, 'Les racines et le signe du trinôme sont justes.', 'cal'], [1.5, 'Le tableau contient les variations, les limites et les deux extremums.', 'con']] },
  { s: 'op', q: R`**B. 1.** Calculer $p(0)$, puis déterminer la limite de $p$ en $+\infty$. Interpréter dans le contexte.`, h: R`$\mathrm e^{-t}$ tend vers $0$.`, c: [
    R`$p(0)=\dfrac5{1+4}=1$ : au début, les nénuphars couvrent $1\,000$ m².`,
    R`On a $\displaystyle\lim_{t\to+\infty}\mathrm e^{-t}=0$. Par produit et par somme, $\displaystyle\lim_{t\to+\infty}(1+4\,\mathrm e^{-t})=1$. Par quotient, $\displaystyle\lim_{t\to+\infty}p(t)=5$.`,
    R`**Conclusion.** Selon ce modèle, la surface couverte se rapproche de $5\,000$ m² au bout d’un temps assez long.`], g: [[1, 'p(0) = 1, avec l’unité : 1 000 m².', 'cal'], [1, 'La limite 5 est justifiée.', 'rai'], [1, 'J’ai interprété la limite par une phrase, avec l’unité.', 'con']] },
  { s: 'op', q: R`**B. 2.** Montrer que $p$ est strictement croissante sur $[0\,;+\infty[$.`, h: R`Dérive un quotient de la forme $\dfrac5v$.`, c: [
    R`La fonction $p$ est dérivable sur $[0\,;+\infty[$, comme quotient de fonctions dérivables dont le dénominateur $v(t)=1+4\,\mathrm e^{-t}$ est strictement positif. On a $v'(t)=-4\,\mathrm e^{-t}$.`,
    R`Pour tout réel $t\geqslant0$, $p'(t)=-\dfrac{5v'(t)}{v(t)^2}=\dfrac{20\,\mathrm e^{-t}}{(1+4\,\mathrm e^{-t})^2}$. Or $\mathrm e^{-t}>0$ et le dénominateur est un carré strictement positif, donc $p'(t)>0$.`,
    R`**Conclusion.** La fonction $p$ est strictement croissante sur $[0\,;+\infty[$.`], g: [[1, 'J’ai justifié que p est dérivable et que le dénominateur ne s’annule pas.', 'hyp'], [1.5, 'La dérivée est juste.', 'cal'], [0.5, 'J’ai justifié son signe et conclu sur l’intervalle.', 'con']] },
  { s: 'def', q: R`**B. 3.** Au bout de combien de mois entiers la surface dépasse-t-elle $4\,900$ m² pour la première fois ? Que vaut la surface à cette date ?`, h: R`Cherche le plus petit entier $n$ tel que $p(n)>4{,}9$, à la calculatrice.`, c: [
    R`La surface dépasse $4\,900$ m² quand $p(t)>4{,}9$.`,
    R`À la calculatrice, $p(5)\approx4{,}869$ et $p(6)\approx4{,}951$. La fonction $p$ est strictement croissante, donc $p(n)\leqslant p(5)<4{,}9$ pour tout entier naturel $n\leqslant5$.`,
    R`**Conclusion.** La surface dépasse $4\,900$ m² pour la première fois au bout de $6$ mois. Elle vaut alors environ $4\,951$ m².`], g: [[1, 'J’ai traduit la question par p(t) > 4,9.', 'rai'], [1, 'J’ai donné p(5) et p(6).', 'cal'], [1, 'J’ai utilisé la croissance de p pour justifier « la première fois ».', 'rai']] }] },

{ id: 'plus16', niv: 'Pour viser plus de 16', t: 'Une asymptote oblique', min: 40, intro: R`Soit $f$ la fonction définie sur $\mathbb R\setminus\{1\}$ par $f(x)=\dfrac{x^2+x-1}{x-1}$, et $\mathcal C$ sa courbe. Soit $\Delta$ la droite d’équation $y=x+2$.
Les asymptotes obliques sont un approfondissement du programme.`, q: [
  { s: 'ind', q: R`**1.** Montrer que, pour tout réel $x\neq1$, $f(x)=x+2+\dfrac1{x-1}$.`, h: R`Pars du membre de droite et mets au même dénominateur.`, c: [
    R`Soit $x$ un réel différent de $1$. $x+2+\dfrac1{x-1}=\dfrac{(x+2)(x-1)+1}{x-1}=\dfrac{x^2+x-2+1}{x-1}=\dfrac{x^2+x-1}{x-1}$.`,
    R`**Conclusion.** Pour tout réel $x\neq1$, $f(x)=x+2+\dfrac1{x-1}$.`], g: [[2, 'J’ai précisé x ≠ 1.', 'hyp'], [2, 'Le calcul est complet.', 'cal']] },
  { s: 'pt', q: R`**2.** Étudier les limites de $f$ en $1$, à gauche et à droite, et en $+\infty$.`, h: R`Utilise la forme de la question 1.`, c: [
    R`On a $\displaystyle\lim_{x\to1}(x+2)=3$. Pour $x>1$, $x-1>0$, donc $\displaystyle\lim_{\substack{x\to1\\x>1}}\frac1{x-1}=+\infty$. Pour $x<1$, $x-1<0$, donc $\displaystyle\lim_{\substack{x\to1\\x<1}}\frac1{x-1}=-\infty$.`,
    R`Par somme, $\displaystyle\lim_{\substack{x\to1\\x>1}}f(x)=+\infty$ et $\displaystyle\lim_{\substack{x\to1\\x<1}}f(x)=-\infty$. La droite d’équation $x=1$ est asymptote verticale à $\mathcal C$.`,
    R`En $+\infty$, $\displaystyle\lim_{x\to+\infty}(x+2)=+\infty$ et $\displaystyle\lim_{x\to+\infty}\frac1{x-1}=0$. **Conclusion.** Par somme, $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$.`], g: [[3, 'Les deux limites en 1 sont justifiées par le signe de x − 1.', 'rai'], [1, 'J’ai donné l’asymptote verticale x = 1.', 'con'], [1, 'La limite en +∞ est justifiée.', 'rai']] },
  { s: 'def', q: R`**3.** Déterminer $\displaystyle\lim_{x\to+\infty}\big(f(x)-(x+2)\big)$. Que dire de $\mathcal C$ et de $\Delta$ ? Étudier leur position relative.`, h: R`La différence est l’écart vertical entre la courbe et la droite.`, c: [
    R`Pour tout réel $x\neq1$, $f(x)-(x+2)=\dfrac1{x-1}$, donc $\displaystyle\lim_{x\to+\infty}\big(f(x)-(x+2)\big)=0$. L’écart vertical entre $\mathcal C$ et $\Delta$ tend vers $0$ : $\Delta$ est asymptote oblique à $\mathcal C$ en $+\infty$.`,
    R`Si $x>1$, $\dfrac1{x-1}>0$ : $\mathcal C$ est au-dessus de $\Delta$. Si $x<1$, $\dfrac1{x-1}<0$ : $\mathcal C$ est en dessous de $\Delta$.`], g: [[2, 'La limite de la différence est 0.', 'cal'], [2, 'J’ai expliqué que l’écart entre la courbe et la droite tend vers 0.', 'rai'], [2, 'La position relative est étudiée des deux côtés de 1.', 'con']] },
  { s: 'ind', q: R`**4.** Soit $g$ la fonction définie sur $\mathbb R$ par $g(x)=\sqrt{x^2+1}-x$. Déterminer sa limite en $+\infty$.`, h: R`Multiplie et divise par $\sqrt{x^2+1}+x$.`, c: [
    R`$\sqrt{x^2+1}$ et $x$ tendent vers $+\infty$ : c’est une forme indéterminée « $\infty-\infty$ ».`,
    R`Pour tout réel $x>0$, $\sqrt{x^2+1}+x>0$ et $g(x)=\dfrac{\left(\sqrt{x^2+1}-x\right)\left(\sqrt{x^2+1}+x\right)}{\sqrt{x^2+1}+x}=\dfrac{x^2+1-x^2}{\sqrt{x^2+1}+x}=\dfrac1{\sqrt{x^2+1}+x}$.`,
    R`Le dénominateur tend vers $+\infty$. **Conclusion.** Par quotient, $\displaystyle\lim_{x\to+\infty}g(x)=0$.`], g: [[1, 'J’ai reconnu la forme indéterminée.', 'cou'], [1, 'J’ai justifié que la quantité conjuguée n’est pas nulle.', 'hyp'], [3, 'Le calcul et la limite 0 sont justes.', 'cal']] }] }
],
OFFICIELS: [
  ['26-MATJ2ME1', 'exercice 4, partie B, page 7', 'Limite d’une exponentielle, variations et équation', BO + 'jour-2-517817.pdf#page=7'],
  ['26-MATJ1JA1', 'exercice 2, affirmation 1, page 4', 'Limite d’un quotient avec racine carrée', BO + 'jour-1-517442.pdf#page=4'],
  ['26-MATJ2G11', 'exercice 4, partie C, page 8', 'Limites et signe d’un produit avec exponentielle', BO + 'jour-2-517376.pdf#page=8']
]
};
