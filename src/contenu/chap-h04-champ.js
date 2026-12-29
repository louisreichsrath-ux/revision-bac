CH.h4 = {
slug: 'champ', court: 'le mouvement dans un champ uniforme', sur: 'sur le mouvement dans un champ uniforme', titre: 'Champ uniforme', debut: 'Commence le mouvement dans un champ uniforme', src: ['progh'], ess: 1,
note: 'Exemples et valeurs numériques inventés pour l’appli.',
act: { tir: 45 },
ACT: {
  tir() {
    const d = act.tir, r = d * Math.PI / 180, v = 10, g = 9.81, p = v * v * Math.sin(2 * r) / g, h = (v * Math.sin(r)) ** 2 / 2 / g, X = x => 15 + x * 28, Y = y => 172 - y * 28; let s = '', fant = '';
    const tr = a => { let q = ''; const T = 2 * v * Math.sin(a) / g; for (let i = 0; i <= 24; i++) { const t = T * i / 24; q += (i ? 'L' : 'M') + X(v * Math.cos(a) * t).toFixed(1) + ' ' + Y(v * Math.sin(a) * t - g * t * t / 2).toFixed(1); } return q; };
    s = tr(r); fant = tr(Math.PI / 4);
    return `<h3>Change l’angle du lancer</h3><p>La vitesse initiale vaut toujours 10 m/s. En pointillé, le lancer à 45°.</p><svg viewBox="0 0 330 190" role="img" aria-label="Trajectoire pour un angle de ${nb(d)} degrés, portée ${nb(p)} mètres"><path d="M10 172h310" stroke="var(--encre)" stroke-width="2"/><path d="${fant}" fill="none" stroke="var(--clair)" stroke-width="2" stroke-dasharray="5 4"/><path d="${s}" fill="none" stroke="var(--bleu)" stroke-width="3"/><circle cx="${X(p)}" cy="172" r="4" fill="var(--orange)"/></svg><label>Angle : <b>${nb(d)}°</b><input type="range" data-i="tir" min="10" max="85" step="5" value="${d}"></label><p>Portée : <b>${nb(p)} m</b>. Hauteur maximale : <b>${nb(h)} m</b>. ${d === 45 ? 'C’est la plus grande portée possible.' : 'L’angle ' + (90 - d) + '° donne la même portée.'}</p>`;
  }
},
COMP: {
  hor: ['Équations horaires', 1, 'Refais la démonstration de l’accélération à la position, en justifiant chaque constante.'],
  tra: ['Trajectoire, portée et flèche', 2, 'Élimine t pour retrouver l’équation de la trajectoire.'],
  con: ['Champ électrique d’un condensateur', 3, 'Écris E = U/d avec les unités, puis dis ce qui change si d double.'],
  par: ['Particule chargée dans un champ', 3, 'Refais l’exemple de l’électron en faisant attention au signe de la charge.'],
  ene: ['Énergie dans un champ uniforme', 4, 'Refais le calcul de la vitesse d’arrivée par l’énergie, sans utiliser le temps.']
},
LECONS: [
{ t: 'Établir les équations horaires', min: 11, b: [
  ['p', 'Un champ est **uniforme** quand il a la même direction, le même sens et la même valeur en tout point de la zone étudiée. Près du sol, le champ de pesanteur est considéré comme uniforme.'],
  ['ex', R`On lance un ballon de masse $m$ depuis l’origine $O$, avec une vitesse $\vec v_0$ de valeur $v_0$ faisant un angle $\alpha$ avec l’horizontale. L’action de l’air est négligée. Établir les équations horaires.`, [
    R`**Système :** le ballon. **Référentiel :** terrestre, supposé galiléen. **Repère :** $(O\,;\vec i\,;\vec j)$, avec $\vec j$ vertical vers le haut et $\vec v_0$ dans le plan $(xOy)$.`,
    R`**Forces :** seulement le poids $\vec P=m\vec g$.`,
    R`**Deuxième loi de Newton :** $m\vec g=m\vec a$, donc $\vec a=\vec g$. Coordonnées : $a_x=0$ et $a_y=-g$.`,
    R`**Vitesse.** On cherche les primitives : $v_x=C_1$ et $v_y=-gt+C_2$. À $t=0$, $v_x=v_0\cos\alpha$ et $v_y=v_0\sin\alpha$. Donc $v_x(t)=v_0\cos\alpha$ et $v_y(t)=-gt+v_0\sin\alpha$.`,
    R`**Position.** $x=v_0\cos\alpha\ t+C_3$ et $y=-\dfrac12gt^2+v_0\sin\alpha\ t+C_4$. À $t=0$, le ballon est en $O$, donc $C_3=C_4=0$.`,
    R`$x(t)=v_0\cos\alpha\ t$ et $y(t)=-\dfrac12gt^2+v_0\sin\alpha\ t$.`]],
  ['p', R`**Pourquoi le mouvement est plan.** Si l’on ajoute un troisième axe $(Oz)$, on a $a_z=0$, puis $v_z=0$ car $\vec v_0$ n’a pas de coordonnée sur cet axe, donc $z(t)=0$. Le mouvement reste dans le plan qui contient $\vec v_0$ et $\vec g$.`],
  ['tab', 'Deux mouvements en un', [['Sur l’horizontale', 'Aucune force : vitesse constante'], ['Sur la verticale', 'Le poids : mouvement uniformément accéléré']]],
  ['piege', R`Écris $a_y=-g$ si l’axe est vers le **haut**. Si l’axe est vers le bas, $a_y=+g$. Le choix de l’axe décide du signe.`]],
  k: { q: 'Sans action de l’air, quelle coordonnée de la vitesse reste constante ?', o: ['La coordonnée horizontale', 'La coordonnée verticale', 'Les deux'], e: R`$a_x=0$, donc $v_x$ est constante. $v_y$ diminue régulièrement.` } },
{ t: 'Trajectoire, portée et flèche', min: 10, b: [
  ['meth', 'obtenir l’équation de la trajectoire', R`On élimine $t$. De $x=v_0\cos\alpha\ t$, on tire $t=\dfrac{x}{v_0\cos\alpha}$ (avec $\cos\alpha\neq0$), puis on remplace dans $y(t)$.`],
  ['th', 'Équation de la trajectoire', R`$y(x)=-\dfrac{g}{2v_0^2\cos^2\alpha}\,x^2+x\tan\alpha$
C’est une **parabole** (un arc de parabole).`],
  ['act', 'tir'],
  ['tab', 'Deux points à savoir trouver', [['Le sommet', R`La vitesse y est horizontale : on résout $v_y(t)=0$`], ['Le point de chute', R`On résout $y(t)=0$ avec $t>0$, si le sol est à la hauteur du départ`]]],
  ['ex', R`Un ballon part du sol avec $v_0=10\ \text{m/s}$ et $\alpha=45°$. Calculer sa hauteur maximale. On prend $g=9{,}81\ \text{m/s}^2$.`, [R`Au sommet, $v_y=0$ : $t_S=\dfrac{v_0\sin\alpha}{g}=\dfrac{10\times\sin45°}{9{,}81}\approx0{,}72\ \text{s}$.`, R`$y(t_S)=-\dfrac12gt_S^2+v_0\sin\alpha\ t_S=\dfrac{(v_0\sin\alpha)^2}{2g}\approx2{,}5\ \text{m}$.`, 'Le ballon monte à **2,5 m** environ.']],
  ['piege', 'Au sommet, la vitesse n’est pas nulle : seule sa coordonnée verticale l’est.']],
  k: { q: 'Comment trouver le sommet de la trajectoire ?', o: [R`Résoudre $v_y(t)=0$`, R`Résoudre $x(t)=0$`, R`Résoudre $v_x(t)=0$`], e: R`Le ballon cesse de monter quand $v_y=0$.` } },
{ t: 'Une particule chargée dans un condensateur', min: 11, b: [
  ['p', 'Deux plaques métalliques parallèles, soumises à une tension, forment un condensateur plan. Entre elles, le champ électrique est uniforme.'],
  ['th', 'Champ électrique entre les plaques', R`$E=\dfrac{U}{d}$, avec $U$ la valeur de la tension en volts, $d$ la distance entre les plaques en mètres et $E$ en V/m. Le champ $\vec E$ est perpendiculaire aux plaques, dirigé de la plaque positive vers la plaque négative.`],
  ['p', R`Le champ est plus intense si l’on augmente la tension ou si l’on rapproche les plaques.`],
  ['th', 'Force électrique', R`$\vec F=q\vec E$. Si $q>0$, la force a le sens de $\vec E$. Si $q<0$, elle a le sens **contraire**.`],
  ['ex', R`Un électron entre en $O$ dans un condensateur avec une vitesse $\vec v_0=v_0\,\vec i$, parallèle aux plaques. Le champ est $\vec E=-E\,\vec j$. Établir l’équation de sa trajectoire. Son poids est négligeable devant la force électrique.`, [
    R`**Système :** l’électron, de masse $m$ et de charge $-e$. **Référentiel :** terrestre, supposé galiléen.`,
    R`**Force :** $\vec F=-e\vec E=eE\,\vec j$, vers le haut.`,
    R`**Deuxième loi de Newton :** $m\vec a=eE\,\vec j$, donc $a_x=0$ et $a_y=\dfrac{eE}{m}$.`,
    R`Avec $v_x(0)=v_0$ et $v_y(0)=0$ : $v_x=v_0$ et $v_y=\dfrac{eE}{m}t$. L’électron part de $O$, donc $x=v_0t$ et $y=\dfrac{eE}{2m}t^2$.`,
    R`$t=\dfrac{x}{v_0}$, d’où $y(x)=\dfrac{eE}{2mv_0^2}\,x^2$ : c’est un arc de parabole, dévié vers la plaque positive.`]],
  ['piege', R`N’oublie pas de convertir la distance en mètres : $d=2{,}0\ \text{cm}=0{,}020\ \text{m}$.`]],
  k: { q: 'Un électron passe entre deux plaques. Vers laquelle est-il dévié ?', o: ['La plaque positive', 'La plaque négative', 'Aucune'], e: 'Sa charge est négative : il est attiré par la plaque positive.' } },
{ t: 'Raisonner avec l’énergie', min: 9, b: [
  ['p', 'Si l’on cherche une **vitesse** et non un instant, l’énergie est souvent plus rapide.'],
  ['tab', 'Les énergies utiles', [['Cinétique', R`$E_c=\dfrac12mv^2$`], ['Potentielle de pesanteur', R`$E_{pp}=mgy$, avec $(Oy)$ vers le haut`], ['Mécanique', R`$E_m=E_c+E_{pp}$`]]],
  ['th', 'Conservation de l’énergie mécanique', R`Si seul le poids travaille (pas de frottement), l’énergie mécanique est constante.`],
  ['th', 'Théorème de l’énergie cinétique', R`Entre deux points $A$ et $B$, $\dfrac12mv_B^2-\dfrac12mv_A^2=\sum W_{AB}(\vec F)$. Pour une force constante, $W_{AB}(\vec F)=\vec F\cdot\overrightarrow{AB}$.`],
  ['ex', R`Un proton, de charge $e$ et de masse $m$, part sans vitesse de la plaque positive. Quelle est sa vitesse quand il atteint la plaque négative, sous une tension $U$ ?`, [R`Seule la force électrique $\vec F=e\vec E$ est prise en compte. Elle est constante, de même sens que le déplacement, sur la distance $d$.`, R`Son travail vaut $W=eE\times d=e\times\dfrac Ud\times d=eU$.`, R`Théorème de l’énergie cinétique : $\dfrac12mv^2-0=eU$, donc $v=\sqrt{\dfrac{2eU}{m}}$.`, 'La vitesse ne dépend pas de la distance entre les plaques.']],
  ['piege', 'Une balle lâchée et une balle lancée horizontalement de la même hauteur touchent le sol au même instant, mais pas avec la même vitesse.']],
  k: { q: 'Sans frottement, pendant la montée d’un ballon…', o: ['l’énergie cinétique diminue et l’énergie potentielle augmente', 'l’énergie mécanique diminue', 'les deux énergies augmentent'], e: 'L’énergie passe d’une forme à l’autre. Leur somme reste constante.' } }
],
QUESTIONS: [
  ['hor', 'jus', 'Un ballon n’est soumis qu’à son poids. Son accélération est…', [R`$\vec g$, pendant tout le mouvement`, R`$\vec g$ en descente et nulle au sommet`, 'dirigée vers l’avant', 'dépendante de sa masse'], R`$m\vec a=m\vec g$ : l’accélération est la même à la montée, au sommet et à la descente.`],
  ['hor', 'cal', R`$(Oy)$ est vertical vers le haut. Quelle est la coordonnée $v_y(t)$ ?`, [R`$-gt+v_0\sin\alpha$`, R`$gt+v_0\sin\alpha$`, R`$-gt+v_0\cos\alpha$`, R`$-\dfrac12gt^2$`], R`On cherche une primitive de $a_y=-g$, avec $v_y(0)=v_0\sin\alpha$.`],
  ['hor', 'jus', 'À quoi servent les conditions initiales ?', ['À trouver les constantes des primitives', 'À choisir le référentiel', 'À calculer la masse', 'À supprimer le poids'], 'Chaque primitive fait apparaître une constante, fixée par la vitesse ou la position à l’instant initial.'],
  ['hor', 'cal', R`Une bille est lancée horizontalement à $3{,}0\ \text{m/s}$. Quelle distance horizontale parcourt-elle en $0{,}50\ \text{s}$ ?`, [R`$1{,}5\ \text{m}$`, R`$1{,}2\ \text{m}$`, R`$6{,}0\ \text{m}$`, R`$4{,}9\ \text{m}$`], R`$x=v_0t=3{,}0\times0{,}50=1{,}5\ \text{m}$. $1{,}2\ \text{m}$ est la hauteur de chute.`],
  ['tra', 'cou', 'Dans un champ de pesanteur uniforme, sans air, la trajectoire d’un objet lancé en biais est…', ['un arc de parabole', 'un arc de cercle', 'une droite', 'une ellipse'], R`$y$ s’exprime comme un polynôme du second degré en $x$.`],
  ['tra', 'jus', 'Au sommet de la trajectoire, la vitesse est…', ['horizontale', 'nulle', 'verticale', 'maximale'], R`$v_y=0$, mais $v_x=v_0\cos\alpha$ reste constante.`],
  ['tra', 'jus', R`Pour une vitesse initiale donnée et un sol horizontal, quel angle donne la plus grande portée ?`, [R`$45°$`, R`$90°$`, R`$30°$`, R`$60°$`], R`La portée vaut $\dfrac{v_0^2\sin(2\alpha)}{g}$ : elle est maximale pour $2\alpha=90°$.`],
  ['tra', 'cal', 'Comment obtenir l’équation de la trajectoire ?', ['En éliminant t entre x(t) et y(t)', 'En dérivant y(t)', 'En posant t = 0', 'En ajoutant x(t) et y(t)'], R`On tire $t$ de $x(t)$ et on le remplace dans $y(t)$.`],
  ['con', 'cal', R`$U=1000\ \text{V}$ et $d=5{,}0\ \text{cm}$. Quelle est la valeur du champ ?`, [R`$2{,}0\times10^4\ \text{V/m}$`, R`$200\ \text{V/m}$`, R`$5000\ \text{V/m}$`, R`$50\ \text{V/m}$`], R`$E=\dfrac Ud=\dfrac{1000}{0{,}050}=2{,}0\times10^4\ \text{V/m}$. Il faut convertir les centimètres.`],
  ['con', 'loi', 'On double la distance entre les plaques, sans changer la tension. Le champ…', ['est divisé par deux', 'double', 'ne change pas', 'est divisé par quatre'], R`$E=\dfrac Ud$ : il est inversement proportionnel à $d$.`],
  ['con', 'cou', 'Le champ électrique entre les plaques est dirigé…', ['de la plaque positive vers la plaque négative', 'de la plaque négative vers la plaque positive', 'parallèlement aux plaques', 'au hasard'], 'Il indique le sens de la force subie par une charge positive.'],
  ['par', 'loi', 'La force électrique sur un électron est…', [R`de sens contraire à $\vec E$`, R`de même sens que $\vec E$`, R`perpendiculaire à $\vec E$`, 'nulle'], R`$\vec F=q\vec E$ avec $q=-e<0$.`],
  ['par', 'jus', 'Pourquoi néglige-t-on souvent le poids d’un électron dans un condensateur ?', ['Il est très petit devant la force électrique', 'L’électron n’a pas de masse', 'Le champ annule la gravité', 'Le poids est horizontal'], 'On peut le vérifier en calculant le rapport des deux forces.'],
  ['par', 'jus', 'Une particule entre parallèlement aux plaques. Entre les plaques, sa vitesse parallèle aux plaques…', ['reste constante', 'augmente', 'diminue', 's’annule'], 'La force est perpendiculaire aux plaques : aucune accélération parallèle à celles-ci.'],
  ['ene', 'loi', 'Quand l’énergie mécanique se conserve-t-elle ?', ['Quand seul le poids travaille', 'Toujours', 'Quand la vitesse est constante', 'Quand il y a des frottements'], 'Les frottements font diminuer l’énergie mécanique.'],
  ['ene', 'cal', R`On lâche une pierre d’une hauteur de $5{,}0\ \text{m}$. À quelle vitesse touche-t-elle le sol ? On prend $g=9{,}8\ \text{m/s}^2$.`, [R`Environ $9{,}9\ \text{m/s}$`, R`Environ $98\ \text{m/s}$`, R`Environ $49\ \text{m/s}$`, R`Environ $7{,}0\ \text{m/s}$`], R`$mgh=\dfrac12mv^2$, donc $v=\sqrt{2gh}=\sqrt{98}\approx9{,}9\ \text{m/s}$.`],
  ['ene', 'cal', R`On multiplie par $4$ la tension qui accélère une particule partie sans vitesse. Sa vitesse finale est…`, ['multipliée par 2', 'multipliée par 4', 'multipliée par 16', 'inchangée'], R`$v=\sqrt{\dfrac{2qU}{m}}$ : elle est proportionnelle à $\sqrt U$.`],
  ['ene', 'uni', 'Pour obtenir une énergie en joules, la masse doit être en…', ['kilogrammes', 'grammes', 'tonnes', 'newtons'], R`$1\ \text{J}=1\ \text{kg}\cdot\text{m}^2\text{/s}^2$.`]
],
OFFICIELS: [off('g1', 'Exercice B, moteur ionique : force électrique et théorème de l’énergie cinétique')],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Un colis largué par un drone', min: 30, intro: R`Un drone vole horizontalement à $v_0=8{,}0\ \text{m/s}$, à une hauteur $h=20\ \text{m}$ au-dessus d’un sol plat. À $t=0$, il lâche un colis de masse $m$. L’action de l’air est négligée et $g=9{,}81\ \text{m/s}^2$. Le repère $(O\,;\vec i\,;\vec j)$ a son origine au sol, à la verticale du point de largage ; $\vec i$ a le sens de $\vec v_0$ et $\vec j$ est vertical vers le haut.`, q: [
  { s: 'hor', q: '**1.** Établir les coordonnées du vecteur accélération du colis.', h: 'Une seule force agit.', c: [R`**Système :** le colis. **Référentiel :** terrestre, supposé galiléen. **Force :** le poids $\vec P=m\vec g$.`, R`**Deuxième loi de Newton :** $m\vec g=m\vec a$, donc $\vec a=\vec g$.`, R`L’axe $(Oy)$ est vers le haut : $a_x=0$ et $a_y=-g$.`], g: [[2, 'Système, référentiel et force sont donnés', 'cou'], [2, 'La deuxième loi de Newton est écrite', 'loi'], [1, 'Le signe de la coordonnée verticale est juste', 'jus']] },
  { s: 'hor', q: '**2.** Établir les équations horaires de la position.', h: 'Au départ, le colis a la vitesse du drone et se trouve à la hauteur h.', c: [R`À $t=0$ : $v_x=v_0$ et $v_y=0$, car le colis a la vitesse du drone. Donc $v_x(t)=v_0$ et $v_y(t)=-gt$.`, R`À $t=0$ : $x=0$ et $y=h$. Donc $x(t)=v_0t$ et $y(t)=-\dfrac12gt^2+h$.`], g: [[3, 'Les vitesses sont justes, avec les conditions initiales', 'jus'], [3, 'Les positions sont justes, avec la hauteur h', 'cal']] },
  { s: 'tra', q: '**3.** Calculer la durée de la chute, puis la distance horizontale parcourue.', h: R`Au sol, $y=0$.`, c: [R`Le colis touche le sol quand $y(t)=0$ : $\dfrac12gt^2=h$. Comme $t>0$, $t=\sqrt{\dfrac{2h}{g}}=\sqrt{\dfrac{40}{9{,}81}}\approx2{,}0\ \text{s}$.`, R`$x=v_0t=8{,}0\times2{,}02\approx16\ \text{m}$.`, 'Il faut lâcher le colis environ **16 m** avant la cible.'], g: [[2, 'La durée est juste et la solution positive est choisie', 'cal'], [2, 'La distance est juste, avec l’unité', 'cal']] },
  { s: 'ene', q: '**4.** Calculer la vitesse du colis juste avant l’impact, par une méthode énergétique.', h: 'L’énergie mécanique se conserve.', c: [R`Seul le poids travaille, donc l’énergie mécanique est constante : $\dfrac12mv_0^2+mgh=\dfrac12mv^2+0$.`, R`$v=\sqrt{v_0^2+2gh}=\sqrt{8{,}0^2+2\times9{,}81\times20}\approx21\ \text{m/s}$.`, 'Le colis arrive au sol à environ **21 m/s**, soit 76 km/h : un parachute serait utile.'], g: [[1, 'J’ai justifié la conservation de l’énergie mécanique', 'jus'], [2, 'L’égalité contient l’énergie cinétique initiale', 'loi'], [2, 'La vitesse est juste', 'cal']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Un canon à électrons', min: 40, intro: R`Un canon à électrons sert à dévier un faisceau.
**Partie A : accélération.** Les électrons partent sans vitesse initiale d’une plaque et sont accélérés par une tension $U_1=2{,}0\times10^3\ \text{V}$.
**Partie B : déviation.** Ils entrent ensuite en $O$ entre deux plaques horizontales, de longueur $L=6{,}0\ \text{cm}$, distantes de $d=2{,}0\ \text{cm}$, avec une vitesse horizontale $\vec v_0=v_0\,\vec i$. La tension entre elles est $U_2=100\ \text{V}$ et le champ est $\vec E=-E\,\vec j$, avec $\vec j$ vers le haut.
Données : $e=1{,}60\times10^{-19}\ \text{C}$ ; masse de l’électron $m=9{,}11\times10^{-31}\ \text{kg}$ ; $g=9{,}81\ \text{m/s}^2$.`, q: [
  { s: 'ene', q: R`**A.** Montrer que la vitesse des électrons à la fin de l’accélération est $v_0=\sqrt{\dfrac{2eU_1}{m}}$, puis la calculer.`, h: 'Applique le théorème de l’énergie cinétique.', c: [R`**Système :** un électron. **Référentiel :** terrestre, supposé galiléen. Le travail de la force électrique, dans le sens du mouvement, vaut $W=eU_1$.`, R`Théorème de l’énergie cinétique, avec une vitesse initiale nulle : $\dfrac12mv_0^2-0=eU_1$, d’où $v_0=\sqrt{\dfrac{2eU_1}{m}}$.`, R`$v_0=\sqrt{\dfrac{2\times1{,}60\times10^{-19}\times2{,}0\times10^3}{9{,}11\times10^{-31}}}\approx2{,}7\times10^7\ \text{m/s}$.`], g: [[2, 'Le théorème est nommé et écrit', 'loi'], [1, 'La vitesse initiale nulle est utilisée', 'jus'], [2, 'La valeur est juste, avec l’unité', 'cal']] },
  { s: 'con', q: R`**B. 1.** Calculer la valeur du champ $E$, puis montrer que le poids de l’électron est négligeable devant la force électrique.`, h: R`Compare $eE$ et $mg$.`, c: [R`$E=\dfrac{U_2}{d}=\dfrac{100}{0{,}020}=5{,}0\times10^3\ \text{V/m}$.`, R`$F=eE=1{,}60\times10^{-19}\times5{,}0\times10^3=8{,}0\times10^{-16}\ \text{N}$ et $P=mg\approx8{,}9\times10^{-30}\ \text{N}$.`, R`$\dfrac FP\approx9\times10^{13}$ : le poids est négligeable.`], g: [[1.5, 'Le champ est juste, avec d en mètres', 'uni'], [1.5, 'Les deux forces sont calculées et comparées', 'jus']] },
  { s: 'par', q: '**B. 2.** Établir les équations horaires du mouvement entre les plaques.', h: R`Attention au signe : $q=-e$.`, c: [R`**Deuxième loi de Newton :** $m\vec a=-e\vec E=eE\,\vec j$, donc $a_x=0$ et $a_y=\dfrac{eE}{m}$.`, R`À $t=0$, $v_x=v_0$ et $v_y=0$, donc $v_x(t)=v_0$ et $v_y(t)=\dfrac{eE}{m}t$.`, R`À $t=0$, l’électron est en $O$, donc $x(t)=v_0t$ et $y(t)=\dfrac{eE}{2m}t^2$.`], g: [[2, 'L’accélération est juste, avec le bon signe', 'loi'], [2, 'Les conditions initiales sont écrites', 'jus'], [1, 'Les équations horaires sont justes', 'cal']] },
  { s: 'tra', q: R`**B. 3.** En déduire l’équation de la trajectoire, puis montrer qu’elle peut s’écrire $y(x)=\dfrac{E}{4U_1}\,x^2$.`, h: R`Remplace $v_0^2$ par l’expression trouvée dans la partie A.`, c: [R`$t=\dfrac{x}{v_0}$, donc $y(x)=\dfrac{eE}{2mv_0^2}\,x^2$ : c’est un arc de parabole.`, R`Or $mv_0^2=2eU_1$, donc $y(x)=\dfrac{eE}{4eU_1}x^2=\dfrac{E}{4U_1}x^2$.`, 'La trajectoire ne dépend ni de la masse ni de la charge.'], g: [[2, 'J’ai éliminé le temps', 'cal'], [2, 'J’ai utilisé le résultat de la partie A', 'jus']] },
  { s: 'tra', q: '**B. 4.** Les électrons touchent-ils une plaque ? Ils entrent à égale distance des deux plaques.', h: R`Calcule $y(L)$ et compare avec $\dfrac d2$.`, c: [R`À la sortie, $x=L=0{,}060\ \text{m}$ : $y(L)=\dfrac{5{,}0\times10^3}{4\times2{,}0\times10^3}\times0{,}060^2=2{,}25\times10^{-3}\ \text{m}\approx2{,}3\ \text{mm}$.`, R`Les plaques sont à $\dfrac d2=10\ \text{mm}$ du point d’entrée. Comme $2{,}3<10$, les électrons **sortent sans toucher de plaque**.`], g: [[2, 'La déviation est juste, avec l’unité', 'cal'], [1, 'La comparaison est faite avec la moitié de d', 'jus']] }] }
]
};
