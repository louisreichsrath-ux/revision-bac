CH.s9 = {
slug: 'reseaux', court: 'l’information et les réseaux', sur: 'sur l’information et les réseaux', debut: 'Commence l’information et les réseaux', src: ['progs'], ess: 2,
note: 'Les capteurs, les trames et leurs données sont inventés pour l’appli. Au bac, le format de la trame est toujours fourni.',
act: { nbi: 3, uc: 31 },
ACT: {
  can() {
    const n = act.nbi, u = act.uc / 10, N = 2 ** n, q = 5 / N, k = Math.min(N - 1, Math.floor(u / q + 1e-9)), X = v => 35 + v * 54, Y = v => 145 - v * 25; let p = `M${X(0)} ${Y(0)}`; for (let i = 0; i < N; i++) p += `V${Y(i * q).toFixed(1)}H${X((i + 1) * q).toFixed(1)}`;
    return `<h3>Numériser une tension</h3><svg viewBox="0 0 320 165" role="img" aria-label="Caractéristique d’un convertisseur analogique numérique"><path d="M35 150V12M30 145H312" stroke="var(--encre)"/><path d="M${X(0)} ${Y(0)}L${X(5)} ${Y(5)}" stroke="var(--clair)"/><path d="${p}" fill="none" stroke="var(--bleu)" stroke-width="2.5"/><circle cx="${X(u)}" cy="${Y(k * q)}" r="6" fill="var(--orange)"/><text x="280" y="160">5 V</text></svg><label>Nombre de bits : <b>${n}</b><input type="range" data-i="nbi" min="1" max="8" step="1" value="${n}"></label><label>Tension : <b>${nb(u, 1)} V</b><input type="range" data-i="uc" min="0" max="50" step="1" value="${act.uc}"></label><p>Quantum : 5 ÷ ${N} = <b>${nb(q, 3)} V</b>. Valeur numérique : <b>${k}</b>, soit ${k.toString(2).padStart(n, '0')} en binaire.</p>`;
  }
},
COMP: {
  cod: ['Binaire, hexadécimal, conversion', 1, 'Convertis 45, 200 et 255 en binaire, puis en hexadécimal.'],
  cap: ['Capteurs et quantification', 2, 'Calcule un quantum, puis la plus petite variation mesurable.'],
  tra: ['Trames et débit', 3, 'Calcule la durée d’une trame sans oublier les bits de service.'],
  res: ['Réseaux, protocoles, modulation', 4, 'Relève l’adresse IP et le masque de ton ordinateur, puis trouve l’adresse du réseau.']
},
LECONS: [
{ t: 'Coder un nombre', min: 8, b: [
  ['def', 'Bit et octet', R`Un **bit** vaut $0$ ou $1$. Un **octet** contient $8$ bits. Avec $n$ bits, on code $2^n$ valeurs, de $0$ à $2^n-1$.`],
  ['tab', 'Poids des bits d’un octet', [['Bits 7 à 4', '128, 64, 32, 16'], ['Bits 3 à 0', '8, 4, 2, 1']]],
  ['ex', 'Écrire 173 en binaire, puis en hexadécimal.', [R`$173=128+32+8+4+1$, donc $173=1010\,1101$ en binaire.`, R`On groupe par quatre bits : $1010=10$, noté A, et $1101=13$, noté D. En hexadécimal : **AD**, souvent écrit 0xAD.`]],
  ['p', R`**Hexadécimal :** base $16$, avec les chiffres $0$ à $9$, puis A (10) à F (15). Un octet s’écrit avec deux chiffres : 0x3D vaut $3\times16+13=61$.`],
  ['p', R`**Opérations logiques :** ET vaut $1$ si les deux bits valent $1$ ; OU si l’un au moins vaut $1$ ; NON inverse.`],
  ['piege', R`La plus grande valeur sur $8$ bits est $255$, pas $256$ : on compte à partir de $0$.`]],
  k: { q: 'Combien de valeurs peut-on coder sur 10 bits ?', o: ['1024', '1023', '100'], e: R`$2^{10}=1024$ valeurs, de $0$ à $1023$.` } },
{ t: 'Du capteur au nombre', min: 9, b: [
  ['tab', 'Trois types de signaux', [['Logique', 'Deux niveaux : fin de course, bouton'], ['Analogique', 'Toutes les valeurs d’un intervalle : tension d’un capteur de température'], ['Numérique', 'Un nombre codé sur des bits']]],
  ['def', 'Convertisseur analogique-numérique (CAN)', R`Il transforme une tension en un nombre sur $n$ bits. Le **quantum** est la plus petite variation détectable : $q=\dfrac{\text{pleine échelle}}{2^n}$.`],
  ['p', R`Certains sujets écrivent $2^n-1$ au dénominateur. Utilise la formule **donnée par le sujet**. L’écart est très faible quand $n$ est grand.`],
  ['act', 'can'],
  ['ex', R`Un capteur délivre $10\ \text{mV/°C}$, avec $0\ \text V$ à $0\ °\text C$. Il est relié à un CAN de $10$ bits et de pleine échelle $5{,}0\ \text V$. Quelle est la résolution en température ? Que lit-on à $25\ °\text C$ ?`, [R`$q=\dfrac{5{,}0}{1024}\approx4{,}9\ \text{mV}$, soit $\dfrac{4{,}9}{10}\approx0{,}49\ °\text C$.`, R`À $25\ °\text C$ : $U=0{,}25\ \text V$ et $N=\dfrac{0{,}25}{0{,}004883}\approx51{,}2$. On lit $51$.`]],
  ['p', R`**Codeur incrémental :** il délivre des impulsions quand un axe tourne. Avec $500$ impulsions par tour, une impulsion correspond à $\dfrac{360}{500}=0{,}72°$. Deux voies décalées, A et B, donnent aussi le **sens** de rotation.`],
  ['piege', 'La résolution du capteur, du convertisseur et de l’affichage peuvent être différentes : c’est la plus grossière qui limite la mesure.']],
  k: { q: R`Un CAN de $8$ bits a une pleine échelle de $2{,}56\ \text V$. Quel est son quantum ?`, o: [R`$10\ \text{mV}$`, R`$0{,}32\ \text V$`, R`$2{,}56\ \text{mV}$`], e: R`$\dfrac{2{,}56}{256}=0{,}010\ \text V$.` } },
{ t: 'Transmettre : trame et débit', min: 9, b: [
  ['def', 'Protocole et trame', 'Un **protocole** est l’ensemble des règles d’un échange. Une **trame** est un bloc de bits organisé : début, adresse, données, contrôle, fin.'],
  ['p', R`**Liaison série asynchrone, cas courant :** un bit de départ à $0$, huit bits de donnée (poids faible en premier), un bit d’arrêt à $1$. Il faut donc $10$ bits pour transmettre un octet.`],
  ['th', 'Durée de transmission', R`$t=\dfrac{\text{nombre total de bits}}{\text{débit en bit/s}}$. Le **débit utile** ne compte que les bits de données. Il est inférieur au débit binaire.`],
  ['ex', R`On envoie $6$ octets à $9600\ \text{bit/s}$, avec un bit de départ et un bit d’arrêt par octet. Calculer la durée et le débit utile.`, [R`$6\times10=60$ bits, donc $t=\dfrac{60}{9600}=6{,}25\ \text{ms}$.`, R`Débit utile : $\dfrac{6\times8}{6{,}25\times10^{-3}}=7680\ \text{bit/s}$.`]],
  ['p', '**Bit de parité :** ajouté pour que le nombre total de 1 soit pair, ou impair. Il détecte une erreur sur un seul bit, sans la corriger.'],
  ['tab', 'Supports et bus courants', [['Série asynchrone (UART)', 'Deux appareils, sans fil d’horloge'], ['I²C', 'Deux fils, horloge et données ; chaque composant a une adresse'], ['CAN (automobile)', 'Un bus partagé, robuste, avec des priorités'], ['Sans fil', 'Wi-Fi, Bluetooth, LoRa']]],
  ['piege', 'Le mot CAN a deux sens en SI : convertisseur analogique-numérique et bus de communication. Le contexte tranche.']],
  k: { q: 'Pourquoi le débit utile est-il inférieur au débit binaire ?', o: ['Des bits servent à l’organisation de la trame', 'Les données sont plus lentes', 'Le câble perd des bits'], e: 'Départ, arrêt, adresse, contrôle.' } },
{ t: 'Réseaux et objets connectés', min: 10, b: [
  ['def', 'Client et serveur', 'Le **client** demande un service, le **serveur** répond. Dans le **cloud**, les serveurs sont distants et accessibles par Internet.'],
  ['def', 'Adresse IP et masque', R`Une adresse IPv4 contient $4$ octets, par exemple $192.168.1.37$. Le **masque** dit quelle partie désigne le réseau. Un ET logique entre l’adresse et le masque donne l’adresse du réseau.`],
  ['ex', 'Adresse 192.168.1.37, masque 255.255.255.0. Donner l’adresse du réseau et le nombre d’appareils possibles.', [R`Les trois premiers octets sont gardés, le dernier devient $0$ : réseau **192.168.1.0**.`, R`Le dernier octet offre $2^8=256$ valeurs. On retire l’adresse du réseau (0) et celle de diffusion (255) : **254** appareils.`]],
  ['p', '**Encapsulation :** chaque couche ajoute ses informations autour des données. Un message HTTP est placé dans un segment TCP, puis dans un paquet IP, puis dans une trame Ethernet ou Wi-Fi. Comme une lettre dans une enveloppe, elle-même dans un sac postal.'],
  ['def', 'Internet des objets', 'Des objets équipés de capteurs qui envoient leurs données par un réseau. LoRa convient à des petits messages, sur une longue distance, avec une faible consommation. Le Wi-Fi offre un débit bien plus grand, mais consomme davantage et porte moins loin.'],
  ['tab', 'Moduler un signal numérique', [['En amplitude', 'Le 0 et le 1 correspondent à deux amplitudes de l’onde porteuse'], ['En fréquence', 'Le 0 et le 1 correspondent à deux fréquences']]],
  ['p', 'La **modulation** adapte le signal au canal, par exemple une antenne. La **démodulation** retrouve les bits à la réception.'],
  ['piege', 'Deux appareils communiquent directement s’ils sont dans le **même réseau**. Sinon, il faut un routeur.']],
  k: { q: 'Masque 255.255.255.0 : lesquelles de ces adresses sont dans le même réseau ?', o: ['192.168.4.10 et 192.168.4.200', '192.168.4.10 et 192.168.5.10', '10.0.0.1 et 192.168.0.1'], e: 'Les trois premiers octets sont identiques.' } }
],
QUESTIONS: [
  ['cod', 'cal', 'Que vaut 0010 1100 en décimal ?', ['44', '28', '52', '88'], R`$32+8+4$.`],
  ['cod', 'cal', 'Que vaut 0x1F en décimal ?', ['31', '16', '115', '25'], R`$1\times16+15$.`],
  ['cod', 'cal', 'Combien de bits faut-il au minimum pour coder les valeurs de 0 à 300 ?', ['9', '8', '10', '300'], R`$2^8=256$ ne suffit pas, $2^9=512$ suffit.`],
  ['cap', 'cal', R`Un CAN de $12$ bits a une pleine échelle de $4{,}096\ \text V$. Quel est son quantum ?`, [R`$1\ \text{mV}$`, R`$0{,}34\ \text V$`, R`$4\ \text{mV}$`, R`$12\ \text{mV}$`], R`$\dfrac{4{,}096}{4096}$.`],
  ['cap', 'cal', R`Un codeur donne $200$ impulsions par tour. Quel angle correspond à une impulsion ?`, [R`$1{,}8°$`, R`$0{,}56°$`, R`$200°$`, R`$3{,}6°$`], R`$\dfrac{360}{200}$.`],
  ['cap', 'jus', 'Pourquoi un codeur a-t-il deux voies décalées ?', ['Pour connaître le sens de rotation', 'Pour doubler la tension', 'Pour consommer moins', 'Pour mesurer la température'], 'On regarde laquelle passe à 1 en premier.'],
  ['tra', 'cal', R`$20$ octets sont envoyés avec $10$ bits par octet, à $1000\ \text{bit/s}$. Quelle durée ?`, [R`$0{,}20\ \text s$`, R`$0{,}16\ \text s$`, R`$0{,}020\ \text s$`, R`$2\ \text s$`], R`$\dfrac{200}{1000}$.`],
  ['tra', 'cou', 'À quoi sert un bit de parité ?', ['À détecter une erreur', 'À corriger toute erreur', 'À accélérer l’envoi', 'À donner l’adresse'], 'Il détecte un nombre impair de bits faux.'],
  ['tra', 'sch', 'Dans une liaison série asynchrone, comment repère-t-on le début d’un octet ?', ['Par un bit de départ', 'Par une horloge transmise', 'Par l’adresse IP', 'Par le bit de parité'], 'La ligne passe de 1, au repos, à 0.'],
  ['res', 'cou', 'Quel est le rôle d’un serveur ?', ['Répondre aux demandes des clients', 'Demander des données', 'Mesurer une grandeur', 'Relier deux câbles'], 'C’est l’architecture client-serveur.'],
  ['res', 'cal', 'Adresse 10.5.8.20, masque 255.255.0.0. Quelle est l’adresse du réseau ?', ['10.5.0.0', '10.5.8.0', '10.0.0.0', '0.0.8.20'], 'On garde les deux premiers octets.'],
  ['res', 'jus', 'Un capteur dans un champ envoie 20 octets par heure, à 5 km. Quelle liaison choisir ?', ['LoRa', 'Bluetooth', 'Wi-Fi', 'Un câble USB'], 'Longue distance, petit débit, faible consommation.'],
  ['res', 'cou', 'Dans une modulation en fréquence, le 0 et le 1 se distinguent par…', ['deux fréquences', 'deux amplitudes', 'deux adresses', 'deux antennes'], 'Dans une modulation en amplitude, la fréquence ne change pas.']
],
OFFICIELS: [off('g1', 'Bus I²C, résolution d’un capteur et trames (questions 1.12 à 1.17)'), off('me1', 'Codeur, impulsions et durée de transmission (questions 1.12 à 1.17)'), off('ag2', 'Codeur et durée d’une trame (questions 10 à 15)')],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Une station météo', min: 25, intro: R`Une station mesure la température avec un capteur de sensibilité $20\ \text{mV/°C}$, qui délivre $0\ \text V$ à $-40\ °\text C$. La tension est convertie par un CAN de $10$ bits, de pleine échelle $3{,}3\ \text V$, avec $q=\dfrac{3{,}3}{1024}$. La station est reliée au réseau de la maison : adresse $192.168.0.12$, masque $255.255.255.0$.`, q: [
  { s: 'cap', q: R`**1.** Quelle est la tension du capteur à $25\ °\text C$ ?`, h: R`L’origine est à $-40\ °\text C$.`, c: [R`L’écart avec l’origine est $25-(-40)=65\ °\text C$, donc $U=65\times0{,}020=1{,}30\ \text V$.`], g: [[3, 'La tension est juste, avec la bonne origine', 'cal']] },
  { s: 'cap', q: '**2.** Calculer le quantum, puis la plus petite variation de température détectable.', h: 'Divise le quantum par la sensibilité.', c: [R`$q=\dfrac{3{,}3}{1024}\approx3{,}22\ \text{mV}$.`, R`$\dfrac{3{,}22}{20}\approx0{,}16\ °\text C$.`], g: [[2, 'Le quantum est juste, avec son unité', 'uni'], [2, 'La résolution en température est juste', 'cal']] },
  { s: 'cod', q: R`**3.** Quelle valeur numérique obtient-on à $25\ °\text C$ ? L’écrire en binaire sur $10$ bits.`, h: R`Partie entière de $\dfrac Uq$.`, c: [R`$N=\dfrac{1{,}30}{3{,}3}\times1024\approx403{,}4$, donc $N=403$.`, R`$403=256+128+16+2+1$ : $01\,1001\,0011$.`], g: [[2, 'La valeur entière est juste', 'cal'], [3, 'L’écriture binaire est juste', 'cal']] },
  { s: 'res', q: R`**4.** Un téléphone a l’adresse $192.168.0.75$, avec le même masque. Peut-il communiquer directement avec la station ?`, h: 'Compare les adresses de réseau.', c: [R`Station : réseau $192.168.0.0$. Téléphone : réseau $192.168.0.0$. Ils sont dans le **même réseau**, donc ils peuvent communiquer directement.`], g: [[2, 'Les deux adresses de réseau sont trouvées', 'cal'], [2, 'La conclusion est justifiée', 'jus']] },
  { s: 'res', q: '**5.** Le téléphone affiche la température lue sur la station. Qui est le client, qui est le serveur ?', h: 'Qui demande ?', c: ['Le téléphone demande la valeur : il est le **client**. La station répond : elle est le **serveur**.'], g: [[4, 'Les deux rôles sont justifiés', 'cou']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'La tourelle d’une caméra', min: 40, intro: R`Une caméra tourne sur une tourelle. Un codeur de $400$ impulsions par tour est monté sur le **moteur**. Un réducteur de rapport $\dfrac1{25}$ entraîne la tourelle.
Une carte envoie la position au poste de commande par une liaison série à $19\,200\ \text{bit/s}$. Chaque octet est encadré par un bit de départ et un bit d’arrêt.
**Trame :** un octet de début ($0\text{x}A5$), un octet d’adresse, deux octets de position (poids fort en premier), un octet de contrôle.
**Exigences :** résolution de $0{,}05°$ ou mieux sur la tourelle ; $200$ positions par seconde au moins.`, q: [
  { s: 'cap', q: '**1.** Calculer la résolution sur la tourelle et conclure.', h: 'Combien d’impulsions pour un tour de tourelle ?', c: [R`Un tour de tourelle correspond à $25$ tours du moteur, soit $25\times400=10\,000$ impulsions.`, R`Résolution : $\dfrac{360}{10\,000}=0{,}036°<0{,}05°$. L’exigence est respectée.`], g: [[2, 'Le nombre d’impulsions est juste', 'cal'], [2, 'La conclusion compare à l’exigence', 'jus']] },
  { s: 'cod', q: '**2.** Combien de bits faut-il pour coder toutes les positions sur un tour ? Justifier les deux octets de la trame.', h: R`Cherche $n$ tel que $2^n\geqslant10\,000$.`, c: [R`$2^{13}=8192<10\,000\leqslant2^{14}=16\,384$ : il faut $14$ bits.`, R`Un octet ne suffit pas, deux octets offrent $16$ bits : c’est suffisant.`], g: [[2, 'Le nombre de bits est justifié', 'jus'], [1, 'Les deux octets sont justifiés', 'jus']] },
  { s: 'cod', q: R`**3.** La trame reçue est : $\text{A5 03 09 C4 75}$, en hexadécimal. Quelle est la position de la tourelle en degrés ?`, h: R`La position est $0\text{x}09\text{C}4$.`, c: [R`Position : $0\text{x}09=9$ et $0\text{x}\text{C}4=12\times16+4=196$, donc $N=9\times256+196=2500$ impulsions.`, R`Angle : $2500\times0{,}036=90°$.`], g: [[1, 'Les bons octets sont repérés', 'sch'], [2, 'La valeur décimale est juste', 'cal'], [1, 'L’angle est juste', 'cal']] },
  { s: 'tra', q: '**4.** Calculer la durée d’une trame, puis le nombre maximal de trames par seconde. Conclure.', h: 'Dix bits par octet.', c: [R`$5\times10=50$ bits, donc $t=\dfrac{50}{19\,200}\approx2{,}6\ \text{ms}$.`, R`$\dfrac{19\,200}{50}=384$ trames par seconde au maximum, plus que les $200$ demandées. L’exigence est respectée.`], g: [[2, 'La durée est juste', 'cal'], [2, 'La conclusion compare à l’exigence', 'jus']] },
  { s: 'tra', q: '**5.** Calculer le débit utile maximal, si l’on ne compte que les octets de position. Commenter.', h: 'Seize bits utiles sur cinquante.', c: [R`Débit utile : $384\times16=6144\ \text{bit/s}$, soit $32\ \%$ du débit binaire.`, 'Le reste sert à repérer, adresser et contrôler la trame.'], g: [[2, 'Le débit utile est juste', 'cal'], [1, 'Le rôle des autres bits est expliqué', 'cou']] },
  { s: 'res', q: '**6.** On veut remplacer le câble par une liaison radio. Que faut-il ajouter, et pourquoi ?', h: 'Pense à la forme du signal.', c: ['Il faut **moduler** une porteuse, en amplitude ou en fréquence, pour que le signal puisse être émis par une antenne, puis le **démoduler** à la réception.', 'Il faut aussi vérifier que le débit de la liaison reste suffisant.'], g: [[2, 'Modulation et démodulation sont expliquées', 'cou']] }] }
]
};
