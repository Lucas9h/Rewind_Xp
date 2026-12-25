---
name: rewind-pixel-perfect
description: Comparer une interface de Rewind XP à une capture historique, ajuster sa fidélité graphique ou vérifier une régression visuelle. Réserver aux demandes visuelles, hors corrections de texte seules.
---

# Fidélité graphique de Rewind XP

## Choisir la cible

Lire les décisions relatives à l’application dans `docs/03-decisions-et-evolutions.md`. Depuis `docs/references/README.md`, choisir une référence principale de la bonne version, du même système et du même état. Privilégier la capture désignée par le responsable. Documenter les sources et adaptations voulues dans la fiche de l’application selon `docs/references/fiche-modele.md`. Conserver les originaux et leurs crédits.

## Comparer

- Pour Photoshop, consulter `docs/references/photoshop-cs2/specifications.md`. Depuis `tools/visual`, suivre le README pour lancer `npm run compare`, puis `npm run viewer`. Pour un écran sans scénario automatisé, charger manuellement référence et capture du navigateur dans le comparateur.
- Reproduire le même état, fixer zoom, taille et densité. Vérifier la police effectivement chargée. Stabiliser les animations et isoler le CRT dans la capture de test. Examiner aussi le rendu normal.
- Aligner les bords de la fenêtre avant la superposition. Vérifier l’échelle des icônes et les hauteurs de barre. Si l’échelle varie ou que les textes diffèrent, comparer les zones homologues séparément. Distinguer différences éditoriales, adaptations validées, artefacts de compression et défauts de rendu.
- Mesurer les décalages en pixels et prélever les couleurs au centre des aplats. Examiner la carte des écarts à taille réelle puis agrandie. Un taux de pixels différents ne mesure pas un pourcentage de design validé.

## Ajuster et vérifier

Si la demande inclut la correction, intervenir d’abord sur la géométrie, puis sur la typographie, les icônes, les couleurs et les reliefs. Préserver les interactions, le focus et la lisibilité. Conserver les contrôles fonctionnels même si une capture existe. Refaire la même comparaison après chaque groupe de changements. Arrêter lorsque les écarts ciblés sont résolus ou dépendent d’un arbitrage de design.

Vérifier les interactions selon `rewind-browser-check`. Pour une référence locale déjà enregistrée, exécuter `npm run check`. Examiner chaque écart avant tout renouvellement. Utiliser `npm run baseline` pour enregistrer un état de référence choisi explicitement. Ne jamais écraser une référence pour faire disparaître un échec.

Rendre compte des mesures avant/après, captures, cas non couverts et écarts volontaires. Réserver les validations de `docs/09-suivi-applications.md` aux décisions explicites du responsable.
