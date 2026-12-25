# Comparer les interfaces de Rewind XP

Outils de développement locaux, indépendants du serveur et des dépendances de la V1.
Depuis la racine, avec Node 24 et Google Chrome installé, lancer une première fois

```sh
cd tools/visual
npm ci
npm test
npm run compare
npm run viewer
```

Ouvrir [Photoshop](http://127.0.0.1:4175/?report=photoshop). Le serveur du comparateur écoute uniquement sur la boucle locale. Ctrl+C l’arrête. Le comparateur démarre en superposition. Passer en avant/après, déplacer la séparation, puis choisir la carte du rapport et une zone. Un clic fixe un repère de mesure, un autre le retire. Les deux couleurs sous le pointeur figurent en bas. Décaler l’image désactive la carte précalculée. Actualiser après une nouvelle capture.

## Comparer une autre interface

Ouvrir [le mode manuel](http://127.0.0.1:4175/) ou directement viewer.html. Choisir deux images locales. Les images restent dans le navigateur. Pour produire aussi une carte Pixelmatch et un rapport sur deux PNG ou JPEG de mêmes dimensions, utiliser depuis tools/visual

```sh
npm run pair -- chemin/reference.png chemin/reproduction.png
```

Ouvrir [le rapport libre](http://127.0.0.1:4175/?report=pair). Le dernier rapport du même type est remplacé à chaque exécution. Conserver les originaux dans la [bibliothèque](../../docs/references/README.md) et utiliser le [modèle de fiche](../../docs/references/fiche-modele.md).

## Mesures et contrôles

- `npm run compare` démarre une V1 temporaire sur un port libre, ouvre une session isolée dans Chrome, maximise Photoshop et capture la fenêtre en pixels CSS, densité 1, sans CRT. Le serveur habituel reste intact. Pour Chromium installé par Playwright, définir REWIND_BROWSER=chromium.
- `reports/photoshop/report.json` donne les dimensions mesurées, les styles CSS calculés et les écarts sur six rectangles fixes de la [référence](../../docs/references/photoshop-cs2/specifications.md). Une pile de polices CSS ne garantit pas la police réellement utilisée. Les trois PNG sont la référence 07 à 1 024 × 738, la capture et la carte.
- Pixelmatch utilise un seuil de 0,1 pour les références historiques et ignore le lissage détecté. Un décalage vertical peut affecter plusieurs bandes. Les textes, le document ouvert, la compression JPEG et les adaptations voulues comptent aussi dans les différences. Ne pas convertir ces chiffres en note de design.
- `npm run baseline` crée un témoin local de la V1 sans écraser un témoin existant. Pour le renouveler, archiver le dossier baselines/photoshop6 sous un autre nom après examen. Une capture ne valide pas le design.
- `npm run check` refait la capture et compare au témoin avec un seuil de 0, en ignorant le lissage détecté. Le code de sortie est non nul en cas d’écart ou d’erreur. Consulter [la comparaison locale](http://127.0.0.1:4175/?report=check). Conserver le même système, la même version du navigateur et les mêmes polices.
- Les rapports et témoins restent locaux. Pour étendre la capture automatisée, adapter le scénario dans capture.mjs et les rectangles de run.mjs à chaque application. Vérifier séparément les interactions et le rendu avec CRT.

Pour vérifier les commandes Photoshop, lancer la V1 sur le port 4174 puis exécuter
`node smoke.mjs` depuis tools/visual. Le test utilise Chrome avec le CRT habituel,
essaie trois largeurs et vérifie les dimensions des deux exports JPEG locaux.
