// Chapitre « Suites et raisonnement par récurrence ». Formules entre $…$ (LaTeX), **gras**.
// Blocs : p (paragraphe), def, th (théorème), dem (démonstration), ex (exemple rédigé), piege, meth, act (activité), tab, av (avant/après), code
const R = String.raw;
const SRC = {
  demo: ['Programme officiel de maths expertes, listes « Démonstrations »', PROGRAMMES.x.src],
  prog: ['Programme officiel de terminale, partie « Suites »', PROGRAMMES.m.src],
  met1: ['Yvan Monka, « Les suites », partie 1', 'https://www.maths-et-tiques.fr/telech/20SuitesTS1.pdf'],
  met2: ['Yvan Monka, « Les suites », partie 2', 'https://www.maths-et-tiques.fr/telech/20SuitesTS2.pdf']
};
const LECONS = [
{ t: 'Le raisonnement par récurrence', min: 8, src: ['prog', 'met1'], b: [
  ['p', R`Une récurrence sert à démontrer qu’une propriété est vraie pour **tous** les entiers naturels à partir d’un certain rang, alors qu’on ne peut pas les vérifier un par un.`],
  ['th', 'Principe de récurrence', R`Soit $n_0$ un entier naturel et $P(n)$ une propriété définie pour tout entier $n \geqslant n_0$.
Si :
• **initialisation** : $P(n_0)$ est vraie ;
• **hérédité** : pour tout entier $n \geqslant n_0$, si $P(n)$ est vraie, alors $P(n+1)$ est vraie ;
alors, pour tout entier $n \geqslant n_0$, $P(n)$ est vraie.`],
  ['act', 'dominos'],
  ['ex', R`Soit $(u_n)$ la suite définie par $u_0=1$ et, pour tout entier naturel $n$, $u_{n+1}=0{,}5\,u_n+2$. Montrer que, pour tout entier naturel $n$, $u_n \leqslant u_{n+1} \leqslant 4$.`, [
    R`Pour tout entier naturel $n$, on note $P(n)$ la propriété « $u_n \leqslant u_{n+1} \leqslant 4$ ».`,
    R`**Initialisation.** $u_0=1$ et $u_1=0{,}5\times 1+2=2{,}5$. On a bien $1 \leqslant 2{,}5 \leqslant 4$, donc $P(0)$ est vraie.`,
    R`**Hérédité.** Soit $n$ un entier naturel tel que $P(n)$ soit vraie, c’est-à-dire $u_n \leqslant u_{n+1} \leqslant 4$. En multipliant par $0{,}5>0$, on obtient $0{,}5\,u_n \leqslant 0{,}5\,u_{n+1} \leqslant 2$. En ajoutant $2$, on obtient $0{,}5\,u_n+2 \leqslant 0{,}5\,u_{n+1}+2 \leqslant 4$, c’est-à-dire $u_{n+1} \leqslant u_{n+2} \leqslant 4$. Donc $P(n+1)$ est vraie.`,
    R`**Conclusion.** $P(0)$ est vraie et la propriété est héréditaire. Donc, par récurrence, pour tout entier naturel $n$, $u_n \leqslant u_{n+1} \leqslant 4$.`]],
  ['piege', R`**L’hérédité seule ne prouve rien.** La propriété « $4^n+1$ est un multiple de $3$ » est héréditaire, car $4^{n+1}+1=4(4^n+1)-3$. Pourtant elle est fausse pour tout entier naturel $n$ : $4^0+1=2$, $4^1+1=5$, $4^2+1=17$… Il manque l’initialisation.`]],
  k: { q: R`Dans l’hérédité, par quelle phrase commencer ?`, o: [R`Soit $n$ un entier naturel tel que $P(n)$ soit vraie.`, R`Supposons que, pour tout entier naturel $n$, $P(n)$ est vraie.`, R`Montrons que $P(n)$ est vraie.`], e: R`On fixe un entier $n$ et on suppose $P(n)$ pour cet entier seulement. Supposer $P(n)$ « pour tout $n$ », ce serait supposer ce qu’on veut démontrer.` } },

{ t: 'La limite d’une suite', min: 8, src: ['prog', 'met1'], b: [
  ['def', 'Limite finie', R`La suite $(u_n)$ **converge** vers le réel $\ell$ si tout intervalle ouvert contenant $\ell$ contient tous les termes de la suite à partir d’un certain rang. On note $\displaystyle\lim_{n\to+\infty}u_n=\ell$. Cette limite est unique.`],
  ['act', 'bande'],
  ['def', 'Limite infinie', R`La suite $(u_n)$ **tend vers** $+\infty$ si tout intervalle de la forme $[A\,;+\infty[$ contient tous les termes de la suite à partir d’un certain rang.
Elle tend vers $-\infty$ si tout intervalle de la forme $]-\infty\,;A]$ contient tous les termes de la suite à partir d’un certain rang.`],
  ['def', 'Suite divergente', R`Une suite qui ne converge pas est **divergente**. Elle peut tendre vers $+\infty$ ou $-\infty$, ou n’avoir aucune limite, comme la suite de terme général $(-1)^n$.`],
  ['tab', 'Limites de référence', [[R`$n$, $n^2$, $\sqrt n$`, R`tendent vers $+\infty$`], [R`$\dfrac1n$, $\dfrac1{n^2}$, $\dfrac1{\sqrt n}$ (pour $n\geqslant 1$)`, R`tendent vers $0$`]]],
  ['ex', R`Démontrer, avec la définition, que la suite $(u_n)$ définie pour tout entier $n \geqslant 1$ par $u_n=\dfrac1n$ converge vers $0$.`, [
    R`Soit $I$ un intervalle ouvert contenant $0$. Il existe un réel $a>0$ tel que $]-a\,;a[$ soit inclus dans $I$.`,
    R`Soit $n$ un entier tel que $n>\dfrac1a$. Comme $\dfrac1a>0$ et que la fonction inverse est strictement décroissante sur $]0\,;+\infty[$, on a $0<\dfrac1n<a$. Donc $u_n \in I$.`,
    R`L’intervalle $I$ contient donc tous les termes de la suite à partir d’un certain rang.`,
    R`**Conclusion.** Ceci est vrai pour tout intervalle ouvert $I$ contenant $0$, donc la suite $(u_n)$ converge vers $0$.`]],
  ['piege', R`« Tous les termes à partir d’un certain rang » est plus fort que « une infinité de termes ». Pour $u_n=(-1)^n$, l’intervalle $]0{,}9\,;1{,}1[$ contient une infinité de termes, et pourtant la suite $(u_n)$ ne converge pas vers $1$.`]],
  k: { q: R`La suite $(u_n)$ converge vers $2$. Que peut-on affirmer ?`, o: [R`À partir d’un certain rang, $1{,}99<u_n<2{,}01$.`, R`À partir d’un certain rang, $u_n=2$.`, R`Pour tout entier naturel $n$, $1{,}99<u_n<2{,}01$.`], e: R`L’intervalle $]1{,}99\,;2{,}01[$ est ouvert et contient $2$ : il contient donc tous les termes à partir d’un certain rang. Les premiers termes peuvent être en dehors, et aucun terme n’est obligé d’être égal à $2$.` } },

{ t: 'Calculer une limite', min: 10, src: ['prog', 'met1', 'met2'], b: [
  ['p', R`Les opérations donnent presque toutes les limites. Voici les règles utiles, avec $\ell$ et $\ell'$ deux réels.`],
  ['tab', 'Opérations sur les limites', [
    [R`$\lim u_n=\ell$ et $\lim v_n=\ell'$`, R`somme : $\ell+\ell'$ ; produit : $\ell\ell'$ ; quotient : $\dfrac{\ell}{\ell'}$ si $\ell'\neq0$`],
    [R`$\lim u_n=\ell$ et $\lim v_n=\pm\infty$`, R`somme : $\pm\infty$ ; quotient $\dfrac{u_n}{v_n}$ : $0$ ; produit : $\pm\infty$ si $\ell\neq0$, avec la règle des signes`],
    [R`$\lim u_n=+\infty$ et $\lim v_n=+\infty$`, R`somme : $+\infty$ ; produit : $+\infty$`],
    [R`$\lim u_n=+\infty$ et $\lim v_n=-\infty$`, R`produit : $-\infty$ ; somme : forme indéterminée`],
    [R`$\lim u_n=\pm\infty$ et $\lim v_n=\ell'\neq0$`, R`quotient $\dfrac{u_n}{v_n}$ : $\pm\infty$, avec la règle des signes`],
    [R`$\lim u_n=\ell\neq0$ ou $\pm\infty$, et $\lim v_n=0$ avec $(v_n)$ de signe constant`, R`quotient $\dfrac{u_n}{v_n}$ : $\pm\infty$, avec la règle des signes`]]],
  ['piege', R`**Quatre formes indéterminées** : « $\infty-\infty$ », « $0\times\infty$ », « $\dfrac{\infty}{\infty}$ » et « $\dfrac00$ ». On ne peut pas conclure directement : il faut transformer l’expression.`],
  ['meth', 'Lever une forme indéterminée', R`Factorise par le **terme dominant** (la plus grande puissance de $n$, ou le plus grand $q^n$), au numérateur et au dénominateur. Précise bien $n\geqslant1$ avant de diviser par $n$.`],
  ['ex', R`Déterminer la limite de la suite $(u_n)$ définie pour tout entier naturel $n$ par $u_n=\dfrac{3n^2-n+1}{n^2+2}$.`, [
    R`Soit $n$ un entier, $n\geqslant 1$. On factorise par $n^2$ : $u_n=\dfrac{n^2\left(3-\frac1n+\frac1{n^2}\right)}{n^2\left(1+\frac2{n^2}\right)}=\dfrac{3-\frac1n+\frac1{n^2}}{1+\frac2{n^2}}$.`,
    R`Or $\displaystyle\lim_{n\to+\infty}\frac1n=0$ et $\displaystyle\lim_{n\to+\infty}\frac1{n^2}=0$. Par somme, le numérateur tend vers $3$ et le dénominateur tend vers $1$, qui est non nul.`,
    R`**Conclusion.** Par quotient, la suite $(u_n)$ converge vers $3$.`]],
  ['th', 'Théorème de comparaison', R`Soit $(u_n)$ et $(v_n)$ deux suites telles que, à partir d’un certain rang, $u_n\leqslant v_n$.
• Si $\displaystyle\lim_{n\to+\infty}u_n=+\infty$, alors $\displaystyle\lim_{n\to+\infty}v_n=+\infty$.
• Si $\displaystyle\lim_{n\to+\infty}v_n=-\infty$, alors $\displaystyle\lim_{n\to+\infty}u_n=-\infty$.`],
  ['dem', 'Démonstration au programme : cas de +∞', [
    R`On suppose qu’il existe un entier $N_1$ tel que, pour tout entier $n\geqslant N_1$, $u_n\leqslant v_n$, et que $\displaystyle\lim_{n\to+\infty}u_n=+\infty$.`,
    R`Soit $A$ un réel. Comme $(u_n)$ tend vers $+\infty$, l’intervalle $[A\,;+\infty[$ contient tous les termes de $(u_n)$ à partir d’un certain rang $N_2$.`,
    R`Soit $N$ le plus grand des entiers $N_1$ et $N_2$. Pour tout entier $n\geqslant N$, on a $v_n\geqslant u_n\geqslant A$, donc $v_n\in[A\,;+\infty[$.`,
    R`**Conclusion.** Ceci est vrai pour tout réel $A$, donc la suite $(v_n)$ tend vers $+\infty$.`]],
  ['th', 'Théorème des gendarmes', R`Soit $(u_n)$, $(v_n)$ et $(w_n)$ trois suites et $\ell$ un réel. Si, à partir d’un certain rang, $v_n\leqslant u_n\leqslant w_n$, et si $(v_n)$ et $(w_n)$ convergent vers la **même** limite $\ell$, alors $(u_n)$ converge vers $\ell$.`],
  ['ex', R`Déterminer la limite de la suite $(u_n)$ définie pour tout entier $n\geqslant1$ par $u_n=2+\dfrac{(-1)^n}{n}$.`, [
    R`Soit $n$ un entier, $n\geqslant1$. On a $-1\leqslant(-1)^n\leqslant1$. En divisant par $n>0$, puis en ajoutant $2$ : $2-\dfrac1n\leqslant u_n\leqslant2+\dfrac1n$.`,
    R`Or $\displaystyle\lim_{n\to+\infty}\left(2-\frac1n\right)=2$ et $\displaystyle\lim_{n\to+\infty}\left(2+\frac1n\right)=2$.`,
    R`**Conclusion.** D’après le théorème des gendarmes, la suite $(u_n)$ converge vers $2$.`]]],
  k: { q: R`Pour tout entier naturel $n$, $u_n\geqslant n^2-5$. Que peut-on conclure ?`, o: [R`$\displaystyle\lim_{n\to+\infty}u_n=+\infty$, par comparaison.`, R`$(u_n)$ converge, d’après le théorème des gendarmes.`, R`On ne peut rien conclure avec une seule inégalité.`], e: R`$\displaystyle\lim_{n\to+\infty}(n^2-5)=+\infty$ et $u_n\geqslant n^2-5$ pour tout entier naturel $n$ : le théorème de comparaison suffit. Les gendarmes servent pour une limite finie et demandent deux inégalités.` } },

{ t: 'Les suites géométriques', min: 9, src: ['prog', 'met1', 'met2'], b: [
  ['p', R`Soit $q$ un réel. Le comportement de la suite de terme général $q^n$ dépend seulement de $q$.`],
  ['act', 'geo'],
  ['th', 'Limite de la suite (qⁿ)', R`• Si $q>1$, alors $\displaystyle\lim_{n\to+\infty}q^n=+\infty$.
• Si $q=1$, alors $\displaystyle\lim_{n\to+\infty}q^n=1$.
• Si $-1<q<1$, alors $\displaystyle\lim_{n\to+\infty}q^n=0$.
• Si $q\leqslant-1$, alors la suite $(q^n)$ n’a pas de limite.`],
  ['dem', 'Démonstration au programme : inégalité de Bernoulli', [
    R`Soit $a$ un réel positif. On veut montrer que, pour tout entier naturel $n$, $(1+a)^n\geqslant1+na$. On note $P(n)$ cette propriété.`,
    R`**Initialisation.** $(1+a)^0=1$ et $1+0\times a=1$, donc $P(0)$ est vraie.`,
    R`**Hérédité.** Soit $n$ un entier naturel tel que $P(n)$ soit vraie : $(1+a)^n\geqslant1+na$. En multipliant par $1+a>0$ : $(1+a)^{n+1}\geqslant(1+na)(1+a)=1+(n+1)a+na^2$. Or $na^2\geqslant0$, donc $(1+a)^{n+1}\geqslant1+(n+1)a$. Donc $P(n+1)$ est vraie.`,
    R`**Conclusion.** Par récurrence, pour tout entier naturel $n$, $(1+a)^n\geqslant1+na$.`]],
  ['dem', 'Démonstration au programme : cas q > 1', [
    R`Soit $q$ un réel tel que $q>1$. On pose $a=q-1$. Alors $a>0$ et $q=1+a$.`,
    R`D’après l’inégalité de Bernoulli, pour tout entier naturel $n$, $q^n\geqslant1+na$.`,
    R`Or $a>0$, donc $\displaystyle\lim_{n\to+\infty}(1+na)=+\infty$.`,
    R`**Conclusion.** D’après le théorème de comparaison, $\displaystyle\lim_{n\to+\infty}q^n=+\infty$.`]],
  ['dem', 'Pour aller plus loin : cas −1 < q < 1', [
    R`Si $q=0$, alors $q^n=0$ pour tout entier $n\geqslant1$, donc la limite est $0$.`,
    R`Si $q\neq0$, alors $0<|q|<1$, donc $\dfrac1{|q|}>1$. D’après le cas précédent, $\displaystyle\lim_{n\to+\infty}\left(\frac1{|q|}\right)^n=+\infty$. Par passage à l’inverse, $\displaystyle\lim_{n\to+\infty}|q|^n=0$.`,
    R`Pour tout entier naturel $n$, $-|q|^n\leqslant q^n\leqslant|q|^n$. D’après le théorème des gendarmes, $\displaystyle\lim_{n\to+\infty}q^n=0$.`]],
  ['th', 'Somme des puissances (rappel de première)', R`Pour tout réel $q\neq1$ et tout entier naturel $n$ : $1+q+q^2+\dots+q^n=\dfrac{1-q^{n+1}}{1-q}$.`],
  ['piege', R`Écris toujours la condition : « comme $-1<0{,}8<1$, $\displaystyle\lim_{n\to+\infty}0{,}8^n=0$ ». Sans elle, la limite n’est pas justifiée.`]],
  k: { q: R`Quelle est la limite de la suite de terme général $7-2\times0{,}3^n$ ?`, o: ['$7$', '$5$', R`$-\infty$`], e: R`Comme $-1<0{,}3<1$, $\displaystyle\lim_{n\to+\infty}0{,}3^n=0$. Par produit puis par somme, la suite converge vers $7$. Le nombre $5$ est la valeur du premier terme, pour $n=0$.` } },

{ t: 'Les suites monotones', min: 9, src: ['prog', 'met2'], b: [
  ['def', 'Majorée, minorée, bornée', R`La suite $(u_n)$ est **majorée** s’il existe un réel $M$ tel que, pour tout entier naturel $n$, $u_n\leqslant M$. Elle est **minorée** s’il existe un réel $m$ tel que, pour tout entier naturel $n$, $u_n\geqslant m$. Elle est **bornée** si elle est majorée et minorée.`],
  ['meth', 'Étudier le sens de variation', R`• Étudie le signe de $u_{n+1}-u_n$ pour tout entier naturel $n$.
• Si $u_n=f(n)$, étudie les variations de $f$ sur $[0\,;+\infty[$.
• Si $u_{n+1}=f(u_n)$, pense à la récurrence, avec le sens de variation de $f$.
• Si **tous les termes sont strictement positifs**, tu peux comparer $\dfrac{u_{n+1}}{u_n}$ à $1$.`],
  ['th', 'Théorème de convergence des suites monotones (admis)', R`Toute suite croissante et majorée converge. Toute suite décroissante et minorée converge.`],
  ['piege', R`Ce théorème dit que la limite **existe**, mais ne donne pas sa valeur. Une suite croissante et majorée par $4$ converge vers un réel $\ell\leqslant4$, pas forcément vers $4$.`],
  ['th', 'Passage à la limite dans une inégalité', R`Soit $(u_n)$ une suite qui converge vers $\ell$ et $M$ un réel. Si, à partir d’un certain rang, $u_n\leqslant M$, alors $\ell\leqslant M$. De même, si $u_n\geqslant m$ à partir d’un certain rang, alors $\ell\geqslant m$.
En particulier, si $(u_n)$ est croissante et converge vers $\ell$, alors, pour tout entier naturel $n$, $u_n\leqslant\ell$.`],
  ['piege', R`Une inégalité stricte devient **large** à la limite. Pour tout entier $n\geqslant1$, $1-\dfrac1n<1$, et pourtant la limite est égale à $1$.`],
  ['th', 'Suite croissante non majorée, suite décroissante non minorée', R`Toute suite croissante non majorée tend vers $+\infty$. Toute suite décroissante non minorée tend vers $-\infty$.`],
  ['dem', 'Démonstration au programme', [
    R`Soit $(u_n)$ une suite croissante et non majorée. Soit $A$ un réel.`,
    R`La suite $(u_n)$ n’est pas majorée, donc $A$ n’est pas un majorant : il existe un entier naturel $N$ tel que $u_N>A$.`,
    R`La suite $(u_n)$ est croissante, donc, pour tout entier $n\geqslant N$, $u_n\geqslant u_N>A$. L’intervalle $[A\,;+\infty[$ contient donc tous les termes à partir du rang $N$.`,
    R`**Conclusion.** Ceci est vrai pour tout réel $A$, donc la suite $(u_n)$ tend vers $+\infty$.`]],
  ['meth', 'Trouver la limite quand uₙ₊₁ = f(uₙ)', R`Quand tu sais que $(u_n)$ converge vers $\ell$ et que la fonction $f$ est **continue en $\ell$**, alors $\ell$ vérifie $\ell=f(\ell)$. Tu résous cette équation, puis tu gardes la solution compatible avec l’encadrement de la suite.`],
  ['ex', R`On reprend $u_0=1$ et, pour tout entier naturel $n$, $u_{n+1}=0{,}5\,u_n+2$. Montrer que la suite $(u_n)$ converge et déterminer sa limite.`, [
    R`On a montré par récurrence que, pour tout entier naturel $n$, $u_n\leqslant u_{n+1}\leqslant4$. La suite $(u_n)$ est donc croissante et majorée par $4$.`,
    R`D’après le théorème de convergence des suites monotones, la suite $(u_n)$ converge vers un réel $\ell$.`,
    R`Soit $f$ la fonction définie sur $\mathbb R$ par $f(x)=0{,}5x+2$. La fonction $f$ est affine, donc continue sur $\mathbb R$, en particulier en $\ell$. Pour tout entier naturel $n$, $u_{n+1}=f(u_n)$, donc $\ell=f(\ell)$.`,
    R`On résout : $\ell=0{,}5\ell+2$, donc $0{,}5\ell=2$, donc $\ell=4$.`,
    R`**Conclusion.** La suite $(u_n)$ converge vers $4$.`]]],
  k: { q: R`La suite $(u_n)$ est décroissante et, pour tout entier naturel $n$, $u_n\geqslant0$. Que peut-on affirmer ?`, o: [R`$(u_n)$ converge vers un réel $\ell\geqslant0$.`, R`$(u_n)$ converge vers $0$.`, R`$(u_n)$ tend vers $-\infty$.`], e: R`Décroissante et minorée par $0$, elle converge. Mais le théorème ne donne pas la limite : la suite de terme général $1+\dfrac1{n+1}$ est décroissante et positive, et elle converge vers $1$.` } },

{ t: 'Modéliser et chercher un seuil', min: 9, src: ['prog'], b: [
  ['p', R`Beaucoup de situations se traduisent par « on garde une partie, puis on ajoute une quantité fixe » : $u_{n+1}=a\,u_n+b$, avec $a\neq1$. Une suite auxiliaire géométrique donne alors l’expression de $u_n$.`],
  ['meth', 'De uₙ₊₁ = a uₙ + b à l’expression de uₙ', R`**1.** Cherche le réel $c$ tel que $c=ac+b$ (l’énoncé le donne souvent).
**2.** Pose, pour tout entier naturel $n$, $v_n=u_n-c$.
**3.** Montre que $v_{n+1}=a\,v_n$ : la suite $(v_n)$ est géométrique de raison $a$.
**4.** Écris $v_n=v_0\times a^n$, puis $u_n=v_n+c$.`],
  ['ex', R`Avec $u_0=1$ et, pour tout entier naturel $n$, $u_{n+1}=0{,}5\,u_n+2$, on pose $v_n=u_n-4$. Exprimer $u_n$ en fonction de $n$.`, [
    R`Soit $n$ un entier naturel. $v_{n+1}=u_{n+1}-4=0{,}5\,u_n+2-4=0{,}5\,u_n-2=0{,}5(u_n-4)=0{,}5\,v_n$.`,
    R`La suite $(v_n)$ est donc géométrique de raison $0{,}5$ et de premier terme $v_0=u_0-4=-3$.`,
    R`Donc, pour tout entier naturel $n$, $v_n=-3\times0{,}5^n$.`,
    R`**Conclusion.** Pour tout entier naturel $n$, $u_n=v_n+4=4-3\times0{,}5^n$.`]],
  ['p', R`**Recherche de seuil.** On cherche le plus petit entier naturel $n$ tel que $u_n>3{,}99$. La boucle continue **tant que le seuil n’est pas dépassé** : la condition du « while » est donc le contraire de ce qu’on cherche.`],
  ['act', 'seuil'],
  ['piege', R`Vérifie que la boucle s’arrête. Avec cette suite, chercher $u_n>5$ serait sans fin, car $u_n<4$ pour tout entier naturel $n$.`]],
  k: { q: R`On cherche le plus petit entier $n$ tel que $u_n<10$. Quelle ligne écrire ?`, o: ['`while u >= 10:`', '`while u < 10:`', '`while n < 10:`'], e: R`On continue tant que la condition cherchée est fausse. Le contraire de $u<10$ est $u\geqslant10$.` } },

{ t: 'Rédiger pour avoir tous les points', min: 6, src: ['prog'], b: [
  ['p', R`Un calcul juste mal rédigé perd des points. Voici les fautes les plus courantes sur les suites et la façon de les corriger.`],
  ['av', R`$u_n$ est croissante.`, R`La suite $(u_n)$ est croissante.`, R`$(u_n)$ avec parenthèses désigne la suite, $u_n$ désigne un seul terme.`],
  ['av', R`$u_n=\dfrac{1}{n-2}$`, R`Soit $(u_n)$ la suite définie pour tout entier $n\geqslant3$ par $u_n=\dfrac1{n-2}$.`, R`On dit pour quels entiers la suite est définie, et on introduit $n$.`],
  ['av', R`Elle est croissante donc elle converge.`, R`La suite $(u_n)$ est croissante et majorée par $4$. D’après le théorème de convergence des suites monotones, elle converge.`, R`On écrit toutes les hypothèses, puis le nom du théorème.`],
  ['av', R`$\ell=f(\ell)$ donc $\ell=4$.`, R`La fonction $f$ est continue sur $\mathbb R$, donc en $\ell$. Comme $u_{n+1}=f(u_n)$ pour tout entier naturel $n$, on a $\ell=f(\ell)$.`, R`Sans la continuité de $f$, l’égalité n’est pas justifiée.`],
  ['av', R`$u_{n+1}-u_n<0$ donc $u_n$ décroît. $u_n>3$ donc ça converge.`, R`Soit $n\in\mathbb N$. On a $u_{n+1}-u_n<0$, donc la suite $(u_n)$ est strictement décroissante. De plus, pour tout $n\in\mathbb N$, $u_n>3$ : la suite $(u_n)$ est minorée par $3$. Décroissante et minorée, elle converge d’après le théorème de convergence des suites monotones.`, R`Une phrase par idée, et une conclusion qui répond à la question.`]],
  k: { q: 'Quelle phrase est rédigée correctement ?', o: [R`La suite $(u_n)$ est décroissante et minorée par $1$, donc elle converge.`, R`$u_n$ est décroissante et minorée par $1$, donc elle converge.`, R`La suite $(u_n)$ est décroissante, donc elle converge.`], e: R`Il faut la notation $(u_n)$ et les deux hypothèses : décroissante et minorée. La suite de terme général $-n$ est décroissante, et pourtant elle ne converge pas.` } }
];
