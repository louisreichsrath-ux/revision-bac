// Grand oral. Règles : note de service de la session 2027 et foire aux questions d’éduscol (septembre 2026).
// Les questions, les plans et les réponses sont écrits pour l’appli : ce sont des points de départ, pas des sujets officiels.
// sp : m maths, s SI, t les deux. ch : chapitres utiles. plan : trois temps. jury : [question possible, éléments de réponse].
const GOS = { note: ['https://www.education.gouv.fr/bo/2026/Special4/MENE2622694N', 'Note de service du Grand oral, session 2027'], faq: ['https://eduscol.education.gouv.fr/sites/default/files/document/faq-grand-oral-129790.pdf', 'Foire aux questions, septembre 2026'], pres: ['https://eduscol.education.gouv.fr/5661/presentation-du-grand-oral', 'Présentation du Grand oral, éduscol'], grille: ['https://www.education.gouv.fr/bo/21/Hebdo31/MENE2121378N.htm', 'Grille indicative, version de 2021'] };
const GO_Q = [
{ id: 'test', sp: 'm', t: 'Pourquoi un test médical positif peut-il se tromper ?', ch: ['m13', 'm15'], plan: ['Pars d’un cas simple : une maladie rare et un test presque toujours juste.', 'Construis l’arbre pondéré, puis calcule la probabilité d’être malade sachant que le test est positif.', 'Conclus : tout dépend de la part de malades dans la population. Un second test change beaucoup le résultat.'], jury: [
  ['Donnez-nous un exemple chiffré.', R`Exemple inventé : $1\ \%$ de malades, test positif chez $99\ \%$ des malades et chez $5\ \%$ des autres. $P(T)=0{,}01\times0{,}99+0{,}99\times0{,}05=0{,}0594$, donc $P_T(M)=\dfrac{0{,}0099}{0{,}0594}\approx0{,}17$.`],
  ['Que se passe-t-il si la maladie touche une personne sur deux ?', R`Avec les mêmes taux, $P_T(M)=\dfrac{0{,}5\times0{,}99}{0{,}5\times0{,}99+0{,}5\times0{,}05}\approx0{,}95$. Un test positif devient alors très fiable.`],
  ['Quelle formule utilisez-vous ?', 'La formule des probabilités totales pour P(T), puis la définition d’une probabilité conditionnelle.']] },
{ id: 'heron', sp: 'm', t: 'Comment calculer √2 avec quelques additions et divisions ?', ch: ['m5', 'm7'], plan: ['Montre l’idée : si x est trop grand, 2/x est trop petit, donc on prend leur moyenne.', 'Écris la suite de Héron et explique pourquoi elle converge vers √2.', 'Compare sa vitesse avec celle de la dichotomie.'], jury: [
  ['Calculez les premiers termes.', R`Avec $u_0=2$ : $u_1=1{,}5$, puis $u_2=\dfrac{17}{12}\approx1{,}4167$ et $u_3=\dfrac{577}{408}\approx1{,}414216$. La valeur exacte commence par $1{,}414213$.`],
  ['Pourquoi la limite est-elle √2 ?', R`La suite est décroissante et minorée par $\sqrt2$ à partir du rang $0$, donc elle converge. Sa limite $\ell>0$ vérifie $\ell=\dfrac12\left(\ell+\dfrac2\ell\right)$, donc $\ell^2=2$.`],
  ['En quoi est-ce plus rapide que la dichotomie ?', 'La dichotomie divise l’erreur par 2 à chaque étape. Avec Héron, le nombre de décimales justes double environ à chaque étape.']] },
{ id: 'lune', sp: 'm', t: 'Combien de fois faut-il plier une feuille pour atteindre la Lune ?', ch: ['m9', 'm5'], plan: ['Fais deviner le résultat au jury, puis pose le modèle : l’épaisseur double à chaque pli.', 'Écris la suite géométrique et résous l’inéquation avec le logarithme.', 'Discute le modèle : en vrai, on ne peut plier une feuille que quelques fois.'], jury: [
  ['Faites le calcul.', R`Pour une feuille de $0{,}1$ mm et une distance d’environ $384\,000$ km : $10^{-4}\times2^n\geqslant3{,}84\times10^8$, donc $n\geqslant\dfrac{\ln(3{,}84\times10^{12})}{\ln2}\approx41{,}8$. Il faut $42$ plis.`],
  ['Pourquoi le sens de l’inégalité ne change-t-il pas ?', R`On divise par $\ln2$, qui est strictement positif.`],
  ['Et pour deux fois plus loin ?', R`Un seul pli de plus suffit : c’est la force d’une croissance exponentielle.`]] },
{ id: 'sondage', sp: 'm', t: 'Comment 1 000 personnes peuvent-elles parler pour tout un pays ?', ch: ['m15', 'm13', 'm14'], plan: ['Modélise : chaque personne tirée au hasard répond oui avec la probabilité p.', 'Montre que la fréquence observée s’éloigne rarement de p, avec l’inégalité de concentration.', 'Termine par les limites : un échantillon mal choisi trompe, même s’il est grand.'], jury: [
  ['Que donne l’inégalité de concentration ici ?', R`$P(|F_n-p|\geqslant\delta)\leqslant\dfrac{p(1-p)}{n\delta^2}\leqslant\dfrac1{4n\delta^2}$. Avec $n=1\,000$ et $\delta=0{,}05$, la borne vaut $0{,}1$.`],
  ['Pourquoi p(1 − p) est-il majoré par 1/4 ?', R`$p(1-p)=\dfrac14-\left(p-\dfrac12\right)^2\leqslant\dfrac14$.`],
  ['Pour être deux fois plus précis, combien de personnes faut-il ?', R`Quatre fois plus, car $\delta$ est au carré au dénominateur.`]] },
{ id: 'aire', sp: 'm', t: 'Peut-on calculer une aire quand on ne trouve pas de primitive ?', ch: ['m12', 'm11'], plan: ['Rappelle le lien entre aire et primitive, puis montre une fonction qui résiste, comme exp(−x²).', 'Présente la méthode des rectangles et contrôle l’erreur.', 'Compare avec une méthode au hasard, dite de Monte-Carlo.'], jury: [
  ['Comment contrôlez-vous l’erreur ?', R`Si $f$ est monotone sur $[a\,;b]$, l’intégrale est entre les deux sommes de rectangles. L’écart entre ces sommes vaut $\dfrac{(b-a)\,|f(b)-f(a)|}n$.`],
  ['La fonction exp(−x²) a-t-elle une primitive ?', 'Oui, car elle est continue sur ℝ. Mais cette primitive ne s’écrit pas avec les fonctions usuelles.'],
  ['Expliquez la méthode de Monte-Carlo.', 'On tire des points au hasard dans un rectangle d’aire connue. La fréquence des points sous la courbe, multipliée par l’aire du rectangle, approche l’aire cherchée.']] },
{ id: 'secret', sp: 'm', t: 'Combien de temps un mot de passe résiste-t-il ?', ch: ['m1', 'm9'], plan: ['Compte les mots de passe possibles selon la longueur et les caractères.', 'Estime le temps nécessaire pour tous les essayer.', 'Compare : vaut-il mieux allonger ou ajouter des symboles ?'], jury: [
  ['Combien de mots de 8 lettres minuscules ?', R`$26^8\approx2{,}1\times10^{11}$ : c’est le nombre de $8$-uplets d’un ensemble à $26$ éléments.`],
  ['Vaut-il mieux passer à 12 lettres ou à 62 caractères ?', R`$26^{12}\approx9{,}5\times10^{16}$, alors que $62^8\approx2{,}2\times10^{14}$. Ici, allonger est plus efficace.`],
  ['Votre modèle est-il réaliste ?', 'Il suppose un mot de passe tiré au hasard. Un prénom ou un mot du dictionnaire est trouvé bien plus vite.']] },
{ id: 'regul', sp: 's', t: 'Comment une voiture garde-t-elle sa vitesse dans une côte ?', ch: ['s8', 's7'], plan: ['Décris la situation et la boucle : consigne, capteur, comparateur, correcteur, moteur.', 'Explique ce qui se passe quand la pente arrive et ce que fait le correcteur.', 'Juge la performance : précision, rapidité, stabilité.'], jury: [
  ['Pourquoi reste-t-il un écart avec un correcteur proportionnel ?', 'En côte, il faut une force non nulle pour garder la vitesse. Or cette commande est proportionnelle à l’écart : si l’écart était nul, la commande le serait aussi.'],
  ['Comment annuler cet écart ?', 'On ajoute une action intégrale : la commande continue d’augmenter tant que l’écart n’est pas nul.'],
  ['Que risque-t-on si le gain est trop grand ?', 'Le système réagit plus vite, mais il peut dépasser la consigne, osciller, voire devenir instable.']] },
{ id: 'trott', sp: 's', t: 'Comment choisir le moteur d’une trottinette électrique ?', ch: ['s3', 's7'], plan: ['Pars du besoin : masse, vitesse et pente à franchir.', 'Calcule la force, puis la puissance à la roue, et remonte la chaîne avec les rendements.', 'Confronte le résultat aux moteurs du commerce et à l’autonomie.'], jury: [
  ['Quelle puissance faut-il dans une pente de 5 % ?', R`Pour $100$ kg à $20$ km/h : $F=mg\sin\alpha\approx100\times9{,}81\times0{,}05=49$ N et $v\approx5{,}6$ m/s, donc $P=Fv\approx270$ W à la roue. Il faut ajouter les frottements.`],
  ['Comment tenez-vous compte du rendement ?', R`On divise la puissance à la roue par le produit des rendements de la chaîne. Avec un rendement global de $0{,}75$, $270$ W demandent $360$ W à la batterie.`],
  ['Et au démarrage ?', R`Il faut en plus la force $ma$ pour accélérer, d’après le principe fondamental de la dynamique.`]] },
{ id: 'recup', sp: 's', t: 'Que devient l’énergie quand une voiture électrique freine ?', ch: ['s3', 's4'], plan: ['Compare un freinage classique et un freinage qui recharge la batterie.', 'Calcule l’énergie en jeu et montre la chaîne de puissance à l’envers.', 'Discute les limites : rendement, batterie pleine, freinage d’urgence.'], jury: [
  ['Quelle énergie peut-on récupérer ?', R`Pour $1\,500$ kg à $50$ km/h : $E_c=\dfrac12mv^2\approx\dfrac12\times1\,500\times13{,}9^2\approx1{,}4\times10^5$ J, soit environ $0{,}04$ kWh. On n’en récupère qu’une partie.`],
  ['Pourquoi garder des freins à disque ?', 'Le moteur ne suffit pas pour un freinage d’urgence, ni quand la batterie est pleine. Les disques assurent aussi la sécurité en cas de panne.'],
  ['Le moteur change-t-il de rôle ?', 'Oui, il est réversible : il fonctionne en générateur et reçoit une puissance mécanique.']] },
{ id: 'message', sp: 's', t: 'Comment un objet connecté sait-il qu’un message est arrivé intact ?', ch: ['s9', 's10'], plan: ['Montre le problème : un bit peut changer pendant le trajet.', 'Présente le bit de parité, puis ce qu’il ne voit pas.', 'Élargis : somme de contrôle, accusé de réception, nouvel envoi.'], jury: [
  ['Comment marche le bit de parité ?', 'L’émetteur ajoute un bit pour que le nombre de 1 soit pair. Le récepteur recompte. Si le total est impair, il y a eu une erreur.'],
  ['Quelles erreurs échappent à ce contrôle ?', 'Toutes celles qui changent un nombre pair de bits, par exemple deux bits inversés.'],
  ['Que fait-on d’un message faux ?', 'Le récepteur le rejette. Sans accusé de réception, l’émetteur le renvoie.']] },
{ id: 'pont', sp: 's', t: 'Comment répartir le poids d’un camion sur les appuis d’un pont ?', ch: ['s6', 's1'], plan: ['Isole le tablier et fais le bilan des actions mécaniques.', 'Applique le principe fondamental de la statique et trouve l’effort sur chaque appui.', 'Trace ces efforts quand le camion avance et cherche le cas le plus défavorable.'], jury: [
  ['Que valent les réactions des appuis ?', R`Pour une charge $F$ à la distance $a$ de l’appui A, sur une portée $L$ et sans le poids du pont : $R_B=\dfrac{Fa}L$ et $R_A=F\left(1-\dfrac aL\right)$.`],
  ['D’où vient l’équation des moments ?', R`Au point A, le moment de $R_A$ est nul, donc $R_B\,L-F\,a=0$.`],
  ['Que néglige votre modèle ?', 'Le poids du tablier, la largeur du pont, les vibrations et le fait qu’un camion a plusieurs essieux.']] },
{ id: 'jumeau', sp: 's', t: 'Une simulation peut-elle remplacer les essais réels ?', ch: ['s11', 's2'], plan: ['Présente un système que tu as étudié, avec sa mesure et sa simulation.', 'Compare les deux : calcule l’écart relatif et cherche d’où il vient.', 'Conclus : la simulation réduit le nombre d’essais, mais il faut la valider.'], jury: [
  ['Comment mesurez-vous l’écart ?', R`Écart relatif : $\dfrac{|\text{valeur simulée}-\text{valeur mesurée}|}{|\text{valeur mesurée}|}$, donné en pourcentage.`],
  ['D’où peut venir un écart ?', 'Des hypothèses du modèle, comme des frottements négligés, des paramètres mal connus ou de l’incertitude de mesure.'],
  ['Quand un essai réel reste-t-il indispensable ?', 'Pour valider le modèle, et dès que la sécurité est en jeu : le modèle peut oublier un phénomène.']] },
{ id: 'moteur', sp: 't', t: 'Comment une équation prédit-elle le démarrage d’un moteur ?', ch: ['m11', 's8'], plan: ['Montre la courbe de vitesse d’un moteur qui démarre.', 'Écris l’équation différentielle, résous-la, puis lis la constante de temps.', 'Compare avec une mesure et explique les écarts.'], jury: [
  ['Résolvez l’équation.', R`$\tau y'+y=K$ avec $y(0)=0$ et $\tau>0$ a pour unique solution $y(t)=K\left(1-e^{-t/\tau}\right)$.`],
  ['Que représente τ ?', R`Au bout de $\tau$, on atteint environ $63\ \%$ de la valeur finale, car $1-e^{-1}\approx0{,}63$. Au bout de $3\tau$, environ $95\ \%$.`],
  ['Que devient la courbe quand t tend vers +∞ ?', R`$\displaystyle\lim_{t\to+\infty}e^{-t/\tau}=0$, donc $y(t)$ tend vers $K$ : c’est le régime permanent.`]] },
{ id: 'gps', sp: 't', t: 'Comment un GPS trouve-t-il ma position ?', ch: ['m3', 'm4', 's9'], plan: ['Explique le principe : le temps de trajet d’un signal donne une distance.', 'Passe à la géométrie : chaque distance place le récepteur sur une sphère, et ces sphères se coupent.', 'Montre pourquoi l’heure doit être très précise.'], jury: [
  ['Que coûte une erreur d’une microseconde ?', R`$d=c\,t\approx3{,}0\times10^8\times10^{-6}=300$ m.`],
  ['Pourquoi au moins quatre satellites ?', 'Il y a quatre inconnues : trois coordonnées et le décalage de l’horloge du récepteur.'],
  ['Quelle est l’équation d’une sphère ?', R`Dans un repère orthonormé, la sphère de centre $A(a\,;b\,;c)$ et de rayon $r$ a pour équation $(x-a)^2+(y-b)^2+(z-c)^2=r^2$.`]] },
{ id: 'bras', sp: 't', t: 'Comment un bras de robot atteint-il un objet ?', ch: ['m10', 's5', 'm2'], plan: ['Décris un bras à deux segments et ses deux liaisons pivots.', 'Exprime la position de la pince avec des vecteurs et des angles.', 'Pose le problème inverse : quels angles pour atteindre un point donné ?'], jury: [
  ['Où se trouve la pince ?', R`$x=\ell_1\cos\theta_1+\ell_2\cos(\theta_1+\theta_2)$ et $y=\ell_1\sin\theta_1+\ell_2\sin(\theta_1+\theta_2)$.`],
  ['Peut-il atteindre tous les points ?', R`Non. La distance $d$ entre la base et le point doit vérifier $|\ell_1-\ell_2|\leqslant d\leqslant\ell_1+\ell_2$, et les butées réduisent encore cette zone.`],
  ['Y a-t-il une seule façon d’y arriver ?', 'En général il y en a deux, coude d’un côté ou de l’autre. On choisit celle qui évite les obstacles.']] },
{ id: 'panne', sp: 't', t: 'Pourquoi doubler les capteurs d’un avion ?', ch: ['m13', 's2'], plan: ['Pars du risque : un seul capteur en panne peut tromper tout un système.', 'Modélise les pannes par une loi binomiale et compare un, deux et trois capteurs.', 'Discute l’hypothèse d’indépendance : elle est souvent le point faible.'], jury: [
  ['Que gagne-t-on avec deux capteurs ?', R`Si chacun tombe en panne avec la probabilité $p$, indépendamment, les deux tombent en panne avec la probabilité $p^2$. Avec $p=0{,}01$, on obtient $0{,}0001$.`],
  ['Pourquoi en mettre trois ?', 'Avec deux capteurs en désaccord, on ne sait pas lequel croire. Avec trois, on suit la majorité.'],
  ['L’indépendance est-elle réaliste ?', 'Pas toujours : le givre ou un défaut de fabrication peuvent toucher tous les capteurs à la fois.']] },
{ id: 'son', sp: 't', t: 'Comment transformer une chanson en nombres ?', ch: ['m10', 's9'], plan: ['Montre un son simple, une sinusoïde, et ce que l’on mesure.', 'Explique les deux étapes : échantillonner dans le temps, puis coder chaque valeur.', 'Calcule la taille du fichier et parle du compromis entre qualité et place.'], jury: [
  ['À quel rythme faut-il mesurer ?', 'À plus de deux fois la plus haute fréquence du son. Pour aller jusqu’à 20 kHz, il faut dépasser 40 000 mesures par seconde.'],
  ['Combien de valeurs avec 16 bits ?', R`$2^{16}=65\,536$ valeurs différentes.`],
  ['Quel débit pour un CD ?', R`$44\,100\times16\times2=1\,411\,200$ bits par seconde en stéréo, soit environ $1{,}4$ Mbit/s.`]] },
{ id: 'batterie', sp: 't', t: 'Comment prévoir l’autonomie d’un vélo électrique ?', ch: ['m12', 's3'], plan: ['Présente la batterie et la puissance demandée pendant un trajet.', 'Relie énergie et puissance avec une intégrale, puis avec une valeur moyenne.', 'Compare ton estimation à l’autonomie annoncée.'], jury: [
  ['Quel est le lien entre énergie et puissance ?', R`$E=\displaystyle\int_0^TP(t)\,\mathrm dt$ : c’est l’aire sous la courbe de puissance. La puissance moyenne est $\dfrac ET$.`],
  ['Donnez une estimation.', R`Avec une batterie de $400$ Wh et une puissance moyenne de $100$ W, on tient $\dfrac{400}{100}=4$ h. À $20$ km/h, cela fait $80$ km.`],
  ['Pourquoi la réalité est-elle souvent moins bonne ?', 'Les côtes, le vent, le froid et les arrêts augmentent l’énergie dépensée ou réduisent celle que la batterie peut fournir.']] }
];
// Pour ses propres questions : ce que le jury peut toujours demander
const GO_JURY = [
  ['Pourquoi avez-vous choisi cette question ?', 'Donne une raison personnelle et vraie : un projet, une expérience, une curiosité. Une ou deux phrases suffisent.'],
  ['Pouvez-vous définir le mot le plus technique de votre exposé ?', 'Prépare une définition exacte, puis une version simple pour quelqu’un qui n’est pas spécialiste.'],
  ['Pouvez-vous refaire le calcul principal à voix haute ?', 'Donne la formule, les unités, puis l’ordre de grandeur. Tu peux aller au tableau si tu le souhaites, mais le jury ne peut pas te l’imposer.'],
  ['Quelles sont les limites de votre modèle ?', 'Cite une hypothèse simplificatrice et ce qui changerait si elle était fausse.'],
  ['Quel lien faites-vous avec le programme de votre spécialité ?', 'Nomme le chapitre et la propriété utilisée. Le jury peut interroger sur tout le programme de la spécialité.'],
  ['Et si vous aviez eu plus de temps ?', 'Propose un prolongement précis : une mesure, une autre méthode, un cas plus général.']
];
// Cinq critères de la grille indicative, quatre niveaux, reformulés pour l’élève ; puis le conseil pour progresser
const GO_CRIT = [
  ['Ta voix', ['On m’entend mal', 'On m’entend, mais c’est monotone', 'Je parle clairement, avec quelques variations', 'Ma voix rend mon propos vivant'], 'Relis ta première phrase debout, à voix haute, en posant une vraie pause après chaque idée.'],
  ['Parler en continu', ['Phrases courtes, beaucoup d’arrêts', 'Assez clair, mais vocabulaire limité', 'Phrases bien construites', 'Discours fluide, tout le temps est bien utilisé'], 'Refais l’exposé avec cinq mots-clés seulement sur ta feuille. Ne lis pas tes notes.'],
  ['Tes connaissances', ['Imprécises, même avec de l’aide', 'Justes, mais difficiles à utiliser pour répondre', 'Précises, je sais m’en servir', 'Maîtrisées, je réponds avec aisance'], 'Relis les leçons liées à ta question, puis réponds de nouveau aux questions du jury sans regarder.'],
  ['L’échange avec le jury', ['Réponses très courtes', 'Un début d’échange', 'Je réponds, je me reprends, je reformule', 'Je prends l’initiative dans l’échange'], 'Réponds en trois temps : reformule la question, réponds, puis donne un exemple.'],
  ['Ton argumentation', ['Idées sans ordre', 'Un début de raisonnement, avec des trous', 'Raisonnement construit, arguments précis', 'Raisonnement personnel, enjeux maîtrisés'], 'Écris ton plan en trois phrases reliées par « or », « donc », « cependant ».']
];
