const deck = 'https://www.figma.com/slides/pjvv2S8lnBPgXyRvkfRoib';
const slide = id => `${deck}?node-id=${id}`;
const commons = file => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`;
const pompidou = 'Bertrand Prévost · Centre Pompidou, MNAM-CCI';
const evan = 'Evan-Amos / Vanamo Media · domaine public';
const iphonePhoto = 'Pavel Ševela / Wikimedia Commons';
const nokiaMuseum = 'https://www.mobilephonemuseum.com/phone-detail/nokia-7280';
const dysonManual = 'https://www.dyson.com/content/dam/dyson/maintenance/user-guides/en_US/vacuumcleaners/cylindervacuums/dc11/06557-01.pdf';

export const objects = [
  {
    id: 'pokemon', title: 'Cartes Pokémon — Set de Base', year: 1999, category: 'Jeux et collection',
    creator: 'Creatures Inc. et les illustrateurs du Set de Base', maker: 'Wizards of the Coast (édition française)',
    materials: 'Carton imprimé, encres polychromes, finition holographique sur certaines cartes',
    dimensions: 'Environ 63 × 88 mm par carte', price: '49,00 €',
    context: 'Lancé au Japon en 1996, le jeu de cartes arrive en France le 18 novembre 1999. Dans les années 2000, les joueurs prolongent l’univers des jeux vidéo en composant des équipes et en échangeant leurs cartes. Les versions holographiques de Dracaufeu, Tortank et Florizarre deviennent des pièces recherchées du Set de Base.',
    analysis: 'Le cadre, le nom, les points de vie et les attaques occupent des positions stables. Cette hiérarchie permet de comparer rapidement deux cartes pendant une partie. L’illustration centrale singularise chaque personnage, tandis que le motif holographique distingue certaines éditions sans perturber la lecture des règles.',
    importance: 'Le format commun rend les cartes faciles à manipuler, ranger et échanger. La rareté et la reconnaissance des personnages font du même objet un outil de jeu, un support de sociabilité et une pièce de collection.',
    sources: [['Recherche du groupe — présentation et analyse', slide('18-4944')], ['Poképédia — Set de Base et sortie française', 'https://www.pokepedia.fr/Set_de_Base'], ['Artchu — illustrations du Set de Base', 'https://artchu.ai/set/base/']],
    images: [
      ['pokemon-dracaufeu.webp', 'Dracaufeu, carte holographique 4/102 du Set de Base anglophone', 'Mitsuhiro Arita · scan Pokémon TCG API', 'https://images.pokemontcg.io/base1/4_hires.png'],
      ['pokemon.png', 'Tortank, carte 2/102 du Set de Base anglophone', 'Ken Sugimori · scan Artchu, crédit indiqué dans le Figma', 'https://artchu.ai/set/base/'],
      ['pokemon-booster.png', 'Booster du Set de Base à l’effigie de Dracaufeu', 'Archive reprise du Figma · Poképédia · photographe non identifié', 'https://www.pokepedia.fr/Set_de_Base'],
      ['pokemon-energie-eau.webp', 'Énergie Eau, carte 102/102. Le symbole central indique son rôle dans le jeu.', 'Keiji Kinebuchi · scan Pokémon TCG API', 'https://images.pokemontcg.io/base1/102_hires.png'],
    ],
  },
  {
    id: 'nintendo-ds', title: 'Nintendo DS — NTR-001', year: 2004, category: 'Jeux vidéo',
    creator: 'Équipe de conception Nintendo', maker: 'Nintendo Co., Ltd.',
    materials: 'Coque en plastique, deux écrans LCD, batterie lithium-ion et stylet',
    dimensions: '148,7 × 84,7 × 28,9 mm, console fermée', price: '89,00 €',
    context: 'La Nintendo DS sort en Amérique du Nord et au Japon en 2004, puis en Europe en 2005. Son format pliant protège deux écrans superposés. Des titres comme Nintendogs exploitent la possibilité de toucher et de dessiner directement sur l’écran du bas.',
    analysis: 'Le double écran distribue affichage et interaction. L’écran supérieur peut présenter une scène pendant que l’écran tactile inférieur sert aux commandes ou au dessin. Le stylet transpose un geste d’écriture dans le jeu, aux côtés de la croix directionnelle et des boutons physiques.',
    importance: 'La charnière rend transportable une interface à deux surfaces. La combinaison de commandes classiques et tactiles élargit les gestes possibles et participe à la diffusion du tactile dans le jeu grand public.',
    sources: [['Recherche du groupe — présentation et analyse', slide('18-5070')], ['Nintendo — annonce de la DS, mai 2004', 'https://www.nintendo.co.jp/event/e3/ds/release/english.html'], ['Wikimedia Commons — DS bleue', 'https://commons.wikimedia.org/wiki/File:Nintendo-DS-Fat-Blue.png'], ['Wikimedia Commons — DS fermée', 'https://commons.wikimedia.org/wiki/File:Nintendo_DS.jpg']],
    images: [
      ['nintendo-ds.png', 'Nintendo DS originale bleue, ouverte', evan, commons('Nintendo-DS-Fat-Blue.png')],
      ['nintendo-ds-stylet.webp', 'Le stylet est posé sur l’écran tactile inférieur', 'DreCube · CC BY-SA 3.0', commons('Nintendo DS and stylus 20060225.jpg')],
      ['nintendo-ds-closed.png', 'Console fermée, vue de la coque', 'PiaCarrot · CC BY-SA 2.5 · cadrage repris du Figma', commons('Nintendo DS.jpg')],
      ['nintendo-ds-charniere.webp', 'Vue arrière de la DS fermée, le long de la charnière', 'Mark Gasoline · CC BY-SA 4.0', commons('Nintendo DS (parte traseira).jpg')],
    ],
  },
  {
    id: 'ghost', title: 'Louis Ghost', year: 2002, category: 'Mobilier',
    creator: 'Philippe Starck', maker: 'Kartell (Italie)', materials: 'Polycarbonate transparent ou teinté',
    dimensions: '54 × 55 × 94 cm (largeur × profondeur × hauteur)', price: '180,00 €',
    context: 'Présenté en 2002 pour Kartell, le fauteuil revisite le mobilier Louis XV en combinant un dossier médaillon et des accoudoirs avec un matériau industriel transparent. Le fauteuil est empilable et conçu pour une production en série.',
    analysis: 'Le dossier ovale, les accoudoirs et les pieds reprennent des formes reconnaissables du mobilier classique. La lumière traverse le polycarbonate et allège la silhouette. Le moulage par injection en une pièce rend la structure continue, sans assemblages visibles.',
    importance: 'La silhouette historique reste lisible alors que la transparence change la présence du fauteuil dans une pièce. L’objet montre comment un procédé industriel peut devenir le sujet même du dessin.',
    sources: [['Recherche du groupe — présentation et analyse', slide('18-5421')], ['Centre Pompidou — Fauteuil Louis Ghost', 'https://www.centrepompidou.fr/en/ressources/oeuvre/cpbzEp9'], ['Kartell — fiche Louis Ghost', 'https://www.kartell.com/us/en/ktus/shop/product/louis-ghost/karg4853b4']],
    images: [
      ['ghost.png', 'Fauteuil Louis Ghost en polycarbonate transparent, vue générale', pompidou, 'https://www.centrepompidou.fr/en/ressources/oeuvre/cpbzEp9'],
      ['ghost-detail.png', 'Vue de profil, dossier ovale et structure moulée', `${pompidou} · Dist. GrandPalaisRmn`, 'https://www.centrepompidou.fr/es/ressources/oeuvre/cL9kMRB'],
      ['ghost-fond-sombre.webp', 'Sur fond sombre, les arêtes transparentes du siège accrochent la lumière', 'Maurizio Bolognini · archives du Museo Tattile Statale Omero', 'https://museoomero.it/en/opere/louis-ghost/'],
      ['ghost-empile.webp', 'Fauteuils empilés, visuel du dossier des dix ans du Louis Ghost', 'Dossier de presse Kartell · archives Philippe Starck', 'https://www.starck.com/00DATA/cms/news/attachments/234723abed5eed41c18f9c8dce6ccb13.pdf#page=2'],
    ],
  },
  {
    id: 'imac', title: 'Apple iMac G4 — 15 pouces', year: 2002, category: 'Informatique',
    creator: 'Jonathan Ive et Apple Industrial Design Group', maker: 'Apple Computer',
    materials: 'Plastique moulé blanc, métal et composants électroniques', dimensions: '34 × 38,5 × 26 cm ; hauteur déployée 52 cm',
    price: '149,00 €',
    context: 'Dévoilé le 7 janvier 2002, l’iMac G4 succède à l’iMac G3. L’écran plat au-dessus du socle hémisphérique évoque une lampe de bureau. Apple le présente comme un ordinateur domestique pour la photo, la musique et la vidéo numériques.',
    analysis: 'Le socle opaque contient l’électronique et stabilise l’écran LCD, qui paraît flotter au bout du bras. Les articulations permettent de modifier la hauteur et l’orientation sans déplacer l’ordinateur. Le contraste entre socle arrondi et écran fin rend la séparation des fonctions immédiatement lisible.',
    importance: 'L’iMac G4 matérialise le passage à l’écran plat dans la gamme grand public d’Apple. Le bras rend l’ergonomie visible, tandis que le blanc et les volumes arrondis rapprochent le poste informatique d’un objet de mobilier.',
    sources: [['Recherche du groupe — présentation et analyse', slide('55-3804')], ['Centre Pompidou — Ordinateur iMac', 'https://www.centrepompidou.fr/en/ressources/oeuvre/c9jXG5n'], ['Apple — annonce de janvier 2002', 'https://www.apple.com/uk/newsroom/2002/01/07Apple-Unveils-the-New-iMac/'], ['Wikimedia Commons — photographie de Maxime Bober', 'https://commons.wikimedia.org/wiki/File:IMac_G4_and_keyboard.jpg']],
    images: [
      ['imac-bober.png', 'iMac G4 de trois quarts, avec son clavier', 'Maxime Bober · CC BY 2.0 · image redimensionnée', commons('IMac G4 and keyboard.jpg')],
      ['imac-face.webp', 'Vue frontale de l’iMac allumé, avec son clavier et sa souris', 'Bishonen, attribution indiquée sur Wikimedia Commons · domaine public', commons('IMac G4 sunflower1.jpg')],
      ['imac-articulation.webp', 'Détail arrière de l’articulation entre le bras et l’écran', 'Maxime Bober · CC BY 2.0', commons('Back iMac G4.jpg')],
      ['imac-dessus.webp', 'Vue de dessus. L’écran plat et le socle arrondi occupent deux plans distincts.', 'Bishonen, attribution indiquée sur Wikimedia Commons · domaine public', commons('IMac G4 sunflower3.jpg')],
    ],
  },
  {
    id: 'ipod', title: 'Apple iPod — première génération', year: 2001, category: 'Audio',
    creator: 'Apple', maker: 'Apple Computer',
    materials: 'Façade en plastique blanc, dos en acier inoxydable et écran monochrome',
    dimensions: '102 × 62 × 20 mm environ', price: '79,00 €',
    context: 'En octobre 2001, Apple présente un baladeur doté d’un disque dur de 5 Go. Le transfert s’effectue par FireWire et la synchronisation avec iTunes prend en charge la copie des morceaux et des listes de lecture depuis le Mac.',
    analysis: 'La molette concentre le geste de navigation. Un mouvement circulaire permet de parcourir une longue liste d’albums, tandis que le bouton central valide le choix. L’écran et la molette se partagent la face avant et la façade monochrome rend cette organisation lisible.',
    importance: 'L’iPod fait de la bibliothèque musicale une collection que l’on transporte et que l’on parcourt sur soi. La synchronisation relie deux usages quotidiens, la gestion des morceaux sur ordinateur et leur écoute en déplacement.',
    sources: [
      ['Apple — annonce de l’iPod, octobre 2001', 'https://www.apple.com/newsroom/2001/10/23Apple-Presents-iPod/'],
    ],
    images: [
      ['ipod-principal.webp', 'iPod original 5 Go de trois quarts, sur un bureau', 'Blake Patterson · CC BY 2.0', commons('Original iPod 5G (52066067732).jpg')],
      ['ipod-molette.webp', 'Détail de la molette mécanique et de ses quatre boutons', 'pvera · CC BY 2.0', commons('IPod first generation click-wheel-2004-11-30.jpg')],
      ['ipod-interieur.webp', 'iPod démonté lors d’une réparation du port FireWire', 'purecanesugar · CC BY-SA 2.0', commons('Fixing the firewire port of an iPod 1G.jpg')],
      ['ipod-comparaison.webp', 'L’iPod original à droite, comparé à un iPod nano de 2007', 'Gareth Wiscombe · CC BY 2.0', commons('IPod nano 3G black and iPod 1G 5GB-2007-09-11.jpg')],
    ],
  },
  {
    id: 'nokia', title: 'Nokia 7280', year: 2004, category: 'Téléphonie',
    creator: 'Équipe de design Nokia', maker: 'Nokia',
    materials: 'Coque associant surfaces brillantes, détails textiles et écran miroir',
    dimensions: '115 × 32 × 19 mm, téléphone fermé', price: '95,00 €',
    context: 'Nokia présente le 7280 en 2004 au sein d’une collection pensée autour de la mode. Sa silhouette longue et étroite évoque un étui de rouge à lèvres. La gamme s’inspire notamment de l’Art déco.',
    analysis: 'Une molette de sélection remplace le clavier numérique. Cette décision libère de la place sur la façade et renforce la silhouette, mais impose de faire défiler les caractères pour saisir un texte. Éteint, le petit écran fonctionne comme un miroir.',
    importance: 'Le 7280 montre la place de l’accessoire de mode dans la téléphonie des années 2000. Il permet de comparer un appareil qui privilégie la silhouette à un téléphone qui réserve l’essentiel de sa façade à l’interface.',
    sources: [
      ['Nokia — rapport annuel 2004', 'https://www.nokia.com/system/files/files/request-nokia-in-2004-pdf.pdf#page=6'],
      ['Powerhouse — fiche de collection du Nokia 7280', 'https://collection.powerhouse.com.au/object/632003'],
      ['Nokia — mode d’emploi du 7280, copie d’archive', 'https://somanuals.com/html/24/Nokia-7280-User-Manual.html'],
    ],
    images: [
      ['nokia-face.webp', 'Nokia 7280 de face, avec l’écran miroir et la molette', 'Mobile Phone Museum · photographie de collection', nokiaMuseum],
      ['nokia-en-main.webp', 'Le 7280 en main, écran allumé et molette à portée du pouce', 'Pål Berge · CC BY 2.0', commons('Nokia 7280.jpg')],
      ['nokia-dos.webp', 'Dos du 7280, avec son étiquette textile rouge', 'Mobile Phone Museum · photographie de collection', nokiaMuseum],
      ['nokia-profil.webp', 'Vue de profil, où l’on distingue la faible épaisseur du téléphone', 'Mobile Phone Museum · photographie de collection', nokiaMuseum],
    ],
  },
  {
    id: 'dyson-dc11', title: 'Dyson DC11 Télescope', year: 2004, category: 'Électroménager',
    creator: 'Équipe de conception Dyson', maker: 'Dyson',
    materials: 'Plastique ABS et polycarbonate',
    dimensions: '42 × 30 × 33 cm', price: '85,00 €',
    context: 'Conçu en 2003 et lancé en avril 2004 selon l’APCI, le DC11 adapte l’aspiration sans sac à un aspirateur-traîneau compact. Dyson travaille la forme de l’appareil pour qu’il puisse se ranger dans un espace réduit ou sur une étagère.',
    analysis: 'Le tube télescopique sert aussi de poignée, et le flexible se range autour du corps de l’appareil. Le bac transparent permet de voir quand le vider. Son fond s’ouvre par un bouton, qui déplace le geste de vidage au-dessus de la poubelle.',
    importance: 'Le DC11 montre comment le rangement et l’entretien peuvent déterminer la forme d’un objet domestique. La différence entre la silhouette compacte au repos et l’appareil déployé est particulièrement lisible sur les dessins techniques.',
    sources: [
      ['APCI — fiche du DC11 Télescope, Observeur du design 2005', 'https://archive.apci-design.fr/realisation/1974.html'],
      ['Carolina Gill et Blaine Lilly — étude de conception, figure 4', 'https://www.designsociety.org/download-publication/28431/integrating_design_and_engineering_ii_product_architecture_and_product_design#page=5'],
    ],
    images: [
      ['dyson-dc11.png', 'DC11 en configuration de rangement, flexible enroulé', 'Archives de l’APCI · dossier Dyson France · photographie redimensionnée', 'https://archive.apci-design.fr/realisation/1974.html'],
      ['dyson-dc11-configurations.png', 'Configurations rangée et déployée du DC11', 'Illustrations Dyson reproduites par Carolina Gill et Blaine Lilly · figure 4 (2007)', 'https://www.designsociety.org/download-publication/28431/integrating_design_and_engineering_ii_product_architecture_and_product_design#page=5'],
      ['dyson-transport.webp', 'La poignée télescopique permet de transporter l’aspirateur rangé', 'Dyson · extrait illustré du manuel du DC11', `${dysonManual}#page=8`],
      ['dyson-vidage.webp', 'Le fond du collecteur s’ouvre au-dessus de la poubelle', 'Dyson · extrait illustré du manuel du DC11', `${dysonManual}#page=9`],
    ],
  },
  {
    id: 'wii', title: 'Nintendo Wii — RVL-001', year: 2006, category: 'Jeux vidéo',
    creator: 'Équipe de conception Nintendo', maker: 'Nintendo Co., Ltd.',
    materials: 'Coques en plastique, capteurs dans la télécommande et barre de détection infrarouge',
    dimensions: '157 × 215,4 × 44 mm environ, sans socle', price: '69,00 €',
    context: 'La Wii est lancée en 2006. La Wii Remote détecte certains mouvements et permet de viser l’écran avec la barre de détection. Wii Sports présente cette manière de jouer par des gestes familiers, comme servir au tennis ou lancer une boule de bowling.',
    analysis: 'La télécommande évoque un objet connu du salon. Elle peut être tenue d’une main pour pointer ou mimer un geste, ou à l’horizontale pour retrouver la prise d’une manette. Le boîtier de la console est compact et peut s’installer debout ou à plat.',
    importance: 'La main, le bras et l’espace devant l’écran participent à l’interface. La Wii rend ces gestes lisibles pour les personnes qui regardent, ce qui facilite la prise en main à plusieurs dans un salon.',
    sources: [
      ['Nintendo — dates de lancement, exercice 2007', 'https://www.nintendo.co.jp/ir/pdf/2007/070427e.pdf#page=9'],
      ['Nintendo — manuel de la Wii', 'https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/WiiOpMn_EN_setup?_a=DATC1RAAZAA0'],
      ['Nintendo — dimensions et fiche technique du RVL-001', 'https://www.nintendo.co.jp/wii/support/pdf/wiimanual_setup.pdf#page=36'],
    ],
    images: [
      ['wii-console.webp', 'Wii blanche sur son socle, avec la Wii Remote', evan, commons('Wii-Console.png')],
      ['wii-manettes.webp', 'Wii Remote et Nunchuk connectés, avec leurs commandes respectives', evan, commons('Nintendo-Wii-Remote-wNunchuk.jpg')],
      ['wii-en-main.webp', 'Prise en main à deux mains, avec dragonne au poignet', evan, commons('Wiimote-in-Hands.jpg')],
      ['wii-connectique.webp', 'Arrière de la console, avec ses ports USB et la prise de la barre de détection', evan, commons('Wii-Console-Back.jpg')],
    ],
  },
  {
    id: 'iphone', title: 'Apple iPhone — première génération', year: 2007, category: 'Téléphonie',
    creator: 'Apple', maker: 'Apple Inc.',
    materials: 'Façade en verre et dos combinant aluminium et plastique',
    dimensions: '115 × 61 × 11,6 mm environ', price: '129,00 €',
    context: 'Apple présente son premier iPhone en janvier 2007. L’appareil réunit téléphone, lecteur musical et navigation web. Il est commercialisé aux États-Unis en juin de la même année.',
    analysis: 'L’écran tactile occupe la majeure partie de la façade. Chaque application affiche ses propres commandes et le clavier apparaît au besoin. Le bouton physique sous l’écran offre un repère stable pour revenir à l’accueil.',
    importance: 'Le premier iPhone permet d’observer le déplacement du design de la façade vers celui de l’interface logicielle. La comparaison avec le Nokia 7280 montre deux façons de libérer l’objet du clavier numérique, par la molette ou par l’écran.',
    sources: [
      ['Apple — présentation de l’iPhone, janvier 2007', 'https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/'],
    ],
    images: [
      ['iphone-allume.webp', 'iPhone 8 Go de première génération, avec l’écran allumé sous iPhone OS 3.1.3', `${iphonePhoto} · CC BY-SA 3.0`, commons('Apple iPhone 2G 8GB (16).jpg')],
      ['iphone-dos.webp', 'Dos en aluminium et partie inférieure en plastique noir', `${iphonePhoto} · CC BY-SA 3.0`, commons('Apple iPhone 2G 8GB (10).jpg')],
      ['iphone-box.png', 'iPhone dans son emballage d’origine', `${iphonePhoto} · CC BY-SA 4.0 · image redimensionnée`, commons('Apple iPhone 2G 8GB (02).jpg')],
      ['iphone-chargeur.webp', 'Chargeur et câble de données à connecteur 30 broches', `${iphonePhoto} · CC BY-SA 3.0`, commons('Apple iPhone 2G 8GB - cable.jpg')],
    ],
  },
  {
    id: 'xo', title: 'One Laptop per Child — XO', year: 2007, category: 'Informatique',
    creator: 'Yves Béhar, fuseproject et l’équipe One Laptop per Child', maker: 'Quanta Computer, pour One Laptop per Child',
    materials: 'Coque en plastique, clavier protégé et écran LCD à deux modes d’affichage',
    dimensions: '242 × 228 × 32 mm, ordinateur fermé', price: '58,00 €',
    context: 'Le XO est développé pour One Laptop per Child et distribué à partir de 2007. Le projet vise à fournir des ordinateurs à des enfants dans des contextes où les conditions de transport, de connexion et d’alimentation varient.',
    analysis: 'La poignée fait partie de la coque et les deux antennes vertes se rabattent contre l’écran. L’affichage peut passer de la couleur à un mode monochrome lisible en plein soleil. Ces choix rendent visibles les usages hors de la salle de classe comme en intérieur.',
    importance: 'Le XO propose une autre image du portable en partant de la taille des mains, de la lecture en extérieur et des trajets d’un enfant. Le SFMOMA conserve un exemplaire dans sa collection d’architecture et de design.',
    sources: [
      ['fuseproject — étude de conception du XO', 'https://fuseproject.com/case-studies/laptop/'],
      ['SFMOMA — fiche de collection du XO, 2007', 'https://www.sfmoma.org/artwork/2008.83.A-B/'],
      ['One Laptop per Child — caractéristiques du XO-1', 'https://wiki.laptop.org/go/Hardware_specification'],
    ],
    images: [
      ['xo-ouvert.webp', 'XO-1 ouvert, avec ses antennes déployées et son clavier vert', 'Felix Winkelnkemper · CC BY-SA 4.0', commons('OLPC Computer - 1.jpg')],
      ['xo-ferme.webp', 'XO-1 fermé, avec sa poignée intégrée à la coque', 'Raymond Somers · CC BY 2.5', commons('Onelaptop.png')],
      ['xo-mode-lecture.webp', 'Écran rabattu sur le clavier pour utiliser le XO en mode liseuse', 'Christopher Blizzard · CC BY-SA 2.0', commons('OLPC-Laptop in E-Book Mode.jpg')],
      ['xo-ecole.webp', 'Utilisation du XO à l’école technique Saint-Joseph', 'Oscarrw · CC BY-SA 4.0', commons('OLPC XO computer at work at Ste. Joseph Technical School.jpg')],
    ],
  },
];
