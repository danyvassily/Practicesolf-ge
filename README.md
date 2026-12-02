# Atelier Piano 🎹

Application web en français pour apprendre le solfège, jouer au piano et improviser, du premier repère sur une portée aux couleurs du blues et du jazz.

## Démarrer

Node.js 20 ou plus récent pour la PWA. Les commandes iOS Capacitor 9 demandent Node.js 24 ou plus récent. Les dépendances du projet sont installées avec `npm install`.

```sh
npm start
# http://localhost:4173
npm test
npm run check
```

Le site est constitué de fichiers statiques dans `dist/`. Tout hébergeur statique peut les servir. Ne pas ouvrir directement le fichier HTML avec `file://` : les modules JavaScript nécessitent un serveur HTTP.

## Version iPad native

Le dépôt contient maintenant une cible iOS Capacitor qui réutilise la même application et le même stockage local que la PWA. Elle vise iOS/iPadOS 16 ou plus récent, fonctionne en portrait et paysage sur iPad, demande l’autorisation du microphone uniquement pour l’exercice de hauteur et embarque les fichiers web dans l’application.

Sur macOS avec Xcode installé :

```sh
npm install
npm run native:sync
npm run native:open
```

Pour produire une archive IPA non signée destinée à un outil de signature :

```sh
npm run native:ipa
# artifacts/AtelierPiano-unsigned.ipa
```

L’IPA peut ensuite être importée dans [IPAForge](https://github.com/IPAForge/ipaforge), qui sert de signer/installateur local. IPAForge ne supprime pas les règles Apple : un Apple ID reste nécessaire pour signer, et un profil gratuit conserve notamment la durée et les limites d’installation imposées par Apple. La signature n’est donc pas réalisée par le dépôt Atelier Piano.

## Ce qui est livré

- Tableau de bord et objectif quotidien de dix réponses, sans statistiques fictives.
- Lecture de notes naturelles en clef de sol, de fa ou en alternance ; trois étendues.
- Séances de dix questions, correction expliquée, bilan et répétition plus fréquente des notes difficiles.
- Reconnaissance auditive de notes naturelles avec do de référence ; les octaves ne sont pas évaluées.
- Huit gammes/modes dans les douze tonalités : majeure, mineure naturelle, mineure harmonique, pentatonique majeure, pentatonique mineure, blues mineure, dorienne, mixolydienne.
- Orthographe diatonique des notes (par exemple mi♯ en fa♯ majeur), portées SVG et clavier sonore.
- Écoute des gammes avec tempo réglable et arrêt de lecture.
- Exercices originaux progressifs : notes conjointes, tierces, lecture aléatoire et gamme sélectionnée.
- Impression/PDF par le navigateur et téléchargement MusicXML compatible avec les éditeurs de partitions.
- Cours courts sur les portées, les deux clefs, les altérations, les durées et les gammes.
- Progression locale, export/restauration JSON et suppression avec confirmation.
- Bibliothèque de liens vers les éditions de Czerny op. 599 et page des sources.
- V2 : piano tactile avec notes cibles, accords, entrée MIDI facultative et estimation de hauteur au microphone lorsque le navigateur l’autorise.
- V2 : laboratoire d’improvisation blues sur douze mesures avec choix de tonalité, mode, tempo, clavier visualisé et accompagnement synthétisé.
- V2 : partition interactive (chaque note est écoutable), manifeste PWA, icônes SVG et service worker avec cache offline.

## Structure

```text
dist/
  index.html       coque accessible, navigation et enregistrement PWA
  styles.css       responsive, piano, improvisation et impression
  music.js         modèle musical pur, gammes, accords, SVG, MusicXML
  audio.js         synthèse Web Audio et séquences/accompagnements annulables
  input.js         adaptateurs MIDI et microphone best-effort
  app.js           écrans, exercices, piano, improvisation et progression
  manifest.webmanifest installation PWA standalone
  sw.js            cache offline versionné
scripts/serve.mjs   serveur HTTP local sans dépendance
scripts/build-ipa.mjs archive iOS non signée pour IPAForge
tests/music.test.js tests des règles musicales
capacitor.config.json configuration de la cible iOS Capacitor
ios/                 projet Xcode natif généré et ressources iPad
docs/SOURCES.md     références et licences
docs/ROADMAP.md     état et priorités
docs/MASTER_PROMPT.md prompt de reprise pour agent IA
AGENTS.md           règles pour tout agent ou IDE
```

## Données et confidentialité

La progression se trouve dans `localStorage`, clé `atelier-piano-v2`, avec migration automatique depuis `atelier-piano-v1`. Les réponses sont comptées dès validation ; les notes jouées, les entrées MIDI et les sessions d’improvisation sont suivies localement. Les 200 dernières séances sont conservées et les 20 dernières affichées. Le jour est calculé dans le fuseau local de l’appareil. Aucun compte, serveur de données, publicité ou secret d’API n’est nécessaire. Le microphone et le MIDI ne sont activés qu’après une action explicite et restent dans le navigateur.

Les polices DM Sans/Manrope peuvent être chargées depuis Google Fonts ; des polices système prennent le relais. L’application ne fait appel à aucune API musicale. Le service worker met en cache les fichiers de l’application ; les polices et liens externes restent optionnels. Dans l’application native, le service worker reste présent pour les écrans web, tandis que Capacitor fournit le conteneur hors ligne.

## Limites connues

La V2 reste un MVP pédagogique. Le son est synthétisé, pas un piano échantillonné. L’oreille musicale travaille une comparaison avec référence, pas l’oreille absolue. L’analyse micro est une estimation monophonique indicative ; elle ne remplace pas un accordeur ni une évaluation acoustique robuste. Les partitions générées restent des lignes originales en noires, sans notation rythmique évaluée. Les gammes ne sont pas attribuées exclusivement à un genre. Il n’y a pas de synchronisation entre appareils, de doigtés automatiques, d’import de partition arbitraire ni de test Safari/iPad réel dans cet environnement. L’entrée MIDI reste dépendante des API Web disponibles dans la WebView iPad ; une intégration Core MIDI dédiée pourra être ajoutée ultérieurement.

Les PDF de Czerny restent des liens externes : aucun fac-similé tiers n’est distribué dans le dépôt. Les partitions produites par l’application sont originales. Voir [les sources](docs/SOURCES.md).

## Reprendre avec une IA

Lire [AGENTS.md](AGENTS.md), [l’état du projet](docs/ROADMAP.md) et [le prompt maître](docs/MASTER_PROMPT.md). Ces fichiers séparent les fonctions livrées, les limites et les prochaines étapes. Actualiser ces documents à chaque changement significatif.

## Licence

Code et exercices originaux sous licence MIT. Les contenus externes et polices gardent leurs propres licences.

