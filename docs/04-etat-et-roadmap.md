# 04 — État réel, vérifications et roadmap

### Installation des skills locaux — 17 décembre 2026

Cinq skills présents dans `.agents/skills` : explain-interface, build-design,
better-accessibility, rewind-experience et rewind-browser-check. Validation
structurelle réussie pour chacun avec le script `quick_validate.py` du skill
système skill-creator et PyYAML installé dans un dossier temporaire, hors des
dépendances applicatives. Les ressources des trois skills importés et leur
licence MIT sont conservées. Cette validation ne constitue pas un essai de
leurs comportements sur un chantier réel.

Le fichier `.codex/config.toml` est syntaxiquement valide et configure
l'exclusion locale de design-taste-frontend et image-to-code. Leur disparition
du catalogue après rechargement reste à vérifier. Aucun plugin installé ou
supprimé, aucun fichier applicatif modifié. Voir [l'inventaire](../.agents/OUTILS.md).

### Analyse pour le choix des outils — 17 décembre 2026

Inspection du dépôt au commit `692dfa3`, de la documentation de conception,
des modules de session et de fenêtres, et de la planche comparative
Google Earth / Photoshop du 3 décembre. La V1 utilise des modules JavaScript
natifs et un serveur Node local. Les données de plusieurs applications sont
déjà séparées de leur interface. La planche est une référence historique,
pas une capture du rendu actuel.

Vérification reproductible : `node --test v1/desktop/windows.test.mjs` :
**3 tests réussis sur 3** (focus, réduction et libération des ressources).
Ces tests ne valident pas les parcours navigateur, le rendu des applications
ni les exports Photoshop. Aucun nouveau contrôle interactif effectué lors
de cette analyse. Les PDF des briefs n'ont pas pu être réextraits dans
l'environnement Python disponible (module `pypdf` absent).

Pistes **PROPOSÉES**, sans installation ni décision de conception : renforcer
les parcours de non-régression dans le navigateur, formaliser la comparaison
aux captures historiques et préparer un protocole de test de découverte
culturelle. Les recommandations de plugins et skills ne changent ni la stack,
ni les arbitrages narratifs, ni le retrait de DeviantArt validé le 11 décembre.

### Démarrage local — 11 décembre 2026

La branche `main` locale correspond à `main` sur GitHub (`b6e01b4`).
Après lancement avec `node v1/serve.mjs`, une requête GET via `curl`
sur `http://127.0.0.1:4174/` a renvoyé HTTP 200.

## V1 — Socle de session

### Toile Photoshop aux dimensions des visuels — 11 décembre 2026

Chaque toile contient uniquement le visuel principal. Ses dimensions sont
lues au chargement du JPEG et servent aussi à l’export. La grille reste une
aide d’affichage. `sips` confirme les cinq tailles des fichiers, de 430 × 646
à 676 × 507 px. Les modules et la feuille de style Photoshop répondent en
HTTP 200 avec leur contenu local, et les trois tests de fenêtres passent.
Le rendu interactif et les fichiers exportés restent à vérifier dans Chrome.

### Études de graphisme dans Photoshop CS2 — 11 décembre 2026

Les diapositives 30 à 40 du chapitre Graphisme fournissent les cinq études,
leurs analyses, leurs crédits et leurs quinze visuels. Firefox 0.8 s’ouvre
par défaut. Les notes donnent accès aux deux détails légendés par étude.
Le visuel principal est un calque aplati intégré à une composition Rewind XP.

Après relance de `node v1/serve.mjs`, les quinze JPEG, les modules Photoshop,
la page de session et le bureau répondent en HTTP 200. Les trois tests Node
du gestionnaire de fenêtres passent. Le contrôle interactif du rendu, des
calques et des téléchargements reste à faire dans le navigateur.

[Chapitre Graphisme du groupe](https://www.figma.com/slides/pjvv2S8lnBPgXyRvkfRoib?node-id=18-2851)

### Retrait de DeviantArt — 11 décembre 2026

La galerie et ses ressources ont été retirées de la V1. IE7 propose
Wikipédia, DaFont et eBay. Dans Photoshop, les deux commandes d’export
déclenchent un téléchargement JPEG local. Les entrées plus anciennes
décrivent les versions antérieures.

Après relance de `node v1/serve.mjs`, les requêtes GET vers `/`, `/desktop/`
et les modules IE7, Photoshop, Google Earth et Windows Media Player répondent
en HTTP 200. Les anciennes routes des modules, du logo et des images DeviantArt
testées répondent en HTTP 404. Les trois tests de `node --test
v1/desktop/windows.test.mjs` passent. La vérification interactive dans un
navigateur reste à faire.

### Accueil eBay d’après la capture fournie — 4 décembre 2026

La capture présente une page blanche centrée, un logo multicolore, des
onglets compacts et une recherche jaune sous la navigation. La colonne
gauche est un répertoire de liens bleus soulignés. Les sélections associent
petites photos et aplats colorés, les annonces en vedette ont un titre
encadré de vert et un texte à empattements. Un bloc bleu nuit puis un
pied de page à filet jaune ferment la page.

La V1 applique ce vocabulaire aux dix objets du catalogue. La recherche
utilise le jaune `#FFCE24`, les liens le bleu `#1829B7` et le bandeau
d’accueil le bleu nuit `#152487`. Arial reste la police principale,
avec Georgia pour la liste « À voir aussi ». La colonne rejoint le pied
de page. Celui-ci regroupe deux rangées de navigation, la date de mise à
jour et les mentions de l’archive. Global Sites
présente douze destinations régionales simulées dans la colonne. Les
blocs de la colonne ont un coin supérieur droit arrondi. Le répertoire est
blanc et présente les catégories sous forme de liens serrés, dont des
rubriques sans annonce dans l’archive.

La navigation comprend quatre liens rapides et six boutons sur deux
lignes. La rangée de boutons remplit la largeur, avec des largeurs
proportionnées aux libellés. Browse, Site Map et Search rejoignent les
annonces, catégories et la recherche. Smart Search déplie le filtre de
catégorie sous la recherche. Le bandeau Welcome New Users et Live Help
ouvrent de courts panneaux d’aide propres à l’archive. Les entrées de compte et de vente donnent
des informations sur l’archive. Les fiches conservent leurs galeries et
crédits.

Vérifié dans Chrome depuis IE7. Filtrer Téléphonie puis rechercher Nokia,
ouvrir la fiche et manipuler la galerie, les miniatures et l’agrandissement.
Revenir avec Précédente pour retrouver le filtre et la recherche, puis
tester le tri par année. En bas du catalogue, vérifier l’alignement de la
colonne et du pied de page. Choisir France dans Global Sites affiche le
pays choisi et conserve les annonces locales. Contrôles de disposition à
1 280, 700, 390 et 320 px.

### Catalogue DaFont d’après la capture de la rubrique Tech — 4 décembre 2026

La capture montre le logo et un bandeau noir, une colonne des thèmes
à gauche, quatre colonnes de spécimens bleus sur fond blanc, puis une
pagination et un index des thèmes. Rewind XP reprend le logo déjà livré
et cette organisation avec six études sur une page. Chaque cartouche
associe un spécimen rectangulaire à un onglet biseauté portant uniquement
le titre de la police. Le filtre Tech réunit Techno, Pixel et Science-fiction.
La colonne et l’index se synchronisent. Le logo affleure le bord supérieur
gauche. Sous lui, l’onglet Thèmes chevauche le bandeau noir sans texte.
La colonne utilise la police VT323 et des boutons bleus en relief. La
section Partenaires utilise les logos cliquables de Wikipédia et DeviantArt,
qui ouvrent leurs pages Rewind XP. Les titres de la colonne sont en bleu
foncé et la colonne rejoint le bas du catalogue. En fenêtre étroite,
elle reste à gauche, avec les thèmes en colonne. L’onglet Thèmes se
termine par un pli en biais et le filet sous Partenaires suit la même
diagonale jusqu’au bord de la colonne. Les biseaux utilisent la même
diagonale à 45° et les éléments partagent le même bord droit.
Les libellés de la colonne et de l’index inférieur sont plus compacts.
Les filtres de l’index sont encadrés de crochets. Le bleu électrique des
spécimens (`#1B68FF`) contraste avec le bleu foncé de la colonne et des
cartouches (`#0000A0`). Le bandeau supérieur utilise `#000000`. La barre
d’essai affiche directement le champ, le bouton Effacer et les réglages.

Vérifié dans Chrome depuis l’accueil d’IE7. Filtrer par Tech dans la
colonne puis par Pixel dans l’index. Saisir un texte d’essai, passer à
32 px et à la vue Liste. Ouvrir la fiche Pixel 8bit, identifier le lien
de téléchargement de VT323 et les deux exemples, puis revenir avec
Précédente. Le filtre, la vue et le texte sont conservés. Le bouton Effacer
rétablit le spécimen. Vérification avec un texte long à 42 px. Chaque
cartouche garde sa hauteur et le spécimen débordant se termine par une
ellipse. La taille par défaut du titre et du spécimen s’adapte à la largeur
du cartouche. Contrôles de disposition à 1 280, 700, 390 et 320 px.

### Atelier graphique d’après la capture Photoshop — 4 décembre 2026

Sur la capture de 1 336 × 1 016 px, la zone de travail commence vers
y = 134 px. La palette d’outils fait environ 80 px de large et la colonne
de droite 260 px. Le document carré fait environ 650 px de large et laisse
une bande grise visible avant le Navigateur, Couleur, Historique et Calques.
Les deux rangées supérieures séparent les menus des options.

La V1 reprend le dégradé et le bleu de bordure des fenêtres XP pour
la fenêtre intérieure et les palettes. La colonne d’outils occupe toute
la hauteur à gauche, avec un outil par rangée. Les sept fichiers
pédagogiques sont accessibles dans la rangée au-dessus du plan de travail,
qui prend l’espace disponible au centre. Les palettes ont des dimensions
fixes et un défilement interne. En fenêtre étroite, elles passent sous le
plan de travail et la rangée de fichiers reste défilable.
La palette Couleur donne les valeurs RVB du pixel cliqué avec la Pipette.
Au clavier, Entrée relève le pixel central. Le Navigateur concentre
l’aperçu et le zoom. L’en-tête du document affiche le fichier, le zoom et
le calque sélectionné.

Vérifié dans Chrome depuis le raccourci Photoshop du bureau V1. Ouvrir
« Document graphique 01 », masquer puis réafficher « Formes principales »,
régler son opacité à 35 %, réordonner le calque et le déplacer sur la toile.
Passer au document suivant puis revenir pour constater que l’opacité reste
propre à chaque fichier. Vérifications supplémentaires sur le prélèvement
RVB, le zoom, les notes, l’annulation et le rétablissement du déplacement
et la préparation de l’export Web. Disposition contrôlée à 1 280, 700 et
390 px. Vérification du défilement indépendant en répétant la bascule de
visibilité d’un calque jusqu’à remplir l’Historique. Les trois tests du
gestionnaire de fenêtres passent.

### Photoshop, affiches et outils de calques — 4 décembre 2026

Photoshop ouvre l’étude de l’affiche *Elephants Dream* (2006). L’affiche
de *Big Buck Bunny* (2008) et les cinq documents précédents restent dans
les onglets. Les affiches sont des images aplaties créditées. Le fond,
le titre et les repères sont des calques de la planche réalisée pour
Rewind XP. Les notes donnent la source, la licence et une observation
sur chaque composition. Les crédits et la licence figurent dans les JPEG
dérivés quand l’affiche est visible.

Les palettes Navigateur, Historique et Calques associent miniatures
réelles, opacité, visibilité, verrouillage et ordre des calques.
Annuler et Rétablir traitent les déplacements, l’opacité, la visibilité
et l’ordre par document. Les outils Main et Loupe fonctionnent sur la
toile et le Navigateur peut la recentrer. La palette miniPaint a servi
à comparer la sélection et le réordonnancement. La V1 utilise ses
propres commandes et son moteur Canvas.

Vérifié dans Chrome à 1 280, 700 et 390 px. Les essais couvrent les deux
affiches, les crédits, l’indépendance des historiques, le verrouillage,
l’opacité, le réordonnancement, la visibilité, l’annulation et le
rétablissement, la Main, la Loupe, le Navigateur et la publication d’un
JPEG dans DeviantArt. Les trois tests du gestionnaire de fenêtres passent.
[Palette miniPaint](https://github.com/viliusle/miniPaint/blob/master/src/js/core/gui/gui-layers.js) ·
[Affiche Elephants Dream](https://commons.wikimedia.org/wiki/File:ElephantsDreamPoster.jpg) ·
[Affiche Big Buck Bunny](https://commons.wikimedia.org/wiki/File:Big_buck_bunny_poster_big.jpg)

### Galerie DeviantArt de la V1 — 4 décembre 2026

Le bandeau de recherche, les rangées de vignettes sur fond vert gris,
la colonne « Ma galerie » et l’organisation des fiches s’appuient sur
les captures de 2006 à 2008. Le catalogue contient quinze entrées.
Huit photographies et images photographiques d’époque et un photogramme
3D rejoignent les six études Rewind XP dans des collections distinctes.
Les nouvelles fiches indiquent auteur, date, analyse visuelle, source et
licence. Chaque image dispose d’une miniature locale distincte du JPEG
agrandissable et téléchargeable.

La recherche combine titre, auteur et thème avec la catégorie et le
filtre de favoris. Les liens entre fiches suivent la sélection visible.
Le retour préserve les filtres. Commentaires et favoris restent communs
aux onglets pendant une session. La publication Photoshop continue
d’apparaître dans « Ma galerie ».

Sous Chrome, le catalogue compte quinze entrées et les dix-huit routes
d’image répondent en JPEG. Vérifications interactives sur la recherche,
les collections, la navigation entre fiches, l’agrandissement et les
crédits, les favoris, les commentaires, la nouvelle session et le JPEG
Photoshop. Galerie inspectée à 1 280, 700 et 390 px. Les parcours IE7
et Wikipédia et les trois tests de fenêtres passent.
[Références DeviantArt](references/deviantart/README.md)

### Navigation, file de lecture et documents illustrés — 4 décembre 2026

La barre d’adresse IE7 accepte les URL des archives locales et les domaines
reconnus des quatre sites. Chaque destination entre dans l’historique de
l’onglet. Une adresse inconnue laisse la page courante en place.
L’article « Années 2000 » réutilise la photographie de l’iPhone déjà
créditée dans eBay. Le même agrandissement est accessible pour les
spécimens DaFont et les études DeviantArt. Les flèches changent la vue
et déplacent la sélection dans la galerie eBay.

Windows Media Player accepte une sélection multiple de fichiers locaux.
Les commandes Précédent et Suivant, la sélection dans la file et le
passage automatique au fichier suivant sont disponibles. La médiathèque
reste indépendante de la lecture. Chaque fiche présente une photo
documentaire et indique sa date, son auteur, sa source et sa licence.
Les six JPEG locaux, redimensionnés à 960 px maximum, totalisent moins de
1 Mo. Les archives conservent les compositions pédagogiques de DaFont
et les études originales de Photoshop et DeviantArt. Les œuvres du groupe
restent à valider. Le MAXXI conserve le lien vers ses visuels officiels.

Photoshop permet de régler l’opacité du calque sélectionné. Le changement
est visible sur la toile et dans l’aperçu, et suit le document à l’export.
Le globe accepte les flèches et les touches de zoom. Le vol animé et
l’accès aux cinq fiches existantes sont conservés.

Sous Chrome, ont été vérifiés les adresses reconnues et inconnues,
l’agrandissement et le retour, le parcours Wikipédia, les onglets,
la navigation en galerie, l’opacité par document, la rotation du globe
après chargement de la texture, les six photos et la file de lecture à
deux fichiers. Les essais WAV et WebM et les trois tests de fenêtres
passent. La file a aussi été examinée à 700 × 560.
[Apports des dépôts](08-audit-comparatif-applications.md#apports-des-dépôts-de-référence--4-décembre-2026)

### Parcours de consultation et références complémentaires — 4 décembre 2026

Depuis la connexion V1 dans Chrome, ouvrir IE7 puis l’article
« Années 2000 ». Le saut du sommaire vers YouTube, la recherche IE7,
l’agrandissement de la photo de l’iPod avec son crédit et le retour
du focus après Échap ont été vérifiés.

DaFont permet d’effacer le texte d’essai, eBay agrandit la vue active
avec ses crédits et DeviantArt propose des déplacements entre les
œuvres de la sélection filtrée. Photoshop conserve le zoom et la
visibilité des annotations par document. Les annotations sont des
repères visuels sur les études existantes et sont exclues du JPEG.
Sur le globe local, le survol identifie un repère et un clic lance
le déplacement animé vers la fiche. Les cinq lieux existants restent
disponibles. La médiathèque reprend un bandeau sombre à reflets et
reste consultable sans fichier audio ou vidéo.

Vérifié dans Chrome avec un filtre Photographie, une image eBay
sélectionnée par miniature, deux documents Photoshop, un clic réel
sur le Gherkin et une fiche de la médiathèque sans média. Les essais
d’onglets, de lecture WAV/WebM et les trois tests de fenêtres passent.

Références consultées pour ces ajustements : [MonoBook](https://github.com/wikimedia/mediawiki-skins-MonoBook),
[DaFont 2004](https://www.webdesignmuseum.org/all-websites/dafont-in-2004),
[eBay 2005](https://www.webdesignmuseum.org/all-websites/ebay-in-2005),
[DeviantArt 2006](https://www.webdesignmuseum.org/all-websites/deviantart-in-2006),
[miniPaint](https://github.com/viliusle/miniPaint), [Globe.GL](https://github.com/vasturiano/globe.gl)
et [WMPotify](https://github.com/Ingan121/WMPotify#screenshots).
La V1 réutilise ses gestionnaires de fenêtres, de navigation et de lecture.
Aucun code ni visuel de ces références n’a été importé.

### Onglets d’Internet Explorer 7 — 4 décembre 2026

Depuis le bureau, ouvrir IE7, visiter Wikipédia, puis cliquer sur **+**
et ouvrir eBay. Dans Chrome, le retour à Wikipédia conserve la recherche,
le zoom et le défilement. Les historiques et les filtres sont indépendants.
Le Ctrl-clic ouvre un lien dans un nouvel onglet. Les favoris et
commentaires DeviantArt se retrouvent dans un second onglet. La fermeture
d’un onglet d’arrière-plan conserve l’onglet actif. À 700 × 560, le bouton
**+** reste accessible avec onze onglets et les flèches du clavier
permettent de changer d’onglet depuis la barre.

### Modifications issues de l’audit — 4 décembre 2026

La médiathèque associe catégories, vignettes typographiques et fiche
latérale sur grand écran. La fiche prend la place du catalogue en fenêtre
étroite. Dans DeviantArt, les œuvres précèdent la publication Photoshop,
dont l’action apparaît lorsqu’un JPEG est prêt. L’origine Rewind XP des
études est indiquée. La date et l’auteur des futures œuvres restent à
renseigner avec la sélection du groupe.

Photoshop sépare le titre des formes et permet d’annuler les déplacements
par document depuis Édition ou Ctrl+Z (Cmd+Z sur Mac). Le document pilote
historique reste à choisir. DaFont affiche des cartouches plus larges,
sur trois colonnes en fenêtre standard et deux à 700 px. Wikipédia utilise
une photo créditée de l’iPod original. Google Earth réserve l’analyse à la
pleine fiche. eBay place le prix et l’année avant la galerie en fenêtre
étroite. Les rangées d’IE7 sont resserrées.

Sous Chrome, les huit interfaces ont été capturées à 1 280 × 850 et
700 × 560. La recette couvre les destinations et l’historique IE7,
la recherche dans Wikipédia, le filtre et le texte d’essai DaFont,
le tri et la galerie eBay, la fiche et le recentrage Google Earth,
l’annulation Photoshop par document et la publication dans DeviantArt.
Un WAV et un WebM synthétiques ont servi à vérifier le décodage, la
lecture, la pause, le volume, l’arrêt et la position après consultation
d’une fiche. Les trois tests du gestionnaire de fenêtres passent.

### Revue visuelle des applications — 3 décembre 2026

Les huit interfaces ont été ouvertes sous Chrome à 1 280 × 850 et
700 × 560, depuis le bureau ou le portail IE7. Les écarts encore visibles
et les planches de comparaison figurent dans
[l’audit comparatif](08-audit-comparatif-applications.md#comparaison-de-la-v1-actuelle--3-décembre-2026).
La grille DeviantArt, les rangées d’annonces eBay et les panneaux Photoshop
ont été observés dans la version actuelle. La revue porte sur le rendu
des écrans et ne rejoue pas l’ensemble des interactions.

### Photographies des lieux Google Earth — 3 décembre 2026

Le carrousel ouvre sur une photographie pour le Walt Disney Concert Hall,
le Gherkin, le Stade national de Pékin et le MoMA. Le stade dispose aussi
d’un détail de sa structure. Les cinq JPEG sont servis localement. Chaque
légende indique l’auteur, la source et la licence. La fiche du MAXXI
affiche l’illustration du prototype et renvoie aux visuels officiels du musée.

Dans Chrome à 1 280 px, ouvrir Google Earth depuis le bureau et sélectionner
les cinq lieux. Les cinq JPEG, les liens de crédit, le passage à la vue du
globe dans le carrousel et le lien du MAXXI ont été vérifiés. Les trois tests
de `node --test v1/desktop/windows.test.mjs` passent.

### Espace de travail Photoshop — 3 décembre 2026

Depuis le bureau V1, ouvrir Photoshop. Le menu Fichier regroupe les exports
et le rétablissement du document. La palette du prototype est reprise avec
Déplacement comme outil actif. Les panneaux Navigateur et Calques sont
resserrés autour de la toile.

Dans Chrome à 1 280 px, le déplacement à la souris et au clavier, le zoom,
la visibilité des calques, la conservation de la composition entre deux
onglets, la génération du JPEG et l’apparition du bouton DeviantArt ont
été vérifiés. À 390 px, les panneaux s’empilent et le menu Fichier reste
accessible. Les trois tests de `node --test v1/desktop/windows.test.mjs` passent.

### Accueil eBay inspiré de 2003–2004

Le bandeau bleu présente trois objets du catalogue. La recherche jaune,
les catégories à gauche et les annonces en lignes reprennent les repères
décrits dans la [comparaison des archives eBay](references/ebay/README.md#comparaison-20032004).
Dans Chrome, à 1 440, 1 024, 768, 390 et 320 px, la recherche, le filtre,
le tri par année, le retour au catalogue et les dix galeries de quatre
images ont été vérifiés. Les trois tests de fenêtres passent.

### Fonctions Photoshop du prototype historique — 2 décembre 2026

La V1 reprend les cinq onglets de documents, le compteur de consultation,
les quatre calques, la manipulation directe sur la toile, les notes de
restauration et les actions du menu Fichier. Le Navigateur affiche un
aperçu de la composition. Le zoom, les déplacements au clavier et les
réglages propres à chaque document restent disponibles. Les modifications
et la consultation des documents sont conservées à la réouverture de la
fenêtre pendant la session du bureau.

La grille d’affichage est un repère de travail exclu du JPEG. Le calque
Grille de construction fait partie de la composition lorsqu’il est activé.
Fichier → Enregistrer pour le Web prépare le JPEG, puis le bouton vers
DeviantArt permet de l’y publier et de le télécharger localement. Les
cinq compositions restent des documents d’étude simulés.

Vérifié dans Chrome à 1 280 px. Le glisser-déposer réel, le déplacement au
clavier, les calques, les notes, le zoom, le rétablissement, le contenu des
JPEG et la publication locale dans DeviantArt passent. À 768 et 390 px,
l’ouverture, le changement de document et les notes sont accessibles.
Depuis l’écran de connexion, le téléchargement produit un JPEG lisible.
La fermeture de session efface les modifications et la publication
locale. L’accès à eBay par le portail IE7 fonctionne après reconnexion.
Les trois tests de fenêtres passent avec `node --test v1/desktop/windows.test.mjs`.

### Galeries d’objets eBay — 2 décembre 2026

Les dix annonces présentent chacune quatre vues. Le premier visuel sert
aussi de vignette dans le catalogue. Le carrousel affiche les légendes
et relie chaque crédit à sa source. Des photographies remplacent les
illustrations du prototype pour l’iPod, le Nokia 7280, la Wii et le XO.
Le Set de Base Pokémon associe des scans de cartes à un visuel du
booster. Le Dyson associe sa photographie de produit à trois documents
sur le rangement, le transport et le vidage. Les licences Creative
Commons et le domaine public sont indiqués lorsqu’ils sont documentés.
Les scans et les autres visuels d’archives sont identifiés par leur
provenance.

Vérifié dans Chrome à 1 440, 1 024, 768 et 390 px sur le serveur V1.
Les dix fiches s’ouvrent depuis le catalogue. Les quarante visuels se
chargent et chaque miniature sélectionne son image, sa légende et
son crédit. Les flèches bouclent aux extrémités du carrousel et le
retour au catalogue fonctionne. Aucun débordement horizontal constaté.

### Extension du catalogue eBay — 2 décembre 2026

Six fiches documentées complètent les quatre fiches du groupe. Le catalogue
ajoute l’iPod original, le Nokia 7280, le Dyson DC11 Télescope, la Nintendo
Wii RVL-001, l’iPhone original et le One Laptop per Child XO. Chaque fiche
cite ses sources et comporte deux vues légendées. L’iPod, le Nokia, la Wii et
le XO utilisent les illustrations schématiques du prototype. Les visuels du
Dyson proviennent de l’APCI et d’une publication de la Design Society.
Les photographies de l’iPhone sont créditées à Pavel Ševela.

Vérification sur le serveur V1, port 4174. Le module produit dix fiches
et leurs vingt images répondent en HTTP 200 avec une signature PNG valide.
Sous Chrome, à 1 440, 1 024, 768 et 390 px, les essais passent pour le filtre
Mobilier, le carrousel de Louis Ghost et le retour au catalogue filtré.
Les trois tests de fenêtres passent avec `node --test v1/desktop/windows.test.mjs`.

### Intégration de la recherche eBay — 2 décembre 2026

Les diapositives 48 à 55 du [dossier du groupe](https://www.figma.com/slides/pjvv2S8lnBPgXyRvkfRoib)
documentent le Set de Base Pokémon, la Nintendo DS NTR-001, le fauteuil
Louis Ghost et l’iMac G4 15 pouces. Ils remplacent les six annonces de
démonstration dans le catalogue actif. Les textes reprennent le contexte,
l’analyse et l’importance des objets. Les fiches ajoutent les dimensions,
les sources et les crédits d’images.

Sept images viennent des diapositives et une de Wikimedia Commons.
La photo de l’iMac avec clavier provient directement du fichier de Maxime
Bober, car le visuel correspondant dans le Figma diffère du fichier source.
Le crédit de la vue frontale de la diapositive 54 reste à confirmer.
Les photos Getty des diapositives ne sont pas incluses. Tous les prix
du catalogue restent fictifs.

Le serveur livre les huit images en HTTP 200. Sous Chrome à 1 440, 1 024,
768 et 390 px, les essais confirment le filtre Mobilier, le carrousel de
Louis Ghost et le retour au catalogue filtré. Les trois tests de fenêtres
passent.

### Refonte eBay — 2 décembre 2026

Le catalogue reprend des repères des références 2000–2005, avec le
logo d’époque, une colonne de catégories et des résultats en liste.
Les fiches distinguent la galerie, le prix fictif et les caractéristiques
de l’objet. Sous Chrome hors écran à 1 440, 1 024, 768 et 390 px, les
essais ont couvert le logo, le filtre Audio, la sélection d’une miniature
et le retour au catalogue filtré, sans débordement horizontal constaté.

### Accueil visuel IE7 — 2 décembre 2026

Le portail Rewind XP affiche un bandeau et quatre liens illustrés vers
Wikipédia, DaFont, eBay et DeviantArt. Les visuels réemploient les icônes
et illustrations du projet. Sous Chrome hors écran à 1 280 × 850, les
quatre aperçus apparaissent sur une rangée et les quatre destinations
s’ouvrent depuis le portail. Les trois tests du gestionnaire de fenêtres
passent.

Les aperçus utilisent ensuite les quatre logos historiques, centrés
dans des bandeaux sobres. Le rendu et les liens ont été revérifiés sous
Chrome à la même résolution. Les versions et les crédits figurent avec
les [références IE7](references/internet-explorer-7/README.md#logos-des-bandeaux-du-portail).

La revue du portail avec `design-taste-frontend` a confirmé le chargement
des logos et l’absence de débordement horizontal sous Chrome à 1 440,
1 024, 768 et 390 px. La grille affiche respectivement quatre, quatre,
deux et une colonne.

### Audit comparatif — 2 décembre 2026

Les huit interfaces ont été comparées à leurs références historiques.
Dix captures de la V1 ont été produites sous Chrome à 1 280 × 850. La
galerie DeviantArt apparaît écrasée à droite à cette taille en raison d’une
règle CSS héritée. Les chantiers proposés et leurs critères de recette
figurent dans l’[audit comparatif des applications](08-audit-comparatif-applications.md).

### Corrections de l’audit — 2 décembre 2026

DeviantArt retrouve une grille multicolonne et permet d’afficher les
favoris. Photoshop sépare la barre de commandes des options, identifie
l’outil actif et ajoute le zoom. Windows Media Player distingue Lecture
en cours et Médiathèque, avec recherche et commandes communes.
eBay ajoute le tri et les miniatures du carrousel. Google Earth regroupe
ses commandes sur la carte et réduit la hauteur de la fiche compacte.
IE7 ajoute un volet d’historique, Wikipédia un retour de chaque référence
au passage cité, et DaFont un réglage de taille des spécimens.

Sous Chrome hors écran à 1 280 × 850, vérifier les huit applications
depuis le bureau ou le portail IE7. Les essais ont couvert la grille et
les favoris, le zoom Photoshop, les modes et la recherche du lecteur,
la lecture et l’arrêt d’un WAV local synthétique, les miniatures et le
tri eBay, la présence des commandes du globe et de la fiche, le retour
depuis une référence Wikipédia, la taille DaFont et le volet historique.
Un redimensionnement à 700 × 560 a vérifié que la fenêtre IE7 tient en
largeur. Les trois tests du gestionnaire de fenêtres passent. Le
décodage vidéo et la revue complète en petite fenêtre restent à faire.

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

### Prise en main — 20 novembre 2026

Le prototype `legacy/Rewind_Xp_Prototype_v1.html` est suivi par Git. La V1
dispose de son propre serveur et son registre relie IE7 à l’accueil local
et à l’article « Années 2000 ». Google Earth reste un raccourci dans la V1.
Les trois tests de `v1/desktop/windows.test.mjs` passent avec le binaire
Node fourni par l’application ChatGPT sur ce poste. Le rendu et la navigation
n’ont pas été rejoués lors de cette prise en main.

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

### 11 décembre 2026 — Menus et options de Photoshop V1

Vérifié dans Chrome en ouvrant Photoshop depuis le bureau local. Les neuf menus
s’ouvrent un à la fois et Échap les ferme. La grille se commande depuis View et
les notes depuis Window, avec retour du focus au menu après fermeture. La
sélection des quatre outils change les options visibles. Les deux sélecteurs
de zoom restent synchronisés, y compris avec le bouton d’agrandissement.
Les trois tests de `node --test v1/desktop/windows.test.mjs` passent.

Après ajout des commandes historiques, les neuf menus ont été revérifiés dans
Chrome depuis le bureau local. Contrôles effectués sur les boutons désactivés,
la grille, le zoom à 100 % et l’ajustement, l’affichage des quatre palettes,
l’annulation et le rétablissement après un changement de visibilité, les notes
et la synchronisation du zoom avec le Navigateur.

La palette d’outils est ancrée au bord gauche du plan de travail. Dans Chrome,
ses bords gauche, haut et bas coïncident avec ceux de la zone de travail, et
les quatre outils restent sélectionnables.

Les palettes de droite se répartissent la hauteur disponible. Vérifié dans
Chrome à 1 440 px en ouvrant Photoshop depuis le bureau et en contrôlant
l’alignement de la première et de la dernière palette avec la colonne.
Les palettes adjacentes se touchent sans espace, avec une seule bordure entre
elles. L’alignement de leurs bords a été vérifié dans Chrome.

Les onglets de Photoshop se touchent sous la barre d’options sur toute la
largeur entre les deux colonnes. À 620 px de largeur de fenêtre, Chrome
affiche les titres longs avec des points de suspension et le dernier onglet
reste accessible en faisant défiler la barre horizontalement.

### 11 décembre 2026 — Reprise de session V1

Vérifié dans Chrome sur le serveur local. Passer le démarrage, actualiser la
connexion, ouvrir Photoshop en invité, choisir une autre étude et actualiser.
Le bureau, Photoshop et l’étude sont restaurés. Ouvrir Google Earth puis IE7,
fermer IE7 et actualiser pour retrouver Google Earth. Le redémarrage depuis
Démarrer rejoue le démarrage et ouvre une nouvelle session. Un arrêt suivi
d’une actualisation préserve l’écran éteint jusqu’à la remise sous tension.
Les trois tests du gestionnaire de fenêtres passent.

> Ne pas marquer les tâches terminées sur simple lecture du cahier des charges. Le statut ✅ requiert une vérification effective.

### 17 décembre 2026 — Lecteur Windows Media 11

V1 locale (port 4174), navigateur intégré : ouvrir le lecteur depuis le bureau.
Comparaison avec les captures ActiveWin de 2006 : onglets violets, navigation
latérale et commandes communes ; six fiches visibles à 882 px de largeur utile.
Musique → recherche « daft » → Discovery → retour et effacement des filtres :
six fiches retrouvées. Deux WAV PCM silencieux de 10 s générés en mémoire :
lecture (temps en progression), muet, arrêt à zéro, sélection de la deuxième
piste et retour à la première. File sous le lecteur à 338 px de largeur de test.
Vidéo et sortie sonore audible non vérifiées. Tests d’état des fenêtres :
`node --test v1/desktop/windows.test.mjs` (3/3).

### 17 décembre 2026 — Deuxième passe WMP 11

Comparaison des cinq vues ActiveWin (lecture, bibliothèque, extraction,
gravure et synchronisation) à la V1 locale dans le navigateur intégré.
À 882 × 593 px : six lignes, catégorie Musique → noter Discovery → Now Playing
(note reprise, analyse à droite), File → vider la file, retour et Media Guide.
WAV PCM de 10 s et MP4 H.264 généré par MediaRecorder à partir d’un canvas
320 × 180 : pause audio à 0,87 s, vidéo visible et images décodées ; à 338 px
le volet passe sous la vidéo sans débordement global. WebM de test refusé par
le démultiplexeur du navigateur, y compris hors lecteur. Son audible et plein
écran non vérifiés. Tests des fenêtres : 3/3. Les notes restent en mémoire
jusqu’à la fermeture. Pas de durée unique attribuée aux séries.

### 17 décembre 2026 — Médias fournis pour le lecteur

Six originaux déplacés vers public/assets/media/audio et video sans réencodage
(SHA-256 identiques avant/après). Nouvelle fiche Amélie, vignette extraite à
0:24. Matrix Reloaded reste documentaire. Les durées de la colonne concernent
les œuvres ; le compteur indique celle du fichier en cours.
V1 sur 4174 : lancer la bande-annonce d’Amélie puis cinq fois Suivant.
Temps en progression et fiche correspondante pour Amélie, Eternal Sunshine,
Lost, The Wire, Discovery et Demon Days. Quatre MP4 décodés et deux MP3 lus ;
positionnement à 1:00 sur Feel Good Inc. et sept vignettes chargées.
Requête Range bytes=100-199 sur Lost : HTTP 206, 100 octets. Tests fenêtres
3/3. Ni écoute intégrale ni vérification des droits de diffusion.

### 17 décembre 2026 — Double-clic dans la médiathèque

Navigateur intégré, port 4174 : six lignes sans Matrix ni bouton de lecture par ligne. Double-clic sur la colonne auteur de Lost (vidéo 1280 px) et sur la vignette Discovery (MP3) : compteur en progression. Clic sur Eternal Sunshine puis volet de détails : fiche correspondante.

### 17 décembre 2026 — Pictogrammes de commandes

Le kit XP contient 289 fichiers mais pas de jeu de transport WMP complet. SVG locaux redessinés, non officiels. Navigateur intégré : lecture de Discovery, contrôle visuel des deux barres de pause et des flèches, clic Pause confirmé par video.paused. IE7 : flèche verte Aller visible et cliquée sur l’accueil. Pistes de recherche, non intégrées : [Windows Icon Archive](https://limehawk.github.io/windows-icon-archive/), [B00merang](https://github.com/B00merang-Artwork/Windows-XP), [WMPotify](https://github.com/Ingan121/WMPotify).

### 17 décembre 2026 — Visuels carrés fournis

Six originaux déplacés sans réencodage (SHA-256 vérifiés). Serveur V1 : AVIF pour The Wire. Navigateur intégré : six images décodées et contrôlées dans le tableau (64 × 64, six lignes visibles sur 442 px), vignettes 120 × 120. Now Playing : Discovery carré au centre, dans la fiche et dans la barre de lecture. Les anciens crédits Commons ne concernent pas ces nouveaux visuels ; leur provenance reste à documenter.

### 18 décembre 2026 — Volet et notation du lecteur Windows Media

Vérifié dans Chrome à 890, 740 et 620 px de largeur de fenêtre. Ouvrir
Media Guide conserve le volet de navigation visible et sa commande permet
toujours de le masquer et de le réafficher. Dans la médiathèque, une note
de 3 sur 5 remplit trois étoiles en gris. Un second clic sur la même note
rétablit les cinq contours.

Le bandeau de lecture occupe toute la largeur intérieure, avec des courbes
latérales autour des commandes. La navigation, la médiathèque et la barre de
progression partagent le même retrait. Dans Chrome, vérifier ces alignements
et l’accès à Lecture et au volume en redimensionnant la fenêtre à 890, 740,
620 et 410 px.
Le tracé du bandeau court désormais d’un bord à l’autre, avec un contour
ouvert qui évite les deux raccords verticaux. Les contrôles d’alignement et
d’accès aux commandes ont été rejoués dans Chrome aux mêmes largeurs.
La durée reste entière quand le titre est tronqué. Vérifié dans Chrome avec
« Harder, Better, Faster, Stronger » et « 0:00 / 3:42 » aux quatre largeurs
ci-dessus. Les marges latérales et les côtés du bandeau partagent la même
teinte sombre.
Les marges et le bandeau utilisent le même dégradé violet, plus clair en haut.
Dans Chrome, aux quatre largeurs ci-dessus, les commandes compactes restent
accessibles et la durée ne chevauche pas les commandes avec un titre long.
Le fond du lecteur se prolonge derrière le bandeau transparent, avec un seul
dégradé pour toute la surface. Dans Chrome, à 410, 620, 740 et 890 px, la barre
des commandes tient entièrement dans la partie plate entre les courbes.
Le contour courbe est désormais centré sur les commandes et suit leur largeur.
À ces quatre largeurs, Chrome confirme que le tracé s’arrête avant les marges
et que la durée et les commandes restent accessibles.
Les raccords du contour ont été adoucis. Les contrôles de centrage,
d’alignement et d’accès aux commandes passent aux quatre largeurs testées.
Le tracé a été élargi de 12 px. Son centrage et l’accès aux commandes ont été
revérifiés dans Chrome de 410 à 890 px.
D’après la capture fournie, le bloc de commandes occupe environ 44 % de la
largeur du lecteur en fenêtre standard et le contour mesure 56 px de haut.
Les proportions et l’accès aux commandes ont été contrôlés dans Chrome,
avec la variante compacte à 410 px.
Lecture/Pause est centré indépendamment des deux groupes de commandes.
Chrome confirme le centrage, l’ordre des boutons et la place du titre et
de la durée de 410 à 890 px. La lecture effective n’a pas été retestée.
La capsule présente un relief ombré et les icônes sont réparties dans leurs
deux groupes. Le centrage et l’accès aux commandes ont été revérifiés dans
Chrome de 410 à 890 px.
Le bandeau reprend le reflet mauve, le fond presque noir et le liseré violet
de la capture fournie. Les contrôles de disposition et d’accès aux commandes
passent toujours dans Chrome de 410 à 890 px.
Après ajustement des couleurs du lecteur, la capture Chrome à 890 px montre
le reflet mauve, la transition vers le noir et le dégradé bleu du bouton
Lecture. Le centrage et l’accès aux commandes ont été revérifiés de 410 à 890 px.
Dans Chrome à 410, 620, 740 et 890 px, les sept icônes de lecture sont
centrées horizontalement dans leurs boutons et alignées sur l’axe médian
de la capsule, à moins d’un demi-pixel près.
Aux quatre largeurs, le séparateur est à égale distance des icônes Répéter
et Arrêt, avec un écart mesuré inférieur à 0,1 px dans Chrome.
Les boutons Précédent et Suivant ont des icônes de 20 × 12 px et 9 px de
marge interne de chaque côté en fenêtre standard. Centrage revérifié dans
Chrome à 410, 620, 740 et 890 px.
Précédent et Suivant rejoignent le disque Lecture/Pause. Raccord contrôlé
sur capture à 890 px et centrage vérifié aux quatre largeurs dans Chrome.
Le trait bleu suit le volume du lecteur. Vérifié dans Chrome à 0, 50 et
100 % en comparant la largeur du trait et le volume du média.
Le contour est élargi de 8 px par côté en fenêtre standard et de 6 px en
mode compact. Centrage vérifié dans Chrome de 410 à 890 px et espacement
contrôlé sur la capture à 890 px.
Les pistes de temps et de volume mesurent 4 px et le trait bleu du volume
2 px. Contrôle dans Chrome du rendu et du réglage à 0, 50 et 100 %.
À mi-hauteur, l’écart entre les courbes et la capsule a doublé à 620, 740 et
890 px (Chrome, tolérance de 1 px). À 410 px, le tracé compact garde une
marge positive de chaque côté.

### 18 décembre 2026 — Boutons des fenêtres

Dans Chrome, ouvrir le lecteur Windows Media, survoler et presser Agrandir,
restaurer, réduire, rouvrir depuis la barre des tâches et fermer. Les effets
de luminosité et les transitions de fenêtre ont été vérifiés. Les trois tests
de `node --test v1/desktop/windows.test.mjs` passent.
Les titres passent en graisse normale à 12 px et les icônes du kit XP à
15 px avec une ombre légère. Rendu contrôlé sur capture Chrome du lecteur
Windows Media. Les trois tests du gestionnaire de fenêtres passent.

### 18 décembre 2026 — Compteur du lecteur

Dans Chrome, lancer le cinquième média, déplacer le curseur à 65 secondes
puis arrêter. Le bandeau affiche uniquement le temps écoulé, de 0:00 à
0:01 en lecture puis 1:05 et enfin 0:00.
Le titre du bandeau se tronque plus tôt en disposition horizontale. Dans
Chrome à 740 et 890 px, avec le titre d’Amélie et le compteur à 0:04, il
reste au moins 10 px avant la courbe à mi-hauteur.
Depuis Media Guide, lancer le cinquième média puis passer au suivant. Dans
Chrome, la fiche reste visible sans la file de lecture. La lecture, le passage
à 1:05 et l’arrêt fonctionnent.
Dans Chrome, la fiche du Guide commence par le titre de l’œuvre. Le retour
à la liste via l’onglet Médiathèque a été vérifié.
Les six fiches du Guide présentent un contexte et une analyse. Dans Chrome,
sélectionner chaque ligne et vérifier le titre et les deux rubriques. La fiche
Amélie renvoie à l’analyse du groupe sur Figma (diapositives 56 et 57).
Dans Chrome, sélectionner successivement les six œuvres du Media Guide.
Chaque fiche affiche Contexte, Analyse et Importance culturelle, dans cet
ordre. La rubrique d’Amélie reprend la diapositive 57 du groupe.
Durée cinéma d’Amélie vérifiée dans Chrome. La colonne Durée et le lien
vers la fiche UGC du Guide affichent 2 h 03.

**18 décembre 2026 — VALIDÉ par le responsable du projet.** Le chantier
d’interface et de fonctionnement du lecteur Windows Media est terminé pour
la V1. Les révisions à venir portent sur les médias et les contenus éditoriaux.

### 25 décembre 2026 — Contrôle local de la V1

Après lancement avec `node v1/serve.mjs`, une requête GET sur http://127.0.0.1:4174/ renvoie HTTP 200. Les trois tests de `node --test v1/desktop/windows.test.mjs` passent. Ce contrôle ne couvre pas le parcours dans le navigateur.

### 25 décembre 2026 — Comparaison visuelle de Photoshop

[Mode d’emploi et reproduction](../tools/visual/README.md). Trois tests unitaires passent avec `npm test`. Dans Chrome 159 sur macOS ARM, `npm run compare` a capturé Photoshop à 1 270 × 918 sans CRT. Le titre mesure 29 px dans la V1 contre environ 40 px dans la bande de référence. Les documents ouverts diffèrent. Aucune note de design déduite.

Après `npm run baseline`, `npm run check` a relevé zéro pixel différent selon Pixelmatch sur la seconde capture de la V1. Témoin local expérimental. Dans le comparateur, contrôle des deux rapports, de la carte et du zoom sur les palettes. En mode manuel, deux exemplaires de 06-photoshop.png donnent la même couleur au point (9, 7) à 800 %. Les autres applications restent à automatiser.

### 25 décembre 2026 — Photoshop, cadre et palettes

Depuis tools/visual, `npm run compare` avec Chrome à 1 270 × 918 sans CRT.
Part de pixels différents de la référence historique, avant puis après les retouches
du cadre, des outils et des palettes.

| Zone | Avant | Après |
| --- | ---: | ---: |
| Titre | 75,2 % | 11,6 % |
| Menus | 16,3 % | 10,0 % |
| Options | 36,8 % | 18,1 % |
| Outils | 56,8 % | 30,4 % |
| Palettes | 49,0 % | 41,1 % |
| Statut | 33,7 % | 21,2 % |

Avec la V1 sur 4174, `node smoke.mjs` a exercé les quatre outils, le changement
d’étude, le verrouillage, la palette Historique, les notes et les deux exports
JPEG de l’étude iPod (468 × 646) à 1 270, 700 et 500 px de large avec CRT.
Les trois tests de fenêtres et les trois tests du comparateur passent.
L’ancien témoin local est conservé pour comparaison. Le contenu des documents
et les onglets diffèrent volontairement. Validation graphique à faire.

### 25 décembre 2026 — Retour au cadre XP commun dans Photoshop

Les écarts du tableau précédent précèdent ce changement volontaire. Après `npm run compare` dans tools/visual, contrôle de la barre de 29 px, du pictogramme et des boutons dans la capture Chrome. `node smoke.mjs` passe aux trois largeurs et les trois tests de fenêtres passent.

**25 décembre 2026 — Couleurs XP de Photoshop.** Capture renouvelée avec `npm run compare`. Après harmonisation des bleus, `node smoke.mjs` passe à 1 270, 700 et 500 px dans Chrome depuis tools/visual.

### 25 décembre 2026 — Interface et lancement de Photoshop 6

Depuis tools/visual, npm run compare capture la fenêtre à 1 024 × 738 après
le lancement. Avec la V1 sur 4174, node smoke.mjs vérifie le chargement,
la mesure rectangulaire, la fermeture de la sélection, les outils, les couches,
les calques, l’historique, les notes et les exports à 1 270, 700 et 500 px.
À 1 270 px, restaurer ne rejoue pas le lancement. Fermer puis rouvrir le
rejoue. Fermeture pendant le lancement vérifiée. Les trois tests des fenêtres
et les trois tests du comparateur passent. La validation graphique reste ouverte.

**25 décembre 2026 — Lancement différé.** Dans tools/visual, node smoke.mjs confirme à 1 270, 700 et 500 px que la fenêtre et le bouton Photoshop sont absents pendant le lancement, puis que l’application fonctionne. À 1 270 px, Échap annule le lancement et une restauration ne le rejoue pas. Les trois tests des fenêtres passent.

**25 décembre 2026 — Raccourci Photoshop.** Dans Chrome sur /desktop/, contrôle visuel de l’icône Photoshop 6.0 de 48 × 48 px. Le double-clic affiche le lancement puis la fenêtre.

### 25 décembre 2026 — Curseurs et redimensionnement

Avec la V1 sur 4174, lancer `node cursors.mjs` puis `node smoke.mjs` depuis tools/visual.
Chrome vérifie le décodage des 13 ressources, les états CSS du sablier et son
repli fixe, l’usage des curseurs, les huit directions de redimensionnement
et le retrait des poignées après agrandissement. Les scénarios Photoshop
passent à 1 270, 700 et 500 px. Les trois tests windows.test.mjs passent.
La vérification porte sur les styles calculés et les interactions, sans
capture du pointeur physique du système. Aucun essai tactile ou Safari.

### 25 décembre 2026 — Palette Layers

La [capture 08](references/photoshop-cs2/adobe-photoshop-6-0-08.png) précise
les détails de la palette Layers, ouverte par défaut. Les pictogrammes sont
lus dans cette capture par la route layers.png. La miniature est celle de
l’étude. Paths, le mode de fusion et les six commandes du bas restent désactivés.

Depuis tools/visual, npm run compare puis node smoke.mjs avec le serveur V1.
Chrome à 1 270, 700 et 500 px confirme la bascule Layers / Channels,
le déverrouillage, l’opacité, le verrouillage de position, la visibilité
par le menu et l’œil, et les deux exports. Les six tests unitaires passent.

### 25 décembre 2026 — Navigation sur la toile

Depuis tools/visual, avec la V1 sur 4174, node photoshop-view.mjs vérifie
dans Chrome le zoom à la molette sous le pointeur, les déplacements avec
Espace, bouton central et Main, le passage entre onglets, le recentrage,
le zoom à 400 % et l’identité des pixels du canevas après manipulation.
Node smoke.mjs passe aux trois largeurs, avec les deux exports JPEG.

### 25 décembre 2026 — Hauteur des palettes Photoshop

À 890 × 640, les palettes totalisaient 551 px pour 501 px disponibles.
Après adaptation des hauteurs, la colonne reste fixe. Depuis tools/visual
avec la V1 sur 4174, node palettes.mjs vérifie quatre formats de 700 × 560
à 1 270 × 954, le défilement à la molette et les notes indépendantes.
Les essais smoke.mjs et photoshop-view.mjs passent également.

**25 décembre 2026 — Sélecteur d’outil Photoshop.** Dans Chrome à 500, 890 et 1 270 px, vérifier que le sélecteur fermé affiche le pictogramme Déplacement et une flèche sans texte tronqué. Avec le focus sur la liste, la touche M sélectionne Main.

### 25 décembre 2026 — Fiches Graphisme intégrées dans Photoshop

Les cinq présentations et analyses des diapositives 30 à 39 du
[chapitre Graphisme](https://www.figma.com/slides/pjvv2S8lnBPgXyRvkfRoib?node-id=18-2913)
correspondent aux titres, identifications, contextes, analyses, textes d’importance
et légendes de references.mjs. Avec la V1 sur 4174, lancer depuis tools/visual
node palettes.mjs pour vérifier les cinq fiches, leurs liens, le retour en haut
et la position de Layers sur quatre formats. Les essais smoke.mjs et
photoshop-view.mjs passent également, dont les anciennes palettes via Window.
