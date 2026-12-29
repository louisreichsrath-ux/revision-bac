CH.s3 = {
slug: 'energie', court: 'l’énergie et la puissance', sur: 'sur l’énergie et la puissance', debut: 'Commence l’énergie et la puissance', src: ['progs'], ess: 3,
note: 'Les systèmes et leurs données sont inventés pour l’appli.',
act: { r1: 85, r2: 80 },
ACT: {
  chaine() {
    const a = act.r1 / 100, b = act.r2 / 100, P = [500, 500 * a, 500 * a * b], X = [10, 115, 220];
    return `<h3>Où part la puissance ?</h3><svg viewBox="0 0 330 150" role="img" aria-label="Puissances le long d’une chaîne"><path d="M10 ${70 - P[0] / 10}H115V${70 - P[1] / 10}H220V${70 - P[2] / 10}H320V${70 + P[2] / 10}H220V${70 + P[1] / 10}H115V${70 + P[0] / 10}H10Z" fill="var(--bleu)"/><path d="M95 120V148M200 ${70 + P[1] / 10}V148" stroke="var(--orange)" stroke-width="7"/>${X.map((x, i) => `<text x="${x + 8}" y="75" style="fill:var(--carte);font-weight:600">${nb(P[i], 0)} W</text>`).join('')}</svg><label>Rendement du moteur : <b>${act.r1} %</b><input type="range" data-i="r1" min="50" max="100" step="5" value="${act.r1}"></label><label>Rendement du réducteur : <b>${act.r2} %</b><input type="range" data-i="r2" min="50" max="100" step="5" value="${act.r2}"></label><p>Rendement global : <b>${nb(a * b * 100, 1)} %</b>. Pertes : ${nb(500 - P[1], 0)} W dans le moteur et ${nb(P[1] - P[2], 0)} W dans le réducteur.</p>`;
  }
},
COMP: {
  pui: ['Puissance : effort × flux', 1, 'Récite le tableau effort et flux, avec les unités.'],
  ene: ['Énergie, stockage et autonomie', 2, 'Convertis la capacité de la batterie de ton téléphone en Wh, puis en joules.'],
  ren: ['Rendement et pertes', 3, 'Remonte une chaîne : puissance utile, puis division par chaque rendement.'],
  rev: ['Réversibilité et bilan d’énergie', 4, 'Cherche trois composants réversibles et trois irréversibles.']
},
LECONS: [
{ t: 'La puissance : effort par flux', min: 8, b: [
  ['th', 'Puissance instantanée', 'Dans tous les domaines, la puissance est le produit d’une grandeur d’**effort** par une grandeur de **flux**. Elle s’exprime en watts (W).'],
  ['tab', 'Effort, flux et puissance', [['Électrique', R`Tension $U$ (V), intensité $I$ (A) : $P=UI$`], ['Translation', R`Force $F$ (N), vitesse $v$ (m/s) : $P=Fv$`], ['Rotation', R`Couple $C$ (N·m), vitesse $\omega$ (rad/s) : $P=C\omega$`], ['Hydraulique', R`Pression $p$ (Pa), débit $Q$ (m³/s) : $P=pQ$`]]],
  ['p', R`Pour une force non parallèle au déplacement, on prend le produit scalaire : $P=\vec F\cdot\vec v$. La puissance est négative quand la force s’oppose au mouvement.`],
  ['ex', R`Un moteur fournit un couple de $2{,}0\ \text N\cdot\text m$ à $1500\ \text{tr/min}$. Quelle est sa puissance mécanique ?`, [R`$\omega=\dfrac{2\pi\times1500}{60}\approx157\ \text{rad/s}$.`, R`$P=C\omega=2{,}0\times157\approx314\ \text W$.`]],
  ['piege', R`La formule $P=C\omega$ demande des **rad/s**. Avec des tr/min, le résultat est environ dix fois trop grand.`]],
  k: { q: 'En rotation, quelle est la grandeur de flux ?', o: ['La vitesse angulaire', 'Le couple', 'La puissance'], e: 'L’effort est le couple.' } },
{ t: 'L’énergie et l’autonomie', min: 9, b: [
  ['th', 'Énergie à puissance constante', R`$E=P\times\Delta t$. Avec $P$ en W et $\Delta t$ en s, $E$ est en joules (J). Avec $\Delta t$ en h, $E$ est en wattheures (Wh). $1\ \text{Wh}=3600\ \text J$.`],
  ['p', R`Si la puissance varie, l’énergie est l’**aire** sous la courbe de $P(t)$, et la puissance moyenne est $P_{\text{moy}}=\dfrac E{\Delta t}$.`],
  ['tab', 'Des énergies à connaître', [['Cinétique, translation', R`$E_c=\dfrac12mv^2$`], ['Cinétique, rotation', R`$E_c=\dfrac12J\omega^2$`], ['Potentielle de pesanteur', R`$E_p=mgz$`], ['Batterie', R`$E=U\times Q$, avec $Q$ en Ah : $E$ en Wh`]]],
  ['ex', R`Une batterie de $24\ \text V$ et $10\ \text{Ah}$ alimente un robot qui consomme $60\ \text W$. On n’utilise que $80\ \%$ de la charge. Calculer l’autonomie.`, [R`$E=24\times10=240\ \text{Wh}$. Énergie utilisable : $0{,}80\times240=192\ \text{Wh}$.`, R`$\Delta t=\dfrac EP=\dfrac{192}{60}=3{,}2\ \text h$, soit $3\ \text h\ 12\ \text{min}$.`]],
  ['piege', R`$3{,}2\ \text h$ n’est pas $3\ \text h\ 20\ \text{min}$ : $0{,}2\times60=12\ \text{min}$. Et les kWh mesurent une **énergie**, les kW une puissance.`]],
  k: { q: R`Combien de joules y a-t-il dans $2\ \text{Wh}$ ?`, o: ['7200', '3600', '120'], e: R`$2\times3600$.` } },
{ t: 'Rendement et pertes', min: 9, b: [
  ['def', 'Rendement', R`$\eta=\dfrac{P_{\text{utile}}}{P_{\text{absorbée}}}$, sans unité, compris entre $0$ et $1$. Les pertes valent $P_{\text{absorbée}}-P_{\text{utile}}$. Elles chauffent souvent le composant.`],
  ['th', 'Chaîne de composants', R`Le rendement global de composants placés à la suite est le **produit** de leurs rendements.`],
  ['act', 'chaine'],
  ['meth', 'dimensionner une chaîne de puissance', '1. Calcule la puissance utile à la sortie, à partir du besoin.\n2. **Remonte** la chaîne en divisant par chaque rendement.\n3. Compare la puissance obtenue à celle du composant choisi.\n4. Conclus avec une marge.'],
  ['ex', R`Un treuil doit fournir $300\ \text W$. Le réducteur a un rendement de $0{,}80$ et le moteur de $0{,}75$. Quelle puissance électrique faut-il ?`, [R`$\eta=0{,}80\times0{,}75=0{,}60$, donc $P_{\text{élec}}=\dfrac{300}{0{,}60}=500\ \text W$.`]],
  ['piege', 'Vers la source, on **divise** par le rendement : la puissance absorbée est toujours la plus grande.']],
  k: { q: 'Deux composants à la suite ont pour rendements 0,9 et 0,5. Rendement global ?', o: ['0,45', '0,7', '1,4'], e: 'On multiplie.' } },
{ t: 'Stockage, réversibilité, bilan', min: 8, b: [
  ['def', 'Réversible', 'Un composant est réversible quand la puissance peut le traverser dans les deux sens. Une chaîne n’est réversible que si **tous** ses composants le sont.'],
  ['tab', 'Exemples', [['Réversibles', 'Machine à courant continu, batterie rechargeable, engrenage, condensateur'], ['Irréversibles', 'Résistance chauffante, diode, pile non rechargeable, vis à filet serré, souvent']]],
  ['p', '**Récupérer l’énergie au freinage :** la roue entraîne le moteur, qui fonctionne en générateur et recharge la batterie. Il faut un hacheur et un réducteur réversibles.'],
  ['th', 'Bilan de puissance', R`Pour un système qui stocke de l’énergie : $P_{\text{reçue}}-P_{\text{fournie}}-P_{\text{pertes}}=\dfrac{\mathrm dE_{\text{stockée}}}{\mathrm dt}$. En régime permanent, le second membre est nul.`],
  ['ex', R`Un vélo et son cycliste ($90\ \text{kg}$) freinent de $6{,}0$ à $2{,}0\ \text{m/s}$. La chaîne de récupération a un rendement de $0{,}55$. Quelle énergie revient à la batterie ?`, [R`$\Delta E_c=\dfrac12\times90\times(6{,}0^2-2{,}0^2)=1440\ \text J$ perdus par le système.`, R`Énergie récupérée : $0{,}55\times1440\approx790\ \text J$, soit environ $0{,}22\ \text{Wh}$.`]],
  ['piege', R`$\dfrac12m(v_1-v_2)^2$ est faux : on fait la **différence des carrés**, pas le carré de la différence.`]],
  k: { q: 'Quel composant est irréversible ?', o: ['Une résistance chauffante', 'Une machine à courant continu', 'Une batterie rechargeable'], e: 'On ne récupère pas d’électricité en la chauffant.' } }
],
QUESTIONS: [
  ['pui', 'cou', 'Quelle est la grandeur d’effort dans un circuit électrique ?', ['La tension', 'L’intensité', 'La résistance', 'La puissance'], 'L’intensité est le flux.'],
  ['pui', 'cal', R`Une voiture roule à $20\ \text{m/s}$ et subit $500\ \text N$ de résistance. Quelle puissance faut-il pour garder cette vitesse ?`, [R`$10\ \text{kW}$`, R`$25\ \text W$`, R`$36\ \text{kW}$`, R`$100\ \text W$`], R`$P=Fv=500\times20=10\,000\ \text W$.`],
  ['pui', 'uni', R`Un moteur tourne à $600\ \text{tr/min}$ avec un couple de $5{,}0\ \text N\cdot\text m$. Quelle est sa puissance ?`, [R`Environ $314\ \text W$`, R`$3000\ \text W$`, R`$50\ \text W$`, R`$120\ \text W$`], R`$\omega=20\pi\approx62{,}8\ \text{rad/s}$, puis $P=5{,}0\times62{,}8$.`],
  ['pui', 'cal', R`Une pompe fournit $2{,}0\times10^5\ \text{Pa}$ et $1{,}0\times10^{-3}\ \text m^3/\text s$. Quelle est la puissance hydraulique ?`, [R`$200\ \text W$`, R`$2{,}0\ \text W$`, R`$20\ \text W$`, R`$2\ \text{kW}$`], R`$P=pQ$.`],
  ['ene', 'uni', R`Une batterie indique $36\ \text V$ et $12\ \text{Ah}$. Quelle énergie stocke-t-elle ?`, [R`$432\ \text{Wh}$`, R`$3\ \text{Wh}$`, R`$432\ \text J$`, R`$48\ \text{Wh}$`], R`$E=UQ=36\times12$.`],
  ['ene', 'cal', R`Un radiateur de $1{,}5\ \text{kW}$ fonctionne $4\ \text h$. Quelle énergie consomme-t-il ?`, [R`$6\ \text{kWh}$`, R`$6\ \text{kW}$`, R`$0{,}375\ \text{kWh}$`, R`$6000\ \text J$`], R`$E=P\Delta t$, en kWh.`],
  ['ene', 'cal', R`Quand la vitesse double, l’énergie cinétique est…`, ['multipliée par 4', 'multipliée par 2', 'inchangée', 'multipliée par 8'], R`$E_c=\dfrac12mv^2$ : la vitesse est au carré.`],
  ['ene', 'uni', R`$1{,}75\ \text h$ correspond à…`, ['1 h 45 min', '1 h 75 min', '1 h 25 min', '2 h 15 min'], R`$0{,}75\times60=45$.`],
  ['ren', 'cal', R`Un moteur absorbe $400\ \text W$ et fournit $320\ \text W$. Quel est son rendement ?`, ['0,80', '1,25', '0,20', '80'], R`$\dfrac{320}{400}$. Les pertes valent $80\ \text W$.`],
  ['ren', 'jus', R`Il faut $240\ \text W$ à la sortie d’un réducteur de rendement $0{,}80$. Quelle puissance à l’entrée ?`, [R`$300\ \text W$`, R`$192\ \text W$`, R`$240\ \text W$`, R`$48\ \text W$`], 'On remonte vers la source, donc on divise.'],
  ['ren', 'cou', 'Où part le plus souvent la puissance perdue ?', ['En chaleur', 'Dans la batterie', 'En énergie potentielle', 'Elle disparaît'], 'L’énergie se conserve : elle change de forme.'],
  ['rev', 'jus', 'Que faut-il pour récupérer de l’énergie au freinage ?', ['Que toute la chaîne soit réversible', 'Un moteur plus puissant', 'Une résistance', 'Une diode en série'], 'Un seul composant irréversible bloque le retour.'],
  ['rev', 'cou', 'Une machine à courant continu entraînée par la roue fonctionne en…', ['générateur', 'moteur', 'résistance', 'transformateur'], 'Elle convertit la puissance mécanique en puissance électrique.'],
  ['rev', 'cal', R`Une masse de $1000\ \text{kg}$ passe de $10\ \text{m/s}$ à l’arrêt. Quelle énergie cinétique perd-elle ?`, [R`$50\ \text{kJ}$`, R`$5\ \text{kJ}$`, R`$100\ \text{kJ}$`, R`$500\ \text{kJ}$`], R`$\dfrac12\times1000\times10^2$.`]
],
OFFICIELS: [off('me2', 'Énergie d’un parcours et autonomie d’un robot (questions 1.10 à 1.12)'), off('me1', 'Autonomie de la batterie d’un catamaran (questions 1.6 à 1.8)'), off('me2', 'Puissance motrice dans une pente (question 1.4)')],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Un treuil de chantier', min: 25, intro: R`Un treuil lève une charge de $50\ \text{kg}$ à la vitesse constante de $0{,}40\ \text{m/s}$, sur une hauteur de $12\ \text m$. Le réducteur a un rendement de $0{,}80$ et le moteur de $0{,}85$. Le moteur est alimenté en $24\ \text V$ continu. $g=9{,}81\ \text{m/s}^2$.`, q: [
  { s: 'pui', q: '**1.** Calculer la force du câble sur la charge, puis la puissance utile.', h: 'À vitesse constante, les forces se compensent.', c: [R`La charge est en translation rectiligne uniforme : $F=mg=50\times9{,}81\approx491\ \text N$.`, R`$P_u=Fv=491\times0{,}40\approx196\ \text W$.`], g: [[2, 'La force est justifiée', 'jus'], [2, 'La puissance est juste', 'cal']] },
  { s: 'ren', q: '**2.** Calculer le rendement global et la puissance électrique absorbée.', h: 'On remonte la chaîne.', c: [R`$\eta=0{,}80\times0{,}85=0{,}68$.`, R`$P_a=\dfrac{196}{0{,}68}\approx289\ \text W$.`], g: [[2, 'Le rendement global est un produit', 'loi'], [2, 'On divise par le rendement', 'jus']] },
  { s: 'pui', q: '**3.** En déduire l’intensité du courant dans le moteur.', h: 'Puissance électrique en continu.', c: [R`$P_a=UI$, donc $I=\dfrac{289}{24}\approx12\ \text A$.`], g: [[3, 'L’intensité est juste', 'cal']] },
  { s: 'ene', q: '**4.** Calculer la durée de la montée et l’énergie consommée, en joules puis en wattheures.', h: 'Durée : distance divisée par vitesse.', c: [R`$\Delta t=\dfrac{12}{0{,}40}=30\ \text s$.`, R`$E=289\times30\approx8{,}7\times10^3\ \text J$, soit $\dfrac{8670}{3600}\approx2{,}4\ \text{Wh}$.`], g: [[2, 'La durée est juste', 'cal'], [2, 'L’énergie est juste dans les deux unités', 'uni']] },
  { s: 'rev', q: '**5.** La charge redescend. À quelle condition pourrait-on récupérer de l’énergie ? Quelle est l’énergie maximale disponible ?', h: 'Pense à l’énergie potentielle.', c: ['Il faut que toute la chaîne soit réversible : réducteur, moteur, modulateur et batterie.', R`L’énergie potentielle perdue vaut $mgh=491\times12\approx5{,}9\ \text{kJ}$. On n’en récupère qu’une partie, à cause des pertes.`], g: [[2, 'La réversibilité de toute la chaîne est citée', 'jus'], [3, 'L’énergie potentielle est calculée et les pertes citées', 'cal']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Un vélo à assistance électrique', min: 40, intro: R`On veut vérifier qu’un vélo à assistance peut parcourir $20\ \text{km}$ en côte.
**Données :** masse totale $m=95\ \text{kg}$ ; pente de $6\ \%$, avec $\sin\alpha\approx0{,}06$ ; vitesse constante $18\ \text{km/h}$ ; résistances au roulement et à l’air $F_r=22\ \text N$ ; puissance fournie par le cycliste $110\ \text W$ ; rendement de la batterie à la roue $0{,}80$ ; batterie $36\ \text V$, $14\ \text{Ah}$, utilisable à $90\ \%$ ; $g=9{,}81\ \text{m/s}^2$.`, q: [
  { s: 'pui', q: '**1.** Calculer la force motrice nécessaire.', h: R`Projette le poids sur la pente : $mg\sin\alpha$.`, c: [R`Le vélo est en translation rectiligne uniforme : la somme des forces est nulle.`, R`En projection sur la pente : $F_m=mg\sin\alpha+F_r=95\times9{,}81\times0{,}06+22\approx55{,}9+22\approx78\ \text N$.`], g: [[2, 'L’équilibre des forces est justifié', 'loi'], [2, 'La force est juste', 'cal']] },
  { s: 'pui', q: '**2.** Montrer que la puissance nécessaire à la roue est d’environ 390 W.', h: 'Convertis la vitesse.', c: [R`$v=\dfrac{18}{3{,}6}=5{,}0\ \text{m/s}$, donc $P=F_mv=77{,}9\times5{,}0\approx390\ \text W$.`], g: [[2, 'La vitesse est convertie et la puissance est juste', 'uni']] },
  { s: 'ren', q: '**3.** En déduire la puissance fournie par la batterie.', h: 'Retire d’abord la part du cycliste.', c: [R`L’assistance doit fournir $390-110=280\ \text W$ à la roue. On suppose que la puissance du cycliste arrive entièrement à la roue.`, R`$P_{\text{bat}}=\dfrac{280}{0{,}80}=350\ \text W$.`], g: [[2, 'La part du cycliste est retirée', 'jus'], [2, 'On divise par le rendement', 'loi']] },
  { s: 'ene', q: '**4.** Calculer l’énergie utilisable de la batterie, puis l’autonomie en durée et en distance.', h: R`$E=UQ$.`, c: [R`$E=36\times14=504\ \text{Wh}$. Énergie utilisable : $0{,}90\times504\approx454\ \text{Wh}$.`, R`$\Delta t=\dfrac{454}{350}\approx1{,}30\ \text h$, soit environ $1\ \text h\ 18\ \text{min}$.`, R`$d=18\times1{,}30\approx23\ \text{km}$.`], g: [[2, 'L’énergie utilisable est juste', 'cal'], [2, 'La durée est juste et bien convertie', 'uni'], [1, 'La distance est juste', 'cal']] },
  { s: 'ene', q: '**5.** Conclure sur l’objectif de 20 km, avec un écart relatif. Citer une limite du modèle.', h: 'Compare, puis nuance.', c: [R`$23\ \text{km}>20\ \text{km}$ : l’objectif est atteint, avec une marge d’environ $\dfrac{23-20}{20}=15\ \%$.`, 'Le modèle suppose une pente et un vent constants, et une batterie neuve. La marge peut disparaître par temps froid ou avec une batterie âgée.'], g: [[2, 'La comparaison est chiffrée', 'jus'], [1, 'Une limite est citée', 'jus']] },
  { s: 'rev', q: R`**6.** Au retour, le vélo descend et on récupère de l’énergie. Le dénivelé est de $1200\ \text m$ et les résistances dissipent $22\ \text N$ sur $20\ \text{km}$. Quelle énergie arrive au plus à la roue en freinage, à vitesse constante ? La donner en Wh.`, h: 'Énergie potentielle moins travail des résistances.', c: [R`$E_p=mgh=95\times9{,}81\times1200\approx1{,}118\times10^6\ \text J$.`, R`Travail des résistances : $22\times20\,000=4{,}40\times10^5\ \text J$.`, R`Il reste $1{,}118\times10^6-0{,}440\times10^6\approx6{,}78\times10^5\ \text J$, soit environ $188\ \text{Wh}$, avant les pertes de la chaîne réversible.`], g: [[2, 'Le bilan d’énergie est posé', 'loi']] }] }
]
};
