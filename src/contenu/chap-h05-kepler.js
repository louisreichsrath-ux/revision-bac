CH.h5 = {
slug: 'kepler', court: 'les satellites', sur: 'sur les satellites', debut: 'Commence les satellites et les lois de Kepler', src: ['progh'], ess: 2,
note: 'Exemples rédigés pour l’appli. Valeurs utilisées : G = 6,67 × 10⁻¹¹ N·m²·kg⁻², masse de la Terre 5,97 × 10²⁴ kg, rayon de la Terre 6,37 × 10⁶ m.',
act: { alt: 5 },
ACT: {
  orbite() {
    const h = act.alt * 1000, r = 6370 + h, GM = 6.67e-11 * 5.97e24, v = Math.sqrt(GM / (r * 1e3)) / 1e3, T = 2 * Math.PI * r / v / 3600, e = 88 / 42370, R = 6370 * e, q = r * e, a = -.9;
    return `<h3>Éloigne le satellite</h3><svg viewBox="0 0 330 190" role="img" aria-label="Orbite à ${nb(h, 0)} kilomètres d’altitude"><circle cx="165" cy="95" r="${88}" fill="none" stroke="var(--clair)" stroke-dasharray="4 5"/><circle cx="165" cy="95" r="${R}" fill="var(--bleu)"/><circle cx="165" cy="95" r="${q}" fill="none" stroke="var(--encre)" stroke-width="2"/><circle cx="${165 + q * Math.cos(a)}" cy="${95 + q * Math.sin(a)}" r="5" fill="var(--orange)"/></svg><label>Altitude : <b>${nb(h, 0)} km</b><input type="range" data-i="alt" min="0.4" max="35.8" step="0.2" value="${act.alt}"></label><p>Vitesse : <b>${nb(v)} km/s</b>. Période : <b>${nb(T)} h</b>. ${act.alt > 35.7 ? 'Une période d’environ un jour : c’est l’altitude géostationnaire.' : 'Plus il est haut, plus il est lent.'}</p>`;
  }
},
COMP: {
  gra: ['Force de gravitation et accélération', 1, 'Écris la force avec le vecteur unitaire et vérifie son sens.'],
  vit: ['Vitesse d’un satellite', 1, 'Refais la démonstration de la vitesse en partant du repère de Frenet.'],
  per: ['Période et troisième loi de Kepler', 2, 'Démontre la troisième loi à partir de la vitesse.'],
  loi: ['Les trois lois de Kepler', 3, 'Énonce les trois lois et dessine les aires de la deuxième.'],
  geo: ['Satellite géostationnaire et masse d’un astre', 4, 'Récite les trois conditions d’un satellite géostationnaire.']
},
LECONS: [
{ t: 'La vitesse d’un satellite', min: 11, b: [
  ['th', 'Force de gravitation', R`Un astre de masse $M$ attire un satellite de masse $m$, situé à la distance $r$ de son centre, avec la force $\vec F=G\dfrac{mM}{r^2}\,\vec u_N$, où $\vec u_N$ est dirigé du satellite vers le centre de l’astre.`],
  ['p', R`**Attention à $r$.** C’est la distance au **centre**, pas l’altitude : $r=R+h$, avec $R$ le rayon de l’astre et $h$ l’altitude.`],
  ['ex', R`Un satellite de masse $m$ est en orbite circulaire de rayon $r$ autour de la Terre, de masse $M_T$. Montrer que son mouvement est uniforme et exprimer sa vitesse.`, [
    R`**Système :** le satellite. **Référentiel :** géocentrique, supposé galiléen. **Force :** l’attraction de la Terre, $\vec F=G\dfrac{mM_T}{r^2}\,\vec u_N$.`,
    R`**Deuxième loi de Newton :** $m\vec a=G\dfrac{mM_T}{r^2}\,\vec u_N$, donc $\vec a=\dfrac{GM_T}{r^2}\,\vec u_N$. L’accélération est dirigée vers le centre de la Terre.`,
    R`**Repère de Frenet :** sur un cercle, $\vec a=\dfrac{\mathrm dv}{\mathrm dt}\,\vec u_T+\dfrac{v^2}{r}\,\vec u_N$.`,
    R`On identifie : $\dfrac{\mathrm dv}{\mathrm dt}=0$, donc $v$ est constante et le mouvement est **uniforme**.`,
    R`Et $\dfrac{v^2}{r}=\dfrac{GM_T}{r^2}$, donc $v=\sqrt{\dfrac{GM_T}{r}}$.`]],
  ['p', 'La vitesse ne dépend pas de la masse du satellite. Elle diminue quand on s’éloigne.'],
  ['act', 'orbite'],
  ['piege', 'Un satellite ne « flotte » pas faute de gravité. Il tombe sans cesse vers la Terre, mais sa vitesse le fait passer à côté.']],
  k: { q: R`Un satellite est à l’altitude $h$. Quelle distance met-on dans la formule ?`, o: [R`$R_T+h$`, R`$h$`, R`$R_T$`], e: 'La formule utilise la distance entre les centres.' } },
{ t: 'La période et la troisième loi de Kepler', min: 10, b: [
  ['def', 'Période de révolution', R`Durée $T$ d’un tour complet autour de l’astre.`],
  ['ex', 'Établir la troisième loi de Kepler dans le cas d’une orbite circulaire.', [
    R`Le mouvement est circulaire uniforme : en une période, le satellite parcourt $2\pi r$, donc $T=\dfrac{2\pi r}{v}$.`,
    R`On remplace $v=\sqrt{\dfrac{GM}{r}}$ : $T=2\pi r\sqrt{\dfrac{r}{GM}}=2\pi\sqrt{\dfrac{r^3}{GM}}$.`,
    R`On élève au carré : $T^2=\dfrac{4\pi^2r^3}{GM}$, donc $\dfrac{T^2}{r^3}=\dfrac{4\pi^2}{GM}$.`,
    R`Ce quotient ne dépend que de l’astre central : il est le **même pour tous ses satellites**.`]],
  ['ex', R`Calculer la vitesse et la période d’un satellite à $400\ \text{km}$ d’altitude.`, [R`$r=R_T+h=6{,}37\times10^6+0{,}400\times10^6=6{,}77\times10^6\ \text{m}$.`, R`$v=\sqrt{\dfrac{GM_T}{r}}=\sqrt{\dfrac{6{,}67\times10^{-11}\times5{,}97\times10^{24}}{6{,}77\times10^6}}\approx7{,}67\times10^3\ \text{m/s}$.`, R`$T=\dfrac{2\pi r}{v}=\dfrac{2\pi\times6{,}77\times10^6}{7{,}67\times10^3}\approx5{,}55\times10^3\ \text{s}$, soit environ 92 min.`]],
  ['piege', R`Dans les formules, $r$ est en **mètres** et $T$ en **secondes**. Convertis avant de calculer.`]],
  k: { q: R`Que vaut $\dfrac{T^2}{r^3}$ pour deux satellites de la même planète ?`, o: ['La même valeur', 'Une valeur plus grande pour le plus lourd', 'Une valeur plus grande pour le plus lointain'], e: R`Il vaut $\dfrac{4\pi^2}{GM}$, où $M$ est la masse de la planète.` } },
{ t: 'Les trois lois de Kepler', min: 9, b: [
  ['th', 'Première loi : les orbites', 'Dans le référentiel héliocentrique, une planète décrit une ellipse dont le Soleil occupe un foyer.'],
  ['th', 'Deuxième loi : les aires', 'Le segment qui relie le Soleil à la planète balaie des aires égales pendant des durées égales.'],
  ['p', 'Conséquence : la planète va **plus vite quand elle est plus près** du Soleil, et plus lentement quand elle en est loin.'],
  ['th', 'Troisième loi : les périodes', R`$\dfrac{T^2}{a^3}$ a la même valeur pour toutes les planètes du système solaire, où $a$ est le demi-grand axe de l’ellipse.`],
  ['p', R`Un cercle est une ellipse particulière dont les deux foyers sont confondus avec le centre : $a$ est alors le rayon $r$. Ces lois valent aussi pour les satellites d’une planète.`],
  ['ex', R`La distance Soleil-Jupiter vaut $5{,}2$ fois la distance Soleil-Terre. Calculer la période de Jupiter en années.`, [R`Troisième loi de Kepler : $\dfrac{T_J^2}{a_J^3}=\dfrac{T_T^2}{a_T^3}$.`, R`$T_J=T_T\sqrt{\left(\dfrac{a_J}{a_T}\right)^3}=1\times\sqrt{5{,}2^3}\approx11{,}9$ ans.`, 'Jupiter fait le tour du Soleil en près de **12 ans**.']],
  ['piege', 'Le Soleil n’est pas au centre de l’ellipse : il est à l’un des deux foyers.']],
  k: { q: 'Où une planète va-t-elle le plus vite ?', o: ['Au plus près du Soleil', 'Au plus loin du Soleil', 'Sa vitesse est toujours constante'], e: 'Pour balayer la même aire avec un segment plus court, elle doit parcourir un arc plus long.' } },
{ t: 'Satellite géostationnaire et masse d’un astre', min: 9, b: [
  ['def', 'Satellite géostationnaire', 'Satellite qui reste immobile au-dessus d’un même point de la Terre.'],
  ['tab', 'Trois conditions', [['Le plan', 'Son orbite est dans le plan de l’équateur'], ['Le sens', 'Il tourne dans le même sens que la Terre'], ['La période', 'Elle est égale à la période de rotation de la Terre, 23 h 56 min']]],
  ['ex', 'Calculer son altitude.', [R`$T=23\ \text{h}\ 56\ \text{min}=86\,160\ \text{s}$.`, R`$T^2=\dfrac{4\pi^2r^3}{GM_T}$, donc $r=\left(\dfrac{GM_T\,T^2}{4\pi^2}\right)^{1/3}\approx4{,}22\times10^7\ \text{m}$.`, R`$h=r-R_T=4{,}22\times10^7-0{,}637\times10^7\approx3{,}58\times10^7\ \text{m}$, soit environ **36 000 km**.`]],
  ['meth', 'peser une planète', R`On observe un de ses satellites : on mesure $r$ et $T$. Alors $M=\dfrac{4\pi^2r^3}{GT^2}$. La masse trouvée est celle de l’astre **central**, pas celle du satellite.`],
  ['piege', 'Un satellite ne peut pas être géostationnaire au-dessus de Paris : son orbite doit être autour du centre de la Terre et au-dessus de l’équateur.']],
  k: { q: 'Que faut-il connaître pour calculer la masse de Jupiter ?', o: ['Le rayon de l’orbite et la période d’une de ses lunes', 'La masse d’une de ses lunes', 'La couleur de Jupiter'], e: 'La masse de la lune se simplifie dans la deuxième loi de Newton.' } }
],
QUESTIONS: [
  ['gra', 'loi', 'Quelle est la valeur de la force de gravitation ?', [R`$G\dfrac{mM}{r^2}$`, R`$G\dfrac{mM}{r}$`, R`$G\dfrac{m+M}{r^2}$`, R`$\dfrac{mM}{Gr^2}$`], 'Elle est proportionnelle aux deux masses et inversement proportionnelle au carré de la distance.'],
  ['gra', 'cal', 'On double la distance entre deux astres. La force de gravitation est…', ['divisée par 4', 'divisée par 2', 'multipliée par 4', 'inchangée'], 'Elle dépend du carré de la distance.'],
  ['gra', 'jus', 'L’accélération d’un satellite en orbite circulaire est dirigée…', ['vers le centre de l’astre', 'dans le sens du mouvement', 'vers l’extérieur', 'elle est nulle'], 'Elle a la direction et le sens de la seule force qui s’exerce sur lui.'],
  ['gra', 'cou', 'Dans quel référentiel étudie-t-on un satellite de la Terre ?', ['Géocentrique', 'Terrestre', 'Héliocentrique', 'Celui du satellite'], 'Il a pour origine le centre de la Terre et est supposé galiléen.'],
  ['vit', 'loi', 'Quelle est la vitesse d’un satellite en orbite circulaire ?', [R`$\sqrt{\dfrac{GM}{r}}$`, R`$\sqrt{\dfrac{Gm}{r}}$`, R`$\dfrac{GM}{r}$`, R`$\sqrt{GMr}$`], R`$M$ est la masse de l’astre attracteur. La masse $m$ du satellite se simplifie.`],
  ['vit', 'jus', 'Deux satellites de masses différentes sont sur la même orbite. Le plus lourd va…', ['à la même vitesse', 'plus vite', 'moins vite', 'deux fois plus vite'], 'La vitesse ne dépend pas de la masse du satellite.'],
  ['vit', 'jus', 'Comment montre-t-on que le mouvement circulaire d’un satellite est uniforme ?', [R`La coordonnée tangentielle de l’accélération est nulle, donc $\dfrac{\mathrm dv}{\mathrm dt}=0$`, 'Sa masse est constante', 'Son accélération est nulle', 'Il n’y a pas de force'], R`L’accélération est portée par $\vec u_N$ seulement.`],
  ['vit', 'uni', R`Un satellite est à $600\ \text{km}$ d’altitude ; $R_T=6{,}37\times10^6\ \text{m}$. Quel est le rayon de son orbite ?`, [R`$6{,}97\times10^6\ \text{m}$`, R`$6{,}00\times10^5\ \text{m}$`, R`$1{,}24\times10^7\ \text{m}$`, R`$6{,}37\times10^6\ \text{m}$`], R`$r=R_T+h=6{,}37\times10^6+0{,}60\times10^6\ \text{m}$.`],
  ['per', 'loi', 'Quelle est la relation entre période et vitesse sur une orbite circulaire ?', [R`$T=\dfrac{2\pi r}{v}$`, R`$T=\dfrac{v}{2\pi r}$`, R`$T=\dfrac{r}{v}$`, R`$T=2\pi rv$`], 'En une période, le satellite parcourt la circonférence.'],
  ['per', 'cal', 'On multiplie par 4 le rayon de l’orbite. La période est…', ['multipliée par 8', 'multipliée par 4', 'multipliée par 16', 'multipliée par 64'], R`$T^2$ est proportionnel à $r^3$ : $T$ est multipliée par $\sqrt{4^3}=8$.`],
  ['per', 'cou', R`De quoi dépend le quotient $\dfrac{T^2}{r^3}$ ?`, ['De la masse de l’astre central', 'De la masse du satellite', 'De l’altitude', 'De la vitesse initiale'], R`Il vaut $\dfrac{4\pi^2}{GM}$.`],
  ['loi', 'cou', 'Quelle est la forme de l’orbite d’une planète, selon la première loi de Kepler ?', ['Une ellipse dont le Soleil est un foyer', 'Un cercle dont le Soleil est le centre', 'Une ellipse dont le Soleil est le centre', 'Une parabole'], 'Le cercle est un cas particulier d’ellipse.'],
  ['loi', 'jus', 'Que dit la deuxième loi de Kepler ?', ['Des aires égales sont balayées en des durées égales', 'La vitesse est constante', 'Les périodes sont égales', 'Les orbites sont dans le même plan'], 'La vitesse varie donc sur une ellipse.'],
  ['loi', 'cal', R`Une planète imaginaire est $4$ fois plus loin du Soleil que la Terre. Sa période est de…`, ['8 ans', '4 ans', '16 ans', '64 ans'], R`$T=\sqrt{4^3}=8$ ans, avec la Terre comme référence.`],
  ['geo', 'cou', 'Quelle est la période d’un satellite géostationnaire ?', ['Environ 24 h, la période de rotation de la Terre', '12 h', '92 min', '27 jours'], 'Il doit tourner au même rythme que la Terre.'],
  ['geo', 'jus', 'Où se trouve l’orbite d’un satellite géostationnaire ?', ['Dans le plan de l’équateur', 'Au-dessus des pôles', 'Au-dessus de Paris', 'N’importe où, à 36 000 km'], 'Sinon, il passerait tour à tour au nord et au sud de l’équateur.'],
  ['geo', 'loi', 'Comment calcule-t-on la masse d’une planète à partir d’une de ses lunes ?', [R`$M=\dfrac{4\pi^2r^3}{GT^2}$`, R`$M=\dfrac{GT^2}{4\pi^2r^3}$`, R`$M=\dfrac{4\pi^2T^2}{Gr^3}$`, R`$M=\dfrac{r^3}{T^2}$`], R`On isole $M$ dans la troisième loi de Kepler.`]
],
OFFICIELS: [off('me2', 'Exercice B, mission JUICE autour de Ganymède'), off('ag1', 'Exercice A, Neptune et Triton')],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Un satellite d’observation', min: 30, intro: R`Un satellite observe la Terre depuis une orbite circulaire, à l’altitude $h=800\ \text{km}$.
Données : $G=6{,}67\times10^{-11}\ \text{N}\cdot\text{m}^2\cdot\text{kg}^{-2}$ ; $M_T=5{,}97\times10^{24}\ \text{kg}$ ; $R_T=6{,}37\times10^6\ \text{m}$.`, q: [
  { s: 'gra', q: '**1.** Préciser le système et le référentiel, puis exprimer la force exercée par la Terre sur le satellite.', h: R`Utilise $\vec u_N$, dirigé vers le centre de la Terre.`, c: [R`**Système :** le satellite, de masse $m$. **Référentiel :** géocentrique, supposé galiléen.`, R`$\vec F=G\dfrac{mM_T}{r^2}\,\vec u_N$, avec $r=R_T+h$ et $\vec u_N$ dirigé du satellite vers le centre de la Terre.`], g: [[2, 'Le système et le référentiel sont justes', 'cou'], [2, 'La force est écrite avec un vecteur unitaire bien défini', 'loi'], [1, 'La distance est bien R + h', 'cou']] },
  { s: 'vit', q: '**2.** Montrer que le mouvement est uniforme et établir l’expression de la vitesse.', h: 'Compare l’accélération donnée par Newton et celle du repère de Frenet.', c: [R`**Deuxième loi de Newton :** $m\vec a=G\dfrac{mM_T}{r^2}\,\vec u_N$, donc $\vec a=\dfrac{GM_T}{r^2}\,\vec u_N$.`, R`Sur un cercle, $\vec a=\dfrac{\mathrm dv}{\mathrm dt}\,\vec u_T+\dfrac{v^2}{r}\,\vec u_N$.`, R`Par identification, $\dfrac{\mathrm dv}{\mathrm dt}=0$ : la vitesse est constante, le mouvement est uniforme.`, R`De plus, $\dfrac{v^2}{r}=\dfrac{GM_T}{r^2}$, donc $v=\sqrt{\dfrac{GM_T}{r}}$, car $v>0$.`], g: [[2, 'La deuxième loi de Newton est écrite', 'loi'], [2, 'L’accélération est écrite dans le repère de Frenet', 'loi'], [2, 'J’ai justifié que le mouvement est uniforme', 'jus'], [2, 'L’expression de la vitesse est établie', 'cal']] },
  { s: 'vit', q: '**3.** Calculer cette vitesse.', h: R`Calcule d’abord $r$ en mètres.`, c: [R`$r=6{,}37\times10^6+0{,}800\times10^6=7{,}17\times10^6\ \text{m}$.`, R`$v=\sqrt{\dfrac{6{,}67\times10^{-11}\times5{,}97\times10^{24}}{7{,}17\times10^6}}\approx7{,}45\times10^3\ \text{m/s}$, soit environ **7,5 km/s**.`], g: [[1, 'Le rayon de l’orbite est converti en mètres', 'uni'], [2, 'La vitesse est juste', 'cal']] },
  { s: 'per', q: '**4.** Calculer la période du satellite. Combien de tours fait-il en 24 h ?', h: R`$T=\dfrac{2\pi r}{v}$.`, c: [R`$T=\dfrac{2\pi r}{v}=\dfrac{2\pi\times7{,}17\times10^6}{7{,}45\times10^3}\approx6{,}04\times10^3\ \text{s}$, soit environ 101 min.`, R`$\dfrac{24\times3600}{6{,}04\times10^3}\approx14{,}3$ : il fait un peu plus de **14 tours** par jour.`], g: [[2, 'La période est juste, avec l’unité', 'cal'], [2, 'Le nombre de tours est juste', 'cal']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Peser Mars grâce à ses lunes', min: 35, intro: R`Phobos et Deimos sont deux satellites naturels de Mars. On suppose leurs orbites circulaires et le référentiel lié au centre de Mars galiléen.
Données : rayon de l’orbite de Phobos $r_P=9{,}38\times10^6\ \text{m}$ ; période de Phobos $T_P=7\ \text{h}\ 39\ \text{min}$ ; rayon de l’orbite de Deimos $r_D=2{,}35\times10^7\ \text{m}$ ; $G=6{,}67\times10^{-11}\ \text{N}\cdot\text{m}^2\cdot\text{kg}^{-2}$ ; période de rotation de Mars sur elle-même : $24\ \text{h}\ 37\ \text{min}$.`, q: [
  { s: 'gra', q: R`**1.** Représenter sur un schéma Mars, Phobos, le vecteur $\vec u_N$ et la force $\vec F$ exercée par Mars. Donner l’expression vectorielle de $\vec F$.`, h: 'La force est attractive.', c: [R`Sur le schéma, $\vec u_N$ et $\vec F$ partent de Phobos et sont dirigés vers le centre de Mars.`, R`$\vec F=G\dfrac{mM}{r_P^2}\,\vec u_N$, avec $m$ la masse de Phobos et $M$ celle de Mars.`], g: [[2, 'Le schéma est juste', 'sch'], [2, 'L’expression vectorielle est juste', 'loi']] },
  { s: 'vit', q: R`**2.** Montrer que la vitesse de Phobos est constante et que $v=\sqrt{\dfrac{GM}{r_P}}$.`, h: 'Deuxième loi de Newton, puis repère de Frenet.', c: [R`**Système :** Phobos. **Deuxième loi de Newton :** $m\vec a=G\dfrac{mM}{r_P^2}\,\vec u_N$, donc $\vec a=\dfrac{GM}{r_P^2}\,\vec u_N$.`, R`Dans le repère de Frenet, $\vec a=\dfrac{\mathrm dv}{\mathrm dt}\,\vec u_T+\dfrac{v^2}{r_P}\,\vec u_N$.`, R`Par identification : $\dfrac{\mathrm dv}{\mathrm dt}=0$, donc $v$ est constante ; et $\dfrac{v^2}{r_P}=\dfrac{GM}{r_P^2}$, donc $v=\sqrt{\dfrac{GM}{r_P}}$.`], g: [[1.5, 'La deuxième loi de Newton est écrite', 'loi'], [1.5, 'Le repère de Frenet est utilisé', 'loi'], [2, 'Les deux conclusions sont justifiées', 'jus']] },
  { s: 'per', q: R`**3.** En déduire que $\dfrac{T_P^2}{r_P^3}=\dfrac{4\pi^2}{GM}$.`, h: 'Exprime la vitesse avec la période.', c: [R`Le mouvement est circulaire uniforme, donc $v=\dfrac{2\pi r_P}{T_P}$.`, R`D’où $\dfrac{4\pi^2r_P^2}{T_P^2}=\dfrac{GM}{r_P}$, puis $\dfrac{T_P^2}{r_P^3}=\dfrac{4\pi^2}{GM}$. C’est la troisième loi de Kepler.`], g: [[1.5, 'La vitesse est exprimée avec la période', 'loi'], [1.5, 'Le calcul littéral est mené jusqu’au bout', 'cal']] },
  { s: 'geo', q: '**4.** Calculer la masse de Mars.', h: 'Convertis la période en secondes.', c: [R`$T_P=7\times3600+39\times60=27\,540\ \text{s}$.`, R`$M=\dfrac{4\pi^2r_P^3}{GT_P^2}=\dfrac{4\pi^2\times(9{,}38\times10^6)^3}{6{,}67\times10^{-11}\times27\,540^2}\approx6{,}44\times10^{23}\ \text{kg}$.`, 'La masse de Mars vaut environ **6,4 × 10²³ kg**, près de dix fois moins que celle de la Terre.'], g: [[1, 'La période est convertie en secondes', 'uni'], [1, 'La masse est isolée', 'cal'], [2, 'La valeur est juste, avec l’unité', 'cal']] },
  { s: 'loi', q: '**5.** Sans utiliser la masse de Mars, calculer la période de Deimos.', h: 'Le quotient est le même pour les deux lunes.', c: [R`Troisième loi de Kepler : $\dfrac{T_D^2}{r_D^3}=\dfrac{T_P^2}{r_P^3}$, donc $T_D=T_P\left(\dfrac{r_D}{r_P}\right)^{3/2}$.`, R`$T_D=27\,540\times\left(\dfrac{2{,}35\times10^7}{9{,}38\times10^6}\right)^{3/2}\approx1{,}09\times10^5\ \text{s}$, soit environ **30 h**.`], g: [[1, 'La loi est écrite pour les deux lunes', 'loi'], [1, 'La valeur est juste', 'cal']] },
  { s: 'geo', q: '**6.** Vu depuis Mars, Phobos reste-t-il immobile dans le ciel ? Justifier.', h: 'Compare les deux périodes.', c: [R`Un satellite reste au-dessus d’un même point si sa période est égale à la période de rotation de la planète.`, R`Or $7\ \text{h}\ 39\ \text{min}\neq24\ \text{h}\ 37\ \text{min}$ : Phobos **n’est pas immobile** dans le ciel de Mars. Il tourne plus vite que la planète.`], g: [[1, 'La condition sur les périodes est écrite', 'cou'], [1, 'La conclusion est justifiée', 'jus']] }] }
]
};
