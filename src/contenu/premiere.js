// « Rappel de première » : notions déjà vues, utiles à un chapitre. Un soutien, jamais évalué : aucun score, aucune trace dans les progrès.
// PREMN : identifiant → { t: titre, o: 'p' (spé maths de première) ou 's' (seconde), b: blocs, x: [énoncé, étapes] }
// PREM : chapitre → [[notion, à quoi elle sert ici], …], dans l’ordre où le chapitre en a besoin
Object.assign(SRC, {
  prog0: ['Attendus de fin d’année de mathématiques, quatrième', EDU + '16-maths-4e-attendus-eduscol1114746pdf-74682.pdf'],
  prog1: ['Programme de spécialité mathématiques de première générale, BO spécial n° 1 du 22 janvier 2019', EDU + 'spe632annexe1063168pdf-84156.pdf'],
  prog2: ['Programme de mathématiques de seconde, BO spécial n° 1 du 22 janvier 2019', EDU + 'spe631annexe1062957pdf-84144.pdf']
});
const PREMN = {
// ---------- Calcul ----------
puiss: { t: 'Puissances et racines carrées', o: 's', b: [
  ['th', 'Puissances', R`Pour tous réels non nuls $a$ et $b$, et tous entiers relatifs $n$ et $p$ :
• $a^n\times a^p=a^{n+p}$ et $\dfrac{a^n}{a^p}=a^{n-p}$ ;
• $(a^n)^p=a^{np}$ et $(ab)^n=a^nb^n$ ;
• $a^{-n}=\dfrac1{a^n}$ et $a^0=1$.`],
  ['th', 'Racines carrées', R`Pour tous réels $a\geqslant0$ et $b\geqslant0$ : $\sqrt{ab}=\sqrt a\,\sqrt b$ et $\left(\sqrt a\right)^2=a$. Pour tout réel $x$ : $\sqrt{x^2}=|x|$.`],
  ['piege', R`$\sqrt{a+b}$ n’est pas égal à $\sqrt a+\sqrt b$ : $\sqrt{9+16}=5$, mais $3+4=7$.`]],
  x: [R`Simplifier $\dfrac{3^{n+1}}{3^{n-1}}$, pour tout entier naturel $n$.`, [R`$\dfrac{3^{n+1}}{3^{n-1}}=3^{(n+1)-(n-1)}=3^2=9$.`]] },
ident: { t: 'Identités remarquables et factorisation', o: 's', b: [
  ['th', 'Identités remarquables', R`Pour tous réels $a$ et $b$ :
• $(a+b)^2=a^2+2ab+b^2$ ;
• $(a-b)^2=a^2-2ab+b^2$ ;
• $(a+b)(a-b)=a^2-b^2$.`]],
  x: [R`Factoriser $x^2-6x+9$ et $4x^2-25$, pour tout réel $x$.`, [R`$x^2-6x+9=x^2-2\times3\times x+3^2=(x-3)^2$.`, R`$4x^2-25=(2x)^2-5^2=(2x-5)(2x+5)$.`]] },
signe: { t: 'Équations produit et tableaux de signes', o: 's', b: [
  ['th', 'Produit nul', 'Un produit de facteurs réels est nul si et seulement si l’un au moins des facteurs est nul.'],
  ['meth', 'étudier le signe d’un produit ou d’un quotient', R`**1.** Cherche les valeurs interdites, puis regroupe tout d’un seul côté.
**2.** Factorise, ou réduis au même dénominateur.
**3.** Étudie le signe de chaque facteur dans un tableau.
**4.** Applique la règle des signes, puis conclus avec un ensemble de solutions.`],
  ['piege', R`On ne multiplie pas une inégalité par une expression dont on ne connaît pas le signe.`]],
  x: [R`Résoudre $\dfrac{x-2}{x+1}\geqslant0$.`, [R`L’expression est définie pour $x\neq-1$.`, R`Le numérateur est positif ou nul si $x\geqslant2$, le dénominateur est strictement positif si $x>-1$.`, R`Le quotient est positif ou nul si $x<-1$ ou si $x\geqslant2$. L’ensemble des solutions est $]-\infty\,;-1[\,\cup\,[2\,;+\infty[$.`]] },
systeme: { t: 'Systèmes de deux équations', o: 's', b: [
  ['meth', 'résoudre un système', R`**Substitution :** exprime une inconnue en fonction de l’autre, puis remplace dans l’autre équation.
**Combinaison :** multiplie les équations pour faire disparaître une inconnue en les ajoutant.
Vérifie ensuite le couple trouvé dans les deux équations.`]],
  x: [R`Résoudre $\begin{cases}x+2y=4\\3x-y=5\end{cases}$`, [R`La première équation donne $x=4-2y$.`, R`On remplace dans la seconde : $3(4-2y)-y=5$, soit $12-7y=5$, donc $y=1$.`, R`Alors $x=4-2\times1=2$. La solution est le couple $(2\,;1)$.`]] },
isoler: { t: 'Isoler une grandeur dans une formule', o: 's', b: [
  ['meth', 'isoler une lettre', R`**1.** Repère la grandeur cherchée.
**2.** Fais la même opération des deux côtés, jamais par zéro.
**3.** Remplace par les valeurs à la fin seulement, avec les unités.`]],
  x: [R`À partir de $E=\dfrac12mv^2$, avec $m>0$ et $v\geqslant0$, exprimer $v$.`, [R`On multiplie par $2$ et on divise par $m$ : $v^2=\dfrac{2E}m$.`, R`Comme $v\geqslant0$ : $v=\sqrt{\dfrac{2E}m}$.`]] },
dix: { t: 'Puissances de 10 et ordres de grandeur', o: 'c', b: [
  ['def', 'Écriture scientifique', R`Tout nombre décimal positif non nul s’écrit $a\times10^n$, avec $1\leqslant a<10$ et $n$ entier relatif.`],
  ['tab', 'Préfixes utiles', [['nano (n)', R`$10^{-9}$`], ['micro (µ)', R`$10^{-6}$`], ['milli (m)', R`$10^{-3}$`], ['kilo (k)', R`$10^3$`], ['méga (M)', R`$10^6$`], ['giga (G)', R`$10^9$`]]]],
  x: [R`Calculer $\dfrac{6\times10^{-7}}{2\times10^{-4}}$.`, [R`$\dfrac62\times10^{-7-(-4)}=3\times10^{-3}$.`]] },
abs: { t: 'Valeur absolue et distance', o: 's', b: [
  ['def', 'Valeur absolue', R`Pour tout réel $x$ : $|x|=x$ si $x\geqslant0$, et $|x|=-x$ si $x<0$. Le nombre $|x-a|$ est la **distance** entre les réels $x$ et $a$.`],
  ['th', 'Intervalle centré', R`Pour tout réel $a$ et tout réel $r>0$ : $|x-a|\leqslant r$ équivaut à $a-r\leqslant x\leqslant a+r$.`]],
  x: [R`Traduire $|x-3|<0{,}5$ par un encadrement.`, [R`La distance de $x$ à $3$ est inférieure à $0{,}5$, donc $2{,}5<x<3{,}5$.`]] },
evol: { t: 'Proportions et évolutions en pourcentage', o: 's', b: [
  ['th', 'Coefficient multiplicateur', R`Augmenter une valeur de $t\,\%$, c’est la multiplier par $1+\dfrac t{100}$. La diminuer de $t\,\%$, c’est la multiplier par $1-\dfrac t{100}$.`],
  ['piege', 'Des évolutions successives se multiplient. Les pourcentages ne s’ajoutent pas.']],
  x: [R`Un prix baisse de $20\,\%$, puis augmente de $20\,\%$. Quel est le coefficient global ?`, [R`$0{,}8\times1{,}2=0{,}96$ : le prix a baissé de $4\,\%$ au total.`]] },
arit: { t: 'Multiples, diviseurs, nombres premiers', o: 's', b: [
  ['def', 'Multiple et diviseur', R`Soit $a$ et $b$ deux entiers. $a$ est un **multiple** de $b$ s’il existe un entier $k$ tel que $a=kb$. Si $b\neq0$, on dit que $b$ est un **diviseur** de $a$.`],
  ['tab', 'Parité', [['Nombre pair', R`il s’écrit $2k$, avec $k$ entier`], ['Nombre impair', R`il s’écrit $2k+1$, avec $k$ entier`]]],
  ['def', 'Nombre premier', 'Un entier naturel est premier s’il a exactement deux diviseurs positifs : 1 et lui-même. Le nombre 1 n’est donc pas premier.']],
  x: [R`Démontrer que le carré d’un entier impair est impair.`, [R`Soit $n=2k+1$, avec $k$ entier.`, R`$n^2=4k^2+4k+1=2(2k^2+2k)+1$.`, R`Le nombre $2k^2+2k$ est entier, donc $n^2$ est impair.`]] },
// ---------- Second degré ----------
degre: { t: 'Équation du second degré', o: 'p', b: [
  ['th', 'Discriminant', R`Soit $a$, $b$, $c$ des réels, avec $a\neq0$, et $\Delta=b^2-4ac$. L’équation $ax^2+bx+c=0$ a dans $\mathbb R$ :
• si $\Delta>0$, deux solutions : $x_1=\dfrac{-b-\sqrt\Delta}{2a}$ et $x_2=\dfrac{-b+\sqrt\Delta}{2a}$ ;
• si $\Delta=0$, une seule solution : $x_0=-\dfrac b{2a}$ ;
• si $\Delta<0$, aucune solution réelle.`],
  ['th', 'Somme et produit', R`Si $\Delta\geqslant0$, les racines (égales si $\Delta=0$) vérifient $x_1+x_2=-\dfrac ba$ et $x_1x_2=\dfrac ca$.`]],
  x: [R`Résoudre $x^2-x-6=0$ dans $\mathbb R$.`, [R`$\Delta=(-1)^2-4\times1\times(-6)=25>0$ : il y a deux solutions réelles.`, R`$x_1=\dfrac{1-5}2=-2$ et $x_2=\dfrac{1+5}2=3$.`, R`L’ensemble des solutions est $\{-2\,;3\}$.`]] },
trin: { t: 'Signe et factorisation d’un trinôme', o: 'p', b: [
  ['th', 'Factorisation', R`Soit $a\neq0$. Si $\Delta>0$, alors $ax^2+bx+c=a(x-x_1)(x-x_2)$. Si $\Delta=0$, alors $ax^2+bx+c=a(x-x_0)^2$.`],
  ['th', 'Signe du trinôme', R`$ax^2+bx+c$ est du signe de $a$, sauf entre les racines quand elles existent.`]],
  x: [R`Étudier le signe de $-x^2+x+6$ sur $\mathbb R$.`, [R`Les racines sont $-2$ et $3$. Ici $a=-1<0$.`, R`Le trinôme est strictement positif sur $]-2\,;3[$, nul en $-2$ et en $3$, et strictement négatif ailleurs.`]] },
canon: { t: 'Forme canonique et parabole', o: 'p', b: [
  ['th', 'Forme canonique', R`Soit $a\neq0$. Pour tout réel $x$ : $ax^2+bx+c=a(x-\alpha)^2+\beta$, avec $\alpha=-\dfrac b{2a}$ et $\beta=f(\alpha)$.
La parabole a pour sommet $S(\alpha\,;\beta)$ et pour axe de symétrie la droite d’équation $x=\alpha$. Elle a un minimum si $a>0$, un maximum si $a<0$.`]],
  x: [R`Donner le sommet de la parabole d’équation $y=x^2-4x+7$.`, [R`$x^2-4x+7=(x-2)^2-4+7=(x-2)^2+3$.`, R`Le sommet est $S(2\,;3)$. C’est un minimum, car $a=1>0$.`]] },
// ---------- Suites ----------
suite: { t: 'Définir une suite, étudier ses variations', o: 'p', b: [
  ['tab', 'Deux façons de définir une suite', [['Formule explicite', R`$u_n=f(n)$ : on calcule directement n’importe quel terme`], ['Relation de récurrence', R`$u_0$ et $u_{n+1}=f(u_n)$ : on calcule les termes l’un après l’autre`]]],
  ['th', 'Sens de variation', R`La suite $(u_n)$ est croissante si, pour tout entier naturel $n$, $u_{n+1}\geqslant u_n$. On étudie souvent le signe de $u_{n+1}-u_n$.`],
  ['piege', R`$(u_n)$ avec des parenthèses désigne la **suite**. $u_n$ sans parenthèses désigne un **terme**.`]],
  x: [R`Étudier les variations de la suite $(u_n)$ définie pour tout $n\in\mathbb N$ par $u_n=n^2+n$.`, [R`Pour tout $n\in\mathbb N$ : $u_{n+1}-u_n=(n+1)^2+(n+1)-n^2-n=2n+2$.`, R`Or $2n+2>0$, donc la suite $(u_n)$ est strictement croissante.`]] },
sarit: { t: 'Suites arithmétiques', o: 'p', b: [
  ['def', 'Suite arithmétique', R`$(u_n)$ est arithmétique de raison $r$ si, pour tout $n\in\mathbb N$, $u_{n+1}=u_n+r$. Alors, pour tout $n\in\mathbb N$, $u_n=u_0+nr$.`],
  ['th', 'Somme des premiers entiers', R`Pour tout entier $n\geqslant1$ : $1+2+\dots+n=\dfrac{n(n+1)}2$.`]],
  x: [R`$(u_n)$ est arithmétique, avec $u_0=5$ et $r=3$. Calculer $u_{20}$.`, [R`$u_{20}=5+20\times3=65$.`]] },
sgeo: { t: 'Suites géométriques', o: 'p', b: [
  ['def', 'Suite géométrique', R`$(u_n)$ est géométrique de raison $q$ si, pour tout $n\in\mathbb N$, $u_{n+1}=q\,u_n$. Si $q\neq0$, alors, pour tout $n\in\mathbb N$, $u_n=u_0\,q^n$.`],
  ['th', 'Somme des puissances', R`Pour tout réel $q\neq1$ et tout $n\in\mathbb N$ : $1+q+q^2+\dots+q^n=\dfrac{1-q^{n+1}}{1-q}$.`],
  ['piege', R`La somme de $1$ à $q^n$ contient $n+1$ termes, d’où l’exposant $n+1$.`]],
  x: [R`Un capital de $1\,000$ € augmente de $3\,\%$ par an. Exprimer sa valeur $C_n$ après $n$ années.`, [R`Pour tout $n\in\mathbb N$ : $C_{n+1}=1{,}03\,C_n$. La suite $(C_n)$ est géométrique de raison $1{,}03$.`, R`Donc, pour tout $n\in\mathbb N$ : $C_n=1\,000\times1{,}03^n$.`]] },
slim: { t: 'Première idée de la limite d’une suite', o: 'p', b: [
  ['p', 'En première, la limite se conjecture avec un tableau de valeurs ou un graphique. La définition et les démonstrations arrivent en terminale.'],
  ['tab', 'Trois comportements', [['Limite finie', R`$\dfrac1n$ se rapproche de $0$`], ['Limite infinie', R`$n^2$ dépasse n’importe quel nombre`], ['Pas de limite', R`$(-1)^n$ vaut tour à tour $1$ et $-1$`]]]],
  x: [R`Conjecturer la limite de la suite $(u_n)$ définie par $u_n=2+0{,}5^n$.`, [R`$u_0=3$, $u_5\approx2{,}031$ et $u_{10}\approx2{,}001$.`, R`On conjecture que la suite $(u_n)$ a pour limite $2$.`]] },
// ---------- Fonctions ----------
affine: { t: 'Fonctions affines et droites', o: 's', b: [
  ['def', 'Fonction affine', R`$f(x)=mx+p$, définie sur $\mathbb R$. Sa courbe est une droite de coefficient directeur $m$ et d’ordonnée à l’origine $p$.`],
  ['th', 'Coefficient directeur', R`Si $A(x_A\,;y_A)$ et $B(x_B\,;y_B)$ sont deux points de la droite, avec $x_A\neq x_B$ : $m=\dfrac{y_B-y_A}{x_B-x_A}$.`]],
  x: [R`Trouver l’équation de la droite passant par $A(1\,;2)$ et $B(3\,;8)$.`, [R`$m=\dfrac{8-2}{3-1}=3$, donc $y=3x+p$.`, R`$A$ est sur la droite : $2=3\times1+p$, donc $p=-1$. L’équation est $y=3x-1$.`]] },
refs: { t: 'Fonctions carré, inverse, racine carrée', o: 's', b: [
  ['tab', 'À connaître', [[R`$x\mapsto x^2$ sur $\mathbb R$`, R`décroissante sur $]-\infty\,;0]$, croissante sur $[0\,;+\infty[$`], [R`$x\mapsto\dfrac1x$ sur $\mathbb R^*$`, R`décroissante sur $]-\infty\,;0[$ et décroissante sur $]0\,;+\infty[$`], [R`$x\mapsto\sqrt x$ sur $[0\,;+\infty[$`, R`croissante sur $[0\,;+\infty[$`], [R`$x\mapsto x^3$ sur $\mathbb R$`, R`croissante sur $\mathbb R$`]]],
  ['piege', R`La fonction inverse n’est pas décroissante sur $\mathbb R^*$ tout entier : $-1<1$, mais $\dfrac1{-1}<\dfrac11$.`]],
  x: [R`Comparer $\dfrac1{2{,}1}$ et $\dfrac1{2{,}2}$ sans calculer.`, [R`$0<2{,}1<2{,}2$ et la fonction inverse est strictement décroissante sur $]0\,;+\infty[$, donc $\dfrac1{2{,}1}>\dfrac1{2{,}2}$.`]] },
parite: { t: 'Fonctions paires, impaires, périodiques', o: 'p', b: [
  ['def', 'Parité', R`Soit $f$ définie sur un ensemble $D$ symétrique par rapport à $0$. $f$ est **paire** si, pour tout $x\in D$, $f(-x)=f(x)$ ; **impaire** si, pour tout $x\in D$, $f(-x)=-f(x)$.`],
  ['tab', 'Sur la courbe, dans un repère orthogonal', [['Paire', 'symétrie par rapport à l’axe des ordonnées'], ['Impaire', 'symétrie par rapport à l’origine'], [R`Périodique de période $T$`, R`$f(x+T)=f(x)$ : le même motif se répète`]]]],
  x: [R`Étudier la parité de $f:x\mapsto x^3-x$ sur $\mathbb R$.`, [R`$\mathbb R$ est symétrique par rapport à $0$.`, R`Pour tout réel $x$ : $f(-x)=-x^3+x=-f(x)$, donc $f$ est impaire.`]] },
nderiv: { t: 'Taux de variation et nombre dérivé', o: 'p', b: [
  ['def', 'Nombre dérivé', R`Le taux de variation de $f$ entre $a$ et $a+h$, avec $h\neq0$, est $\dfrac{f(a+h)-f(a)}h$. Si ce taux a une limite finie quand $h$ tend vers $0$, $f$ est **dérivable en $a$** et cette limite est $f'(a)$.`],
  ['p', R`$f'(a)$ est le coefficient directeur de la tangente au point d’abscisse $a$. C’est aussi une vitesse instantanée, si $f$ donne une position en fonction du temps.`]],
  x: [R`Calculer le nombre dérivé en $3$ de $f:x\mapsto x^2$, définie sur $\mathbb R$.`, [R`Pour $h\neq0$ : $\dfrac{(3+h)^2-9}h=\dfrac{6h+h^2}h=6+h$.`, R`$6+h$ tend vers $6$ quand $h$ tend vers $0$, donc $f'(3)=6$.`]] },
tang: { t: 'Équation de la tangente', o: 'p', b: [
  ['th', 'Tangente', R`Si $f$ est dérivable en $a$, la tangente à la courbe de $f$ au point d’abscisse $a$ a pour équation $y=f'(a)(x-a)+f(a)$.`]],
  x: [R`Donner la tangente en $1$ à la courbe de $f:x\mapsto x^2$, définie sur $\mathbb R$.`, [R`$f(1)=1$ et, pour tout réel $x$, $f'(x)=2x$, donc $f'(1)=2$.`, R`$y=2(x-1)+1$, soit $y=2x-1$.`]] },
deriv: { t: 'Dérivées usuelles', o: 'p', b: [
  ['tab', 'Fonction, dérivée et ensemble de dérivabilité', [[R`$k$ (constante)`, R`$0$ sur $\mathbb R$`], [R`$mx+p$`, R`$m$ sur $\mathbb R$`], [R`$x^n$, $n\geqslant1$ entier`, R`$nx^{n-1}$ sur $\mathbb R$`], [R`$\dfrac1x$`, R`$-\dfrac1{x^2}$ sur $\mathbb R^*$`], [R`$\dfrac1{x^n}$, $n\geqslant1$ entier`, R`$-\dfrac n{x^{n+1}}$ sur $\mathbb R^*$`], [R`$\sqrt x$`, R`$\dfrac1{2\sqrt x}$ sur $]0\,;+\infty[$`], [R`$\mathrm e^x$`, R`$\mathrm e^x$ sur $\mathbb R$`]]],
  ['piege', R`La fonction racine carrée est définie en $0$, mais elle n’y est pas dérivable. La valeur absolue non plus.`]],
  x: [R`Dériver $f:x\mapsto4x^3-5x+2$ sur $\mathbb R$.`, [R`$f$ est une fonction polynôme, dérivable sur $\mathbb R$. Pour tout réel $x$ : $f'(x)=12x^2-5$.`]] },
operd: { t: 'Dériver une somme, un produit, un quotient', o: 'p', b: [
  ['tab', 'Avec u et v dérivables sur un intervalle I', [[R`$(u+v)'$`, R`$u'+v'$`], [R`$(ku)'$, $k$ réel`, R`$ku'$`], [R`$(uv)'$`, R`$u'v+uv'$`], [R`$\left(\dfrac1v\right)'$, $v$ ne s’annule pas sur $I$`, R`$-\dfrac{v'}{v^2}$`], [R`$\left(\dfrac uv\right)'$, $v$ ne s’annule pas sur $I$`, R`$\dfrac{u'v-uv'}{v^2}$`], [R`$x\mapsto g(ax+b)$`, R`$x\mapsto a\,g'(ax+b)$`]]],
  ['piege', R`$(uv)'$ n’est pas égal à $u'v'$.`]],
  x: [R`Dériver $f:x\mapsto\dfrac{2x}{x^2+1}$ sur $\mathbb R$.`, [R`Pour tout réel $x$, $x^2+1\neq0$ : $f$ est dérivable sur $\mathbb R$ comme quotient.`, R`$f'(x)=\dfrac{2(x^2+1)-2x\times2x}{(x^2+1)^2}=\dfrac{2-2x^2}{(x^2+1)^2}$.`]] },
varia: { t: 'Signe de la dérivée et variations', o: 'p', b: [
  ['th', 'Variations', R`Soit $f$ une fonction dérivable sur un **intervalle** $I$.
• Si $f'\geqslant0$ sur $I$, alors $f$ est croissante sur $I$.
• Si $f'\leqslant0$ sur $I$, alors $f$ est décroissante sur $I$.
• Si $f'=0$ sur $I$, alors $f$ est constante sur $I$.`],
  ['th', 'Extremum', R`Si $f$ est dérivable sur un intervalle ouvert et a un extremum local en $a$, alors $f'(a)=0$. La réciproque est fausse : pour $x\mapsto x^3$, la dérivée s’annule en $0$ sans qu’il y ait d’extremum. On vérifie donc que $f'$ change de signe.`]],
  x: [R`Étudier les variations de $f:x\mapsto x^3-3x$ sur $\mathbb R$.`, [R`$f$ est dérivable sur $\mathbb R$ et, pour tout réel $x$, $f'(x)=3x^2-3=3(x-1)(x+1)$.`, R`$f'$ est positive sur $]-\infty\,;-1]$ et sur $[1\,;+\infty[$, négative sur $[-1\,;1]$.`, R`Donc $f$ est croissante sur $]-\infty\,;-1]$, décroissante sur $[-1\,;1]$ et croissante sur $[1\,;+\infty[$.`]] },
posit: { t: 'Position relative de deux courbes', o: 'p', b: [
  ['meth', 'comparer deux courbes', R`**1.** Calcule $f(x)-g(x)$ sur l’intervalle commun de définition.
**2.** Étudie son signe.
**3.** Si $f(x)-g(x)>0$, la courbe de $f$ est au-dessus de celle de $g$. Si la différence est nulle, les courbes se coupent.`]],
  x: [R`Comparer les courbes de $f:x\mapsto x^2$ et $g:x\mapsto x$ sur $\mathbb R$.`, [R`Pour tout réel $x$ : $x^2-x=x(x-1)$.`, R`La courbe de $f$ est au-dessous de celle de $g$ sur $]0\,;1[$, au-dessus sur $]-\infty\,;0[$ et sur $]1\,;+\infty[$. Les courbes se coupent en $0$ et en $1$.`]] },
expo: { t: 'Fonction exponentielle', o: 'p', b: [
  ['def', 'Exponentielle', R`C’est l’unique fonction dérivable sur $\mathbb R$, égale à sa dérivée, qui vaut $1$ en $0$. On la note $x\mapsto\mathrm e^x$.`],
  ['th', 'Propriétés algébriques', R`Pour tous réels $x$ et $y$, et tout entier relatif $n$ :
• $\mathrm e^{x+y}=\mathrm e^x\,\mathrm e^y$ et $\mathrm e^{x-y}=\dfrac{\mathrm e^x}{\mathrm e^y}$ ;
• $\mathrm e^{-x}=\dfrac1{\mathrm e^x}$ et $(\mathrm e^x)^n=\mathrm e^{nx}$.`],
  ['th', 'Signe et variations', R`Pour tout réel $x$, $\mathrm e^x>0$. La fonction exponentielle est strictement croissante sur $\mathbb R$, donc $\mathrm e^x=\mathrm e^y$ équivaut à $x=y$, et $\mathrm e^x<\mathrm e^y$ équivaut à $x<y$.`]],
  x: [R`Résoudre $\mathrm e^{2x-1}=\mathrm e^{x+3}$ dans $\mathbb R$.`, [R`L’équation équivaut à $2x-1=x+3$, soit $x=4$.`, R`L’ensemble des solutions est $\{4\}$.`]] },
expk: { t: 'Fonctions exponentielles de la forme e^(kt)', o: 'p', b: [
  ['th', 'Dérivée et variations', R`Soit $k$ un réel. La fonction $t\mapsto\mathrm e^{kt}$ est dérivable sur $\mathbb R$, de dérivée $t\mapsto k\,\mathrm e^{kt}$. Elle est strictement croissante si $k>0$ et strictement décroissante si $k<0$.`]],
  x: [R`Étudier les variations de $f:t\mapsto5\,\mathrm e^{-0{,}2t}$ sur $[0\,;+\infty[$.`, [R`Pour tout $t\geqslant0$ : $f'(t)=5\times(-0{,}2)\,\mathrm e^{-0{,}2t}=-\mathrm e^{-0{,}2t}<0$.`, R`Donc $f$ est strictement décroissante sur $[0\,;+\infty[$, à partir de $f(0)=5$.`]] },
// ---------- Trigonométrie ----------
rect: { t: 'Trigonométrie dans le triangle rectangle', o: 's', b: [
  ['th', 'Cosinus, sinus, tangente', R`Dans un triangle rectangle, pour un angle aigu $\alpha$ :
• $\cos\alpha=\dfrac{\text{côté adjacent}}{\text{hypoténuse}}$ ;
• $\sin\alpha=\dfrac{\text{côté opposé}}{\text{hypoténuse}}$ ;
• $\tan\alpha=\dfrac{\text{côté opposé}}{\text{côté adjacent}}=\dfrac{\sin\alpha}{\cos\alpha}$.
De plus, $\cos^2\alpha+\sin^2\alpha=1$.`]],
  x: [R`Une rampe de $5$ m fait un angle de $20°$ avec le sol. Quelle est sa hauteur ?`, [R`$h=5\sin20°\approx1{,}7$ m. Vérifie que la calculatrice est en degrés.`]] },
radian: { t: 'Radian et cercle trigonométrique', o: 'p', b: [
  ['def', 'Radian', R`Sur un cercle de rayon $1$, la mesure d’un angle en radians est la longueur de l’arc qu’il intercepte. Un tour vaut $2\pi$ rad et $180°=\pi$ rad.`],
  ['def', 'Cosinus et sinus d’un réel', R`Le réel $x$ correspond à un point $M$ du cercle trigonométrique, de coordonnées $(\cos x\,;\sin x)$. Pour tout réel $x$ : $\cos^2x+\sin^2x=1$, $-1\leqslant\cos x\leqslant1$ et $-1\leqslant\sin x\leqslant1$.`]],
  x: [R`Convertir $30°$ en radians.`, [R`$30\times\dfrac\pi{180}=\dfrac\pi6$ rad.`]] },
valrem: { t: 'Valeurs remarquables et angles associés', o: 'p', b: [
  ['tab', 'Cosinus et sinus', [[R`$0$`, R`$\cos0=1$ et $\sin0=0$`], [R`$\dfrac\pi6$`, R`$\cos\dfrac\pi6=\dfrac{\sqrt3}2$
$\sin\dfrac\pi6=\dfrac12$`], [R`$\dfrac\pi4$`, R`$\cos\dfrac\pi4=\dfrac{\sqrt2}2$
$\sin\dfrac\pi4=\dfrac{\sqrt2}2$`], [R`$\dfrac\pi3$`, R`$\cos\dfrac\pi3=\dfrac12$
$\sin\dfrac\pi3=\dfrac{\sqrt3}2$`], [R`$\dfrac\pi2$`, R`$\cos\dfrac\pi2=0$
$\sin\dfrac\pi2=1$`]]],
  ['th', 'Angles associés', R`Pour tout réel $x$ :
• $\cos(-x)=\cos x$ et $\sin(-x)=-\sin x$ ;
• $\cos(\pi-x)=-\cos x$ et $\sin(\pi-x)=\sin x$ ;
• $\cos(\pi+x)=-\cos x$ et $\sin(\pi+x)=-\sin x$.`]],
  x: [R`Donner $\cos\dfrac{5\pi}6$.`, [R`$\dfrac{5\pi}6=\pi-\dfrac\pi6$, donc $\cos\dfrac{5\pi}6=-\cos\dfrac\pi6=-\dfrac{\sqrt3}2$.`]] },
fcos: { t: 'Fonctions cosinus et sinus', o: 'p', b: [
  ['th', 'Parité et période', R`Les fonctions cosinus et sinus sont définies sur $\mathbb R$ et périodiques de période $2\pi$. La fonction cosinus est paire, la fonction sinus est impaire.`]],
  x: [R`Montrer que $f:t\mapsto\sin(4t)$, définie sur $\mathbb R$, est périodique de période $\dfrac\pi2$.`, [R`Pour tout réel $t$ : $f\left(t+\dfrac\pi2\right)=\sin(4t+2\pi)=\sin(4t)=f(t)$.`]] },
// ---------- Géométrie ----------
vect: { t: 'Vecteurs : somme et colinéarité', o: 's', b: [
  ['th', 'Relation de Chasles', R`Pour tous points $A$, $B$ et $C$ : $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.`],
  ['def', 'Vecteurs colinéaires', R`Deux vecteurs non nuls $\vec u$ et $\vec v$ sont colinéaires s’il existe un réel $k$ tel que $\vec v=k\,\vec u$. Le vecteur nul est colinéaire à tous les vecteurs.`],
  ['th', 'Alignement et parallélisme', R`$A$, $B$ et $C$ sont alignés si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires. Deux droites $(AB)$ et $(CD)$ sont parallèles si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires.`]],
  x: [R`Simplifier $\overrightarrow{AB}-\overrightarrow{CB}$.`, [R`$\overrightarrow{AB}-\overrightarrow{CB}=\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.`]] },
coord: { t: 'Coordonnées dans un repère du plan', o: 's', b: [
  ['th', 'Vecteur, milieu, distance', R`Dans un repère du plan :
• $\overrightarrow{AB}\begin{pmatrix}x_B-x_A\\y_B-y_A\end{pmatrix}$ ;
• le milieu de $[AB]$ a pour coordonnées $\left(\dfrac{x_A+x_B}2\,;\dfrac{y_A+y_B}2\right)$ ;
• si le repère est **orthonormé**, $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$.`],
  ['th', 'Déterminant', R`$\vec u\begin{pmatrix}x\\y\end{pmatrix}$ et $\vec v\begin{pmatrix}x'\\y'\end{pmatrix}$ sont colinéaires si et seulement si $xy'-yx'=0$. Ce critère est réservé au plan.`]],
  x: [R`Dans un repère orthonormé, $A(1\,;2)$ et $B(4\,;6)$. Calculer $AB$.`, [R`$AB=\sqrt{(4-1)^2+(6-2)^2}=\sqrt{25}=5$.`]] },
scal: { t: 'Produit scalaire : définitions', o: 'p', b: [
  ['def', 'Avec le cosinus', R`Pour deux vecteurs non nuls du plan : $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$. Si l’un des vecteurs est nul, le produit scalaire vaut $0$.`],
  ['th', 'Avec le projeté orthogonal', R`Soit $A$ et $B$ deux points distincts. Si $H$ est le projeté orthogonal de $C$ sur la droite $(AB)$, alors $\overrightarrow{AB}\cdot\overrightarrow{AC}=\overrightarrow{AB}\cdot\overrightarrow{AH}$.`],
  ['th', 'Orthogonalité', R`$\vec u$ et $\vec v$ sont orthogonaux si et seulement si $\vec u\cdot\vec v=0$.`]],
  x: [R`$AB=4$, $AC=3$ et $\widehat{BAC}=60°$. Calculer $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`, [R`$\overrightarrow{AB}\cdot\overrightarrow{AC}=4\times3\times\cos60°=6$.`]] },
scalc: { t: 'Produit scalaire : règles et coordonnées', o: 'p', b: [
  ['th', 'Règles de calcul', R`Pour tous vecteurs $\vec u$, $\vec v$, $\vec w$ et tout réel $k$ :
• $\vec u\cdot\vec v=\vec v\cdot\vec u$ ;
• $\vec u\cdot(\vec v+\vec w)=\vec u\cdot\vec v+\vec u\cdot\vec w$ et $(k\vec u)\cdot\vec v=k(\vec u\cdot\vec v)$ ;
• $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$.`],
  ['th', 'Dans une base orthonormée', R`Si $\vec u\begin{pmatrix}x\\y\end{pmatrix}$ et $\vec v\begin{pmatrix}x'\\y'\end{pmatrix}$, alors $\vec u\cdot\vec v=xx'+yy'$.`]],
  x: [R`$\vec u\begin{pmatrix}2\\3\end{pmatrix}$ et $\vec v\begin{pmatrix}-6\\4\end{pmatrix}$ sont-ils orthogonaux, dans une base orthonormée ?`, [R`$\vec u\cdot\vec v=2\times(-6)+3\times4=0$, donc les vecteurs sont orthogonaux.`]] },
kashi: { t: 'Formule d’Al-Kashi', o: 'p', b: [
  ['th', 'Al-Kashi', R`Dans un triangle $ABC$, avec $a=BC$, $b=CA$ et $c=AB$ : $a^2=b^2+c^2-2bc\cos\widehat A$.`],
  ['p', R`Si $\widehat A=90°$, on retrouve le théorème de Pythagore.`]],
  x: [R`$AB=5$, $AC=8$ et $\widehat{BAC}=60°$. Calculer $BC$.`, [R`$BC^2=25+64-2\times5\times8\times\dfrac12=49$, donc $BC=7$.`]] },
droite: { t: 'Équation d’une droite et vecteur normal', o: 'p', b: [
  ['th', 'Équation cartésienne', R`Dans un repère orthonormé, si $(a\,;b)\neq(0\,;0)$, la droite d’équation $ax+by+c=0$ a pour vecteur normal $\vec n\begin{pmatrix}a\\b\end{pmatrix}$ et pour vecteur directeur $\begin{pmatrix}-b\\a\end{pmatrix}$.`],
  ['p', 'Un vecteur normal est un vecteur non nul orthogonal à un vecteur directeur de la droite.']],
  x: [R`Dans un repère orthonormé, trouver la droite passant par $A(1\,;2)$ et de vecteur normal $\vec n\begin{pmatrix}3\\-1\end{pmatrix}$.`, [R`Son équation est de la forme $3x-y+c=0$.`, R`$A$ est sur la droite : $3-2+c=0$, donc $c=-1$. L’équation est $3x-y-1=0$.`]] },
proj: { t: 'Projeté orthogonal sur une droite', o: 's', b: [
  ['def', 'Projeté orthogonal', R`Le projeté orthogonal d’un point $M$ sur une droite $\Delta$ est le point $H$, intersection de $\Delta$ et de la perpendiculaire à $\Delta$ passant par $M$. Si $M\in\Delta$, alors $H=M$.`],
  ['th', 'Plus courte distance', R`$H$ est le point de $\Delta$ le plus proche de $M$. La distance de $M$ à $\Delta$ est $MH$.`]],
  x: [R`Dans un repère orthonormé, donner le projeté orthogonal de $M(3\,;4)$ sur l’axe des abscisses.`, [R`C’est $H(3\,;0)$. La distance de $M$ à l’axe des abscisses est donc $4$.`]] },
cercle: { t: 'Équation de cercle', o: 'p', b: [
  ['th', 'Centre et rayon', R`Dans un repère orthonormé, le cercle de centre $\Omega(x_0\,;y_0)$ et de rayon $r>0$ a pour équation $(x-x_0)^2+(y-y_0)^2=r^2$.`],
  ['th', 'Cercle de diamètre donné', R`L’ensemble des points $M$ du plan tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est le cercle de diamètre $[AB]$.`]],
  x: [R`Reconnaître l’ensemble d’équation $x^2+y^2-4x+2y-4=0$.`, [R`$(x-2)^2-4+(y+1)^2-1-4=0$, soit $(x-2)^2+(y+1)^2=9$.`, R`C’est le cercle de centre $\Omega(2\,;-1)$ et de rayon $3$.`]] },
aires: { t: 'Aires et volumes usuels', o: 's', b: [
  ['tab', 'Formules', [['Triangle', R`$\dfrac{\text{base}\times\text{hauteur}}2$`], ['Trapèze', R`$\dfrac{(B+b)\times h}2$`], ['Disque', R`$\pi r^2$, pour un périmètre $2\pi r$`], ['Prisme, cylindre', R`$\text{aire de la base}\times\text{hauteur}$`], ['Pyramide, cône', R`$\dfrac13\times\text{aire de la base}\times\text{hauteur}$`], ['Sphère, boule', R`aire $4\pi r^2$, volume $\dfrac43\pi r^3$`]]]],
  x: [R`Calculer l’aire d’un trapèze de bases $2$ et $5$ et de hauteur $4$.`, [R`$\dfrac{(2+5)\times4}2=14$.`]] },
// ---------- Probabilités ----------
evt: { t: 'Événements et probabilités', o: 's', b: [
  ['th', 'Contraire et réunion', R`Pour tous événements $A$ et $B$ : $P(\overline A)=1-P(A)$ et $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.`],
  ['th', 'Équiprobabilité', R`Si toutes les issues ont la même probabilité : $P(A)=\dfrac{\text{nombre d’issues favorables}}{\text{nombre total d’issues}}$.`]],
  x: [R`On lance deux fois une pièce équilibrée. Quelle est la probabilité d’obtenir au moins un pile ?`, [R`L’événement contraire est « deux faces », de probabilité $\dfrac14$.`, R`La probabilité cherchée est $1-\dfrac14=\dfrac34$.`]] },
ens: { t: 'Ensembles, couples et produit cartésien', o: 'p', b: [
  ['tab', 'Vocabulaire', [[R`$A\cap B$`, R`éléments dans $A$ **et** dans $B$`], [R`$A\cup B$`, R`éléments dans $A$ **ou** dans $B$, ou dans les deux`], [R`$A\subset E$`, R`tout élément de $A$ est dans $E$`], [R`$A\times B$`, R`ensemble des couples $(a\,;b)$ avec $a\in A$ et $b\in B$`]]],
  ['piege', R`Dans un couple, l’ordre compte : $(1\,;2)\neq(2\,;1)$. Dans un ensemble, non : $\{1\,;2\}=\{2\,;1\}$.`]],
  x: [R`$A=\{1\,;2\}$ et $B=\{x\,;y\,;z\}$. Combien $A\times B$ a-t-il d’éléments ?`, [R`$2\times3=6$ couples.`]] },
cond: { t: 'Probabilité conditionnelle', o: 'p', b: [
  ['def', 'Probabilité de B sachant A', R`Si $P(A)\neq0$ : $P_A(B)=\dfrac{P(A\cap B)}{P(A)}$. Donc $P(A\cap B)=P(A)\times P_A(B)$.`],
  ['piege', R`$P_A(B)$ et $P_B(A)$ sont en général différentes.`]],
  x: [R`$P(A)=0{,}4$ et $P(A\cap B)=0{,}1$. Calculer $P_A(B)$.`, [R`$P_A(B)=\dfrac{0{,}1}{0{,}4}=0{,}25$.`]] },
arbre: { t: 'Arbre pondéré et probabilités totales', o: 'p', b: [
  ['meth', 'utiliser un arbre', R`**1.** La somme des probabilités des branches issues d’un même nœud vaut $1$.
**2.** Le long d’un chemin, on multiplie.
**3.** Pour un événement, on ajoute les probabilités de ses chemins.`],
  ['th', 'Probabilités totales', R`Si $P(A)\neq0$ et $P(\overline A)\neq0$ : $P(B)=P(A)\times P_A(B)+P(\overline A)\times P_{\overline A}(B)$.`]],
  x: [R`$P(A)=0{,}3$, $P_A(B)=0{,}8$ et $P_{\overline A}(B)=0{,}1$. Calculer $P(B)$.`, [R`$A$ et $\overline A$ forment une partition de l’univers. D’après la formule des probabilités totales :`, R`$P(B)=0{,}3\times0{,}8+0{,}7\times0{,}1=0{,}31$.`]] },
indep: { t: 'Événements et épreuves indépendants', o: 'p', b: [
  ['def', 'Indépendance', R`$A$ et $B$ sont indépendants si $P(A\cap B)=P(A)\times P(B)$. Si $P(A)\neq0$, cela équivaut à $P_A(B)=P(B)$.`],
  ['piege', 'Indépendants ne veut pas dire incompatibles. Incompatibles : les deux événements ne peuvent pas se produire ensemble.']],
  x: [R`On lance deux fois un dé équilibré. Quelle est la probabilité d’obtenir deux $6$ ?`, [R`Les deux lancers sont indépendants : $\dfrac16\times\dfrac16=\dfrac1{36}$.`]] },
va: { t: 'Variable aléatoire et loi', o: 'p', b: [
  ['def', 'Variable aléatoire', R`Une variable aléatoire $X$ associe un réel à chaque issue de l’univers. Donner sa **loi**, c’est donner ses valeurs $x_i$ et les probabilités $p_i=P(X=x_i)$. La somme des $p_i$ vaut $1$.`]],
  x: [R`On gagne $3$ € avec la probabilité $0{,}2$, sinon on perd $1$ €. Donner la loi du gain $X$.`, [R`$P(X=3)=0{,}2$ et $P(X=-1)=1-0{,}2=0{,}8$.`]] },
esp: { t: 'Espérance, variance, écart type', o: 'p', b: [
  ['def', 'Trois indicateurs', R`Si $X$ prend les valeurs $x_1,\dots,x_n$ avec les probabilités $p_1,\dots,p_n$ :
• $E(X)=p_1x_1+\dots+p_nx_n$ ;
• $V(X)=p_1(x_1-E(X))^2+\dots+p_n(x_n-E(X))^2$ ;
• $\sigma(X)=\sqrt{V(X)}$.`],
  ['p', 'L’espérance est la valeur moyenne attendue sur un très grand nombre de répétitions. L’écart type mesure la dispersion autour d’elle.']],
  x: [R`$P(X=3)=0{,}2$ et $P(X=-1)=0{,}8$. Calculer $E(X)$ et $V(X)$.`, [R`$E(X)=3\times0{,}2+(-1)\times0{,}8=-0{,}2$.`, R`$V(X)=0{,}2\times(3{,}2)^2+0{,}8\times(-0{,}8)^2=2{,}56$.`]] },
echant: { t: 'Échantillon et fluctuation', o: 'p', b: [
  ['p', R`Répéter $n$ fois la même expérience donne un échantillon de taille $n$. La moyenne observée change d’un échantillon à l’autre. En première, on constate par simulation qu’elle s’écarte en général moins de l’espérance quand $n$ augmente.`]],
  x: [R`On lance $1\,000$ fois un dé équilibré. Autour de quelle valeur se situe la moyenne observée ?`, [R`Autour de l’espérance : $\dfrac{1+2+3+4+5+6}6=3{,}5$. Elle n’est presque jamais exactement égale.`]] },
stat: { t: 'Moyenne et écart type d’une série', o: 's', b: [
  ['def', 'Moyenne pondérée', R`Pour des valeurs $x_1,\dots,x_p$ de poids $n_1,\dots,n_p$ : $\bar x=\dfrac{n_1x_1+\dots+n_px_p}{n_1+\dots+n_p}$.`],
  ['p', 'L’écart type mesure la dispersion autour de la moyenne : plus il est petit, plus les valeurs sont regroupées.']],
  x: [R`Calculer la moyenne de $12$ (coefficient $2$) et $15$ (coefficient $1$).`, [R`$\bar x=\dfrac{2\times12+1\times15}{2+1}=13$.`]] },
// ---------- Logique et algorithmes ----------
logiq: { t: 'Implication, réciproque, équivalence', o: 'p', b: [
  ['tab', 'Vocabulaire', [[R`Implication $P\Rightarrow Q$`, R`si $P$ est vraie, alors $Q$ est vraie`], ['Réciproque', R`$Q\Rightarrow P$ : elle peut être fausse`], ['Contraposée', R`(non $Q$) $\Rightarrow$ (non $P$) : elle a la même valeur que $P\Rightarrow Q$`], [R`Équivalence $P\Leftrightarrow Q$`, R`les deux implications sont vraies`]]],
  ['piege', R`Un exemple ne démontre pas une propriété « pour tout ». Un seul contre-exemple suffit à la réfuter.`]],
  x: [R`« Si $x=3$, alors $x^2=9$. » La réciproque est-elle vraie dans $\mathbb R$ ?`, [R`Non : pour $x=-3$, on a $x^2=9$, mais $x\neq3$.`]] },
raison: { t: 'Absurde et disjonction des cas', o: 'p', b: [
  ['tab', 'Deux raisonnements', [['Par l’absurde', 'on suppose le contraire de ce que l’on veut démontrer, puis on arrive à une contradiction'], ['Par disjonction des cas', 'on traite séparément tous les cas possibles, sans en oublier']]]],
  x: [R`Démontrer que, pour tout entier $n$, $n(n+1)$ est pair.`, [R`Si $n$ est pair, le produit contient un facteur pair : il est pair.`, R`Si $n$ est impair, alors $n+1$ est pair : le produit est pair.`, R`Dans tous les cas, $n(n+1)$ est pair.`]] },
algo: { t: 'Boucles et fonctions en Python', o: 's', b: [
  ['tab', 'Les structures', [['`for i in range(n):`', R`répète $n$ fois, avec $i$ de $0$ à $n-1$`], ['`while condition:`', 'répète tant que la condition est vraie'], ['`if … else …`', 'choisit selon une condition'], ['`def f(x): … return y`', 'définit une fonction qui renvoie un résultat']]]],
  x: [R`Quelle valeur renvoie cette fonction pour $n=3$ ?
${'```'}
def somme(n):
    s = 0
    for i in range(1, n + 1):
        s = s + i
    return s
${'```'}`, [R`$i$ prend les valeurs $1$, $2$ et $3$, donc la fonction renvoie $1+2+3=6$.`]] },
listes: { t: 'Listes en Python', o: 'p', b: [
  ['tab', 'Manipuler une liste', [['`L = [4, 7, 9]`', 'crée une liste par ses éléments'], ['`L[0]`', 'premier élément : les indices commencent à 0'], ['`len(L)`', 'nombre d’éléments'], ['`L.append(5)`', 'ajoute 5 à la fin'], ['`[k**2 for k in range(4)]`', 'crée la liste [0, 1, 4, 9]']]]],
  x: ['`L = [4, 7, 9]`. Que vaut `L[2]` ?', ['C’est le troisième élément : 9.']] }
};
const PREM = {
m1: [['ens', 'Les listes sont des éléments d’un produit cartésien.'], ['evt', 'Dénombrer sert surtout à calculer des probabilités en situation d’équiprobabilité.'], ['puiss', R`Le nombre de listes avec répétition s’écrit $n^k$.`], ['sarit', R`$1+2+\dots+n$ apparaît quand on compte des paires.`]],
m2: [['vect', 'Chasles et la colinéarité restent vrais dans l’espace.'], ['coord', 'On ajoute une troisième coordonnée. Le critère du déterminant, lui, ne sert plus.'], ['systeme', 'Il permet de décomposer un vecteur sur deux autres.'], ['aires', 'Les figures sont des cubes, des pyramides et des prismes.']],
m3: [['scal', 'La définition est la même, dans un plan qui contient les deux vecteurs.'], ['scalc', 'Il suffit d’ajouter le produit des troisièmes coordonnées.'], ['proj', 'On projette maintenant aussi sur un plan.'], ['coord', 'La distance entre deux points gagne un terme.'], ['aires', 'Le volume d’un tétraèdre demande une hauteur, donc un projeté.']],
m4: [['droite', 'L’équation d’un plan suit la même idée, avec un vecteur normal à trois coordonnées.'], ['vect', 'Un point est sur une droite si deux vecteurs sont colinéaires.'], ['scalc', 'L’équation d’un plan vient d’un produit scalaire nul.'], ['systeme', 'Chercher une intersection revient à résoudre un système.']],
m5: [['suite', 'C’est le point de départ de tout le chapitre.'], ['sarit', 'Son terme général est un premier exemple de récurrence.'], ['sgeo', R`On étudie la limite de $(q^n)$.`], ['slim', 'Le chapitre donne une vraie définition à cette idée.'], ['puiss', R`On simplifie sans cesse des $q^{n+1}$.`], ['varia', R`Les variations de $f$ aident à étudier $u_{n+1}=f(u_n)$.`], ['algo', 'Une boucle permet de chercher un seuil.']],
m6: [['slim', 'La même idée s’applique maintenant à une fonction.'], ['refs', 'Leurs limites servent de référence.'], ['signe', R`Pour une limite infinie en un point, il faut le signe du dénominateur.`], ['trin', 'Il donne le signe d’un dénominateur du second degré.'], ['expo', 'Le chapitre étudie ses limites et sa croissance.'], ['ident', 'Factoriser permet de lever une forme indéterminée.']],
m7: [['deriv', 'Ces formules servent à chaque ligne.'], ['operd', R`La dérivée de $x\mapsto g(ax+b)$ est un cas particulier de fonction composée.`], ['varia', 'On applique ce théorème à la dérivée elle-même.'], ['tang', 'Une fonction convexe est au-dessus de ses tangentes.'], ['trin', R`Le signe de $f''$ est souvent celui d’un trinôme.`], ['posit', 'La convexité se traduit par des positions de courbes.']],
m8: [['varia', 'La stricte monotonie donne l’unicité de la solution.'], ['deriv', 'Dérivable entraîne continue.'], ['suite', R`On étudie des suites définies par $u_{n+1}=f(u_n)$.`], ['abs', 'Encadrer une solution, c’est contrôler une distance.'], ['algo', 'La dichotomie est une boucle.']],
m9: [['expo', 'Le logarithme est la fonction réciproque de l’exponentielle.'], ['puiss', 'Ses règles de calcul transforment les produits et les puissances.'], ['deriv', R`On démontre que la dérivée de $\ln$ est la fonction inverse.`], ['signe', 'Il faut l’ensemble de définition avant de résoudre.'], ['sgeo', R`Résoudre $q^n<a$ demande un logarithme.`]],
m10: [['radian', 'Tout le chapitre se lit sur ce cercle.'], ['valrem', 'Elles donnent les solutions des équations.'], ['fcos', 'La parité et la période réduisent l’intervalle d’étude.'], ['operd', R`On dérive des fonctions comme $x\mapsto\cos(ax+b)$.`], ['varia', 'Il sert à trouver un optimum.']],
m11: [['deriv', 'Chercher une primitive, c’est lire ce tableau à l’envers.'], ['operd', 'Il faut reconnaître la dérivée d’une fonction composée.'], ['expk', R`Ces fonctions sont solutions de $y'=ay$.`], ['varia', R`Une fonction de dérivée nulle sur un intervalle est constante : c’est la clé de l’unicité à une constante près.`]],
m12: [['aires', 'Une intégrale mesure d’abord une aire.'], ['deriv', 'Une bonne primitive se vérifie en dérivant.'], ['operd', 'L’intégration par parties vient de la dérivée d’un produit.'], ['posit', 'Il faut savoir quelle courbe est au-dessus pour calculer une aire.'], ['suite', 'On étudie des suites d’intégrales.']],
m13: [['cond', 'Les épreuves successives se décrivent d’abord avec des probabilités conditionnelles.'], ['arbre', 'Le schéma de Bernoulli est un arbre qui se répète.'], ['indep', 'C’est l’hypothèse essentielle du schéma.'], ['va', R`$X$ compte le nombre de succès.`], ['esp', R`On admet puis on utilise $E(X)=np$.`], ['evt', R`« Au moins un » se calcule avec l’événement contraire.`]],
m14: [['va', 'On additionne maintenant des variables aléatoires.'], ['esp', 'Le chapitre étudie l’espérance et la variance d’une somme.'], ['indep', 'Sans elle, les variances ne s’ajoutent pas en général.'], ['echant', 'La moyenne d’un échantillon devient une variable aléatoire.']],
m15: [['esp', 'L’inégalité compare un écart à la variance.'], ['abs', R`$|X-E(X)|\geqslant\delta$ désigne un écart à l’espérance.`], ['evt', 'On passe souvent à l’événement contraire.'], ['echant', 'La loi des grands nombres explique cette observation.'], ['signe', R`On résout une inéquation pour trouver la taille de l’échantillon.`]],
x1: [['ident', R`Avec $\mathrm i^2=-1$, elles donnent $(a+\mathrm ib)(a-\mathrm ib)=a^2+b^2$.`], ['puiss', R`On calcule les puissances de $\mathrm i$.`], ['systeme', 'Identifier parties réelle et imaginaire donne un système.'], ['logiq', 'L’égalité de deux complexes est une équivalence.']],
x2: [['coord', 'Un complexe devient un point ou un vecteur du plan.'], ['radian', 'L’argument se lit sur le cercle trigonométrique.'], ['valrem', 'Elles donnent les arguments usuels.'], ['cercle', R`$|z-a|=r$ décrit un cercle.`]],
x3: [['expo', R`La notation $\mathrm e^{\mathrm i\theta}$ suit les mêmes règles de calcul.`], ['valrem', 'Il faut les connaître pour passer d’une forme à l’autre.'], ['scal', 'La formule d’addition se démontre avec un produit scalaire.'], ['scalc', 'On compare deux expressions du même produit scalaire.'], ['ident', 'On développe des puissances avec les formules d’Euler.']],
x4: [['degre', R`Le cas $\Delta<0$ a maintenant deux solutions complexes.`], ['trin', 'La factorisation se généralise aux polynômes.'], ['canon', 'C’est elle qui explique les formules.'], ['ident', R`Factoriser $z^n-a^n$ prolonge $a^2-b^2$.`]],
x5: [['radian', 'Les racines de l’unité se placent sur ce cercle.'], ['vect', R`Un quotient d’affixes réel traduit une colinéarité.`], ['scal', 'Un quotient imaginaire pur traduit une orthogonalité.'], ['sgeo', 'La somme des racines de l’unité est une somme géométrique.'], ['valrem', 'Elles donnent les coordonnées des sommets.']],
x6: [['arit', 'Le chapitre reprend ces définitions avec les entiers relatifs.'], ['raison', R`On distingue les restes possibles modulo $n$.`], ['puiss', 'On réduit l’exposant d’une grande puissance.'], ['logiq', 'Une condition nécessaire donne des candidats, à vérifier ensuite.']],
x7: [['arit', 'Le PGCD est un diviseur commun.'], ['logiq', 'Le théorème de Bézout est une équivalence.'], ['systeme', 'La substitution sert à remonter l’algorithme d’Euclide.'], ['algo', 'L’algorithme d’Euclide se programme avec une boucle « tant que ».']],
x8: [['arit', 'C’est la définition de départ.'], ['raison', 'L’infinité des nombres premiers se démontre par l’absurde.'], ['puiss', R`Le petit théorème de Fermat porte sur $a^p$.`], ['logiq', 'La réciproque du petit théorème de Fermat est fausse.']],
x9: [['ens', 'Une arête relie deux éléments d’un ensemble de sommets.'], ['arit', 'La somme des degrés est toujours paire.'], ['logiq', 'Plusieurs théorèmes du chapitre s’écrivent avec « si et seulement si ».']],
x10: [['systeme', R`Un système s’écrit $AX=B$.`], ['sgeo', R`$U_n=A^nU_0$ ressemble au terme général d’une suite géométrique.`], ['suite', 'On étudie des suites liées par une relation de récurrence.'], ['coord', 'Le déterminant du plan revient pour savoir si une matrice est inversible.']],
x11: [['cond', 'Les coefficients de la matrice sont des probabilités conditionnelles.'], ['arbre', 'La formule des probabilités totales donne le passage à l’étape suivante.'], ['suite', 'Les probabilités successives forment des suites.'], ['sgeo', 'Avec deux états, on se ramène à une suite géométrique.'], ['systeme', 'La distribution invariante est solution d’un système.']],
s1: [['stat', 'Une grille de choix utilise une moyenne pondérée.'], ['evol', 'On compare des coûts et des performances en pourcentage.']],
s2: [['isoler', R`On passe de $p=\dfrac FS$ à la force ou à la surface.`], ['aires', 'La surface donne la charge sur une dalle.'], ['dix', 'On jongle entre N, kN et MPa.']],
s3: [['isoler', R`Toutes les formules partent de $P=\text{effort}\times\text{flux}$.`], ['evol', 'Un rendement est une proportion ; des rendements successifs se multiplient.'], ['dix', 'On convertit des Wh, des kJ et des mAh.'], ['radian', 'La vitesse angulaire s’exprime en rad/s.']],
s4: [['systeme', 'Les lois des nœuds et des mailles donnent un système.'], ['affine', 'La caractéristique d’un générateur est une droite.'], ['evol', 'Le rapport cyclique est une proportion.'], ['aires', 'La valeur moyenne d’un signal se lit avec une aire.'], ['isoler', R`On exprime $I$ ou $R$ à partir de $U=RI$.`], ['parite', 'Un signal périodique répète le même motif.']],
s5: [['radian', 'Les angles et les vitesses de rotation s’expriment en radians.'], ['vect', 'La composition des vitesses est une somme de vecteurs.'], ['rect', 'On projette les longueurs d’une chaîne fermée.'], ['nderiv', 'Une vitesse est la dérivée d’une position.'], ['kashi', 'Elle relie les côtés d’un triangle dans un mécanisme.']],
s6: [['vect', 'La somme des forces est une somme de vecteurs.'], ['coord', 'On écrit une équation par axe.'], ['rect', 'Elle sert à projeter une force et à trouver un bras de levier.'], ['systeme', 'Les inconnues de liaison se trouvent avec un système.']],
s7: [['nderiv', 'L’accélération est la dérivée de la vitesse.'], ['affine', 'Une loi de vitesse en trapèze est faite de fonctions affines.'], ['aires', 'La distance parcourue est l’aire sous la courbe de vitesse.'], ['radian', 'Les rotations s’expriment en rad, rad/s et rad/s².'], ['isoler', 'On isole le couple ou l’accélération.']],
s8: [['isoler', R`On isole $S$ pour obtenir la fonction de transfert.`], ['evol', 'L’erreur et le dépassement sont des écarts relatifs.'], ['expk', 'Beaucoup de réponses se stabilisent comme une exponentielle décroissante.'], ['slim', 'La valeur finale est l’idée d’une limite.']],
s9: [['puiss', R`Avec $n$ bits, on code $2^n$ valeurs.`], ['dix', 'Les débits s’expriment en kbit/s ou en Mbit/s.'], ['isoler', 'Durée, débit et nombre de bits sont liés par une formule.'], ['logiq', 'ET, OU et NON reprennent la logique des propositions.']],
s10: [['algo', 'C’est la base de tout le chapitre.'], ['listes', 'Elles servent à stocker des mesures.'], ['logiq', 'Une condition combine des propositions avec ET et OU.'], ['suite', 'Un calcul répété dans une boucle suit une relation de récurrence.']],
s11: [['stat', 'Elle résume une série de mesures.'], ['evol', 'Un écart relatif s’exprime en pourcentage.'], ['echant', 'On répète les mesures, car elles varient d’un essai à l’autre.']],
h1: [['stat', 'La moyenne estime la grandeur, l’écart type mesure la dispersion.'], ['echant', 'Plus il y a de mesures, plus la moyenne est stable.'], ['puiss', R`L’incertitude-type est divisée par $\sqrt n$.`], ['abs', 'On compare un écart à une incertitude.'], ['dix', 'On écrit un résultat avec le bon nombre de chiffres.']],
h2: [['nderiv', 'La vitesse est la dérivée de la position.'], ['deriv', 'On dérive des équations horaires.'], ['vect', 'La vitesse et l’accélération sont des vecteurs.'], ['coord', 'On travaille coordonnée par coordonnée.'], ['degre', 'Trouver une date revient souvent à résoudre une équation du second degré.']],
h3: [['vect', 'On additionne les forces.'], ['coord', 'La loi se projette sur chaque axe.'], ['rect', 'Elle sert à projeter le poids sur un plan incliné.'], ['deriv', 'L’accélération est la dérivée de la vitesse.']],
h4: [['deriv', 'On vérifie les équations horaires en dérivant.'], ['canon', 'La trajectoire est une parabole ; son sommet donne la flèche.'], ['degre', 'La portée est la solution d’une équation du second degré.'], ['rect', R`La vitesse initiale a pour coordonnées $v_0\cos\alpha$ et $v_0\sin\alpha$.`], ['scal', 'Le travail d’une force constante est un produit scalaire.'], ['isoler', 'On élimine le temps pour obtenir la trajectoire.']],
h5: [['isoler', R`On passe de $T^2=\dfrac{4\pi^2r^3}{GM}$ à la masse ou au rayon.`], ['puiss', 'La troisième loi de Kepler relie un carré et un cube.'], ['dix', 'Les distances et les masses sont très grandes.'], ['affine', R`$T^2$ en fonction de $r^3$ donne une droite qui passe par l’origine.`], ['aires', R`Le périmètre de l’orbite vaut $2\pi r$.`]],
h6: [['isoler', R`On isole la température finale ou la masse.`], ['signe', 'Le signe d’un transfert dit si l’énergie est reçue ou cédée.'], ['dix', 'On passe des joules aux kilojoules.']],
h7: [['expk', 'La température suit une exponentielle décroissante.'], ['nderiv', 'La loi de Newton porte sur la dérivée de la température.'], ['tang', 'La tangente à l’origine donne la constante de temps.'], ['slim', 'La température finale est une valeur limite.'], ['isoler', 'On isole la résistance thermique ou le flux.']],
h8: [['puiss', R`Le logarithme décimal est lié aux puissances de $10$.`], ['dix', R`Les intensités vont de $10^{-12}$ à $1\ \text W\cdot\text m^{-2}$.`], ['aires', R`L’énergie se répartit sur une sphère d’aire $4\pi r^2$.`], ['refs', R`L’intensité varie comme l’inverse du carré de la distance.`]],
h9: [['rect', R`On utilise $\tan\theta\approx\theta$ pour les petits angles, en radians.`], ['radian', 'L’angle de diffraction est en radians.'], ['fcos', 'Une onde sinusoïdale est périodique.'], ['dix', 'On mélange des nanomètres, des millimètres et des mètres.'], ['isoler', 'On isole la longueur d’onde ou la largeur de la fente.'], ['arit', 'Les interférences dépendent d’un nombre entier de longueurs d’onde.']],
h10: [['isoler', 'On isole la vitesse dans la relation.'], ['parite', 'La période du signal reçu change.'], ['refs', R`La fréquence est l’inverse de la période : $f=\dfrac1T$.`], ['evol', 'Le décalage relatif est une petite proportion.']],
h11: [['affine', 'L’énergie cinétique maximale est une fonction affine de la fréquence.'], ['isoler', 'On isole la vitesse ou la fréquence seuil.'], ['dix', R`L’énergie d’un photon est de l’ordre de $10^{-19}$ J.`], ['evol', 'Le rendement d’une cellule est une proportion.']]
};
