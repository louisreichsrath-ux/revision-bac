# Révision Bac

Appli de révision du bac 2027 (terminale générale, spécialités maths et SI). Elle marche hors connexion, et les progrès restent sur l’appareil.

- `docs/` : la version web, mise en ligne par GitHub Pages (fabriquée, ne pas modifier à la main)
- `revision-bac.html` : la même appli en un seul fichier (fabriqué)
- `src/contenu/` : cours, questions, exercices, liste des chapitres et versions
- `src/app.js`, `src/style.css`, `src/index.html` : l’appli
- `src/contenu/chap-*.js` : un fichier par chapitre (cours, QCM, exercices), forme décrite dans `chapitres.js`
- `src/contenu/ex-maths.js` : trois exercices de plus par chapitre de maths (automatismes, entraînement, problème avec Python)
- `src/contenu/reperes.js` : les 31 repères de philosophie
- `src/contenu/concours.js` : la rubrique Concours Geipi Polytech (énoncés originaux, le site du concours interdit de reproduire ses sujets)
- `src/contenu/defis.js`, `src/contenu/blancs.js` : les rubriques Challenges et Bacs blancs (énoncés originaux, notés comme les problèmes du concours)
- `src/contenu/demos.js`, `src/demos.js` : les démonstrations de maths expertes et leur test de rédaction
- `src/visite.js` : la visite guidée (étapes, mini-essais, QCM de fin). Chaque étape désigne un élément d’un écran : si un titre ou une rubrique change, lancer `essai-visite.js`
- `outils-voix/`, `podcasts.json`, `docs/podcasts/` : les podcasts enregistrés avec [Pocket TTS](https://github.com/kyutai-labs/pocket-tts) (voir plus bas), vérifiés par `essai-podcasts.js`
- `construire.js` : assemble les deux (`npm install`, puis `node construire.js`)
- `exporter-dossier.js` : fabrique un dossier texte et captures pour une relecture extérieure (`node exporter-dossier.js dossier`)
- `formules.js`, `essai.js`, `essai-carnet.js`, `essai-param.js`, `essai-chapitres.js`, `essai-concours.js`, `essai-defis.js`, `essai-outils.js`, `essai-emploi.js`, `essai-modeles.js`, `essai-bac.js`, `essai-demos.js`, `essai-verif.js` (analyse des démonstrations), `essai-premiere.js`, `essai-recherche.js` (accueil, recherche, fiches de la veille), `essai-visite.js` (visite guidée), `essai-web.js` (version en ligne, hors connexion) : vérifications (Chrome nécessaire)

## Mettre en ligne une nouvelle version

1. Ajouter une ligne en haut de `src/contenu/versions.js` : le bouton « Mise à jour » compare ce numéro.
2. Lancer `node construire.js`, puis les vérifications.
3. Envoyer sur la branche principale, `docs/` compris.

Pour ne pas perdre les progrès : ajouter les nouvelles questions uniquement à la fin de la liste d’un chapitre, sans supprimer ni déplacer les anciennes ni renommer une compétence, et garder la clé `revision-bac.v1`.

## Refaire un podcast

Le texte lu vient des leçons. Si une leçon change, l’appli le remarque et ce chapitre repasse à la voix de l’appareil, jusqu’au nouvel enregistrement :

1. `node outils-voix/1-textes.js` relève les textes ; `outils-voix/dire.py` écrit les nombres, lettres et unités en toutes lettres.
2. `python outils-voix/2-fabrique.py 4 m5` fabrique le chapitre `m5`, réécoute chaque phrase avec un logiciel de transcription et refait celles qui sont mal lues (`pip install pocket-tts "tokenizers<1" faster-whisper num2words`, ffmpeg). Les chemins de travail sont en haut des fichiers.
3. `node outils-voix/3-range.js <dossier>` range les fichiers, puis `node construire.js`.

## Règles choisies

QCM validé à 8/10 et exercice type bac à 14/20 (9/10 et 16/20 avec l’exigence élevée), environ 90 minutes par chapitre dans le planning. Énoncés et corrections rédigés pour l’appli, à faire relire par un professeur.

## Éléments d’autres auteurs

[KaTeX](https://github.com/KaTeX/KaTeX) (licence MIT) et les polices [IBM Plex](https://github.com/IBM/plex) (licence SIL OFL 1.1) sont inclus dans l’appli.

Les podcasts sont lus par une voix de synthèse : modèle [Pocket TTS](https://huggingface.co/kyutai/pocket-tts-without-voice-cloning) de Kyutai (licence CC BY 4.0) et voix « Estelle » de [tts-voices](https://huggingface.co/kyutai/tts-voices) (CC0).
