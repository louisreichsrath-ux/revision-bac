// ---------- Visite guidée ----------
// Elle ouvre les vraies rubriques et éclaire un élément à la fois. L’appli est bloquée dessous (inert) : rien ne peut entrer dans les progrès.
// Une étape : [adresse, élément éclairé, où c’est, titre, texte, mini-essai]. L’élément est un sélecteur, ou « = » suivi du début d’un titre de la page.
const CLEV = 'revision-bac.visite'; // à part des progrès : vu = invitation déjà traitée, ok = parties finies, pos = étape où reprendre, qcm = meilleur score
let VIS = { vu: 0, ok: {}, pos: {}, qcm: null };
const VISITES = [
  ['court', 'L’essentiel', 'Pour démarrer, en 2 minutes', [
    ['accueil', '.nuit .carte', 'Accueil', 'Un seul bouton pour démarrer', 'L’appli choisit la prochaine étape utile. Si tu ne sais pas quoi faire, touche « Continuer ».'],
    ['accueil', '=Aujourd’hui', 'Accueil', 'Tes actions du jour', 'Quelques actions courtes, avec ce qu’il y a à faire. Le reste attend dans « M’organiser ».'],
    ['accueil', 'nav', 'Partout dans l’appli', 'Le menu', 'Accueil, Réviser, Cours, Carnet et Progrès : ces cinq rubriques restent toujours à portée de main.'],
    ['reviser', 'main .carte', 'Réviser', 'Le chapitre en cours', 'Un chapitre avance en quatre étapes : Cours, QCM, Exercices, Bilan. Une coche ✓ apparaît quand une étape est réussie.'],
    ['reviser', '=Apprendre', 'Réviser', 'Trois façons de travailler', '« Apprendre » pour comprendre, « S’entraîner » pour pratiquer un peu chaque jour, « Se tester » pour les conditions de l’épreuve.'],
    ['carnet', '=Tes fautes en cours', 'Carnet', 'Tes erreurs deviennent utiles', 'Chaque erreur de QCM se range ici toute seule, puis revient avec une autre question, jusqu’à ce que tu la réussisses.'],
    ['progres', '.radar', 'Progrès', 'Ta maîtrise en un coup d’œil', 'Plus la surface bleue grandit, plus tu maîtrises. Le trait pointillé est l’objectif : 80 %.']
  ]],
  ['org', 'Accueil et organisation', 'Dates, planning, contrôles, recherche', [
    ['accueil', '.haut', 'Accueil', 'Le compte à rebours', 'Le nombre de jours avant la philo, puis avant les écrits de maths et de SI.'],
    ['chapitres', '.coche', 'Paramètres, Mes chapitres vus en classe', 'Coche ce que tu as vu en classe', 'À faire en premier : l’appli s’appuie sur les chapitres cochés pour te proposer du travail. Certains sont déjà cochés au départ, alors corrige la liste, puis complète-la pendant l’année.'],
    ['objectif', '=Mon objectif', 'Accueil, Objectif du jour', 'Un objectif en minutes', 'Choisis de 10 à 60 minutes par jour. Les minutes comptent ce que tu termines, pas le temps passé devant l’écran.'],
    ['organiser', '=Mes matières', 'Accueil, Tout voir', 'Toutes tes matières', 'Un carreau par chapitre : blanc s’il n’est pas encore vu, clair s’il est vu en classe, foncé s’il est validé.'],
    ['controle', '=Nouveau contrôle', 'Accueil, J’ai un contrôle le…', 'Préparer un contrôle', 'Donne la matière, la date et les chapitres. L’appli répartit le travail jusqu’à la veille. Si tu manques une séance, le reste se répartit sur les jours suivants.'],
    ['planning', '=Quels jours', 'Accueil, Tout voir, Planning', 'Le planning jusqu’au bac', 'Choisis tes jours, tes heures et la durée des séances. Une semaine ratée ? Rien ne s’empile : le travail se répartit sur les semaines qui restent.'],
    ['lycee', '=Ajouter un cours', 'Accueil, Tout voir, Emploi du temps', 'Ton emploi du temps du lycée', 'Ajoute tes cours et tes activités : tes séances se placent dans tes moments libres. Les semaines A et B et les vacances sont prises en compte.'],
    ['echeances', '=Inscription et début|.ech', 'Accueil, Tout voir, Échéances', 'Les dates à ne pas manquer', 'Parcoursup, concours et épreuves du bac, avec un compte à rebours et la source de chaque date.'],
    ['recherche', '.champ', 'La loupe, en haut de l’écran', 'Tout retrouver', 'Un chapitre, une définition, un auteur, une rubrique : tape un mot et touche le résultat. Sur ordinateur, Ctrl+K ouvre la recherche.']
  ]],
  ['app', 'Apprendre', 'Cours, rappels, résumés, podcasts, repères', [
    ['cours', 'main .rang', 'Cours', 'Tous les cours', 'Choisis une matière, puis un chapitre. Tu peux lire ce que tu veux, même si ce n’est pas encore vu en classe.'],
    ['suites', '.etapes + .carte + .carte|main .carte', 'Un chapitre', 'Des leçons courtes', 'Chaque leçon tient en quelques minutes : l’idée, la définition ou la propriété, un exemple rédigé et l’erreur à éviter.'],
    ['suites-cours-1', '=Vérifie que c’est clair', 'À la fin de chaque leçon', 'Une question pour vérifier', 'Une erreur ici ne va pas dans ton carnet. Essaie :', { k: 'q', q: 'Dans une démonstration par récurrence, que faut-il en plus de l’hérédité ?', o: ['L’initialisation', 'Un graphique', 'La limite de la suite'], e: 'Sans initialisation, l’hérédité ne prouve rien : personne ne pousse le premier domino.' }],
    ['suites-premiere', '.rappel|main .carte', 'Un chapitre, Rappel de première', 'Une base oubliée ?', 'Les notions des années précédentes utiles au chapitre. Ouvre seulement ce qu’il te manque : rien n’est noté. La rubrique existe en maths, en physique et en SI.'],
    ['suites-resume', 'main .carte', 'Réviser, Résumés', 'Le résumé', 'L’essentiel de chaque leçon, à relire ou à imprimer.'],
    ['suites-infographie', '.info header|main .carte', 'Réviser, Infographies', 'L’infographie', 'Une idée clé par leçon, pour revoir un chapitre d’un coup d’œil.'],
    ['suites-podcast', '.lecteur', 'Réviser, Podcasts', 'Écouter le cours', 'Lance la lecture, change de leçon avec les flèches et règle la vitesse. Pratique dans le bus.'],
    ['suites-veille', 'main .carte', 'Réviser, Fiche de la veille', 'Une page avant le contrôle', 'Les définitions, propriétés et formules du chapitre sur une feuille A4 à imprimer. Elle ne remplace pas les exercices.'],
    ['reperes', '=Ta prochaine série|main .carte', 'Réviser, Repères', 'Le vocabulaire de philo', '31 repères, comme croire / savoir ou absolu / relatif. Tu lis cinq fiches, puis tu réponds à 10 questions.'],
    ['mes-cours', '=Déposer un cours', 'Réviser, Mes cours', 'Dépose ton propre cours', 'Colle le texte ou ouvre un fichier texte. Ton cours reste sur ton appareil, rangé avec le bon chapitre.']
  ]],
  ['ent', 'S’entraîner', 'QCM, exercices, fiches, calcul, modèles', [
    ['suites-qcm', 'main .carte', 'Un chapitre, QCM', 'Le QCM du chapitre', '10 questions, corrigées une par une. Essaie (ici, rien n’est compté) :', { k: 'q', q: 'Quelle est la dérivée de la fonction $x\\mapsto x^3$ sur $\\mathbb{R}$ ?', o: ['$3x^2$', '$x^2$', '$3x$'], e: 'Pour $n$ entier, $n\\geqslant 1$, la dérivée de $x^n$ est $n\\,x^{n-1}$. Ici $n=3$.', non: 'Dans un vrai QCM, cette erreur irait dans ton carnet et reviendrait demain avec une autre question.' }],
    ['suites-exos', '.etapes + .carte|main .carte', 'Un chapitre, Exercices', 'Les exercices rédigés', 'Rédige sur papier, ouvre un indice si tu bloques, puis compare avec la correction. Tu coches ce que tu as vraiment écrit, et l’appli calcule ta note.'],
    ['faibles', 'main .carte', 'Réviser, Points faibles', '15 minutes sur ce qui est fragile', 'L’appli regarde tes réponses et ton carnet, puis compose la séance : un rappel, trois questions par point et quelques fiches.'],
    ['fiches', '=Aujourd’hui', 'Réviser, Fiches', 'Les fiches à retourner', 'Réponds dans ta tête, puis retourne la fiche :', { k: 'f', q: 'Pour $a>0$ et $b>0$, que vaut $\\ln(ab)$ ?', r: '$\\ln(ab)=\\ln(a)+\\ln(b)$', e: 'Une fiche sue revient après 1, 3, 7, 16, 35 puis 80 jours. Une fiche ratée revient dans la série, puis demain.' }],
    ['quiz', 'main .carte', 'Réviser, Quiz', 'Mélanger les chapitres', '10 questions prises dans plusieurs chapitres. Il faut reconnaître la bonne méthode, comme au bac.'],
    ['calcul', 'main .carte', 'Réviser, Calcul', 'Calculer sans calculatrice', 'Des séries de 5 minutes, par thème ou mélangées. Essaie :', { k: 'q', q: 'Combien font 25 % de 80 ?', o: ['20', '25', '32'], e: '25 %, c’est un quart. Et $80\\div 4=20$.' }],
    ['newton-modele', '#msvg|.mfig', 'Réviser, Modèles', 'Des modèles à manipuler', 'Un exemple concret par chapitre de physique et de SI, avec des défis. Ici, un traîneau de 20 kg freiné par un frottement de 15 N. Change la force :', { k: 'm' }],
    ['challenges', '=Pour commencer|main .carte', 'Réviser, Challenges', 'Des problèmes difficiles', 'Ils se cherchent longtemps, avec des indices à ouvrir un par un. Un challenge s’ouvre quand ses chapitres sont cochés. Le rater ne fait baisser aucun progrès.'],
    ['demos-test', '=Comment ça marche', 'Réviser, Démonstrations', 'Les démonstrations de maths expertes', 'Tu rédiges, tu demandes un indice si besoin, puis tu compares. Si ta méthode est différente, l’appli essaie tes calculs avec des nombres. Le cours correspondant est dans chaque chapitre.']
  ]],
  ['test', 'Se tester', 'DS, examens blancs, concours, grand oral', [
    ['suites-exo-ds', '=Chronomètre|main .carte', 'Réviser, DS type', 'Le DS type du chapitre', 'Un devoir complet, avec un chronomètre et un barème. Il faut 14/20 ici et 8/10 au QCM pour valider le chapitre, ou 16/20 et 9/10 avec l’exigence élevée.'],
    ['blancs', '=Maths, 4 h|main .carte', 'Réviser, Examens blancs', 'Les examens blancs', 'Des sujets complets de maths, de SI avec sa partie physique, et de philosophie. Garde-les pour le printemps, quand presque tout est vu.'],
    ['concours', '=Vrai ou faux', 'Réviser, Geipi Polytech', 'Le concours Geipi Polytech', 'Pour les candidats au concours : des séries de vrai ou faux, des problèmes de maths et de SI, des fiches et les liens vers les sujets officiels corrigés.'],
    ['grand-oral', '=Mes deux questions', 'Réviser, Grand oral', 'Préparer tes deux questions', 'Écris ici tes deux questions et ton plan, puis fais-les valider par tes professeurs.'],
    ['grand-oral', '=Questions pour s’entraîner', 'Réviser, Grand oral', 'Simuler l’oral', 'Choisis une question : l’appli chronomètre la préparation, l’exposé et l’échange. Tu peux t’enregistrer, puis t’évaluer avec une grille.']
  ]],
  ['suivi', 'Carnet et progrès', 'Erreurs, bilan, note du bac, sauvegarde', [
    ['carnet', '=Tes fautes en cours', 'Carnet', 'Les fautes qui reviennent', 'Une faute revient le lendemain, puis 3 jours et 7 jours plus tard. Après trois réussites de suite, elle sort du carnet.'],
    ['carnet', '=Ajoute une faute', 'Carnet', 'Les fautes de tes copies', 'Après un devoir rendu, note ici ce qui t’a coûté des points.'],
    ['suites-bilan', '=À approfondir', 'Un chapitre, Bilan', 'Le bilan du chapitre', 'Ce que tu sais, ce qu’il faut revoir, et ta maîtrise notion par notion.'],
    ['progres', '=Où j’en suis', 'Progrès', 'Ta maîtrise par matière', 'Un chapitre compte ses leçons lues (25 %), ton meilleur QCM (35 %) et ta meilleure note au DS type (40 %).'],
    ['note-bac', '=Mon objectif', 'Progrès, Ma note du bac', 'Ta note du bac', 'Entre tes notes et choisis ton objectif : avec les coefficients, l’appli calcule ce qu’il te faut ailleurs.'],
    ['transfert', '=1. Enregistre', 'Progrès, Transférer', 'Sauvegarder tes progrès', 'Tes progrès restent sur cet appareil, sans compte. Enregistre un fichier de temps en temps : il sert aussi à passer du téléphone à l’ordinateur.']
  ]],
  ['par', 'Paramètres', 'Mise à jour, affichage, son, exigence', [
    ['parametres', '=Mise à jour', 'Paramètres', 'Les mises à jour', 'Le bouton cherche une nouvelle version, et « Nouveautés » dit ce qui a changé. Tes progrès sont gardés.'],
    ['parametres', '=Affichage', 'Paramètres', 'Le confort de lecture', 'Thème clair ou sombre, luminosité, taille du texte, contraste renforcé et animations.'],
    ['parametres', '=Son', 'Paramètres', 'Les sons', 'Un son pour une réponse juste, une réponse fausse ou une fin d’exercice. Tu règles le volume, ou tu coupes tout.'],
    ['parametres', '=Révision', 'Paramètres', 'Le niveau d’exigence', 'Normale : 8/10 au QCM et 14/20 au DS type. Élevée : 9/10 et 16/20, pour viser plus haut.'],
    ['parametres', '=Remettre à zéro', 'Paramètres', 'Repartir de zéro', 'Pour retrouver les réglages d’origine, ou effacer tes progrès. L’effacement est définitif : enregistre d’abord un fichier.'],
    ['parametres', '=Visite guidée', 'Paramètres', 'Revoir la visite', 'Tu peux relancer chaque partie d’ici, quand tu veux.']
  ]]
];
// QCM de fin : [question, réponses (la première est juste), explication, partie à revoir]
const VQCM = [
  ['Tu te trompes à une question de QCM. Que fait l’appli ?', ['Elle range l’erreur dans ton carnet et la fait revenir le lendemain', 'Elle efface ton meilleur score', 'Rien, il faut tout noter soi-même'], 'L’erreur revient le lendemain avec une autre question, puis 3 jours et 7 jours plus tard.', 'suivi'],
  ['Tu as un contrôle vendredi. Où le dire à l’appli ?', ['Dans « J’ai un contrôle le… », sur l’accueil', 'Dans « Mes cours »', 'Dans le carnet d’erreurs'], 'Tu donnes la date et les chapitres, et l’appli répartit le travail jusqu’à la veille.', 'org'],
  ['Le chapitre utilise une notion de première que tu as oubliée. Où aller ?', ['Dans « Rappel de première »', 'Dans « Challenges »', 'Dans « Examens blancs »'], 'Chaque chapitre de maths, de physique et de SI a son rappel, et rien n’y est noté.', 'app'],
  ['Quelle rubrique fait revenir les formules au bout de 1, 3, 7 jours puis davantage ?', ['Les fiches', 'Les podcasts', 'Les infographies'], 'Une fiche sue revient de plus en plus tard. Une fiche ratée revient dans la série, puis le lendemain.', 'ent'],
  ['Avec l’exigence normale, que faut-il pour valider un chapitre ?', ['8/10 au QCM et 14/20 au DS type', '10/10 au QCM, sans exercice', 'Avoir lu toutes les leçons'], 'Lire ne suffit pas : il faut aussi réussir le QCM et le DS type.', 'test'],
  ['Tu changes de téléphone. Comment garder tes progrès ?', ['Enregistrer un fichier, puis l’ouvrir sur le nouvel appareil', 'Ils suivent tout seuls, grâce à ton compte', 'C’est impossible'], 'Il n’y a pas de compte : tes progrès restent sur l’appareil, et le fichier les transporte.', 'suivi'],
  ['Le texte est trop petit. Où le régler ?', ['Dans « Paramètres », partie « Affichage »', 'Dans « Progrès »', 'Dans « M’organiser »'], 'La taille du texte va de petite à très grande. Le thème et le contraste sont au même endroit.', 'par']
];
const visite = id => VISITES.find(v => v[0] === id);
const chargeV = () => { try { const o = obj(JSON.parse(localStorage.getItem(CLEV))); VIS.vu = o.vu ? 1 : 0; VIS.qcm = num(o.qcm, 0, VQCM.length, null); VISITES.forEach(v => { if (obj(o.ok)[v[0]]) VIS.ok[v[0]] = 1; const n = num(obj(o.pos)[v[0]], 1, v[3].length - 1, 0); if (Number.isInteger(n) && n) VIS.pos[v[0]] = n; }); } catch (e) { } }; // appelée par app.js, une fois ses outils définis
const gardeV = () => { try { localStorage.setItem(CLEV, JSON.stringify(VIS)); } catch (e) { } };

// Invitation sur l’accueil : complète la première fois, en deux lignes pour qui a déjà des progrès
const invite = () => U.vplus ? '<section class="carte" role="status"><p><b>C’est noté.</b> La visite t’attend dans les <a href="#parametres">Paramètres</a>.</p></section>' : VIS.vu ? '' : `<section class="carte invite"><div><h2>${S.maj ? 'Nouveau : la visite guidée' : 'Bienvenue dans Révision Bac'}</h2><p>${S.maj ? 'Découvre les rubriques que tu n’as pas encore ouvertes.' : 'Découvre l’appli en 2 minutes, directement sur ses écrans. Rien n’est noté.'}</p></div><div class="rang">${S.maj ? '<a class="bt b2" href="#visite">Voir la visite</a>' : bt('vgo', 'Commencer la visite', 'court')}${bt('vplus', 'Plus tard', '', 'b2')}</div></section>`;
const lienVisite = () => `<section class="carte liste"><h2>Visite guidée</h2>${lien('visite', 'Découvrir les fonctionnalités', pl(Object.keys(VIS.ok).length, 'partie vue', 'parties vues') + ' sur ' + VISITES.length)}</section>`;
const nEt = v => pl(v[3].length, 'étape');
const VV = {
  visite() {
    if (!VIS.vu) { VIS.vu = 1; gardeV(); }
    const n = VISITES.filter(v => VIS.ok[v[0]]).length, s = VISITES.find(v => !VIS.ok[v[0]]), fini = !s && VIS.qcm != null, der = VG.fini && visite(VG.fini); VG.fini = '';
    return tete('Visite guidée', 'Chaque fonctionnalité, sur les vrais écrans', 'parametres') + `<main><div class="lecture"><section class="carte">${der ? `<p class="vert" role="status"><b>« ${der[1]} » : partie terminée, bravo.</b></p>` : ''}<h2>${s ? (n ? 'La suite : ' : 'Commence par ') + '« ' + s[1] + ' »' : fini ? 'Tu connais l’appli' : 'Dernière étape : le petit QCM'}</h2><p class="gris">${s ? s[2] + '. ' + nEt(s) + '.' : fini ? 'Place aux révisions. Tu peux revoir une partie quand tu veux.' : VQCM.length + ' questions corrigées, pour vérifier que tu sais où tout se trouve.'}</p><div class="jauge" role="img" aria-label="${n} parties vues sur ${VISITES.length}"><i style="width:${Math.round(100 * n / VISITES.length)}%"></i></div><div class="rang">${s ? bt('vgo', VIS.pos[s[0]] ? 'Reprendre à l’étape ' + (VIS.pos[s[0]] + 1) : 'Commencer', s[0]) : fini ? '<a class="bt" href="#accueil">Aller réviser</a>' : '<a class="bt" href="#visite-qcm">Commencer le QCM</a>'}${n && !fini ? '<a class="bt b2" href="#accueil">Aller réviser</a>' : ''}</div></section>
<section class="carte liste"><h2>Toutes les parties</h2>${VISITES.map(v => `<button type="button" class="lien" data-a="vgo" data-v="${v[0]}"><span><b>${v[1]}</b><small>${v[2]}. ${VIS.ok[v[0]] ? '<span class="vert">Vue ✓</span>' : VIS.pos[v[0]] ? 'Étape ' + (VIS.pos[v[0]] + 1) + ' sur ' + v[3].length : nEt(v)}</small></span></button>`).join('')}${lien('visite-qcm', 'Petit QCM de fin', VIS.qcm != null ? 'Meilleur score : ' + VIS.qcm + ' sur ' + VQCM.length : VQCM.length + ' questions corrigées')}</section><p class="petit gris">Les essais de la visite et ce QCM ne comptent pas dans tes progrès.</p></div></main>`;
  },
  visiteQcm() {
    const z = U.vq = U.vq || { i: 0, rep: [], or: VQCM.map(q => melange(q[1].map((_, i) => i))) }, juste = k => z.or[k][z.rep[k]] === 0;
    if (z.i >= VQCM.length) {
      const bon = z.rep.filter((_, k) => juste(k)).length, faux = VQCM.filter((_, k) => !juste(k)), rev = [...new Set(faux.map(q => q[3]))];
      return tete(bon === VQCM.length ? 'Sans faute, bravo' : bon >= 5 ? 'Tu connais bien l’appli' : 'Un premier tour utile', 'Petit QCM de fin', 'visite') + `<main><div class="lecture"><section class="carte"><p class="note">${bon} / ${VQCM.length}</p><p>${faux.length ? 'Regarde les réponses ci-dessous, puis revois les parties conseillées.' : 'Tu sais où tout se trouve. Place aux révisions.'}</p><div class="rang"><a class="bt" href="#accueil">Aller réviser</a>${bt('vqre', 'Recommencer', '', 'b2')}</div></section>${faux.length ? `<section class="carte"><h2>Les bonnes réponses</h2>${faux.map(q => `<div><p>${q[0]}</p><p><b class="vert">${q[1][0]}.</b> ${q[2]}</p></div>`).join('')}</section><section class="carte liste"><h2>À revoir</h2>${rev.map(r => `<button type="button" class="lien" data-a="vgo" data-v="${r}"><span><b>${visite(r)[1]}</b><small>${visite(r)[2]}</small></span></button>`).join('')}</section>` : ''}<p class="petit gris">Ce score ne compte pas dans tes progrès.</p></div></main>`;
    }
    const q = VQCM[z.i], r = z.rep[z.i], ok = r != null && juste(z.i);
    return tete('Question ' + (z.i + 1) + ' sur ' + VQCM.length, 'Petit QCM de fin', 'visite') + `<main><div class="lecture"><section class="carte" style="font-size:17px"><p>${q[0]}</p></section>${choix({ o: q[1] }, z.or[z.i], r, 'vqrep')}${r != null ? `<div class="retourq ${ok ? 'oui' : 'non'}" aria-live="polite"><p><b>${ok ? 'Exact.' : 'Pas encore. La réponse juste est encadrée en vert.'}</b> ${q[2]}</p></div>` + bt('vqsuiv', z.i + 1 < VQCM.length ? 'Question suivante' : 'Voir mon résultat') : ''}</div></main>`;
  }
};
const AV = {
  vgo(v) { visiteGo(v); return true; },
  vplus() { VIS.vu = 1; gardeV(); U.vplus = 1; },
  vqrep(v) { const z = U.vq; if (z.rep[z.i] == null) z.rep[z.i] = +v; },
  vqsuiv() { const z = U.vq; z.i++; if (z.i >= VQCM.length) { const n = z.rep.filter((r, k) => z.or[k][r] === 0).length; VIS.qcm = Math.max(VIS.qcm || 0, n); gardeV(); } },
  vqre() { delete U.vq; }
};

// La bulle et le cadre de lumière, hors de l’écran de l’appli
const VG = { v: null, i: 0, de: '', fini: '', x: {} };
const adrV = () => location.hash.slice(1) || 'accueil';
const versV = r => { if (adrV() === r) return 0; location.replace('#' + r); return 1; }; // replace : le bouton retour ne repasse pas par chaque étape
function visiteGo(id) {
  const v = visite(id); if (!v) return; VIS.vu = 1; VG.v = v; VG.i = VIS.pos[id] || 0; VG.de = adrV();
  const d = document.createElement('div'); d.id = 'vg'; d.innerHTML = '<div id="vspot"></div><section id="vbulle" role="dialog" aria-modal="true" aria-labelledby="vtitre" tabindex="-1"></section>'; document.body.append(d);
  $('app').inert = true; document.documentElement.classList.add('envisite');
  d.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) gesteV(b.dataset.g, b.dataset.v); });
  d.addEventListener('input', e => { if (e.target.id === 'vf') { VG.x.f = +e.target.value; $('vfr').innerHTML = forceV(); } });
  etapeV();
}
function etapeV() { VG.x = {}; const id = VG.v[0]; if (VG.i) VIS.pos[id] = VG.i; else delete VIS.pos[id]; gardeV(); if (!versV(VG.v[3][VG.i][0])) suitV(true); }
function finV(r) { const d = $('vg'); VG.v = null; if (d) d.remove(); $('app').inert = false; document.documentElement.classList.remove('envisite'); if (r != null && !versV(r)) dessine(true); }
// Appelée après chaque affichage de l’appli : la bulle suit, ou s’efface si l’on est parti ailleurs
function suitV(neuve) { if (!VG.v) return; if (adrV() !== VG.v[3][VG.i][0]) return finV(); bulleV(); placeV(true); if (neuve) $('vbulle').focus({ preventScroll: true }); }
function gesteV(g, v) {
  const e = VG.v[3][VG.i], id = VG.v[0];
  if (g === 'fin') return finV(VG.de);
  if (g === 'prec') { VG.i--; return etapeV(); }
  if (g === 'suiv') { if (VG.i + 1 < VG.v[3].length) { VG.i++; return etapeV(); } VIS.ok[id] = 1; delete VIS.pos[id]; gardeV(); VG.fini = id; return finV('visite'); }
  if (g === 'rep') VG.x.r = +v; if (g === 'tourne') VG.x.v = 1; if (g === 'su') VG.x.su = 1;
  bulleV(); placeV(); const b = $('vbulle').querySelector('[data-apres]'); if (b) { b.scrollIntoView({ block: 'nearest' }); b.focus({ preventScroll: true }); } else if (e) $('vbulle').focus({ preventScroll: true });
}
const forceV = () => { const f = VG.x.f || 50, a = (f - 15) / 20; return `<b>F = ${f} N</b>, donc ${T('$a=\\dfrac{F-f}{m}=\\dfrac{' + f + '-15}{20}' + (Math.round(a * 100) === a * 100 ? '=' : '\\approx') + nb(a, 2).replace(',', '{,}') + '$')} m/s².`; };
function essaiV(m) {
  const x = VG.x, b = (g, t, v = '', c = 'b2') => `<button type="button" class="bt ${c}" data-g="${g}" data-v="${v}">${t}</button>`;
  if (m.k === 'q') { x.or = x.or || melange(m.o.map((_, i) => i)); const ok = x.r != null && x.or[x.r] === 0;
    return `<p><b>${T(m.q)}</b></p>` + choix(m, x.or, x.r, '').replace(/data-a=""/g, 'data-g="rep"') + (x.r != null ? `<div class="retourq ${ok ? 'oui' : 'non'}" data-apres tabindex="-1"><p><b>${ok ? 'Exact.' : 'Pas encore.'}</b> ${T(m.e)}${!ok && m.non ? ' ' + m.non : ''}</p></div>` : ''); }
  if (m.k === 'f') return `<div class="def"><p>${T(m.q)}</p>${x.v ? `<p class="verso" data-apres tabindex="-1"><b>${T(m.r)}</b></p>` : ''}</div>${x.su ? `<p data-apres tabindex="-1">${m.e}</p>` : x.v ? `<p>Ta réponse était-elle la bonne ?</p><div class="trois">${b('su', 'Non')}${b('su', 'Avec effort')}${b('su', 'Oui')}</div>` : `<div>${b('tourne', 'Retourner la fiche')}</div>`}`;
  return `<label>Force de traction<input type="range" id="vf" min="20" max="100" step="5" value="${x.f || 50}"></label><p id="vfr" aria-live="polite">${forceV()}</p>`;
}
function bulleV() {
  const l = VG.v[3], n = VG.i, e = l[n];
  $('vbulle').innerHTML = `<div class="sr"><span class="petit gris">${VG.v[1]}, ${n + 1} sur ${l.length}</span><button type="button" class="vx" data-g="fin" aria-label="Quitter la visite"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="jauge" aria-hidden="true"><i style="width:${Math.round(100 * (n + 1) / l.length)}%"></i></div><div class="vcorps"><h2 id="vtitre">${e[3]}</h2><p class="petit gris">Où : ${e[2]}</p><p>${e[4]}</p>${e[5] ? essaiV(e[5]) : ''}</div><div class="rang vpied">${n ? '<button type="button" class="bt b2" data-g="prec">Précédent</button>' : '<button type="button" class="bt b2" data-g="fin">Quitter</button>'}<button type="button" class="bt" data-g="suiv">${n + 1 < l.length ? 'Suivant' : 'Terminer'}</button></div>`;
}
function cibleV(s) {
  for (const c of s.split('|')) {
    if (c[0] !== '=') { const e = $('app').querySelector(c); if (e && e.getBoundingClientRect().width) return e; continue; }
    const t = c.slice(1), h = [...$('app').querySelectorAll('main h2,main h3')].find(h => h.textContent.replace(/\u00a0/g, ' ').startsWith(t)); if (h) return h.closest('section,.carte') || h;
  }
  return null;
}
function placeV(defile) {
  if (!VG.v) return; const c = cibleV(VG.v[3][VG.i][1]), b = $('vbulle'), s = $('vspot'), W = innerWidth, H = innerHeight, m = 12, large = W >= 900;
  b.style.cssText = ''; const bw = b.offsetWidth, bh = b.offsetHeight; if (!c) { s.style.cssText = 'left:50%;top:0;width:0;height:0;border:0'; b.style.left = (W - bw) / 2 + 'px'; b.style.top = Math.max(m, (H - bh) / 2) + 'px'; return; }
  const menu = c.matches('nav'), zone = large ? H : H - bh - m; // place laissée libre par la bulle
  let r = c.getBoundingClientRect();
  if (defile && !menu) { scrollBy({ top: r.height < zone - 32 ? r.top - (zone - r.height) / 2 : r.top - 16, behavior: 'instant' }); r = c.getBoundingClientRect(); }
  const p = 6, x0 = Math.max(3, r.left - p), y0 = Math.max(3, r.top - p), x1 = Math.min(W - 3, r.right + p), y1 = Math.min(large || menu ? H - 3 : r.top < zone - 40 ? zone - 8 : H - 3, r.bottom + p); // un élément plus haut que la place libre est éclairé jusqu’à la bulle
  s.style.cssText = `left:${x0}px;top:${y0}px;width:${Math.max(0, x1 - x0)}px;height:${Math.max(0, y1 - y0)}px`;
  let x = (W - bw) / 2, y = H - bh - m;
  if (large) { const d = x1 + 16 + bw <= W - m, g = x0 - 16 - bw >= 222; if (d || g) { x = d ? x1 + 16 : x0 - 16 - bw; y = Math.min(Math.max(m, y0), H - bh - m); } else { x = W - bw - 28; y = y1 + 16 + bh <= H - m ? y1 + 16 : y0 - 16 - bh >= m ? y0 - 16 - bh : H - bh - m; } }
  else if (menu) y = Math.max(m, y0 - bh - 16);
  b.style.left = Math.max(m, x) + 'px'; b.style.top = Math.max(m, y) + 'px';
}
addEventListener('resize', () => placeV(true)); if (window.ResizeObserver) new ResizeObserver(() => placeV(true)).observe(document.getElementById('app')); addEventListener('scroll', () => placeV(), { passive: true });
addEventListener('keydown', e => {
  if (!VG.v) return; const k = e.key, curseur = e.target.id === 'vf';
  if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === 'k') { e.preventDefault(); e.stopImmediatePropagation(); }
  else if (k === 'Escape') gesteV('fin'); else if (k === 'ArrowRight' && !curseur) gesteV('suiv'); else if (k === 'ArrowLeft' && !curseur && VG.i) gesteV('prec');
  else if (k === 'Tab') { const l = [...$('vbulle').querySelectorAll('button:not(:disabled),input')], a = document.activeElement; if (e.shiftKey ? a === l[0] || a === $('vbulle') : a === l[l.length - 1]) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); } }
}, true);
