# Sources et licences

Recherche effectuée le 29 octobre 2026. Les explications de l’interface et les exercices générés sont originaux. Les formules musicales usuelles sont implémentées comme données d’intervalles ; aucun article n’est reproduit.

| Source | Utilisation | Traitement |
| --- | --- | --- |
| [musictheory.net — Lessons](https://www.musictheory.net/lessons) | Progression fondamentaux, portées, clefs, durées, gammes | Référence et lien ; pas de copie des leçons |
| [Open Music Theory — Diatonic Modes](https://viva.pressbooks.pub/openmusictheory/chapter/intro-to-diatonic-modes-and-the-chromatic-scale/) | Intervalles et couleur du dorien et du mixolydien | Référence et lien ; textes originaux |
| [Open Music Theory — Blues Melodies and the Blues Scale](https://viva.pressbooks.pub/openmusictheorycopy/chapter/blues-melodies-and-the-blues-scale/) | Construction de la gamme blues mineure | Référence et lien ; pas de reprise d’exemples musicaux |
| [IMSLP — Czerny op. 599](https://imslp.org/wiki/Practical_Exercises_for_Beginners%2C_Op.599_%28Czerny%2C_Carl%29) | Ressources de pratique débutante | Lien vers les éditions, non redistribution |
| [Czerny, édition historique Schirmer, PDF IMSLP](https://s9.imslp.org/files/imglnks/usimg/b/b8/IMSLP105466-PMLP08821-Practical_Method_for_Beginners.pdf) | PDF externe à consulter | Aucun fichier tiers inclus dans le dépôt |

IMSLP présente plusieurs éditions aux statuts différents. L’édition Pannenberg 2021 des exercices 1–10 est signalée CC BY 4.0 ; plusieurs éditions historiques sont signalées domaine public avec des différences selon les pays. Ne pas supposer qu’une œuvre ancienne rend toutes ses éditions librement redistribuables. Conserver les liens de provenance et vérifier l’édition exacte avant tout import dans le dépôt.

## Gammes implémentées

Intervalles ascendants en demi-tons depuis la tonique, octave finale incluse :

- Majeure : 0, 2, 4, 5, 7, 9, 11, 12.
- Mineure naturelle : 0, 2, 3, 5, 7, 8, 10, 12.
- Mineure harmonique : 0, 2, 3, 5, 7, 8, 11, 12.
- Pentatonique majeure : 0, 2, 4, 7, 9, 12.
- Pentatonique mineure : 0, 3, 5, 7, 10, 12.
- Blues mineure : 0, 3, 5, 6, 7, 10, 12.
- Dorienne : 0, 2, 3, 5, 7, 9, 10, 12.
- Mixolydienne : 0, 2, 4, 5, 7, 9, 10, 12.

Les regroupements « Classique », « Blues » et « Jazz » facilitent la découverte ; ils ne signifient pas qu’une gamme appartient exclusivement à un genre.

## Autres ressources

- Audio : synthèse originale via Web Audio, aucun échantillon tiers.
- Portées et illustration de piano : SVG/HTML/CSS produits pour ce projet.
- Polices : Google Fonts DM Sans et Manrope, chargement externe facultatif et repli système.
- Licence du code et des exercices originaux : MIT, voir LICENSE.

## Vérification des bibliothèques envisagées pour la V2

- [Tonal.js](https://github.com/tonaljs/tonal) est pertinent pour la théorie et les accords, mais la V1 contient déjà un modèle musical pur testé et correctement orthographié. La V2 conserve ce modèle sans CDN obligatoire pour préserver le mode offline et éviter une migration de comportement musical non nécessaire.
- [Tone.js](https://github.com/Tonejs/Tone.js) est pertinent pour transport, synthèses et effets. L’application possède déjà une synthèse Web Audio locale annulable ; l’accompagnement V2 l’étend sans dépendance distante afin que l’audio reste disponible après installation PWA.
- [VexFlow](https://vexflow.com/guide/) est pertinent pour partitions riches, voix et rythmes. La portée SVG interne suffit au MVP actuel et protège l’impression offline. Une migration VexFlow est planifiée lorsque les durées, mesures et deux portées seront évaluées.

Ces choix sont intentionnels : la priorité de cette itération est un MVP utilisable et installable sur iPad, avec le moins de dépendances réseau possibles. Ils ne constituent pas une prétention de compatibilité complète avec les fonctionnalités de ces bibliothèques.

