// Chapitre « Dérivation et convexité »
Object.assign(SRC, {
  progd: ['Programme officiel de terminale, partie « Compléments sur la dérivation »', PROGRAMMES.m.src],
  der: ['Yvan Monka, « Compléments sur la dérivation »', 'https://www.maths-et-tiques.fr/telech/20DerivT.pdf'],
  conv: ['Yvan Monka, « Convexité »', 'https://www.maths-et-tiques.fr/telech/20ConvexiteT.pdf']
});
CH.m7 = {
slug: 'derivation', court: 'la dérivation et la convexité', sur: 'sur la dérivation et la convexité', debut: 'Commence la dérivation des fonctions composées', src: ['progd', 'der', 'conv'], ess: 3,
note: 'Le programme admet l’équivalence entre les définitions de la convexité pour une fonction deux fois dérivable.',
act: { ta: -1.2 },
ACT: {
  tang() {
    const a = act.ta, f = x => (x * x * x - 3 * x) / 3, d = x => x * x - 1, X = x => 165 + x * 58, Y = y => 100 - y * 44; let p = ''; for (let x = -2.6; x <= 2.61; x += .1) p += (p ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Math.max(-20, Math.min(220, Y(f(x)))).toFixed(1);
    const t = x => f(a) + d(a) * (x - a), m = Math.abs(a) < .05 ? R`En $x=0$, la courbe **traverse** sa tangente : c’est un point d’inflexion.` : a > 0 ? R`Ici $f''(x)=2x>0$ : la courbe est **au-dessus** de sa tangente près de A, et sur tout $[0\,;+\infty[$. La fonction $f$ y est convexe.` : R`Ici $f''(x)=2x<0$ : la courbe est **en dessous** de sa tangente près de A, et sur tout $]-\infty\,;0]$. La fonction $f$ y est concave.`;
    return `<h3>Fais glisser la tangente</h3><svg viewBox="0 0 330 200" role="img" aria-label="Courbe de x³/3 − x et sa tangente au point d’abscisse ${nb(a)}"><path d="M10 100h312M165 4v192" stroke="var(--gris)"/><path d="${p}" fill="none" stroke="var(--bleu)" stroke-width="2.5"/><path d="M${X(-3)} ${Y(t(-3))}L${X(3)} ${Y(t(3))}" stroke="var(--orange)" stroke-width="2"/><circle cx="${X(a)}" cy="${Y(f(a))}" r="5" fill="var(--orange)"/><text x="${X(a) + 8}" y="${Y(f(a)) - 8}">A</text></svg><label>Abscisse de A : <b>${nb(a)}</b><input type="range" data-i="ta" min="-2" max="2" step="0.1" value="${a}"></label><p>${T(m)}</p>`;
  }
},
COMP: {
  comp: ['Dérivée d’une fonction composée', 1, 'Écris u, u′, v et v′ sur une ligne avant d’appliquer la formule.'],
  der: ['Calcul et signe d’une dérivée', 1, 'Factorise la dérivée avant d’étudier son signe.'],
  sec: ['Dérivée seconde', 3, 'Redérive f′ en repartant de sa forme factorisée, et vérifie en un point.'],
  conv: ['Fonction convexe ou concave', 2, 'Dessine une courbe convexe avec une sécante au-dessus et une tangente en dessous.'],
  inf: ['Point d’inflexion et lecture graphique', 3, 'Pour chaque graphique, écris d’abord si c’est f, f′ ou f″ qui est tracée.'],
  ineg: ['Inégalités par convexité', 4, 'Refais l’exemple de la leçon 4 : convexité, équation de la tangente, position, conclusion.']
},
LECONS: [
{ t: 'Dériver une fonction composée', min: 10, b: [
  ['def', 'Fonction composée', R`Soit $u$ une fonction définie sur $I$, à valeurs dans $J$, et $v$ une fonction définie sur $J$. La **composée** $v\circ u$ est définie sur $I$ par $(v\circ u)(x)=v(u(x))$ : on applique d’abord $u$, puis $v$.`],
  ['th', 'Dérivée d’une composée', R`Si $u$ est dérivable sur $I$ et $v$ est dérivable sur $J$, alors $v\circ u$ est dérivable sur $I$ et $(v\circ u)'=(v'\circ u)\times u'$.
Autrement dit, pour tout $x\in I$ : $(v\circ u)'(x)=v'(u(x))\times u'(x)$.`],
  ['tab', 'Les cas les plus utiles', [[R`$\mathrm e^u$`, R`$u'\,\mathrm e^u$`], [R`$u^n$ ($n$ entier, $n\geqslant1$)`, R`$n\,u'\,u^{n-1}$`], [R`$\sqrt u$ (avec $u>0$)`, R`$\dfrac{u'}{2\sqrt u}$`], [R`$\dfrac1u$ (avec $u\neq0$)`, R`$-\dfrac{u'}{u^2}$`], [R`$x\mapsto v(ax+b)$`, R`$x\mapsto a\,v'(ax+b)$`]]],
  ['ex', R`Soit $f$ la fonction définie sur $\mathbb R$ par $f(x)=\sqrt{x^2+1}$. Étudier ses variations.`, [
    R`On a $f=\sqrt u$ avec $u(x)=x^2+1$. La fonction $u$ est dérivable sur $\mathbb R$ et, pour tout réel $x$, $u(x)\geqslant1>0$. Donc $f$ est dérivable sur $\mathbb R$.`,
    R`Pour tout réel $x$, $u'(x)=2x$, donc $f'(x)=\dfrac{2x}{2\sqrt{x^2+1}}=\dfrac x{\sqrt{x^2+1}}$.`,
    R`Pour tout réel $x$, $\sqrt{x^2+1}>0$, donc $f'(x)$ a le signe de $x$.`,
    R`**Conclusion.** La fonction $f$ est strictement décroissante sur $]-\infty\,;0]$ et strictement croissante sur $[0\,;+\infty[$. Son minimum est $f(0)=1$.`]],
  ['piege', R`Le facteur $u'$ est l’oubli le plus fréquent. La dérivée de $x\mapsto\mathrm e^{-x}$ est $x\mapsto-\mathrm e^{-x}$, et non $x\mapsto\mathrm e^{-x}$.`]],
  k: { q: R`Quelle est la dérivée de $f(x)=\mathrm e^{x^2}$ sur $\mathbb R$ ?`, o: [R`$2x\,\mathrm e^{x^2}$`, R`$\mathrm e^{x^2}$`, R`$x^2\,\mathrm e^{x^2-1}$`], e: R`$f=\mathrm e^u$ avec $u(x)=x^2$ et $u'(x)=2x$. Donc $f'(x)=u'(x)\,\mathrm e^{u(x)}=2x\,\mathrm e^{x^2}$.` } },

{ t: 'Fonctions convexes, fonctions concaves', min: 9, b: [
  ['def', 'Fonction convexe', R`Soit $f$ une fonction définie sur un intervalle $I$. La fonction $f$ est **convexe** sur $I$ si, pour tous points A et B de sa courbe, la courbe est **en dessous** de la sécante (AB) entre A et B.
Elle est **concave** sur $I$ si la courbe est **au-dessus** de chacune de ses sécantes, entre les deux points.`],
  ['tab', 'Exemples à connaître', [[R`$x\mapsto x^2$ et $x\mapsto\mathrm e^x$`, R`convexes sur $\mathbb R$`], [R`$x\mapsto\dfrac1x$`, R`convexe sur $]0\,;+\infty[$, concave sur $]-\infty\,;0[$`], [R`$x\mapsto\sqrt x$`, R`concave sur $[0\,;+\infty[$`], [R`$x\mapsto x^3$`, R`concave sur $]-\infty\,;0]$, convexe sur $[0\,;+\infty[$`]]],
  ['act', 'tang'],
  ['th', 'Avec la dérivée (admis)', R`Soit $f$ une fonction deux fois dérivable sur un intervalle $I$. Les affirmations suivantes sont équivalentes :
• $f$ est convexe sur $I$ ;
• la courbe de $f$ est au-dessus de chacune de ses tangentes sur $I$ ;
• $f'$ est croissante sur $I$ ;
• pour tout $x\in I$, $f''(x)\geqslant0$.`],
  ['p', R`Pour une fonction concave, tout s’inverse : courbe en dessous des tangentes, $f'$ décroissante, $f''\leqslant0$.`],
  ['piege', R`Ne confonds pas convexe et croissante. La fonction $x\mapsto\mathrm e^{-x}$ est décroissante et convexe sur $\mathbb R$ : sa dérivée est négative, mais elle **augmente**.`]],
  k: { q: R`$f'$ est décroissante sur $[0\,;5]$. Que peut-on dire de $f$ sur cet intervalle ?`, o: [R`$f$ est concave.`, R`$f$ est décroissante.`, R`$f$ est convexe.`], e: R`C’est le sens de variation de $f'$ qui donne la convexité : $f'$ décroissante signifie $f$ concave. Le sens de variation de $f$ dépend du **signe** de $f'$.` } },

{ t: 'Dérivée seconde et point d’inflexion', min: 10, b: [
  ['def', 'Dérivée seconde', R`Si $f$ est dérivable sur $I$ et si $f'$ est elle-même dérivable sur $I$, la dérivée de $f'$ s’appelle la **dérivée seconde** de $f$. On la note $f''$.`],
  ['def', 'Point d’inflexion', R`Un point d’inflexion est un point où la courbe de $f$ **traverse sa tangente**. La convexité de $f$ y change.`],
  ['meth', 'Étudier la convexité', R`**1.** Justifie que $f$ est deux fois dérivable.
**2.** Calcule $f'$, puis $f''$, et factorise $f''$.
**3.** Étudie le **signe** de $f''$.
**4.** Conclus sur chaque intervalle. Un point d’inflexion apparaît quand $f''$ **s’annule en changeant de signe**.`],
  ['ex', R`Soit $f$ la fonction définie sur $\mathbb R$ par $f(x)=x\,\mathrm e^{x}$. Étudier sa convexité et déterminer les points d’inflexion.`, [
    R`La fonction $f$ est deux fois dérivable sur $\mathbb R$, comme produit de fonctions deux fois dérivables.`,
    R`Pour tout réel $x$, $f'(x)=\mathrm e^x+x\,\mathrm e^x=(x+1)\,\mathrm e^x$, puis $f''(x)=\mathrm e^x+(x+1)\,\mathrm e^x=(x+2)\,\mathrm e^x$.`,
    R`Pour tout réel $x$, $\mathrm e^x>0$, donc $f''(x)$ a le signe de $x+2$ : négatif sur $]-\infty\,;-2]$ et positif sur $[-2\,;+\infty[$.`,
    R`**Conclusion.** La fonction $f$ est concave sur $]-\infty\,;-2]$ et convexe sur $[-2\,;+\infty[$. Comme $f''$ s’annule en changeant de signe en $-2$, la courbe a un point d’inflexion, de coordonnées $(-2\,;-2\,\mathrm e^{-2})$.`]],
  ['piege', R`$f''(a)=0$ ne suffit pas. Pour $f(x)=x^4$, $f''(x)=12x^2$ s’annule en $0$ sans changer de signe : $f$ est convexe sur $\mathbb R$ et n’a pas de point d’inflexion.`],
  ['tab', 'Lire un graphique', [[R`On voit la courbe de $f$`, R`Position par rapport aux tangentes`], [R`On voit la courbe de $f'$`, R`Sens de variation : $f'$ croissante, $f$ convexe`], [R`On voit la courbe de $f''$`, R`Signe : $f''\geqslant0$, $f$ convexe`]]]],
  k: { q: R`La courbe de $f'$ est croissante sur $]-\infty\,;1]$, puis décroissante sur $[1\,;+\infty[$. Que se passe-t-il en $1$ ?`, o: [R`La courbe de $f$ a un point d’inflexion d’abscisse $1$.`, R`$f$ a un maximum en $1$.`, R`$f$ s’annule en $1$.`], e: R`$f'$ change de sens de variation en $1$ : $f$ est convexe avant, concave après. C’est $f'$ qui a un maximum en $1$, pas $f$.` } },

{ t: 'Démontrer une inégalité', min: 9, b: [
  ['meth', 'Utiliser une tangente', R`**1.** Montre que $f$ est convexe sur l’intervalle.
**2.** Écris l’équation d’une tangente : $y=f'(a)(x-a)+f(a)$.
**3.** La courbe est au-dessus de cette tangente : $f(x)\geqslant f'(a)(x-a)+f(a)$ pour tout $x$ de l’intervalle.`],
  ['ex', R`Démontrer que, pour tout réel $x$, $\mathrm e^x\geqslant1+x$.`, [
    R`La fonction exponentielle est deux fois dérivable sur $\mathbb R$ et égale à sa dérivée seconde. Pour tout réel $x$, $\mathrm e^x>0$, donc elle est convexe sur $\mathbb R$.`,
    R`Sa courbe est donc au-dessus de chacune de ses tangentes, en particulier au point d’abscisse $0$.`,
    R`Cette tangente a pour équation $y=\mathrm e^0(x-0)+\mathrm e^0$, c’est-à-dire $y=x+1$.`,
    R`**Conclusion.** Pour tout réel $x$, $\mathrm e^x\geqslant1+x$.`]],
  ['dem', 'Démonstration au programme : si f″ ⩾ 0, la courbe est au-dessus de ses tangentes', [
    R`Soit $f$ une fonction deux fois dérivable sur un intervalle $I$, telle que, pour tout $x\in I$, $f''(x)\geqslant0$. Soit $a\in I$. La tangente au point d’abscisse $a$ a pour équation $y=f'(a)(x-a)+f(a)$.`,
    R`Soit $g$ la fonction définie sur $I$ par $g(x)=f(x)-\big(f'(a)(x-a)+f(a)\big)$. Elle est dérivable sur $I$ et, pour tout $x\in I$, $g'(x)=f'(x)-f'(a)$.`,
    R`Comme $f''\geqslant0$ sur $I$, $f'$ est croissante sur $I$. Donc, pour $x\leqslant a$, $f'(x)\leqslant f'(a)$ et $g'(x)\leqslant0$. Pour $x\geqslant a$, $g'(x)\geqslant0$.`,
    R`La fonction $g$ est décroissante avant $a$ et croissante après $a$ : elle a pour minimum $g(a)=0$.`,
    R`**Conclusion.** Pour tout $x\in I$, $g(x)\geqslant0$, donc la courbe de $f$ est au-dessus de sa tangente au point d’abscisse $a$. C’est vrai pour tout $a\in I$.`]],
  ['meth', 'Utiliser une sécante', R`Si $f$ est convexe sur $[a\,;b]$, la courbe est en dessous de la sécante entre les points d’abscisses $a$ et $b$. En particulier, au milieu : $f\left(\dfrac{a+b}2\right)\leqslant\dfrac{f(a)+f(b)}2$.`],
  ['piege', R`L’inégalité vaut seulement sur l’intervalle où $f$ est convexe. Écris toujours « pour tout $x\in I$ » en nommant $I$.`]],
  k: { q: R`$f$ est concave sur $\mathbb R$ et sa tangente au point d’abscisse $2$ a pour équation $y=3x-1$. Que peut-on écrire ?`, o: [R`Pour tout réel $x$, $f(x)\leqslant3x-1$.`, R`Pour tout réel $x$, $f(x)\geqslant3x-1$.`, R`Pour tout réel $x\geqslant2$ seulement, $f(x)\geqslant3x-1$.`], e: R`La courbe d’une fonction concave est en dessous de chacune de ses tangentes, sur tout l’intervalle.` } },

{ t: 'Rédiger une étude complète', min: 6, b: [
  ['av', R`$f'(x)=2x\,\mathrm e^{x^2}>0$ donc croissante.`, R`Pour tout réel $x$, $\mathrm e^{x^2}>0$, donc $f'(x)$ a le signe de $2x$. La fonction $f$ est décroissante sur $]-\infty\,;0]$ et croissante sur $[0\,;+\infty[$.`, R`On justifie le signe de chaque facteur et on donne les intervalles.`],
  ['av', R`$f$ est dérivable.`, R`La fonction $u:x\mapsto x^2-4$ est dérivable et strictement positive sur $]2\,;+\infty[$, donc $f=\sqrt u$ est dérivable sur $]2\,;+\infty[$.`, R`Pour une racine carrée, il faut $u>0$. Pour un quotient, un dénominateur non nul.`],
  ['av', R`$f''(1)=0$ donc inflexion en $1$.`, R`$f''$ s’annule en $1$ **en changeant de signe**, donc la courbe de $f$ a un point d’inflexion d’abscisse $1$.`, R`Sans changement de signe, la conclusion est fausse.`],
  ['av', R`$f$ est convexe donc $f(x)\geqslant2x+1$.`, R`La fonction $f$ est convexe sur $\mathbb R$, donc sa courbe est au-dessus de sa tangente au point d’abscisse $0$, d’équation $y=2x+1$. Ainsi, pour tout réel $x$, $f(x)\geqslant2x+1$.`, R`On relie la convexité, la tangente choisie et l’inégalité.`]],
  k: { q: R`Quelle phrase est rédigée correctement ?`, o: [R`Pour tout $x\in[0\,;4]$, $f''(x)\geqslant0$, donc $f$ est convexe sur $[0\,;4]$.`, R`$f(x)$ est convexe car $f''$ est positive.`, R`$f'(x)\geqslant0$ sur $[0\,;4]$, donc $f$ est convexe sur $[0\,;4]$.`], e: R`$f$ désigne la fonction, $f(x)$ un nombre : c’est la fonction qui est convexe, sur un intervalle précis. Et c’est le signe de $f''$ qui compte, pas celui de $f'$.` } }
],
QUESTIONS: [
['comp','cal',R`Quelle est la dérivée de $f(x)=\mathrm e^{5x-2}$ ?`,[R`$5\,\mathrm e^{5x-2}$`,R`$\mathrm e^{5x-2}$`,R`$(5x-2)\,\mathrm e^{5x-3}$`,R`$5\,\mathrm e^{5}$`],R`$f=\mathrm e^u$ avec $u'(x)=5$. Donc $f'(x)=5\,\mathrm e^{5x-2}$.`],
['comp','cal',R`Quelle est la dérivée de $f(x)=(3x+1)^4$ ?`,[R`$12(3x+1)^3$`,R`$4(3x+1)^3$`,R`$12(3x+1)^4$`,R`$(3x+1)^3$`],R`$f=u^4$ avec $u'(x)=3$. Donc $f'(x)=4\times3\times(3x+1)^3=12(3x+1)^3$.`],
['comp','cal',R`Quelle est la dérivée de $f(x)=\sqrt{2x+7}$ sur $\left]-\dfrac72\,;+\infty\right[$ ?`,[R`$\dfrac1{\sqrt{2x+7}}$`,R`$\dfrac1{2\sqrt{2x+7}}$`,R`$\dfrac2{\sqrt{2x+7}}$`,R`$2\sqrt{2x+7}$`],R`$f'=\dfrac{u'}{2\sqrt u}$ avec $u'(x)=2$ : $f'(x)=\dfrac2{2\sqrt{2x+7}}=\dfrac1{\sqrt{2x+7}}$.`],
['comp','cou',R`$u(x)=x^2-1$ et $v(x)=\mathrm e^x$. Que vaut $(v\circ u)(x)$ ?`,[R`$\mathrm e^{x^2-1}$`,R`$\mathrm e^{2x}-1$`,R`$(x^2-1)\,\mathrm e^x$`,R`$\mathrm e^{x^2}-1$`],R`On applique d’abord $u$, puis $v$ : $v(u(x))=\mathrm e^{x^2-1}$. L’ordre inverse donnerait $(\mathrm e^x)^2-1=\mathrm e^{2x}-1$.`],
['comp','hyp',R`Sur quel ensemble $f(x)=\sqrt{x-3}$ est-elle dérivable, d’après la formule de $\sqrt u$ ?`,[R`$]3\,;+\infty[$`,R`$[3\,;+\infty[$`,R`$\mathbb R$`,R`$]0\,;+\infty[$`],R`$f$ est définie sur $[3\,;+\infty[$, mais la formule demande $u(x)=x-3>0$, donc $x>3$.`],

['der','rai',R`Pour tout réel $x$, $f'(x)=(x-2)\,\mathrm e^{-x}$. Où $f$ est-elle croissante ?`,[R`Sur $[2\,;+\infty[$`,R`Sur $]-\infty\,;2]$`,R`Sur $\mathbb R$`,R`Nulle part, car $\mathrm e^{-x}$ est décroissante`],R`$\mathrm e^{-x}>0$, donc $f'(x)$ a le signe de $x-2$ : positif sur $[2\,;+\infty[$.`],
['der','cal',R`Quelle est la dérivée de $f(x)=x\,\mathrm e^{-x}$ ?`,[R`$(1-x)\,\mathrm e^{-x}$`,R`$(1+x)\,\mathrm e^{-x}$`,R`$-\mathrm e^{-x}$`,R`$\mathrm e^{-x}$`],R`Produit $uv$ avec $u'(x)=1$ et $v'(x)=-\mathrm e^{-x}$ : $f'(x)=\mathrm e^{-x}-x\,\mathrm e^{-x}=(1-x)\,\mathrm e^{-x}$.`],
['der','cal',R`Quelle est la dérivée de $f(x)=\dfrac1{x^2+1}$ sur $\mathbb R$ ?`,[R`$-\dfrac{2x}{(x^2+1)^2}$`,R`$\dfrac{2x}{(x^2+1)^2}$`,R`$-\dfrac1{(x^2+1)^2}$`,R`$\dfrac1{2x}$`],R`$f=\dfrac1u$ avec $u(x)=x^2+1\neq0$ et $u'(x)=2x$. Donc $f'=-\dfrac{u'}{u^2}$.`],
['der','hyp',R`Quelle est l’équation de la tangente à la courbe de $f(x)=\mathrm e^{2x}$ au point d’abscisse $0$ ?`,[R`$y=2x+1$`,R`$y=x+1$`,R`$y=2x$`,R`$y=2x+2$`],R`$f(0)=1$ et $f'(x)=2\,\mathrm e^{2x}$, donc $f'(0)=2$. L’équation est $y=2(x-0)+1$.`],

['sec','cal',R`$f(x)=x^3-6x^2+4$. Que vaut $f''(x)$ ?`,[R`$6x-12$`,R`$3x^2-12x$`,R`$6x$`,R`$6x-8$`],R`$f'(x)=3x^2-12x$, puis $f''(x)=6x-12$.`],
['sec','cal',R`$f(x)=\mathrm e^{-2x}$. Que vaut $f''(x)$ ?`,[R`$4\,\mathrm e^{-2x}$`,R`$-2\,\mathrm e^{-2x}$`,R`$-4\,\mathrm e^{-2x}$`,R`$\mathrm e^{-2x}$`],R`$f'(x)=-2\,\mathrm e^{-2x}$, puis $f''(x)=-2\times(-2)\,\mathrm e^{-2x}=4\,\mathrm e^{-2x}$.`],
['sec','cal',R`$f'(x)=(x+3)\,\mathrm e^x$. Que vaut $f''(x)$ ?`,[R`$(x+4)\,\mathrm e^x$`,R`$\mathrm e^x$`,R`$(x+3)\,\mathrm e^x$`,R`$(x+2)\,\mathrm e^x$`],R`On dérive le produit : $f''(x)=\mathrm e^x+(x+3)\,\mathrm e^x=(x+4)\,\mathrm e^x$.`],
['sec','cou',R`Que mesure $f''$ ?`,[R`La variation de $f'$`,R`Le signe de $f$`,R`Les valeurs où $f$ s’annule`,R`Le carré de $f'$`],R`$f''$ est la dérivée de $f'$ : son signe donne le sens de variation de $f'$, donc la convexité de $f$.`],

['conv','cou',R`Quelle fonction est concave sur $]0\,;+\infty[$ ?`,[R`$x\mapsto\sqrt x$`,R`$x\mapsto x^2$`,R`$x\mapsto\dfrac1x$`,R`$x\mapsto\mathrm e^x$`],R`La courbe de la racine carrée est en dessous de ses tangentes. Les trois autres fonctions sont convexes sur $]0\,;+\infty[$.`],
['conv','cou',R`$f$ est convexe sur $[1\,;6]$. Où est sa courbe entre deux de ses points A et B ?`,[R`En dessous de la sécante (AB)`,R`Au-dessus de la sécante (AB)`,R`En dessous de ses tangentes`,R`On ne peut pas savoir`],R`C’est la définition : courbe en dessous des sécantes. Par rapport aux tangentes, c’est l’inverse : elle est au-dessus.`],
['conv','rai',R`$f$ est décroissante et convexe sur $\mathbb R$. Quelle fonction convient ?`,[R`$x\mapsto\mathrm e^{-x}$`,R`$x\mapsto-\mathrm e^x$`,R`$x\mapsto-x^2$`,R`$x\mapsto x^2$`],R`Pour $x\mapsto\mathrm e^{-x}$, la dérivée $-\mathrm e^{-x}$ est négative et la dérivée seconde $\mathrm e^{-x}$ est positive. $x\mapsto-\mathrm e^x$ est décroissante mais concave.`],
['conv','rai',R`Pour tout $x\in[0\,;3]$, $f''(x)=x-3$. Que peut-on dire de $f$ ?`,[R`$f$ est concave sur $[0\,;3]$.`,R`$f$ est décroissante sur $[0\,;3]$.`,R`$f$ est convexe sur $[0\,;3]$.`,R`$f$ est négative sur $[0\,;3]$.`],R`Sur $[0\,;3]$, $x-3\leqslant0$, donc $f''\leqslant0$ : $f$ est concave. On ne sait rien du signe de $f$ ni de celui de $f'$.`],

['inf','hyp',R`$f''(4)=0$. La courbe de $f$ a-t-elle un point d’inflexion d’abscisse $4$ ?`,[R`Seulement si $f''$ change de signe en $4$.`,R`Oui, toujours.`,R`Non, jamais.`,R`Seulement si $f'(4)=0$.`],R`Il faut un changement de convexité, donc un changement de signe de $f''$. Contre-exemple sinon : $(x-4)^4$.`],
['inf','rai',R`On voit la courbe de $f'$ : elle monte sur $[0\,;2]$, puis descend sur $[2\,;5]$. Où $f$ est-elle convexe ?`,[R`Sur $[0\,;2]$`,R`Sur $[2\,;5]$`,R`Sur $[0\,;5]$`,R`On ne peut pas savoir sans $f''$.`],R`$f'$ croissante sur $[0\,;2]$ signifie $f$ convexe sur $[0\,;2]$.`],
['inf','cal',R`$f(x)=x^3+3x^2-1$. Quelle est l’abscisse du point d’inflexion ?`,['$-1$','$0$','$-2$','$1$'],R`$f''(x)=6x+6$ s’annule en $-1$ en changeant de signe.`],
['inf','rai',R`La courbe de $f''$ est au-dessus de l’axe des abscisses sur $]-\infty\,;1[$ et en dessous sur $]1\,;+\infty[$. Que peut-on dire ?`,[R`$f$ est convexe, puis concave, avec un point d’inflexion d’abscisse $1$.`,R`$f$ est croissante, puis décroissante.`,R`$f$ est concave, puis convexe.`,R`$f$ est positive, puis négative.`],R`On lit le **signe** de $f''$ : positif avant $1$ (convexe), négatif après (concave).`],

['ineg','rai',R`$f$ est convexe sur $\mathbb R$, $f(1)=2$ et $f'(1)=-1$. Quelle inégalité est vraie pour tout réel $x$ ?`,[R`$f(x)\geqslant3-x$`,R`$f(x)\leqslant3-x$`,R`$f(x)\geqslant2$`,R`$f(x)\geqslant x+1$`],R`La tangente en $1$ a pour équation $y=-(x-1)+2=3-x$. La courbe d’une fonction convexe est au-dessus.`],
['ineg','cal',R`La fonction carré est convexe. Que donne sa tangente au point d’abscisse $3$ ?`,[R`Pour tout réel $x$, $x^2\geqslant6x-9$`,R`Pour tout réel $x$, $x^2\geqslant6x+9$`,R`Pour tout réel $x$, $x^2\leqslant6x-9$`,R`Pour tout réel $x$, $x^2\geqslant3x$`],R`Tangente : $y=6(x-3)+9=6x-9$. On retrouve $(x-3)^2\geqslant0$.`],
['ineg','hyp',R`$x\mapsto\sqrt x$ est concave sur $[0\,;+\infty[$. Quelle inégalité en découle pour tout $x\geqslant0$ ?`,[R`$\sqrt x\leqslant\dfrac{x+1}2$`,R`$\sqrt x\geqslant\dfrac{x+1}2$`,R`$\sqrt x\leqslant\dfrac x2$`,R`$\sqrt x\geqslant x$`],R`La tangente au point d’abscisse $1$ a pour équation $y=\dfrac12(x-1)+1=\dfrac{x+1}2$. La courbe d’une fonction concave est en dessous.`],
['ineg','rai',R`Quelles étapes faut-il écrire pour démontrer $f(x)\geqslant ax+b$ avec la convexité ?`,[R`Convexité sur un intervalle, équation de la tangente, position, conclusion`,R`Calcul de $f(0)$ et de $f(1)$, puis conclusion`,R`Limites de $f$, puis conclusion`,R`Sens de variation de $f$, puis conclusion`],R`Vérifier deux valeurs ne prouve rien pour tout $x$. C’est la position de la courbe par rapport à sa tangente qui donne l’inégalité.`]
],
EXOS: [
{ id: 'bases1', niv: 'Les bases', t: 'Quatre dérivées', min: 20, intro: 'Dans chaque cas, justifie que la fonction est dérivable, puis calcule sa dérivée sous forme factorisée.', q: [
  { s: 'comp', q: R`**1.** $f$ est définie sur $\mathbb R$ par $f(x)=\mathrm e^{-x^2+3x}$.`, h: R`$f=\mathrm e^u$.`, c: [R`On a $f=\mathrm e^u$ avec $u(x)=-x^2+3x$. La fonction $u$ est un polynôme, donc dérivable sur $\mathbb R$. Ainsi $f$ est dérivable sur $\mathbb R$.`, R`Pour tout réel $x$, $u'(x)=-2x+3$. **Conclusion.** Pour tout réel $x$, $f'(x)=(3-2x)\,\mathrm e^{-x^2+3x}$.`], g: [[2, 'J’ai nommé u et justifié la dérivabilité sur ℝ.', 'hyp'], [3, 'La dérivée est juste, avec le facteur u′(x).', 'cal']] },
  { s: 'comp', q: R`**2.** $g$ est définie sur $\mathbb R$ par $g(x)=(x^2+1)^5$.`, h: R`$g=u^5$.`, c: [R`On a $g=u^5$ avec $u(x)=x^2+1$, dérivable sur $\mathbb R$. Donc $g$ est dérivable sur $\mathbb R$.`, R`Pour tout réel $x$, $u'(x)=2x$ et $g'(x)=5\,u'(x)\,u(x)^4$. **Conclusion.** Pour tout réel $x$, $g'(x)=10x(x^2+1)^4$.`], g: [[2, 'J’ai nommé u et justifié la dérivabilité.', 'hyp'], [3, 'La dérivée 10x(x² + 1)⁴ est juste.', 'cal']] },
  { s: 'comp', q: R`**3.** $h$ est définie sur $]-2\,;2[$ par $h(x)=\sqrt{4-x^2}$.`, h: R`Vérifie que $4-x^2>0$ sur $]-2\,;2[$.`, c: [R`On a $h=\sqrt u$ avec $u(x)=4-x^2=(2-x)(2+x)$. Pour tout $x\in\,]-2\,;2[$, $2-x>0$ et $2+x>0$, donc $u(x)>0$. La fonction $u$ est dérivable, donc $h$ est dérivable sur $]-2\,;2[$.`, R`Pour tout $x\in\,]-2\,;2[$, $u'(x)=-2x$, donc $h'(x)=\dfrac{-2x}{2\sqrt{4-x^2}}$. **Conclusion.** $h'(x)=-\dfrac x{\sqrt{4-x^2}}$.`], g: [[2, 'J’ai vérifié que 4 − x² > 0 sur l’intervalle.', 'hyp'], [3, 'La dérivée est juste et simplifiée.', 'cal']] },
  { s: 'der', q: R`**4.** $k$ est définie sur $\mathbb R$ par $k(x)=x^2\,\mathrm e^{-2x}$.`, h: R`Un produit, dont un facteur est une composée.`, c: [R`La fonction $k$ est le produit de $u:x\mapsto x^2$ et de $v:x\mapsto\mathrm e^{-2x}$, dérivables sur $\mathbb R$. Donc $k$ est dérivable sur $\mathbb R$. Pour tout réel $x$, $u'(x)=2x$ et $v'(x)=-2\,\mathrm e^{-2x}$.`, R`$k'(x)=2x\,\mathrm e^{-2x}-2x^2\,\mathrm e^{-2x}$. **Conclusion.** Pour tout réel $x$, $k'(x)=2x(1-x)\,\mathrm e^{-2x}$.`], g: [[2, 'J’ai reconnu un produit et justifié la dérivabilité.', 'hyp'], [3, 'La dérivée est juste et factorisée.', 'cal']] }] },

{ id: 'bases2', niv: 'Les bases', t: 'Étudier une convexité', min: 25, intro: R`Soit $f$ la fonction définie sur $\mathbb R$ par $f(x)=x^3-6x^2+9x+1$ et $\mathcal C$ sa courbe.`, q: [
  { s: 'sec', q: R`**1.** Justifier que $f$ est deux fois dérivable et calculer $f'(x)$ et $f''(x)$.`, h: R`$f$ est un polynôme.`, c: [R`La fonction $f$ est un polynôme, donc elle est deux fois dérivable sur $\mathbb R$.`, R`**Conclusion.** Pour tout réel $x$, $f'(x)=3x^2-12x+9$ et $f''(x)=6x-12$.`], g: [[1, 'J’ai justifié « deux fois dérivable sur ℝ ».', 'hyp'], [3, 'f′(x) et f″(x) sont justes.', 'cal']] },
  { s: 'inf', q: R`**2.** Étudier la convexité de $f$ et déterminer les coordonnées du point d’inflexion.`, h: R`Étudie le signe de $6x-12$.`, c: [R`Pour tout réel $x$, $f''(x)=6(x-2)$. Donc $f''(x)\leqslant0$ sur $]-\infty\,;2]$ et $f''(x)\geqslant0$ sur $[2\,;+\infty[$.`, R`La fonction $f$ est concave sur $]-\infty\,;2]$ et convexe sur $[2\,;+\infty[$.`, R`$f''$ s’annule en $2$ en changeant de signe, et $f(2)=8-24+18+1=3$. **Conclusion.** La courbe $\mathcal C$ a un unique point d’inflexion, $\mathrm A(2\,;3)$.`], g: [[2, 'Le signe de f″ est étudié.', 'rai'], [2, 'J’ai conclu sur les deux intervalles.', 'con'], [2, 'J’ai écrit « en changeant de signe » et donné A(2 ; 3).', 'hyp']] },
  { s: 'der', q: R`**3.** Déterminer l’équation réduite de la tangente $T$ à $\mathcal C$ au point A.`, h: R`$y=f'(2)(x-2)+f(2)$.`, c: [R`$f'(2)=12-24+9=-3$ et $f(2)=3$. La tangente $T$ a pour équation $y=-3(x-2)+3$.`, R`**Conclusion.** $T$ a pour équation réduite $y=-3x+9$.`], g: [[2, 'f′(2) = −3 est juste.', 'cal'], [2, 'L’équation y = −3x + 9 est juste.', 'cal']] },
  { s: 'ineg', q: R`**4.** En déduire que, pour tout réel $x\geqslant2$, $x^3-6x^2+9x+1\geqslant9-3x$.`, h: R`Sur $[2\,;+\infty[$, $f$ est convexe.`, c: [R`La fonction $f$ est convexe sur $[2\,;+\infty[$. Sur cet intervalle, $\mathcal C$ est donc au-dessus de chacune de ses tangentes, en particulier de $T$, tangente au point d’abscisse $2$.`, R`**Conclusion.** Pour tout réel $x\geqslant2$, $f(x)\geqslant-3x+9$, c’est-à-dire $x^3-6x^2+9x+1\geqslant9-3x$.`], g: [[2, 'J’ai rappelé que f est convexe sur [2 ; +∞[.', 'hyp'], [2, 'J’ai cité la position de la courbe par rapport à la tangente T.', 'rai'], [2, 'J’ai conclu « pour tout réel x ⩾ 2 ».', 'con']] }] },

{ id: 'typebac', niv: 'Type bac', t: 'Une étude de fonction complète', min: 55, bac: 1, intro: R`Soit $f$ la fonction définie sur $\mathbb R$ par $f(x)=x\,\mathrm e^{-\frac{x^2}2}$. On note $\mathcal C$ sa courbe. On admet que $f$ est deux fois dérivable sur $\mathbb R$.`, q: [
  { s: 'der', q: R`**1.** Montrer que, pour tout réel $x\neq0$, $f(x)=\dfrac2x\times\dfrac{x^2}2\,\mathrm e^{-\frac{x^2}2}$. En déduire la limite de $f$ en $+\infty$ et l’interpréter.`, h: R`Pose $X=\dfrac{x^2}2$ et utilise la limite de $X\,\mathrm e^{-X}$.`, c: [
    R`Pour tout réel $x\neq0$, $\dfrac2x\times\dfrac{x^2}2=x$, donc $f(x)=\dfrac2x\times\dfrac{x^2}2\,\mathrm e^{-\frac{x^2}2}$.`,
    R`On pose $X=\dfrac{x^2}2$, qui tend vers $+\infty$ quand $x$ tend vers $+\infty$. Par croissances comparées, $\displaystyle\lim_{X\to+\infty}\frac{\mathrm e^X}X=+\infty$, donc $\displaystyle\lim_{X\to+\infty}X\,\mathrm e^{-X}=0$. De plus, $\displaystyle\lim_{x\to+\infty}\frac2x=0$.`,
    R`**Conclusion.** Par composition et par produit, $\displaystyle\lim_{x\to+\infty}f(x)=0$ : l’axe des abscisses est asymptote horizontale à $\mathcal C$ en $+\infty$.`], g: [[1, 'J’ai vérifié l’égalité en précisant x ≠ 0.', 'hyp'], [1.5, 'J’ai utilisé les croissances comparées et la composition.', 'rai'], [0.5, 'J’ai interprété graphiquement.', 'con']] },
  { s: 'comp', q: R`**2.** Montrer que, pour tout réel $x$, $f'(x)=(1-x^2)\,\mathrm e^{-\frac{x^2}2}$.`, h: R`Un produit. La dérivée de $x\mapsto\mathrm e^{-\frac{x^2}2}$ est $x\mapsto-x\,\mathrm e^{-\frac{x^2}2}$.`, c: [
    R`Pour tout réel $x$, $f(x)=u(x)v(x)$ avec $u(x)=x$ et $v(x)=\mathrm e^{-\frac{x^2}2}$. On a $u'(x)=1$. La fonction $v$ est de la forme $\mathrm e^w$ avec $w(x)=-\dfrac{x^2}2$ et $w'(x)=-x$, donc $v'(x)=-x\,\mathrm e^{-\frac{x^2}2}$.`,
    R`**Conclusion.** Pour tout réel $x$, $f'(x)=\mathrm e^{-\frac{x^2}2}+x\times\left(-x\,\mathrm e^{-\frac{x^2}2}\right)=(1-x^2)\,\mathrm e^{-\frac{x^2}2}$.`], g: [[1.5, 'La dérivée de la composée est justifiée, avec w′(x) = −x.', 'cal'], [1, 'Le calcul du produit est complet.', 'cal']] },
  { s: 'der', q: R`**3.** Étudier les variations de $f$ sur $[0\,;+\infty[$ et donner la valeur exacte de son maximum.`, h: R`$1-x^2=(1-x)(1+x)$.`, c: [
    R`Soit $x\geqslant0$. $\mathrm e^{-\frac{x^2}2}>0$ et $1-x^2=(1-x)(1+x)$ avec $1+x>0$. Donc $f'(x)$ a le signe de $1-x$.`,
    R`La fonction $f$ est strictement croissante sur $[0\,;1]$ et strictement décroissante sur $[1\,;+\infty[$.`,
    R`**Conclusion.** Sur $[0\,;+\infty[$, $f$ a pour maximum $f(1)=\mathrm e^{-\frac12}$, atteint en $1$.`], g: [[1, 'J’ai justifié le signe de chaque facteur.', 'rai'], [1, 'Les variations sont données avec les intervalles.', 'con'], [1, 'Le maximum est exact : e^(−1/2).', 'cal']] },
  { s: 'sec', q: R`**4.** Montrer que, pour tout réel $x$, $f''(x)=x(x^2-3)\,\mathrm e^{-\frac{x^2}2}$.`, h: R`Dérive le produit obtenu à la question 2.`, c: [
    R`Pour tout réel $x$, $f'(x)=(1-x^2)\,v(x)$ avec $v'(x)=-x\,\mathrm e^{-\frac{x^2}2}$.`,
    R`Donc $f''(x)=-2x\,\mathrm e^{-\frac{x^2}2}+(1-x^2)\times(-x)\,\mathrm e^{-\frac{x^2}2}=(-2x-x+x^3)\,\mathrm e^{-\frac{x^2}2}=(x^3-3x)\,\mathrm e^{-\frac{x^2}2}$.`,
    R`**Conclusion.** Pour tout réel $x$, $f''(x)=x(x^2-3)\,\mathrm e^{-\frac{x^2}2}$.`], g: [[1, 'J’ai appliqué la formule du produit.', 'cou'], [1.5, 'Le calcul est juste et factorisé.', 'cal']] },
  { s: 'inf', q: R`**5.** Étudier la convexité de $f$ sur $[0\,;+\infty[$. Préciser le point d’inflexion d’abscisse strictement positive.`, h: R`Sur $[0\,;+\infty[$, le signe dépend de $x^2-3$.`, c: [
    R`Soit $x\geqslant0$. $\mathrm e^{-\frac{x^2}2}>0$ et $x\geqslant0$. De plus, $x^2-3\geqslant0$ si et seulement si $x\geqslant\sqrt3$, car $x\geqslant0$.`,
    R`Donc $f''(x)\leqslant0$ sur $[0\,;\sqrt3]$ et $f''(x)\geqslant0$ sur $[\sqrt3\,;+\infty[$ : $f$ est concave sur $[0\,;\sqrt3]$ et convexe sur $[\sqrt3\,;+\infty[$.`,
    R`**Conclusion.** $f''$ s’annule en $\sqrt3$ en changeant de signe : le point de coordonnées $\left(\sqrt3\,;\sqrt3\,\mathrm e^{-\frac32}\right)$ est un point d’inflexion de $\mathcal C$.`], g: [[1.5, 'Le signe de f″ est justifié sur [0 ; +∞[.', 'rai'], [1, 'Les intervalles de concavité et de convexité sont justes.', 'con'], [1, 'Le point d’inflexion est donné avec le changement de signe.', 'hyp']] },
  { s: 'der', q: R`**6. a.** Déterminer l’équation de la tangente $T$ à $\mathcal C$ au point d’abscisse $0$.`, h: R`Calcule $f(0)$ et $f'(0)$.`, c: [R`$f(0)=0$ et $f'(0)=1$. L’équation de $T$ est $y=1\times(x-0)+0$. **Conclusion.** $T$ a pour équation $y=x$.`], g: [[1, 'f(0) et f′(0) sont calculés.', 'cal'], [0.5, 'T a pour équation y = x.', 'con']] },
  { s: 'ineg', q: R`**6. b.** Démontrer que, pour tout réel $x\geqslant0$, $f(x)\leqslant x$.`, h: R`Utilise la concavité sur $[0\,;\sqrt3]$. Au-delà, compare $x$ au maximum de $f$.`, c: [
    R`**Sur $[0\,;\sqrt3]$.** La fonction $f$ y est concave, donc $\mathcal C$ est en dessous de sa tangente $T$ au point d’abscisse $0$. Donc $f(x)\leqslant x$.`,
    R`**Sur $[\sqrt3\,;+\infty[$.** D’après la question 3, $f(x)\leqslant\mathrm e^{-\frac12}$. Or $\mathrm e^{-\frac12}<1<\sqrt3\leqslant x$. Donc $f(x)\leqslant x$.`,
    R`**Conclusion.** Pour tout réel $x\geqslant0$, $f(x)\leqslant x$.`], g: [[2, 'Sur [0 ; √3], j’ai utilisé la concavité et la tangente.', 'rai'], [1.5, 'J’ai traité le cas x ⩾ √3 à part, sans utiliser la concavité.', 'rai'], [0.5, 'J’ai conclu pour tout x ⩾ 0.', 'con']] }] },

{ id: 'plus16', niv: 'Pour viser plus de 16', t: 'La vitesse moyenne et la convexité', min: 35, intro: R`Une voiture parcourt la moitié d’un trajet à la vitesse $a$ et l’autre moitié à la vitesse $b$, avec $a>0$ et $b>0$, en km/h. On veut comparer sa vitesse moyenne à $\dfrac{a+b}2$.`, q: [
  { s: 'conv', q: R`**1.** Montrer que la fonction inverse $f:x\mapsto\dfrac1x$ est convexe sur $]0\,;+\infty[$.`, h: R`Calcule $f''(x)$.`, c: [R`La fonction $f$ est deux fois dérivable sur $]0\,;+\infty[$. Pour tout réel $x>0$, $f'(x)=-\dfrac1{x^2}$ et $f''(x)=\dfrac2{x^3}$.`, R`Pour tout $x>0$, $x^3>0$, donc $f''(x)>0$. **Conclusion.** La fonction $f$ est convexe sur $]0\,;+\infty[$.`], g: [[2, 'f″(x) = 2/x³ est juste.', 'cal'], [2, 'J’ai justifié son signe sur ]0 ; +∞[ et conclu.', 'con']] },
  { s: 'ineg', q: R`**2.** En déduire que, pour tous réels $a>0$ et $b>0$, $\dfrac2{a+b}\leqslant\dfrac12\left(\dfrac1a+\dfrac1b\right)$.`, h: R`Place-toi au milieu de $[a\,;b]$ et compare la courbe à une sécante.`, c: [R`Soit $\mathrm A\left(a\,;\frac1a\right)$ et $\mathrm B\left(b\,;\frac1b\right)$. Si $a=b$, les deux membres valent $\dfrac1a$. Sinon, comme $f$ est convexe, sa courbe est en dessous de la sécante (AB) entre A et B.`, R`Au milieu, l’abscisse est $\dfrac{a+b}2$. L’ordonnée sur la courbe est $\dfrac2{a+b}$ et celle sur la sécante est $\dfrac12\left(\dfrac1a+\dfrac1b\right)$, ordonnée du milieu de [AB].`, R`**Conclusion.** Pour tous réels $a>0$ et $b>0$, $\dfrac2{a+b}\leqslant\dfrac12\left(\dfrac1a+\dfrac1b\right)$.`], g: [[2, 'J’ai utilisé la position de la courbe par rapport à la sécante.', 'rai'], [3, 'J’ai calculé les deux ordonnées au milieu.', 'cal'], [1, 'J’ai pensé au cas a = b.', 'hyp']] },
  { s: 'der', q: R`**3.** On note $2d$ la longueur du trajet, en km. Montrer que la vitesse moyenne est $v=\dfrac2{\frac1a+\frac1b}$.`, h: R`Vitesse moyenne : distance totale divisée par durée totale.`, c: [R`La première moitié dure $\dfrac da$ heures et la seconde $\dfrac db$ heures. La durée totale est $\dfrac da+\dfrac db=d\left(\dfrac1a+\dfrac1b\right)$.`, R`**Conclusion.** $v=\dfrac{2d}{d\left(\frac1a+\frac1b\right)}=\dfrac2{\frac1a+\frac1b}$, car $d>0$.`], g: [[3, 'J’ai calculé la durée de chaque moitié.', 'rai'], [2, 'Le quotient est simplifié.', 'cal']] },
  { s: 'ineg', q: R`**4.** Comparer $v$ et $\dfrac{a+b}2$, puis calculer $v$ pour $a=60$ et $b=90$.`, h: R`Passe à l’inverse dans l’inégalité de la question 2.`, c: [R`D’après la question 2, $\dfrac2{a+b}\leqslant\dfrac12\left(\dfrac1a+\dfrac1b\right)$, et les deux membres sont strictement positifs. La fonction inverse est strictement décroissante sur $]0\,;+\infty[$, donc $\dfrac{a+b}2\geqslant\dfrac2{\frac1a+\frac1b}=v$.`, R`Pour $a=60$ et $b=90$ : $\dfrac1{60}+\dfrac1{90}=\dfrac3{180}+\dfrac2{180}=\dfrac1{36}$, donc $v=2\times36=72$.`, R`**Conclusion.** La vitesse moyenne est toujours inférieure ou égale à $\dfrac{a+b}2$. Ici, elle vaut $72$ km/h, et non $75$ km/h.`], g: [[2, 'J’ai précisé que les deux membres sont strictement positifs avant d’inverser.', 'hyp'], [1, 'Le sens de l’inégalité est changé et justifié.', 'rai'], [2, 'J’ai trouvé 72 km/h et conclu par une phrase.', 'con']] }] }
],
OFFICIELS: [
  ['26-MATJ1AN1', 'exercice 4, page 9', 'Convexité, point d’inflexion, tangente (avec logarithme)', BO + 'jour-1-517034.pdf#page=9'],
  ['26-MATJ1G11', 'exercice 4, partie A, page 6', 'Variations, convexité et tangente (avec logarithme)', BO + 'jour-1-517247.pdf#page=6'],
  ['26-MATJ2JA1', 'exercice 4, affirmation 1, page 5', 'Convexité d’une composée', BO + 'jour-2-517439.pdf#page=5']
]
};
