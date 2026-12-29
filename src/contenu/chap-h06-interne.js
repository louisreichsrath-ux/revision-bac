CH.h6 = {
slug: 'interne', court: 'l’énergie interne et le premier principe', sur: 'sur l’énergie interne et le premier principe', debut: 'Commence l’énergie interne', src: ['progh'], ess: 2,
note: 'Les situations et leurs données sont inventées pour l’appli.',
act: { m1: 5, tm: 80 },
ACT: {
  melange() {
    const m = act.m1 / 10, T = act.tm, Tf = (m * T + 1 * 20) / (m + 1), Y = t => 130 - t * 1.1;
    return `<h3>Mélange deux eaux</h3><p>On ajoute de l’eau chaude à 1 kg d’eau à 20 °C, dans un récipient isolé.</p><svg viewBox="0 0 320 150" role="img" aria-label="Températures avant et après mélange"><path d="M20 130H305" stroke="var(--encre)"/>${[['froide', 20, 'bleu', 45], ['chaude', T, 'orange', 135], ['mélange', Tf, 'vert', 225]].map(([n, t, c, x]) => `<rect x="${x}" y="${Y(t)}" width="50" height="${130 - Y(t)}" fill="var(--${c})"/><text x="${x + 25}" y="${Y(t) - 6}" text-anchor="middle">${nb(t, 1)} °C</text><text x="${x + 25}" y="146" text-anchor="middle">${n}</text>`).join('')}</svg><label>Masse d’eau chaude : <b>${nb(m, 1)} kg</b><input type="range" data-i="m1" min="1" max="30" step="1" value="${act.m1}"></label><label>Sa température : <b>${T} °C</b><input type="range" data-i="tm" min="30" max="95" step="5" value="${T}"></label><p>L’énergie perdue par l’eau chaude est gagnée par l’eau froide. Température finale : <b>${nb(Tf, 1)} °C</b>.</p>`;
  }
},
COMP: {
  int: ['Énergie interne', 1, 'Explique avec des particules pourquoi un liquide se réchauffe.'],
  pre: ['Premier principe', 2, 'Écris un bilan pour un frigo, un moteur et une bouilloire, avec les signes.'],
  cap: ['Capacité thermique et bilan', 3, 'Calcule l’énergie nécessaire pour chauffer l’eau de ta douche.']
},
LECONS: [
{ t: 'Une énergie cachée dans la matière', min: 7, b: [
  ['def', 'Énergie interne', R`Notée $U$, en joules, c’est la somme des énergies **microscopiques** du système : l’énergie cinétique d’agitation des particules et l’énergie potentielle de leurs interactions.`],
  ['tab', 'Deux échelles', [['Macroscopique', R`Énergie cinétique et potentielle de l’ensemble : $E_c$ et $E_p$`], ['Microscopique', R`Énergie interne $U$ : agitation et interactions des particules`]]],
  ['p', R`Quand la **température** augmente, l’agitation des particules augmente, donc $U$ augmente. Pendant un changement d’état, la température reste constante, mais $U$ change : les interactions entre particules sont modifiées.`],
  ['p', R`L’énergie totale du système est $E=E_c+E_p+U$. Dans ce chapitre, le système est souvent au repos : seule $U$ varie.`],
  ['ex', 'On freine un vélo jusqu’à l’arrêt sur une route plate. Où est passée l’énergie cinétique ?', ['Elle a été convertie en énergie interne des freins, des pneus et de l’air, qui se sont réchauffés. L’énergie totale est conservée.']],
  ['piege', 'La chaleur n’est pas contenue dans un corps : un corps possède de l’énergie interne et **échange** de l’énergie par transfert thermique.']],
  k: { q: 'Quand on chauffe de l’eau sans la faire bouillir, qu’est-ce qui augmente ?', o: ['L’agitation des molécules', 'La masse de l’eau', 'Le nombre de molécules'], e: 'La température est liée à cette agitation.' } },
{ t: 'Le premier principe', min: 8, b: [
  ['th', 'Premier principe de la thermodynamique', R`Pour un système fermé, au repos à l’échelle macroscopique, entre un état initial et un état final :
$\Delta U=W+Q$
$W$ est le **travail** reçu, $Q$ le **transfert thermique** reçu, en joules.`],
  ['p', R`**Convention de signe :** ce que le système **reçoit** est positif, ce qu’il **cède** est négatif.`],
  ['tab', 'Distinguer les termes', [[R`$\Delta U$`, 'Variation de l’énergie du système, entre deux états'], [R`$W$ et $Q$`, 'Énergies échangées avec l’extérieur pendant la transformation']]],
  ['p', 'Le transfert thermique va **spontanément** du corps le plus chaud vers le corps le plus froid.'],
  ['ex', 'Un gaz reçoit 200 J de travail d’un piston et cède 150 J à l’extérieur par transfert thermique. Que vaut la variation d’énergie interne ?', [R`$W=+200\ \text J$, car il est reçu ; $Q=-150\ \text J$, car il est cédé.`, R`$\Delta U=W+Q=200-150=+50\ \text J$ : l’énergie interne augmente.`]],
  ['meth', 'faire un bilan d’énergie', '1. Définis le système.\n2. Précise l’état initial et l’état final.\n3. Liste les transferts, avec leur sens et leur signe.\n4. Applique le premier principe.\n5. Isole l’inconnue.'],
  ['piege', R`N’écris pas $\Delta Q$ ni $\Delta W$ : un transfert n’est pas une différence entre deux états.`]],
  k: { q: 'Un système cède 300 J par transfert thermique, sans travail. Que vaut sa variation d’énergie interne ?', o: [R`$-300\ \text J$`, R`$+300\ \text J$`, R`$0\ \text J$`], e: R`$Q=-300\ \text J$, donc $\Delta U=-300\ \text J$.` } },
{ t: 'Capacité thermique', min: 9, b: [
  ['th', 'Système incompressible', R`Pour un liquide ou un solide dont la température passe de $T_i$ à $T_f$, sans changement d’état :
$\Delta U=C\,(T_f-T_i)=m\,c\,(T_f-T_i)$
$C$ est la capacité thermique, en $\text J\cdot\text K^{-1}$ ; $c$ est la capacité thermique **massique**, en $\text J\cdot\text{kg}^{-1}\cdot\text K^{-1}$.`],
  ['p', R`Pour l’eau liquide, $c\approx4{,}18\times10^3\ \text J\cdot\text{kg}^{-1}\cdot\text K^{-1}$ : il faut $4{,}18\ \text{kJ}$ pour élever $1\ \text{kg}$ d’eau de $1\ °\text C$. Un **écart** de température a la même valeur en kelvins et en degrés Celsius.`],
  ['act', 'melange'],
  ['ex', R`Une bouilloire de $2200\ \text W$ chauffe $1{,}5\ \text{kg}$ d’eau de $20$ à $100\ °\text C$. Quelle durée minimale faut-il ?`, [R`Système : l’eau. $\Delta U=mc\,\Delta T=1{,}5\times4180\times80\approx5{,}0\times10^5\ \text J$.`, R`Si toute l’énergie électrique va à l’eau : $\Delta U=P\,\Delta t$, donc $\Delta t=\dfrac{5{,}0\times10^5}{2200}\approx228\ \text s$, soit environ $3\ \text{min}\ 48\ \text s$. En réalité, il y a des pertes, et la durée est plus longue.`]],
  ['ex', R`On mélange $m_1$ d’eau à $T_1$ et $m_2$ d’eau à $T_2$ dans un récipient isolé, de capacité négligeable. Trouver la température finale.`, [R`Système : toute l’eau. Pas d’échange avec l’extérieur, donc $\Delta U=0$.`, R`$m_1c(T_f-T_1)+m_2c(T_f-T_2)=0$, donc $T_f=\dfrac{m_1T_1+m_2T_2}{m_1+m_2}$.`]],
  ['piege', R`Vérifie l’unité de $c$ : en $\text J\cdot\text{kg}^{-1}\cdot\text K^{-1}$, la masse est en **kilogrammes**.`]],
  k: { q: R`Quelle énergie faut-il pour chauffer $2\ \text{kg}$ d’eau de $10\ °\text C$ ?`, o: [R`Environ $84\ \text{kJ}$`, R`Environ $42\ \text{kJ}$`, R`Environ $8{,}4\ \text{kJ}$`], e: R`$2\times4{,}18\times10=83{,}6\ \text{kJ}$.` } }
],
QUESTIONS: [
  ['int', 'cou', 'De quoi est faite l’énergie interne ?', ['De l’agitation et des interactions des particules', 'De l’énergie cinétique du système entier', 'De la chaleur stockée', 'De la masse seulement'], 'Elle regroupe les énergies à l’échelle microscopique.'],
  ['int', 'jus', 'Un glaçon à 0 °C fond et devient de l’eau à 0 °C. Son énergie interne…', ['augmente', 'diminue', 'ne change pas', 's’annule'], 'La température est constante, mais les interactions changent.'],
  ['int', 'jus', 'Un disque de frein est brûlant après une descente. Pourquoi ?', ['L’énergie mécanique est devenue de l’énergie interne', 'Le disque a créé de l’énergie', 'L’air l’a chauffé', 'Sa masse a augmenté'], 'L’énergie se convertit, elle ne se crée pas.'],
  ['pre', 'loi', 'Quel est l’énoncé du premier principe pour un système au repos ?', [R`$\Delta U=W+Q$`, R`$\Delta U=W-Q$`, R`$U=W\times Q$`, R`$W+Q=0$`], R`$W$ et $Q$ sont comptés positivement s’ils sont reçus.`],
  ['pre', 'cal', R`$W=-80\ \text J$ et $Q=+200\ \text J$. Que vaut $\Delta U$ ?`, [R`$120\ \text J$`, R`$280\ \text J$`, R`$-120\ \text J$`, R`$-280\ \text J$`], 'Le système a cédé du travail et reçu un transfert thermique.'],
  ['pre', 'jus', 'Dans quel sens va spontanément le transfert thermique ?', ['Du chaud vers le froid', 'Du froid vers le chaud', 'Du grand vers le petit', 'Du lourd vers le léger'], 'Un réfrigérateur le fait dans l’autre sens, mais il reçoit un travail.'],
  ['pre', 'cou', 'Un système isolé…', ['garde une énergie totale constante', 'garde une température constante, toujours', 'reçoit un travail', 'cède de la chaleur'], 'Il n’échange rien avec l’extérieur.'],
  ['cap', 'uni', 'Quelle est l’unité de la capacité thermique massique ?', [R`$\text J\cdot\text{kg}^{-1}\cdot\text K^{-1}$`, R`$\text J\cdot\text K^{-1}$`, R`$\text W\cdot\text K^{-1}$`, R`$\text J\cdot\text{kg}^{-1}$`], R`Sans la masse, c’est la capacité thermique $C$.`],
  ['cap', 'cal', R`$500\ \text g$ d’eau passent de $15$ à $35\ °\text C$. Quelle énergie ont-ils reçue ?`, [R`Environ $42\ \text{kJ}$`, R`Environ $42\ \text J$`, R`Environ $73\ \text{kJ}$`, R`Environ $42\ \text{MJ}$`], R`$0{,}500\times4180\times20=41\,800\ \text J$.`],
  ['cap', 'jus', R`On mélange $1\ \text{kg}$ d’eau à $20\ °\text C$ et $1\ \text{kg}$ à $60\ °\text C$, sans perte. Température finale ?`, [R`$40\ °\text C$`, R`$80\ °\text C$`, R`$30\ °\text C$`, R`$60\ °\text C$`], 'Les masses sont égales : c’est la moyenne.'],
  ['cap', 'cal', R`Un radiateur de $1000\ \text W$ fournit $3{,}6\times10^6\ \text J$. En combien de temps ?`, [R`$1\ \text h$`, R`$3{,}6\ \text h$`, R`$6\ \text{min}$`, R`$36\ \text s$`], R`$\dfrac{3{,}6\times10^6}{1000}=3600\ \text s$.`]
],
OFFICIELS: [off('ag2', 'Centrale solaire et sels fondus (exercice B)'), off('me1', 'Bilan thermique d’un avion, premier principe (exercice B)')],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Une bouilloire à l’essai', min: 20, intro: R`Une bouilloire de $2000\ \text W$ chauffe $1{,}2\ \text{kg}$ d’eau de $18$ à $98\ °\text C$ en $3\ \text{min}\ 45\ \text s$. $c_{\text{eau}}=4180\ \text J\cdot\text{kg}^{-1}\cdot\text K^{-1}$.`, q: [
  { s: 'cap', q: '**1.** Calculer la variation d’énergie interne de l’eau.', h: R`$\Delta U=mc\,\Delta T$.`, c: [R`Système : l’eau, incompressible. $\Delta U=1{,}2\times4180\times(98-18)\approx4{,}01\times10^5\ \text J$.`], g: [[2, 'La relation est citée', 'loi'], [3, 'La valeur est juste, avec son unité', 'cal']] },
  { s: 'pre', q: '**2.** Calculer l’énergie électrique consommée.', h: 'Convertis la durée en secondes.', c: [R`$\Delta t=3\times60+45=225\ \text s$, donc $E=P\Delta t=2000\times225=4{,}50\times10^5\ \text J$.`], g: [[2, 'La durée est convertie', 'uni'], [2, 'L’énergie est juste', 'cal']] },
  { s: 'pre', q: '**3.** En déduire le rendement et l’énergie qui ne va pas dans l’eau. Où va-t-elle ?', h: 'Énergie utile divisée par énergie reçue.', c: [R`$\eta=\dfrac{4{,}01}{4{,}50}\approx0{,}89$.`, R`Énergie perdue pour l’eau : $0{,}49\times10^5\ \text J$. Elle chauffe la bouilloire elle-même et l’air autour.`], g: [[3, 'Le rendement est juste', 'cal'], [2, 'La destination de l’énergie est expliquée', 'jus']] },
  { s: 'cap', q: R`**4.** On verse $0{,}20\ \text{kg}$ de cette eau, à $95\ °\text C$, dans une tasse contenant $0{,}10\ \text{kg}$ de lait à $5\ °\text C$. On donne au lait la même capacité thermique massique que l’eau et on néglige les pertes. Quelle est la température finale ?`, h: R`$\Delta U$ total est nul.`, c: [R`Système : eau et lait, isolé. $\Delta U=0$ : $0{,}20\,c\,(T_f-95)+0{,}10\,c\,(T_f-5)=0$.`, R`$T_f=\dfrac{0{,}20\times95+0{,}10\times5}{0{,}30}=65\ °\text C$.`], g: [[3, 'Le bilan du système isolé est écrit', 'loi'], [3, 'La température est juste', 'cal']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Un chauffe-eau solaire', min: 35, intro: R`Un ballon contient $200\ \text{kg}$ d’eau. Le matin, elle est à $15\ °\text C$. On veut $55\ °\text C$ le soir. Des capteurs solaires de $4{,}0\ \text m^2$ reçoivent dans la journée $5{,}0\ \text{kWh}$ par mètre carré, avec un rendement de $55\ \%$. Le ballon cède $1{,}2\ \text{kWh}$ à l’extérieur dans la journée. $c_{\text{eau}}=4180\ \text J\cdot\text{kg}^{-1}\cdot\text K^{-1}$ ; $1\ \text{kWh}=3{,}6\times10^6\ \text J$.`, q: [
  { s: 'cap', q: '**1.** Calculer l’énergie que doit gagner l’eau, en joules puis en kWh.', h: R`$\Delta T=40\ °\text C$.`, c: [R`$\Delta U=200\times4180\times40\approx3{,}34\times10^7\ \text J$, soit $\dfrac{3{,}34\times10^7}{3{,}6\times10^6}\approx9{,}3\ \text{kWh}$.`], g: [[2, 'La variation d’énergie interne est juste', 'cal'], [2, 'La conversion est juste', 'uni']] },
  { s: 'pre', q: '**2.** Calculer l’énergie fournie à l’eau par les capteurs dans la journée.', h: 'Surface, énergie reçue, rendement.', c: [R`$E=0{,}55\times4{,}0\times5{,}0=11\ \text{kWh}$.`], g: [[3, 'L’énergie est juste', 'cal']] },
  { s: 'pre', q: '**3.** Appliquer le premier principe à l’eau du ballon pour la journée. L’objectif est-il atteint ?', h: 'Reçu positif, cédé négatif.', c: [R`Système : l’eau du ballon, au repos. Elle ne reçoit pas de travail. Premier principe : $\Delta U=Q_{\text{solaire}}+Q_{\text{pertes}}$.`, R`$\Delta U=11-1{,}2=9{,}8\ \text{kWh}>9{,}3\ \text{kWh}$ : l’objectif est atteint, avec une faible marge.`], g: [[3, 'Le système et le bilan sont écrits, avec les signes', 'loi'], [2, 'La conclusion compare les valeurs', 'jus']] },
  { s: 'cap', q: '**4.** Quelle est la température atteinte le soir ?', h: 'Isole la température finale.', c: [R`$T_f=15+\dfrac{9{,}8\times3{,}6\times10^6}{200\times4180}\approx15+42=57\ °\text C$.`], g: [[3, 'La température est juste', 'cal']] },
  { s: 'pre', q: R`**5.** Un jour nuageux, les capteurs ne fournissent que $4{,}0\ \text{kWh}$. Une résistance électrique de $2{,}0\ \text{kW}$ complète. Combien de temps doit-elle fonctionner pour atteindre $55\ °\text C$ ?`, h: 'Refais le bilan avec un terme de plus.', c: [R`$\Delta U=Q_{\text{solaire}}+Q_{\text{pertes}}+E_{\text{élec}}$, donc $E_{\text{élec}}=9{,}3-4{,}0+1{,}2=6{,}5\ \text{kWh}$.`, R`$\Delta t=\dfrac{6{,}5}{2{,}0}\approx3{,}2\ \text h$, soit environ $3\ \text h\ 15\ \text{min}$.`], g: [[3, 'Le bilan est complété, avec les bons signes', 'jus'], [2, 'La durée est juste', 'uni']] }] }
]
};
