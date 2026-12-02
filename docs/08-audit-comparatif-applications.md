# Audit comparatif des applications V1

**2 décembre 2026.** Les propositions ci-dessous sont à arbitrer. Les validations V1 déjà consignées continuent de s’appliquer.

Comparaison des 45 références historiques et de dix vues de la V1 capturées sous Chrome à 1 280 × 850. La revue a ouvert les applications depuis le bureau, parcouru les sites dans IE7 et ouvert une fiche eBay, Google Earth et Windows Media Player. Elle s’appuie aussi sur le code pour inventorier les commandes et les limites. Aucun décodage de média réel ni parcours complet sur petit écran n’a été testé. [Index des images](references/README.md)

## Ordre de travail proposé

| Lot | Chantier | Résultat attendu |
| --- | --- | --- |
| 1 | DeviantArt | Galerie lisible sur toute la largeur, fiche et commentaires organisés, revue V1. |
| 2 | Photoshop CS2, puis Windows Media Player | Espaces de travail immédiatement reconnaissables. Les outils déjà fonctionnels restent utilisables. |
| 3 | eBay et Google Earth | Catalogue et annonces plus lisibles, accès aux commandes du globe et aux lieux plus explicite. |
| 4 | IE7, Wikipédia et DaFont | Ajustements ciblés de densité, de navigation et de présentation des contenus. |

### DeviantArt

- **Constat.** La V1 a déjà une palette verte, des catégories, des favoris et des commentaires de session. À 1 280 px, une ancienne règle `.da-body { display:flex }` place titre, filtre et galerie sur la même ligne. La grille s’écrase à droite et laisse une grande zone vide. Les captures de 2006 à 2009 montrent une galerie centrale dense sous un bandeau horizontal. Le profil de 2008 sépare l’identité, la galerie et le journal. La fiche de 2008 sépare l’œuvre, ses métadonnées et les commentaires.
- **Premier chantier.** Corriger la collision CSS. Mettre la grille au premier plan, avec catégorie active, vignettes régulières et titres courts sous les images. Dans la fiche, placer l’œuvre au centre, puis son analyse et les réactions. Donner un emplacement distinct à l’auteur, à la date, au type d’œuvre et aux crédits lorsque les données sont disponibles.
- **Fonctions proposées.** Une consultation des favoris et un lien de retour qui conserve le filtre et la position. Préserver les commentaires fictifs et la remise à zéro des contributions en fin de session. Une page de profil complète reste secondaire.
- **Recette.** À 1 280 px, plusieurs vignettes sont visibles par ligne. Le passage galerie → fiche → galerie conserve le contexte. Un commentaire réapparaît après réouverture d’IE7, puis disparaît après réinitialisation de la session.

[Accueils, profil et fiche de 2008](references/deviantart/README.md)

### Photoshop CS2

- **Constat.** La V1 affiche la toile et les calques, mais la barre supérieure rassemble toutes les actions sous forme de formulaire. La référence XP distingue menu, options de l’outil, palette verticale à gauche, toile grise et panneaux compacts à droite. Le détail de 2005 montre l’œil de visibilité et la miniature de calque.
- **Premier chantier.** Organiser l’écran autour de la toile. Donner une rangée propre aux documents, séparer l’outil Déplacement et ses réglages des commandes de fichier, puis compacter le panneau Calques avec une ligne active, un œil et une miniature par calque.
- **Fonctions proposées.** Prioriser le zoom et un petit navigateur d’image, puis l’annulation du dernier déplacement. L’objet dynamique, la déformation, le point de fuite et la netteté servent à lire le vocabulaire graphique des dialogues. Leur implémentation dépend de l’étude de graphisme choisie.
- **Recette.** Déplacer et masquer un calque à la souris et au clavier, changer de document, revenir et retrouver ses réglages, puis exporter le JPEG sans quadrillage.

[Espace de travail XP et vues détaillées CS2](references/photoshop-cs2/README.md)

### Windows Media Player

- **Constat.** La V1 montre un lecteur sombre et une médiathèque côte à côte. WMP 11 sous XP organise surtout l’écran par modes dans une barre haute sombre. La lecture prend le centre, la bibliothèque combine navigation, liste ou pochettes, et les commandes restent dans une barre basse commune.
- **Premier chantier.** Donner des modes **Lecture en cours** et **Médiathèque** clairement identifiables, avec une commande de lecture centrale, une durée et un volume en bas. Dans la médiathèque, proposer choix du média à gauche et liste renseignée au centre. Réserver un espace aux fiches ou à une liste de lecture selon la vue.
- **Fonctions proposées.** Rechercher par titre ou auteur, gérer une petite file de fichiers locaux, puis ajouter Précédent et Suivant si cette file est retenue. Les vues Extraction, Gravure et Synchronisation renseignent la structure de WMP 11. Leur intérêt pédagogique reste à arbitrer avant d’ajouter des commandes.
- **Recette.** Lire un fichier audio et un fichier vidéo réels. Ouvrir puis refermer une fiche et retrouver la position du média, ainsi que l’état lecture ou pause.

[Lecture, bibliothèque et modes WMP 11](references/windows-media-player/README.md)

### eBay

- **Constat.** La V1 a déjà recherche, filtre, vignettes, prix fictifs et carrousel. Les références montrent un bandeau de recherche plus affirmé, un rail de catégories et des résultats en rangées denses. En fiche, le visuel, le prix et les informations du lot s’identifient immédiatement. La galerie longue de 2005 montre les différentes photos dans la description.
- **Premier chantier.** Rendre le catalogue plus tabulaire, avec catégories visibles, colonnes et filets. Dans la fiche, agrandir le visuel, rapprocher les métadonnées et le prix fictif, puis distinguer le bloc d’annonce de l’analyse éditoriale.
- **Fonctions proposées.** Ajouter des miniatures cliquables sous le carrousel, puis un tri par année ou catégorie. Garder la recherche et le filtre au retour. Compléter les vues d’objets par des images documentées quand les groupes les fournissent.
- **Recette.** Filtrer, choisir un objet, atteindre directement une image, puis revenir aux mêmes résultats. Les prix fictifs restent identifiables.

[Catégories, résultats et fiches eBay](references/ebay/README.md)

### Google Earth

- **Constat.** La V1 possède déjà le globe, la recherche, les lieux, les calques, le trajet animé et la fiche agrandissable. La fiche compacte recouvre une partie importante de la carte. Les références de la série 4 distinguent bien la scène, le panneau Recherche/Lieux/Calques et les commandes regroupées en haut à droite. La référence du lancement de 2007 est sous Mac OS X et renseigne surtout l’organisation.
- **Premier chantier.** Renforcer la hiérarchie du panneau, garder les commandes cartographiques dans un ensemble compact et prévoir un repère sélectionné bien visible avec une fiche courte. Conserver **Pleine fiche** pour les recherches longues et la galerie.
- **Fonctions proposées.** Rendre utiles les commandes du globe, notamment recentrage vers le nord et zoom à portée de souris et de clavier. Étudier une vue rapprochée ou inclinée après validation du moteur et des contenus cartographiques. Les images du guide documentent ces modes. Les photos et vues au sol dépendent des ressources du groupe.
- **Recette.** Ouvrir le même lieu depuis la recherche, la liste et le globe. Le centrage reste lisible et le passage en pleine fiche puis le retour préservent l’état de la carte.

[Série Google Earth 4, fenêtre et navigation](references/google-earth/README.md)

### Internet Explorer 7

- **Constat.** La V1 reprend déjà les boutons arrondis, l’adresse, la recherche, la barre de commandes et le zoom. L’accueil reste une courte liste de liens, et l’onglet affiche le document courant. Les captures de 2006 montrent mieux la séparation des rangées, le volet latéral d’historique, les menus et l’aperçu rapide des onglets. La bêta sert à comparer les états, la vue finale à vérifier la silhouette.
- **Premier chantier.** Resserrer les espacements et améliorer la distinction des rangées d’adresse, d’onglets et de commandes. Donner à l’accueil une structure de portail simple et cohérente avec l’interface d’époque.
- **Fonctions proposées.** Exposer l’historique local dans un volet. Des onglets réellement indépendants et leur aperçu ne deviennent prioritaires que si le parcours demande plusieurs sites en parallèle. RSS et filtre antihameçonnage restent des références d’interface.
- **Recette.** Ouvrir chaque site depuis l’accueil, revenir par Précédente/Suivante et Accueil, rechercher et zoomer sans perdre le document.

[IE7 bêta 3 et vue de la sortie finale](references/internet-explorer-7/README.md)

### Wikipédia

- **Constat.** La V1 est proche de l’article MonoBook par son fond clair, la colonne latérale, les onglets, le sommaire et l’infobox. L’infobox utilise encore l’icône IE. Les accueils 2004–2007 donnent des repères pour un éventuel portail, tandis que l’article de 2007 constitue la référence directe pour la page actuelle.
- **Premier chantier.** Affiner les filets, les proportions des onglets et la densité de la boîte de navigation. Remplacer l’icône du navigateur dans l’infobox par une illustration éditorialement pertinente. Préserver la place des textes, des légendes et des citations.
- **Fonctions proposées.** Donner un retour clair du sommaire après un saut et faciliter le passage entre citations et références. Envisager un portail seulement si plusieurs articles sont ajoutés. Les onglets d’édition, d’historique et de discussion demanderaient un rôle pédagogique identifié.
- **Recette.** Suivre le sommaire, consulter une source puis retrouver le passage lu à 100 % et avec le zoom augmenté.

[Portails historiques et article MonoBook de 2007](references/wikipedia/README.md)

### DaFont

- **Constat.** La V1 a déjà les principaux repères de 2001, à savoir le bandeau noir, les thèmes à gauche et les cartouches bleus. Les captures Tech montrent une grille plus dense, une catégorie active explicite et des aperçus très larges. La page de 2004 éclaire la présentation en liste et la place du téléchargement. Elle introduit une palette différente de la direction bleue retenue.
- **Premier chantier.** Affiner les proportions de la colonne de thèmes, des cartouches et des prévisualisations. Rendre la catégorie active et le choix **Grille / Liste** immédiatement visibles. Dans la fiche, réunir spécimen, métadonnées et téléchargement avant l’analyse et la galerie.
- **Fonctions proposées.** Un réglage de taille du texte d’essai, puis des filtres plus fins une fois la sélection du groupe connue. Conserver les conditions d’obtention et l’identification de la police réellement utilisée dans chaque aperçu.
- **Recette.** Saisir un texte d’essai, changer de thème et d’affichage, ouvrir une fiche puis revenir en gardant la saisie. Vérifier la lisibilité des spécimens longs et le téléchargement de VT323.

[Archives DaFont 2001–2004](references/dafont/README.md)

## Contrôles communs au prochain lot

Rejouer les parcours clavier et vérifier le focus visible, le retour aux listes et les états vides. Comparer à 1 280 × 850 et dans une petite fenêtre. Préserver la lisibilité des recherches longues, les légendes, le mouvement réduit et les commandes réellement disponibles.
