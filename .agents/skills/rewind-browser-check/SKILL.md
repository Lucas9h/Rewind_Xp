---
name: rewind-browser-check
description: Vérifier dans un navigateur les parcours et régressions de Rewind XP après un changement de session, fenêtres ou applications. Utiliser pour des tests fonctionnels ou visuels ciblés.
---

# Vérifications navigateur Rewind XP

La V1 se lance depuis la racine avec `node v1/serve.mjs` sur `http://127.0.0.1:4174/`. Vérifier si elle répond avant de démarrer un second serveur. Sous Windows, lancer tout processus de fond avec une fenêtre masquée. Ne pas arrêter un processus non identifié.

Utiliser les outils navigateur disponibles et suivre leur documentation ; ne pas installer un autre pilote sans besoin concret. Lire les éléments présents avant de les manipuler. Un HTTP 200 ne valide pas les interactions et un arbre d'accessibilité ne valide pas le rendu du globe Canvas.

Choisir les essais selon le changement :
- Session : connexion, actualisation, fermeture de session, arrêt et redémarrage ; distinguer reprise et réinitialisation.
- Fenêtres : ouverture, focus entre deux applications, déplacement, réduction, restauration, agrandissement et fermeture.
- IE7 : accueil, onglets indépendants, précédent/suivant, recherche et conservation de l'état.
- Google Earth : globe réellement visible, sélection d'un lieu, fiche et retour, clavier, mouvement réduit.
- Photoshop : étude sélectionnée, menus disponibles/désactivés, notes, zoom et export JPEG réellement obtenu avec dimensions vérifiées si l'export est touché.
- Média : distinguer bibliothèque et lecture réelle ; utiliser un fichier local de test autorisé.

Comparer les captures aux références datées pertinentes, à dimensions et zoom connus. Masquer ou stabiliser horloge et animations seulement dans le dispositif de test, jamais dans le produit pour faciliter une comparaison. Vérifier une fenêtre étroite lorsque le changement touche la disposition.

Exécuter `node --test v1/desktop/windows.test.mjs` si le système de fenêtres est concerné. Ces trois tests d'état ne remplacent pas les essais navigateur.

Rapporter pour chaque contrôle important le contexte, l'action, le résultat et les éléments non testés. Consigner les preuves reproductibles dans la [roadmap](../../../docs/04-etat-et-roadmap.md). Ne pas annoncer une validation globale à partir d'un parcours partiel.
