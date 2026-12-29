{
const PY = s => '```\n' + s + '\n```';
CH.s10 = {
slug: 'algorithmes', court: 'les algorithmes et Python', sur: 'sur les algorithmes', debut: 'Commence les algorithmes et Python', src: ['progs'], ess: 2,
note: 'Tous les programmes de ce chapitre sont écrits pour l’appli et ont été exécutés avec Python 3.',
act: { pas: 0 },
ACT: {
  trace() {
    const L = ['niveau = 0', 'tours = 0', 'while niveau < 10:', '    niveau = niveau + 4', '    tours = tours + 1', 'print(tours)'], E = [[0, 0, null, 'On crée la variable niveau.']]; let n = 0, t = 0;
    E.push([1, 0, 0, 'On crée la variable tours.']);
    while (true) { E.push([2, n, t, n < 10 ? nb(n) + ' < 10 est vrai : on entre dans la boucle.' : nb(n) + ' < 10 est faux : on sort de la boucle.']); if (n >= 10) break; n += 4; E.push([3, n, t, 'On ajoute 4 au niveau.']); t++; E.push([4, n, t, 'On compte un tour de plus.']); }
    E.push([5, n, t, 'Le programme affiche ' + t + '.']);
    const k = Math.min(act.pas, E.length - 1), e = E[k];
    return `<h3>Exécute le programme à la place de Python</h3><pre>${L.map((l, i) => i === e[0] ? '<b style="color:#ffd166">▶ ' + esc(l) + '</b>' : '  ' + esc(l)).join('\n')}</pre><p>${e[3]}</p><p>niveau = <b>${e[1]}</b> ; tours = <b>${e[2] === null ? 'pas encore créée' : e[2]}</b></p><div class="rang">${k < E.length - 1 ? bt('pasact', 'Instruction suivante', 'trace,pas,1') : bt('pasact', 'Recommencer', 'trace,pas,=0', 'b2')}</div>`;
  }
},
COMP: {
  var: ['Variables et conditions', 1, 'Écris un test avec if, elif et else pour trois plages de température.'],
  bou: ['Boucles', 2, 'Fais le tableau de suivi des variables d’une boucle while, tour par tour.'],
  fon: ['Fonctions et listes', 3, 'Réécris sans modèle la fonction qui calcule la moyenne d’une liste.'],
  eta: ['Diagramme d’états-transitions', 4, 'Trace le diagramme d’états d’un feu tricolore pour piétons avec bouton.'],
  ia: ['Notions d’intelligence artificielle', 5, 'Explique avec un exemple ce que sont les données d’apprentissage.']
},
LECONS: [
{ t: 'Variables et conditions', min: 8, b: [
  ['def', 'Affectation', '`temp = 21` range la valeur 21 dans la variable `temp`. Le signe `=` n’est pas une égalité : c’est un ordre.'],
  ['tab', 'Types utiles', [['`int`', 'Un entier : `12`'], ['`float`', 'Un nombre à virgule, écrit avec un point : `3.5`'], ['`bool`', '`True` ou `False`'], ['`str`', 'Du texte : `"ouvert"`'], ['`list`', 'Une liste : `[18, 21, 19]`']]],
  ['p', 'Un programme choisit avec `if`, `elif` et `else`. Le premier test vrai est exécuté, les suivants sont ignorés. Le décalage à droite, l’**indentation**, montre ce qui dépend du test.'],
  ['ex', 'Commander un chauffage : pleine puissance sous 17 °C, demi-puissance de 17 à 20 °C exclus, arrêt sinon.', [PY(`if temp < 17:
    puissance = 100
elif temp < 20:
    puissance = 50
else:
    puissance = 0`), 'Le deuxième test n’est lu que si le premier est faux : on sait alors que `temp` vaut au moins 17.']],
  ['tab', 'Comparer et combiner', [['`==` et `!=`', 'Égal, différent'], ['`<=` et `>=`', 'Inférieur ou égal, supérieur ou égal'], ['`and`, `or`, `not`', 'Et, ou, non']]],
  ['piege', '`=` range une valeur, `==` compare deux valeurs. Et n’oublie pas les deux-points à la fin de la ligne du `if`.']],
  k: { q: 'Comment teste-t-on si la variable etat vaut 1 ?', o: ['`if etat == 1:`', '`if etat = 1:`', '`etat == 1 if:`'], e: 'La comparaison s’écrit avec deux signes égal, et la ligne finit par deux-points.' } },
{ t: 'Les boucles', min: 9, b: [
  ['tab', 'Deux boucles', [['`for i in range(5):`', 'Nombre de tours connu : `i` vaut 0, 1, 2, 3 puis 4'], ['`while condition:`', 'On recommence tant que la condition est vraie']]],
  ['act', 'trace'],
  ['p', 'Le **tableau de suivi** des variables est la meilleure méthode pour comprendre un programme, le jour du bac aussi : une colonne par variable, une ligne par tour.'],
  ['ex', 'Une batterie de 50 Wh perd 8 % de son énergie à chaque heure. Au bout de combien d’heures reste-t-il moins de 30 Wh ?', [PY(`energie = 50
heures = 0
while energie >= 30:
    energie = energie * 0.92
    heures = heures + 1
print(heures)`), 'Le programme affiche **7**. On continue **tant que** l’énergie est encore d’au moins 30 Wh : c’est le contraire de la condition d’arrêt.']],
  ['piege', 'Dans une boucle `while`, une instruction doit faire évoluer la condition. Sinon, la boucle ne s’arrête jamais.']],
  k: { q: 'Combien de tours fait la boucle « for i in range(4): » ?', o: ['4', '3', '5'], e: '`i` prend les valeurs 0, 1, 2 et 3 : cela fait 4 tours.' } },
{ t: 'Fonctions et listes', min: 9, b: [
  ['def', 'Fonction', 'Bloc d’instructions qui porte un nom, reçoit des **paramètres** et renvoie un résultat avec `return`.'],
  ['tab', 'Manipuler une liste', [['`mes[0]`', 'Le premier élément'], ['`mes[-1]`', 'Le dernier élément'], ['`len(mes)`', 'Le nombre d’éléments'], ['`mes.append(20)`', 'Ajoute 20 à la fin'], ['`for m in mes:`', 'Parcourt les éléments un par un']]],
  ['ex', 'Écrire une fonction qui renvoie la moyenne d’une liste de mesures.', [PY(`def moyenne(mes):
    somme = 0
    for m in mes:
        somme = somme + m
    return somme / len(mes)`), 'Exemple : `moyenne([18, 21, 24])` renvoie `21.0`. La liste ne doit pas être vide, sinon on divise par zéro.']],
  ['ex', 'Écrire une fonction qui compte les mesures supérieures à un seuil.', [PY(`def compte(mes, seuil):
    n = 0
    for m in mes:
        if m > seuil:
            n = n + 1
    return n`), 'La variable `n` est un **compteur** : elle part de 0 et augmente de 1 à chaque mesure trouvée.']],
  ['piege', 'Une liste de 5 éléments va de l’indice 0 à l’indice **4**. Et `return` arrête la fonction : placé dans la boucle, il l’interrompt au premier tour.']],
  k: { q: 'mes = [12, 15, 9]. Que vaut mes[1] ?', o: ['15', '12', '9'], e: 'Les indices commencent à 0 : `mes[1]` est le deuxième élément.' } },
{ t: 'Du diagramme d’états au programme', min: 11, b: [
  ['def', 'Diagramme d’états-transitions', 'Il décrit un système par ses **états** (ce qu’il fait) et ses **transitions** (l’événement ou la condition qui le fait changer d’état).'],
  ['tab', 'Exemple : une lampe à détecteur', [['État 0, éteinte', 'Passe à l’état 1 si une présence est détectée'], ['État 1, allumée', 'Passe à l’état 0 si 30 s passent sans présence']]],
  ['meth', 'traduire en programme', '1. Une variable `etat` retient l’état actuel.\n2. Un `if` ou un `elif` par état.\n3. Dans chaque état : on écrit les actions, puis on teste les transitions **qui partent de cet état**.\n4. Le tout est répété en boucle.'],
  ['ex', 'Traduire la lampe en programme. La fonction est appelée en boucle.', [PY(`def suivant(etat, presence, duree):
    if etat == 0:
        if presence:
            etat = 1
    elif etat == 1:
        if not presence and duree >= 30:
            etat = 0
    return etat`), '`duree` est le temps écoulé depuis la dernière présence, en secondes.']],
  ['piege', 'Avec deux `if` à la suite au lieu de `if` et `elif`, le programme peut traverser deux états en un seul passage.']],
  k: { q: 'Que contient une transition ?', o: ['La condition pour changer d’état', 'Le nom du programme', 'La durée de vie du système'], e: 'Elle est franchie quand l’événement se produit ou que la condition devient vraie.' } },
{ t: 'L’intelligence artificielle, en bref', min: 7, b: [
  ['p', 'Dans un programme classique, une personne écrit les règles. Avec l’**apprentissage automatique**, le programme règle lui-même ses paramètres à partir d’exemples.'],
  ['tab', 'Le vocabulaire', [['Données d’apprentissage', 'Les exemples qui servent à régler le modèle'], ['Étiquette', 'La bonne réponse associée à un exemple : « fruit mûr »'], ['Modèle', 'Ce qui est réglé : il transforme une entrée en prédiction'], ['Données de test', 'Des exemples jamais vus, pour mesurer la qualité du modèle']]],
  ['def', 'Apprentissage supervisé', 'Apprentissage à partir d’exemples **étiquetés**. On l’utilise pour classer (mûr ou non) ou pour estimer une valeur.'],
  ['ex', 'Une machine trie des pommes par caméra. Le modèle réussit 99 % des images d’apprentissage, mais 70 % des images de test. Que conclure ?', ['Seules les images de test disent comment le modèle se comporte sur des cas nouveaux.', 'Ici, il a trop bien retenu ses exemples et généralise mal : c’est le **surapprentissage**.', 'On peut ajouter des images plus variées, puis tester à nouveau.']],
  ['piege', 'Un modèle n’est jamais meilleur que ses données. S’il n’a vu que des pommes rouges, il se trompera sur les vertes.']],
  k: { q: 'Pourquoi garder des données de test à part ?', o: ['Pour évaluer le modèle sur des cas nouveaux', 'Pour aller plus vite', 'Pour cacher les erreurs'], e: 'Un bon score sur des exemples déjà vus ne prouve pas que le modèle sait généraliser.' } }
],
QUESTIONS: [
  ['var', 'cal', 'Que vaut x à la fin ?\n' + PY('x = 5\nx = x + 2\nx = x * 3'), ['21', '11', '15', '7'], 'x vaut 5, puis 7, puis 21.'],
  ['var', 'sch', 'Que vaut p si t = 25 ?\n' + PY('if t > 20:\n    p = 1\nelif t > 10:\n    p = 2\nelse:\n    p = 3'), ['1', '2', '3', '1 puis 2'], 'Le premier test vrai est exécuté, les suivants sont ignorés.'],
  ['var', 'cou', 'Quel symbole compare deux valeurs en Python ?', ['==', '=', ':=', '=>'], 'Un seul signe égal range une valeur dans une variable.'],
  ['var', 'jus', 'Une alarme sonne si la porte est ouverte et si le système est actif. Quel test écrire ?', ['`if ouverte and actif:`', '`if ouverte or actif:`', '`if ouverte and not actif:`', '`if not ouverte and actif:`'], 'Les deux conditions doivent être vraies en même temps.'],
  ['bou', 'cal', 'Que vaut s à la fin ?\n' + PY('s = 0\nfor i in range(4):\n    s = s + i'), ['6', '10', '4', '3'], 'i vaut 0, 1, 2 puis 3 : la somme est 6.'],
  ['bou', 'cal', 'Que vaut n à la fin ?\n' + PY('n = 1\nwhile n < 20:\n    n = n * 3'), ['27', '20', '9', '18'], 'n vaut 1, 3, 9, puis 27. Comme 27 n’est pas inférieur à 20, la boucle s’arrête.'],
  ['bou', 'jus', 'On veut remplir une cuve jusqu’à 100 L. Quelle condition écrire après while ?', ['`volume < 100`', '`volume >= 100`', '`volume == 100`', '`volume > 100`'], 'On continue tant que l’objectif n’est pas atteint.'],
  ['bou', 'sch', 'Que se passe-t-il ici ?\n' + PY('n = 0\nwhile n < 5:\n    print(n)'), ['La boucle ne s’arrête jamais', 'Elle affiche 0, 1, 2, 3, 4', 'Elle n’affiche rien', 'Elle fait 5 tours'], 'n ne change pas : la condition reste toujours vraie.'],
  ['fon', 'cal', 'Que renvoie f(4) ?\n' + PY('def f(a):\n    b = a + 1\n    return b * 2'), ['10', '9', '8', '5'], 'b vaut 5 et la fonction renvoie 10.'],
  ['fon', 'cou', 'Une liste contient 8 éléments. Quel est l’indice du dernier ?', ['7', '8', '9', '6'], 'Les indices commencent à 0. On peut aussi écrire −1.'],
  ['fon', 'jus', 'Que fait return ?', ['Il renvoie un résultat et arrête la fonction', 'Il affiche un résultat à l’écran', 'Il recommence la fonction', 'Il efface les variables'], 'Pour afficher, on utilise print.'],
  ['fon', 'sch', 'Que calcule cette fonction ?\n' + PY('def f(l):\n    m = l[0]\n    for x in l:\n        if x > m:\n            m = x\n    return m'), ['Le maximum de la liste', 'La moyenne de la liste', 'Le minimum de la liste', 'Le dernier élément'], 'm est remplacé chaque fois qu’un élément est plus grand.'],
  ['eta', 'cou', 'Dans un diagramme d’états, à quoi sert une transition ?', ['À passer d’un état à un autre sous une condition', 'À décrire une action permanente', 'À nommer le système', 'À mesurer une grandeur'], 'Elle porte l’événement ou la condition de passage.'],
  ['eta', 'jus', 'Un portail est dans l’état « ouverture ». Quelles transitions faut-il tester ?', ['Celles qui partent de cet état', 'Toutes celles du diagramme', 'Celles qui arrivent à cet état', 'Aucune'], 'Les autres ne concernent pas l’état actuel.'],
  ['eta', 'sch', 'Dans un programme, comment représente-t-on l’état actuel ?', ['Par une variable', 'Par une fonction différente à chaque instant', 'Par un commentaire', 'Par une boucle for'], 'On teste ensuite sa valeur avec if et elif.'],
  ['ia', 'cou', 'Qu’est-ce que l’apprentissage supervisé ?', ['Un apprentissage à partir d’exemples étiquetés', 'Un programme surveillé par caméra', 'Un programme sans données', 'Une suite de règles écrites à la main'], 'Chaque exemple est fourni avec sa bonne réponse.'],
  ['ia', 'jus', 'Un modèle a 98 % de réussite en apprentissage et 60 % en test. Il…', ['généralise mal', 'est excellent', 'est trop lent', 'n’a rien appris'], 'C’est le signe d’un surapprentissage.'],
  ['ia', 'jus', 'Quelle précaution améliore la fiabilité d’un modèle ?', ['Des exemples variés et représentatifs', 'Tester sur les exemples déjà appris', 'N’utiliser qu’un seul exemple', 'Supprimer les données de test'], 'Les données doivent ressembler aux situations réelles.']
],
OFFICIELS: [off('me1', 'Question 1.11 : compléter un programme Python'), off('ag1', 'Questions 2 à 4 : du diagramme d’état au programme'), off('me2', 'Question 1.16 : compléter un algorithme'), off('g1', 'Questions 1.15 et 1.17 : programme d’un système de sécurité')],
EXOS: [
{ id: 'bases', niv: 'Les bases', t: 'Une serre connectée', min: 30, intro: 'Une serre mesure sa température toutes les heures. Les mesures d’une journée sont rangées dans une liste `temp`. Tu peux écrire les programmes sur papier, puis les tester.', q: [
  { s: 'fon', q: '**1.** On donne `temp = [14, 16, 21, 27, 31, 24]`. Que valent `temp[0]`, `temp[3]`, `temp[-1]` et `len(temp)` ?', h: 'Le premier indice est 0.', c: ['`temp[0]` vaut 14, `temp[3]` vaut 27, `temp[-1]` vaut 24 et `len(temp)` vaut 6.'], g: [[4, 'Les quatre valeurs sont justes (1 point chacune)', 'cou']] },
  { s: 'var', q: '**2.** Écrire une fonction `commande(t)` qui renvoie `"chauffer"` si t est inférieur à 16, `"ventiler"` si t est supérieur à 28, et `"rien"` sinon.', h: 'if, elif, else.', c: [PY(`def commande(t):
    if t < 16:
        return "chauffer"
    elif t > 28:
        return "ventiler"
    else:
        return "rien"`), 'On vérifie les limites : pour 16 et pour 28, la fonction renvoie « rien ».'], g: [[2, 'Les trois cas sont traités', 'sch'], [1, 'Les comparaisons sont strictes', 'jus'], [1, 'La syntaxe est juste : deux-points et indentation', 'cou']] },
  { s: 'bou', q: '**3.** Écrire une fonction `heures_chaudes(temp, seuil)` qui renvoie le nombre de mesures strictement supérieures au seuil. Donner le résultat pour un seuil de 23.', h: 'Utilise un compteur.', c: [PY(`def heures_chaudes(temp, seuil):
    n = 0
    for t in temp:
        if t > seuil:
            n = n + 1
    return n`), 'Les mesures 27, 31 et 24 dépassent 23 : la fonction renvoie **3**.'], g: [[1, 'Le compteur est créé avant la boucle', 'sch'], [2, 'La boucle parcourt toute la liste', 'sch'], [2, 'Le return est après la boucle', 'jus'], [1, 'Le résultat est juste', 'cal']] },
  { s: 'bou', q: '**4.** La nuit, le chauffage est coupé. La serre est à 20 °C et l’écart avec l’extérieur, à 5 °C, diminue de 10 % chaque heure. Écrire un programme qui affiche au bout de combien d’heures la serre passe sous 12 °C.', h: 'Au départ, l’écart vaut 15. La serre est à 5 + écart.', c: [PY(`ecart = 15
heures = 0
while 5 + ecart >= 12:
    ecart = ecart * 0.9
    heures = heures + 1
print(heures)`), 'Le programme affiche **8**. Après 7 heures, il fait encore environ 12,2 °C ; après 8 heures, environ 11,5 °C.'], g: [[2, 'Les variables sont créées avec la bonne valeur de départ', 'sch'], [2, 'La condition est bien « tant que la serre est à 12 °C ou plus »', 'jus'], [2, 'Les deux variables évoluent dans la boucle', 'sch']] }] },
{ id: 'bac', bac: 1, niv: 'Type bac', t: 'Un portail automatique', min: 40, intro: `Un portail coulissant a quatre états.
**État 0, fermé.** Moteur à l’arrêt. Il passe à l’état 1 si la télécommande est actionnée (\`cmd\`).
**État 1, ouverture.** Moteur dans le sens 1. Il passe à l’état 2 quand le capteur de fin d’ouverture est actionné (\`fin_o\`).
**État 2, ouvert.** Moteur à l’arrêt. Il passe à l’état 3 après 20 s, si aucun obstacle n’est présent.
**État 3, fermeture.** Moteur dans le sens −1. Il passe à l’état 1 si un obstacle est détecté (\`obs\`), sinon à l’état 0 quand le capteur de fin de fermeture est actionné (\`fin_f\`).
Les variables \`cmd\`, \`fin_o\`, \`fin_f\` et \`obs\` valent \`True\` ou \`False\`. La variable \`duree\` est le temps passé dans l’état actuel, en secondes.`, q: [
  { s: 'eta', q: '**1.** Tracer le diagramme d’états-transitions du portail.', h: 'Quatre états, cinq flèches.', c: ['Le diagramme a quatre états et **cinq** transitions :', 'De 0 vers 1 : `cmd`. De 1 vers 2 : `fin_o`. De 2 vers 3 : `duree >= 20` et `non obs`.', 'De 3 vers 1 : `obs`. De 3 vers 0 : `fin_f` et `non obs`.', 'L’état initial est repéré par une flèche sans origine, ici vers l’état 0. Chaque état porte la commande du moteur.'], g: [[2, 'Les cinq transitions sont présentes, dans le bon sens', 'sch'], [1, 'Chaque transition porte sa condition', 'sch'], [1, 'Les commandes du moteur et l’état initial sont indiqués', 'cou']] },
  { s: 'fon', q: '**2.** Écrire une fonction `moteur(etat)` qui renvoie 1, −1 ou 0 selon l’état.', h: 'Deux états arrêtent le moteur.', c: [PY(`def moteur(etat):
    if etat == 1:
        return 1
    elif etat == 3:
        return -1
    else:
        return 0`)], g: [[2, 'Les quatre états sont traités', 'sch'], [1, 'La syntaxe est juste', 'cou']] },
  { s: 'eta', q: '**3.** Compléter les parties notées A, B, C et D.\n' + PY(`def suivant(etat, cmd, fin_o, fin_f, obs, duree):
    if etat == 0:
        if cmd:
            etat = 1
    elif etat == 1:
        if A:
            etat = 2
    elif etat == 2:
        if B:
            etat = 3
    elif etat == 3:
        if C:
            etat = 1
        elif D:
            etat = 0
    return etat`), h: 'Lis les transitions qui partent de chaque état.', c: ['**A :** `fin_o`', '**B :** `duree >= 20 and not obs`', '**C :** `obs`', '**D :** `fin_f`', 'Dans l’état 3, l’obstacle est testé **en premier** : la sécurité passe avant la fin de course.'], g: [[1, 'A est juste', 'sch'], [2, 'B contient les deux conditions', 'sch'], [2, 'C et D sont justes et dans cet ordre', 'jus']] },
  { s: 'eta', q: '**4.** Le portail est dans l’état 3. Au même instant, `obs` et `fin_f` valent `True`. Quel est l’état suivant ? Pourquoi est-ce important ?', h: 'Suis l’ordre des tests.', c: ['Le test sur `obs` est vrai, donc `etat` prend la valeur **1**. Le `elif` est alors ignoré.', 'Le portail se rouvre : une personne ou un objet coincé est libéré.'], g: [[1.5, 'L’état suivant est justifié par l’ordre des tests', 'jus'], [1.5, 'L’explication relie le programme à la sécurité', 'jus']] },
  { s: 'bou', q: '**5.** Les durées des dernières ouvertures, en secondes, sont rangées dans une liste. Écrire une fonction `alerte(durees)` qui renvoie `True` si la moyenne dépasse 12 s, et `False` sinon. Tester à la main avec `[10, 12, 11, 17]`.', h: 'Calcule la somme avec une boucle, puis la moyenne.', c: [PY(`def alerte(durees):
    somme = 0
    for d in durees:
        somme = somme + d
    return somme / len(durees) > 12`), 'La somme vaut 50 et la moyenne 12,5. Comme 12,5 > 12, la fonction renvoie **True** : le mécanisme est peut-être à graisser.', 'On suppose que la liste n’est pas vide.'], g: [[2, 'La moyenne est calculée avec une boucle', 'sch'], [2, 'La fonction renvoie un booléen', 'sch'], [1, 'Le test à la main est juste', 'cal']] }] }
]
};
}
