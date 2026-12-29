// Maths expertes : complexes, point de vue géométrique
Object.assign(SRC, {
  progc: ['Programme officiel de maths expertes, partie « Nombres complexes »', PROGRAMMES.x.src],
  nc2: ['Yvan Monka, « Nombres complexes », chapitre 2', 'https://www.maths-et-tiques.fr/telech/20NC2.pdf'],
  nc3: ['Yvan Monka, « Nombres complexes », chapitre 3', 'https://www.maths-et-tiques.fr/telech/20NC3.pdf'],
  nc4: ['Yvan Monka, « Nombres complexes », chapitre 4', 'https://www.maths-et-tiques.fr/telech/20NC4.pdf'],
  npol: ['Yvan Monka, « Équations polynomiales »', 'https://www.maths-et-tiques.fr/telech/20Poly.pdf']
});
// repère du plan complexe : centre (165 ; 110), u pixels par unité
const PLANZ = (u, inner, etiq) => `<svg viewBox="0 0 330 220" role="img" aria-label="${etiq}">${[-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6].filter(k => Math.abs(k * u) < 160).map(k => `<path d="M${165 + k * u} 5V215" stroke="var(--pale)"/>${Math.abs(k * u) < 105 ? `<path d="M5 ${110 + k * u}H325" stroke="var(--pale)"/>` : ''}`).join('')}<path d="M5 110H325M165 5V215" stroke="var(--encre)"/>${inner}</svg>`;
CH.x2 = {
slug: 'affixes', court: 'la géométrie des complexes', sur: 'sur la géométrie des complexes', titre: 'Complexes et géométrie', debut: 'Commence le point de vue géométrique', src: ['progc', 'nc2'], ess: 3,
note: 'L’exponentielle complexe et les formules d’Euler et de Moivre viennent au chapitre suivant.',
act: { zr: 2, za: 60 },
ACT: {
  planz() {
    const r = act.zr, d = act.za, t = d * Math.PI / 180, u = 32, x = 165 + u * r * Math.cos(t), y = 110 - u * r * Math.sin(t); let s = ''; for (let i = 0; i <= Math.abs(d); i += 5) { const a = i * Math.sign(d) * Math.PI / 180; s += (i ? 'L' : 'M') + (165 + 22 * Math.cos(a)).toFixed(1) + ' ' + (110 - 22 * Math.sin(a)).toFixed(1); }
    return `<h3>Module et argument d’un point</h3>` + PLANZ(u, `<circle cx="165" cy="110" r="${u * r}" fill="none" stroke="var(--clair)" stroke-dasharray="5 4"/><path d="${s}" fill="none" stroke="var(--orange)" stroke-width="4"/><path d="M165 110L${x} ${y}" stroke="var(--bleu)" stroke-width="3"/><path d="M${x} ${y}V110M${x} ${y}H165" stroke="var(--encre)" stroke-dasharray="3 3"/><circle cx="${x}" cy="${y}" r="6" fill="var(--bleu)"/>`, 'Point de module ' + r + ' et d’argument ' + d + ' degrés') + `<label>Module <b>${nb(r, 1)}</b><input type="range" data-i="zr" min="0.5" max="3" step="0.5" value="${r}"></label><label>Argument <b>${d}°</b><input type="range" data-i="za" min="-180" max="180" step="15" value="${d}"></label><p>z ≈ <b>${nb(r * Math.cos(t), 2)} ${r * Math.sin(t) < -0.001 ? '−' : '+'} ${nb(Math.abs(r * Math.sin(t)), 2)} i</b></p><p>Le module est la distance à O. L’argument est l’angle depuis l’axe des réels.</p>`;
  }
},
COMP: {
  aff: ['Affixe d’un point, d’un vecteur', 1, 'Place quatre points, puis calcule l’affixe de chaque vecteur « arrivée moins départ ».'],
  mod: ['Module et distances', 2, 'Écris |z|² = z z̄ et retrouve le module d’un produit.'],
  arg: ['Arguments', 3, 'Calcule d’abord le cosinus et le sinus, puis cherche l’angle sur le cercle.'],
  tri: ['Forme trigonométrique', 3, 'Vérifie que le module est positif avant de lire l’argument.'],
  uni: ['Ensemble des complexes de module 1', 4, 'Démontre sans aide que U est stable par produit et par inverse.'],
  ens: ['Ensembles de points', 4, 'Traduis chaque module par une distance avant de conclure.']
},
LECONS: [
{ t: 'Un nombre, un point', min: 8, b: [
  ['p', R`Dans tout le chapitre, le plan est muni d’un repère orthonormé direct $(O\,;\vec u\,;\vec v)$.`],
  ['def', 'Affixe', R`Soit $a$ et $b$ deux réels. Le point $M(a\,;b)$ est l’**image** du nombre complexe $z=a+\mathrm ib$, et $z$ est l’**affixe** de $M$. De même, $z$ est l’affixe du vecteur de coordonnées $(a\,;b)$.`],
  ['th', 'Vecteurs et milieu', R`Soit $A$ et $B$ deux points d’affixes $a$ et $b$.
• Le vecteur $\overrightarrow{AB}$ a pour affixe $b-a$.
• Le milieu de $[AB]$ a pour affixe $\dfrac{a+b}2$.
• Deux vecteurs sont égaux si et seulement si leurs affixes sont égales.`],
  ['p', R`Les images de $z$ et de $\overline z$ sont symétriques par rapport à l’axe des réels. Les images de $z$ et de $-z$ sont symétriques par rapport à $O$.`],
  ['ex', R`$A$, $B$ et $C$ ont pour affixes $a=1+2\mathrm i$, $b=4+\mathrm i$ et $c=3-2\mathrm i$. Déterminer l’affixe $d$ du point $D$ tel que $ABCD$ soit un parallélogramme.`, [
    R`$ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AB}=\overrightarrow{DC}$, c’est-à-dire $b-a=c-d$.`,
    R`Donc $d=c-b+a=(3-2\mathrm i)-(4+\mathrm i)+(1+2\mathrm i)=-\mathrm i$.`,
    R`**Conclusion.** Le point $D$ a pour affixe $-\mathrm i$.`]],
  ['piege', R`Pour le vecteur $\overrightarrow{AB}$, on calcule $b-a$ : **arrivée moins départ**.`]],
  k: { q: R`$A$ a pour affixe $2+\mathrm i$ et $B$ a pour affixe $-1+3\mathrm i$. Quelle est l’affixe de $\overrightarrow{AB}$ ?`, o: [R`$-3+2\mathrm i$`, R`$3-2\mathrm i$`, R`$1+4\mathrm i$`], e: R`$b-a=(-1+3\mathrm i)-(2+\mathrm i)=-3+2\mathrm i$.` } },
{ t: 'Le module', min: 9, b: [
  ['def', 'Module', R`Soit $z=a+\mathrm ib$, avec $a$ et $b$ réels. Le **module** de $z$ est $|z|=\sqrt{a^2+b^2}$. Si $M$ a pour affixe $z$, alors $|z|=OM$.`],
  ['th', 'Distance', R`Si $A$ et $B$ ont pour affixes $a$ et $b$, alors $AB=|b-a|$.`],
  ['th', 'Propriétés du module', R`Pour tous nombres complexes $z$ et $z'$ et tout entier naturel $n$ :
• $|z|^2=z\overline z$ ;
• $|zz'|=|z|\,|z'|$ et $|z^n|=|z|^n$ ;
• si $z'\neq0$, $\left|\dfrac z{z'}\right|=\dfrac{|z|}{|z'|}$.`],
  ['dem', 'Module d’un produit', [
    R`Soit $z=a+\mathrm ib$, avec $a$ et $b$ réels. $z\overline z=(a+\mathrm ib)(a-\mathrm ib)=a^2+b^2=|z|^2$.`,
    R`Soit $z$ et $z'$ deux complexes. $|zz'|^2=zz'\,\overline{zz'}=zz'\,\overline z\,\overline{z'}=z\overline z\times z'\overline{z'}=\left(|z|\,|z'|\right)^2$.`,
    R`Les modules sont des réels positifs, et deux réels positifs de même carré sont égaux. **Conclusion.** $|zz'|=|z|\,|z'|$.`]],
  ['ex', R`Calculer $\left|(3-4\mathrm i)^3\right|$.`, [
    R`$|3-4\mathrm i|=\sqrt{3^2+(-4)^2}=\sqrt{25}=5$.`,
    R`**Conclusion.** $\left|(3-4\mathrm i)^3\right|=5^3=125$, sans développer.`]],
  ['piege', R`Le module d’une somme n’est pas la somme des modules : $|1+\mathrm i|=\sqrt2$, alors que $|1|+|\mathrm i|=2$. On a seulement $|z+z'|\leqslant|z|+|z'|$.`]],
  k: { q: R`Quel est le module de $-5+12\mathrm i$ ?`, o: ['$13$', '$7$', '$17$'], e: R`$\sqrt{25+144}=\sqrt{169}=13$. Un module est toujours un réel positif.` } },
{ t: 'Arguments et forme trigonométrique', min: 11, b: [
  ['def', 'Argument', R`Soit $z$ un complexe **non nul** d’image $M$. Un **argument** de $z$ est une mesure en radians de l’angle $\left(\vec u\,;\overrightarrow{OM}\right)$. Il est défini à $2\pi$ près : on écrit $\arg(z)=\theta\ [2\pi]$.`],
  ['act', 'planz'],
  ['th', 'Forme trigonométrique', R`Tout complexe non nul s’écrit $z=r(\cos\theta+\mathrm i\sin\theta)$, avec $r=|z|>0$ et $\theta=\arg(z)\ [2\pi]$.
Si $z=a+\mathrm ib$, alors $\cos\theta=\dfrac a{|z|}$ et $\sin\theta=\dfrac b{|z|}$.`],
  ['ex', R`Déterminer la forme trigonométrique de $z=-1+\mathrm i\sqrt3$.`, [
    R`$|z|=\sqrt{(-1)^2+\left(\sqrt3\right)^2}=\sqrt4=2$.`,
    R`Soit $\theta$ un argument de $z$. $\cos\theta=-\dfrac12$ et $\sin\theta=\dfrac{\sqrt3}2$, donc $\theta=\dfrac{2\pi}3\ [2\pi]$.`,
    R`**Conclusion.** $z=2\left(\cos\dfrac{2\pi}3+\mathrm i\sin\dfrac{2\pi}3\right)$.`]],
  ['piege', R`$0$ n’a pas d’argument. Et $-3(\cos\theta+\mathrm i\sin\theta)$ n’est pas une forme trigonométrique : le module doit être **positif**.`],
  ['p', R`**Cas à connaître.** $\arg(z)=0\ [\pi]$ si et seulement si $z$ est un réel non nul. $\arg(z)=\dfrac\pi2\ [\pi]$ si et seulement si $z$ est un imaginaire pur non nul.`]],
  k: { q: R`Quel est un argument de $-\mathrm i$ ?`, o: [R`$-\dfrac\pi2$`, R`$\pi$`, R`$\dfrac\pi2$`], e: R`L’image de $-\mathrm i$ est sur la partie négative de l’axe des imaginaires.` } },
{ t: 'Cercle unité et ensembles de points', min: 9, b: [
  ['def', 'L’ensemble 𝕌', R`On note $\mathbb U$ l’ensemble des nombres complexes de module $1$. Leurs images forment le cercle de centre $O$ et de rayon $1$.`],
  ['th', 'Stabilité', R`Si $z$ et $z'$ appartiennent à $\mathbb U$, alors $zz'$ et $\dfrac1z$ appartiennent à $\mathbb U$. De plus, $\dfrac1z=\overline z$.`],
  ['dem', 'Pourquoi ?', [
    R`Soit $z$ et $z'$ dans $\mathbb U$. $|zz'|=|z|\,|z'|=1\times1=1$, donc $zz'\in\mathbb U$.`,
    R`$|z|=1$, donc $z\neq0$ et $\left|\dfrac1z\right|=\dfrac1{|z|}=1$ : $\dfrac1z\in\mathbb U$.`,
    R`Enfin, $z\overline z=|z|^2=1$, donc $\dfrac1z=\overline z$.`]],
  ['meth', 'traduire un module en distance', R`Écris $|z-a|=AM$, où $A$ a pour affixe $a$ et $M$ pour affixe $z$.
• $|z-a|=r$ avec $r>0$ : cercle de centre $A$ et de rayon $r$.
• $|z-a|=|z-b|$ avec $a\neq b$ : médiatrice du segment $[AB]$.`],
  ['ex', R`Déterminer l’ensemble des points $M$ d’affixe $z$ tels que $|z+2-\mathrm i|=3$.`, [
    R`$z+2-\mathrm i=z-(-2+\mathrm i)$. Soit $A$ le point d’affixe $-2+\mathrm i$. L’égalité équivaut à $AM=3$.`,
    R`**Conclusion.** L’ensemble cherché est le cercle de centre $A(-2\,;1)$ et de rayon $3$.`]],
  ['piege', R`Dans $|z+2-\mathrm i|$, le centre n’a **pas** pour affixe $2-\mathrm i$. Fais d’abord apparaître $z-(\dots)$.`]],
  k: { q: R`Quel est l’ensemble des points d’affixe $z$ tels que $|z-1|=|z+1|$ ?`, o: [R`L’axe des imaginaires`, R`L’axe des réels`, R`Un cercle de centre $O$`], e: R`C’est la médiatrice du segment d’extrémités $1$ et $-1$.` } }
],
QUESTIONS: [
['aff','cal',R`$A$ et $B$ ont pour affixes $3-\mathrm i$ et $1+5\mathrm i$. Quelle est l’affixe du milieu de $[AB]$ ?`,[R`$2+2\mathrm i$`,R`$4+4\mathrm i$`,R`$-1+3\mathrm i$`,R`$1-3\mathrm i$`],R`$\dfrac{(3-\mathrm i)+(1+5\mathrm i)}2=\dfrac{4+4\mathrm i}2$.`],
['aff','rai',R`Comment passe-t-on de l’image de $z$ à celle de $\overline z$ ?`,[R`Par la symétrie d’axe des réels`,R`Par la symétrie d’axe des imaginaires`,R`Par la symétrie de centre $O$`,R`Par une rotation d’un quart de tour`],R`$a+\mathrm ib$ devient $a-\mathrm ib$ : seule l’ordonnée change de signe.`],
['aff','rai',R`Quelle égalité d’affixes traduit « $ABCD$ est un parallélogramme » ?`,[R`$b-a=c-d$`,R`$b-a=d-c$`,R`$a+b=c+d$`,R`$b-a=c-b$`],R`$\overrightarrow{AB}=\overrightarrow{DC}$. L’ordre des lettres compte.`],
['mod','cal',R`Quel est le module de $(1+\mathrm i)^6$ ?`,['$8$','$64$',R`$6\sqrt2$`,'$2$'],R`$|1+\mathrm i|=\sqrt2$ et $\left(\sqrt2\right)^6=2^3=8$.`],
['mod','cou',R`Pour tout complexe $z$, à quoi est égal $z\overline z$ ?`,[R`$|z|^2$`,R`$z^2$`,R`$|z|$`,R`$2|z|$`],R`$(a+\mathrm ib)(a-\mathrm ib)=a^2+b^2$.`],
['mod','cal',R`$A$ et $B$ ont pour affixes $2+3\mathrm i$ et $5-\mathrm i$. Que vaut $AB$ ?`,['$5$','$7$',R`$\sqrt7$`,'$25$'],R`$b-a=3-4\mathrm i$ et $|3-4\mathrm i|=5$.`],
['mod','rai',R`Quelle affirmation est toujours vraie ?`,[R`$|zz'|=|z|\,|z'|$`,R`$|z+z'|=|z|+|z'|$`,R`$|z-z'|=|z|-|z'|$`,R`$|-z|=-|z|$`],R`Le module respecte les produits et les quotients, pas les sommes.`],
['arg','cal',R`Quel est un argument de $-2$ ?`,[R`$\pi$`,'$0$',R`$-2$`,R`$\dfrac\pi2$`],R`L’image de $-2$ est sur la partie négative de l’axe des réels.`],
['arg','cal',R`Quel est un argument de $1-\mathrm i$ ?`,[R`$-\dfrac\pi4$`,R`$\dfrac\pi4$`,R`$\dfrac{3\pi}4$`,R`$-\dfrac{3\pi}4$`],R`$\cos\theta=\dfrac{\sqrt2}2$ et $\sin\theta=-\dfrac{\sqrt2}2$.`],
['arg','hyp',R`Pourquoi $0$ n’a-t-il pas d’argument ?`,[R`Le vecteur $\overrightarrow{OM}$ est nul : il ne fait pas d’angle.`,R`Son argument vaut $0$.`,R`Son module est négatif.`,R`$0$ n’est pas un complexe.`],R`Pense à préciser $z\neq0$ avant d’écrire $\arg(z)$.`],
['tri','not',R`Laquelle de ces écritures est une forme trigonométrique ?`,[R`$3\left(\cos\dfrac\pi5+\mathrm i\sin\dfrac\pi5\right)$`,R`$-3\left(\cos\dfrac\pi5+\mathrm i\sin\dfrac\pi5\right)$`,R`$3\left(\cos\dfrac\pi5-\mathrm i\sin\dfrac\pi5\right)$`,R`$3\left(\sin\dfrac\pi5+\mathrm i\cos\dfrac\pi5\right)$`],R`Il faut un réel strictement positif, puis $\cos\theta+\mathrm i\sin\theta$ avec le même angle.`],
['tri','cal',R`Quelle est la forme algébrique de $4\left(\cos\dfrac\pi6+\mathrm i\sin\dfrac\pi6\right)$ ?`,[R`$2\sqrt3+2\mathrm i$`,R`$2+2\mathrm i\sqrt3$`,R`$4\sqrt3+4\mathrm i$`,R`$2\sqrt3-2\mathrm i$`],R`$\cos\dfrac\pi6=\dfrac{\sqrt3}2$ et $\sin\dfrac\pi6=\dfrac12$.`],
['tri','cal',R`Quelle est la forme trigonométrique de $5\mathrm i$ ?`,[R`$5\left(\cos\dfrac\pi2+\mathrm i\sin\dfrac\pi2\right)$`,R`$5\left(\cos0+\mathrm i\sin0\right)$`,R`$\mathrm i\left(\cos5+\mathrm i\sin5\right)$`,R`$5\left(\cos\pi+\mathrm i\sin\pi\right)$`],R`Son module est $5$ et son image est sur l’axe des imaginaires, au-dessus de $O$.`],
['uni','rai',R`$z$ appartient à $\mathbb U$. À quoi est égal $\dfrac1z$ ?`,[R`$\overline z$`,R`$-z$`,R`$z$`,'$1$'],R`$z\overline z=|z|^2=1$.`],
['uni','cal',R`Lequel de ces nombres appartient à $\mathbb U$ ?`,[R`$\dfrac{3+4\mathrm i}5$`,R`$1+\mathrm i$`,R`$\dfrac{1+\mathrm i}2$`,R`$2\mathrm i$`],R`$\dfrac{|3+4\mathrm i|}5=\dfrac55=1$.`],
['uni','rai',R`$z\in\mathbb U$. Que peut-on dire de $z^{10}$ ?`,[R`Il appartient à $\mathbb U$.`,R`Il vaut $1$.`,R`Son module est $10$.`,R`C’est un réel.`],R`$|z^{10}|=|z|^{10}=1^{10}=1$.`],
['ens','rai',R`Quel est l’ensemble des points d’affixe $z$ tels que $|z-3\mathrm i|=2$ ?`,[R`Le cercle de centre d’affixe $3\mathrm i$ et de rayon $2$`,R`Le cercle de centre d’affixe $-3\mathrm i$ et de rayon $2$`,R`Le disque de centre $O$ et de rayon $2$`,R`La droite d’équation $y=3$`],R`$|z-3\mathrm i|$ est la distance du point $M$ au point d’affixe $3\mathrm i$.`],
['ens','cal',R`$|z+1+\mathrm i|=4$ est l’équation d’un cercle. Quelle est l’affixe de son centre ?`,[R`$-1-\mathrm i$`,R`$1+\mathrm i$`,R`$1-\mathrm i$`,'$4$'],R`$z+1+\mathrm i=z-(-1-\mathrm i)$.`],
['ens','rai',R`$|z-2|=|z-2\mathrm i|$. Quelle droite obtient-on ?`,[R`La droite d’équation $y=x$`,R`La droite d’équation $y=-x$`,R`La droite d’équation $x=1$`,R`L’axe des réels`],R`C’est la médiatrice du segment joignant $(2\,;0)$ et $(0\,;2)$. $O$ et $(1\,;1)$ en font partie.`]
],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Un triangle et une forme trigonométrique', min: 30, intro: R`Le plan est muni d’un repère orthonormé direct. $A$, $B$ et $C$ ont pour affixes $a=1+\mathrm i$, $b=4+2\mathrm i$ et $c=4\mathrm i$.`, q: [
  { s: 'mod', q: R`**1.** Démontrer que le triangle $ABC$ est rectangle et isocèle en $A$.`, h: R`Calcule $AB$, $AC$ et $BC$ avec des modules.`, c: [
    R`$AB=|b-a|=|3+\mathrm i|=\sqrt{9+1}=\sqrt{10}$ et $AC=|c-a|=|-1+3\mathrm i|=\sqrt{1+9}=\sqrt{10}$. Donc $AB=AC$.`,
    R`$BC=|c-b|=|-4+2\mathrm i|=\sqrt{16+4}=\sqrt{20}$. Donc $AB^2+AC^2=10+10=20=BC^2$.`,
    R`D’après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $A$. **Conclusion.** Le triangle $ABC$ est rectangle et isocèle en $A$.`], g: [[3, 'Les trois longueurs sont calculées avec des modules.', 'cal'], [2, 'La réciproque du théorème de Pythagore est citée.', 'hyp'], [1, 'Les deux propriétés sont dans la conclusion.', 'con']] },
  { s: 'aff', q: R`**2.** Déterminer l’affixe $d$ du point $D$ tel que $ABDC$ soit un parallélogramme. Quelle est alors la nature de $ABDC$ ?`, h: R`$\overrightarrow{AB}=\overrightarrow{CD}$.`, c: [
    R`$ABDC$ est un parallélogramme si et seulement si $\overrightarrow{AB}=\overrightarrow{CD}$, soit $b-a=d-c$, donc $d=b-a+c=3+\mathrm i+4\mathrm i=3+5\mathrm i$.`,
    R`C’est un parallélogramme qui a un angle droit en $A$ et deux côtés consécutifs égaux, $AB=AC$.`,
    R`**Conclusion.** $d=3+5\mathrm i$ et $ABDC$ est un carré.`], g: [[2, 'L’égalité de vecteurs est dans le bon ordre.', 'rai'], [1, 'd = 3 + 5i.', 'cal'], [1, 'Le carré est justifié.', 'con']] },
  { s: 'tri', q: R`**3.** Déterminer la forme trigonométrique de $z=-\sqrt3+\mathrm i$.`, h: R`Calcule le module, puis $\cos\theta$ et $\sin\theta$.`, c: [
    R`$|z|=\sqrt{\left(-\sqrt3\right)^2+1^2}=\sqrt4=2$.`,
    R`$z\neq0$. Soit $\theta$ un argument de $z$. $\cos\theta=-\dfrac{\sqrt3}2$ et $\sin\theta=\dfrac12$, donc $\theta=\dfrac{5\pi}6\ [2\pi]$.`,
    R`**Conclusion.** $z=2\left(\cos\dfrac{5\pi}6+\mathrm i\sin\dfrac{5\pi}6\right)$.`], g: [[2, 'Le module vaut 2.', 'cal'], [3, 'Le cosinus ET le sinus servent à trouver l’argument.', 'rai'], [1, 'La forme trigonométrique est écrite.', 'con']] },
  { s: 'ens', q: R`**4.** Déterminer l’ensemble $\Gamma$ des points $M$ d’affixe $z$ tels que $|z-1-\mathrm i|=\sqrt{10}$. Les points $B$ et $C$ appartiennent-ils à $\Gamma$ ?`, h: R`$z-1-\mathrm i=z-a$.`, c: [
    R`$z-1-\mathrm i=z-a$, donc l’égalité équivaut à $AM=\sqrt{10}$. $\Gamma$ est le cercle de centre $A$ et de rayon $\sqrt{10}$.`,
    R`D’après 1., $AB=AC=\sqrt{10}$. **Conclusion.** $B$ et $C$ appartiennent à $\Gamma$.`], g: [[2, 'Le module est traduit par la distance AM.', 'rai'], [1, 'Le centre et le rayon sont donnés.', 'con'], [1, 'B et C sont justifiés par la question 1.', 'rai']] }] },
{ id: 'bac', niv: 'Type contrôle', t: 'Une spirale de triangles', min: 50, bac: 1, intro: R`Le plan est muni d’un repère orthonormé direct $(O\,;\vec u\,;\vec v)$. On définit la suite de nombres complexes $(z_n)$ par $z_0=8$ et, pour tout entier naturel $n$, $z_{n+1}=\dfrac{1+\mathrm i}2z_n$. On note $A_n$ le point d’affixe $z_n$ et $r_n=|z_n|$.`, q: [
  { s: 'tri', q: R`**1.** Déterminer la forme trigonométrique de $\dfrac{1+\mathrm i}2$.`, h: R`Commence par son module.`, c: [
    R`$\left|\dfrac{1+\mathrm i}2\right|=\dfrac{\sqrt{1^2+1^2}}2=\dfrac{\sqrt2}2$.`,
    R`Soit $\theta$ un argument de ce nombre non nul. $\cos\theta=\dfrac{1/2}{\sqrt2/2}=\dfrac{\sqrt2}2$ et $\sin\theta=\dfrac{\sqrt2}2$, donc $\theta=\dfrac\pi4\ [2\pi]$.`,
    R`**Conclusion.** $\dfrac{1+\mathrm i}2=\dfrac{\sqrt2}2\left(\cos\dfrac\pi4+\mathrm i\sin\dfrac\pi4\right)$.`], g: [[1, 'Le module vaut √2/2.', 'cal'], [1.5, 'L’argument est justifié par cosinus et sinus.', 'rai'], [0.5, 'La forme trigonométrique est écrite.', 'con']] },
  { s: 'aff', q: R`**2.** Calculer $z_1$, $z_2$ et $z_3$ sous forme algébrique, puis placer $A_0$, $A_1$, $A_2$ et $A_3$.`, h: R`$(1+\mathrm i)^2=2\mathrm i$.`, c: [
    R`$z_1=\dfrac{1+\mathrm i}2\times8=4+4\mathrm i$.`,
    R`$z_2=\dfrac{1+\mathrm i}2\times4(1+\mathrm i)=2(1+\mathrm i)^2=4\mathrm i$.`,
    R`$z_3=\dfrac{1+\mathrm i}2\times4\mathrm i=2\mathrm i-2$. **Conclusion.** Les points ont pour coordonnées $(8\,;0)$, $(4\,;4)$, $(0\,;4)$ et $(-2\,;2)$.`], g: [[2, 'Les trois affixes sont justes.', 'cal'], [1, 'Les points sont bien placés.', 'cou']] },
  { s: 'mod', q: R`**3.** Démontrer que la suite $(r_n)$ est géométrique, exprimer $r_n$ en fonction de $n$, puis déterminer sa limite. Interpréter.`, h: R`Le module d’un produit est le produit des modules.`, c: [
    R`Soit $n$ un entier naturel. $r_{n+1}=\left|\dfrac{1+\mathrm i}2z_n\right|=\left|\dfrac{1+\mathrm i}2\right|\times|z_n|=\dfrac{\sqrt2}2r_n$.`,
    R`La suite $(r_n)$ est donc géométrique de raison $\dfrac{\sqrt2}2$ et de premier terme $r_0=|8|=8$. Pour tout entier naturel $n$, $r_n=8\left(\dfrac{\sqrt2}2\right)^n$.`,
    R`Comme $-1<\dfrac{\sqrt2}2<1$, $\displaystyle\lim_{n\to+\infty}\left(\dfrac{\sqrt2}2\right)^n=0$, donc $\displaystyle\lim_{n\to+\infty}r_n=0$. **Conclusion.** $OA_n=r_n$ : les points $A_n$ se rapprochent de $O$ autant que l’on veut.`], g: [[2, 'Le module d’un produit est utilisé.', 'rai'], [1, 'La raison et le premier terme donnent rₙ.', 'cal'], [1, 'La limite est justifiée par −1 < q < 1.', 'hyp'], [1, 'La limite est interprétée par la distance OAₙ.', 'con']] },
  { s: 'mod', q: R`**4.** Démontrer que, pour tout entier naturel $n$, le triangle $OA_nA_{n+1}$ est rectangle et isocèle en $A_{n+1}$.`, h: R`Factorise $z_{n+1}-z_n$ par $z_n$.`, c: [
    R`Soit $n$ un entier naturel. $z_{n+1}-z_n=\left(\dfrac{1+\mathrm i}2-1\right)z_n=\dfrac{-1+\mathrm i}2z_n$.`,
    R`Donc $A_nA_{n+1}=\left|\dfrac{-1+\mathrm i}2\right|\times|z_n|=\dfrac{\sqrt2}2r_n=r_{n+1}=OA_{n+1}$ : le triangle est isocèle en $A_{n+1}$.`,
    R`De plus, $OA_{n+1}^2+A_nA_{n+1}^2=\dfrac12r_n^2+\dfrac12r_n^2=r_n^2=OA_n^2$. D’après la réciproque du théorème de Pythagore, le triangle est rectangle en $A_{n+1}$. **Conclusion.** $OA_nA_{n+1}$ est rectangle et isocèle en $A_{n+1}$.`], g: [[2, 'zₙ₊₁ − zₙ est factorisé.', 'cal'], [1.5, 'Le triangle est isocèle.', 'rai'], [1.5, 'La réciproque de Pythagore est citée et vérifiée.', 'hyp']] },
  { s: 'mod', q: R`**5.** Pour tout entier $n\geqslant1$, on note $L_n=A_0A_1+A_1A_2+\dots+A_{n-1}A_n$. Déterminer la limite de la suite $(L_n)$.`, h: R`$A_kA_{k+1}=r_{k+1}$ : c’est une somme de termes d’une suite géométrique.`, c: [
    R`Soit $n\geqslant1$ et $q=\dfrac{\sqrt2}2$. D’après 4., $L_n=r_1+r_2+\dots+r_n$. C’est la somme de $n$ termes d’une suite géométrique de raison $q\neq1$ et de premier terme $r_1=8q$ : $L_n=8q\,\dfrac{1-q^n}{1-q}$.`,
    R`$\displaystyle\lim_{n\to+\infty}q^n=0$, donc $\displaystyle\lim_{n\to+\infty}L_n=\dfrac{8q}{1-q}=\dfrac{8\sqrt2}{2-\sqrt2}=\dfrac{8\sqrt2\left(2+\sqrt2\right)}2$.`,
    R`**Conclusion.** La limite de $(L_n)$ est $8+8\sqrt2$. La ligne brisée a une infinité de côtés, mais une longueur qui reste inférieure à $19{,}4$.`], g: [[2, 'Lₙ est écrit comme une somme géométrique.', 'rai'], [1, 'La formule de la somme est juste.', 'cal'], [1, 'La limite est simplifiée et conclue.', 'con']] }] }
]
};
