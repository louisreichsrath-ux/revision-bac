// Dates de la session 2027, vérifiées le 30 décembre 2026. f : fin de période. p : date fixée par le lycée ou l’académie, à saisir par l’élève.
const ECS = {
  bo: ['https://www.education.gouv.fr/bo/2026/Special2/MENE2622686N', 'Calendrier 2027 des examens, Bulletin officiel'], ecr: [EPREUVES.src, 'Horaires des épreuves écrites'], cal: ['https://www.education.gouv.fr/reussir-au-lycee/baccalaureat-brevet-cap-parcoursup-le-calendrier-2027-341384', 'Bac et Parcoursup, calendrier 2027'],
  par: ['https://www.enseignementsup-recherche.gouv.fr/fr/parcoursup-2027-une-session-plus-transparente-et-plus-lisible-s-ouvre-le-17-decembre-104856', 'Parcoursup 2027, ministère de l’Enseignement supérieur'], gei: ['https://www.geipi-polytech.org/faq/', 'Questions fréquentes, Geipi Polytech'], si: ['https://www.education.gouv.fr/bo/2026/Hebdo38/MENE2624106N', 'Épreuve pratique de SI, Bulletin officiel']
};
const ECHS = [
  { id: 'carte', g: 'p', d: '2026-12-17', t: 'Ouverture de la carte des formations', x: 'Cherche les formations qui te plaisent et note leurs attendus.', s: ['cal'], c: '' },
  { id: 'insc', g: 'p', d: '2027-01-18', t: 'Inscription et début des vœux', x: 'Crée ton dossier. C’est aussi là que l’on s’inscrit au concours Geipi Polytech.', s: ['cal', 'par'], c: 'Parcoursup ouvre' },
  { id: 'voeux', g: 'p', d: '2027-03-11', t: 'Dernier jour pour formuler tes vœux', x: 'Avant 23 h 59, heure de Paris. Ensuite, il faudra attendre la phase complémentaire.', s: ['cal', 'par'], c: 'Fin des vœux', imp: 1 },
  { id: 'conf', g: 'p', d: '2027-04-01', t: 'Dernier jour pour compléter et confirmer', x: 'Avant 23 h 59, heure de Paris. Complète chaque dossier, puis confirme chaque vœu.', s: ['cal', 'par'], c: 'Vœux à confirmer', imp: 1 },
  { id: 'geipi', g: 'c', d: '2027-04-28', t: 'Concours Geipi Polytech, écrit', x: 'L’après-midi, 3 heures, sans calculatrice. Seulement si tu t’es inscrit.', s: ['gei'], c: '', r: ['concours', 'M’entraîner'] },
  { id: 'adm', g: 'p', d: '2027-06-01', t: 'Premières réponses des formations', x: 'Note la date limite affichée pour chaque proposition. Les notes et résultats du Geipi Polytech arrivent entre fin mai et début juin.', s: ['cal', 'gei'], c: 'Réponses Parcoursup' },
  { id: 'attente', g: 'p', d: '2027-06-04', f: '2027-06-07', t: 'Classement de tes vœux en attente', x: 'Mets tes vœux en attente dans ton ordre de préférence.', s: ['cal'], c: 'Classer mes vœux', imp: 1 },
  { id: 'comp', g: 'p', d: '2027-06-10', t: 'Début de la phase complémentaire', x: 'Utile si tu n’as pas de proposition : 10 nouveaux vœux possibles. Du 11 au 18 juin, les délais de réponse sont suspendus pour te laisser passer le bac.', s: ['cal'], c: '' },
  { id: 'philo', g: 'b', d: '2027-06-14', t: 'Philosophie', x: 'De 8 h à 12 h, coefficient 8.', s: ['ecr'], c: '', imp: 1, r: ['blancs', 'M’entraîner'] },
  { id: 'spe', g: 'b', d: '2027-06-16', f: '2027-06-17', t: 'Maths et SI', x: 'Maths de 8 h à 12 h, SI de 8 h à 11 h 30. Ta convocation dira laquelle tombe le 16.', s: ['ecr'], c: '', imp: 1, r: ['blancs', 'M’entraîner'] },
  { id: 'prat', g: 'b', p: 1, d: '', t: 'Épreuve pratique de SI', x: 'Une heure, un quart de la note de SI. Date non trouvée dans les textes officiels au 30 décembre 2026 : ton lycée l’organise et te la donnera.', s: ['si', 'bo'], c: 'Pratique de SI', imp: 1 },
  { id: 'oral', g: 'b', p: 1, d: '2027-06-21', f: '2027-07-02', t: 'Grand oral', x: 'Ton jour exact est fixé par l’académie, dans cette période. Il sera sur ta convocation.', s: ['bo'], c: 'Grand oral', imp: 1, r: ['grand-oral', 'M’entraîner'] },
  { id: 'res', g: 'b', d: '2027-07-06', t: 'Résultats du bac', x: 'À partir de ce jour, selon l’académie.', s: ['bo'], c: '' },
  { id: 'ratt', g: 'b', d: '2027-07-09', t: 'Fin des oraux de rattrapage', x: 'Au plus tard ce jour-là, seulement avec une moyenne entre 8 et 10.', s: ['bo'], c: '' },
  { id: 'finp', g: 'p', d: '2027-07-10', t: 'Fin de la phase principale', x: 'Vérifie que tu as bien accepté ta formation.', s: ['cal'], c: '', imp: 1 },
  { id: 'finc', g: 'p', d: '2027-09-09', t: 'Fin de la phase complémentaire', x: 'Dernier jour de la procédure.', s: ['cal'], c: '' }
];
