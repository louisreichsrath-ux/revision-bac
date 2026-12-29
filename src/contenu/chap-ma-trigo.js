SRC.progtr = ['Programme officiel de terminale, partie « Fonctions sinus et cosinus »', PROGRAMMES.m.src];
CH.m10 = {
slug: 'trigo', court: 'les fonctions sinus et cosinus', sur: 'sur les fonctions sinus et cosinus', debut: 'Commence les fonctions sinus et cosinus', src: ['progtr'], ess: 3,
note: 'Exemples et exercices rédigés pour l’appli. Les angles sont en radians.',
act: { an: 60 },
ACT: {
  cercle() {
    const d = act.an, r = d * Math.PI / 180, cx = 85, cy = 95, R = 70, X = v => 175 + v / 360 * 145; let s = '', c = ''; for (let i = 0; i <= 360; i += 6) { const a = i * Math.PI / 180; s += (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + (cy - 60 * Math.sin(a)).toFixed(1); c += (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + (cy - 60 * Math.cos(a)).toFixed(1); }
    const f = { 0: '0', 30: 'π/6', 45: 'π/4', 60: 'π/3', 90: 'π/2', 120: '2π/3', 135: '3π/4', 150: '5π/6', 180: 'π', 270: '3π/2', 360: '2π' };
    return `<h3>Du cercle aux courbes</h3><svg viewBox="0 0 330 190" role="img" aria-label="Point du cercle trigonométrique et courbes du sinus et du cosinus"><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--encre)"/><path d="M8 ${cy}H162M${cx} 18V172M${X(0)} ${cy}H${X(360)}" stroke="var(--clair)"/><path d="M${cx} ${cy}L${cx + R * Math.cos(r)} ${cy - R * Math.sin(r)}" stroke="var(--encre)" stroke-width="2"/><path d="M${cx} ${cy}H${cx + R * Math.cos(r)}" stroke="var(--bleu)" stroke-width="5"/><path d="M${cx + R * Math.cos(r)} ${cy}V${cy - R * Math.sin(r)}" stroke="var(--orange)" stroke-width="5"/><path d="${s}" fill="none" stroke="var(--orange)" stroke-width="2.5"/><path d="${c}" fill="none" stroke="var(--bleu)" stroke-width="2.5"/><circle cx="${X(d)}" cy="${cy - 60 * Math.sin(r)}" r="5" fill="var(--orange)"/><circle cx="${X(d)}" cy="${cy - 60 * Math.cos(r)}" r="5" fill="var(--bleu)"/></svg><label>x = <b>${f[d] || nb(r, 2)}</b><input type="range" data-i="an" min="0" max="360" step="15" value="${d}"></label><p>En bleu, cos x ≈ <b>${nb(Math.cos(r), 2)}</b>. En orange, sin x ≈ <b>${nb(Math.sin(r), 2)}</b>.</p>`;
  }
},
COMP: {
  val: ['Cercle trigonométrique et valeurs', 1, 'Retrouve le tableau des valeurs de 0 à π/2 sans modèle.'],
  par: ['Parité, périodicité et courbes', 2, 'Trace les deux courbes sur [−π ; π] et repère leurs symétries.'],
  der: ['Dérivées', 2, 'Dérive cos(3x), sin²x et x cos x.'],
  equ: ['Équations et inéquations', 3, 'Résous cos x = a sur le cercle, puis lis l’intervalle demandé.'],
  etu: ['Étude d’une fonction, optimum', 4, 'Écris les étapes : ensemble d’étude, dérivée, signe, tableau, conclusion.']
},
LECONS: [
{ t: 'Le cercle trigonométrique', min: 8, b: [
  ['p', R`Le cercle trigonométrique a pour centre l’origine d’un repère orthonormé et pour rayon $1$. On y enroule la droite des réels, dans le sens contraire des aiguilles d’une montre.`],
  ['def', 'Cosinus et sinus', R`Pour tout réel $x$, le point du cercle associé à $x$ a pour coordonnées $(\cos x\,;\sin x)$.`],
  ['tab', 'Valeurs à connaître', [[R`$0$`, R`$\cos=1$ ; $\sin=0$`], [R`$\dfrac\pi6$`, R`$\cos=\dfrac{\sqrt3}2$ ; $\sin=\dfrac12$`], [R`$\dfrac\pi4$`, R`$\cos=\sin=\dfrac{\sqrt2}2$`], [R`$\dfrac\pi3$`, R`$\cos=\dfrac12$ ; $\sin=\dfrac{\sqrt3}2$`], [R`$\dfrac\pi2$`, R`$\cos=0$ ; $\sin=1$`]]],
  ['th', 'Relations de base', R`Pour tout réel $x$ : $\cos^2x+\sin^2x=1$, $-1\leqslant\cos x\leqslant1$ et $-1\leqslant\sin x\leqslant1$.`],
  ['act', 'cercle'],
  ['ex', R`Calculer $\cos\dfrac{2\pi}3$ et $\sin\dfrac{2\pi}3$.`, [R`$\dfrac{2\pi}3=\pi-\dfrac\pi3$ : son point est le symétrique de celui de $\dfrac\pi3$ par rapport à l’axe des ordonnées.`, R`Donc $\cos\dfrac{2\pi}3=-\dfrac12$ et $\sin\dfrac{2\pi}3=\dfrac{\sqrt3}2$.`]],
  ['piege', 'Règle la calculatrice en radians avant tout calcul d’analyse.']],
  k: { q: R`Que vaut $\sin\dfrac\pi6$ ?`, o: [R`$\dfrac12$`, R`$\dfrac{\sqrt3}2$`, R`$\dfrac{\sqrt2}2$`], e: R`$\dfrac\pi6$ est un petit angle : son sinus est le plus petit des trois.` } },
{ t: 'Courbes et dérivées', min: 9, b: [
  ['th', 'Périodicité et parité', R`Pour tout réel $x$ :
$\cos(x+2\pi)=\cos x$ et $\sin(x+2\pi)=\sin x$ : les deux fonctions sont **$2\pi$-périodiques** ;
$\cos(-x)=\cos x$ : la fonction cosinus est **paire**, sa courbe est symétrique par rapport à l’axe des ordonnées ;
$\sin(-x)=-\sin x$ : la fonction sinus est **impaire**, sa courbe est symétrique par rapport à l’origine.`],
  ['th', 'Dérivées', R`Les fonctions sinus et cosinus sont dérivables sur $\mathbb R$ : $\sin'=\cos$ et $\cos'=-\sin$.
Si $u$ est dérivable sur un intervalle : $(\sin u)'=u'\cos u$ et $(\cos u)'=-u'\sin u$.`],
  ['tab', 'Variations sur [0 ; π]', [['Cosinus', R`Strictement décroissante, de $1$ à $-1$`], ['Sinus', R`Croissante sur $\left[0\,;\dfrac\pi2\right]$, décroissante sur $\left[\dfrac\pi2\,;\pi\right]$, maximum $1$`]]],
  ['ex', R`Soit $f:x\mapsto\cos(2x)+1$. Montrer que $f$ est paire et $\pi$-périodique, puis calculer sa dérivée.`, [R`$f$ est définie sur $\mathbb R$, symétrique par rapport à $0$. Pour tout réel $x$, $f(-x)=\cos(-2x)+1=\cos(2x)+1=f(x)$ : $f$ est paire.`, R`Pour tout réel $x$, $f(x+\pi)=\cos(2x+2\pi)+1=f(x)$ : $f$ est $\pi$-périodique.`, R`$f$ est dérivable sur $\mathbb R$ et $f'(x)=-2\sin(2x)$.`]],
  ['piege', R`Le signe moins est dans la dérivée du **cosinus** : $\cos'=-\sin$.`]],
  k: { q: R`Quelle est la dérivée de $x\mapsto\sin(3x)$ ?`, o: [R`$x\mapsto3\cos(3x)$`, R`$x\mapsto\cos(3x)$`, R`$x\mapsto-3\cos(3x)$`], e: R`$(\sin u)'=u'\cos u$, avec $u(x)=3x$.` } },
{ t: 'Équations et inéquations', min: 10, b: [
  ['meth', R`résoudre cos x = a ou cos x ⩽ a`, R`1. Trace le cercle et la droite **verticale** d’abscisse $a$ (horizontale d’ordonnée $a$ pour un sinus).
2. Repère les points du cercle qui conviennent.
3. Lis les réels correspondants dans l’intervalle demandé, dans l’ordre.`],
  ['ex', R`Résoudre $\cos x=\dfrac12$, puis $\cos x\leqslant\dfrac12$, dans $[-\pi\,;\pi]$.`, [R`$\cos\dfrac\pi3=\dfrac12$. Sur le cercle, les points d’abscisse $\dfrac12$ correspondent à $\dfrac\pi3$ et $-\dfrac\pi3$ : $S=\left\{-\dfrac\pi3\,;\dfrac\pi3\right\}$.`, R`$\cos x\leqslant\dfrac12$ correspond aux points à gauche de la droite verticale : $S=\left[-\pi\,;-\dfrac\pi3\right]\cup\left[\dfrac\pi3\,;\pi\right]$.`]],
  ['ex', R`Résoudre $\sin x=\dfrac{\sqrt2}2$ dans $[-\pi\,;\pi]$.`, [R`$\sin\dfrac\pi4=\dfrac{\sqrt2}2$. L’autre point de même ordonnée correspond à $\pi-\dfrac\pi4=\dfrac{3\pi}4$.`, R`$S=\left\{\dfrac\pi4\,;\dfrac{3\pi}4\right\}$.`]],
  ['tab', 'Les deux solutions', [[R`$\cos x=\cos a$`, R`$x=a$ ou $x=-a$, à $2\pi$ près`], [R`$\sin x=\sin a$`, R`$x=a$ ou $x=\pi-a$, à $2\pi$ près`]]],
  ['piege', R`La calculatrice ne donne qu’une solution. Et si $|a|>1$, l’équation $\cos x=a$ n’en a aucune.`]],
  k: { q: R`Combien de solutions a $\sin x=0{,}3$ dans $[0\,;\pi]$ ?`, o: ['Deux', 'Une', 'Aucune'], e: R`Si $a$ est l’une d’elles, $\pi-a$ est l’autre.` } },
{ t: 'Étudier une fonction, trouver un optimum', min: 10, b: [
  ['meth', 'étudier une fonction trigonométrique', '1. Utilise la période et la parité pour réduire l’intervalle d’étude.\n2. Dérive et **factorise**.\n3. Étudie le signe sur l’intervalle, avec le cercle.\n4. Dresse le tableau, puis conclus.'],
  ['ex', R`Étudier les variations de $f:x\mapsto x+2\cos x$ sur $[0\,;\pi]$.`, [R`$f$ est dérivable sur $[0\,;\pi]$ et $f'(x)=1-2\sin x$.`, R`$f'(x)\geqslant0\iff\sin x\leqslant\dfrac12$. Dans $[0\,;\pi]$, cela donne $x\in\left[0\,;\dfrac\pi6\right]\cup\left[\dfrac{5\pi}6\,;\pi\right]$.`, R`$f$ est croissante sur $\left[0\,;\dfrac\pi6\right]$, décroissante sur $\left[\dfrac\pi6\,;\dfrac{5\pi}6\right]$ et croissante sur $\left[\dfrac{5\pi}6\,;\pi\right]$.`, R`$f(0)=2$, $f\left(\dfrac\pi6\right)=\dfrac\pi6+\sqrt3$, $f\left(\dfrac{5\pi}6\right)=\dfrac{5\pi}6-\sqrt3$ et $f(\pi)=\pi-2$.`]],
  ['p', R`**Limites.** Les fonctions sinus et cosinus n’ont pas de limite en $+\infty$. Pour $\dfrac{\cos x}x$, on encadre : pour $x>0$, $-\dfrac1x\leqslant\dfrac{\cos x}x\leqslant\dfrac1x$, donc la limite est $0$ d’après le théorème des gendarmes.`],
  ['piege', 'Une dérivée qui s’annule sans changer de signe ne donne pas d’extremum : regarde le tableau.']],
  k: { q: R`Quelle est la limite de $\dfrac{\sin x}x$ en $+\infty$ ?`, o: ['0', '1', 'Elle n’existe pas'], e: R`$\sin x$ reste entre $-1$ et $1$ : on encadre et on conclut avec les gendarmes.` } }
],
QUESTIONS: [
  ['val', 'cal', R`Que vaut $\cos\dfrac{5\pi}6$ ?`, [R`$-\dfrac{\sqrt3}2$`, R`$\dfrac{\sqrt3}2$`, R`$-\dfrac12$`, R`$\dfrac12$`], R`$\dfrac{5\pi}6=\pi-\dfrac\pi6$ : le cosinus change de signe.`],
  ['val', 'cal', R`$\cos x=\dfrac35$ et $x\in\left[0\,;\dfrac\pi2\right]$. Que vaut $\sin x$ ?`, [R`$\dfrac45$`, R`$-\dfrac45$`, R`$\dfrac25$`, R`$\dfrac{16}{25}$`], R`$\sin^2x=1-\dfrac9{25}=\dfrac{16}{25}$ et $\sin x\geqslant0$ sur cet intervalle.`],
  ['val', 'cou', R`Combien de radians font $60°$ ?`, [R`$\dfrac\pi3$`, R`$\dfrac\pi6$`, R`$\dfrac\pi4$`, R`$60\pi$`], R`$180°$ correspondent à $\pi$ radians.`],
  ['par', 'cou', 'La fonction sinus est…', ['impaire', 'paire', 'ni paire ni impaire', 'croissante sur ℝ'], R`$\sin(-x)=-\sin x$ : sa courbe est symétrique par rapport à l’origine.`],
  ['par', 'cal', R`Quelle période a la fonction $x\mapsto\cos(4x)$ ?`, [R`$\dfrac\pi2$`, R`$2\pi$`, R`$8\pi$, la plus petite`, R`$4$`], R`$\cos\left(4\left(x+\dfrac\pi2\right)\right)=\cos(4x+2\pi)=\cos(4x)$.`],
  ['par', 'rai', R`$f$ est paire et $2\pi$-périodique. Sur quel intervalle suffit-il de l’étudier ?`, [R`$[0\,;\pi]$`, R`$[0\,;2\pi]$, au minimum`, R`$\left[0\,;\dfrac\pi2\right]$`, R`$\mathbb R$`], R`La période donne $[-\pi\,;\pi]$, puis la parité donne $[0\,;\pi]$.`],
  ['der', 'cou', 'Quelle est la dérivée de la fonction cosinus ?', [R`$-\sin$`, R`$\sin$`, R`$-\cos$`, R`$\cos$`], R`$\cos'=-\sin$ et $\sin'=\cos$.`],
  ['der', 'cal', R`Quelle est la dérivée de $x\mapsto\sin^2x$ ?`, [R`$x\mapsto2\sin x\cos x$`, R`$x\mapsto2\sin x$`, R`$x\mapsto\cos^2x$`, R`$x\mapsto2\cos x$`], R`$(u^2)'=2u'u$ avec $u=\sin$.`],
  ['der', 'cal', R`Quelle est la dérivée de $x\mapsto x\cos x$ ?`, [R`$x\mapsto\cos x-x\sin x$`, R`$x\mapsto-\sin x$`, R`$x\mapsto\cos x+x\sin x$`, R`$x\mapsto-x\sin x$`], 'C’est la dérivée d’un produit.'],
  ['equ', 'cal', R`Quelles sont les solutions de $\cos x=0$ dans $[-\pi\,;\pi]$ ?`, [R`$-\dfrac\pi2$ et $\dfrac\pi2$`, R`$0$`, R`$\dfrac\pi2$ seulement`, R`$-\pi$, $0$ et $\pi$`], 'Ce sont les points du cercle situés sur l’axe des ordonnées.'],
  ['equ', 'rai', R`Quel est l’ensemble des solutions de $\sin x=2$ ?`, [R`$\varnothing$`, R`$\{2\}$`, R`$\left\{\dfrac\pi2\right\}$`, R`$\mathbb R$`], R`Pour tout réel $x$, $-1\leqslant\sin x\leqslant1$.`],
  ['equ', 'cal', R`Quel est l’ensemble des solutions de $\cos x\geqslant0$ dans $[-\pi\,;\pi]$ ?`, [R`$\left[-\dfrac\pi2\,;\dfrac\pi2\right]$`, R`$[0\,;\pi]$`, R`$\left[0\,;\dfrac\pi2\right]$`, R`$[-\pi\,;0]$`], 'C’est la moitié droite du cercle.'],
  ['etu', 'cal', R`Que vaut le maximum de $x\mapsto3+2\sin x$ sur $\mathbb R$ ?`, ['5', '3', '2', '1'], R`$\sin x\leqslant1$, avec égalité pour $x=\dfrac\pi2$.`],
  ['etu', 'rai', R`Pour trouver la limite de $x+\sin x$ en $+\infty$, on utilise…`, [R`la minoration $x+\sin x\geqslant x-1$`, 'la limite de sin x', 'une croissance comparée', 'un changement de variable'], R`$x-1$ tend vers $+\infty$, donc $x+\sin x$ aussi, par comparaison.`],
  ['etu', 'cal', R`$f'(x)=1-\sin x$ pour tout réel $x$. Que peut-on dire de $f$ ?`, [R`Elle est croissante sur $\mathbb R$`, R`Elle est décroissante sur $\mathbb R$`, R`Elle a un maximum en $\dfrac\pi2$`, 'Elle est constante'], R`$\sin x\leqslant1$, donc $f'(x)\geqslant0$. L’annulation en $\dfrac\pi2$ ne change pas le signe.`]
],
OFFICIELS: [['26-MATJ1JA1', 'exercice 4, page 6', 'Fonction avec sinus et cosinus', BO + 'jour-1-517442.pdf#page=6'], ['26-MATJ1G11', 'exercice 2, affirmation 1, page 4', 'Vérifier une solution avec sinus et cosinus', BO + 'jour-1-517247.pdf#page=4']],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Valeurs, équations, dérivées', min: 25, intro: 'Les quatre questions sont indépendantes.', q: [
  { s: 'val', q: R`**1.** Soit $x\in\left[\dfrac\pi2\,;\pi\right]$ tel que $\sin x=\dfrac5{13}$. Calculer $\cos x$.`, h: 'Attention au signe du cosinus.', c: [R`Pour tout réel $x$, $\cos^2x+\sin^2x=1$, donc $\cos^2x=1-\dfrac{25}{169}=\dfrac{144}{169}$.`, R`Sur $\left[\dfrac\pi2\,;\pi\right]$, $\cos x\leqslant0$. Donc $\cos x=-\dfrac{12}{13}$.`], g: [[2, 'La relation est citée et utilisée', 'cou'], [2, 'Le signe est justifié par l’intervalle', 'rai']] },
  { s: 'equ', q: R`**2.** Résoudre dans $[-\pi\,;\pi]$ l’équation $2\cos x+\sqrt3=0$, puis l’inéquation $2\cos x+\sqrt3\geqslant0$.`, h: R`Isole $\cos x$.`, c: [R`$2\cos x+\sqrt3=0\iff\cos x=-\dfrac{\sqrt3}2=\cos\dfrac{5\pi}6$. Dans $[-\pi\,;\pi]$ : $S=\left\{-\dfrac{5\pi}6\,;\dfrac{5\pi}6\right\}$.`, R`L’inéquation équivaut à $\cos x\geqslant-\dfrac{\sqrt3}2$ : ce sont les points à droite de la droite verticale d’abscisse $-\dfrac{\sqrt3}2$. $S=\left[-\dfrac{5\pi}6\,;\dfrac{5\pi}6\right]$.`], g: [[3, 'L’équation a ses deux solutions', 'cal'], [2, 'L’inéquation est justifiée avec le cercle', 'rai']] },
  { s: 'par', q: R`**3.** Soit $f$ définie sur $\mathbb R$ par $f(x)=\sin(2x)\cos x$. Montrer que $f$ est impaire et $2\pi$-périodique.`, h: R`Calcule $f(-x)$ et $f(x+2\pi)$.`, c: [R`$\mathbb R$ est symétrique par rapport à $0$. Pour tout réel $x$, $f(-x)=\sin(-2x)\cos(-x)=-\sin(2x)\cos x=-f(x)$ : $f$ est impaire.`, R`Pour tout réel $x$, $f(x+2\pi)=\sin(2x+4\pi)\cos(x+2\pi)=\sin(2x)\cos x=f(x)$ : $f$ est $2\pi$-périodique.`], g: [[3, 'La parité est démontrée avec l’ensemble de définition', 'hyp'], [2, 'La périodicité est démontrée', 'rai']] },
  { s: 'etu', q: R`**4.** Soit $g$ définie sur $[0\,;\pi]$ par $g(x)=\sin x+\cos x$. Montrer que son maximum est $\sqrt2$.`, h: R`Sur $[0\,;\pi]$, où a-t-on $\cos x\geqslant\sin x$ ?`, c: [R`$g$ est dérivable sur $[0\,;\pi]$ et $g'(x)=\cos x-\sin x$.`, R`Sur le cercle, $\cos x\geqslant\sin x$ pour $x\in\left[0\,;\dfrac\pi4\right]$, et $\cos x\leqslant\sin x$ pour $x\in\left[\dfrac\pi4\,;\pi\right]$.`, R`$g$ est croissante sur $\left[0\,;\dfrac\pi4\right]$, puis décroissante. Son maximum est $g\left(\dfrac\pi4\right)=\dfrac{\sqrt2}2+\dfrac{\sqrt2}2=\sqrt2$.`], g: [[2, 'La dérivée est juste', 'cal'], [2, 'Le signe est justifié sur l’intervalle', 'rai'], [2, 'Le maximum exact est conclu', 'con']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'La gouttière', min: 40, intro: R`On plie une plaque de $30\ \text{cm}$ de large en trois bandes de $10\ \text{cm}$ pour former une gouttière. Le fond est horizontal et les deux côtés font chacun un angle $x$ avec l’horizontale, $x\in\left[0\,;\dfrac\pi2\right]$. La section est un trapèze isocèle dont la petite base est le fond.`, q: [
  { s: 'etu', q: R`**1.** Montrer que l’aire de la section, en $\text{cm}^2$, vaut $A(x)=100\sin x\,(1+\cos x)$.`, h: 'Calcule la hauteur, puis la grande base.', c: [R`Chaque côté mesure $10$ et fait un angle $x$ avec l’horizontale : la hauteur du trapèze est $10\sin x$.`, R`Chaque côté s’écarte horizontalement de $10\cos x$ : la grande base mesure $10+20\cos x$.`, R`$A(x)=\dfrac{10+10+20\cos x}2\times10\sin x=100\sin x\,(1+\cos x)$.`], g: [[2, 'Hauteur et grande base sont justifiées', 'rai'], [2, 'La formule du trapèze mène au résultat', 'cal']] },
  { s: 'der', q: R`**2.** Montrer que, pour tout $x\in\left[0\,;\dfrac\pi2\right]$, $A'(x)=100(2\cos^2x+\cos x-1)$.`, h: R`Remplace $\sin^2x$ par $1-\cos^2x$.`, c: [R`$A$ est dérivable sur $\left[0\,;\dfrac\pi2\right]$ comme produit. $\dfrac{A'(x)}{100}=\cos x(1+\cos x)+\sin x\times(-\sin x)$.`, R`$A'(x)=100(\cos x+\cos^2x-\sin^2x)$. Or $\sin^2x=1-\cos^2x$, donc $A'(x)=100(2\cos^2x+\cos x-1)$.`], g: [[2, 'La dérivée du produit est juste', 'cal'], [2, 'La relation entre sinus et cosinus est utilisée', 'cou']] },
  { s: 'equ', q: R`**3.** Vérifier que $2X^2+X-1=(2X-1)(X+1)$, puis étudier le signe de $A'(x)$.`, h: R`Sur l’intervalle, $1+\cos x>0$.`, c: [R`$(2X-1)(X+1)=2X^2+2X-X-1=2X^2+X-1$. Donc $A'(x)=100(2\cos x-1)(\cos x+1)$.`, R`Sur $\left[0\,;\dfrac\pi2\right]$, $\cos x\geqslant0$, donc $\cos x+1>0$. $A'(x)$ est du signe de $2\cos x-1$.`, R`La fonction cosinus est strictement décroissante sur $\left[0\,;\dfrac\pi2\right]$ et $\cos\dfrac\pi3=\dfrac12$ : $A'(x)>0$ sur $\left[0\,;\dfrac\pi3\right[$, $A'\left(\dfrac\pi3\right)=0$ et $A'(x)<0$ sur $\left]\dfrac\pi3\,;\dfrac\pi2\right]$.`], g: [[1, 'La factorisation est vérifiée', 'cal'], [2, 'Le signe de chaque facteur est justifié', 'rai'], [2, 'La valeur π/3 est justifiée', 'cal']] },
  { s: 'etu', q: R`**4.** Pour quel angle l’aire est-elle maximale ? Donner sa valeur exacte, puis arrondie au $\text{cm}^2$.`, h: 'Conclus à partir des variations.', c: [R`$A$ est strictement croissante sur $\left[0\,;\dfrac\pi3\right]$ et strictement décroissante sur $\left[\dfrac\pi3\,;\dfrac\pi2\right]$ : elle est maximale pour $x=\dfrac\pi3$, soit $60°$.`, R`$A\left(\dfrac\pi3\right)=100\times\dfrac{\sqrt3}2\times\dfrac32=75\sqrt3\approx130\ \text{cm}^2$.`], g: [[2, 'Le maximum est justifié par les variations', 'con'], [2, 'L’aire exacte et l’arrondi sont justes', 'cal']] },
  { s: 'equ', q: R`**5.** Un bricoleur choisit un angle droit ($x=\dfrac\pi2$). Quel pourcentage de l’aire maximale obtient-il ?`, h: R`Calcule $A\left(\dfrac\pi2\right)$.`, c: [R`$A\left(\dfrac\pi2\right)=100\times1\times(1+0)=100\ \text{cm}^2$.`, R`$\dfrac{100}{75\sqrt3}\approx0{,}77$ : il obtient environ **77 %** de l’aire maximale.`], g: [[2, 'L’aire est juste', 'cal'], [1, 'Le pourcentage répond à la question', 'con']] }] }
]
};
