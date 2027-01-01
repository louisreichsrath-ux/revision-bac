SRC.progin = ['Programme officiel de terminale, partie « Calcul intégral »', PROGRAMMES.m.src];
CH.m12 = {
slug: 'integrales', court: 'le calcul intégral', sur: 'sur le calcul intégral', debut: 'Commence le calcul intégral', src: ['progin'], ess: 3,
note: 'Exemples et exercices rédigés pour l’appli.',
act: { nr: 4 },
ACT: {
  rect() {
    const n = act.nr, f = x => x * x, X = x => 30 + x * 260, Y = y => 175 - y * 155; let r = '', s = 0, S = 0, p = '';
    for (let i = 0; i < n; i++) { const a = f(i / n), b = f((i + 1) / n), w = 260 / n; s += a / n; S += b / n; r += `<rect x="${X(i / n)}" y="${Y(b)}" width="${w}" height="${b * 155}" fill="var(--pale)" stroke="var(--orange)"/><rect x="${X(i / n)}" y="${Y(a)}" width="${w}" height="${a * 155}" fill="var(--clair)" stroke="var(--bleu)"/>`; }
    for (let i = 0; i <= 50; i++) p += (i ? 'L' : 'M') + X(i / 50).toFixed(1) + ' ' + Y(f(i / 50)).toFixed(1);
    return `<h3>Encadrer une aire</h3><svg viewBox="0 0 320 200" role="img" aria-label="Rectangles sous et au-dessus de la courbe de x au carré">${r}<path d="${p}" fill="none" stroke="var(--encre)" stroke-width="3"/><path d="M30 175H305M30 190V10" stroke="var(--encre)"/><text x="286" y="192">1</text></svg><label>Nombre de rectangles : <b>${n}</b><input type="range" data-i="nr" min="1" max="30" step="1" value="${n}"></label><p>${T(R`L’aire sous la courbe de $x\mapsto x^2$ est entre`)} <b>${nb(s, 3)}</b> et <b>${nb(S, 3)}</b>. ${T(R`La valeur exacte est $\dfrac13$.`)}</p>`;
  }
},
COMP: {
  aire: ['Intégrale et aire', 1, 'Dessine la courbe, puis vérifie le signe avant de parler d’aire.'],
  calc: ['Calculer avec une primitive', 2, 'Écris la primitive entre crochets, puis F(b) − F(a) avec toutes les parenthèses.'],
  prop: ['Propriétés de l’intégrale', 3, 'Récite linéarité, relation de Chasles, positivité et valeur moyenne.'],
  ipp: ['Intégration par parties', 4, 'Écris les choix de u et v′ avant d’appliquer la formule.'],
  suite: ['Suites d’intégrales et aires entre courbes', 5, 'Encadre d’abord la fonction, puis intègre l’encadrement.']
},
LECONS: [
{ t: 'L’intégrale est une aire', min: 8, b: [
  ['def', 'Intégrale d’une fonction positive', R`Soit $f$ une fonction **continue et positive** sur $[a\,;b]$, avec $a\leqslant b$. $\displaystyle\int_a^bf(x)\,\mathrm dx$ est l’aire, en **unités d’aire**, du domaine compris entre la courbe de $f$, l’axe des abscisses et les droites d’équations $x=a$ et $x=b$.`],
  ['p', R`L’unité d’aire est l’aire du rectangle construit sur les unités des axes. Avec $2\ \text{cm}$ en abscisse et $3\ \text{cm}$ en ordonnée, $1\ \text{u.a.}=6\ \text{cm}^2$.`],
  ['act', 'rect'],
  ['ex', R`Calculer $\displaystyle\int_0^4\left(\dfrac12x+1\right)\mathrm dx$ avec une aire.`, [R`$x\mapsto\dfrac12x+1$ est continue et positive sur $[0\,;4]$. Le domaine est un trapèze de bases $1$ et $3$ et de hauteur $4$.`, R`L’intégrale vaut $\dfrac{1+3}2\times4=8$.`]],
  ['p', R`Si $f$ est **négative** sur $[a\,;b]$, son intégrale est l’opposé de l’aire. Une intégrale peut donc être négative ou nulle, une aire jamais négative.`],
  ['piege', R`N’oublie pas le $\mathrm dx$. Et la variable est muette : $\displaystyle\int_a^bf(x)\,\mathrm dx=\int_a^bf(t)\,\mathrm dt$.`]],
  k: { q: R`Que vaut $\displaystyle\int_2^52\,\mathrm dx$ ?`, o: ['6', '10', '3'], e: R`C’est l’aire d’un rectangle de largeur $3$ et de hauteur $2$.` } },
{ t: 'Calculer avec une primitive', min: 9, b: [
  ['th', 'La fonction aire est une primitive', R`Soit $f$ une fonction continue sur $[a\,;b]$. La fonction $F_a:x\mapsto\displaystyle\int_a^xf(t)\,\mathrm dt$ est la primitive de $f$ sur $[a\,;b]$ qui s’annule en $a$.`],
  ['dem', 'Démonstration exigible, pour f positive et croissante', [R`Soient $x\in[a\,;b[$ et $h>0$ avec $x+h\leqslant b$. $F_a(x+h)-F_a(x)$ est l’aire sous la courbe entre $x$ et $x+h$.`, R`$f$ est croissante : cette aire est comprise entre celles de deux rectangles de largeur $h$ : $h\,f(x)\leqslant F_a(x+h)-F_a(x)\leqslant h\,f(x+h)$.`, R`On divise par $h>0$ : $f(x)\leqslant\dfrac{F_a(x+h)-F_a(x)}h\leqslant f(x+h)$. Pour $h<0$, on obtient l’encadrement dans l’autre sens.`, R`$f$ est continue en $x$, donc $f(x+h)$ tend vers $f(x)$ quand $h$ tend vers $0$. D’après le théorème des gendarmes, le taux de variation tend vers $f(x)$ : $F_a$ est dérivable et $F_a'(x)=f(x)$.`]],
  ['th', 'Calcul d’une intégrale', R`Si $F$ est une primitive de la fonction continue $f$ sur un intervalle contenant $a$ et $b$ :
$\displaystyle\int_a^bf(x)\,\mathrm dx=\Big[F(x)\Big]_a^b=F(b)-F(a)$.`],
  ['ex', R`Calculer $I=\displaystyle\int_1^2\left(3x^2-\dfrac1x\right)\mathrm dx$.`, [R`$f:x\mapsto3x^2-\dfrac1x$ est continue sur $[1\,;2]$. Une primitive est $F:x\mapsto x^3-\ln x$.`, R`$I=\Big[x^3-\ln x\Big]_1^2=(8-\ln2)-(1-\ln1)=7-\ln2$.`]],
  ['piege', R`Mets $F(a)$ entre **parenthèses** : la plupart des erreurs viennent du signe moins.`]],
  k: { q: R`Que vaut $\displaystyle\int_0^1e^x\,\mathrm dx$ ?`, o: [R`$e-1$`, R`$e$`, R`$1-e$`], e: R`$e^1-e^0=e-1$.` } },
{ t: 'Propriétés et valeur moyenne', min: 8, b: [
  ['th', 'Propriétés', R`Soient $f$ et $g$ continues sur un intervalle $I$, $a$, $b$, $c$ dans $I$ et $\lambda$ un réel.
**Linéarité :** $\displaystyle\int_a^b(f+g)=\int_a^bf+\int_a^bg$ et $\displaystyle\int_a^b\lambda f=\lambda\int_a^bf$.
**Relation de Chasles :** $\displaystyle\int_a^bf+\int_b^cf=\int_a^cf$.
**Bornes :** $\displaystyle\int_a^af=0$ et $\displaystyle\int_b^af=-\int_a^bf$.`],
  ['th', 'Positivité et ordre', R`Si $a\leqslant b$ et $f\geqslant0$ sur $[a\,;b]$, alors $\displaystyle\int_a^bf\geqslant0$.
Si $a\leqslant b$ et $f\leqslant g$ sur $[a\,;b]$, alors $\displaystyle\int_a^bf\leqslant\int_a^bg$.`],
  ['def', 'Valeur moyenne', R`La valeur moyenne de $f$ sur $[a\,;b]$, avec $a<b$, est $m=\dfrac1{b-a}\displaystyle\int_a^bf(x)\,\mathrm dx$.`],
  ['p', R`**L’image à retenir.** Si $f$ est positive, $m$ est la hauteur du rectangle de base $[a\,;b]$ qui a la même aire que le domaine sous la courbe : $m\times(b-a)=\displaystyle\int_a^bf(x)\,\mathrm dx$.`],
  ['ex', R`Calculer la valeur moyenne de $f:x\mapsto x^2$ sur $[0\,;3]$.`, [R`$f$ est continue sur $[0\,;3]$. $m=\dfrac13\displaystyle\int_0^3x^2\,\mathrm dx=\dfrac13\left[\dfrac{x^3}3\right]_0^3=\dfrac13\times9=3$.`]],
  ['meth', 'calculer une aire quand f change de signe', R`1. Cherche où $f$ s’annule et dresse son tableau de signes.
2. Découpe l’intervalle avec la relation de Chasles.
3. Compte $\displaystyle\int f$ là où $f$ est positive et $-\displaystyle\int f$ là où $f$ est négative.`],
  ['ex', R`Soit $f:x\mapsto x^2-1$ sur $[0\,;2]$. Calculer $\displaystyle\int_0^2f(x)\,\mathrm dx$, puis l’aire du domaine compris entre la courbe et l’axe des abscisses.`, [R`Une primitive de $f$ est $F:x\mapsto\dfrac{x^3}3-x$. $\displaystyle\int_0^2f(x)\,\mathrm dx=F(2)-F(0)=\dfrac23$.`, R`$f$ est négative sur $[0\,;1]$ et positive sur $[1\,;2]$. $\displaystyle\int_0^1f(x)\,\mathrm dx=-\dfrac23$ et $\displaystyle\int_1^2f(x)\,\mathrm dx=\dfrac23+\dfrac23=\dfrac43$.`, R`L’aire vaut $\dfrac23+\dfrac43=2$ u.a. Elle est différente de l’intégrale, car les deux morceaux ne se compensent plus.`]],
  ['piege', R`L’intégrale d’un produit n’est pas le produit des intégrales. Et l’ordre des intégrales demande $a\leqslant b$.`]],
  k: { q: R`$\displaystyle\int_0^2f=3$ et $\displaystyle\int_0^5f=10$. Que vaut $\displaystyle\int_2^5f$ ?`, o: ['7', '13', R`$-7$`], e: R`Relation de Chasles : $3+\displaystyle\int_2^5f=10$.` } },
{ t: 'Intégrer par parties', min: 10, b: [
  ['th', 'Intégration par parties', R`Soient $u$ et $v$ deux fonctions dérivables sur $[a\,;b]$, à dérivées $u'$ et $v'$ **continues**. Alors :
$\displaystyle\int_a^bu(x)v'(x)\,\mathrm dx=\Big[u(x)v(x)\Big]_a^b-\int_a^bu'(x)v(x)\,\mathrm dx$.`],
  ['dem', 'Démonstration exigible', [R`Pour tout $x\in[a\,;b]$, $(uv)'(x)=u'(x)v(x)+u(x)v'(x)$. Ces fonctions sont continues.`, R`On intègre de $a$ à $b$ : $\Big[u(x)v(x)\Big]_a^b=\displaystyle\int_a^bu'(x)v(x)\,\mathrm dx+\int_a^bu(x)v'(x)\,\mathrm dx$, par linéarité.`, 'On isole l’intégrale cherchée.']],
  ['tab', 'Quel choix pour u ?', [[R`$\displaystyle\int xe^x$`, R`$u(x)=x$ et $v'(x)=e^x$`], [R`$\displaystyle\int x\sin x$`, R`$u(x)=x$ et $v'(x)=\sin x$`], [R`$\displaystyle\int x\ln x$`, R`$u(x)=\ln x$ et $v'(x)=x$`]]],
  ['ex', R`Calculer $I=\displaystyle\int_0^1xe^x\,\mathrm dx$.`, [R`On pose $u(x)=x$ et $v'(x)=e^x$, donc $u'(x)=1$ et $v(x)=e^x$. $u$ et $v$ sont dérivables sur $[0\,;1]$ et leurs dérivées sont continues.`, R`Par intégration par parties, $I=\Big[xe^x\Big]_0^1-\displaystyle\int_0^1e^x\,\mathrm dx=e-(e-1)=1$.`]],
  ['piege', R`Si la nouvelle intégrale est plus compliquée que la première, échange les rôles de $u$ et $v'$.`]],
  k: { q: R`Pour $\displaystyle\int_1^e\ln x\,\mathrm dx$, quel choix fonctionne ?`, o: [R`$u(x)=\ln x$ et $v'(x)=1$`, R`$u(x)=1$ et $v'(x)=\ln x$`, R`$u(x)=\dfrac1x$ et $v'(x)=x$`], e: R`On dérive $\ln$, et on trouve $\Big[x\ln x-x\Big]_1^e=1$.` } },
{ t: 'Aires entre courbes et suites d’intégrales', min: 9, b: [
  ['th', 'Aire entre deux courbes', R`Si $f$ et $g$ sont continues et $f\geqslant g$ sur $[a\,;b]$, l’aire entre les deux courbes, de $a$ à $b$, est $\displaystyle\int_a^b(f(x)-g(x))\,\mathrm dx$, en unités d’aire.`],
  ['ex', R`Aire entre les courbes de $x\mapsto x$ et de $x\mapsto x^2$ sur $[0\,;1]$.`, [R`Pour $x\in[0\,;1]$, $x-x^2=x(1-x)\geqslant0$ : la droite est au-dessus.`, R`$\mathcal A=\displaystyle\int_0^1(x-x^2)\,\mathrm dx=\left[\dfrac{x^2}2-\dfrac{x^3}3\right]_0^1=\dfrac16$ u.a.`]],
  ['meth', 'étudier une suite d’intégrales', R`1. **Signe :** utilise la positivité.
2. **Variations :** écris $I_{n+1}-I_n$ comme une seule intégrale et étudie le signe de la fonction.
3. **Limite :** encadre la fonction, intègre l’encadrement, conclus avec les gendarmes.
4. **Relation de récurrence :** pense à l’intégration par parties.`],
  ['ex', R`Pour tout $n\in\mathbb N$, $I_n=\displaystyle\int_0^1x^ne^{-x}\,\mathrm dx$. Montrer que $(I_n)$ converge vers $0$.`, [R`Pour tout $x\in[0\,;1]$, $0\leqslant e^{-x}\leqslant1$, donc $0\leqslant x^ne^{-x}\leqslant x^n$.`, R`Comme $0\leqslant1$, on intègre : $0\leqslant I_n\leqslant\displaystyle\int_0^1x^n\,\mathrm dx=\dfrac1{n+1}$.`, R`$\displaystyle\lim_{n\to+\infty}\dfrac1{n+1}=0$. D’après le théorème des gendarmes, $(I_n)$ converge vers $0$.`]],
  ['piege', 'Si les courbes se croisent, découpe l’intervalle avec la relation de Chasles.']],
  k: { q: R`Pour montrer que $(I_n)$ est décroissante, on étudie le signe de…`, o: [R`$I_{n+1}-I_n$`, R`$I_n$`, R`$I_n+I_{n+1}$`], e: 'Par linéarité, cette différence est une seule intégrale.' } }
],
QUESTIONS: [
  ['aire', 'hyp', R`Quand l’intégrale $\displaystyle\int_a^bf(x)\,\mathrm dx$, avec $a<b$, est-elle égale à l’aire sous la courbe ?`, [R`Quand $f$ est continue et positive sur $[a\,;b]$`, 'Toujours', R`Quand $f$ est croissante`, R`Quand $f$ est dérivable`], 'Pour une fonction négative, on obtient l’opposé de l’aire.'],
  ['aire', 'cal', R`Que vaut $\displaystyle\int_0^3x\,\mathrm dx$ ?`, [R`$\dfrac92$`, '9', '3', R`$\dfrac32$`], 'C’est l’aire d’un triangle rectangle de côtés 3 et 3.'],
  ['aire', 'con', R`Unités : $2\ \text{cm}$ en abscisse, $1\ \text{cm}$ en ordonnée. Une aire vaut $5$ u.a. Combien de $\text{cm}^2$ ?`, ['10', '5', '20', '7'], R`$1$ u.a. $=2\times1=2\ \text{cm}^2$.`],
  ['calc', 'cal', R`Que vaut $\displaystyle\int_1^e\dfrac1x\,\mathrm dx$ ?`, ['1', R`$e-1$`, R`$\dfrac1e$`, '0'], R`$\ln e-\ln1=1$.`],
  ['calc', 'cal', R`Que vaut $\displaystyle\int_0^\pi\sin x\,\mathrm dx$ ?`, ['2', '0', R`$-2$`, '1'], R`$\Big[-\cos x\Big]_0^\pi=1-(-1)=2$.`],
  ['calc', 'cou', R`Soit $F(x)=\displaystyle\int_0^xe^{-t^2}\,\mathrm dt$ pour $x\geqslant0$. Que vaut $F'(x)$ ?`, [R`$e^{-x^2}$`, R`$-2xe^{-x^2}$`, R`$e^{-x^2}-1$`, 'On ne peut pas la calculer'], R`$F$ est la primitive de $t\mapsto e^{-t^2}$ qui s’annule en $0$.`],
  ['prop', 'cal', R`Quelle est la valeur moyenne de $f:x\mapsto2x$ sur $[1\,;5]$ ?`, ['6', '24', '5', '8'], R`$\dfrac14\Big[x^2\Big]_1^5=\dfrac{24}4=6$.`],
  ['prop', 'rai', R`$f\leqslant g$ sur $[a\,;b]$ avec $a\leqslant b$. Que peut-on conclure ?`, [R`$\displaystyle\int_a^bf\leqslant\int_a^bg$`, R`$f'\leqslant g'$`, R`$\displaystyle\int_a^bf\geqslant\int_a^bg$`, R`$F\leqslant G$ pour toutes primitives`], 'L’intégrale conserve l’ordre quand les bornes sont dans le bon sens.'],
  ['prop', 'cou', R`À quoi est égal $\displaystyle\int_5^2f(x)\,\mathrm dx$ ?`, [R`$-\displaystyle\int_2^5f(x)\,\mathrm dx$`, R`$\displaystyle\int_2^5f(x)\,\mathrm dx$`, '0', R`$\displaystyle\int_2^5-f(-x)\,\mathrm dx$`], 'Échanger les bornes change le signe.'],
  ['ipp', 'cou', R`Complète : $\displaystyle\int_a^buv'=\Big[uv\Big]_a^b\ldots$`, [R`$-\displaystyle\int_a^bu'v$`, R`$+\displaystyle\int_a^bu'v$`, R`$-\displaystyle\int_a^bu'v'$`, R`$-\displaystyle\int_a^buv$`], 'La formule vient de la dérivée d’un produit.'],
  ['ipp', 'rai', R`Pour $\displaystyle\int_0^\pi x\cos x\,\mathrm dx$, quel choix est efficace ?`, [R`$u(x)=x$, $v'(x)=\cos x$`, R`$u(x)=\cos x$, $v'(x)=x$`, R`$u(x)=1$, $v'(x)=x\cos x$`, R`$u(x)=x\cos x$, $v'(x)=0$`], R`Alors $u'(x)=1$ : la nouvelle intégrale est simple.`],
  ['ipp', 'cal', R`Que vaut $\displaystyle\int_0^\pi x\cos x\,\mathrm dx$ ?`, [R`$-2$`, '0', '2', R`$\pi$`], R`$\Big[x\sin x\Big]_0^\pi-\displaystyle\int_0^\pi\sin x\,\mathrm dx=0-2$.`],
  ['suite', 'rai', R`Sur $[0\,;1]$, la suite de fonctions $x\mapsto x^n$ est décroissante quand $n$ augmente. Pourquoi ?`, [R`$x^{n+1}-x^n=x^n(x-1)\leqslant0$`, R`$x^n\leqslant0$`, R`$x$ est décroissante`, R`$n+1>n$ suffit`], R`$x^n\geqslant0$ et $x-1\leqslant0$ sur $[0\,;1]$.`],
  ['suite', 'cal', R`Que vaut $\displaystyle\int_0^1x^n\,\mathrm dx$ pour $n\in\mathbb N$ ?`, [R`$\dfrac1{n+1}$`, R`$\dfrac1n$`, R`$n$`, R`$1$`], R`$\left[\dfrac{x^{n+1}}{n+1}\right]_0^1$.`],
  ['suite', 'hyp', R`Pour calculer l’aire entre deux courbes sur $[a\,;b]$, que faut-il d’abord déterminer ?`, [R`Laquelle est au-dessus sur $[a\,;b]$`, 'Leurs tangentes', 'Leurs limites en +∞', 'Leur parité'], R`On intègre ensuite la fonction « du dessus » moins celle « du dessous ».`]
],
OFFICIELS: [['26-MATJ2ME1', 'exercice 4, pages 5 à 7', 'Primitive, intégration par parties et volume', BO + 'jour-2-517817.pdf#page=5'], ['26-MATJ2G11', 'exercice 4, pages 7 et 8', 'Équation différentielle et intégrale', BO + 'jour-2-517376.pdf#page=7']],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Calculs d’intégrales', min: 30, intro: 'Les quatre questions sont indépendantes.', q: [
  { s: 'calc', q: R`**1.** Calculer $A=\displaystyle\int_0^2(3x^2-4x+1)\,\mathrm dx$ et $B=\displaystyle\int_0^1\dfrac x{x^2+1}\,\mathrm dx$.`, h: R`$B$ est de la forme $\dfrac{u'}u$, à une constante près.`, c: [R`$x\mapsto3x^2-4x+1$ est continue sur $[0\,;2]$. $A=\Big[x^3-2x^2+x\Big]_0^2=(8-8+2)-0=2$.`, R`$x\mapsto\dfrac x{x^2+1}$ est continue sur $[0\,;1]$. Avec $u(x)=x^2+1>0$, on a $B=\left[\dfrac12\ln(x^2+1)\right]_0^1=\dfrac12\ln2-\dfrac12\ln1=\dfrac12\ln2$.`], g: [[2, 'A est juste', 'cal'], [3, 'B est juste, primitive justifiée', 'rai']] },
  { s: 'ipp', q: R`**2.** Calculer $C=\displaystyle\int_1^ex\ln x\,\mathrm dx$.`, h: R`Pose $u(x)=\ln x$.`, c: [R`On pose $u(x)=\ln x$ et $v'(x)=x$, donc $u'(x)=\dfrac1x$ et $v(x)=\dfrac{x^2}2$. $u$ et $v$ sont dérivables sur $[1\,;e]$, à dérivées continues.`, R`Par intégration par parties, $C=\left[\dfrac{x^2}2\ln x\right]_1^e-\displaystyle\int_1^e\dfrac x2\,\mathrm dx=\dfrac{e^2}2-\left[\dfrac{x^2}4\right]_1^e$.`, R`$C=\dfrac{e^2}2-\dfrac{e^2-1}4=\dfrac{e^2+1}4$.`], g: [[2, 'Les choix et les hypothèses sont écrits', 'hyp'], [3, 'Le calcul est juste', 'cal']] },
  { s: 'prop', q: R`**3.** La température d’une serre, en °C, est modélisée par $T(t)=20+6\sin\left(\dfrac{\pi t}{12}\right)$, $t$ en heures. Calculer sa valeur moyenne sur $[0\,;12]$, exacte puis au dixième.`, h: R`Une primitive de $t\mapsto\sin(at)$ est $t\mapsto-\dfrac1a\cos(at)$.`, c: [R`$T$ est continue sur $[0\,;12]$. $m=\dfrac1{12}\left[20t-\dfrac{72}\pi\cos\left(\dfrac{\pi t}{12}\right)\right]_0^{12}$.`, R`$m=\dfrac1{12}\left(240+\dfrac{72}\pi+\dfrac{72}\pi\right)=20+\dfrac{12}\pi\approx23{,}8\ °\text C$.`], g: [[2, 'La formule de la valeur moyenne est posée', 'cou'], [3, 'La primitive et la valeur sont justes', 'cal']] },
  { s: 'suite', q: R`**4.** Calculer l’aire du domaine compris entre les courbes de $x\mapsto4-x^2$ et de $x\mapsto x+2$, entre leurs deux points d’intersection.`, h: 'Cherche les abscisses des points communs.', c: [R`$4-x^2=x+2\iff x^2+x-2=0\iff(x+2)(x-1)=0$ : les abscisses sont $-2$ et $1$.`, R`Pour $x\in[-2\,;1]$, $(4-x^2)-(x+2)=-(x+2)(x-1)\geqslant0$ : la parabole est au-dessus.`, R`$\mathcal A=\displaystyle\int_{-2}^1(2-x-x^2)\,\mathrm dx=\left[2x-\dfrac{x^2}2-\dfrac{x^3}3\right]_{-2}^1=\dfrac76-\left(-\dfrac{10}3\right)=\dfrac92$ u.a.`], g: [[1, 'Les bornes sont trouvées', 'cal'], [2, 'La position relative est justifiée', 'hyp'], [2, 'L’aire est juste, avec son unité', 'cal']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Une suite d’intégrales', min: 45, intro: R`Pour tout entier naturel $n$, on pose $I_n=\displaystyle\int_0^1x^ne^{1-x}\,\mathrm dx$.`, q: [
  { s: 'calc', q: R`**1.** Calculer $I_0$.`, h: R`Une primitive de $x\mapsto e^{1-x}$ est $x\mapsto-e^{1-x}$.`, c: [R`$x\mapsto e^{1-x}$ est continue sur $[0\,;1]$. $I_0=\Big[-e^{1-x}\Big]_0^1=-1-(-e)=e-1$.`], g: [[2, 'La primitive et la valeur sont justes', 'cal']] },
  { s: 'prop', q: R`**2.** Montrer que, pour tout $n\in\mathbb N$, $I_n\geqslant0$, puis que la suite $(I_n)$ est décroissante.`, h: R`Écris $I_{n+1}-I_n$ avec une seule intégrale.`, c: [R`Pour tout $x\in[0\,;1]$, $x^n\geqslant0$ et $e^{1-x}>0$. Par positivité de l’intégrale, $I_n\geqslant0$.`, R`Par linéarité, $I_{n+1}-I_n=\displaystyle\int_0^1x^n(x-1)e^{1-x}\,\mathrm dx$. Pour $x\in[0\,;1]$, $x-1\leqslant0$, donc la fonction intégrée est négative et $I_{n+1}-I_n\leqslant0$.`, R`La suite $(I_n)$ est décroissante.`], g: [[2, 'La positivité est justifiée', 'hyp'], [2, 'Le signe de la différence est justifié', 'rai']] },
  { s: 'suite', q: R`**3.** En déduire que la suite $(I_n)$ converge.`, h: 'Quel théorème utilise la monotonie ?', c: [R`La suite $(I_n)$ est décroissante et minorée par $0$. D’après le théorème de convergence monotone, elle converge vers un réel $\ell\geqslant0$.`], g: [[2, 'Le théorème est cité avec ses hypothèses', 'hyp']] },
  { s: 'ipp', q: R`**4.** Avec une intégration par parties, montrer que, pour tout $n\in\mathbb N$, $I_{n+1}=(n+1)I_n-1$. En déduire $I_1$ et $I_2$.`, h: R`Pose $u(x)=x^{n+1}$ et $v'(x)=e^{1-x}$.`, c: [R`On pose $u(x)=x^{n+1}$ et $v'(x)=e^{1-x}$, donc $u'(x)=(n+1)x^n$ et $v(x)=-e^{1-x}$. $u$ et $v$ sont dérivables sur $[0\,;1]$, à dérivées continues.`, R`$I_{n+1}=\Big[-x^{n+1}e^{1-x}\Big]_0^1+(n+1)\displaystyle\int_0^1x^ne^{1-x}\,\mathrm dx=-1+(n+1)I_n$.`, R`$I_1=I_0-1=e-2$ et $I_2=2I_1-1=2e-5$.`], g: [[2, 'Les choix et hypothèses sont écrits', 'hyp'], [2, 'La relation est démontrée', 'cal'], [1, 'Les deux valeurs sont justes', 'cal']] },
  { s: 'suite', q: R`**5.** Montrer que, pour tout $n\in\mathbb N$, $\dfrac1{n+1}\leqslant I_n\leqslant\dfrac e{n+1}$, puis déterminer la limite de $(I_n)$.`, h: R`Encadre $e^{1-x}$ sur $[0\,;1]$.`, c: [R`Pour $x\in[0\,;1]$, $0\leqslant1-x\leqslant1$. L’exponentielle est croissante, donc $1\leqslant e^{1-x}\leqslant e$. Comme $x^n\geqslant0$, $x^n\leqslant x^ne^{1-x}\leqslant ex^n$.`, R`On intègre sur $[0\,;1]$, avec $\displaystyle\int_0^1x^n\,\mathrm dx=\dfrac1{n+1}$ : $\dfrac1{n+1}\leqslant I_n\leqslant\dfrac e{n+1}$.`, R`Les deux suites encadrantes tendent vers $0$. D’après le théorème des gendarmes, $\displaystyle\lim_{n\to+\infty}I_n=0$.`], g: [[2, 'L’encadrement de la fonction est justifié', 'rai'], [2, 'Il est intégré correctement', 'hyp'], [1, 'La limite est conclue avec le théorème', 'con']] },
  { s: 'calc', q: R`**6.** Compléter la ligne 4 pour que la fonction renvoie une valeur approchée de $I_n$.
` + '```\n1  def I(n):\n2      i = exp(1) - 1\n3      for k in range(n):\n4          i = ........\n5      return i\n```', h: 'Traduis la relation de la question 4.', c: [R`Avant le passage numéro $k$, la variable i contient $I_k$, pour $k$ allant de $0$ à $n-1$. La relation $I_{k+1}=(k+1)I_k-1$ donne la ligne :`, '```\n4          i = (k + 1)*i - 1\n```'], g: [[2, 'La relation est bien traduite', 'rai']] }] }
]
};
