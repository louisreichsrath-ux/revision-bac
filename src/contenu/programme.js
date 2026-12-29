// Liste des chapitres, reprise du plan. « vu » : chapitre coché comme vu en classe dans le plan au 29/12/2026.
// « geipi: false » : exclu du programme de révision du concours Geipi Polytech (voir le plan).
const EDU = 'https://eduscol.education.gouv.fr/sites/default/files/document/';
const PROGRAMMES = {
  m: { nom: 'Maths', src: EDU + 'spe246annexe1158907pdf-84159.pdf', titre: 'Programme de spécialité mathématiques, terminale' },
  x: { nom: 'Maths expertes', src: EDU + 'spe264annexe1158825pdf-84165.pdf', titre: 'Programme de maths expertes, terminale' },
  p: { nom: 'Philosophie', src: EDU + 'spe238annexe11159159pdf-83640.pdf', titre: 'Programme de philosophie, terminale générale' },
  s: { nom: 'SI', src: EDU + 'spe640annexe1063436pdf-82092.pdf', titre: 'Programme de sciences de l’ingénieur' },
  h: { nom: 'Physique (SI)', src: EDU + 'spe269annexe1159036pdf-82095.pdf', titre: 'Programme de sciences physiques, complément des SI' }
};
const liste = (mat, vus, horsGeipi, noms) => noms.map((nom, i) => ({
  id: mat + (i + 1), mat, nom, vu: vus.includes(i + 1), geipi: (mat === 'm' || mat === 's') && !horsGeipi.includes(i + 1)
}));
const CHAPITRES = [
  ...liste('m', [5, 6, 7, 8], [10, 12], [
    'Combinatoire et dénombrement', 'Vecteurs, droites et plans de l’espace', 'Orthogonalité et distances dans l’espace',
    'Représentations paramétriques et équations cartésiennes', 'Suites et raisonnement par récurrence', 'Limites de fonctions',
    'Dérivation et convexité', 'Continuité et valeurs intermédiaires', 'Logarithme népérien', 'Fonctions sinus et cosinus',
    'Primitives et équations différentielles', 'Calcul intégral', 'Schéma de Bernoulli et loi binomiale',
    'Sommes de variables aléatoires', 'Concentration et loi des grands nombres']),
  ...liste('x', [1, 6], [], [
    'Complexes : point de vue algébrique', 'Complexes : point de vue géométrique', 'Complexes et trigonométrie',
    'Équations polynomiales', 'Complexes en géométrie et racines de l’unité', 'Divisibilité, division euclidienne et congruences',
    'PGCD, théorèmes de Bézout et de Gauss', 'Nombres premiers et petit théorème de Fermat', 'Graphes', 'Matrices', 'Chaînes de Markov']),
  ...liste('p', [1, 2, 6, 9, 10, 14, 16, 18], [], [
    'L’art', 'Le bonheur', 'La conscience', 'Le devoir', 'L’État', 'L’inconscient', 'La justice', 'Le langage', 'La liberté',
    'La nature', 'La raison', 'La religion', 'La science', 'La technique', 'Le temps', 'Le travail', 'La vérité', 'Méthode : dissertation et explication de texte']),
  ...liste('s', [5, 8, 10], [1], [
    'Innover et prototyper', 'Analyser un système', 'Énergie et puissance', 'Circuits électriques', 'Mouvements et liaisons',
    'Statique', 'Dynamique', 'Systèmes asservis', 'Information et réseaux', 'Algorithmes', 'Expérimenter et simuler']),
  ...liste('h', [2, 3, 4, 5], [], [
    'Mesure et incertitudes', 'Décrire un mouvement', 'Deuxième loi de Newton', 'Mouvement dans un champ uniforme',
    'Satellites et lois de Kepler', 'Énergie interne et premier principe', 'Transferts thermiques et loi de Newton',
    'Intensité sonore et atténuation', 'Diffraction et interférences', 'Effet Doppler', 'Photon et effet photoélectrique'])
];
const EPREUVES = {
  geipi: { d: '2027-04-28', nom: 'Concours Geipi Polytech', det: 'Mercredi après-midi, 3 h, sans calculatrice', src: 'https://www.geipi-polytech.org/' },
  philo: { d: '2027-06-14', nom: 'Philosophie', det: 'Lundi à 8 h, 4 h' },
  spe: { d: '2027-06-16', nom: 'Maths et SI', det: 'Les 16 et 17 juin à 8 h. L’ordre sera sur ta convocation : sois prêt pour les deux le 16.' },
  src: 'https://www.education.gouv.fr/sites/default/files/document/annexe-iii-session-2027-calendrier-des-epreuves-ecrites-du-baccalaureat-general-519826.pdf'
};
