CH.h9 = {
slug: 'ondes', court: 'la diffraction et les interférences', sur: 'sur la diffraction et les interférences', debut: 'Commence la diffraction et les interférences', src: ['progh'], ess: 2,
note: 'Les montages et leurs mesures sont inventés pour l’appli.',
act: { af: 60, dm: 0 },
ACT: {
  fente() {
    const a = act.af, L = 2 * 633e-9 * 2 / (a * 1e-6) * 100, k = 16, X = v => 160 + v * k; let g = ''; for (let i = -75; i <= 75; i++) { const x = i * .125, u = Math.PI * a * 1e-6 * x / 100 / (2 * 633e-9), v = Math.abs(u) < 1e-6 ? 1 : (Math.sin(u) / u) ** 2; g += `<rect x="${X(x) - 1.1}" y="20" width="2.4" height="50" fill="var(--orange)" opacity="${Math.min(1, v * 2.2).toFixed(3)}"/>`; }
    return `<h3>Rétrécis la fente</h3><p>Laser rouge de 633 nm, écran à 2,0 m.</p><svg viewBox="0 0 320 120" role="img" aria-label="Figure de diffraction, tache centrale de ${nb(L, 1)} cm">${g}<path d="M${X(-L / 2)} 84H${X(L / 2)}" stroke="var(--bleu)" stroke-width="3"/><path d="M${X(-L / 2)} 77V91M${X(L / 2)} 77V91" stroke="var(--bleu)" stroke-width="2"/><text x="160" y="108" text-anchor="middle">tache centrale</text></svg><label>Largeur de la fente : <b>${a} µm</b><input type="range" data-i="af" min="30" max="200" step="10" value="${a}"></label><p>Largeur de la tache centrale : <b>${nb(L, 1)} cm</b>. Plus la fente est fine, plus la tache est large.</p>`;
  },
  interf() {
    const d = act.dm / 4, X = t => 20 + t * 95, A = 2 * Math.abs(Math.cos(Math.PI * d)); const on = (y, a, ph, c, w) => { let p = ''; for (let i = 0; i <= 150; i++) p += (i ? 'L' : 'M') + X(i / 50).toFixed(1) + ' ' + (y - a * Math.sin(2 * Math.PI * (i / 50 - ph))).toFixed(1); return `<path d="${p}" fill="none" stroke="var(--${c})" stroke-width="${w}"/>`; };
    return `<h3>Décale une onde</h3><svg viewBox="0 0 320 170" role="img" aria-label="Superposition de deux ondes décalées">${on(35, 18, 0, 'bleu', 2)}${on(35, 18, d, 'orange', 2)}${on(120, 18 * 2 * Math.cos(Math.PI * d), d / 2, 'vert', 3)}<text x="20" y="80">Somme :</text></svg><label>Différence de marche : <b>${nb(d, 2)} λ</b><input type="range" data-i="dm" min="0" max="8" step="1" value="${act.dm}"></label><p>${act.dm % 4 === 0 ? 'Les crêtes coïncident : interférences <b>constructives</b>.' : act.dm % 4 === 2 ? 'Une crête rencontre un creux : interférences <b>destructives</b>.' : 'Situation intermédiaire.'} Amplitude : ${nb(A, 2)} fois celle d’une onde.</p>`;
  }
},
COMP: {
  dif: ['Diffraction', 1, 'Refais la relation entre la largeur de la tache, la distance et la fente.'],
  con: ['Conditions d’interférences', 2, 'Écris les deux conditions sur la différence de marche et place-les sur un schéma.'],
  itf: ['Interfrange', 3, 'Mesure un interfrange sur plusieurs franges, puis calcule la longueur d’onde.']
},
LECONS: [
{ t: 'La diffraction', min: 9, b: [
  ['def', 'Diffraction', R`Étalement des directions de propagation d’une onde quand elle rencontre une ouverture ou un obstacle. La longueur d’onde et la fréquence ne changent pas.`],
  ['p', R`Elle est d’autant plus marquée que la taille $a$ de l’ouverture est petite, c’est-à-dire du même ordre de grandeur que la longueur d’onde $\lambda$. Pour la lumière, on l’observe encore quand $a$ vaut une centaine de fois $\lambda$.`],
  ['th', 'Angle caractéristique', R`Pour une onde lumineuse et une fente de largeur $a$ : $\theta=\dfrac\lambda a$, avec $\theta$ en radians. C’est le demi-angle entre le centre et la première extinction.`],
  ['act', 'fente'],
  ['dem', 'Largeur de la tache centrale', [R`Sur un écran à la distance $D$, la tache centrale a une largeur $L$. Dans le triangle rectangle : $\tan\theta=\dfrac{L/2}D$.`, R`$\theta$ est petit, donc $\tan\theta\approx\theta$ : $\dfrac\lambda a=\dfrac L{2D}$, soit $L=\dfrac{2\lambda D}a$.`]],
  ['ex', R`$\lambda=633\ \text{nm}$, $D=2{,}00\ \text m$, $L=3{,}2\ \text{cm}$. Quelle est la largeur de la fente ?`, [R`$a=\dfrac{2\lambda D}L=\dfrac{2\times633\times10^{-9}\times2{,}00}{3{,}2\times10^{-2}}\approx7{,}9\times10^{-5}\ \text m=79\ \text{µm}$.`]],
  ['p', '**Conséquences :** le son contourne une porte entrouverte ; la netteté d’un appareil photo ou d’un télescope est limitée ; un fil fin produit la même figure qu’une fente de même largeur.'],
  ['piege', R`Le facteur $2$ : $\theta$ correspond à la **moitié** de la tache centrale.`]],
  k: { q: 'On remplace le laser rouge par un laser bleu. La tache centrale…', o: ['rétrécit', 's’élargit', 'ne change pas'], e: 'La longueur d’onde du bleu est plus petite.' } },
{ t: 'Superposer deux ondes', min: 10, b: [
  ['def', 'Interférences', 'Superposition de deux ondes de même fréquence, dont le décalage est constant. Selon l’endroit, elles se renforcent ou se compensent.'],
  ['def', 'Différence de marche', R`En un point $M$, avec deux sources $S_1$ et $S_2$ : $\delta=S_2M-S_1M$. C’est la différence des distances parcourues.`],
  ['th', 'Conditions, pour deux sources en phase', R`**Constructives** (amplitude maximale) : $\delta=k\lambda$, avec $k\in\mathbb Z$.
**Destructives** (amplitude minimale) : $\delta=\left(k+\dfrac12\right)\lambda$, avec $k\in\mathbb Z$.`],
  ['act', 'interf'],
  ['dem', 'D’où viennent ces conditions', [R`Les deux ondes partent en phase et vont à la même vitesse. Celle qui parcourt $\delta$ de plus arrive avec un retard $\dfrac\delta v$.`, R`Si ce retard est un nombre entier de périodes $kT$, les ondes arrivent en phase : $\delta=k\,vT=k\lambda$.`, R`Si le retard est $\left(k+\dfrac12\right)T$, elles arrivent en opposition de phase.`]],
  ['ex', R`Deux haut-parleurs en phase émettent un son de $680\ \text{Hz}$ ; $v=340\ \text{m/s}$. Un auditeur est à $3{,}00\ \text m$ de l’un et à $3{,}75\ \text m$ de l’autre. Qu’entend-il ?`, [R`$\lambda=\dfrac vf=\dfrac{340}{680}=0{,}500\ \text m$ et $\delta=0{,}75\ \text m$.`, R`$\dfrac\delta\lambda=1{,}5=1+\dfrac12$ : interférences **destructives**, le son est très affaibli.`]],
  ['p', '**Conséquences :** casques à réduction de bruit, couleurs d’une bulle de savon, zones de mauvaise réception.'],
  ['piege', R`Calcule toujours $\dfrac\delta\lambda$ : un entier donne du constructif, un demi-entier du destructif.`]],
  k: { q: R`$\delta=2\lambda$. Les interférences sont…`, o: ['constructives', 'destructives', 'impossibles'], e: R`$\delta$ est un multiple entier de $\lambda$.` } },
{ t: 'Les fentes d’Young et l’interfrange', min: 9, b: [
  ['p', 'On éclaire deux fentes très proches avec un laser. Sur l’écran, on voit des **franges** alternativement brillantes et sombres, régulièrement espacées.'],
  ['def', 'Interfrange', R`Distance $i$ entre les milieux de deux franges consécutives de même nature.`],
  ['th', 'Expression, donnée au bac', R`$i=\dfrac{\lambda D}b$, avec $b$ la distance entre les fentes et $D$ la distance entre les fentes et l’écran, $D$ très grand devant $b$.`],
  ['meth', 'mesurer un interfrange', R`1. Mesure la distance couvrant **plusieurs** interfranges, par exemple $10$.
2. Divise par ce nombre : l’incertitude est divisée aussi.
3. Attention au comptage : $11$ franges brillantes délimitent $10$ interfranges.`],
  ['ex', R`$b=0{,}20\ \text{mm}$, $D=1{,}80\ \text m$. On mesure $10$ interfranges sur $5{,}85\ \text{cm}$. Calculer $\lambda$.`, [R`$i=5{,}85\ \text{mm}$.`, R`$\lambda=\dfrac{ib}D=\dfrac{5{,}85\times10^{-3}\times0{,}20\times10^{-3}}{1{,}80}=6{,}5\times10^{-7}\ \text m=650\ \text{nm}$ : c’est un laser rouge.`]],
  ['tab', 'Ne pas confondre', [['Diffraction', 'Une fente : une tache centrale large, deux fois plus large que les autres'], ['Interférences', 'Deux fentes : des franges fines et régulières, à l’intérieur de la tache de diffraction']]],
  ['piege', R`Convertis tout en mètres : $b$ est souvent en mm, $i$ en mm et $\lambda$ en nm.`]],
  k: { q: 'On éloigne l’écran. L’interfrange…', o: ['augmente', 'diminue', 'ne change pas'], e: R`$i$ est proportionnel à $D$.` } }
],
QUESTIONS: [
  ['dif', 'cou', 'Quand la diffraction est-elle la plus marquée ?', ['Quand l’ouverture est petite', 'Quand l’ouverture est grande', 'Quand l’onde est intense', 'Quand l’écran est proche'], R`On compare $a$ à $\lambda$.`],
  ['dif', 'loi', 'Quelle est l’unité de θ dans la relation θ = λ/a ?', ['Le radian', 'Le degré', 'Le mètre', 'Le nanomètre'], 'La relation vient d’une approximation des petits angles.'],
  ['dif', 'cal', R`$\lambda=600\ \text{nm}$ et $a=0{,}10\ \text{mm}$. Que vaut $\theta$ ?`, [R`$6{,}0\times10^{-3}\ \text{rad}$`, R`$6{,}0\ \text{rad}$`, R`$6{,}0\times10^{-6}\ \text{rad}$`, R`$1{,}7\times10^2\ \text{rad}$`], R`$\dfrac{600\times10^{-9}}{1{,}0\times10^{-4}}$.`],
  ['dif', 'jus', 'Pourquoi entend-on quelqu’un derrière une porte entrouverte sans le voir ?', ['La longueur d’onde du son est comparable à l’ouverture', 'Le son va plus vite', 'La lumière est absorbée par l’air', 'Le son est plus intense'], 'La lumière a une longueur d’onde bien trop petite pour s’étaler autant.'],
  ['con', 'loi', 'À quelle condition les interférences sont-elles constructives ?', [R`$\delta=k\lambda$`, R`$\delta=\left(k+\dfrac12\right)\lambda$`, R`$\delta=\dfrac\lambda k$`, R`$\delta=\dfrac\lambda4$`], R`$k$ est un entier relatif, les sources sont en phase.`],
  ['con', 'cal', R`$\lambda=2{,}0\ \text{cm}$ et $\delta=5{,}0\ \text{cm}$. Quel type d’interférences ?`, ['Destructives', 'Constructives', 'Aucune', 'On ne peut pas savoir'], R`$\dfrac\delta\lambda=2{,}5$.`],
  ['con', 'jus', 'Sur la médiatrice de deux sources en phase, les interférences sont…', ['constructives', 'destructives', 'nulles', 'variables avec le temps'], R`Les distances sont égales, donc $\delta=0$.`],
  ['con', 'cou', 'Deux ondes donnent des interférences stables si elles ont…', ['la même fréquence et un décalage constant', 'la même intensité seulement', 'des fréquences différentes', 'des directions opposées'], 'Sinon, le renforcement change sans cesse de place.'],
  ['itf', 'cal', R`$i=\dfrac{\lambda D}b$. On double $b$. L’interfrange…`, ['est divisé par deux', 'double', 'ne change pas', 'est multiplié par quatre'], 'Des fentes plus écartées donnent des franges plus serrées.'],
  ['itf', 'jus', 'Pourquoi mesurer 10 interfranges plutôt qu’un seul ?', ['Pour réduire l’incertitude', 'Pour augmenter l’interfrange', 'Pour voir la diffraction', 'Pour changer la longueur d’onde'], 'L’erreur de lecture est divisée par 10.'],
  ['itf', 'cal', R`$8$ franges brillantes consécutives sont réparties sur $21\ \text{mm}$, de la première à la dernière. Que vaut $i$ ?`, [R`$3{,}0\ \text{mm}$`, R`$2{,}6\ \text{mm}$`, R`$21\ \text{mm}$`, R`$2{,}3\ \text{mm}$`], R`Huit franges délimitent sept intervalles.`]
],
OFFICIELS: [],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Mesurer un cheveu', min: 25, intro: R`Un laser de longueur d’onde $\lambda=650\ \text{nm}$ éclaire un fil de diamètre $a$. Un écran est placé à $D=1{,}60\ \text m$. La figure est la même qu’avec une fente de largeur $a$.`, q: [
  { s: 'dif', q: '**1.** Nommer le phénomène et dire ce que l’on voit sur l’écran.', h: 'Une onde rencontre un obstacle fin.', c: ['C’est la **diffraction**. On voit une tache centrale brillante, et de part et d’autre des taches deux fois moins larges et moins lumineuses. La figure est perpendiculaire au fil.'], g: [[2, 'Le phénomène est nommé', 'cou'], [2, 'La figure est décrite', 'sch']] },
  { s: 'dif', q: R`**2.** Montrer que $L=\dfrac{2\lambda D}a$, où $L$ est la largeur de la tache centrale.`, h: 'Petits angles et triangle rectangle.', c: [R`$\theta=\dfrac\lambda a$. Dans le triangle rectangle formé par l’axe et le bord de la tache : $\tan\theta=\dfrac L{2D}$.`, R`Comme $\theta$ est petit, $\tan\theta\approx\theta$, avec $\theta$ en radians. Donc $\dfrac\lambda a=\dfrac L{2D}$ et $L=\dfrac{2\lambda D}a$.`], g: [[2, 'Le triangle et l’approximation sont justifiés', 'jus'], [3, 'La relation est démontrée', 'loi']] },
  { s: 'dif', q: R`**3.** Un fil de $80\ \text{µm}$ donne quelle largeur de tache centrale ?`, h: 'Convertis en mètres.', c: [R`$L=\dfrac{2\times650\times10^{-9}\times1{,}60}{80\times10^{-6}}=2{,}6\times10^{-2}\ \text m=2{,}6\ \text{cm}$.`], g: [[3, 'La valeur est juste, avec les conversions', 'uni']] },
  { s: 'dif', q: R`**4.** Avec un cheveu, on mesure $L=3{,}4\ \text{cm}$. Quel est son diamètre ?`, h: R`Isole $a$.`, c: [R`$a=\dfrac{2\lambda D}L=\dfrac{2\times650\times10^{-9}\times1{,}60}{3{,}4\times10^{-2}}\approx6{,}1\times10^{-5}\ \text m=61\ \text{µm}$.`], g: [[4, 'Le diamètre est juste', 'cal']] },
  { s: 'dif', q: R`**5.** La lecture de $L$ se fait à $1\ \text{mm}$ près. Comment améliorer la mesure ?`, h: R`Sur quelle grandeur peut-on agir pour agrandir $L$ ?`, c: ['On éloigne l’écran : la tache est plus large, donc l’erreur relative de lecture diminue. On peut aussi mesurer la position de plusieurs extinctions.'], g: [[4, 'La proposition est justifiée', 'jus']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Deux fentes et deux haut-parleurs', min: 35, intro: R`**Partie A.** Un laser éclaire deux fentes distantes de $b=0{,}25\ \text{mm}$. L’écran est à $D=2{,}00\ \text m$. On mesure $12$ interfranges sur $5{,}1\ \text{cm}$. On donne $i=\dfrac{\lambda D}b$.
**Partie B.** Deux haut-parleurs $S_1$ et $S_2$, en phase, émettent un son de fréquence $f=850\ \text{Hz}$. La vitesse du son est $340\ \text{m/s}$.`, q: [
  { s: 'con', q: '**A.1.** Expliquer l’existence des franges brillantes et des franges sombres.', h: 'Parle de différence de marche.', c: ['Les deux fentes se comportent comme deux sources synchrones. Leurs ondes se superposent sur l’écran : ce sont des **interférences**.', R`Franges brillantes : $\delta=k\lambda$, interférences constructives. Franges sombres : $\delta=\left(k+\dfrac12\right)\lambda$, interférences destructives, avec $k$ entier relatif.`], g: [[2, 'La superposition est expliquée', 'cou'], [2, 'Les deux conditions sont écrites', 'loi']] },
  { s: 'itf', q: '**A.2.** Calculer l’interfrange, puis la longueur d’onde du laser.', h: 'Divise par 12.', c: [R`$i=\dfrac{51}{12}=4{,}25\ \text{mm}$.`, R`$\lambda=\dfrac{ib}D=\dfrac{4{,}25\times10^{-3}\times0{,}25\times10^{-3}}{2{,}00}\approx5{,}3\times10^{-7}\ \text m=530\ \text{nm}$ : c’est un laser **vert**.`], g: [[2, 'L’interfrange est juste', 'cal'], [3, 'La longueur d’onde est juste, avec les conversions', 'uni']] },
  { s: 'itf', q: '**A.3.** Comment varie l’interfrange si l’on utilise un laser rouge ?', h: 'La longueur d’onde du rouge est plus grande.', c: [R`$i$ est proportionnel à $\lambda$. Le rouge a une longueur d’onde plus grande que le vert, donc l’interfrange **augmente**.`], g: [[2, 'La réponse s’appuie sur la relation', 'jus']] },
  { s: 'con', q: '**B.1.** Calculer la longueur d’onde du son.', h: R`$\lambda=\dfrac vf$.`, c: [R`$\lambda=\dfrac{340}{850}=0{,}400\ \text m$.`], g: [[2, 'La longueur d’onde est juste', 'cal']] },
  { s: 'con', q: R`**B.2.** Un auditeur est à $4{,}20\ \text m$ de $S_1$ et à $5{,}00\ \text m$ de $S_2$. Un autre est à $3{,}00\ \text m$ de $S_1$ et à $4{,}00\ \text m$ de $S_2$. Lequel entend le son le plus fort ?`, h: R`Calcule $\dfrac\delta\lambda$ pour chacun.`, c: [R`Premier : $\delta=0{,}80\ \text m$, $\dfrac\delta\lambda=2$, entier : interférences **constructives**.`, R`Second : $\delta=1{,}00\ \text m$, $\dfrac\delta\lambda=2{,}5$, demi-entier : interférences **destructives**.`, 'Le premier entend le son le plus fort.'], g: [[3, 'Les deux rapports sont calculés', 'cal'], [2, 'La conclusion est justifiée', 'jus']] },
  { s: 'con', q: '**B.3.** Citer une application des interférences destructives.', h: 'Pense à un casque.', c: ['Un casque à réduction de bruit capte le bruit extérieur et émet une onde en opposition de phase. Les deux ondes se compensent près de l’oreille.'], g: [[2, 'L’application est expliquée', 'cou']] }] }
]
};
