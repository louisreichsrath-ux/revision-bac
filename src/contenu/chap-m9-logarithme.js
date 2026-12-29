SRC.progln = ['Programme officiel de terminale, partie « Fonction logarithme »', PROGRAMMES.m.src];
CH.m9 = {
slug: 'logarithme', court: 'le logarithme népérien', sur: 'sur le logarithme népérien', debut: 'Commence le logarithme népérien', src: ['progln'], ess: 2,
note: 'Exemples et exercices rédigés pour l’appli.',
act: { lx: 2 },
ACT: {
  miroir() {
    const x = act.lx, l = Math.log(x), X = v => 110 + v * 34, Y = v => 130 - v * 34; let a = '', b = '';
    for (let t = -3; t <= 1.35; t += .1) a += (a ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(Math.exp(t)).toFixed(1); for (let t = .05; t <= 6; t += .08) b += (b ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(Math.log(t)).toFixed(1);
    return `<h3>Deux courbes en miroir</h3><svg viewBox="0 0 330 230" role="img" aria-label="Courbes de ln et de exp, symétriques par rapport à la droite y = x"><path d="M5 130H325M110 5V225" stroke="var(--encre)"/><path d="M10 230L235 5" stroke="var(--clair)" stroke-dasharray="5 4" stroke-width="2"/><path d="${a}" fill="none" stroke="var(--orange)" stroke-width="2.5"/><path d="${b}" fill="none" stroke="var(--bleu)" stroke-width="2.5"/><circle cx="${X(x)}" cy="${Y(l)}" r="5" fill="var(--bleu)"/>${l > -3 && Y(x) > 5 ? `<circle cx="${X(l)}" cy="${Y(x)}" r="5" fill="var(--orange)"/>` : ''}<text x="292" y="${Y(1.55) - 14}">ln</text><text x="${X(1.1) - 34}" y="22">exp</text></svg><label>x = <b>${nb(x, 2)}</b><input type="range" data-i="lx" min="0.1" max="3.5" step="0.1" value="${x}"></label><p>ln(${nb(x, 2)}) ≈ <b>${nb(l, 2)}</b>, et l’exponentielle de ce nombre redonne ${nb(x, 2)}. ${x < 1 ? 'Entre 0 et 1, le logarithme est négatif.' : x === 1 ? 'ln(1) = 0.' : 'Au-delà de 1, il est positif.'}</p>`;
  }
},
COMP: {
  def: ['Définition et lien avec l’exponentielle', 1, 'Complète : y = ln x équivaut à x = …, pour x …'],
  alg: ['Propriétés algébriques', 2, 'Écris ln 72 avec ln 2 et ln 3 seulement.'],
  equ: ['Équations et inéquations', 3, 'Commence chaque résolution par l’ensemble de définition.'],
  der: ['Dérivée et variations', 4, 'Dérive ln(x² + 1), puis x ln x, en citant l’ensemble de dérivabilité.'],
  lim: ['Limites et croissances comparées', 5, 'Récite les limites en 0 et en +∞, avec les trois croissances comparées.']
},
LECONS: [
{ t: 'Le logarithme, réciproque de l’exponentielle', min: 8, b: [
  ['p', R`La fonction exponentielle est continue et strictement croissante sur $\mathbb R$, avec pour limites $0$ et $+\infty$. Pour tout réel $x>0$, l’équation $e^y=x$ a donc une **unique** solution réelle $y$.`],
  ['def', 'Logarithme népérien', R`Pour tout réel $x>0$, $\ln x$ est l’unique réel $y$ tel que $e^y=x$. La fonction $\ln$ est définie sur $]0\,;+\infty[$.`],
  ['tab', 'Conséquences', [[R`Pour $x>0$`, R`$e^{\ln x}=x$`], [R`Pour tout réel $x$`, R`$\ln(e^x)=x$`], ['Valeurs', R`$\ln1=0$ et $\ln e=1$`]]],
  ['act', 'miroir'],
  ['p', R`Dans un repère orthonormé, les courbes de $\ln$ et de l’exponentielle sont **symétriques** par rapport à la droite d’équation $y=x$.`],
  ['ex', R`Déterminer l’ensemble de définition de $f:x\mapsto\ln(5-2x)$.`, [R`$\ln(5-2x)$ existe si et seulement si $5-2x>0$, c’est-à-dire $x<\dfrac52$.`, R`L’ensemble de définition de $f$ est $\left]-\infty\,;\dfrac52\right[$.`]],
  ['piege', R`$\ln0$ et $\ln(-3)$ n’existent pas. En revanche, un logarithme peut être négatif : $\ln0{,}5\approx-0{,}69$.`]],
  k: { q: R`Que vaut $e^{\ln7}$ ?`, o: ['7', R`$\ln7$`, R`$e^7$`], e: R`Les deux fonctions se défont l’une l’autre : $e^{\ln x}=x$ pour $x>0$.` } },
{ t: 'Transformer des produits en sommes', min: 8, b: [
  ['th', 'Propriétés algébriques', R`Pour tous réels $a>0$ et $b>0$ et tout entier relatif $n$ :
$\ln(ab)=\ln a+\ln b$
$\ln\dfrac1b=-\ln b$ et $\ln\dfrac ab=\ln a-\ln b$
$\ln(a^n)=n\ln a$ et $\ln\sqrt a=\dfrac12\ln a$`],
  ['dem', 'D’où vient la formule du produit', [R`Soient $a>0$ et $b>0$. $e^{\ln a+\ln b}=e^{\ln a}\times e^{\ln b}=ab$.`, R`Or $\ln(ab)$ est l’unique réel dont l’exponentielle vaut $ab$. Donc $\ln(ab)=\ln a+\ln b$.`]],
  ['ex', R`Écrire $\ln72-2\ln3$ le plus simplement possible.`, [R`$72=8\times9=2^3\times3^2$, donc $\ln72=3\ln2+2\ln3$.`, R`Ainsi, $\ln72-2\ln3=3\ln2$.`]],
  ['av', R`$\ln(x^2)=2\ln x$`, R`Pour tout réel $x>0$, $\ln(x^2)=2\ln x$.`, R`Pour $x<0$, $\ln(x^2)$ existe mais $\ln x$ n’existe pas. Précise toujours les conditions.`],
  ['piege', R`Il n’y a **aucune** formule pour $\ln(a+b)$. Et $\dfrac{\ln a}{\ln b}$ n’est pas $\ln\dfrac ab$.`]],
  k: { q: R`À quoi est égal $\ln8$ ?`, o: [R`$3\ln2$`, R`$(\ln2)^3$`, R`$\ln2+\ln3$`], e: R`$8=2^3$, donc $\ln8=3\ln2$.` } },
{ t: 'Équations et inéquations', min: 10, b: [
  ['th', 'Comparer deux logarithmes', R`La fonction $\ln$ est strictement croissante sur $]0\,;+\infty[$. Pour tous $a>0$ et $b>0$ :
$\ln a=\ln b\iff a=b$ et $\ln a<\ln b\iff a<b$.`],
  ['meth', 'résoudre avec un logarithme', R`1. Donne l’**ensemble de définition** : chaque quantité dans un $\ln$ est strictement positive.
2. Écris une égalité entre deux logarithmes, ou prends l’exponentielle : $\ln X=k\iff X=e^k$.
3. Résous, puis garde seulement les solutions dans l’ensemble de définition.`],
  ['ex', R`Résoudre $\ln(x)+\ln(x-3)=\ln4$.`, [R`L’équation est définie si $x>0$ et $x-3>0$, donc sur $]3\,;+\infty[$.`, R`Soit $x>3$. L’équation équivaut à $\ln(x(x-3))=\ln4$, donc à $x^2-3x-4=0$.`, R`$\Delta=9+16=25$. Les racines sont $-1$ et $4$. Seul $4$ appartient à $]3\,;+\infty[$.`, R`L’ensemble des solutions est $S=\{4\}$.`]],
  ['ex', R`Déterminer le plus petit entier $n$ tel que $0{,}8^n\leqslant0{,}01$.`, [R`$0{,}8^n\leqslant0{,}01\iff n\ln0{,}8\leqslant\ln0{,}01$, car $\ln$ est strictement croissante sur $]0\,;+\infty[$.`, R`$\ln0{,}8<0$, donc $n\geqslant\dfrac{\ln0{,}01}{\ln0{,}8}\approx20{,}6$. Le plus petit entier est **21**.`]],
  ['piege', R`Si $0<q<1$, alors $\ln q<0$ : on **change le sens** de l’inégalité en divisant par $\ln q$.`]],
  k: { q: R`Résoudre $\ln x=-2$ dans $]0\,;+\infty[$.`, o: [R`$x=e^{-2}$`, 'Pas de solution', R`$x=-e^2$`], e: R`$e^{-2}>0$ : c’est une solution, et elle est unique.` } },
{ t: 'Dérivée et variations', min: 9, b: [
  ['th', 'Dérivée du logarithme', R`La fonction $\ln$ est dérivable sur $]0\,;+\infty[$ et, pour tout $x>0$, $\ln'(x)=\dfrac1x$.`],
  ['dem', 'Démonstration exigible, la dérivabilité étant admise', [R`Pour tout $x>0$, $e^{\ln x}=x$. On dérive les deux membres sur $]0\,;+\infty[$.`, R`La dérivée de $x\mapsto e^{\ln x}$ est $x\mapsto\ln'(x)\,e^{\ln x}=x\ln'(x)$. Celle de $x\mapsto x$ est $1$.`, R`Donc $x\ln'(x)=1$ et, comme $x\neq0$, $\ln'(x)=\dfrac1x$.`]],
  ['th', 'Dérivée d’une composée', R`Si $u$ est dérivable et **strictement positive** sur un intervalle $I$, alors $\ln(u)$ est dérivable sur $I$ et $(\ln u)'=\dfrac{u'}u$.`],
  ['p', R`Comme $\dfrac1x>0$ sur $]0\,;+\infty[$, $\ln$ est strictement croissante. Sa dérivée seconde, $-\dfrac1{x^2}$, est négative : $\ln$ est **concave**.`],
  ['ex', R`Étudier les variations de $f:x\mapsto x\ln x$ sur $]0\,;+\infty[$.`, [R`$f$ est dérivable sur $]0\,;+\infty[$ comme produit. Pour tout $x>0$, $f'(x)=1\times\ln x+x\times\dfrac1x=\ln x+1$.`, R`$f'(x)\geqslant0\iff\ln x\geqslant-1\iff x\geqslant e^{-1}$.`, R`$f$ est donc strictement décroissante sur $]0\,;e^{-1}]$ et strictement croissante sur $[e^{-1}\,;+\infty[$. Son minimum vaut $f(e^{-1})=-e^{-1}$.`]],
  ['piege', R`La dérivée de $\ln(3x)$ est $\dfrac3{3x}=\dfrac1x$, et non $\dfrac1{3x}$. N’oublie pas $u'$.`]],
  k: { q: R`Quelle est la dérivée de $x\mapsto\ln(x^2+1)$ sur $\mathbb R$ ?`, o: [R`$x\mapsto\dfrac{2x}{x^2+1}$`, R`$x\mapsto\dfrac1{x^2+1}$`, R`$x\mapsto\dfrac1{2x}$`], e: R`$\dfrac{u'}u$ avec $u(x)=x^2+1$.` } },
{ t: 'Limites et croissances comparées', min: 9, b: [
  ['th', 'Limites du logarithme', R`$\displaystyle\lim_{x\to0^+}\ln x=-\infty$ et $\displaystyle\lim_{x\to+\infty}\ln x=+\infty$. L’axe des ordonnées est asymptote verticale à la courbe.`],
  ['th', 'Croissances comparées', R`Pour tout entier $n\geqslant1$ : $\displaystyle\lim_{x\to+\infty}\dfrac{\ln x}{x^n}=0$ et $\displaystyle\lim_{x\to0^+}x^n\ln x=0$. Les puissances de $x$ l’emportent sur le logarithme.`],
  ['dem', R`Démonstration exigible : limite de x ln x en 0`, [R`Pour $x>0$, on pose $X=\ln x$, donc $x=e^X$ et $x\ln x=Xe^X$.`, R`Quand $x$ tend vers $0^+$, $X$ tend vers $-\infty$. Par croissances comparées, $\displaystyle\lim_{X\to-\infty}Xe^X=0$.`, R`Par composition, $\displaystyle\lim_{x\to0^+}x\ln x=0$.`]],
  ['ex', R`Déterminer la limite en $+\infty$ de $f:x\mapsto x-\ln x$.`, [R`C’est une forme indéterminée « $\infty-\infty$ ». Pour tout $x>0$, on factorise par $x$ : $f(x)=x\left(1-\dfrac{\ln x}x\right)$.`, R`Par croissances comparées, $\displaystyle\lim_{x\to+\infty}\dfrac{\ln x}x=0$, donc la parenthèse tend vers $1$. Par produit, $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$.`]],
  ['piege', R`En $0^+$, $\dfrac{\ln x}x$ n’est **pas** une forme indéterminée : c’est « $\dfrac{-\infty}{0^+}$ », donc $-\infty$.`]],
  k: { q: R`Quelle est la limite de $\dfrac{\ln x}x$ en $+\infty$ ?`, o: ['0', R`$+\infty$`, '1'], e: R`$x$ croît beaucoup plus vite que $\ln x$.` } }
],
QUESTIONS: [
  ['def', 'hyp', R`Quel est l’ensemble de définition de $x\mapsto\ln(x+4)$ ?`, [R`$]-4\,;+\infty[$`, R`$[-4\,;+\infty[$`, R`$]0\,;+\infty[$`, R`$\mathbb R$`], R`Il faut $x+4>0$, avec une inégalité stricte.`],
  ['def', 'cal', R`Que vaut $\ln(e^3)$ ?`, ['3', R`$e^3$`, R`$3e$`, '1'], R`$\ln(e^x)=x$ pour tout réel $x$.`],
  ['def', 'cou', R`Les courbes de $\ln$ et de l’exponentielle, dans un repère orthonormé, sont symétriques par rapport à…`, [R`la droite d’équation $y=x$`, 'l’axe des abscisses', 'l’axe des ordonnées', 'l’origine'], 'C’est vrai pour une fonction et sa réciproque.'],
  ['alg', 'cal', R`Que vaut $\ln6-\ln2$ ?`, [R`$\ln3$`, R`$\ln4$`, R`$\dfrac{\ln6}{\ln2}$`, R`$\ln12$`], R`$\ln a-\ln b=\ln\dfrac ab$.`],
  ['alg', 'cal', R`À quoi est égal $\ln\sqrt e$ ?`, [R`$\dfrac12$`, R`$\sqrt1$`, R`$2$`, R`$\dfrac e2$`], R`$\ln\sqrt e=\dfrac12\ln e=\dfrac12$.`],
  ['alg', 'hyp', R`Pour quels réels l’égalité $\ln(x^2)=2\ln x$ est-elle vraie ?`, [R`$x>0$`, R`$x\neq0$`, 'Tous les réels', R`$x\geqslant0$`], R`Pour $x<0$, le membre de droite n’existe pas.`],
  ['equ', 'hyp', R`Par quoi commence la résolution de $\ln(2x-1)=\ln(x+3)$ ?`, [R`Les conditions $2x-1>0$ et $x+3>0$`, R`$2x-1=x+3$`, R`$x>0$`, 'On prend l’exponentielle sans condition'], 'Sans ensemble de définition, on peut garder une fausse solution.'],
  ['equ', 'cal', R`Quel est l’ensemble des solutions de $\ln x\leqslant1$ ?`, [R`$]0\,;e]$`, R`$]-\infty\,;e]$`, R`$[0\,;e]$`, R`$]0\,;1]$`], R`Il faut $x>0$, puis $x\leqslant e^1$.`],
  ['equ', 'rai', R`On divise $n\ln0{,}5\leqslant\ln0{,}1$ par $\ln0{,}5$. On obtient…`, [R`$n\geqslant\dfrac{\ln0{,}1}{\ln0{,}5}$`, R`$n\leqslant\dfrac{\ln0{,}1}{\ln0{,}5}$`, R`$n\geqslant\ln0{,}2$`, R`$n\leqslant0{,}2$`], R`$\ln0{,}5<0$ : le sens change.`],
  ['der', 'cal', R`Quelle est la dérivée de $x\mapsto\ln(5x)$ sur $]0\,;+\infty[$ ?`, [R`$x\mapsto\dfrac1x$`, R`$x\mapsto\dfrac1{5x}$`, R`$x\mapsto\dfrac5x$`, R`$x\mapsto5\ln x$`], R`$\dfrac{u'}u=\dfrac5{5x}=\dfrac1x$.`],
  ['der', 'cou', R`Sur $]0\,;+\infty[$, la fonction $\ln$ est…`, ['strictement croissante et concave', 'strictement croissante et convexe', 'strictement décroissante et concave', 'constante'], R`$\ln'(x)=\dfrac1x>0$ et $\ln''(x)=-\dfrac1{x^2}<0$.`],
  ['der', 'cal', R`Quelle est la dérivée de $x\mapsto\dfrac{\ln x}x$ sur $]0\,;+\infty[$ ?`, [R`$x\mapsto\dfrac{1-\ln x}{x^2}$`, R`$x\mapsto\dfrac1{x^2}$`, R`$x\mapsto\dfrac{\ln x-1}{x^2}$`, R`$x\mapsto\dfrac1x$`], R`$\dfrac{\frac1x\times x-\ln x}{x^2}$.`],
  ['lim', 'cou', R`Quelle est la limite de $\ln x$ en $0^+$ ?`, [R`$-\infty$`, '0', R`$+\infty$`, '1'], 'L’axe des ordonnées est asymptote à la courbe.'],
  ['lim', 'cou', R`Quelle est la limite de $x\ln x$ en $0^+$ ?`, ['0', R`$-\infty$`, R`$+\infty$`, 'Elle n’existe pas'], 'C’est une croissance comparée, au programme des démonstrations.'],
  ['lim', 'rai', R`Pour lever l’indétermination de $x^2-\ln x$ en $+\infty$, on factorise par…`, [R`$x^2$`, R`$\ln x$`, R`$\dfrac1x$`, R`$e^x$`], R`$x^2\left(1-\dfrac{\ln x}{x^2}\right)$ tend vers $+\infty$.`]
],
OFFICIELS: [['26-MATJ1AN1', 'exercice 4, page 9', 'Étude d’une fonction avec logarithme', BO + 'jour-1-517034.pdf#page=9'], ['26-MATJ1G11', 'exercice 4, page 6', 'Fonction avec logarithme et tangente', BO + 'jour-1-517247.pdf#page=6'], ['26-MATJ2AN1', 'exercice 4, page 7', 'Problème avec logarithme', BO + 'jour-2-517037.pdf#page=7']],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Calculs et équations', min: 25, intro: 'Les quatre questions sont indépendantes.', q: [
  { s: 'alg', q: R`**1.** Exprimer $A=\ln12+\ln3-\ln4$ et $B=\ln\left(\dfrac{e^3}9\right)$ en fonction de $\ln3$.`, h: 'Regroupe en un seul logarithme.', c: [R`$A=\ln\dfrac{12\times3}4=\ln9=2\ln3$.`, R`$B=\ln(e^3)-\ln9=3-2\ln3$.`], g: [[2, 'A est juste', 'cal'], [2, 'B est juste', 'cal']] },
  { s: 'equ', q: R`**2.** Résoudre l’équation $\ln(x+2)+\ln(x-1)=\ln(4x-2)$.`, h: 'Trois conditions sont à écrire.', c: [R`L’équation est définie si $x+2>0$, $x-1>0$ et $4x-2>0$, c’est-à-dire $x>-2$, $x>1$ et $x>\dfrac12$. On travaille sur $]1\,;+\infty[$.`, R`Soit $x>1$. L’équation équivaut à $\ln((x+2)(x-1))=\ln(4x-2)$, donc à $x^2+x-2=4x-2$, soit $x^2-3x=0$.`, R`$x(x-3)=0$ donne $x=0$ ou $x=3$. Seul $3$ appartient à $]1\,;+\infty[$ : $S=\{3\}$.`], g: [[2, 'L’ensemble de définition est justifié', 'hyp'], [2, 'L’équation est transformée correctement', 'cal'], [1, 'La fausse solution est écartée', 'con']] },
  { s: 'equ', q: R`**3.** Un capital de $2000$ € est placé à $3\ \%$ par an, intérêts composés. Au bout de combien d’années entières dépasse-t-il $3000$ € ?`, h: R`Résous $2000\times1{,}03^n>3000$.`, c: [R`Après $n$ années, le capital vaut $2000\times1{,}03^n$. $2000\times1{,}03^n>3000\iff1{,}03^n>1{,}5$.`, R`La fonction $\ln$ est strictement croissante sur $]0\,;+\infty[$ : cela équivaut à $n\ln1{,}03>\ln1{,}5$.`, R`$\ln1{,}03>0$, donc $n>\dfrac{\ln1{,}5}{\ln1{,}03}\approx13{,}7$. Il faut attendre **14 ans**.`], g: [[2, 'La mise en équation est juste', 'rai'], [2, 'Le sens de l’inégalité est justifié par le signe de ln 1,03', 'hyp'], [1, 'La réponse est un entier avec son unité', 'con']] },
  { s: 'der', q: R`**4.** Soit $g$ la fonction définie sur $]0\,;+\infty[$ par $g(x)=2x-\ln x$. Étudier ses variations et préciser son minimum.`, h: R`Mets $g'(x)$ au même dénominateur.`, c: [R`$g$ est dérivable sur $]0\,;+\infty[$ et, pour tout $x>0$, $g'(x)=2-\dfrac1x=\dfrac{2x-1}x$.`, R`$x>0$, donc $g'(x)$ est du signe de $2x-1$ : négatif sur $\left]0\,;\dfrac12\right[$, nul en $\dfrac12$, positif ensuite.`, R`$g$ est strictement décroissante sur $\left]0\,;\dfrac12\right]$ et strictement croissante sur $\left[\dfrac12\,;+\infty\right[$. Son minimum est $g\left(\dfrac12\right)=1-\ln\dfrac12=1+\ln2$.`], g: [[2, 'La dérivée est juste, avec l’ensemble de dérivabilité', 'hyp'], [2, 'Le signe est justifié', 'rai'], [2, 'Les variations et le minimum exact sont donnés', 'con']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Une fonction avec logarithme', min: 45, intro: R`**Partie A.** Soit $g$ la fonction définie sur $]0\,;+\infty[$ par $g(x)=x^2-1+\ln x$.
**Partie B.** Soit $f$ la fonction définie sur $]0\,;+\infty[$ par $f(x)=x-\dfrac{\ln x}x$. On note $\mathcal C$ sa courbe et $\Delta$ la droite d’équation $y=x$, dans un repère orthonormé.`, q: [
  { s: 'der', q: R`**A.1.** Étudier les variations de $g$ sur $]0\,;+\infty[$.`, h: R`Tous les termes de $g'(x)$ sont positifs.`, c: [R`$g$ est dérivable sur $]0\,;+\infty[$, comme somme. Pour tout $x>0$, $g'(x)=2x+\dfrac1x>0$.`, R`$g$ est donc strictement croissante sur $]0\,;+\infty[$.`], g: [[2, 'La dérivée et son signe sont justifiés', 'cal']] },
  { s: 'der', q: R`**A.2.** Calculer $g(1)$ et en déduire le signe de $g(x)$ sur $]0\,;+\infty[$.`, h: 'Utilise la stricte croissance.', c: [R`$g(1)=1-1+0=0$.`, R`$g$ est strictement croissante. Si $0<x<1$, alors $g(x)<g(1)=0$. Si $x>1$, alors $g(x)>0$. Et $g(1)=0$.`], g: [[2, 'Le signe est déduit des variations', 'rai']] },
  { s: 'lim', q: R`**B.1.** Déterminer les limites de $f$ en $0^+$ et en $+\infty$. Interpréter la première.`, h: 'Une seule des deux est une croissance comparée.', c: [R`**En $0^+$ :** $\ln x$ tend vers $-\infty$ et $\dfrac1x$ tend vers $+\infty$. Par produit, $\dfrac{\ln x}x$ tend vers $-\infty$. Donc $\displaystyle\lim_{x\to0^+}f(x)=+\infty$ : la droite d’équation $x=0$ est asymptote verticale à $\mathcal C$.`, R`**En $+\infty$ :** par croissances comparées, $\displaystyle\lim_{x\to+\infty}\dfrac{\ln x}x=0$. Par somme, $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$.`], g: [[2, 'La limite en 0 est justifiée sans croissance comparée', 'rai'], [1, 'L’asymptote est interprétée', 'con'], [1, 'La croissance comparée est citée en +∞', 'hyp']] },
  { s: 'der', q: R`**B.2.** Montrer que, pour tout $x>0$, $f'(x)=\dfrac{g(x)}{x^2}$. En déduire les variations de $f$.`, h: 'Dérive le quotient, puis mets tout au même dénominateur.', c: [R`$f$ est dérivable sur $]0\,;+\infty[$. Pour tout $x>0$, $f'(x)=1-\dfrac{\frac1x\times x-\ln x}{x^2}=1-\dfrac{1-\ln x}{x^2}=\dfrac{x^2-1+\ln x}{x^2}=\dfrac{g(x)}{x^2}$.`, R`$x^2>0$, donc $f'(x)$ est du signe de $g(x)$. D’après la partie A, $f$ est strictement décroissante sur $]0\,;1]$ et strictement croissante sur $[1\,;+\infty[$. Son minimum est $f(1)=1$.`], g: [[3, 'La dérivée du quotient est détaillée', 'cal'], [2, 'Les variations sont déduites de la partie A', 'con']] },
  { s: 'equ', q: R`**B.3.** Étudier la position relative de $\mathcal C$ et de $\Delta$.`, h: R`Étudie le signe de $f(x)-x$.`, c: [R`Pour tout $x>0$, $f(x)-x=-\dfrac{\ln x}x$, du signe de $-\ln x$.`, R`Si $0<x<1$, $\ln x<0$ : $\mathcal C$ est strictement au-dessus de $\Delta$. Si $x>1$, elle est strictement en dessous. Elles se coupent au point $(1\,;1)$.`], g: [[2, 'Le signe de la différence est étudié', 'rai'], [1, 'Les positions et le point commun sont donnés', 'con']] },
  { s: 'lim', q: R`**B.4.** Montrer que l’équation $f(x)=2$ a exactement deux solutions dans $]0\,;+\infty[$.`, h: 'Travaille sur chaque intervalle de monotonie.', c: [R`$f$ est continue sur $]0\,;+\infty[$, car dérivable.`, R`Sur $]0\,;1]$, $f$ est strictement décroissante, $\displaystyle\lim_{x\to0^+}f(x)=+\infty$ et $f(1)=1$. Comme $1<2$, le corollaire du théorème des valeurs intermédiaires donne une unique solution dans $]0\,;1]$.`, R`Sur $[1\,;+\infty[$, $f$ est strictement croissante, $f(1)=1$ et $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$ : il y a une unique solution dans $[1\,;+\infty[$.`, R`Aucune n’est égale à $1$, car $f(1)=1\neq2$. L’équation a donc exactement **deux** solutions.`], g: [[2, 'Continuité, stricte monotonie et bornes sont écrites', 'hyp'], [2, 'La conclusion regroupe les deux intervalles', 'con']] }] }
]
};
