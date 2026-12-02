# Vérification de la livraison

Vérifications exécutées le 2 décembre 2026.

- `npm run check` : syntaxe des cinq modules JavaScript/service worker valide.
- `npm test` : huit tests réussis, dont contrôle des intervalles des 96 gammes, orthographe des tonalités altérées, accords V2, octaves des deux clefs, lignes supplémentaires, bécarre, export MusicXML et fondations PWA.
- Vérification des interactions avec un DOM LinkeDOM temporaire, sans dépendance ajoutée au projet : navigation des écrans, séance visuelle terminée à 10/10, correction d’une mauvaise réponse auditive, présence des 25 touches du piano, filtres de styles, quatre lignes de partition, statistiques, sauvegarde JSON et rejet d’une sauvegarde invalide.

Le contrôle DOM exécute les véritables fonctions de l’application mais remplace l’audio par un substitut. Il ne remplace pas un essai dans un navigateur.

## Cible iPad native

- `npm run native:sync` : contrôle JavaScript réussi et synchronisation Capacitor iOS réussie.
- `xcodebuild ... -sdk iphonesimulator ... build CODE_SIGNING_ALLOWED=NO` : compilation simulateur réussie avec Xcode 27.2.
- `npm run native:ipa` : archive Release et `artifacts/AtelierPiano-unsigned.ipa` générées avec succès.
- `npm run native:doctor` : cible iOS déclarée saine ; le diagnostic affiche seulement l’impossibilité d’écrire son journal global dans l’environnement Codex.

L’IPA est volontairement non signée. IPAForge peut la signer et l’installer, mais cette étape nécessite un Apple ID et reste soumise aux limites Apple d’un profil gratuit. Aucun iPad physique n’était connecté dans cet environnement.

## Recette navigateur V2

- Navigateur intégré sur `http://localhost:4173` : accueil chargé après correction du contrôle de chemin du serveur local.
- Piano interactif : sélection de tonalité/gamme/accord, touche tactile jouée, note cible et compteur local vérifiés.
- Improvisation : grille Do7/Fa7/Sol7 de 12 mesures, bouton de lancement, suivi de la mesure active et arrêt vérifiés.
- Partition : boutons « Écouter » par note et état visuel de la note sélectionnée vérifiés.
- La recette n’est pas un test Safari/iPad matériel ; aucune disponibilité MIDI/microphone n’a été inventée.

## Vérifications manuelles encore recommandées

Le navigateur intégré et le simulateur ne fournissent pas une validation Safari/iOS matérielle complète. L’impression, l’ouverture MusicXML dans MuseScore, les permissions micro/MIDI, l’audio et le mode standalone iPad restent à valider sur un appareil réel. La disponibilité MIDI native de la WebView doit aussi être vérifiée avec le matériel visé.

Pour une recette : lancer `npm start`, parcourir les sept écrans sur ordinateur et téléphone, terminer une séance sur chaque clef, écouter/arrêter une gamme altérée, ouvrir le PDF d’impression et importer un fichier MusicXML dans un éditeur de partition.
