// Philosophie : sources des textes et modèles d’exercice communs aux notions
const WS = 'https://fr.wikisource.org/wiki/';
Object.assign(SRC, {
  progp: [PROGRAMMES.p.titre, PROGRAMMES.p.src],
  ressp: ['Éduscol, « Notions, auteurs, repères »', EDU + 'ra20lyceegtterphilonotionsauteursreperes1304038pdf-83646.pdf'],
  platon: ['Platon, La République, livre X, trad. Chambry', WS + 'La_R%C3%A9publique_(trad._Chambry)/Livre_X'],
  aripo: ['Aristote, Poétique, chapitre 4, trad. Ruelle', WS + 'Po%C3%A9tique_(trad._Ruelle)/Chapitre_4'],
  berire: ['Bergson, Le Rire, chapitre III', WS + 'Le_Rire._Essai_sur_la_signification_du_comique/Chapitre_III'],
  epicure: ['Épicure, Lettre à Ménécée, trad. Hamelin', WS + 'Lettre_%C3%A0_M%C3%A9n%C3%A9c%C3%A9e_(traduction_O._Hamelin)'],
  mill: ['Mill, L’Utilitarisme, chapitre II', WS + 'L%E2%80%99Utilitarisme/Chapitre_II'],
  kantf: ['Kant, Fondements de la métaphysique des mœurs, 2e section, trad. Delbos', WS + 'Fondements_de_la_m%C3%A9taphysique_des_m%C5%93urs_(trad._Delbos)/Deuxi%C3%A8me_section'],
  freud: ['Freud, Psychopathologie de la vie quotidienne, chapitre XII', WS + 'Psychopathologie_de_la_vie_quotidienne/12'],
  leibniz: ['Leibniz, Nouveaux Essais sur l’entendement humain, avant-propos', WS + 'Nouveaux_Essais_sur_l%E2%80%99entendement_humain/Avant-propos'],
  alain: ['Alain, Éléments de philosophie, livre II, chapitre 16', WS + '%C3%89l%C3%A9ments_de_philosophie_(Alain)/Livre_II/Chapitre_16'],
  desm: ['Descartes, Méditations métaphysiques, Méditation quatrième', WS + 'M%C3%A9ditations_m%C3%A9taphysiques/M%C3%A9ditation_quatri%C3%A8me'],
  epictete: ['Épictète, Manuel, I, trad. Guyau', WS + 'Manuel_d%E2%80%99%C3%89pict%C3%A8te_(trad._Guyau)/Manuel'],
  spinoza: ['Spinoza, Éthique, première partie, appendice, trad. Saisset', WS + '%C3%89thique_(Saisset,_1861)/Partie_I'],
  aripol: ['Aristote, Les Politiques, formule citée dans ton cours sur la nature', ''],
  merleau: ['Merleau-Ponty, Phénoménologie de la perception (1945), formule citée dans ton cours sur la nature', ''],
  rousseau: ['Rousseau, Discours sur l’origine et les fondements de l’inégalité, première partie', WS + 'Discours_sur_l%E2%80%99origine_et_les_fondements_de_l%E2%80%99in%C3%A9galit%C3%A9_parmi_les_hommes/Premi%C3%A8re_partie'],
  desd: ['Descartes, Discours de la méthode, sixième partie', WS + 'Discours_de_la_m%C3%A9thode_(%C3%A9d._Cousin)/Sixi%C3%A8me_partie'],
  berds: ['Bergson, Les Deux Sources de la morale et de la religion, chapitre IV', WS + 'Les_Deux_Sources_de_la_morale_et_de_la_religion/Chapitre_IV'],
  jonas: ['Jonas, Le Principe responsabilité, présenté dans tes cours sur la nature et sur la technique', ''],
  kanth: ['Kant, Idée d’une histoire universelle du point de vue cosmopolitique (1784), 3e proposition, extrait de ton cours sur le travail', ''],
  smith: ['Smith, Recherches sur la nature et les causes de la richesse des nations, livre I, chapitre 1', WS + 'Recherches_sur_la_nature_et_les_causes_de_la_richesse_des_nations/Livre_1/1'],
  marx: ['Marx et Engels, Manifeste du parti communiste, trad. Lafargue', WS + 'Manifeste_du_parti_communiste/Lafargue'],
  coursp: ['Tes cours déposés (la nature ; le travail et la technique)', ''],
  bareme: ['Barème de paragraphe donné en classe', '']
});
const WP = t => WS + encodeURI(t.replace(/ /g, '_')), MODERNE = ' (orthographe modernisée)';
Object.assign(SRC, {
  desm2: ['Descartes, Méditations métaphysiques, Méditation seconde' + MODERNE, WP('Méditations métaphysiques/Méditation seconde')],
  pasc6: ['Pascal, Pensées, fragment 347 (éd. Brunschvicg)', WP('Pensées (Pascal, éd. Brunschvicg)/Pensées/Section VI')],
  nie17: ['Nietzsche, Par-delà le bien et le mal, § 17', WP('Par delà le bien et le mal/Chapitre I. Les préjugés des philosophes')],
  kantf1: ['Kant, Fondements de la métaphysique des mœurs, 1re section, trad. Delbos', WP('Fondements de la métaphysique des mœurs (trad. Delbos)/Première section')],
  emile: ['Rousseau, Émile, livre IV (Profession de foi du vicaire savoyard)', WP('Émile, ou De l’éducation/Édition 1852/Livre IV')],
  cs6: ['Rousseau, Du contrat social, livre I, chapitre 6' + MODERNE, WP('Du contrat social/Édition 1762/Livre I/Chapitre 6')],
  spinttp: ['Spinoza, Traité théologico-politique, chapitre XX', WP('Traité théologico-politique/Chapitre 20')],
  cs3: ['Rousseau, Du contrat social, livre I, chapitre 3' + MODERNE, WP('Du contrat social/Édition 1762/Livre I/Chapitre 3')],
  pasc5: ['Pascal, Pensées, fragment 298 (éd. Brunschvicg)', WP('Pensées (Pascal, éd. Brunschvicg)/Pensées/Section V')],
  platon2: ['Platon, La République, livre II, trad. Chambry', WP('La République (trad. Chambry)/Livre II')],
  disc5: ['Descartes, Discours de la méthode, cinquième partie' + MODERNE, WP('Discours de la méthode (éd. Cousin)/Cinquième partie')],
  langues: ['Rousseau, Essai sur l’origine des langues, chapitre II' + MODERNE, WP('Essai sur l’origine des langues')],
  disc1: ['Descartes, Discours de la méthode, première partie' + MODERNE, WP('Discours de la méthode (éd. Cousin)/Première partie')],
  crp: ['Kant, Critique de la raison pure, préface de 1781, trad. Barni', WP('Critique de la raison pure (trad. Barni)/Préface de la 1re édition')],
  hume5: ['Hume, Essais philosophiques sur l’entendement humain, essai V' + MODERNE, WP('Essais philosophiques sur l’entendement humain/05')],
  pasc4: ['Pascal, Pensées, fragment 278 (éd. Brunschvicg)', WP('Pensées (Pascal, éd. Brunschvicg)/Pensées/Section IV')],
  feuerb: ['Feuerbach, Essence du christianisme, introduction, chapitre 2', WP('Essence du christianisme/Introduction/chap 2')],
  comte: ['Comte, Discours sur l’esprit positif', WP('Discours sur l’esprit positif')],
  hume4: ['Hume, Essais philosophiques sur l’entendement humain, essai IV' + MODERNE, WP('Essais philosophiques sur l’entendement humain/04')],
  nie344: ['Nietzsche, Le Gai Savoir, § 344', WP('Le Gai Savoir/Livre cinquième')],
  august: ['Augustin, Les Confessions, livre XI', WP('Les Confessions (Augustin)/Livre onzième')],
  berdi: ['Bergson, Essai sur les données immédiates de la conscience, chapitre II', WP('Essai sur les données immédiates de la conscience/Chapitre II')],
  ariph: ['Aristote, Physique, livre IV, trad. Barthélemy-Saint-Hilaire', WS + 'Physique_d%27Aristote_(Jules_Barth%C3%A9lemy_Saint-Hilaire)'],
  disc2: ['Descartes, Discours de la méthode, deuxième partie' + MODERNE, WP('Discours de la méthode (éd. Cousin)/Deuxième partie')],
  pasc42: ['Pascal, Pensées, fragment 282 (éd. Brunschvicg)', WP('Pensées (Pascal, éd. Brunschvicg)/Pensées/Section IV')],
  nie4: ['Nietzsche, Par-delà le bien et le mal, § 4', WP('Par delà le bien et le mal/Chapitre I. Les préjugés des philosophes')]
});
const NOTE_P = 'Les trois auteurs sont un choix fait pour l’appli : le programme n’attache aucun auteur à une notion.';
// Sujet de dissertation : analyse, plan, introduction (20 points). a, p, i : corrections ; s : compétences
const SUJET = (t, o) => ({ id: 'sujet', niv: 'Les bases', t: 'Sujet : ' + t, min: 40, src: o.src, intro: '**' + t + '**\nTu ne rédiges pas toute la dissertation : seulement l’analyse du sujet, le plan et l’introduction. Le barème de cet exercice est une proposition de l’appli.', q: [
  { s: o.s[0], q: '**1.** Définis les termes du sujet, puis écris le problème.', h: o.h || 'Cherche deux réponses opposées qui ont chacune une bonne raison. Le problème naît de leur conflit.', c: o.a, g: [[2, 'Les termes importants sont définis dans le sens du sujet', 'def'], [2, 'Deux réponses opposées sont envisagées, chacune avec une raison', 'pbm'], [2, 'Le problème est formulé par une question qui ne répète pas le sujet', 'pbm']] },
  { s: 'dis', q: '**2.** Propose un plan en trois parties, avec un auteur et un exemple dans chacune.', h: 'Première partie : la réponse la plus naturelle. Deuxième : ce qui la met en difficulté. Troisième : une réponse qui tient compte des deux.', c: o.p, g: [[3, 'Chaque partie répond au sujet par une phrase affirmative', 'pbm'], [2, 'Chaque auteur est cité avec son idée exacte, pas seulement son nom', 'aut'], [1.5, 'Chaque partie a un exemple précis', 'exe'], [1.5, 'Les transitions disent pourquoi il faut dépasser la partie précédente', 'lie']] },
  { s: 'dis', q: '**3.** Rédige l’introduction complète.', h: 'Quatre temps : une situation ou un constat, le sujet, le problème, l’annonce du plan.', c: o.i, g: [[1.5, 'L’accroche mène vraiment au sujet, sans « de tout temps »', 'phr'], [1.5, 'Le sujet est posé et ses termes sont précisés', 'def'], [2, 'Le problème est développé, pas seulement affirmé', 'pbm'], [1, 'Le plan est annoncé en phrases complètes', 'lon']] }] });
// Explication de texte : introduction (11 points, barème de l’appli) et un paragraphe (9 points : exactement les pénalités du barème donné en classe)
const TEXTE = (t, o) => ({ id: 'texte', bac: 1, niv: 'Type bac', t, min: 60, src: [o.k, 'bareme'], intro: '« ' + o.txt + ' »\n**' + SRC[o.k][0] + '**\nAu bac, on explique le texte entier. Ici, tu travailles l’introduction (11 points, barème proposé par l’appli) et un paragraphe (9 points : les pénalités du barème de ta classe, sans rien y ajouter).', q: [
  { s: 'dis', q: '**1.** Rédige l’introduction de l’explication : thème, question, thèse, étapes.', h: 'Demande-toi à quelle question l’auteur répond, puis ce qu’il répond, en une phrase de ta main.', c: o.i, g: [[1, 'L’auteur, l’œuvre et le thème sont indiqués', 'lie'], [3, 'La question à laquelle le texte répond est posée', 'pbm'], [4, 'La thèse est reformulée exactement, avec tes mots', 'par'], [3, 'Les étapes du raisonnement sont distinguées, avec leur rôle', 'lie']] },
  { s: o.s, q: '**2.** Explique dans un paragraphe d’environ 200 mots cette idée du texte : ' + o.idee, h: 'Première phrase affirmative d’environ 7 mots, puis trois citations très courtes, définies et expliquées. Dis pourquoi c’est vrai.', c: ['**Un paragraphe possible**', ...o.p, '**Pourquoi il répond au barème**', ...o.n, '**Conseil, sans points :** définis aussi les mots importants du texte, même hors des citations.'], g: [[2, 'La première phrase est affirmative, courte (environ 7 mots) et annonce l’idée précise', 'phr'], [2, 'Environ trois citations de moins de 7 mots, définies et expliquées', 'cit'], [2, 'J’explique pourquoi c’est vrai, sans répéter le texte', 'par'], [1, 'Un exemple illustre l’idée du paragraphe', 'exe'], [1, 'Le lien avec le reste du texte est fait', 'lie'], [1, 'Le paragraphe compte environ 200 mots', 'lon']] }] });
