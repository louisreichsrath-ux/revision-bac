CH.s4 = {
slug: 'circuits', court: 'les circuits électriques', sur: 'sur les circuits électriques', debut: 'Commence les circuits électriques', src: ['progs'], ess: 3,
note: 'Les montages et leurs valeurs sont inventés pour l’appli.',
act: { al: 60 },
ACT: {
  hacheur() {
    const a = act.al / 100, X = t => 35 + t * 90, Y = v => 130 - v * 100; let p = `M${X(0)} ${Y(0)}`; for (let i = 0; i < 3; i++) p += `V${Y(1)}H${X(i + a)}V${Y(a === 1 ? 1 : 0)}H${X(i + 1)}`;
    return `<h3>Régler une tension moyenne</h3><svg viewBox="0 0 320 160" role="img" aria-label="Tension découpée et sa valeur moyenne"><path d="M35 140V15M30 130H312" stroke="var(--encre)"/><path d="${p}" fill="none" stroke="var(--bleu)" stroke-width="3"/><path d="M35 ${Y(a)}H305" stroke="var(--orange)" stroke-width="3" stroke-dasharray="6 4"/><text x="4" y="${Y(1) + 4}">24 V</text><text x="14" y="134">0</text><text x="${X(1) - 3}" y="150">T</text><text x="${X(2) - 6}" y="150">2T</text></svg><label>Rapport cyclique α : <b>${nb(a, 2)}</b><input type="range" data-i="al" min="0" max="100" step="5" value="${act.al}"></label><p>L’interrupteur est fermé pendant ${act.al} % de la période. Tension moyenne : α × 24 = <b>${nb(a * 24, 1)} V</b>.</p>`;
  }
},
COMP: {
  kir: ['Lois de Kirchhoff', 1, 'Fléche les courants et les tensions avant d’écrire la moindre équation.'],
  com: ['Lois des composants', 2, 'Récite les lois de la résistance, du condensateur et de la bobine.'],
  sig: ['Signaux et hacheur', 3, 'Calcule trois tensions moyennes avec des rapports cycliques différents.'],
  mot: ['Moteur à courant continu', 4, 'Redessine le modèle du moteur et calcule E, puis la vitesse.']
},
LECONS: [
{ t: 'Nœuds et mailles', min: 8, b: [
  ['def', 'Intensité et tension', R`L’intensité $I$ (A) est un débit de charges **à travers** un composant. La tension $U$ (V) est une différence de potentiel **entre** deux points.`],
  ['th', 'Loi des nœuds', 'La somme des intensités qui arrivent à un nœud est égale à la somme de celles qui en repartent.'],
  ['th', 'Loi des mailles', 'Le long d’une maille parcourue dans un sens choisi, la somme algébrique des tensions est nulle.'],
  ['meth', 'écrire une loi des mailles', '1. Flèche les courants, puis les tensions.\n2. Choisis un sens de parcours.\n3. Compte + les tensions fléchées dans ce sens, − les autres.\n4. Écris que la somme est nulle.'],
  ['ex', R`Un générateur de $12\ \text V$ alimente en série deux résistances de $100\ \Omega$ et $140\ \Omega$. Calculer l’intensité et la tension aux bornes de la seconde.`, [R`Loi des mailles : $12-100I-140I=0$, donc $I=\dfrac{12}{240}=0{,}050\ \text A$.`, R`$U_2=140\times0{,}050=7{,}0\ \text V$.`]],
  ['th', 'Pont diviseur de tension', R`Deux résistances en série sous la tension $U$, **sans** courant prélevé entre elles : $U_2=U\times\dfrac{R_2}{R_1+R_2}$.`],
  ['piege', 'Le pont diviseur n’est valable que si rien ne prélève de courant au point milieu, ou si ce courant est négligeable.']],
  k: { q: R`$3\ \text A$ arrivent à un nœud, $1\ \text A$ repart dans une branche. Et dans l’autre ?`, o: [R`$2\ \text A$`, R`$4\ \text A$`, R`$3\ \text A$`], e: R`$3=1+I$.` } },
{ t: 'Les composants et leurs lois', min: 9, b: [
  ['tab', 'En convention récepteur', [['Résistance', R`$u=Ri$`], ['Condensateur', R`$i=C\dfrac{\mathrm du}{\mathrm dt}$`], ['Bobine', R`$u=L\dfrac{\mathrm di}{\mathrm dt}$`], ['Diode parfaite', 'Passante : tension nulle. Bloquée : courant nul.'], ['Interrupteur parfait', 'Fermé : tension nulle. Ouvert : courant nul.']]],
  ['p', R`**Associations de résistances.** En série : $R=R_1+R_2$. En parallèle : $\dfrac1R=\dfrac1{R_1}+\dfrac1{R_2}$, soit $R=\dfrac{R_1R_2}{R_1+R_2}$.`],
  ['p', R`**Continuité.** La tension d’un condensateur ne peut pas changer brutalement ; le courant d’une bobine non plus. C’est pourquoi une bobine **lisse** le courant et un condensateur **lisse** la tension.`],
  ['ex', R`Une DEL demande $20\ \text{mA}$ sous $2{,}0\ \text V$. Elle est alimentée en $5{,}0\ \text V$. Quelle résistance placer en série ?`, [R`Loi des mailles : $5{,}0=U_R+2{,}0$, donc $U_R=3{,}0\ \text V$.`, R`$R=\dfrac{3{,}0}{0{,}020}=150\ \Omega$.`]],
  ['p', R`**Effet Joule :** la puissance dissipée par une résistance est $P=RI^2=\dfrac{U^2}R$.`],
  ['piege', R`Convertis les milliampères : $20\ \text{mA}=0{,}020\ \text A$. Sinon, la résistance est fausse d’un facteur mille.`]],
  k: { q: R`Deux résistances de $100\ \Omega$ en parallèle équivalent à…`, o: [R`$50\ \Omega$`, R`$200\ \Omega$`, R`$100\ \Omega$`], e: 'En parallèle, la résistance équivalente est plus petite que chacune.' } },
{ t: 'Signaux périodiques et hacheur', min: 9, b: [
  ['tab', 'Décrire un signal', [['Fréquence', R`$f=\dfrac1T$, en hertz`], ['Valeur moyenne', R`$\langle u\rangle=\dfrac1T\displaystyle\int_0^Tu(t)\,\mathrm dt$`], ['Valeur efficace', 'La tension continue qui chaufferait autant une résistance'], ['Sinusoïde', R`$U_{\text{eff}}=\dfrac{U_{\max}}{\sqrt2}$`]]],
  ['def', 'Hacheur série', R`Un interrupteur commandé relie la source au moteur pendant la durée $\alpha T$, puis s’ouvre. $\alpha$ est le **rapport cyclique**, entre $0$ et $1$.`],
  ['th', 'Tension moyenne d’un hacheur série', R`Pour un interrupteur parfait et une tension nulle quand il est ouvert : $\langle u\rangle=\alpha U$.`],
  ['act', 'hacheur'],
  ['p', R`**Réseau triphasé :** trois tensions sinusoïdales décalées d’un tiers de période. La tension entre deux phases vaut $U=\sqrt3\,V$. En France, $V\approx230\ \text V$ et $U\approx400\ \text V$.`],
  ['piege', R`Une sinusoïde centrée a une valeur moyenne **nulle**, mais une valeur efficace non nulle.`]],
  k: { q: R`Un hacheur alimenté en $48\ \text V$ a un rapport cyclique de $0{,}25$. Tension moyenne ?`, o: [R`$12\ \text V$`, R`$36\ \text V$`, R`$192\ \text V$`], e: R`$0{,}25\times48$.` } },
{ t: 'Le moteur à courant continu', min: 10, b: [
  ['p', R`En régime permanent, un moteur à courant continu se modélise par une résistance $R$ en série avec une force électromotrice $E$, proportionnelle à la vitesse.`],
  ['th', 'Équations du moteur', R`$U=E+RI$
$E=k\,\omega$ et $C_{\text{em}}=k\,I$
$k$ s’exprime en $\text V\cdot\text s/\text{rad}$, ou en $\text N\cdot\text m/\text A$ : c’est la même valeur. $C_{\text{em}}$ est le couple électromagnétique.`],
  ['tab', 'Trois situations', [['Démarrage', R`$\omega=0$, donc $E=0$ et $I=\dfrac UR$ : courant très fort`], ['À vide', R`$I\approx0$, donc $\omega\approx\dfrac Uk$ : vitesse maximale`], ['En charge', R`$I=\dfrac Ck$, puis $E=U-RI$, puis $\omega=\dfrac Ek$`]]],
  ['ex', R`$U=12\ \text V$, $R=0{,}50\ \Omega$, $k=0{,}030\ \text V\cdot\text s/\text{rad}$. Le couple est de $0{,}12\ \text N\cdot\text m$. Quelle est la vitesse ?`, [R`$I=\dfrac Ck=\dfrac{0{,}12}{0{,}030}=4{,}0\ \text A$.`, R`$E=U-RI=12-0{,}50\times4{,}0=10\ \text V$.`, R`$\omega=\dfrac Ek=\dfrac{10}{0{,}030}\approx333\ \text{rad/s}$, soit environ $3180\ \text{tr/min}$.`]],
  ['p', 'Le **couple** fixe le courant, la **tension** fixe surtout la vitesse. C’est pour cela qu’un hacheur règle la vitesse.'],
  ['piege', R`$P=UI$ est la puissance **absorbée**. La puissance électromagnétique est $EI=C_{\text{em}}\,\omega$. La différence, $RI^2$, est perdue par effet Joule.`]],
  k: { q: 'Au démarrage, pourquoi le courant est-il très fort ?', o: ['La force électromotrice est nulle', 'La résistance est nulle', 'La tension augmente'], e: R`$\omega=0$, donc $E=0$ et $I=\dfrac UR$.` } }
],
QUESTIONS: [
  ['kir', 'loi', 'Que dit la loi des mailles ?', ['La somme algébrique des tensions est nulle', 'La somme des courants est nulle', 'Les tensions sont égales', 'La puissance est constante'], 'On compte + ou − selon le sens de parcours.'],
  ['kir', 'cal', R`Pont diviseur : $U=10\ \text V$, $R_1=3\ \text k\Omega$, $R_2=2\ \text k\Omega$. Que vaut $U_2$ ?`, [R`$4\ \text V$`, R`$6\ \text V$`, R`$5\ \text V$`, R`$2\ \text V$`], R`$10\times\dfrac25$.`],
  ['kir', 'jus', 'Quand le pont diviseur de tension est-il valable ?', ['Quand le courant prélevé au point milieu est négligeable', 'Toujours', 'Quand les résistances sont égales', 'En courant alternatif seulement'], 'Sinon, les deux résistances n’ont pas le même courant.'],
  ['kir', 'cal', R`Un générateur de $9\ \text V$ alimente en série $R=100\ \Omega$ et une DEL sous $3\ \text V$. Quelle est l’intensité ?`, [R`$60\ \text{mA}$`, R`$90\ \text{mA}$`, R`$30\ \text{mA}$`, R`$600\ \text{mA}$`], R`$\dfrac{9-3}{100}=0{,}060\ \text A$.`],
  ['com', 'loi', 'Quelle est la loi du condensateur, en convention récepteur ?', [R`$i=C\dfrac{\mathrm du}{\mathrm dt}$`, R`$u=C\dfrac{\mathrm di}{\mathrm dt}$`, R`$u=Ci$`, R`$i=Cu$`], R`En continu établi, $u$ est constante et $i=0$.`],
  ['com', 'jus', 'Quel composant lisse un courant ?', ['Une bobine', 'Une résistance', 'Une diode', 'Un interrupteur'], 'Son courant ne peut pas varier brutalement.'],
  ['com', 'cal', R`Une résistance de $2\ \Omega$ est traversée par $5\ \text A$. Quelle puissance dissipe-t-elle ?`, [R`$50\ \text W$`, R`$10\ \text W$`, R`$20\ \text W$`, R`$12{,}5\ \text W$`], R`$P=RI^2=2\times25$.`],
  ['sig', 'cal', R`Un signal a une période de $2\ \text{ms}$. Quelle est sa fréquence ?`, [R`$500\ \text{Hz}$`, R`$0{,}5\ \text{Hz}$`, R`$2\ \text{kHz}$`, R`$50\ \text{Hz}$`], R`$\dfrac1{2\times10^{-3}}$.`],
  ['sig', 'cal', R`On veut $9\ \text V$ de moyenne à partir de $12\ \text V$. Quel rapport cyclique ?`, [R`$0{,}75$`, R`$1{,}33$`, R`$0{,}25$`, R`$0{,}9$`], R`$\alpha=\dfrac9{12}$.`],
  ['sig', 'cou', R`Une sinusoïde a pour amplitude $325\ \text V$. Quelle est sa valeur efficace ?`, [R`Environ $230\ \text V$`, R`$0\ \text V$`, R`Environ $163\ \text V$`, R`Environ $460\ \text V$`], R`$\dfrac{325}{\sqrt2}\approx230$.`],
  ['mot', 'loi', 'Dans un moteur à courant continu, le couple est proportionnel…', ['au courant', 'à la vitesse', 'à la tension', 'à la résistance'], R`$C_{\text{em}}=kI$, et $E=k\omega$.`],
  ['mot', 'cal', R`$U=24\ \text V$, $R=2\ \Omega$, $I=3\ \text A$. Que vaut $E$ ?`, [R`$18\ \text V$`, R`$30\ \text V$`, R`$6\ \text V$`, R`$24\ \text V$`], R`$E=U-RI$.`],
  ['mot', 'jus', 'Un moteur est bloqué sous tension. Quel est le risque ?', ['Un échauffement dû à un courant très fort', 'Une vitesse trop grande', 'Aucun, le courant est nul', 'Une tension trop faible'], R`$E=0$, donc $I=\dfrac UR$ est maximal.`]
],
OFFICIELS: [off('g2', 'Modèle d’un moteur, rotor bloqué puis à vide (questions 1.4 et 1.5)'), off('me2', 'Courant dans un moteur et pont diviseur (questions 1.8 et 1.13)'), off('me1', 'Pont diviseur et convertisseur (questions 1.9 et 1.10)')],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Mesurer une batterie', min: 25, intro: R`Une carte mesure la tension d’une batterie de $25{,}2\ \text V$ au maximum. L’entrée de la carte accepte $5{,}0\ \text V$ au plus. On utilise un pont diviseur : $R_1=82\ \text k\Omega$ côté batterie et $R_2=18\ \text k\Omega$ côté masse. Le courant d’entrée de la carte est négligeable.`, q: [
  { s: 'kir', q: R`**1.** Démontrer que $U_{\text{mes}}=U_{\text{bat}}\times\dfrac{R_2}{R_1+R_2}$.`, h: 'Le même courant traverse les deux résistances.', c: [R`Le courant prélevé est négligeable, donc le même courant $I$ traverse $R_1$ et $R_2$.`, R`Loi des mailles : $U_{\text{bat}}=(R_1+R_2)I$, donc $I=\dfrac{U_{\text{bat}}}{R_1+R_2}$.`, R`$U_{\text{mes}}=R_2I=U_{\text{bat}}\times\dfrac{R_2}{R_1+R_2}$.`], g: [[2, 'L’hypothèse sur le courant est citée', 'jus'], [3, 'La loi des mailles mène au résultat', 'loi']] },
  { s: 'kir', q: '**2.** Calculer la tension mesurée quand la batterie est pleine. Le montage protège-t-il la carte ?', h: 'Compare à 5,0 V.', c: [R`$U_{\text{mes}}=25{,}2\times\dfrac{18}{100}\approx4{,}5\ \text V$.`, R`$4{,}5\ \text V<5{,}0\ \text V$ : l’entrée est protégée.`], g: [[2, 'La tension est juste', 'cal'], [2, 'La conclusion est justifiée', 'jus']] },
  { s: 'com', q: '**3.** Calculer le courant dans le pont, puis la puissance qu’il consomme. Est-ce gênant ?', h: R`Convertis les kilo-ohms.`, c: [R`$I=\dfrac{25{,}2}{100\times10^3}=2{,}5\times10^{-4}\ \text A=0{,}25\ \text{mA}$.`, R`$P=U_{\text{bat}}I\approx6{,}4\ \text{mW}$. C’est négligeable devant la consommation d’un appareil.`], g: [[3, 'Le courant est juste, avec son unité', 'uni'], [2, 'La puissance est juste et commentée', 'cal']] },
  { s: 'com', q: R`**4.** Un voyant de $1{,}8\ \text V$ et $15\ \text{mA}$ est alimenté en $5{,}0\ \text V$. Calculer la résistance à placer en série et la puissance qu’elle dissipe.`, h: 'Loi des mailles, puis loi d’Ohm.', c: [R`$U_R=5{,}0-1{,}8=3{,}2\ \text V$, donc $R=\dfrac{3{,}2}{0{,}015}\approx213\ \Omega$.`, R`$P=U_RI=3{,}2\times0{,}015=0{,}048\ \text W$. On choisit la valeur disponible juste au-dessus, pour ne pas dépasser $15\ \text{mA}$.`], g: [[3, 'La résistance est juste', 'cal'], [3, 'La puissance est juste et le choix est justifié', 'jus']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Le moteur d’un robot', min: 40, intro: R`Un moteur à courant continu entraîne un robot. Il est alimenté par une batterie de $24\ \text V$, à travers un hacheur. Résistance d’induit $R=1{,}2\ \Omega$, constante $k=0{,}050\ \text V\cdot\text s/\text{rad}$. En déplacement, le moteur doit fournir un couple $C=0{,}20\ \text N\cdot\text m$. On néglige les pertes mécaniques.
**Exigence :** courant de $15\ \text A$ au plus dans le moteur.`, q: [
  { s: 'mot', q: '**1.** Dessiner le modèle électrique du moteur et écrire la loi des mailles.', h: 'Une résistance et une force électromotrice en série.', c: [R`Le modèle contient la résistance $R$ en série avec la force électromotrice $E$, sous la tension $U$, parcourues par le courant $I$.`, R`Loi des mailles : $U-RI-E=0$, soit $U=E+RI$.`], g: [[2, 'Le schéma est fléché', 'sch'], [1, 'L’équation est juste', 'loi']] },
  { s: 'mot', q: '**2.** Calculer le courant absorbé en déplacement, puis la vitesse du moteur sous 24 V, en rad/s et en tr/min.', h: 'Couple, courant, force électromotrice, vitesse.', c: [R`$I=\dfrac Ck=\dfrac{0{,}20}{0{,}050}=4{,}0\ \text A$.`, R`$E=U-RI=24-1{,}2\times4{,}0=19{,}2\ \text V$.`, R`$\omega=\dfrac Ek=\dfrac{19{,}2}{0{,}050}=384\ \text{rad/s}$, soit $384\times\dfrac{60}{2\pi}\approx3670\ \text{tr/min}$.`], g: [[2, 'Le courant est juste', 'loi'], [2, 'La force électromotrice est juste', 'cal'], [2, 'La vitesse est juste dans les deux unités', 'uni']] },
  { s: 'mot', q: '**3.** Établir le bilan de puissance et calculer le rendement.', h: R`$UI=RI^2+EI$.`, c: [R`Puissance absorbée : $UI=24\times4{,}0=96\ \text W$. Pertes Joule : $RI^2=1{,}2\times4{,}0^2=19{,}2\ \text W$.`, R`Puissance utile : $C\omega=0{,}20\times384=76{,}8\ \text W$. On vérifie : $96-19{,}2=76{,}8$.`, R`$\eta=\dfrac{76{,}8}{96}=0{,}80$.`], g: [[2, 'Les trois puissances sont justes', 'cal'], [2, 'Le rendement est juste', 'loi']] },
  { s: 'sig', q: '**4.** On veut une vitesse de 200 rad/s avec le même couple. Calculer la tension moyenne, puis le rapport cyclique.', h: 'Le couple ne change pas, donc le courant non plus.', c: [R`$I=4{,}0\ \text A$ et $E=0{,}050\times200=10\ \text V$, donc $\langle u\rangle=10+1{,}2\times4{,}0=14{,}8\ \text V$.`, R`$\alpha=\dfrac{14{,}8}{24}\approx0{,}62$.`], g: [[2, 'La tension est juste', 'cal'], [1, 'Le rapport cyclique est juste', 'loi']] },
  { s: 'mot', q: '**5.** Le robot se bloque contre un mur, sous 24 V. L’exigence sur le courant est-elle respectée ? Proposer une solution.', h: 'Rotor bloqué : la vitesse est nulle.', c: [R`$\omega=0$, donc $E=0$ et $I=\dfrac UR=\dfrac{24}{1{,}2}=20\ \text A>15\ \text A$ : l’exigence n’est **pas** respectée.`, R`On peut mesurer le courant et réduire le rapport cyclique quand il devient trop grand. Pour $15\ \text A$, rotor bloqué, il faut $\alpha\leqslant\dfrac{1{,}2\times15}{24}=0{,}75$.`], g: [[2, 'Le courant bloqué est comparé à l’exigence', 'jus'], [2, 'Une solution cohérente est proposée', 'jus']] }] }
]
};
