// Maths expertes : complexes en géométrie et racines de l’unité
CH.x5 = {
slug: 'racines', court: 'les racines de l’unité', sur: 'sur les racines de l’unité', titre: 'Géométrie et racines de l’unité', debut: 'Commence les racines de l’unité', src: ['progc', 'nc4'], ess: 3,
note: 'Ce chapitre utilise la forme exponentielle. Fais un point dessus avant de commencer.',
act: { rn: 5 },
ACT: {
  nracines() {
    const n = act.rn, u = 85, P = Array.from({ length: n }, (_, k) => [165 + u * Math.cos(2 * Math.PI * k / n), 110 - u * Math.sin(2 * Math.PI * k / n)]);
    return `<h3>Les solutions de zⁿ = 1</h3>` + PLANZ(u, `<circle cx="165" cy="110" r="${u}" fill="none" stroke="var(--clair)" stroke-dasharray="5 4"/><path d="M${P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L')}Z" fill="var(--pale)" fill-opacity=".5" stroke="var(--bleu)" stroke-width="2.5"/>${P.map((p, k) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="6" fill="${k ? 'var(--bleu)' : 'var(--orange)'}"/>`).join('')}`, n + ' racines de l’unité sur le cercle') + `<label>n = <b>${n}</b><input type="range" data-i="rn" min="2" max="12" step="1" value="${n}"></label><p>${n} solutions, régulièrement réparties : l’angle entre deux voisines est 360° ÷ ${n} = <b>${nb(360 / n, 1)}°</b>.</p><p>En orange, 1 : il est toujours solution.</p>`;
  }
},
COMP: {
  quo: ['Module et argument de (c − a)/(b − a)', 1, 'Dessine les trois points, puis lis la longueur et l’angle sur la figure.'],
  ali: ['Alignement et parallélisme', 2, 'Écris la condition « ce quotient est un réel » avant de calculer.'],
  ort: ['Orthogonalité et triangles', 2, 'Écris la condition « ce quotient est un imaginaire pur » avant de calculer.'],
  enp: ['Ensembles de points', 2, 'Traduis chaque condition par une distance ou par un angle.'],
  rac: ['Racines n-ièmes de l’unité', 3, 'Refais la démonstration qui donne les n racines.'],
  pol: ['Polygones réguliers', 4, 'Place les racines cubiques et quatrièmes de l’unité, puis calcule les côtés.']
},
LECONS: [
{ t: 'Un quotient qui dit tout', min: 9, b: [
  ['th', 'Interprétation géométrique', R`Soit $A$, $B$ et $C$ trois points d’affixes $a$, $b$ et $c$, avec $A\neq B$ et $A\neq C$.
• $\left|\dfrac{c-a}{b-a}\right|=\dfrac{AC}{AB}$ ;
• $\arg\left(\dfrac{c-a}{b-a}\right)=\left(\overrightarrow{AB}\,;\overrightarrow{AC}\right)\ [2\pi]$.`],
  ['dem', 'Pour l’argument', [
    R`L’argument de l’affixe d’un vecteur non nul est son angle avec $\vec u$ : $\arg(c-a)=\left(\vec u\,;\overrightarrow{AC}\right)$ et $\arg(b-a)=\left(\vec u\,;\overrightarrow{AB}\right)$.`,
    R`$\arg\left(\dfrac{c-a}{b-a}\right)=\arg(c-a)-\arg(b-a)=\left(\vec u\,;\overrightarrow{AC}\right)-\left(\vec u\,;\overrightarrow{AB}\right)\ [2\pi]$.`,
    R`D’après la relation de Chasles pour les angles, c’est $\left(\overrightarrow{AB}\,;\overrightarrow{AC}\right)$. **Conclusion.** La formule est démontrée.`]],
  ['ex', R`$\dfrac{c-a}{b-a}=2\,\mathrm e^{\mathrm i\pi/3}$. Que sait-on du triangle $ABC$ ?`, [
    R`Le module est $2$, donc $AC=2AB$. Un argument est $\dfrac\pi3$, donc l’angle $\widehat{BAC}$ mesure $60°$.`,
    R`**Conclusion.** Comme $\cos60°=\dfrac12=\dfrac{AB}{AC}$, le triangle $ABC$ est rectangle en $B$.`]],
  ['piege', R`Au dénominateur $b-a$, au numérateur $c-a$ : on part de $\overrightarrow{AB}$ et on arrive à $\overrightarrow{AC}$. Inverser le quotient change le signe de l’angle.`]],
  k: { q: R`$\left|\dfrac{c-a}{b-a}\right|=1$. Que peut-on dire du triangle $ABC$ ?`, o: [R`Il est isocèle en $A$.`, R`Il est rectangle en $A$.`, R`Il est équilatéral.`], e: R`$AC=AB$. On ne sait rien de l’angle.` } },
{ t: 'Aligner, former un angle droit', min: 9, b: [
  ['th', 'Alignement et orthogonalité', R`Soit $A$, $B$ et $C$ trois points distincts d’affixes $a$, $b$ et $c$.
• $A$, $B$ et $C$ sont alignés si et seulement si $\dfrac{c-a}{b-a}$ est un **réel**.
• $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si $\dfrac{c-a}{b-a}$ est un **imaginaire pur**.`],
  ['meth', 'reconnaître un triangle', R`Calcule $q=\dfrac{c-a}{b-a}$ sous forme algébrique.
• $q=\mathrm i$ ou $q=-\mathrm i$ : rectangle et isocèle en $A$.
• $q=\mathrm e^{\mathrm i\pi/3}$ ou $q=\mathrm e^{-\mathrm i\pi/3}$ : équilatéral.
• $q$ réel : points alignés.`],
  ['ex', R`$A$, $B$ et $C$ ont pour affixes $a=2$, $b=3+\mathrm i$ et $c=1+\mathrm i$. Déterminer la nature de $ABC$.`, [
    R`$\dfrac{c-a}{b-a}=\dfrac{-1+\mathrm i}{1+\mathrm i}=\dfrac{(-1+\mathrm i)(1-\mathrm i)}{1^2+1^2}=\dfrac{2\mathrm i}2=\mathrm i$.`,
    R`$|\mathrm i|=1$, donc $AC=AB$. $\arg(\mathrm i)=\dfrac\pi2$, donc $\left(\overrightarrow{AB}\,;\overrightarrow{AC}\right)=\dfrac\pi2\ [2\pi]$.`,
    R`**Conclusion.** $ABC$ est rectangle et isocèle en $A$.`]],
  ['p', R`**Ensembles de points.** Pour $M$ distinct de $A$ et de $B$, « $\dfrac{z-a}{z-b}$ est un imaginaire pur » signifie que l’angle $\widehat{AMB}$ est droit : $M$ est sur le cercle de diamètre $[AB]$.`],
  ['piege', R`Un quotient réel donne l’alignement, **pas** l’égalité des longueurs. Précise aussi que les points sont distincts, sinon le dénominateur est nul.`]],
  k: { q: R`$\dfrac{c-a}{b-a}=-3$. Que peut-on conclure ?`, o: [R`$A$, $B$ et $C$ sont alignés.`, R`$(AB)$ et $(AC)$ sont perpendiculaires.`, R`$AC=-3AB$`], e: R`Le quotient est réel. De plus, $\overrightarrow{AC}=-3\overrightarrow{AB}$ : $A$ est entre $B$ et $C$.` } },
{ t: 'Les racines n-ièmes de l’unité', min: 11, b: [
  ['def', 'Racine n-ième de l’unité', R`Soit $n$ un entier naturel non nul. Une **racine $n$-ième de l’unité** est un complexe $z$ tel que $z^n=1$. On note $\mathbb U_n$ leur ensemble.`],
  ['th', 'Description', R`Il y a exactement $n$ racines $n$-ièmes de l’unité : les nombres $\omega_k=\mathrm e^{\frac{2\mathrm ik\pi}n}$, pour $k$ entier allant de $0$ à $n-1$.`],
  ['dem', 'Démonstration exigible', [
    R`Si $z^n=1$, alors $|z|^n=1$. Comme $|z|$ est un réel positif, $|z|=1$. On peut donc écrire $z=\mathrm e^{\mathrm i\theta}$, avec $\theta\in[0\,;2\pi[$.`,
    R`$z^n=1$ équivaut à $\mathrm e^{\mathrm in\theta}=1$, c’est-à-dire à $n\theta=2k\pi$ avec $k$ entier, soit $\theta=\dfrac{2k\pi}n$.`,
    R`$\theta\in[0\,;2\pi[$ équivaut à $0\leqslant k<n$ : $k$ prend les $n$ valeurs $0$, $1$, …, $n-1$.`,
    R`Ces $n$ arguments sont distincts dans $[0\,;2\pi[$, donc les $n$ nombres sont distincts. **Conclusion.** $\mathbb U_n$ a exactement $n$ éléments.`]],
  ['act', 'nracines'],
  ['tab', 'Cas à connaître', [[R`$\mathbb U_2$`, R`$1$ et $-1$`], [R`$\mathbb U_3$`, R`$1$, $\mathrm j=-\dfrac12+\mathrm i\dfrac{\sqrt3}2$ et $\overline{\mathrm j}$`], [R`$\mathbb U_4$`, R`$1$, $\mathrm i$, $-1$ et $-\mathrm i$`]]],
  ['piege', R`$z^n=1$ n’a pas pour seule solution $1$. Et on s’arrête à $k=n-1$, car $k=n$ redonne $1$.`]],
  k: { q: R`Combien l’équation $z^6=1$ a-t-elle de solutions dans $\mathbb C$ ?`, o: ['$6$', '$2$', '$1$'], e: R`Les images forment un hexagone régulier. Seules $1$ et $-1$ sont réelles.` } },
{ t: 'Des polygones réguliers', min: 9, b: [
  ['th', 'Images des racines', R`Pour $n\geqslant3$, les images des racines $n$-ièmes de l’unité sont les sommets d’un polygone régulier à $n$ côtés, inscrit dans le cercle de centre $O$ et de rayon $1$. L’un des sommets a pour affixe $1$.`],
  ['th', 'Somme des racines', R`Pour tout entier $n\geqslant2$, la somme des racines $n$-ièmes de l’unité est nulle.`],
  ['dem', 'Une somme géométrique', [
    R`On pose $\omega=\mathrm e^{2\mathrm i\pi/n}$. Les racines sont $1$, $\omega$, $\omega^2$, …, $\omega^{n-1}$.`,
    R`Comme $n\geqslant2$, $\omega\neq1$. Donc $1+\omega+\dots+\omega^{n-1}=\dfrac{1-\omega^n}{1-\omega}$.`,
    R`Or $\omega^n=1$. **Conclusion.** La somme est nulle.`]],
  ['ex', R`Calculer la longueur du côté du triangle équilatéral formé par les images de $\mathbb U_3$.`, [
    R`Un côté mesure $|\mathrm j-1|=\left|-\dfrac32+\mathrm i\dfrac{\sqrt3}2\right|=\sqrt{\dfrac94+\dfrac34}$.`,
    R`**Conclusion.** Le côté mesure $\sqrt3$.`]],
  ['p', R`**Résoudre $z^n=a^n$ avec $a\neq0$.** On divise par $a^n$ : $\left(\dfrac za\right)^n=1$. Les solutions sont $a\omega_k$. Par exemple, $z^3=8$ a pour solutions $2$, $2\mathrm j$ et $2\overline{\mathrm j}$.`],
  ['piege', R`La somme géométrique exige $\omega\neq1$. Écris-le : c’est l’hypothèse que le correcteur attend.`]],
  k: { q: R`Que vaut $1+\mathrm j+\mathrm j^2$ ?`, o: ['$0$', '$1$', '$3$'], e: R`C’est la somme des racines cubiques de l’unité, car $\mathrm j^2=\overline{\mathrm j}$.` } }
],
QUESTIONS: [
['quo','cou',R`Que représente $\arg\left(\dfrac{c-a}{b-a}\right)$ ?`,[R`L’angle $\left(\overrightarrow{AB}\,;\overrightarrow{AC}\right)$`,R`L’angle $\left(\overrightarrow{AC}\,;\overrightarrow{AB}\right)$`,R`L’angle $\left(\overrightarrow{BA}\,;\overrightarrow{BC}\right)$`,R`La longueur $BC$`],R`On va du vecteur du dénominateur à celui du numérateur.`],
['quo','cal',R`$\dfrac{c-a}{b-a}=\mathrm e^{\mathrm i\pi/3}$. Quelle est la nature de $ABC$ ?`,[R`Équilatéral`,R`Rectangle en $A$`,R`Isocèle en $B$ seulement`,R`Aplati`],R`$AB=AC$ et un angle de $60°$ entre ces côtés.`],
['quo','cal',R`$\dfrac{c-a}{b-a}=3\mathrm i$. Quelle égalité est vraie ?`,[R`$AC=3AB$`,R`$AB=3AC$`,R`$BC=3AB$`,R`$AC=AB$`],R`Le module de $3\mathrm i$ est $3$.`],
['ali','rai',R`À quelle condition trois points distincts $A$, $B$ et $C$ sont-ils alignés ?`,[R`$\dfrac{c-a}{b-a}$ est un réel.`,R`$\dfrac{c-a}{b-a}$ est un imaginaire pur.`,R`$\left|\dfrac{c-a}{b-a}\right|=1$`,R`$a+b+c=0$`],R`L’angle est alors nul ou plat.`],
['ali','cal',R`$a=1$, $b=2+\mathrm i$ et $c=5+4\mathrm i$. Que peut-on dire de $A$, $B$ et $C$ ?`,[R`Ils sont alignés.`,R`Ils forment un triangle rectangle en $A$.`,R`Ils forment un triangle isocèle en $A$.`,R`Ils forment un triangle équilatéral.`],R`$c-a=4+4\mathrm i=4(1+\mathrm i)=4(b-a)$.`],
['ali','rai',R`$\dfrac{d-c}{b-a}$ est un réel non nul, avec $A\neq B$. Que peut-on conclure ?`,[R`$(AB)$ et $(CD)$ sont parallèles.`,R`$(AB)$ et $(CD)$ sont perpendiculaires.`,R`$AB=CD$`,R`$A$, $B$, $C$ et $D$ sont alignés.`],R`$\overrightarrow{CD}=k\overrightarrow{AB}$, avec $k$ réel : les vecteurs sont colinéaires.`],
['ort','cal',R`$a=0$, $b=2+\mathrm i$ et $c=-1+2\mathrm i$. Quelle est la nature de $ABC$ ?`,[R`Rectangle et isocèle en $A$`,R`Équilatéral`,R`Rectangle en $B$`,R`Aplati`],R`$\dfrac cb=\mathrm i$, car $\mathrm i(2+\mathrm i)=2\mathrm i-1$.`],
['ort','rai',R`$\dfrac{c-a}{b-a}$ est un imaginaire pur non nul. Quelle est la conclusion ?`,[R`$ABC$ est rectangle en $A$.`,R`$ABC$ est rectangle en $B$.`,R`$ABC$ est isocèle en $A$.`,R`$A$ est le milieu de $[BC]$.`],R`Un argument vaut $\dfrac\pi2$ ou $-\dfrac\pi2$.`],
['ort','rai',R`On fait tourner $B$ d’un quart de tour direct autour de $A$. Quelle est l’affixe de l’image ?`,[R`$a+\mathrm i(b-a)$`,R`$\mathrm ib$`,R`$a-\mathrm i(b-a)$`,R`$\mathrm i(b-a)$`],R`$\dfrac{c-a}{b-a}=\mathrm i$, donc $c=a+\mathrm i(b-a)$.`],
['enp','rai',R`Quel est l’ensemble des points $M$ d’affixe $z$ tels que $\left|\dfrac{z-1}{z+1}\right|=1$ ?`,[R`L’axe des imaginaires`,R`Le cercle de centre $O$ et de rayon $1$`,R`L’axe des réels`,R`L’ensemble vide`],R`$|z-1|=|z+1|$ : c’est la médiatrice du segment joignant $1$ et $-1$.`],
['enp','rai',R`$M$ est distinct de $A$ et de $B$, et $\dfrac{z-a}{z-b}$ est un imaginaire pur. Où se trouve $M$ ?`,[R`Sur le cercle de diamètre $[AB]$`,R`Sur la droite $(AB)$`,R`Sur la médiatrice de $[AB]$`,R`Au milieu de $[AB]$`],R`L’angle $\widehat{AMB}$ est droit.`],
['enp','cal',R`Quel est l’ensemble des points d’affixe $z$ tels que $|z|=|z-4|$ ?`,[R`La droite d’équation $x=2$`,R`La droite d’équation $y=2$`,R`Le cercle de rayon $4$`,R`La droite d’équation $x=4$`],R`Médiatrice du segment joignant $O$ et le point d’affixe $4$.`],
['rac','cal',R`Quelles sont les racines quatrièmes de l’unité ?`,[R`$1$, $\mathrm i$, $-1$ et $-\mathrm i$`,R`$1$ et $-1$`,R`$1$, $2$, $3$ et $4$`,R`$1$, $\mathrm j$, $\mathrm j^2$ et $\mathrm j^3$`],R`$\mathrm e^{2\mathrm ik\pi/4}$ pour $k$ allant de $0$ à $3$.`],
['rac','rai',R`Pourquoi une racine $n$-ième de l’unité a-t-elle pour module $1$ ?`,[R`$|z|^n=1$ et $|z|$ est un réel positif.`,R`Parce que $z=1$.`,R`Parce que $n|z|=1$.`,R`Parce que $z$ est réel.`],R`Le seul réel positif dont la puissance $n$-ième vaut $1$ est $1$.`],
['rac','cal',R`Quel est l’argument, dans $[0\,;2\pi[$, de la racine $\omega_2$ pour $n=5$ ?`,[R`$\dfrac{4\pi}5$`,R`$\dfrac{2\pi}5$`,R`$\dfrac{2\pi}{10}$`,R`$\dfrac{5\pi}2$`],R`$\dfrac{2k\pi}n$ avec $k=2$ et $n=5$.`],
['rac','cal',R`Quelles sont les solutions de $z^3=27$ dans $\mathbb C$ ?`,[R`$3$, $3\mathrm j$ et $3\overline{\mathrm j}$`,R`$3$`,R`$3$, $-3$ et $3\mathrm i$`,R`$9$, $9\mathrm j$ et $9\overline{\mathrm j}$`],R`$\left(\dfrac z3\right)^3=1$.`],
['pol','cou',R`Que forment les images des racines sixièmes de l’unité ?`,[R`Un hexagone régulier`,R`Un triangle équilatéral`,R`Six points alignés`,R`Un carré`],R`Six points régulièrement répartis sur le cercle de rayon $1$.`],
['pol','rai',R`$\omega=\mathrm e^{2\mathrm i\pi/7}$. Que vaut $\omega+\omega^2+\dots+\omega^6$ ?`,['$-1$','$0$','$1$','$6$'],R`La somme des sept racines, $1$ compris, est nulle.`],
['pol','cal',R`Quel est le côté du carré formé par les images de $\mathbb U_4$ ?`,[R`$\sqrt2$`,'$1$','$2$',R`$\sqrt3$`],R`$|\mathrm i-1|=\sqrt2$.`]
],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Triangle, alignement, racines cubiques', min: 35, intro: R`Le plan est muni d’un repère orthonormé direct. $A$, $B$ et $C$ ont pour affixes $a=1+\mathrm i$, $b=3+2\mathrm i$ et $c=3\mathrm i$.`, q: [
  { s: 'quo', q: R`**1.** Calculer $\dfrac{c-a}{b-a}$ sous forme algébrique.`, h: R`Multiplie par le conjugué du dénominateur.`, c: [
    R`$c-a=-1+2\mathrm i$ et $b-a=2+\mathrm i\neq0$.`,
    R`$\dfrac{-1+2\mathrm i}{2+\mathrm i}=\dfrac{(-1+2\mathrm i)(2-\mathrm i)}{2^2+1^2}=\dfrac{-2+\mathrm i+4\mathrm i+2}5=\dfrac{5\mathrm i}5$. **Conclusion.** Le quotient est égal à $\mathrm i$.`], g: [[1, 'Les deux différences sont justes.', 'cal'], [3, 'Le quotient est mis sous forme algébrique.', 'cal']] },
  { s: 'ort', q: R`**2.** En déduire la nature du triangle $ABC$.`, h: R`Module et argument de $\mathrm i$.`, c: [
    R`$\left|\dfrac{c-a}{b-a}\right|=|\mathrm i|=1$, donc $AC=AB$.`,
    R`$\left(\overrightarrow{AB}\,;\overrightarrow{AC}\right)=\arg(\mathrm i)=\dfrac\pi2\ [2\pi]$. **Conclusion.** $ABC$ est rectangle et isocèle en $A$.`], g: [[1.5, 'Le module donne l’égalité des longueurs.', 'rai'], [1.5, 'L’argument donne l’angle droit en A.', 'rai']] },
  { s: 'ali', q: R`**3.** $E$ a pour affixe $e=7+4\mathrm i$. Les points $A$, $B$ et $E$ sont-ils alignés ?`, h: R`Calcule $\dfrac{e-a}{b-a}$.`, c: [
    R`$e-a=6+3\mathrm i=3(2+\mathrm i)=3(b-a)$, donc $\dfrac{e-a}{b-a}=3$.`, R`C’est un réel. **Conclusion.** $A$, $B$ et $E$ sont alignés.`], g: [[2, 'Le quotient vaut 3.', 'cal'], [1, 'J’ai dit pourquoi cela prouve l’alignement.', 'con']] },
  { s: 'enp', q: R`**4.** Déterminer l’ensemble des points $M$ d’affixe $z$ tels que $|z-1-\mathrm i|=|z-3-2\mathrm i|$.`, h: R`Reconnais $a$ et $b$.`, c: [
    R`L’égalité s’écrit $|z-a|=|z-b|$, c’est-à-dire $AM=BM$.`, R`**Conclusion.** L’ensemble est la médiatrice du segment $[AB]$.`], g: [[2, 'Les modules sont traduits en distances.', 'rai'], [1, 'La médiatrice de [AB] est nommée.', 'con']] },
  { s: 'rac', q: R`**5.** Résoudre $z^3=1$ dans $\mathbb C$, puis démontrer que les images des solutions forment un triangle équilatéral.`, h: R`Calcule les trois côtés.`, c: [
    R`Les solutions sont les racines cubiques de l’unité : $\mathrm e^{2\mathrm ik\pi/3}$ pour $k\in\{0\,;1\,;2\}$. Donc $S=\left\{1\,;-\dfrac12+\mathrm i\dfrac{\sqrt3}2\,;-\dfrac12-\mathrm i\dfrac{\sqrt3}2\right\}$.`,
    R`On note $\mathrm j$ la deuxième solution. La troisième est $\overline{\mathrm j}$. $|\mathrm j-1|=\sqrt{\dfrac94+\dfrac34}=\sqrt3$.`,
    R`$\left|\overline{\mathrm j}-1\right|=\left|\overline{\mathrm j-1}\right|=\sqrt3$ et $\left|\mathrm j-\overline{\mathrm j}\right|=\left|\mathrm i\sqrt3\right|=\sqrt3$. **Conclusion.** Les trois côtés mesurent $\sqrt3$ : le triangle est équilatéral.`], g: [[2, 'Les trois solutions sont données.', 'cou'], [3, 'Les trois longueurs sont calculées.', 'cal'], [2, 'Le triangle équilatéral est conclu.', 'con']] }] },
{ id: 'bac', niv: 'Type contrôle', t: 'Le pentagone régulier', min: 55, bac: 1, intro: R`On pose $\omega=\mathrm e^{2\mathrm i\pi/5}$, $\alpha=\omega+\omega^4$ et $\beta=\omega^2+\omega^3$. On note $A_k$ le point d’affixe $\omega^k$, pour $k$ allant de $0$ à $4$.`, q: [
  { s: 'pol', q: R`**1.** Démontrer que $1+\omega+\omega^2+\omega^3+\omega^4=0$.`, h: R`C’est une somme géométrique.`, c: [
    R`$\omega=\mathrm e^{2\mathrm i\pi/5}\neq1$, car $\dfrac{2\pi}5$ n’est pas un multiple de $2\pi$. Donc $1+\omega+\omega^2+\omega^3+\omega^4=\dfrac{1-\omega^5}{1-\omega}$.`,
    R`$\omega^5=\mathrm e^{2\mathrm i\pi}=1$. **Conclusion.** La somme est nulle.`], g: [[1, 'J’ai précisé que ω ≠ 1.', 'hyp'], [2, 'La formule et ω⁵ = 1 donnent le résultat.', 'rai']] },
  { s: 'rac', q: R`**2.** Calculer $\alpha+\beta$ et $\alpha\beta$.`, h: R`$\omega^5=1$, donc $\omega^6=\omega$ et $\omega^7=\omega^2$.`, c: [
    R`D’après 1., $\alpha+\beta=\omega+\omega^2+\omega^3+\omega^4=-1$.`,
    R`$\alpha\beta=(\omega+\omega^4)(\omega^2+\omega^3)=\omega^3+\omega^4+\omega^6+\omega^7$. Comme $\omega^5=1$, $\omega^6=\omega$ et $\omega^7=\omega^2$.`,
    R`Donc $\alpha\beta=\omega^3+\omega^4+\omega+\omega^2=-1$. **Conclusion.** $\alpha+\beta=-1$ et $\alpha\beta=-1$.`], g: [[1, 'La somme est déduite de la question 1.', 'rai'], [3, 'Les puissances sont réduites avec ω⁵ = 1.', 'cal']] },
  { s: 'rac', q: R`**3.** Démontrer que $\alpha=2\cos\dfrac{2\pi}5$.`, h: R`$\omega^4=\overline\omega$.`, c: [
    R`$\omega\times\omega^4=1$ et $|\omega|=1$, donc $\omega^4=\dfrac1\omega=\overline\omega$.`, R`$\alpha=\omega+\overline\omega=2\,\mathrm{Re}(\omega)$. **Conclusion.** $\alpha=2\cos\dfrac{2\pi}5$.`], g: [[1, 'ω⁴ est le conjugué de ω.', 'rai'], [1, 'La partie réelle donne le résultat.', 'con']] },
  { s: 'rac', q: R`**4.** En déduire la valeur exacte de $\cos\dfrac{2\pi}5$.`, h: R`$\alpha$ est solution de $x^2+x-1=0$.`, c: [
    R`$\alpha$ et $\beta$ ont pour somme $-1$ et pour produit $-1$ : ce sont les solutions de l’équation $x^2+x-1=0$.`,
    R`$\Delta=1+4=5>0$. Les solutions sont $\dfrac{-1-\sqrt5}2$ et $\dfrac{-1+\sqrt5}2$.`,
    R`$0<\dfrac{2\pi}5<\dfrac\pi2$, donc $\cos\dfrac{2\pi}5>0$ et $\alpha>0$. Donc $\alpha=\dfrac{\sqrt5-1}2$. **Conclusion.** $\cos\dfrac{2\pi}5=\dfrac{\sqrt5-1}4$.`], g: [[1.5, 'L’équation est justifiée par la somme et le produit.', 'rai'], [1, 'Les deux solutions sont justes.', 'cal'], [1.5, 'J’ai choisi la solution positive en le justifiant.', 'hyp']] },
  { s: 'pol', q: R`**5.** Démontrer que les cinq côtés du polygone $A_0A_1A_2A_3A_4$ ont la même longueur.`, h: R`Factorise $\omega^{k+1}-\omega^k$.`, c: [
    R`Pour tout entier $k$ allant de $0$ à $4$, la distance entre les points d’affixes $\omega^k$ et $\omega^{k+1}$ est $\left|\omega^{k+1}-\omega^k\right|=|\omega|^k\times|\omega-1|=|\omega-1|$, car $|\omega|=1$.`,
    R`Pour $k=4$, $\omega^5=1$ : on obtient bien le côté $[A_4A_0]$. **Conclusion.** Les cinq côtés mesurent $|\omega-1|$.`], g: [[2, 'La factorisation et le module sont utilisés.', 'rai'], [1, 'Le côté A₄A₀ n’est pas oublié.', 'con']] },
  { s: 'pol', q: R`**6.** Calculer la valeur exacte de la longueur $\ell$ d’un côté, puis une valeur approchée au centième.`, h: R`$|\omega-1|^2=(\omega-1)(\overline\omega-1)$.`, c: [
    R`$\ell^2=|\omega-1|^2=(\omega-1)(\overline\omega-1)=\omega\overline\omega-(\omega+\overline\omega)+1=2-\alpha$.`,
    R`Donc $\ell^2=2-\dfrac{\sqrt5-1}2=\dfrac{5-\sqrt5}2$. Une longueur est positive.`,
    R`**Conclusion.** $\ell=\sqrt{\dfrac{5-\sqrt5}2}\approx1{,}18$.`], g: [[2, 'ℓ² est calculé avec le conjugué.', 'rai'], [1, 'La valeur exacte est juste.', 'cal'], [1, 'La valeur approchée est 1,18.', 'con']] }] }
]
};
