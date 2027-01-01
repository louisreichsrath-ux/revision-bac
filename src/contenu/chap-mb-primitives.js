SRC.progpr = ['Programme officiel de terminale, partie « Primitives, équations différentielles »', PROGRAMMES.m.src];
CH.m11 = {
slug: 'primitives', court: 'les primitives et équations différentielles', sur: 'sur les primitives et les équations différentielles', debut: 'Commence les primitives', src: ['progpr'], ess: 3,
note: 'Exemples et exercices rédigés pour l’appli.',
act: { y0: 1 },
ACT: {
  famille() {
    const a = -.5, b = 1, e = 2, X = t => 25 + t * 36, Y = v => 175 - v * 34, f = (t, y) => (y - e) * Math.exp(a * t) + e; let s = '';
    for (const y of [0, .5, 1, 1.5, 2, 2.5, 3, 3.5, 4]) { let p = ''; for (let t = 0; t <= 8; t += .2) p += (p ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(f(t, y)).toFixed(1); s += `<path d="${p}" fill="none" stroke="var(--clair)"/>`; }
    let p = ''; for (let t = 0; t <= 8; t += .1) p += (p ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(f(t, act.y0)).toFixed(1);
    return `<h3>Une condition choisit une solution</h3><svg viewBox="0 0 330 200" role="img" aria-label="Courbes solutions d’une équation différentielle"><path d="M25 175H320M25 190V15" stroke="var(--encre)"/>${s}<path d="M25 ${Y(2)}H315" stroke="var(--vert)" stroke-dasharray="5 4" stroke-width="2"/><path d="${p}" fill="none" stroke="var(--bleu)" stroke-width="3"/><circle cx="25" cy="${Y(act.y0)}" r="6" fill="var(--orange)"/><text x="10" y="${Y(2) + 4}">2</text></svg><label>y(0) = <b>${nb(act.y0, 1)}</b><input type="range" data-i="y0" min="0" max="4" step="0.5" value="${act.y0}"></label><p>${T(R`Toutes les courbes sont des solutions de $y'=-0{,}5y+1$. Une seule part de la valeur choisie.`)} ${act.y0 === 2 ? 'Ici, la solution est constante.' : 'Elle se rapproche de 2.'}</p>`;
  }
},
COMP: {
  pri: ['Primitives d’une fonction', 1, 'Vérifie chaque primitive en la dérivant.'],
  cal: ['Calculer une primitive', 2, 'Refais le tableau des primitives, puis trois exemples avec u′.'],
  hom: ['Équation y′ = ay', 3, 'Récite les solutions et redémontre le théorème.'],
  aff: ['Équation y′ = ay + b', 3, 'Trouve la solution constante, ajoute la solution générale, puis la condition initiale.'],
  mod: ['Second membre variable et modélisation', 4, 'Vérifie une solution particulière, puis déduis toutes les solutions.']
},
LECONS: [
{ t: 'Qu’est-ce qu’une primitive ?', min: 8, b: [
  ['def', 'Primitive', R`Soit $f$ une fonction définie sur un intervalle $I$. Une **primitive** de $f$ sur $I$ est une fonction $F$ dérivable sur $I$ telle que $F'=f$. On dit aussi que $F$ est une solution de l’équation différentielle $y'=f$.`],
  ['th', 'Existence', R`Toute fonction **continue** sur un intervalle admet des primitives sur cet intervalle.`],
  ['th', 'Deux primitives diffèrent d’une constante', R`Soient $F$ et $G$ deux primitives de $f$ sur un intervalle $I$. Il existe un réel $k$ tel que, pour tout $x\in I$, $G(x)=F(x)+k$.`],
  ['dem', 'Démonstration exigible', [R`$F$ et $G$ sont dérivables sur $I$, donc $H=G-F$ aussi.`, R`Pour tout $x\in I$, $H'(x)=G'(x)-F'(x)=f(x)-f(x)=0$.`, R`$H'$ est nulle sur l’**intervalle** $I$, donc $H$ est constante : il existe un réel $k$ tel que $G=F+k$.`]],
  ['ex', R`Déterminer la primitive $F$ de $f:x\mapsto6x^2-4x$ sur $\mathbb R$ telle que $F(1)=5$.`, [R`Les primitives de $f$ sur $\mathbb R$ sont les fonctions $x\mapsto2x^3-2x^2+k$, avec $k\in\mathbb R$.`, R`$F(1)=2-2+k=5$ donne $k=5$. Pour tout réel $x$, $F(x)=2x^3-2x^2+5$.`]],
  ['piege', R`On dit **une** primitive : il y en a une infinité. Une condition comme $F(1)=5$ en fixe une seule.`]],
  k: { q: R`$F$ est une primitive de $f$ sur $\mathbb R$. Que peut-on dire de $F+3$ ?`, o: [R`C’est aussi une primitive de $f$`, R`C’est une primitive de $f+3$`, R`C’est la dérivée de $f$`], e: R`$(F+3)'=F'=f$.` } },
{ t: 'Calculer une primitive', min: 10, b: [
  ['tab', 'Primitives des fonctions de référence', [[R`$x^n$, $n\in\mathbb Z$, $n\neq-1$`, R`$\dfrac{x^{n+1}}{n+1}$`], [R`$\dfrac1x$ sur $]0\,;+\infty[$`, R`$\ln x$`], [R`$\dfrac1{\sqrt x}$ sur $]0\,;+\infty[$`, R`$2\sqrt x$`], [R`$e^x$`, R`$e^x$`], [R`$\sin x$`, R`$-\cos x$`], [R`$\cos x$`, R`$\sin x$`]]],
  ['piege', R`Une primitive se cherche sur un **intervalle**. Si $n$ est négatif, $x^n$ n’existe pas en $0$ : on travaille sur $]-\infty\,;0[$ ou sur $]0\,;+\infty[$, jamais sur les deux à la fois. De même, pour $u'u^n$ avec $n$ négatif, $u$ ne doit pas s’annuler.`],
  ['th', 'Primitives et composées', R`Si $u$ est dérivable sur $I$ et $v$ dérivable sur un intervalle contenant les valeurs de $u$, une primitive de $u'\times(v'\circ u)$ sur $I$ est $v\circ u$.`],
  ['tab', 'Les cas les plus utiles', [[R`$u'e^u$`, R`$e^u$`], [R`$u'u^n$, $n\neq-1$`, R`$\dfrac{u^{n+1}}{n+1}$`], [R`$\dfrac{u'}u$, $u>0$`, R`$\ln u$`], [R`$\dfrac{u'}{\sqrt u}$, $u>0$`, R`$2\sqrt u$`], [R`$u'\cos u$`, R`$\sin u$`], [R`$u'\sin u$`, R`$-\cos u$`]]],
  ['meth', 'reconnaître une forme', R`1. Repère la fonction « intérieure » $u$.
2. Calcule $u'$ et cherche-la dans l’expression.
3. S’il manque une constante, multiplie et divise par elle.
4. **Dérive** ton résultat pour vérifier.`],
  ['ex', R`Déterminer une primitive sur $\mathbb R$ de $f:x\mapsto xe^{x^2}$.`, [R`On pose $u(x)=x^2$, donc $u'(x)=2x$. Pour tout réel $x$, $f(x)=\dfrac12\times2xe^{x^2}=\dfrac12u'(x)e^{u(x)}$.`, R`Une primitive de $f$ sur $\mathbb R$ est $F:x\mapsto\dfrac12e^{x^2}$.`]],
  ['piege', R`On ne peut corriger que par une **constante**. On ne divise jamais par une expression contenant $x$. Et une primitive d’un produit n’est pas le produit des primitives.`]],
  k: { q: R`Quelle est une primitive de $x\mapsto e^{3x}$ sur $\mathbb R$ ?`, o: [R`$x\mapsto\dfrac13e^{3x}$`, R`$x\mapsto3e^{3x}$`, R`$x\mapsto e^{3x}$`], e: R`La dérivée de $\dfrac13e^{3x}$ est $\dfrac13\times3e^{3x}=e^{3x}$.` } },
{ t: 'Les équations y′ = ay et y′ = ay + b', min: 11, b: [
  ['th', 'Équation sans second membre', R`Soit $a$ un réel. Les solutions sur $\mathbb R$ de $y'=ay$ sont les fonctions $x\mapsto Ce^{ax}$, avec $C\in\mathbb R$.`],
  ['dem', 'Démonstration exigible', [R`**Vérification.** Si $f(x)=Ce^{ax}$, alors $f'(x)=aCe^{ax}=af(x)$ : $f$ est solution.`, R`**Réciproque.** Soit $f$ une solution. On pose $g(x)=f(x)e^{-ax}$ pour tout réel $x$. $g$ est dérivable sur $\mathbb R$.`, R`$g'(x)=f'(x)e^{-ax}-af(x)e^{-ax}=(f'(x)-af(x))e^{-ax}=0$, car $f'=af$.`, R`$g$ est donc constante sur $\mathbb R$ : il existe $C$ tel que $f(x)e^{-ax}=C$, soit $f(x)=Ce^{ax}$.`]],
  ['th', 'Équation avec second membre constant', R`Soient $a\neq0$ et $b$ deux réels. Les solutions sur $\mathbb R$ de $y'=ay+b$ sont les fonctions $x\mapsto Ce^{ax}-\dfrac ba$, avec $C\in\mathbb R$.`],
  ['act', 'famille'],
  ['ex', R`Résoudre $y'=-3y+6$ avec $y(0)=5$.`, [R`**Solution constante :** $0=-3c+6$ donne $c=2$.`, R`Les solutions de $y'=-3y+6$ sur $\mathbb R$ sont les fonctions $x\mapsto Ce^{-3x}+2$, avec $C\in\mathbb R$.`, R`$y(0)=C+2=5$, donc $C=3$. L’unique solution cherchée est $f:x\mapsto3e^{-3x}+2$.`]],
  ['piege', R`Mets d’abord l’équation sous la forme $y'=ay+b$. Pour $2y'+y=4$, on a $y'=-\dfrac12y+2$, donc $a=-\dfrac12$.`]],
  k: { q: R`Quelles sont les solutions de $y'=4y$ sur $\mathbb R$ ?`, o: [R`$x\mapsto Ce^{4x}$, $C\in\mathbb R$`, R`$x\mapsto e^{4x}+C$, $C\in\mathbb R$`, R`$x\mapsto Ce^{-4x}$, $C\in\mathbb R$`], e: 'La constante multiplie l’exponentielle.' } },
{ t: R`Second membre variable, et modèles`, min: 9, b: [
  ['th', R`Équation avec un second membre f`, R`Soit $\varphi$ une solution particulière de $y'=ay+f$ sur un intervalle $I$. Les solutions sont les fonctions $x\mapsto Ce^{ax}+\varphi(x)$, avec $C\in\mathbb R$.`],
  ['meth', 'traiter ce type de question au bac', R`1. **Vérifie** que la fonction donnée $\varphi$ est solution : calcule $\varphi'$, puis $a\varphi+f$.
2. Résous l’équation sans second membre $y'=ay$.
3. Ajoute $\varphi$.
4. Utilise la condition initiale en **dernier**.`],
  ['ex', R`Soit $(E):y'=2y+4x$. Montrer que $\varphi:x\mapsto-2x-1$ est solution, puis résoudre $(E)$.`, [R`Pour tout réel $x$, $\varphi'(x)=-2$ et $2\varphi(x)+4x=-4x-2+4x=-2$. Donc $\varphi$ est une solution de $(E)$ sur $\mathbb R$.`, R`Les solutions de $y'=2y$ sont les fonctions $x\mapsto Ce^{2x}$. Celles de $(E)$ sont donc les fonctions $x\mapsto Ce^{2x}-2x-1$, avec $C\in\mathbb R$.`]],
  ['p', R`**Où les rencontre-t-on ?** Refroidissement d’un corps, charge d’un condensateur, vitesse avec frottements, médicament dans le sang. Dans chaque cas, la vitesse de variation dépend de la valeur actuelle.`],
  ['p', R`**Méthode d’Euler.** Pour approcher une solution avec un pas $h$, on répète $y_{n+1}=y_n+h\,y'_n$. Plus $h$ est petit, plus l’approximation est en général précise.`],
  ['piege', R`La condition initiale s’applique à la solution **complète**, et non à $Ce^{ax}$ seul.`]],
  k: { q: 'Quand utilise-t-on la condition initiale ?', o: ['Après avoir écrit toutes les solutions', R`Dès l’équation $y'=ay$`, 'Avant de chercher la solution particulière'], e: 'Elle détermine la constante de la solution complète.' } }
],
QUESTIONS: [
  ['pri', 'cou', R`Que signifie « $F$ est une primitive de $f$ sur $I$ » ?`, [R`$F'=f$ sur $I$`, R`$f'=F$ sur $I$`, R`$F=f+k$ sur $I$`, R`$F\times f=1$ sur $I$`], R`On retrouve $f$ en dérivant $F$.`],
  ['pri', 'rai', R`$F$ et $G$ sont deux primitives de $f$ sur $\mathbb R$, avec $F(0)=1$ et $G(0)=4$. Que vaut $G(7)-F(7)$ ?`, ['3', '7', '0', 'On ne peut pas savoir'], R`$G-F$ est constante sur $\mathbb R$.`],
  ['pri', 'cal', R`Quelle est la primitive de $x\mapsto2x$ qui vaut $1$ en $2$ ?`, [R`$x\mapsto x^2-3$`, R`$x\mapsto x^2+1$`, R`$x\mapsto x^2$`, R`$x\mapsto2x-3$`], R`$F(x)=x^2+k$ et $4+k=1$.`],
  ['cal', 'cal', R`Quelle est une primitive de $x\mapsto\dfrac1{x^3}$ sur $]0\,;+\infty[$ ?`, [R`$x\mapsto-\dfrac1{2x^2}$`, R`$x\mapsto-\dfrac3{x^4}$`, R`$x\mapsto\ln(x^3)$`, R`$x\mapsto\dfrac1{4x^4}$`], R`$x^{-3}$ a pour primitive $\dfrac{x^{-2}}{-2}$.`],
  ['cal', 'cal', R`Quelle est une primitive de $x\mapsto\dfrac{2x}{x^2+1}$ sur $\mathbb R$ ?`, [R`$x\mapsto\ln(x^2+1)$`, R`$x\mapsto\dfrac{x^2}{x^2+1}$`, R`$x\mapsto2\sqrt{x^2+1}$`, R`$x\mapsto-\dfrac1{x^2+1}$`], R`C’est $\dfrac{u'}u$ avec $u(x)=x^2+1>0$.`],
  ['cal', 'cal', R`Quelle est une primitive de $x\mapsto\sin(2x)$ sur $\mathbb R$ ?`, [R`$x\mapsto-\dfrac12\cos(2x)$`, R`$x\mapsto2\cos(2x)$`, R`$x\mapsto\cos(2x)$`, R`$x\mapsto-2\cos(2x)$`], R`Dérive : $-\dfrac12\times(-2\sin(2x))=\sin(2x)$.`],
  ['cal', 'rai', R`Une primitive de $x\mapsto(3x+1)^4$ sur $\mathbb R$ est…`, [R`$x\mapsto\dfrac{(3x+1)^5}{15}$`, R`$x\mapsto\dfrac{(3x+1)^5}5$`, R`$x\mapsto12(3x+1)^3$`, R`$x\mapsto3(3x+1)^5$`], R`$u'=3$ manque : on divise par $3$, puis par $5$.`],
  ['hom', 'cal', R`Quelle est la solution de $y'=-2y$ telle que $y(0)=7$ ?`, [R`$x\mapsto7e^{-2x}$`, R`$x\mapsto e^{-2x}+7$`, R`$x\mapsto7e^{2x}$`, R`$x\mapsto-2e^{7x}$`], R`$y(x)=Ce^{-2x}$ et $C=y(0)=7$.`],
  ['hom', 'rai', R`Dans la démonstration, pourquoi pose-t-on $g(x)=f(x)e^{-ax}$ ?`, [R`Pour montrer que $g'=0$, donc que $g$ est constante`, 'Pour trouver une valeur approchée', R`Pour montrer que $f'=0$`, 'Pour utiliser une limite'], R`Avec $f'=af$, la dérivée de $g$ est nulle sur $\mathbb R$.`],
  ['hom', 'cal', R`$3y'-6y=0$ s’écrit aussi…`, [R`$y'=2y$`, R`$y'=-2y$`, R`$y'=6y$`, R`$y'=\dfrac12y$`], R`$3y'=6y$, puis on divise par $3$.`],
  ['aff', 'cal', R`Quelle est la solution constante de $y'=-5y+20$ ?`, [R`$4$`, R`$-4$`, R`$20$`, R`$\dfrac14$`], R`Pour une constante, $y'=0$, donc $5c=20$.`],
  ['aff', 'cal', R`Les solutions de $y'=y-3$ sur $\mathbb R$ sont les fonctions…`, [R`$x\mapsto Ce^x+3$`, R`$x\mapsto Ce^x-3$`, R`$x\mapsto Ce^{-3x}$`, R`$x\mapsto Ce^{3x}+1$`], R`$a=1$, $b=-3$ et $-\dfrac ba=3$.`],
  ['aff', 'rai', R`$f$ est une solution de $y'=-0{,}2y+4$. Quelle est sa limite en $+\infty$ ?`, ['20', '4', '0', R`$+\infty$`], R`$f(x)=Ce^{-0{,}2x}+20$ et l’exponentielle tend vers $0$.`],
  ['mod', 'rai', R`Pour montrer que $\varphi$ est solution de $y'=ay+f$, on…`, [R`calcule $\varphi'$ et $a\varphi+f$, puis on compare`, R`calcule seulement $\varphi(0)$`, R`cherche une primitive de $\varphi$`, R`résout $\varphi(x)=0$`], 'Vérifier suffit : on n’a pas à deviner la fonction.'],
  ['mod', 'cal', R`$\varphi:x\mapsto x$ est solution de $y'=y+1-x$. Quelles sont toutes les solutions ?`, [R`$x\mapsto Ce^x+x$`, R`$x\mapsto Cxe^x$`, R`$x\mapsto e^x+Cx$`, R`$x\mapsto Ce^x+1-x$`], R`On ajoute $\varphi$ aux solutions de $y'=y$.`],
  ['mod', 'cal', R`Méthode d’Euler : $y'=2y$, $y(0)=1$, pas $0{,}1$. Que vaut la première approximation $y_1$ ?`, [R`$1{,}2$`, R`$1{,}1$`, R`$2$`, R`$0{,}2$`], R`$y_1=y_0+0{,}1\times2y_0=1+0{,}2$.`]
],
OFFICIELS: [['26-MATJ2ME1', 'exercice 2, pages 3 et 4', 'Modèle avec équation différentielle', BO + 'jour-2-517817.pdf#page=3'], ['26-MATJ2G11', 'exercice 4, pages 7 et 8', 'Équation différentielle et intégrale', BO + 'jour-2-517376.pdf#page=7'], ['26-MATJ1AN1', 'exercice 2, pages 5 et 6', 'Suite, puis équation différentielle', BO + 'jour-1-517034.pdf#page=5']],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Primitives et équations', min: 30, intro: 'Les quatre questions sont indépendantes.', q: [
  { s: 'cal', q: R`**1.** Déterminer une primitive de chacune des fonctions :
$f:x\mapsto4x^3-\dfrac3{x^2}$ sur $]0\,;+\infty[$ ; $g:x\mapsto\dfrac x{\sqrt{x^2+4}}$ sur $\mathbb R$ ; $h:x\mapsto\cos x\,\sin^2x$ sur $\mathbb R$.`, h: R`Pour $g$, $u(x)=x^2+4$. Pour $h$, $u=\sin$.`, c: [R`$F:x\mapsto x^4+\dfrac3x$ est une primitive de $f$ sur $]0\,;+\infty[$.`, R`$u(x)=x^2+4>0$ et $u'(x)=2x$. $g=\dfrac12\times\dfrac{u'}{\sqrt u}$, donc $G:x\mapsto\sqrt{x^2+4}$ est une primitive de $g$ sur $\mathbb R$.`, R`$h=u'u^2$ avec $u=\sin$, donc $H:x\mapsto\dfrac{\sin^3x}3$ est une primitive de $h$ sur $\mathbb R$.`], g: [[2, 'F est juste', 'cal'], [2, 'G est juste, avec u > 0 signalé', 'hyp'], [2, 'H est juste', 'cal']] },
  { s: 'pri', q: R`**2.** Déterminer la primitive $F$ sur $\mathbb R$ de $f:x\mapsto e^{-x}+2$ qui s’annule en $0$.`, h: 'Écris toutes les primitives d’abord.', c: [R`Les primitives de $f$ sur $\mathbb R$ sont les fonctions $x\mapsto-e^{-x}+2x+k$, avec $k\in\mathbb R$.`, R`$F(0)=-1+k=0$, donc $k=1$ et, pour tout réel $x$, $F(x)=-e^{-x}+2x+1$.`], g: [[2, 'La famille des primitives est écrite', 'not'], [2, 'La constante est justifiée', 'con']] },
  { s: 'aff', q: R`**3.** Résoudre l’équation différentielle $2y'+y=8$, avec $y(0)=3$.`, h: R`Mets-la sous la forme $y'=ay+b$.`, c: [R`L’équation équivaut à $y'=-\dfrac12y+4$. La solution constante est $8$.`, R`Les solutions sur $\mathbb R$ sont les fonctions $x\mapsto Ce^{-\frac x2}+8$, avec $C\in\mathbb R$.`, R`$y(0)=C+8=3$, donc $C=-5$. L’unique solution est $x\mapsto8-5e^{-\frac x2}$.`], g: [[1, 'L’équation est mise sous la bonne forme', 'rai'], [2, 'La famille de solutions est juste', 'cou'], [2, 'La constante est déterminée', 'cal']] },
  { s: 'mod', q: R`**4.** Soit $(E):y'=-y+e^{-x}$. Montrer que $\varphi:x\mapsto xe^{-x}$ est une solution sur $\mathbb R$, puis donner toutes les solutions.`, h: 'Dérive un produit.', c: [R`$\varphi$ est dérivable sur $\mathbb R$. Pour tout réel $x$, $\varphi'(x)=e^{-x}-xe^{-x}=-\varphi(x)+e^{-x}$. Donc $\varphi$ est solution de $(E)$.`, R`Les solutions de $y'=-y$ sont les fonctions $x\mapsto Ce^{-x}$. Celles de $(E)$ sont les fonctions $x\mapsto(C+x)e^{-x}$, avec $C\in\mathbb R$.`], g: [[3, 'La vérification est rédigée pour tout réel', 'rai'], [2, 'Toutes les solutions sont données', 'con']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Un café qui refroidit', min: 45, intro: R`Un café à $80\ °\text C$ est posé dans une pièce à $20\ °\text C$. On note $\theta(t)$ sa température en degrés Celsius à l’instant $t\geqslant0$, en minutes. On admet que $\theta$ est solution sur $[0\,;+\infty[$ de $(E):y'=-0{,}05y+1$.
Les données sont fictives.`, q: [
  { s: 'aff', q: R`**1.** Résoudre $(E)$ sur $[0\,;+\infty[$.`, h: 'Commence par la solution constante.', c: [R`Une fonction constante $c$ est solution si $0=-0{,}05c+1$, soit $c=20$.`, R`Les solutions de $(E)$ sur $[0\,;+\infty[$ sont les fonctions $t\mapsto Ce^{-0{,}05t}+20$, avec $C\in\mathbb R$.`], g: [[1, 'La solution constante est trouvée', 'cal'], [2, 'La famille complète est écrite', 'cou']] },
  { s: 'aff', q: R`**2.** Montrer que, pour tout $t\geqslant0$, $\theta(t)=60e^{-0{,}05t}+20$.`, h: 'Utilise la température initiale.', c: [R`$\theta$ est solution de $(E)$ : il existe $C$ tel que $\theta(t)=Ce^{-0{,}05t}+20$ pour tout $t\geqslant0$.`, R`$\theta(0)=80$ donne $C+20=80$, donc $C=60$. D’où $\theta(t)=60e^{-0{,}05t}+20$.`], g: [[2, 'La condition initiale est utilisée sur la solution complète', 'rai']] },
  { s: 'hom', q: R`**3.** Étudier les variations de $\theta$ et sa limite en $+\infty$. Interpréter.`, h: 'Le signe de la dérivée est immédiat.', c: [R`$\theta$ est dérivable sur $[0\,;+\infty[$ et $\theta'(t)=-3e^{-0{,}05t}<0$ : $\theta$ est strictement décroissante sur $[0\,;+\infty[$.`, R`$\displaystyle\lim_{t\to+\infty}-0{,}05t=-\infty$ et $\displaystyle\lim_{X\to-\infty}e^X=0$. Par composition, puis par somme, $\displaystyle\lim_{t\to+\infty}\theta(t)=20$.`, 'Le café refroidit et sa température se rapproche de celle de la pièce, 20 °C.'], g: [[2, 'Les variations sont justifiées', 'cal'], [2, 'La limite est justifiée par composition', 'rai'], [1, 'L’interprétation est donnée', 'con']] },
  { s: 'mod', q: R`**4.** Le café se boit à $50\ °\text C$. Au bout de combien de temps, exactement puis à la minute près ?`, h: R`Résous $\theta(t)=50$.`, c: [R`Pour $t\geqslant0$, $\theta(t)=50\iff e^{-0{,}05t}=\dfrac12\iff-0{,}05t=\ln\dfrac12=-\ln2$.`, R`$t=\dfrac{\ln2}{0{,}05}=20\ln2\approx13{,}9$. Il faut attendre environ **14 minutes**.`], g: [[2, 'L’équation est résolue exactement', 'cal'], [1, 'La réponse est arrondie avec son unité', 'con']] },
  { s: 'mod', q: R`**5.** On applique la méthode d’Euler à $(E)$ avec un pas de $2$ minutes. On note $\theta_0=80$. Montrer que $\theta_{n+1}=0{,}9\theta_n+2$, puis calculer $\theta_1$ et $\theta_2$.`, h: R`$\theta_{n+1}=\theta_n+2\times(-0{,}05\theta_n+1)$.`, c: [R`Pour tout entier naturel $n$, $\theta_{n+1}=\theta_n+2(-0{,}05\theta_n+1)=\theta_n-0{,}1\theta_n+2=0{,}9\theta_n+2$.`, R`$\theta_1=72+2=74$ et $\theta_2=66{,}6+2=68{,}6$. La valeur exacte est $\theta(4)\approx69{,}1$ : l’approximation est proche.`], g: [[2, 'La relation est démontrée', 'rai'], [1, 'Les deux valeurs sont justes', 'cal']] },
  { s: 'cal', q: R`**6.** Déterminer la primitive de $\theta$ sur $[0\,;+\infty[$ qui s’annule en $0$.`, h: R`Une primitive de $t\mapsto e^{at}$ est $t\mapsto\dfrac1ae^{at}$.`, c: [R`$\dfrac{60}{-0{,}05}=-1200$. Les primitives de $\theta$ sont les fonctions $t\mapsto-1200e^{-0{,}05t}+20t+k$, avec $k\in\mathbb R$.`, R`La valeur en $0$ est $-1200+k=0$, donc $k=1200$. La primitive cherchée est $t\mapsto1200(1-e^{-0{,}05t})+20t$.`], g: [[2, 'La famille de primitives est juste', 'cal'], [2, 'La constante est déterminée', 'con']] }] }
]
};
