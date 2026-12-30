// Versions de l’appli, la plus récente en premier : [numéro, date, nouveautés]
// Ajouter une ligne à chaque mise en ligne : c’est ce numéro que compare le bouton « Mise à jour ».
const VERSIONS = [
  ['3.0', '2026-12-30', ['Grand oral : 18 questions de maths et de SI, simulation chronométrée, enregistrement de ta voix et grille pour t’évaluer', 'Points faibles : une séance de 15 minutes faite à partir de tes erreurs', 'Calcul sans calculatrice : des séries de 5 minutes sur huit thèmes', 'Ma note du bac : les coefficients officiels et ce qu’il te faut pour ton objectif', 'Échéances : Parcoursup, concours et épreuves, avec un compte à rebours']],
  ['2.9.3', '2026-12-30', ['Vingt modèles à manipuler redessinés avec plus de détails : voiture, panier de basket, ambulance, bouilloire, maison, trottinette, ascenseur, bielle-manivelle…', 'Les roues tournent à la bonne vitesse et les flèches restent dans le cadre']],
  ['2.9.2', '2026-12-30', ['Dessins plus soignés pour le traîneau et le circuit électrique']],
  ['2.9.1', '2026-12-30', ['Modèles à manipuler : les durées de plus de 24 heures s’affichent correctement']],
  ['2.9', '2026-12-30', ['Modèles à manipuler : un exemple concret pour chaque chapitre de physique et de SI', 'Les lois du cours se calculent avec tes réglages, et des défis corrigés t’attendent']],
  ['2.8', '2026-12-30', ['Emploi du temps du lycée : ajoute tes cours et tes activités, tes séances se placent dans tes moments libres', 'Jours de travail conseillés, vacances et semaines A et B prises en compte']],
  ['2.7', '2026-12-30', ['Réviser autrement : quiz, fiches, résumés, examens blancs, podcasts et infographies', 'Les fiches reviennent au bon moment pour ne rien oublier', 'Objectif du jour et série de jours réussis']],
  ['2.6', '2026-12-30', ['Chaque chapitre propose des vidéos gratuites sur YouTube pour compléter le cours']],
  ['2.5', '2026-12-30', ['Chaque chapitre se termine par un DS type : deux exercices sur toutes les notions, puis un exercice de type bac', 'Philosophie : questions de cours, auteurs face à face et texte ou dissertation', 'Tes notes de type bac sont conservées']],
  ['2.4', '2026-12-30', ['Progrès : un diagramme radar par matière et par chapitre', 'Bilan de chapitre : un radar montre ta maîtrise de chaque notion']],
  ['2.3', '2026-12-30', ['Planning et contrôles : tes séances s’affichent dans un emploi du temps, semaine par semaine', 'Tu choisis l’heure de début de chaque jour']],
  ['2.2', '2026-12-30', ['Réviser : les chapitres pas encore vus en classe sont rangés par matière']],
  ['2.1', '2026-12-30', ['Progrès : les chapitres sont rangés par matière']],
  ['2.0', '2026-12-29', ['Challenges : 12 problèmes difficiles, avec des indices à ouvrir un par un', 'Bacs blancs : maths, SI, physique et philosophie, avec chronomètre, barème et correction', 'Mes cours : dépose ton cours et garde-le à côté de celui de l’appli']],
  ['1.9', '2026-12-29', ['Maths expertes complètes : les 9 chapitres qui manquaient, des complexes aux chaînes de Markov', 'Tous les chapitres du plan sont maintenant ouverts', 'Une activité à manipuler dans chaque nouveau chapitre']],
  ['1.8', '2026-12-29', ['Philosophie complète : les dix notions qui manquaient, de la conscience à la vérité', 'Pour chacune, trois auteurs qui se répondent, un sujet et une explication de texte corrigés', 'Les citations ont été comparées aux textes en ligne']],
  ['1.7', '2026-12-29', ['SI : les 8 chapitres qui manquaient, de l’innovation aux essais, en passant par les circuits, la statique et la dynamique', 'Physique : les 7 chapitres qui manquaient, des incertitudes au photon', 'Une activité à manipuler dans chaque nouveau chapitre']],
  ['1.6', '2026-12-29', ['Maths : les 11 chapitres qui manquaient, du dénombrement à la loi des grands nombres', 'Tout le programme de spé maths est là, avec 165 questions de plus']],
  ['1.5', '2026-12-29', ['Rubrique « Concours » pour Geipi Polytech : 64 affirmations vrai ou faux et 8 problèmes corrigés', '13 fiches de cours pour le concours, et les chapitres du bac utiles', 'Les sujets officiels de 2021 à 2026, avec leurs corrigés et un chronomètre']],
  ['1.4', '2026-12-29', ['SI : mouvements et liaisons, systèmes asservis, algorithmes et Python', 'Physique : décrire un mouvement, deuxième loi de Newton, champ uniforme, satellites et lois de Kepler', 'Philo : le barème du paragraphe suit exactement les 9 points de ton professeur']],
  ['1.3', '2026-12-29', ['Philo : les sept notions vues en classe, avec trois auteurs qui se répondent', 'Philo : la méthode de la dissertation et de l’explication de texte, avec le barème de ta classe', 'Rubrique « Repères » : 31 fiches et des séries de 10 questions']],
  ['1.2.1', '2026-12-29', ['Correction du bouton « Passer aux exercices » après un QCM réussi']],
  ['1.2', '2026-12-29', ['Trois chapitres de maths : limites de fonctions, dérivation et convexité, continuité', 'Deux chapitres de maths expertes : nombres complexes, divisibilité et congruences', 'L’appli propose le bon chapitre selon ce que tu as vu en classe']],
  ['1.1', '2026-12-29', ['Rubrique « Paramètres » : mise à jour, thème sombre, luminosité, taille du texte, sons', 'Niveau d’exigence au choix pour valider un chapitre']],
  ['1.0', '2026-12-29', ['Premier chapitre complet : les suites', 'Carnet d’erreurs, préparation d’un contrôle et planning', 'Transfert des progrès par fichier']]
];
