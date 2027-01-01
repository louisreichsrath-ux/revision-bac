// Chapitre « Continuité et valeurs intermédiaires »
Object.assign(SRC, {
  progct: ['Programme officiel de terminale, partie « Continuité des fonctions d’une variable réelle »', PROGRAMMES.m.src],
  cont: ['Yvan Monka, « Continuité des fonctions »', 'https://www.maths-et-tiques.fr/telech/20Cont.pdf']
});
CH.m8 = {
slug: 'continuite', court: 'la continuité', sur: 'sur la continuité', debut: 'Commence la continuité', src: ['progct', 'cont'], ess: 3,
note: 'D’après le programme, justifier la continuité ou la dérivabilité n’est pas un objectif, mais il faut l’écrire avant d’appliquer un théorème.',
act: { dn: 0 },
ACT: {
  dicho() {
    const f = x => x ** 3 + x - 1; let a = 0, b = 1, m = .5; for (let i = 0; i < act.dn; i++) { m = (a + b) / 2; if (f(m) < 0) a = m; else b = m; } m = (a + b) / 2;
    const X = x => 25 + x * 280, Y = y => 110 - y * 88; let p = ''; for (let x = 0; x <= 1.001; x += .05) p += (p ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1);
    return `<h3>Resserre l’intervalle, étape par étape</h3><p>${T(R`On cherche la solution de $x^3+x-1=0$ dans $[0\,;1]$. Ici $f(x)=x^3+x-1$.`)}</p><svg viewBox="0 0 330 205" role="img" aria-label="Courbe de f et intervalle de ${nb(a, 4)} à ${nb(b, 4)}"><rect x="${X(a)}" y="8" width="${Math.max(2, X(b) - X(a))}" height="190" fill="var(--pale)"/><path d="M15 110h305" stroke="var(--encre)"/><path d="${p}" fill="none" stroke="var(--bleu)" stroke-width="2.5"/><path d="M${X(m)} 8v190" stroke="var(--orange)" stroke-dasharray="5 4"/></svg><p>Intervalle : [${nb(a, 4)} ; ${nb(b, 4)}], d’amplitude ${nb(b - a, 4)}. Milieu m = ${nb(m, 5)} et f(m) ≈ ${nb(f(m), 4)}, donc on garde <b>${f(m) < 0 ? 'la moitié droite' : 'la moitié gauche'}</b>.</p><div class="rang">${act.dn < 7 ? bt('pasact', 'Couper en deux', 'dicho,dn,1') : '<p><b>7 étapes suffisent</b> pour une amplitude inférieure à 0,01.</p>' + bt('pasact', 'Recommencer', 'dicho,dn,=0', 'b2')}</div>`;
  }
},
COMP: {
  cont: ['Fonction continue', 1, 'Écris la définition avec la limite, puis donne un exemple et un contre-exemple.'],
  tvi: ['Théorème des valeurs intermédiaires', 2, 'Récite les hypothèses : continue sur [a ; b], k compris entre f(a) et f(b).'],
  uni: ['Existence et unicité d’une solution', 3, 'Refais l’exemple de la leçon 3 en écrivant les trois hypothèses.'],
  enc: ['Encadrer une solution, dichotomie', 4, 'Encadre la solution au dixième, puis au centième, avec les signes aux deux bornes.'],
  fix: ['Suite définie par une fonction continue', 5, 'Écris les trois phrases : la suite converge, f est continue en ℓ, donc ℓ = f(ℓ).'],
  sig: ['Signe et position de la solution', 3, 'Dessine le tableau de variations et place la solution avant de conclure sur le signe.']
},
LECONS: [
{ t: 'La continuité', min: 7, b: [
  ['p', R`Une fonction continue sur un intervalle a une courbe que l’on peut tracer **sans lever le crayon**. C’est une image utile, mais une copie demande la définition.`],
  ['def', 'Continuité', R`Soit $f$ une fonction définie sur un intervalle $I$ et $a\in I$. La fonction $f$ est **continue en $a$** si $\displaystyle\lim_{x\to a}f(x)=f(a)$.
Elle est **continue sur $I$** si elle est continue en tout réel de $I$.`],
  ['th', 'Dérivable, donc continue', R`Toute fonction dérivable sur un intervalle $I$ est continue sur $I$.`],
  ['p', R`Les polynômes, l’exponentielle, la racine carrée et les fonctions obtenues à partir d’elles par somme, produit, composition ou quotient (dénominateur non nul) sont continues sur chaque intervalle où elles sont définies.`],
  ['piege', R`La réciproque est fausse. La fonction valeur absolue est continue en $0$, mais elle n’est pas dérivable en $0$.`],
  ['ex', R`Soit $f$ la fonction définie sur $\mathbb R$ par $f(x)=x+1$ si $x\leqslant2$ et $f(x)=5-x$ si $x>2$. Est-elle continue en $2$ ?`, [
    R`On a $f(2)=2+1=3$.`,
    R`À gauche, $\displaystyle\lim_{\substack{x\to2\\x<2}}(x+1)=3$. À droite, $\displaystyle\lim_{\substack{x\to2\\x>2}}(5-x)=3$.`,
    R`**Conclusion.** Les deux limites sont égales à $f(2)$, donc la fonction $f$ est continue en $2$.`]]],
  k: { q: R`$f$ est dérivable sur $[0\,;10]$. Que peut-on affirmer ?`, o: [R`$f$ est continue sur $[0\,;10]$.`, R`$f$ est monotone sur $[0\,;10]$.`, R`$f$ s’annule sur $[0\,;10]$.`], e: R`Dérivable entraîne continue. Rien ne dit que $f$ est monotone, ni qu’elle s’annule.` } },

{ t: 'Le théorème des valeurs intermédiaires', min: 8, b: [
  ['th', 'Théorème des valeurs intermédiaires (TVI)', R`Soit $f$ une fonction **continue** sur un intervalle $[a\,;b]$. Pour tout réel $k$ **compris entre $f(a)$ et $f(b)$**, l’équation $f(x)=k$ admet **au moins une** solution dans $[a\,;b]$.`],
  ['p', R`Idée : pour passer de la hauteur $f(a)$ à la hauteur $f(b)$ sans sauter, la courbe doit traverser la hauteur $k$.`],
  ['ex', R`Montrer que l’équation $x^3-4x+2=0$ admet au moins une solution dans $[0\,;1]$.`, [
    R`Soit $f$ la fonction définie sur $[0\,;1]$ par $f(x)=x^3-4x+2$. C’est un polynôme, donc elle est continue sur $[0\,;1]$.`,
    R`On a $f(0)=2$ et $f(1)=1-4+2=-1$. Le réel $0$ est compris entre $-1$ et $2$.`,
    R`**Conclusion.** D’après le théorème des valeurs intermédiaires, l’équation $f(x)=0$ admet au moins une solution dans $[0\,;1]$.`]],
  ['piege', R`Sans la continuité, le théorème est faux. La fonction $f$ définie sur $[-1\,;1]$ par $f(x)=-1$ si $x<0$ et $f(x)=1$ si $x\geqslant0$ passe de $-1$ à $1$ sans jamais valoir $0$.`],
  ['piege', R`Le TVI donne « au moins une » solution. Il ne dit ni combien, ni où exactement.`]],
  k: { q: R`$f$ est continue sur $[1\,;4]$, $f(1)=-3$ et $f(4)=5$. Que peut-on affirmer ?`, o: [R`L’équation $f(x)=2$ admet au moins une solution dans $[1\,;4]$.`, R`L’équation $f(x)=2$ admet exactement une solution dans $[1\,;4]$.`, R`L’équation $f(x)=6$ n’a pas de solution dans $[1\,;4]$.`], e: R`$2$ est compris entre $-3$ et $5$ : il y a au moins une solution. Pour l’unicité, il faut la stricte monotonie. Et $f$ pourrait dépasser $5$ entre $1$ et $4$.` } },

{ t: 'Une solution, et une seule', min: 10, b: [
  ['th', 'Cas des fonctions strictement monotones', R`Soit $f$ une fonction **continue** et **strictement monotone** sur $[a\,;b]$. Pour tout réel $k$ **compris entre $f(a)$ et $f(b)$**, l’équation $f(x)=k$ admet **une unique** solution dans $[a\,;b]$.
Le résultat s’étend aux intervalles ouverts ou infinis, en remplaçant $f(a)$ ou $f(b)$ par la **limite** de $f$ à la borne.`],
  ['piege', R`Une limite n’est pas une valeur atteinte : $k$ doit être **strictement** du bon côté de cette limite. Par exemple, $\displaystyle\lim_{x\to-\infty}\mathrm e^x=0$ et pourtant l’équation $\mathrm e^x=0$ n’a aucune solution.`],
  ['meth', 'Les trois hypothèses à écrire', R`**1.** $f$ est continue sur l’intervalle (car dérivable).
**2.** $f$ est strictement croissante, ou strictement décroissante, sur l’intervalle.
**3.** $k$ est compris entre les valeurs, ou les limites, aux bornes.
Puis cite le théorème et conclus : « une unique solution $\alpha$ dans… ».`],
  ['ex', R`Montrer que l’équation $x^3+x-1=0$ admet une unique solution $\alpha$ dans $\mathbb R$, et que $\alpha\in[0\,;1]$.`, [
    R`Soit $f$ la fonction définie sur $\mathbb R$ par $f(x)=x^3+x-1$. Elle est dérivable, donc continue sur $\mathbb R$. Pour tout réel $x$, $f'(x)=3x^2+1>0$, donc $f$ est strictement croissante sur $\mathbb R$.`,
    R`De plus, $\displaystyle\lim_{x\to-\infty}f(x)=-\infty$ et $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$. Le réel $0$ est compris entre ces limites.`,
    R`D’après le théorème des valeurs intermédiaires, cas des fonctions strictement monotones, l’équation $f(x)=0$ admet une unique solution $\alpha$ dans $\mathbb R$.`,
    R`Enfin, $f(0)=-1<0$ et $f(1)=1>0$. **Conclusion.** Comme $f$ est strictement croissante, $0<\alpha<1$.`]],
  ['meth', 'En déduire un signe', R`Si $f$ est strictement croissante et $f(\alpha)=0$, alors $f(x)<0$ pour $x<\alpha$ et $f(x)>0$ pour $x>\alpha$. C’est ainsi qu’une fonction auxiliaire donne le signe d’une dérivée.`],
  ['piege', R`Si $f$ n’est pas monotone sur tout l’intervalle, découpe-le avec le tableau de variations et applique le théorème sur **chaque** morceau.`]],
  k: { q: R`$f$ est continue et strictement décroissante sur $[0\,;+\infty[$, $f(0)=4$ et $\displaystyle\lim_{x\to+\infty}f(x)=1$. Combien $f(x)=2$ a-t-elle de solutions ?`, o: ['Une seule', 'Aucune', R`On ne peut pas savoir`], e: R`$2$ est compris entre $1$ (la limite) et $4$. Les trois hypothèses sont réunies : il y a une unique solution. En revanche, $f(x)=0{,}5$ n’en aurait aucune.` } },

{ t: 'Encadrer la solution', min: 9, b: [
  ['p', R`Le théorème donne l’existence, pas la valeur. On **encadre** ensuite la solution, à la calculatrice ou avec un algorithme.`],
  ['meth', 'Balayage à la calculatrice', R`Fais un tableau de valeurs avec un pas de $0{,}1$, repère le changement de signe, puis recommence avec un pas de $0{,}01$. Écris sur la copie les **deux** valeurs qui encadrent.`],
  ['ex', R`On reprend $f(x)=x^3+x-1$ et $\alpha$. Donner un encadrement de $\alpha$ d’amplitude $0{,}01$.`, [
    R`À la calculatrice, $f(0{,}68)\approx-0{,}006<0$ et $f(0{,}69)\approx0{,}019>0$.`,
    R`La fonction $f$ est strictement croissante et $f(\alpha)=0$, donc $0{,}68<\alpha<0{,}69$.`,
    R`**Conclusion.** $0{,}68<\alpha<0{,}69$.`]],
  ['p', R`**Dichotomie** : on coupe l’intervalle en deux au milieu $m$, et on garde la moitié où $f$ change de signe. À chaque étape, l’amplitude est divisée par $2$.`],
  ['act', 'dicho'],
  ['p', R`En Python, pour une fonction $f$ strictement croissante sur $[a\,;b]$ avec $f(a)<0<f(b)$ :`],
  ['p', '```\ndef dichotomie(a, b, e):\n    while b - a > e:\n        m = (a + b) / 2\n        if f(m) < 0:\n            a = m\n        else:\n            b = m\n    return a, b\n```'],
  ['piege', R`Le test dépend du sens de variation. Si $f$ est strictement décroissante, $f(m)<0$ signifie que $m$ est **après** la solution : c’est alors $b$ qui prend la valeur $m$.`]],
  k: { q: R`On part de $[0\,;1]$. Quelle est l’amplitude de l’intervalle après $4$ étapes de dichotomie ?`, o: [R`$\dfrac1{16}$`, R`$\dfrac14$`, R`$\dfrac18$`], e: R`Chaque étape divise l’amplitude par $2$ : après $4$ étapes, $\dfrac1{2^4}=\dfrac1{16}$.` } },

{ t: 'Continuité et suites', min: 8, b: [
  ['th', 'Image d’une suite convergente', R`Si la suite $(u_n)$ converge vers $\ell$ et si $f$ est continue en $\ell$, alors la suite $(f(u_n))$ converge vers $f(\ell)$.`],
  ['th', 'Conséquence', R`Soit $(u_n)$ une suite telle que, pour tout entier naturel $n$, $u_{n+1}=f(u_n)$. Si $(u_n)$ converge vers $\ell$ et si $f$ est continue en $\ell$, alors $\ell=f(\ell)$.`],
  ['dem', 'Pourquoi ?', [
    R`La suite $(u_n)$ converge vers $\ell$, donc la suite $(u_{n+1})$ converge aussi vers $\ell$ : ce sont les mêmes termes, décalés d’un rang.`,
    R`La fonction $f$ est continue en $\ell$, donc la suite $(f(u_n))$ converge vers $f(\ell)$.`,
    R`Or, pour tout entier naturel $n$, $u_{n+1}=f(u_n)$. Par unicité de la limite, $\ell=f(\ell)$.`]],
  ['ex', R`Soit $(u_n)$ définie par $u_0=0$ et, pour tout entier naturel $n$, $u_{n+1}=\sqrt{u_n+2}$. On admet que $(u_n)$ converge vers un réel $\ell\geqslant0$. Déterminer $\ell$.`, [
    R`Soit $f$ la fonction définie sur $[0\,;+\infty[$ par $f(x)=\sqrt{x+2}$. Elle est continue sur $[0\,;+\infty[$, donc en $\ell$. Pour tout entier naturel $n$, $u_{n+1}=f(u_n)$. Donc $\ell=f(\ell)$.`,
    R`Donc $\ell=\sqrt{\ell+2}$. En élevant au carré, $\ell^2=\ell+2$, c’est-à-dire $\ell^2-\ell-2=0$. Le discriminant vaut $1+8=9$ et les solutions sont $-1$ et $2$.`,
    R`Or $\ell\geqslant0$. **Conclusion.** La suite $(u_n)$ converge vers $2$.`]],
  ['piege', R`L’équation $\ell=f(\ell)$ ne prouve pas que la suite converge. Il faut d’abord démontrer la convergence, par exemple avec « croissante et majorée ».`]],
  k: { q: R`Pour écrire $\ell=f(\ell)$, que faut-il avoir justifié ?`, o: [R`$(u_n)$ converge vers $\ell$ et $f$ est continue en $\ell$.`, R`$f$ est croissante.`, R`$(u_n)$ est croissante.`], e: R`Il faut la convergence de la suite et la continuité de $f$ en la limite. La croissance sert avant, pour démontrer la convergence.` } },

{ t: 'Rédiger avec le théorème', min: 6, b: [
  ['av', R`D’après le TVI, il y a une solution.`, R`La fonction $f$ est continue et strictement croissante sur $[1\,;2]$. De plus, $f(1)=-2$ et $f(2)=7$, et $0$ est compris entre $-2$ et $7$. D’après le théorème des valeurs intermédiaires, cas des fonctions strictement monotones, l’équation $f(x)=0$ admet une unique solution $\alpha$ dans $[1\,;2]$.`, R`Trois hypothèses, le nom du théorème, puis la conclusion avec l’intervalle.`],
  ['av', R`$f$ est croissante donc une seule solution.`, R`$f$ est **strictement** croissante sur $[1\,;2]$.`, R`Une fonction croissante peut rester constante sur un morceau et prendre la valeur $k$ une infinité de fois.`],
  ['av', R`$\alpha\approx1{,}32$`, R`$f(1{,}32)<0<f(1{,}33)$ et $f$ est strictement croissante, donc $1{,}32<\alpha<1{,}33$.`, R`On justifie un encadrement par les signes aux deux bornes.`],
  ['av', R`$\ell=f(\ell)$.`, R`La suite $(u_n)$ converge vers $\ell$, la fonction $f$ est continue en $\ell$ et, pour tout entier naturel $n$, $u_{n+1}=f(u_n)$. Donc $\ell=f(\ell)$.`, R`Le mot « continue » vaut souvent un demi-point.`]],
  k: { q: R`Que manque-t-il ? « $f$ est strictement croissante sur $[0\,;3]$, $f(0)=-1$ et $f(3)=4$, donc $f(x)=0$ admet une unique solution. »`, o: [R`La continuité de $f$ sur $[0\,;3]$ et le nom du théorème`, R`Le calcul de $f'(x)$`, R`La limite de $f$ en $+\infty$`], e: R`Sans la continuité, $f$ pourrait sauter de $-1$ à $4$ sans passer par $0$. C’est l’hypothèse la plus souvent oubliée.` } }
],
QUESTIONS: [
['cont','cou',R`Que signifie « $f$ est continue en $a$ » ?`,[R`$\displaystyle\lim_{x\to a}f(x)=f(a)$`,R`$f'(a)$ existe`,R`$f(a)=0$`,R`$f$ est croissante autour de $a$`],R`C’est la définition. La dérivabilité en $a$ entraîne la continuité, mais ce n’est pas la même propriété.`],
['cont','cou',R`Quelle affirmation est vraie ?`,[R`Toute fonction dérivable sur $I$ est continue sur $I$.`,R`Toute fonction continue sur $I$ est dérivable sur $I$.`,R`Toute fonction continue sur $I$ est monotone sur $I$.`,R`Toute fonction définie sur $I$ est continue sur $I$.`],R`La valeur absolue est continue en $0$ sans y être dérivable : la réciproque est fausse.`],
['cont','cal',R`$f(x)=x^2$ si $x\leqslant1$ et $f(x)=ax+3$ si $x>1$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue en $1$ ?`,['$-2$','$2$','$1$','$-3$'],R`$f(1)=1$ et la limite à droite vaut $a+3$. Il faut $a+3=1$, donc $a=-2$.`],
['cont','rai',R`La fonction partie entière associe à $x$ le plus grand entier inférieur ou égal à $x$. Est-elle continue en $2$ ?`,[R`Non : la limite à gauche vaut $1$ et sa valeur en $2$ est $2$.`,R`Oui, car elle est définie en $2$.`,R`Oui, car elle est croissante.`,R`Non, car elle n’est pas définie en $2$.`],R`Juste avant $2$, la partie entière vaut $1$. En $2$, elle vaut $2$ : la courbe fait un saut.`],

['tvi','hyp',R`Quelles hypothèses suffisent pour que $f(x)=k$ ait au moins une solution dans $[a\,;b]$ ?`,[R`$f$ continue sur $[a\,;b]$ et $k$ compris entre $f(a)$ et $f(b)$`,R`$f$ croissante sur $[a\,;b]$`,R`$k$ compris entre $a$ et $b$`,R`$f$ dérivable sur $[a\,;b]$`],R`$k$ se compare à $f(a)$ et $f(b)$, pas à $a$ et $b$. La monotonie ne sert que pour l’unicité.`],
['tvi','rai',R`$f$ est continue sur $[0\,;2]$, $f(0)=1$ et $f(2)=3$. Que peut-on dire de $f(x)=0$ sur $[0\,;2]$ ?`,[R`Le théorème ne permet pas de conclure.`,R`Elle n’a aucune solution.`,R`Elle a une unique solution.`,R`Elle a au moins une solution.`],R`$0$ n’est pas compris entre $1$ et $3$. Mais $f$ peut quand même descendre jusqu’à $0$ entre les deux : on ne peut rien affirmer.`],
['tvi','rai',R`$f$ est continue sur $[-1\,;1]$, $f(-1)=5$ et $f(1)=-5$. Combien de solutions a $f(x)=0$ dans $[-1\,;1]$ ?`,[R`Au moins une`,R`Exactement une`,R`Exactement deux`,R`Aucune`],R`$0$ est compris entre $-5$ et $5$, donc au moins une. Sans stricte monotonie, il peut y en avoir trois, par exemple.`],
['tvi','cal',R`Sur quel intervalle est-on sûr que $\mathrm e^x=3-x$ a une solution ?`,[R`$[0\,;1]$`,R`$[1\,;2]$`,R`$[-1\,;0]$`,R`$[2\,;3]$`],R`On pose $f(x)=\mathrm e^x+x-3$, continue. $f(0)=-2<0$ et $f(1)=\mathrm e-2>0$ : il y a une solution dans $[0\,;1]$.`],

['uni','hyp',R`Quel mot manque ? « $f$ est continue et … sur $[a\,;b]$, donc la solution est unique. »`,[R`strictement monotone`,R`croissante`,R`dérivable`,R`positive`],R`Une fonction seulement croissante peut être constante sur un morceau. Il faut « strictement ».`],
['uni','rai',R`$f$ est continue, strictement croissante sur $]-\infty\,;0]$, $\displaystyle\lim_{x\to-\infty}f(x)=-2$ et $f(0)=3$. Combien $f(x)=-3$ a-t-elle de solutions sur $]-\infty\,;0]$ ?`,['Aucune','Une','Deux',R`On ne peut pas savoir`],R`$f$ est strictement croissante et tend vers $-2$ en $-\infty$ : toutes ses valeurs sont strictement supérieures à $-2$.`],
['uni','rai',R`$f$ est continue sur $\mathbb R$, strictement croissante de $-\infty$ à $4$ sur $]-\infty\,;1]$, puis strictement décroissante de $4$ à $0$ (limite) sur $[1\,;+\infty[$. Combien $f(x)=2$ a-t-elle de solutions ?`,['Deux','Une','Trois','Aucune'],R`$2$ est compris entre $-\infty$ et $4$, puis entre $0$ et $4$ : une solution sur chaque intervalle.`],
['uni','cal',R`Combien l’équation $x^3-3x=5$ a-t-elle de solutions réelles ?`,['Une','Aucune','Deux','Trois'],R`$f(x)=x^3-3x$ a pour maximum local $f(-1)=2$ et pour minimum local $f(1)=-2$. La valeur $5$ dépasse $2$ : elle n’est atteinte qu’une fois, sur $[1\,;+\infty[$.`],

['enc','cal',R`$f$ est strictement croissante, $f(1{,}4)\approx-0{,}2$ et $f(1{,}5)\approx0{,}1$. Que peut-on écrire pour la solution $\alpha$ de $f(x)=0$ ?`,[R`$1{,}4<\alpha<1{,}5$`,R`$\alpha=1{,}45$`,R`$-0{,}2<\alpha<0{,}1$`,R`$\alpha>1{,}5$`],R`$f(1{,}4)<0<f(1{,}5)$ et $f$ est strictement croissante. On encadre $\alpha$, une abscisse, et non une image.`],
['enc','cal',R`On part d’un intervalle d’amplitude $1$. Combien d’étapes de dichotomie faut-il pour une amplitude inférieure ou égale à $0{,}01$ ?`,['$7$','$10$','$100$','$6$'],R`$\dfrac1{2^6}=\dfrac1{64}\approx0{,}016$ et $\dfrac1{2^7}=\dfrac1{128}\approx0{,}008$. Il faut $7$ étapes.`],
['enc','rai',R`$f$ est strictement **décroissante**, $f(a)>0>f(b)$ et $f(m)>0$, avec $m$ le milieu de $[a\,;b]$. Quel intervalle garder ?`,[R`$[m\,;b]$`,R`$[a\,;m]$`,R`$[a\,;b]$`,R`Aucun des deux`],R`$f(m)>0>f(b)$ : le changement de signe a lieu entre $m$ et $b$.`],
['enc','cal',R`Dans la boucle de dichotomie, quelle condition écrire pour s’arrêter à l’amplitude $e$ ?`,['`while b - a > e:`','`while b - a < e:`','`while f(m) > e:`','`while a > e:`'],R`On continue tant que l’intervalle est trop large, donc tant que $b-a>e$.`],

['fix','hyp',R`$(u_n)$ converge vers $\ell$ et $u_{n+1}=f(u_n)$ pour tout entier naturel $n$. Pourquoi a-t-on $\ell=f(\ell)$ ?`,[R`Parce que $f$ est continue en $\ell$.`,R`Parce que $f$ est croissante.`,R`Parce que $(u_n)$ est majorée.`,R`Parce que $u_0=\ell$.`],R`La continuité donne $\displaystyle\lim_{n\to+\infty}f(u_n)=f(\ell)$. Par unicité de la limite, $\ell=f(\ell)$.`],
['fix','cal',R`$(u_n)$ converge, $u_n>0$ et $u_{n+1}=\dfrac{u_n}2+\dfrac8{u_n}$ pour tout entier naturel $n$. Sa limite $\ell$ est strictement positive. Que vaut $\ell$ ?`,['$4$','$8$','$2$','$16$'],R`$\ell=\dfrac\ell2+\dfrac8\ell$ donne $\dfrac\ell2=\dfrac8\ell$, donc $\ell^2=16$ et $\ell=4$, car $\ell>0$.`],
['fix','rai',R`L’équation $x=f(x)$ a pour unique solution $3$. Que peut-on dire de la suite définie par $u_{n+1}=f(u_n)$ ?`,[R`Si elle converge et si $f$ est continue en sa limite, alors sa limite est $3$.`,R`Elle converge vers $3$.`,R`Elle est croissante et majorée par $3$.`,R`Elle est constante.`],R`L’équation donne la seule limite possible, pas la convergence. Avec $f(x)=2x-3$, la suite diverge si $u_0\neq3$.`],
['fix','cal',R`$(u_n)$ converge vers $4$. Vers quoi converge la suite de terme général $\sqrt{u_n+5}$ ?`,['$3$','$9$',R`$\sqrt5+2$`,'$4$'],R`La fonction $x\mapsto\sqrt{x+5}$ est continue en $4$, donc la suite converge vers $\sqrt{4+5}=3$.`],

['sig','rai',R`$g$ est strictement croissante sur $\mathbb R$ et $g(\alpha)=0$. Quel est le signe de $g(x)$ pour $x<\alpha$ ?`,[R`Strictement négatif`,R`Strictement positif`,R`Du signe de $\alpha$`,R`On ne peut pas savoir`],R`$x<\alpha$ donne $g(x)<g(\alpha)=0$, car $g$ est strictement croissante.`],
['sig','rai',R`Pour tout réel $x$, $f'(x)$ a le signe de $g(x)$. $g$ est strictement décroissante et $g(\alpha)=0$. Que peut-on dire de $f$ ?`,[R`$f$ a un maximum en $\alpha$.`,R`$f$ a un minimum en $\alpha$.`,R`$f$ est décroissante sur $\mathbb R$.`,R`$f(\alpha)=0$.`],R`$g$ est positive avant $\alpha$ et négative après : $f$ est croissante, puis décroissante. Elle a donc un maximum en $\alpha$.`],
['sig','cal',R`$\alpha$ vérifie $\mathrm e^\alpha=2-\alpha$. Que vaut $\alpha\,\mathrm e^\alpha$ ?`,[R`$2\alpha-\alpha^2$`,R`$2-\alpha^2$`,R`$2\alpha$`,R`$\mathrm e^2$`],R`On remplace $\mathrm e^\alpha$ par $2-\alpha$ : $\alpha(2-\alpha)=2\alpha-\alpha^2$. C’est ainsi qu’on simplifie $f(\alpha)$ au bac.`],
['sig','hyp',R`$g$ est continue et strictement croissante sur $[0\,;5]$, avec $g(0)=-2$ et $g(5)=3$. Que peut-on affirmer ?`,[R`$g$ s’annule une seule fois, négative avant et positive après.`,R`$g$ est positive sur $[0\,;5]$.`,R`$g$ s’annule en $2{,}5$.`,R`$g$ s’annule au moins deux fois.`],R`Les trois hypothèses donnent une unique solution $\alpha$. La stricte croissance donne le signe de chaque côté. Rien ne dit que $\alpha$ est au milieu.`]
],
EXOS: [
{ id: 'bases1', niv: 'Les bases', t: 'Une équation, une solution', min: 25, intro: R`Soit $f$ la fonction définie sur $\mathbb R$ par $f(x)=x^3+2x-5$.`, q: [
  { s: 'uni', q: R`**1.** Montrer que $f$ est strictement croissante sur $\mathbb R$.`, h: R`Calcule $f'(x)$.`, c: [R`La fonction $f$ est un polynôme, donc elle est dérivable sur $\mathbb R$. Pour tout réel $x$, $f'(x)=3x^2+2$.`, R`Pour tout réel $x$, $x^2\geqslant0$, donc $f'(x)\geqslant2>0$. **Conclusion.** La fonction $f$ est strictement croissante sur $\mathbb R$.`], g: [[2, 'f est dérivable et f′(x) = 3x² + 2.', 'cal'], [2, 'J’ai justifié le signe et conclu « strictement croissante ».', 'rai']] },
  { s: 'uni', q: R`**2.** Montrer que l’équation $f(x)=0$ admet une unique solution $\alpha$ dans $[1\,;2]$.`, h: R`Trois hypothèses, puis le nom du théorème.`, c: [R`La fonction $f$ est dérivable, donc continue sur $[1\,;2]$. D’après la question 1, elle est strictement croissante sur $[1\,;2]$.`, R`De plus, $f(1)=-2$ et $f(2)=7$. Le réel $0$ est compris entre $-2$ et $7$.`, R`**Conclusion.** D’après le théorème des valeurs intermédiaires, cas des fonctions strictement monotones, l’équation $f(x)=0$ admet une unique solution $\alpha$ dans $[1\,;2]$.`], g: [[2, 'J’ai écrit que f est continue.', 'hyp'], [1, 'J’ai rappelé la stricte croissance.', 'hyp'], [2, 'J’ai calculé f(1) et f(2) et situé 0.', 'cal'], [2, 'J’ai cité le théorème et conclu avec l’intervalle.', 'con']] },
  { s: 'enc', q: R`**3.** Donner un encadrement de $\alpha$ d’amplitude $0{,}01$.`, h: R`Tableau de valeurs, pas de $0{,}01$.`, c: [R`À la calculatrice, $f(1{,}32)\approx-0{,}060<0$ et $f(1{,}33)\approx0{,}013>0$.`, R`**Conclusion.** Comme $f$ est strictement croissante et $f(\alpha)=0$, on a $1{,}32<\alpha<1{,}33$.`], g: [[2, 'J’ai écrit les deux images et leur signe.', 'rai'], [2, 'L’encadrement 1,32 < α < 1,33 est juste.', 'cal']] },
  { s: 'sig', q: R`**4.** En déduire le signe de $f(x)$ selon les valeurs du réel $x$.`, h: R`Utilise la stricte croissance.`, c: [R`La fonction $f$ est strictement croissante sur $\mathbb R$ et $f(\alpha)=0$.`, R`Si $x<\alpha$, alors $f(x)<f(\alpha)$, donc $f(x)<0$. Si $x>\alpha$, alors $f(x)>f(\alpha)$, donc $f(x)>0$.`, R`**Conclusion.** $f(x)<0$ sur $]-\infty\,;\alpha[$, $f(\alpha)=0$ et $f(x)>0$ sur $]\alpha\,;+\infty[$.`], g: [[3, 'J’ai justifié le signe avec la stricte croissance.', 'rai'], [2, 'J’ai conclu sur les deux intervalles.', 'con']] }] },

{ id: 'bases2', niv: 'Les bases', t: 'Une suite et une racine carrée', min: 25, intro: R`Soit $f$ la fonction définie sur $[0\,;+\infty[$ par $f(x)=\sqrt{2x+3}$. Soit $(u_n)$ la suite définie par $u_0=0$ et, pour tout entier naturel $n$, $u_{n+1}=f(u_n)$. On admet que $f$ est strictement croissante sur $[0\,;+\infty[$.`, q: [
  { s: 'fix', q: R`**1.** Démontrer par récurrence que, pour tout entier naturel $n$, $0\leqslant u_n\leqslant u_{n+1}\leqslant3$.`, h: R`Applique $f$ à l’encadrement. Calcule $f(0)$ et $f(3)$.`, c: [
    R`Pour tout entier naturel $n$, on note $P(n)$ la propriété « $0\leqslant u_n\leqslant u_{n+1}\leqslant3$ ».`,
    R`**Initialisation.** $u_0=0$ et $u_1=\sqrt3$. On a $0\leqslant0\leqslant\sqrt3\leqslant3$, donc $P(0)$ est vraie.`,
    R`**Hérédité.** Soit $n$ un entier naturel tel que $P(n)$ soit vraie. La fonction $f$ est croissante sur $[0\,;3]$, donc $f(0)\leqslant f(u_n)\leqslant f(u_{n+1})\leqslant f(3)$. Or $f(0)=\sqrt3\geqslant0$ et $f(3)=\sqrt9=3$. Donc $0\leqslant u_{n+1}\leqslant u_{n+2}\leqslant3$ : $P(n+1)$ est vraie.`,
    R`**Conclusion.** $P(0)$ est vraie et la propriété est héréditaire. Par récurrence, pour tout entier naturel $n$, $0\leqslant u_n\leqslant u_{n+1}\leqslant3$.`], g: [[2, 'J’ai énoncé P(n) et vérifié P(0).', 'rai'], [2, 'J’ai cité la croissance de f avant de l’appliquer.', 'hyp'], [2, 'J’ai calculé f(0) et f(3).', 'cal'], [1, 'J’ai écrit la conclusion de la récurrence.', 'con']] },
  { s: 'fix', q: R`**2.** En déduire que la suite $(u_n)$ converge vers un réel $\ell$.`, h: R`Croissante et majorée.`, c: [R`Pour tout entier naturel $n$, $u_n\leqslant u_{n+1}\leqslant3$ : la suite $(u_n)$ est croissante et majorée par $3$.`, R`**Conclusion.** D’après le théorème de convergence des suites monotones, la suite $(u_n)$ converge vers un réel $\ell$.`], g: [[2, 'J’ai écrit « croissante et majorée par 3 ».', 'hyp'], [2, 'J’ai cité le théorème, sans annoncer la limite.', 'rai']] },
  { s: 'fix', q: R`**3.** Déterminer $\ell$.`, h: R`La continuité de $f$ donne $\ell=f(\ell)$.`, c: [R`Pour tout entier naturel $n$, $0\leqslant u_n\leqslant3$, donc $0\leqslant\ell\leqslant3$.`, R`La fonction $f$ est continue sur $[0\,;+\infty[$, donc en $\ell$, et $u_{n+1}=f(u_n)$ pour tout entier naturel $n$. Donc $\ell=f(\ell)=\sqrt{2\ell+3}$.`, R`En élevant au carré, $\ell^2-2\ell-3=0$. Le discriminant vaut $4+12=16$ et les solutions sont $-1$ et $3$. Comme $\ell\geqslant0$, $\ell=3$.`, R`**Conclusion.** La suite $(u_n)$ converge vers $3$.`], g: [[3, 'J’ai justifié ℓ = f(ℓ) par la continuité de f en ℓ.', 'hyp'], [3, 'L’équation du second degré est bien résolue.', 'cal'], [2, 'J’ai écarté −1 en disant pourquoi.', 'rai'], [1, 'J’ai conclu par une phrase.', 'con']] }] },

{ id: 'typebac', niv: 'Type bac', t: 'Une fonction auxiliaire', min: 55, bac: 1, intro: R`**Partie A.** Soit $g$ la fonction définie sur $\mathbb R$ par $g(x)=\mathrm e^x+x+1$.
**Partie B.** Soit $f$ la fonction définie sur $\mathbb R$ par $f(x)=\dfrac{x\,\mathrm e^x}{\mathrm e^x+1}$. On note $\mathcal C$ sa courbe.`, q: [
  { s: 'uni', q: R`**A. 1.** Déterminer les limites de $g$ en $-\infty$ et en $+\infty$, puis étudier ses variations sur $\mathbb R$.`, h: R`Limites par somme, puis signe de $g'(x)$.`, c: [
    R`$\displaystyle\lim_{x\to-\infty}\mathrm e^x=0$ et $\displaystyle\lim_{x\to-\infty}(x+1)=-\infty$, donc, par somme, $\displaystyle\lim_{x\to-\infty}g(x)=-\infty$. De même, $\displaystyle\lim_{x\to+\infty}\mathrm e^x=+\infty$ et $\displaystyle\lim_{x\to+\infty}(x+1)=+\infty$, donc $\displaystyle\lim_{x\to+\infty}g(x)=+\infty$.`,
    R`La fonction $g$ est dérivable sur $\mathbb R$ et, pour tout réel $x$, $g'(x)=\mathrm e^x+1$. Or $\mathrm e^x>0$, donc $g'(x)>0$.`,
    R`**Conclusion.** La fonction $g$ est strictement croissante sur $\mathbb R$, de $-\infty$ à $+\infty$.`], g: [[1, 'Les deux limites sont justifiées par somme.', 'rai'], [1, 'La dérivée est juste et son signe justifié.', 'cal'], [0.5, 'J’ai conclu « strictement croissante sur ℝ ».', 'con']] },
  { s: 'uni', q: R`**A. 2.** Montrer que l’équation $g(x)=0$ admet une unique solution $\alpha$ dans $\mathbb R$.`, h: R`Le théorème s’applique aussi sur $\mathbb R$, avec les limites.`, c: [
    R`La fonction $g$ est dérivable, donc continue sur $\mathbb R$. Elle est strictement croissante sur $\mathbb R$.`,
    R`De plus, $\displaystyle\lim_{x\to-\infty}g(x)=-\infty$ et $\displaystyle\lim_{x\to+\infty}g(x)=+\infty$ : le réel $0$ est compris entre ces limites.`,
    R`**Conclusion.** D’après le théorème des valeurs intermédiaires, cas des fonctions strictement monotones, l’équation $g(x)=0$ admet une unique solution $\alpha$ dans $\mathbb R$.`], g: [[1, 'J’ai écrit que g est continue sur ℝ.', 'hyp'], [1, 'J’ai rappelé la stricte croissance et les limites.', 'hyp'], [1, 'J’ai cité le théorème et conclu.', 'con']] },
  { s: 'enc', q: R`**A. 3.** Vérifier que $-1{,}28<\alpha<-1{,}27$, puis donner le signe de $g(x)$ sur $\mathbb R$.`, h: R`Calcule $g(-1{,}28)$ et $g(-1{,}27)$.`, c: [
    R`À la calculatrice, $g(-1{,}28)\approx-0{,}002<0$ et $g(-1{,}27)\approx0{,}011>0$. Comme $g$ est strictement croissante et $g(\alpha)=0$, on a $-1{,}28<\alpha<-1{,}27$.`,
    R`**Conclusion.** Par stricte croissance de $g$ : $g(x)<0$ sur $]-\infty\,;\alpha[$, $g(\alpha)=0$ et $g(x)>0$ sur $]\alpha\,;+\infty[$.`], g: [[1, 'Les deux images et leur signe sont écrits.', 'cal'], [1, 'Le signe de g est justifié par la stricte croissance.', 'rai']] },
  { s: 'cont', q: R`**B. 1.** Déterminer la limite de $f$ en $-\infty$ et l’interpréter. Montrer que $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$.`, h: R`En $+\infty$, divise le numérateur et le dénominateur par $\mathrm e^x$.`, c: [
    R`**En $-\infty$.** Par croissances comparées, $\displaystyle\lim_{x\to-\infty}x\,\mathrm e^x=0$. De plus, $\displaystyle\lim_{x\to-\infty}(\mathrm e^x+1)=1$. Par quotient, $\displaystyle\lim_{x\to-\infty}f(x)=0$ : la droite d’équation $y=0$ est asymptote horizontale à $\mathcal C$ en $-\infty$.`,
    R`**En $+\infty$.** Pour tout réel $x$, $\mathrm e^x\neq0$, donc $f(x)=\dfrac x{1+\mathrm e^{-x}}$. Or $\displaystyle\lim_{x\to+\infty}(1+\mathrm e^{-x})=1$. **Conclusion.** Par quotient, $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$.`], g: [[1, 'J’ai cité les croissances comparées en −∞.', 'cou'], [0.5, 'J’ai interprété : asymptote y = 0.', 'con'], [1.5, 'J’ai transformé l’expression en +∞ et conclu.', 'rai']] },
  { s: 'sig', q: R`**B. 2.** Montrer que, pour tout réel $x$, $f'(x)=\dfrac{\mathrm e^x\,g(x)}{(\mathrm e^x+1)^2}$.`, h: R`Quotient, avec $u(x)=x\,\mathrm e^x$ et $u'(x)=(x+1)\,\mathrm e^x$.`, c: [
    R`Pour tout réel $x$, $\mathrm e^x+1>0$ : $f$ est dérivable sur $\mathbb R$ comme quotient. On pose $u(x)=x\,\mathrm e^x$ et $v(x)=\mathrm e^x+1$. Alors $u'(x)=(x+1)\,\mathrm e^x$ et $v'(x)=\mathrm e^x$.`,
    R`$f'(x)=\dfrac{(x+1)\,\mathrm e^x(\mathrm e^x+1)-x\,\mathrm e^x\,\mathrm e^x}{(\mathrm e^x+1)^2}=\dfrac{\mathrm e^x\big[(x+1)(\mathrm e^x+1)-x\,\mathrm e^x\big]}{(\mathrm e^x+1)^2}$.`,
    R`Or $(x+1)(\mathrm e^x+1)-x\,\mathrm e^x=x\,\mathrm e^x+x+\mathrm e^x+1-x\,\mathrm e^x=\mathrm e^x+x+1=g(x)$. **Conclusion.** L’égalité est démontrée.`], g: [[1, 'J’ai justifié la dérivabilité : dénominateur non nul.', 'hyp'], [2, 'Le calcul fait apparaître g(x), étape par étape.', 'cal']] },
  { s: 'sig', q: R`**B. 3.** Dresser le tableau de variations de $f$ et montrer que $f(\alpha)=\alpha+1$.`, h: R`$g(\alpha)=0$ donne $\mathrm e^\alpha=-\alpha-1$.`, c: [
    R`Pour tout réel $x$, $\mathrm e^x>0$ et $(\mathrm e^x+1)^2>0$, donc $f'(x)$ a le signe de $g(x)$. D’après A. 3, $f$ est strictement décroissante sur $]-\infty\,;\alpha]$ et strictement croissante sur $[\alpha\,;+\infty[$.`,
    R`Dans le tableau, $f$ part de la limite $0$ en $-\infty$, descend jusqu’à $f(\alpha)$, puis monte vers $+\infty$.`,
    R`Comme $g(\alpha)=0$, $\mathrm e^\alpha=-\alpha-1$. Donc $f(\alpha)=\dfrac{\alpha(-\alpha-1)}{-\alpha-1+1}=\dfrac{-\alpha(\alpha+1)}{-\alpha}=\alpha+1$, car $\alpha\neq0$. **Conclusion.** Le minimum de $f$ est $f(\alpha)=\alpha+1\approx-0{,}28$.`], g: [[1, 'J’ai relié le signe de f′ à celui de g.', 'rai'], [1.5, 'Le tableau est complet : variations, limites, f(α).', 'con'], [1.5, 'J’ai remplacé e^α par −α − 1 pour trouver α + 1.', 'cal']] },
  { s: 'enc', q: R`**B. 4.** On veut encadrer $\alpha$ avec la fonction Python ci-dessous. Compléter la condition de la ligne 4.

` + '```\n1  def encadre(a, b, e):\n2      while b - a > e:\n3          m = (a + b)/2\n4          if ........ :\n5              a = m\n6          else:\n7              b = m\n8      return a, b\n```', h: R`$g$ est strictement croissante. Quand $m$ est-il avant $\alpha$ ?`, c: [
    R`La borne $a$ doit rester inférieure ou égale à $\alpha$. On remplace $a$ par $m$ quand $m<\alpha$.`,
    R`Comme $g$ est strictement croissante et $g(\alpha)=0$, $m<\alpha$ équivaut à $g(m)<0$.`,
    '**Conclusion.** La ligne 4 est `if g(m) < 0:`, avec la fonction g définie auparavant. L’appel `encadre(-2, 0, 0.001)` convient, car g(−2) < 0 et g(0) > 0.'], g: [[1.5, 'La condition est g(m) < 0.', 'cou'], [1, 'J’ai justifié le choix avec la croissance de g.', 'rai']] }] },

{ id: 'plus16', niv: 'Pour viser plus de 16', t: 'Points fixes et corde', min: 40, intro: 'Trois démonstrations où il faut choisir soi-même la bonne fonction.', q: [
  { s: 'tvi', q: R`**1.** Soit $f$ une fonction continue sur $[0\,;1]$, à valeurs dans $[0\,;1]$. Montrer qu’il existe $c\in[0\,;1]$ tel que $f(c)=c$.`, h: R`Étudie $h(x)=f(x)-x$.`, c: [
    R`Soit $h$ la fonction définie sur $[0\,;1]$ par $h(x)=f(x)-x$. Elle est continue sur $[0\,;1]$, comme différence de fonctions continues.`,
    R`On a $h(0)=f(0)\geqslant0$ et $h(1)=f(1)-1\leqslant0$, car $f$ est à valeurs dans $[0\,;1]$. Le réel $0$ est compris entre $h(1)$ et $h(0)$.`,
    R`**Conclusion.** D’après le théorème des valeurs intermédiaires, il existe $c\in[0\,;1]$ tel que $h(c)=0$, c’est-à-dire $f(c)=c$.`], g: [[2, 'J’ai introduit h et justifié sa continuité.', 'hyp'], [3, 'J’ai justifié les signes de h(0) et de h(1).', 'rai'], [1, 'J’ai cité le théorème et traduit h(c) = 0.', 'con']] },
  { s: 'tvi', q: R`**2.** Soit $f$ une fonction continue sur $[0\,;1]$ telle que $f(0)=f(1)$. Montrer qu’il existe $c\in\left[0\,;\frac12\right]$ tel que $f(c)=f\left(c+\frac12\right)$.`, h: R`Étudie $k(x)=f\left(x+\frac12\right)-f(x)$ sur $\left[0\,;\frac12\right]$ et calcule $k(0)+k\left(\frac12\right)$.`, c: [
    R`Soit $k$ la fonction définie sur $\left[0\,;\frac12\right]$ par $k(x)=f\left(x+\frac12\right)-f(x)$. Pour $x$ dans cet intervalle, $x+\frac12\in\left[\frac12\,;1\right]$, donc $k$ est bien définie. Elle est continue, comme différence et composée de fonctions continues.`,
    R`$k(0)=f\left(\frac12\right)-f(0)$ et $k\left(\frac12\right)=f(1)-f\left(\frac12\right)=f(0)-f\left(\frac12\right)=-k(0)$. Les réels $k(0)$ et $k\left(\frac12\right)$ sont opposés, donc $0$ est compris entre eux.`,
    R`**Conclusion.** D’après le théorème des valeurs intermédiaires, il existe $c\in\left[0\,;\frac12\right]$ tel que $k(c)=0$, c’est-à-dire $f\left(c+\frac12\right)=f(c)$.`], g: [[2, 'J’ai choisi k et vérifié son ensemble de définition.', 'hyp'], [4, 'J’ai montré que k(1/2) = −k(0).', 'cal'], [1, 'J’ai conclu avec le théorème.', 'con']] },
  { s: 'tvi', q: R`**3.** Montrer que toute équation $x^3+ax^2+bx+c=0$, avec $a$, $b$ et $c$ réels, admet au moins une solution réelle.`, h: R`Étudie les limites en $\pm\infty$.`, c: [
    R`Soit $P$ la fonction définie sur $\mathbb R$ par $P(x)=x^3+ax^2+bx+c$. C’est un polynôme, donc elle est continue sur $\mathbb R$.`,
    R`Pour tout réel $x\neq0$, $P(x)=x^3\left(1+\dfrac ax+\dfrac b{x^2}+\dfrac c{x^3}\right)$. La parenthèse tend vers $1$ en $\pm\infty$. Donc $\displaystyle\lim_{x\to-\infty}P(x)=-\infty$ et $\displaystyle\lim_{x\to+\infty}P(x)=+\infty$.`,
    R`Il existe donc des réels $A<B$ tels que $P(A)<0$ et $P(B)>0$. La fonction $P$ est continue sur $[A\,;B]$.`,
    R`**Conclusion.** D’après le théorème des valeurs intermédiaires, l’équation $P(x)=0$ admet au moins une solution dans $[A\,;B]$, donc dans $\mathbb R$.`], g: [[2, 'Les limites sont justifiées par factorisation, avec x ≠ 0.', 'rai'], [3, 'J’ai trouvé A et B où P change de signe.', 'rai'], [2, 'J’ai écrit la continuité, cité le théorème et conclu « au moins une ».', 'hyp']] }] }
],
OFFICIELS: [
  ['26-MATJ2G11', 'exercice 3, page 5', 'Unique solution d’une équation, puis suite (avec logarithme)', BO + 'jour-2-517376.pdf#page=5'],
  ['26-MATJ2JA1', 'exercice 2, partie B, page 3', 'Équation f(α) = 0,9 et encadrement', BO + 'jour-2-517439.pdf#page=3'],
  ['26-MATJ2ME1', 'exercice 4, partie B, page 7', 'Unique solution avec une exponentielle', BO + 'jour-2-517817.pdf#page=7']
]
};
