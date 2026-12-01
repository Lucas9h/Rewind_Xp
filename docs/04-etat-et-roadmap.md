# 04 — État réel, vérifications et roadmap

## V1 — Socle de session

### Transmission — 1er décembre 2026

Wikipédia, DaFont, Google Earth, eBay et Windows Media Player sont validés
en V1 par le responsable. DeviantArt et Photoshop CS2 sont intégrés et
attendent la revue navigateur et la validation. Le [guide de reprise](README.md)
réunit les points d’entrée et les vérifications à reprendre.

Les contenus provisoires restent identifiés dans les applications.
Les recherches et crédits des groupes, les extraits audiovisuels
autorisés et les choix de narration sont les principaux travaux éditoriaux
à poursuivre. Les éléments du parcours guidé, dont Pix et la publication
simulée d’un export Photoshop dans DeviantArt, restent consultables dans
le prototype historique.

### DeviantArt et Photoshop CS2 — 1er décembre 2026

DeviantArt s’ouvre depuis l’accueil IE7. La galerie contient six études
illustratives avec filtre, description, analyse, favoris et commentaires.
Les contributions restent en mémoire dans la session du bureau. Le
rechargement de la session restaure les commentaires fictifs d’origine.
Photoshop CS2 s’ouvre depuis le bureau avec cinq documents provisoires.
Chaque document prend en charge la visibilité et le déplacement des
calques, le quadrillage, la réinitialisation et l’export JPEG.

Un contrôle Node couvre le filtre et les commentaires textuels, la reprise
des contributions à la réouverture, les calques, le déplacement, la
réinitialisation et le déclenchement de l’export. Les routes répondent
en HTTP 200 et les trois tests de fenêtres passent. Le rendu dans le
navigateur et la validation du responsable restent à vérifier.

### Windows Media Player — 1er décembre 2026

Le raccourci de la V1 ouvre un lecteur de fichiers audio et vidéo locaux
et une bibliothèque de six fiches réparties entre cinéma, séries et
musique. Les fiches s’ouvrent indépendamment de la lecture. Les routes
répondent en HTTP 200. Un contrôle Node avec média simulé couvre l’import,
la lecture, l’arrêt, le déplacement, le volume, le changement de fichier,
la fermeture et la consultation des fiches. Les trois tests de fenêtres
passent. Le rendu et le décodage de fichiers réels restent à vérifier
dans le navigateur.

### eBay — 1er décembre 2026

L’accueil IE7 donne accès à un catalogue de six objets avec recherche,
filtre par catégorie et prix fictifs. Chaque annonce présente les
matériaux, le contexte, une analyse et une source. Un contrôle Node
vérifie la recherche combinée au filtre, l’état vide et les six liens.
Le serveur livre le module et les six icônes en HTTP 200. Les trois
tests de fenêtres passent. Le rendu et la navigation dans le navigateur
restent à valider. Les icônes sont des repères de catégorie provisoires.

Les vignettes illustrées remplacent les icônes de catégorie. Chaque fiche
présente une vue d’ensemble et un détail sous forme de carrousel manuel.
Un contrôle Node a confirmé les douze PNG servis, leurs dimensions,
les six vignettes et la navigation dans les deux sens.

### État des transitions — 1er décembre 2026

| Zone | État observé et ajustement |
| --- | --- |
| Session | Le démarrage possédait déjà sa barre animée. Les écrans de connexion et d’arrêt et l’arrivée au bureau gagnent un fondu de 170 à 180 ms. |
| Bureau | L’ouverture ou la restauration d’une fenêtre possédait déjà un fondu. Le menu Démarrer, Tous les programmes, le menu contextuel, les réglages CRT et les dialogues de session gagnent un fondu de 110 ms. Le déplacement, la réduction et la fermeture restent immédiats. |
| IE7 | Un changement de document, y compris vers Wikipédia, le catalogue DaFont et ses fiches, affiche un fondu de 115 ms. Le menu Outils utilise le même effet. Le texte d’essai, les filtres et le défilement restent immédiats. |
| Google Earth | La rotation vers le lieu et l’apparition de la fiche sont déjà prévues. Le déplacement manuel et le zoom répondent directement. |

Les nouveaux effets sont conditionnés par `prefers-reduced-motion`.
Un contrôle HTTP vérifie la livraison des feuilles, leurs sélecteurs
et l’inclusion de la feuille partagée dans les deux points d’entrée.
Les trois tests du gestionnaire de fenêtres passent. Le rendu des nouveaux
fondus reste à contrôler dans le navigateur.

### Google Earth — 1er décembre 2026

Le raccourci Google Earth du bureau ouvre le module local. Le moteur du
prototype et sa texture servent au globe interactif, et cinq lieux hérités
ouvrent des fiches avec illustrations stylisées. Les routes du module
répondent en HTTP 200, les données des cinq lieux et la signature JPEG ont
été contrôlées avec Node, et les trois tests de fenêtres passent. Le
contrôle visuel et les essais d’interaction restent à réaliser.

Les fenêtres ont désormais une apparition brève. Un contrôle Node avec
horloge de rendu simulée confirme le déplacement progressif du globe,
l’affichage différé de la fiche, le remplacement d’un trajet par une
nouvelle sélection, l’affichage immédiat en mouvement réduit et l’annulation
de l’image en attente à la fermeture. Le rendu des transitions reste à
vérifier dans le navigateur.

La fiche Google Earth propose un mode Pleine fiche, des sections de
présentation et d’analyse et un carrousel manuel. Un contrôle Node confirme
l’agrandissement et sa bascule inverse, le compteur, les deux directions
du carrousel et la fermeture. Le contenu actuel reprend l’illustration
du prototype et une vue du globe lorsque sa texture est chargée.

### DaFont — 1er décembre 2026

L’accueil d’IE7 donne accès au catalogue DaFont et à six fiches
provisoires issues des spécimens du prototype. Dans l’aperçu VS Code,
le catalogue affiche les six entrées. La fiche Techno 2000, le retour
au catalogue et les boutons Précédente et Suivante ont été vérifiés.
Les trois tests du gestionnaire de fenêtres passent. La sélection des
polices définitives et la validation de la V1 restent à recueillir.

Après reprise de la direction graphique, la grille bleue et la colonne
de thèmes ont été observées dans l’aperçu VS Code. Le filtre Techno affiche
Techno 2000 et masque Pixel 8bit. Le bouton Tous réaffiche les deux entrées.

La vue Liste et le texte d’essai partagent le même catalogue. Un contrôle
Node des événements vérifie le changement de vue, le filtre, la mise à jour
des aperçus et leur restauration quand le champ est vidé. Les six fiches
provisoires reprennent les rubriques prévues. Le rendu de cette itération
reste à vérifier dans le navigateur.

Les six fiches proposent un exemple de composition et un lien vers la
référence officielle de leur police d’aperçu. La fiche Pixel 8bit ajoute
VT323 comme police libre complémentaire. Après relance du serveur, la
route `/assets/fonts/VT323.zip` répond en HTTP 200 et l’archive contient
le TTF et la licence OFL.

Les fiches DaFont présentent ensuite deux compositions originales chacune
dans une galerie d’images cliquables. Un contrôle Node confirme les
douze PNG en HTTP 200 et leurs dimensions de 720 × 420, ainsi que le
bouton de téléchargement dans Pixel 8bit et la réponse du ZIP.

### Revue IE7 et Wikipédia — 1er décembre 2026

Dans l’aperçu local de VS Code, ouvrir IE7 depuis le bureau, cliquer sur
« Années 2000 », puis sur Précédente et Suivante. L’accueil et l’article
s’affichent et les boutons reflètent l’état de l’historique. Le menu
Outils affiche ses commandes de recherche et de zoom. La recherche
« YouTube » fait apparaître le terme dans l’article. Le cadre IE7,
le sommaire et l’infobox sont visibles. Le responsable a validé
la V1 de Wikipédia le 1er décembre 2026.

### Vérification du lancement local — 1er décembre 2026

`node v1/serve.mjs` démarre sur `127.0.0.1:4174`. Les requêtes GET
vers `/`, `/desktop/`, `/desktop/apps/internet/internet.mjs` et
`/assets/wallpaper.jpg` répondent en HTTP 200. Les trois tests de
`node --test v1/desktop/windows.test.mjs` passent. La vérification
couvre les réponses du serveur et les tests Node.

### Premier article Wikipédia — 19 novembre 2026

Depuis l'accueil IE7, ouvrir « Années 2000 » pour accéder aux six récits
datés et à leurs sources. Le sommaire mène aux sections et chaque
section renvoie à sa référence. L'accueil et l'article participent à
l'historique interne d'IE7. La recherche porte sur la page affichée.

Après relance de `node v1/serve.mjs`, les cinq routes d'entrée et de
ressources testées répondent en HTTP 200. Un contrôle Node a confirmé
les 13 destinations internes de l'article et l'unicité de leurs
identifiants. Les trois tests du gestionnaire de fenêtres passent.
Le rendu et les interactions dans le navigateur restent à vérifier.

L'article a ensuite reçu une infobox, des figures légendées et deux
démonstrations dépliables. Le contrôle Node confirme que ses liens
internes ont une destination et que ses trois icônes répondent en HTTP 200.
Les trois tests du gestionnaire de fenêtres passent toujours.

Le sommaire suit désormais les huit grandes rubriques de l'article
francophone de Wikipédia, cité dans les références. Un contrôle Node
confirme les huit rubriques, les six encadrés, les destinations des
liens internes et la livraison du module par le serveur local.

### Accueil IE7 — 19 novembre 2026

Le raccourci Internet Explorer ouvre l'accueil local dans le gestionnaire
de fenêtres de la V1. Les contrôles d'historique sont désactivés tant
que l'accueil est la seule page. Après relance de `node v1/serve.mjs`,
le bureau, le module IE7, sa feuille de style et son icône répondent en
HTTP 200. Les trois tests du gestionnaire de fenêtres passent. La
vérification visuelle dans Chrome reste à effectuer.

Le cadre reprend les barres compactes de la référence fournie avec un
menu Outils, une recherche dans l'accueil et un sélecteur de zoom.
`node --check v1/desktop/apps/internet/internet.mjs` et
`node --test v1/desktop/windows.test.mjs` passent après ces changements.

Voir le [guide de reprise du projet](README.md) pour les commandes, le périmètre
fonctionnel et les points d'entrée dans le code.

### Vérification lors de la reprise — 19 novembre 2026

`node --test v1/desktop/windows.test.mjs` a confirmé les trois tests du
gestionnaire de fenêtres. Ils couvrent le maintien des fenêtres réduites,
le retour du focus et la libération des ressources à la fermeture. La
navigation dans le navigateur reste couverte par les audits du 18 novembre.

### Vérification avant publication — 18 novembre 2026

Les quatre icônes précédemment intégrées au HTML du bureau chargent les
PNG identiques du kit dans `public/assets/icons/`. Le logo, Bliss et la
police VT323 avec sa licence sont également dans `public/assets/`. Le
serveur local sert les ressources de la V1 depuis le dépôt. Sous Edge,
chargement de VT323, connexion par nom, CRT, ouverture de 14 vues du bureau,
navigation dans l'Explorateur et extinction depuis Démarrer ont été vérifiés.
Aucune requête en erreur ni exception JavaScript pendant ce parcours.
Les trois tests du gestionnaire de fenêtres passent avec Node.js.

### Mini-audit de structure — 18 novembre 2026

La V1 sépare déjà les transitions de session, le serveur local et le bureau
chargé dans une iframe. La table des transitions et la destruction de
l'iframe lors de la sortie de session facilitent la vérification des
parcours. Une feuille commune `v1/design-system.css` est chargée dans
les deux documents. Elle centralise les familles typographiques, les
couleurs de texte et de focus et le noir de fond. Chaque écran conserve
ses variantes de présentation et la trame CRT couvre la session entière.

**Corrections vérifiées sous Edge.** Ouvrir Poste de travail et Bloc-notes,
réduire Bloc-notes puis fermer Poste de travail. Bloc-notes reste réduit
jusqu'à sa sélection dans la barre des tâches. Fermer le Démineur pendant
une partie arrête son chronomètre. Edge a également confirmé la
restauration, l'agrandissement et le déplacement d'une fenêtre, ainsi que
le déclenchement du téléchargement depuis le Bloc-notes.

Le gestionnaire de fenêtres est isolé dans `v1/desktop/windows.mjs`.
Chaque entrée du registre d'applications peut fournir `mount(win, signal)`.
Le signal est annulé à la fermeture et permet de stopper les minuteurs et
les écouteurs de l'application. Les styles hérités d'IE7, Wikipédia et
Google Earth sont conservés sous `v1/desktop/apps/` pour leur intégration
future. Ils sont exclus de la feuille du bureau. Lancer les trois tests
de régression avec `node --test v1/desktop/windows.test.mjs`.

L'[audit visuel de la V1](07-audit-visuel-v1.md) compare les quatre écrans aux
références Windows XP. Sa vérification après correction couvre les trois
commandes de session, le gabarit 4:3, la barre des tâches sur petit écran
et les ajustements visuels de la connexion et du démarrage.

Lancer `node v1/serve.mjs` depuis la racine, puis ouvrir
`http://127.0.0.1:4174/`. Arrêter le serveur avec Ctrl+C.
Le prototype de référence conserve son propre lanceur sur le port 4173.

La V1 sépare le balisage, les styles et les transitions de session dans
`v1/`. Edge a vérifié le démarrage automatique, le bouton pour passer
l'animation, la connexion par nom et en invité, le changement de profil et
la préférence de mouvement réduit. La connexion tient à 375 px de largeur.

Le démarrage présente le logo Windows XP fourni, avec lettrage blanc sur
fond noir et trois carrés bleus qui défilent. Edge a vérifié la boucle, le
passage automatique et le raccourci sur la barre de chargement.

La sélection de profil reprend les repères visuels des références Windows XP
fournies, avec l'identité Rewind XP et les icônes d'époque du dépôt. Edge a
vérifié le chargement des icônes, la sélection à 375 px, l'accès au bureau
et le cycle d'extinction et de redémarrage simulé.

Le bureau V1 reprend le moteur de fenêtres et les styles du prototype dans
`v1/desktop/`. Les icônes sont chargées depuis le kit du dépôt. Edge a vérifié
le menu Démarrer, le Poste de travail, la réduction et la restauration par la
barre des tâches, l'agrandissement, la fermeture et le retour aux profils
depuis le menu de session. Le filtre CRT couvre tous les écrans de la V1.
Edge a vérifié que le réglage léger est appliqué depuis le bureau, conservé
au retour aux profils et retrouvé au rechargement. Les raccourcis des
applications éditoriales indiquent qu'elles seront ajoutées lors des prochains lots.

Les prochains lots ajouteront les applications une par une, puis le parcours
narratif et ses transitions. La gestion de session permet déjà de contrôler
les passages entre les quatre écrans.

La [référence de non-régression de la Mission 02](06-reference-non-regression.md)
complète l'audit ci-dessous avec les essais des deux modes, les écarts de
réinitialisation et neuf captures.

Le [dossier de ressources Figma du groupe](https://www.figma.com/files/team/1695469269393141377/folder/676311494)
contient le [Windows XP UI Kit — Community](https://www.figma.com/design/437OwcI0sVS0g8BQhXIaU4/Windows-XP-UI-Kit--Community-?node-id=2-1059).
Accès en lecture vérifié sur la planche liée. Elle montre le bureau Bliss, le
menu Démarrer, la barre des tâches et des exemples de fenêtres et dialogues Luna.

**Date : 18/11/2026 — ce document est initialisé avant audit du dépôt.**

## Légende

- ✅ **Fait et testé** : démontré dans le dépôt actuel.
- 🟡 **Évoqué / présent dans des versions passées, à vérifier** : existence ou qualité non confirmée.
- ⚪ **Prévu** : fonctionnalité du cahier des charges sans preuve d'implémentation.
- ❓ **À décider** : demande ou option non définitivement arbitrée.

## État connu aujourd'hui

| Élément | État | Commentaire |
| --- | --- | --- |
| Dépôt GitHub `Rewind_Xp` | 🟡 | Déclaré créé avec un README ; à constater dans le dépôt local |
| Installation Node.js / VS Code / GitHub / Codex | 🟡 | Déclarée faite ; à tester via le terminal |
| Prototype HTML Windows XP | 🟡 | Plusieurs versions de travail ont existé ; copie finale à importer dans `legacy/` |
| Écran de connexion XP | 🟡 | Maquette / intégration demandées le 17 novembre ; fonctionnement à vérifier |
| Bureau XP / icônes / fond d'écran | 🟡 | Déjà travaillés ; vérifier le rendu exact et les chemins d'assets |
| IE7 / barre de navigation / accueil | 🟡 | Travaux réalisés par itérations ; état actuel à auditer |
| Google Earth / carte / fiches | 🟡 | Travaux avec problèmes signalés ; vérifier la carte et les panneaux |
| DaFont / eBay / Windows Media Player / DeviantArt | ⚪ | Fonctionnalités attendues ; ne pas supposer qu'elles existent dans le dernier HTML |
| Contenus définitifs des groupes | ⚪ | Collecte / consolidation à organiser |
| React / Vite | ❓ | Stack proposée, pas décidée et pas installée par défaut |
| Déploiement final | ❓ | Hébergement et modalités encore à préciser |

## Jalon 0 — Installer la documentation avant de modifier le code

- [ ] Copier les **trois briefs officiels originaux** dans `docs/briefs-officiels/`.
- [ ] Copier / valider les fichiers Markdown de contexte et `AGENTS.md`.
- [ ] Déposer l'ancienne version HTML et les ressources associées dans `legacy/`.
- [ ] Ajouter ou référencer les captures d'interface validées (login, IE7, Google Earth, WMP, XP).
- [ ] Demander à Codex de lire les briefs et de remonter tout écart entre les consignes officielles et la documentation.

## Jalon 1 — Audit technique et sauvegarde de référence

- [ ] Recenser les fichiers, dépendances, ressources et problèmes éventuels de chemins.
- [ ] Lancer le prototype **sans le réécrire**.
- [ ] Capturer le rendu ou dresser une checklist des fonctionnalités effectivement opérationnelles.
- [ ] Tester connexion, bureau, fenêtres, barre des tâches, IE7, Google Earth, autres applications présentes.
- [ ] Documenter précisément les régressions et lacunes.
- [ ] Effectuer un commit de référence du prototype stable (avec accord du responsable).

## Jalon 2 — Architecture et système Windows XP

- [ ] Proposer et faire valider l'architecture (composants, données, gestion des fenêtres, assets).
- [ ] Sécuriser et finaliser l'écran de connexion XP.
- [ ] Sécuriser le bureau, la barre des tâches, le menu Démarrer et la gestion des fenêtres.
- [ ] Vérifier la cohérence visuelle et fonctionnelle avant ajout de contenu.

## Jalon 3 — Applications et contenus

- [ ] IE7 / Wikipédia : barre fidèle, accueil, favoris, navigation, contenus Histoire.
- [ ] DaFont : fiches typographiques contextualisées.
- [ ] Google Earth : carte opérationnelle, lieux, images et analyses.
- [ ] eBay : fiches objets et contextualisation design.
- [ ] Windows Media Player : lecteur et fiches indépendantes.
- [ ] DeviantArt : œuvres, analyses et commentaires temporaires.
- [ ] Intégration des recherches de groupes et validation des sources.

## Jalon 4 — Finalisation

- [ ] Tests de non-régression après intégration de toutes les applications.
- [ ] Vérifications accessibilité / ergonomie à la cible retenue.
- [ ] Crédits, sources, mentions d'images et responsabilités sur les contenus.
- [ ] Démonstration, publication et documentation d'installation.

## Audit du 18 novembre 2026

### Lancement local

Depuis la racine, exécuter `node serve-legacy.mjs`, puis ouvrir
`http://127.0.0.1:4173/`. Arrêter avec Ctrl+C. Dans PowerShell, le port peut être
choisi avec `$env:PORT = '4174'` avant le lancement.

Le serveur Node.js utilise les modules intégrés. Il sert le HTML d'origine et
associe ses chemins historiques de fond d'écran et de favicon aux fichiers de
`public/assets/`. Le prototype associe HTML, CSS et JavaScript intégrés, Canvas,
un moteur XP historique (`XPOriginal`), un registre (`XP_DATA`), un moteur de
scénario et un pont de synchronisation (`XPV1Bridge`, `XP2009Vintage`).

### Inventaire et vérifications

| Périmètre | Résultat |
| --- | --- |
| Serveur | Route racine en 302, HTML ouvert sous Edge, fond d'écran JPEG et favicon PNG en 200. |
| Système | Session invité, Pix, Démarrer, réduction et réactivation depuis la barre des tâches testés. Déplacement, redimensionnement, agrandissement, fermeture et reprise de session restent à couvrir en test. Le code inclut aussi une option de rendu CRT. |
| IE7 / Wikipédia | Portail, article Années 2000, précédent/suivant et retour à l'accueil testés. Favoris, recherche, barre d'adresse et onglets présents dans le code. |
| DaFont | Catalogue, spécimens, fiches et installation simulée de Techno 2000 présents dans le code. |
| Photoshop CS2 | Calques, grille et manipulation présents dans le code. Export Canvas JPEG et passage à DeviantArt testés depuis le jalon Photoshop. |
| DeviantArt | Galerie, fiches, favoris, commentaires, publication locale de l'export et lien vers eBay présents dans le moteur narratif. |
| eBay | Annonces et vues d'objets, fiche iMac G4, étape de musée simulée et lien de localisation présents dans le moteur narratif. |
| Google Earth | Globe Canvas peint (756 × 540 au test), sélection MoMA et fiche visibles sous Edge. Le code prévoit recherche, déplacement, zoom, repères et liaison vers le lecteur. |
| Windows Media Player | Bibliothèque guidée de six fiches. Le bouton Lecture ouvre une boîte d'information pour le premier exemple. Le lecteur historique prévoit aussi l'ouverture d'un fichier audio local. |
| Narration | Pix, mission, notes, restauration guidée, exploration libre et écran de bilan sont présents. Le raccourci de présentation a parcouru les sept étapes puis le bilan. Les conditions de déblocage restent à vérifier de bout en bout en jouant le parcours normalement. |

Reproduction des essais Edge avec un profil neuf à 1440 × 1000 : cliquer
sur « Session Invité », ouvrir Démarrer, puis IE7. Ouvrir Années 2000, utiliser
Précédente, Suivante et Accueil, réduire la fenêtre et cliquer sur son bouton de
barre des tâches. Ouvrir Google Earth et sélectionner MoMA. En test automatisé,
les points d'entrée `XPOriginal.openApp`, `earthGotoId` et `browser.navigate`
ont servi à ouvrir les vues. Utiliser Alt+P pour reproduire l'enchaînement de
présentation. Depuis Photoshop en mode guidé, déclencher l'export pour vérifier
l'arrivée sur DeviantArt. Les essais de ces parcours n'ont signalé ni exception
JavaScript ni réponse HTTP d'erreur. Captures comparatives à constituer.

### Ressources et écarts

- **Graphisme.** 289 PNG dans le kit d'icônes et un JPEG de fond d'écran dans
  `public/assets/`. Le HTML intègre aussi des icônes, un fond, une texture de
  globe et des illustrations de démonstration en URI de données. Aucun fichier
  dans `public/assets/images/`. Captures historiques, médias finaux, crédits et
  visuels des groupes restent à réunir.
- **Connexion.** L'écran actif demande un nom, avec un bouton Invité. Il diffère
  de la sélection visuelle des profils et des zones extinction et crédits prévues.
- **Ressources dormantes.** Le moteur secondaire référence `assets/world-map.jpg`
  et `assets/bliss-fallback.svg`, absents du dépôt. Le globe historique testé
  utilise sa propre texture embarquée. Prévoir le contrôle de ces chemins avant
  toute réactivation des vues secondaires.
- **État et synchronisation.** Deux moteurs pilotent la navigation et les fenêtres.
  Le pont rafraîchit certains contenus et choisit des vues selon le mode, notamment
  pour DeviantArt, eBay et le lecteur. Tester les bascules et les visites hors ordre.
  La sauvegarde locale inclut progression, export, favoris et commentaires.
  Le code de reset efface la clé de session. Vérifier que les commentaires
  préremplis restent présents et que les contributions disparaissent après reset.
- **Contenu.** Les spécimens, PSD, visuels et médias sont en partie provisoires.
  Vérifier en particulier la relation iMac G4–MoMA avant d'en faire une passerelle
  documentaire. Les fiches architecture sont à enrichir en texte et en images.
- **Sources du cours.** Deux PDF disponibles et lus. Le sujet écrit annonce le
  11 décembre 2026, la présentation situe l'oral au 15 janvier 2027 avec une date
  susceptible de changer. Le nombre d'époques annoncé diffère aussi (six contre
  douze). L'index `docs/README.md` et le troisième brief attendu ne sont pas
  présents dans le dossier audité. Le sujet écrit demande un dossier de
  présentation et un oral de dix minutes. Confirmer la place de la démo web dans
  le rendu, puis couvrir les six disciplines, l'histoire obligatoire, les sources
  et les crédits. Le prototype propose Photoshop pour le graphisme.

### Architecture proposée, à valider

1. Garder `legacy/` comme référence exécutable. Constituer des captures et une
   checklist par mode. Rejouer en priorité connexion, fenêtres, navigation IE7,
   sélection des lieux, passage d'une étape à l'autre et réinitialisation.
2. Dans une version de travail distincte, extraire d'abord les données de
   `XP_DATA` en conservant leurs identifiants. Prévoir sources, crédits, visuels,
   statuts et relations éditoriales justifiées. Conserver les URLs de ressources.
3. Réutiliser le gestionnaire de fenêtres historique comme point d'entrée unique.
   Isoler progressivement le système, les adaptateurs d'applications, l'état de
   session et les événements de parcours. Versionner la sauvegarde si sa
   structure change et vérifier sa lecture avec une session existante.
4. Valider avec le groupe le statut de « Dernière sauvegarde — 2009 », le rôle de
   Pix, les transitions, le caractère facultatif des jalons et le comportement de
   la fin et du reset. Garder l'exploration réversible et vérifier le retour vers
   la vue d'origine lors des passerelles.
5. Intégrer les contenus sourcés par application, en commençant par Histoire et
   Typographie. Rejouer les parcours après chaque lot et comparer les vues
   aux références. Réexaminer l'outillage une fois le socle stabilisé.

> Ne pas marquer les tâches terminées sur simple lecture du cahier des charges. Le statut ✅ requiert une vérification effective.
