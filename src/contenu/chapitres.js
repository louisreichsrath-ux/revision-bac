// Chapitres complets de l’appli. Chaque fichier chap-*.js ajoute le sien : CH[identifiant du programme] = {…}
// slug : adresse ; sur : « sur les … » ; COMP, LECONS, QUESTIONS, EXOS : même forme que pour les suites.
// Dans un exercice, s (dans chaque question) donne la compétence travaillée quand un critère manque.
// NE JAMAIS supprimer ni déplacer une question ou une compétence : les progrès y font référence par leur rang et leur nom.
const CH = {};
CH.m5 = {
  slug: 'suites', court: 'les suites', sur: 'sur les suites', titre: 'Suites et récurrence', debut: 'Commence par le raisonnement par récurrence', LECONS, QUESTIONS, EXOS, COMP, OFFICIELS,
  types: Object.fromEntries(Object.entries(TYPES).map(([k, v]) => [k, v[1]])), noyau: ['rec', 'def', 'op', 'cmp', 'geo', 'mono', 'mod', 'alg'], coupe: 4, ess: 5,
  src: ['prog', 'met1', 'met2'], note: 'Le programme cite aussi la limite de la fonction exponentielle : elle est traitée avec les limites de fonctions.'
};
