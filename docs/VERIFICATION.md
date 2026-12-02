# Vérification de la livraison

Vérifications exécutées le 2 décembre 2026.

- `npm run check` : syntaxe des cinq modules JavaScript/service worker valide.
- `npm test` : huit tests réussis, dont contrôle des intervalles des 96 gammes, orthographe des tonalités altérées, accords V2, octaves des deux clefs, lignes supplémentaires, bécarre, export MusicXML et fondations PWA.
- Vérification des interactions avec un DOM LinkeDOM temporaire, sans dépendance ajoutée au projet : navigation des écrans, séance visuelle terminée à 10/10, correction d’une mauvaise réponse auditive, présence des 25 touches du piano, filtres de styles, quatre lignes de partition, statistiques, sauvegarde JSON et rejet d’une sauvegarde invalide.

Le contrôle DOM exécute les véritables fonctions de l’application mais remplace l’audio par un substitut. Il ne remplace pas un essai dans un navigateur.

## Recette navigateur V2

- Navigateur intégré sur `http://localhost:4173` : accueil chargé après correction du contrôle de chemin du serveur local.
- Piano interactif : sélection de tonalité/gamme/accord, touche tactile jouée, note cible et compteur local vérifiés.
- Improvisation : grille Do7/Fa7/Sol7 de 12 mesures, bouton de lancement, suivi de la mesure active et arrêt vérifiés.
- Partition : boutons « Écouter » par note et état visuel de la note sélectionnée vérifiés.
- La recette n’est pas un test Safari/iPad matériel ; aucune disponibilité MIDI/microphone n’a été inventée.

## Vérifications manuelles encore recommandées

Le navigateur intégré ne fournit pas une validation Safari/iOS matérielle. L’impression, l’ouverture MusicXML dans MuseScore, les permissions micro/MIDI et le mode standalone iPad restent à valider sur un appareil réel.

Pour une recette : lancer `npm start`, parcourir les sept écrans sur ordinateur et téléphone, terminer une séance sur chaque clef, écouter/arrêter une gamme altérée, ouvrir le PDF d’impression et importer un fichier MusicXML dans un éditeur de partition.
