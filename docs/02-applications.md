# 02 — Spécifications fonctionnelles par application

Le [tableau de suivi](09-suivi-applications.md) distingue les validations du design, du contenu et de l’expérience dans chaque application avant les finitions globales.

**Dernière synthèse : 18/11/2026**  
**Les intentions VALIDÉES ci-dessous ne prouvent pas que les fonctions sont implémentées.** Pour chacune, vérifier le prototype avant toute modification.

## 0. Système Windows XP (socle)

### VALIDÉ / attendu

- Connexion visuellement fidèle (voir `01-vision-du-projet.md`) avec choix de profil sans mot de passe.
- Bureau avec fond d'écran et icônes vintage fournis ; accès aux logiciels.
- Barre des tâches, menu Démarrer et gestion des fenêtres dans un style XP cohérent.
- Navigation entre applications sans perte des autres interfaces.

### Points de vigilance

- Éviter de recréer les icônes en style contemporain si des fichiers d'époque existent.
- Veiller au comportement d'ouverture, premier plan, réduction et fermeture.
- Après chaque ajout de fenêtre ou d'application, tester que les autres s'ouvrent encore.

## 1. Internet Explorer 7 / Wikipédia — Histoire

Pour le premier lot V1, la capture fournie le 19 novembre sert de référence
au cadre du navigateur. L'onglet Accueil présente Rewind XP. Le champ de
recherche porte sur cette page. Le menu Outils donne accès à la recherche,
au zoom et au retour à 100 %.

La V1 propose un premier article « Années 2000 » depuis cet accueil.
Le sommaire reprend les grandes rubriques de l’article francophone
« Années 2000 » de Wikipédia, cité dans les références. Les six scènes
documentées sont intégrées aux rubriques correspondantes. La recherche
IE7 suit la page affichée.
La présentation s'appuie sur MonoBook. Les figures légendées illustrent
les objets et les usages. Des manipulations facultatives montrent la
comparaison de versions et la navigation dans une discothèque numérique.

### VALIDÉ

- Utiliser **Internet Explorer 7** plutôt qu'une version antérieure, pour les possibilités de navigation souhaitées.
- Fidélité à l'interface d'IE7 d'après les références fournies ; **barre de navigation particulièrement soignée**.
- Boutons **Précédent / Suivant** arrondis et brillants, avec reflets, dégradés et aspect proche de l'original.
- Au lancement, afficher une **page d'accueil** qui permet de choisir parmi **trois sites favoris** dans le principe envisagé.
- Permettre de **revenir à la page d'accueil** pour choisir un autre site.
- Intégrer des pages dans le style Wikipédia dédiées à l'histoire des années 2000 (un ou plusieurs sujets).

- Le bouton **+** ouvre l’accueil dans un nouvel onglet. Un Ctrl/Cmd-clic
  ou un clic molette ouvre directement le lien local dans un nouvel onglet.
  Chaque onglet conserve son historique, son zoom et sa position.

- L’accueil donne accès à Wikipédia, DaFont et eBay.

### À PRÉCISER
- Déterminer les liens internes des sites reconstitués, l'historique, la barre d'adresse et les états de chargement.

### Vérification technique

- Barre d'outils fidèle à la capture de référence, retours arrière/avant cohérents, accueil accessible, pages lisibles.

## 2. DaFont — Typographie

### VALIDÉ

- Une navigation qui évoque le site **DaFont** historique.
- Présentation d'une sélection de typographies étudiées ; chaque police mène à sa **page individuelle**.
- Conserver la structure générale d'une page DaFont, en y intégrant **un texte explicatif pédagogique supplémentaire**.
- Le catalogue conserve le thème bleu et permet de basculer entre grille et liste.
- Le texte d’essai actualise tous les spécimens. Vider le champ rétablit les aperçus par défaut.
- Les références de design et d’usage sont présentées dans une galerie d’images légendées. Un bouton de téléchargement est proposé lorsque la police peut être distribuée.

### Contenus attendus

- Nom de la police, concepteur, date ou période, classification, exemples visuels, contexte de création, analyse typographique et sources.
- Les polices exactes sont à fournir par le groupe en charge et à vérifier.

### Points de vigilance

- Ne pas effacer l'allure du site d'époque sous un design éditorial moderne.
- Prévoir une longueur de texte suffisante sans rendre les pages illisibles.

## 3. Google Earth — Architecture

### VALIDÉ

- Reconstituer un environnement visuel inspiré de **Google Earth** pour explorer des réalisations architecturales.
- Permettre la sélection de **lieux sur la carte**, ouvrant des explications / fiches de lieux.
- Chaque fiche peut associer **texte, photos et vues de type Street View / environnement** selon les ressources disponibles.
- Prévoir davantage d'espace pour le texte et **intégrer les images dans la fiche**, plutôt que de réduire l'information à une petite infobulle.
- La fiche peut s’agrandir dans la zone de carte. Sa galerie accueille plusieurs images légendées et se parcourt avec des commandes manuelles.
- Utiliser les icônes vintage adaptées à l'application.

### Problèmes historiques signalés (à auditer)

- Un prototype avait une **déformation de carte mal positionnée**.
- Une autre modification a fait **disparaître la carte**.
- Ne pas supposer ces défauts encore présents ; les vérifier avec la version HTML réellement fournie.

### À PRÉCISER

- Moteur cartographique / image fixe interactive / projection et limites des vues panoramiques.
- Liste des lieux, géolocalisations, visuels et métadonnées historiques du groupe.

## 4. eBay — Design et objets

### VALIDÉ

- Utiliser le langage d'un **eBay d'époque** pour parler d'objets de design des années 2000.
- Présenter les objets dans des **fiches de type annonce**, tout en conservant leur dimension culturelle (concepteur, date, contexte, matériaux, portée graphique et historique, sources).
- Afficher une vignette par objet dans le catalogue et un carrousel manuel d’images légendées dans sa fiche.

### À DÉFINIR

- Inventaire exact des objets ; structure de recherche, catégories, tri et fiches.
- Interactions simulées utiles : consultation, images multiples, enchères fictives ou prix de contexte ; **aucune vraie transaction** n'est prévue.

## 5. Windows Media Player — Cinéma, séries et musique

### VALIDÉ

- **Windows Media Player doit faire partie du projet** : point explicitement rappelé lors de la préparation des slides.
- Privilégier une présentation **lecteur + fiches explicatives indépendantes** pour préserver la lisibilité des analyses.
- Reprendre l'esthétique et les contrôles de l'application d'époque d'après les captures fournies.

**18 décembre 2026 — VALIDÉ.** La version actuelle du lecteur fait référence
pour l’interface, la navigation, les commandes de lecture et les fiches du
Media Guide. Les prochaines modifications prévues concernent uniquement les
contenus de la médiathèque et des fiches.

## 6. Périmètre des sujets de groupe

**VALIDÉ — 11 décembre 2026.** Aucun groupe ne traite le thème arts et
photographie. La galerie DeviantArt et la passerelle de publication depuis
Photoshop sont retirées de la V1. Photoshop enregistre ses JPEG localement.

## Adobe Photoshop — Graphisme

Le cadre Windows XP reste commun aux applications. À chaque ouverture,
afficher brièvement le démarrage de Photoshop 6.0 puis l’espace de travail
de la capture 07. Garder les onglets jointifs, les palettes accolées et les
notes pédagogiques. La sélection rectangulaire mesure une zone du document
sans modifier ses pixels. Le panneau Couches présente les aperçus RVB.

Les cinq documents suivent le chapitre 03 de la présentation du groupe.
Chaque toile contient un seul calque avec le visuel principal, à ses dimensions
en pixels. Les notes rassemblent le contexte, l’analyse, l’importance, les
détails légendés et les crédits. Les calques séparés seront intégrés après
réception des fichiers du groupe.

[Chapitre Graphisme et sources](https://www.figma.com/slides/pjvv2S8lnBPgXyRvkfRoib?node-id=18-2851)

### Menus et options d’outil

1. La première ligne contient les menus déroulants dans cet ordre : File, Edit,
   Image, Layer, Select, Filter, View, Window, Help.
2. La deuxième ligne affiche les réglages de l’outil sélectionné. Les commandes
   varient selon l’outil et peuvent prendre la forme de boutons de sélection
   avec icône, de listes déroulantes ou de champs de saisie.

Les menus reprennent les principales commandes de Photoshop CS2 en anglais.
Les fonctions disponibles sont actives. Les autres commandes et familles de
sous-menus sont affichées comme boutons désactivés. L’export JPEG direct et les
notes d’analyse restent accessibles dans File et Window. Les réglages
supplémentaires propres à chaque outil restent à définir.
[Capture de référence](references/photoshop-cs2/adobe-photoshop-6-0-07.png)
[Relevé des raccourcis et commandes de Photoshop CS2 pour Windows (2005)](https://morris-photographics.com/photoshop/shortcuts/downloads/PSCS2_Keyboard_Shortcuts_PC.pdf)
[Adobe Photoshop CS2 Classroom in a Book (2005)](https://sc.edu/study/colleges_schools/medicine/research/research_facilities/instrumentation_resource_facility/images_and_documents/aobe_photoshop_manual.pdf)

## 7. Gabarit de collecte des contenus pour les groupes (proposition)

Données communes à demander pour chaque sujet :

1. Thème et application de destination.
2. Titre de la référence / œuvre / lieu / objet / typographie.
3. Auteur, studio, architecte ou créateur, lorsque pertinent.
4. Date, période, pays / lieu de création.
5. Court résumé (accroche) + description développée.
6. Analyse graphique, historique et culturelle ; pourquoi cette référence est importante pour les années 2000.
7. Images exploitables, crédits, légendes et, si possible, autorisations / sources.
8. Références bibliographiques et liens vérifiables.
9. Métadonnées spécifiques : coordonnées du lieu, famille typographique, matériau de l'objet, catégorie audiovisuelle, etc.

**Ce gabarit est une proposition de normalisation**, à ajuster aux consignes officielles et au travail réparti entre groupes. Les fichiers de recherche ne sont pas encore consolidés ici.

## 8. Principes transversaux de contrôle qualité

- Navigation par souris / clavier lorsque cela améliore réellement l'expérience.
- Pas de « boutons décoratifs » laissant croire à une fonction inexistante sans indication appropriée.
- Parcours réversible : il doit être possible de revenir au bureau, à l'accueil des sites et aux listes de contenus.
- Tests de non-régression du bureau et des applications après tout changement.
- Vérification de la lisibilité des textes, des images et de leurs légendes à la résolution cible, à déterminer.

## Curseurs du système

La session et le bureau partagent les [curseurs classiques](../public/assets/cursors/README.md).
Les fenêtres restaurées offrent huit directions de redimensionnement avec une souris.
Le lancement Photoshop affiche le sablier, fixe en mode mouvement réduit.

### Photoshop — Navigation sur le plan de travail

La molette zoome sous le pointeur de 5 à 1 600 %. Glisser avec l’outil Main,
Espace ou le bouton central déplace la vue. La zone grise et la miniature
du Navigateur permettent aussi de déplacer la vue. Le bouton du taux de zoom
en bas à gauche ajuste et recentre. Chaque étude conserve son cadrage en
mémoire pendant la navigation entre onglets, indépendamment des calques.

### Photoshop — Informations sur le visuel

La colonne de droite montre par défaut Informations au-dessus de Layers.
La fiche suit le document actif et revient en haut au changement d’étude.
Seul son contenu défile. Le menu Window permet de remplacer temporairement
la fiche par Navigator, Color ou History et de revenir à Informations.

**Design validé le 25 décembre 2026 pour la V1.** Conserver la présentation actuelle de Photoshop, y compris Informations au-dessus de Layers, pour les prochaines revues du contenu et de l’expérience.
