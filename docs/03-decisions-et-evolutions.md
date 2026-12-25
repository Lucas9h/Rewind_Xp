# 03 — Journal des décisions et des évolutions

## 17 décembre 2026 — Sélection des skills du projet

- **VALIDÉ.** Le responsable autorise le tri des outils et l'installation des
  compléments jugés nécessaires. Installer localement explain-interface,
  build-design et better-accessibility, adaptés aux références historiques,
  et ajouter rewind-experience et rewind-browser-check pour les parcours
  pédagogiques et les vérifications navigateur.
- Configurer l'exclusion locale de design-taste-frontend et image-to-code,
  dont les prescriptions entrent en conflit avec le projet. Préserver les
  installations personnelles et les plugins partagés. Aucun changement de
  stack ni arbitrage de scénario n'est impliqué. Inventaire dans
  [la sélection des outils](../.agents/OUTILS.md).

**Synthèse établie le 18/11/2026 à partir des échanges de conception.**  
Objectif : empêcher les retours en arrière involontaires et expliquer *pourquoi* certains choix ont été faits.

## Octobre 2026 — Du diaporama au système interactif

- **23 octobre — VALIDÉ :** thème principal du groupe : les **années 2000**. Le projet de Culture Graphique est collectif, avec productions croisées entre groupes. Histoire appartient au cadre de base, Typographie a été attribué comme premier thème supplémentaire.
- **23 octobre — orientation :** plutôt qu'un simple support de slides, utiliser les interfaces numériques d'époque comme moyens de consulter les contenus : Wikipédia dans Internet Explorer, DaFont pour les polices, Google Earth pour l'architecture et eBay pour les objets de design.
- **23 octobre — exploration :** VLC ou Windows Media Player pour l'audiovisuel ; Paint ou DeviantArt pour les arts. Il fallait préserver une place importante pour les textes explicatifs.
- **29 octobre — mise en prototype :** priorité à la fidélité de Windows XP ; appui sur un UI kit Figma, des icônes Windows XP fournies et un fond d'écran de référence. Problème identifié : le rendu peut être trop éloigné des composants Figma si les détails sont approximés.

## Début novembre 2026 — Arbitrages sur les applications

- **1er novembre — VALIDÉ :** cinéma / séries / musique : **lecteur avec fiches explicatives indépendantes**.
- **1er novembre — VALIDÉ :** arts / photographie : **sélection variée**, organisée comme une galerie communautaire ; les œuvres et leurs analyses restent prioritaires.
- **1er novembre — VALIDÉ :** fiches d'œuvres avec commentaires préexistants et possibilité pour les visiteurs d'ajouter leur commentaire.
- **1er novembre — VALIDÉ :** commentaires de visiteurs **non persistants après réinitialisation** de l'expérience.
- **1er novembre — documentation demandée :** un document complet à destination de l'IA / développement et un document simple expliquant les contenus à fournir par chaque groupe.
- **4 novembre — VALIDÉ :** passage à une interface **Internet Explorer 7** ; page d'accueil donnant accès à trois favoris, possibilité de revenir à cette page. L'idée d'onglets a été discutée, sans formalisation finale.
- **4 novembre — exigence graphique :** barre de navigation d'IE7 très fidèle à la référence, notamment les boutons précédent / suivant brillants et leurs dégradés.
- **4 novembre — Google Earth :** améliorer la place du texte, insérer des images au sein des fiches et corriger les problèmes observés de carte / déformation ; ne pas perdre les icônes vintage.

## Mi-novembre 2026 — Parcours, connexion, livraison

- **6 novembre — livrable collectif :** besoin d'un support partagé présentant l'idée années 2000 et de chapitres à compléter par les groupes, avec direction artistique Windows.
- **17 novembre — projet de présentation :** rappels sur l'importance de **Windows Media Player** et de la fidélité des captures d'applications d'époque.
- **17 novembre — V1 du site :** volonté de réutiliser les éléments de l'ancien prototype plutôt que de reconstruire une version appauvrie ; Windows XP, Internet Explorer et Google Earth doivent être préservés.
- **17 novembre — VALIDÉ (connexion) :** référence de l'écran de login XP : bandes bleu sombre en haut/bas, traits blanc/orange dégradés, partie centrale bleue lumineuse, identité Windows XP à gauche, séparateur dégradé, profils image + nom **sans mot de passe**, extinction en bas à gauche, crédits en bas à droite.
- **18 novembre — nom :** **Rewind XP** retenu dans les échanges ; création d'un dépôt GitHub avec README rétro.
- **18 novembre — outillage :** Node.js, VS Code, GitHub et extension Codex installés et connectés selon le responsable. Le dossier local annoncé est `C:\Users\Lucas\Documents\GitHub\Rewind_Xp`.
- **18 novembre — méthode de travail :** cloner / ouvrir le dépôt, importer **sans l'écraser** le prototype existant, ajouter un `AGENTS.md` et la documentation, faire auditer l'existant, puis seulement envisager une architecture plus modulaire.
- **18 novembre — documentation :** décision de fournir à Codex le **brief original du professeur** et un **dossier de contexte complet**, afin qu'il comprenne les décisions passées et les plans futurs.

## V1 — Socle de session

**18 novembre 2026 — VALIDÉ.** Créer une V1 séparée du prototype historique.
Commencer par le démarrage animé, le choix du profil et le bureau. Ajouter
ensuite les applications une par une, puis le parcours narratif et les
transitions. Prévoir les points de passage dès le socle de session.

**19 novembre 2026 — VALIDÉ.** Rapprocher le cadre IE7 de la capture
fournie par le responsable, avec des barres compactes, un menu Outils
et une barre d'état avec zoom. Conserver l'accueil Rewind XP au centre
pour ce premier lot.

**19 novembre 2026 — VALIDÉ.** Pour l'article Wikipédia, prendre
l'interface historique comme référence et intégrer les visuels et
les expériences interactives dans le corps de l'article.

**1er décembre 2026 — VALIDÉ.** Le responsable valide la V1 de Wikipédia
dans IE7. Les applications suivantes seront soumises une par une à une
validation du graphisme et des fonctionnalités.

**1er décembre 2026 — RÉFÉRENCE FOURNIE.** Pour DaFont, le responsable
fournit une capture avec fond blanc, bandeau noir, thèmes à gauche et
spécimens bleus en grille. Elle remplace la direction beige du premier essai.

**1er décembre 2026 — VALIDÉ.** Conserver le thème bleu de DaFont, ajouter
une vue Liste en plus de la grille et appliquer un texte d’essai commun aux
spécimens. Les fiches suivent la structure éditoriale des spécifications.

**1er décembre 2026 — VALIDÉ.** Le responsable valide DaFont pour la V1,
avec la galerie de références et le bouton de téléchargement de VT323.

**1er décembre 2026 — VALIDÉ.** Ajouter des transitions courtes aux fenêtres
et animer la rotation du globe puis l’apparition des fiches de Google Earth.

**1er décembre 2026 — VALIDÉ.** Étendre les transitions courtes aux
changements d’écran et de document ainsi qu’aux panneaux temporaires,
avec prise en compte du mouvement réduit.

**1er décembre 2026 — VALIDÉ.** Prévoir des fiches de lieux plus spacieuses
et plusieurs images dans Google Earth. Le premier lot utilise une fiche
agrandissable avec un carrousel manuel.

**1er décembre 2026 — VALIDÉ.** Le responsable valide Google Earth V1
avec son globe, ses transitions et ses fiches agrandissables. eBay est
l’application suivante à soumettre.

**1er décembre 2026 — VALIDÉ.** Pour eBay, afficher une vignette dans
chaque ligne du catalogue et un carrousel dans chaque fiche produit.

**1er décembre 2026 — VALIDÉ.** Le responsable valide eBay V1 avec
ses vignettes et ses carrousels. Windows Media Player est l’application
suivante à soumettre.

**1er décembre 2026 — VALIDÉ.** Le responsable valide Windows Media
Player V1 et demande les V1 des applications restantes.

## Décisions non encore verrouillées

- Architecture React / Vite vs poursuite du HTML existant : **proposition**, pas migration actée.
- État exact des fonctions présentes dans la dernière version HTML : à auditer.
- Liste complète des trois favoris IE7 et comportement définitif des onglets.
- Liste définitive des œuvres, lieux, objets et typographies ; dépend des contributions des groupes.
- Hébergement, contraintes responsive et modalités de démonstration finale.

## Comment compléter ce journal

Pour chaque nouvelle décision, ajouter : `DATE — STATUT — Objet : décision, raison, conséquences sur l'interface et la technique.` Ne transformer une idée en « VALIDÉ » qu'après une confirmation explicite.

## 3 décembre 2026 — Espace de travail Photoshop

- **VALIDÉ.** Reprendre la disposition du prototype dans la V1 pour retrouver un espace de travail plus abouti. Le changement concerne les menus, la palette et les panneaux. Le déplacement des calques, le zoom et la passerelle d’export vers DeviantArt restent intégrés à la V1.


## 4 décembre 2026 — Suite de l’audit des applications

- **VALIDÉ.** Appliquer les quatre lots de l’audit pour rapprocher les interfaces de leurs références et améliorer l’exploration des contenus. La médiathèque reprend les vignettes du prototype, DeviantArt donne la priorité aux œuvres, Photoshop gagne l’annulation des déplacements, et les catalogues et fiches s’adaptent à une fenêtre plus étroite. L’œuvre du document pilote Photoshop reste à choisir.


- **VALIDÉ.** Permettre l’ouverture simultanée de plusieurs sites locaux dans IE7. Chaque onglet dispose de sa propre navigation. Les données de session de DeviantArt restent communes aux onglets.


- **VALIDÉ.** Donner à DeviantArt une galerie visuellement plus proche des références 2006–2008 et l’alimenter avec de véritables images. Une sélection documentaire est intégrée à la V1 avec crédits et licences. La sélection du groupe reste à valider.


- **VALIDÉ.** Compléter Photoshop avec des fonctions de calques et de navigation inspirées des références. Les deux affiches Blender sont utilisées comme études créditées dans la V1. La sélection définitive des œuvres du groupe reste à valider.

## 11 décembre 2026 — Retrait de DeviantArt

- **VALIDÉ.** Retirer DeviantArt de la V1, car aucun groupe ne traite le sujet
  arts et photographie. L’accueil IE7 propose Wikipédia, DaFont et eBay.
  Photoshop conserve l’export JPEG et la commande Enregistrer pour le Web
  sous forme de téléchargements locaux. La version antérieure est disponible
  dans Git au commit `b6e01b4`.

## 11 décembre 2026 — Sources des études de graphisme

- **VALIDÉ.** Fonder les documents Photoshop CS2 sur le chapitre Graphisme
  de la présentation Figma mise à jour. Les cinq études du groupe remplacent
  les documents de démonstration et reprennent leurs visuels et leurs crédits.

- **VALIDÉ.** Afficher provisoirement le visuel principal seul, à ses
  dimensions en pixels. Attendre les images découpées et les calques du
  groupe pour reconstituer les compositions.

## 11 décembre 2026 — Menus et options d’outil de Photoshop

- **VALIDÉ.** Suivre la capture de référence pour organiser le haut de
  l’interface en deux lignes. La barre de menus conserve l’ordre indiqué dans la
  spécification et la barre d’options s’adapte à l’outil sélectionné.

- **VALIDÉ.** Afficher les commandes historiques dans les neuf menus. Les
  commandes qui demandent des fonctions absentes du module apparaissent
  désactivées. Les opérations prises en charge s’exécutent depuis les menus.

## 11 décembre 2026 — Reprise de session après actualisation

- **VALIDÉ.** Reprendre au dernier écran enregistré pour éviter le démarrage
  à chaque actualisation. Restaurer l’application active et l’étude ouverte
  dans Photoshop. Utiliser les commandes Arrêter et Redémarrer de Démarrer
  pour recommencer. Appliquer ce principe au futur parcours lorsque ses
  étapes seront définies.

## 18 décembre 2026 — Validation du lecteur Windows Media

- **VALIDÉ.** Le responsable du projet juge l’application aboutie après les
  ajustements de l’interface et des commandes. Conserver cette version comme
  référence pour la V1. Seuls les contenus restent à faire évoluer.

## 25 décembre 2026 — Validation des applications en trois volets

- **VALIDÉ.** Suivre séparément le design, le contenu et l’expérience de chaque
  application pour rendre visibles les éléments restant à approuver. Une fois
  les trois volets validés partout, passer aux finitions globales, notamment
  le lancement, les transitions et la fin. Voir le [suivi](09-suivi-applications.md).

- **VALIDÉ — 25 décembre 2026.** Pour distinguer les finitions graphiques restantes des validations de la V1, suivre les estimations du responsable pour le design seul. Internet Explorer 7 et Wikipédia sont à 80 %, DaFont et Google Earth à 60 %, eBay à 70 %, Windows Media Player à 100 % et Photoshop CS2 à 50 %.

## 25 décembre 2026 — Barre de titre Photoshop

**VALIDÉ.** Pour assurer la cohérence du bureau, Photoshop utilise la barre de titre et les boutons communs aux fenêtres XP. Le style CS2 reste propre à l’intérieur de l’application.

**25 décembre 2026 — VALIDÉ.** Harmoniser également les éléments internes de Photoshop avec le bleu XP du bureau. Réutiliser les couleurs de cadre et les dégradés système.

## 25 décembre 2026 — Référence principale de Photoshop

**VALIDÉ.** Adopter adobe-photoshop-6-0-07.png pour guider la reproduction.
Prévoir un court lancement inspiré de photoshop-versions-history.jpeg.
Conserver le cadre XP partagé et les aménagements de navigation du projet.
Le délai et la présentation précise restent ajustables.

**25 décembre 2026 — VALIDÉ.** Afficher le lancement de Photoshop sur le bureau avant de créer sa fenêtre et son bouton de barre des tâches afin de laisser le bureau visible.

## 25 décembre 2026 — Pointeurs Windows XP

**VALIDÉ.** Harmoniser les curseurs du bureau et des applications avec Windows XP, notamment pendant le démarrage de Photoshop et le redimensionnement des fenêtres. Conserver un repli natif pour les curseurs spécialisés sans équivalent fourni.

**25 décembre 2026 — VALIDÉ.** Permettre le zoom et le déplacement du plan de travail Photoshop pour examiner les études sans modifier les calques.

**25 décembre 2026 — VALIDÉ.** Remplacer les trois palettes supérieures de Photoshop par un onglet Informations afin de rendre le contenu du chapitre Graphisme du groupe directement accessible à côté de chaque visuel. Conserver Layers en dessous.

**25 décembre 2026 — VALIDÉ.** Le responsable valide le design actuel de Photoshop pour la V1 après intégration de la palette Informations. Conserver cette interface comme référence jusqu’à nouvelle décision. Le contenu et l’expérience restent à valider séparément.
