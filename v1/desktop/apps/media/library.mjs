function photo(id, title, category) {
  const extension = { amelie: 'webp', wire: 'avif' }[id] || 'jpg';
  const type = category === 'Musique' ? 'Pochette' : 'Visuel';
  return { src: `/assets/images/media/${id}-cover.${extension}`, caption: `${type} · ${title}` };
}

// Durées arrondies à la minute (sorties cinéma et albums standard).
const durations = {
  amelie: ['2 h 03', 'https://www.ugc.fr/film.html?id=4110'],
  eternal: ['1 h 48', 'https://www.bbfc.co.uk/release/eternal-sunshine-of-the-spotless-mind-q29sbgvjdglvbjpwwc00otg2mjk'],
  discovery: ['1 h 01', 'https://music.apple.com/us/album/discovery/697194953'],
  'demon-days': ['50 min', 'https://music.apple.com/us/album/demon-days/850571319'],
};

const tracks = {
  amelie: ['video/amelie-poulain-bande-annonce.mp4', 'Bande-annonce'],
  eternal: ['video/eternal-sunshine-bande-annonce-vostf.mp4', 'Bande-annonce VOSTF'],
  lost: ['video/lost-s01-bande-annonce-fr-naftal.mp4', 'Saison 1 · Montage français de Naftal'],
  wire: ['video/the-wire-s01-bande-annonce.mp4', 'Bande-annonce · Saison 1'],
  discovery: ['audio/daft-punk-harder-better-faster-stronger.mp3', 'Harder, Better, Faster, Stronger'],
  'demon-days': ['audio/gorillaz-feel-good-inc.mp3', 'Feel Good Inc.'],
};

export const library = [
  ['amelie', 'Le Fabuleux Destin d’Amélie Poulain', 'Jean-Pierre Jeunet', 2001, 'Cinéma',
    'À Montmartre, Amélie, serveuse dans un café, découvre une boîte de souvenirs derrière un carreau de son appartement. Elle décide de retrouver son propriétaire. Le plaisir qu’elle prend à observer sa réaction l’incite à intervenir discrètement dans la vie de ses voisins. Dès le début du film, Jean-Pierre Jeunet nous présente Amélie à travers les petites sensations auxquelles elle est attentive.',
    'Quand Amélie casse la croûte d’une crème brûlée, le gros plan et le craquement du sucre nous font presque sentir la résistance sous la cuillère. Le film accorde la même attention à une main qui plonge dans un sac de grains. À l’échelle du quartier, la photographie de Bruno Delbonnel et les décors d’Aline Bonetto accordent les rouges, les verts et les jaunes chauds des vêtements et des façades. La voix off énumère ces petits plaisirs avec précision, tandis que la musique de Yann Tiersen donne au récit une légère mélancolie.',
    'Le succès international du film a fait voyager une image très particulière de Paris. En 2002, Amélie remporte quatre César et reçoit cinq nominations aux Oscars. Pour de nombreux spectateurs, les cafés et les rues de Montmartre prennent les couleurs du film. Cette vision chaleureuse a aussi été critiquée pour son côté carte postale. Que laisse-t-on hors champ quand on transforme un quartier habité en décor de conte ?',
    'Unifrance', 'https://www.unifrance.org/film/20864/le-fabuleux-destin-d-amelie-poulain'],
  ['eternal', 'Eternal Sunshine of the Spotless Mind', 'Michel Gondry', 2004, 'Cinéma',
    'Après leur rupture, Clementine fait effacer ses souvenirs de Joel. Lorsqu’il découvre ce qu’elle a fait, Joel entreprend le même traitement. Pendant la nuit, il revit leur histoire à rebours. Les disputes récentes cèdent peu à peu la place aux premières rencontres, et Joel cherche à sauver les souvenirs qui lui reviennent.',
    'La couleur des cheveux de Clementine donne une chronologie au récit. Le vert accompagne la première rencontre sur la plage, le rouge les débuts de la relation et le bleu la période qui suit la rupture. Quand le film passe du bleu à une couleur plus ancienne, on peut situer le souvenir avant même de reconnaître le lieu. Gondry confie ainsi à un détail de costume le rôle qu’aurait pu jouer une date à l’écran.',
    'Dans la culture visuelle des années 2000, Clementine offre un exemple de personnage qu’une seule couleur peut suffire à évoquer. Une silhouette aux cheveux bleus en manteau orange sur une plage d’hiver rappelle aussitôt le film. Sur une affiche ou dans un montage de fans, ce contraste condense en une image le souvenir d’une relation dont le film brouille la chronologie.',
    'Focus Features — Repères visuels', 'https://www.focusfeatures.com/article/focus-15_focus-fridays_eternal-sunshine'],
  ['lost', 'Lost', 'J. J. Abrams, Damon Lindelof et Jeffrey Lieber', 2004, 'Séries',
    'En 2004, le premier épisode de Lost suit les rescapés du vol Oceanic 815 sur une île. La première saison alterne les événements qui suivent le crash et des retours sur la vie des passagers. Le montage français proposé ici rassemble des extraits de cette saison.',
    'Le premier plan de la série cadre un œil qui s’ouvre. Jack aperçoit les bambous au-dessus de lui, puis court jusqu’à la plage. La végétation masque encore l’épave alors que les cris et le bruit du réacteur annoncent déjà la catastrophe. Quand le cadre s’élargit enfin, le spectateur doit repérer les blessés au milieu des débris en même temps que Jack. Ce décalage entre ce qu’on entend et ce qu’on voit installe le suspense dès la première scène.',
    'Entre deux épisodes, les spectateurs de Lost échangeaient leurs théories sur les forums. Un arrêt sur image permettait d’isoler un logo ou une suite de chiffres, puis de partager la capture pour la comparer à d’autres. Le graphisme des accessoires prenait ainsi une seconde vie en ligne. Un détail aperçu quelques secondes à la télévision pouvait occuper les discussions de toute une semaine.',
    'Television Academy — Entretien avec J. J. Abrams', 'https://www.televisionacademy.com/features/news/online-originals/lost-jj-abrams'],
  ['wire', 'The Wire', 'David Simon', 2002, 'Séries',
    'À Baltimore, une équipe de policiers tente de comprendre comment Avon Barksdale dirige son réseau de trafic de drogue. La première saison de The Wire suit aussi les jeunes qui travaillent pour lui. Les enquêteurs doivent identifier les personnes derrière les voix, les surnoms et les numéros interceptés.',
    'Dans la cour des immeubles, les déplacements et les regards suffisent souvent à comprendre qui surveille les accès et qui donne les ordres. Au commissariat, les policiers fixent des portraits au mur et tracent des liens entre eux. La série montre ainsi deux façons de lire le même réseau. Le tableau rend la hiérarchie visible, mais il faut retourner dans la cour pour saisir les hésitations et les loyautés de chacun.',
    'Au fil des saisons, la série relie les rues de Baltimore au port, aux écoles, à la mairie et à la presse locale. Le spectateur retrouve certains personnages dans des lieux dont il connaît désormais les règles. Cette familiarité avec la ville donne au feuilleton policier une portée sociale. On voit comment une décision prise dans un bureau change le quotidien de tout un quartier.',
    'HBO — The Wire', 'https://www.hbo.com/the-wire'],
  ['discovery', 'Discovery', 'Daft Punk', 2001, 'Musique',
    'En 2001, Daft Punk publie Discovery. Deux ans plus tard, les quatorze morceaux de l’album accompagnent Interstella 5555, un film d’animation conçu avec Leiji Matsumoto. Dans le film, Harder, Better, Faster, Stronger accompagne la transformation de musiciens extraterrestres en vedettes de la pop terrestre.',
    'Sur la pochette noire, les reflets colorés du logo donnent aux lettres irrégulières l’épaisseur du métal poli. Le morceau joue sur une transformation comparable. Une voix prononce des mots bien distincts, puis leurs syllabes sont découpées, répétées et déplacées jusqu’à former une mélodie. La trace du geste manuscrit reste visible dans le chrome, comme celle de la parole dans le son électronique.',
    'Avec Interstella 5555, la musique électronique française et l’animation japonaise se rencontrent autour d’un album entier. Les clips que le public pouvait découvrir séparément deviennent les épisodes d’une seule aventure. Retrouver les mêmes personnages d’un morceau à l’autre donne envie de suivre le disque dans l’ordre pour connaître la suite de leur histoire.',
    'Daft Punk — Discovery', 'https://daftpunk.com/discovery/'],
  ['demon-days', 'Demon Days', 'Gorillaz', 2005, 'Musique',
    'Avec Gorillaz, le musicien Damon Albarn et le dessinateur Jamie Hewlett donnent à un groupe virtuel une identité qui traverse les pochettes et les clips. Sur Demon Days, leur deuxième album, les quatre personnages apparaissent côte à côte. Le morceau proposé ici, Feel Good Inc., fait aussi entendre les rappeurs de De La Soul.',
    'La pochette divise le carré en quatre portraits de profil. Même orientation, même échelle, même fond clair. Cette répétition fait ressortir les différences de silhouette, des mèches dressées de 2-D au casque de Noodle. Le cadre noir réunit les quatre cases comme une planche de bande dessinée. Dans Feel Good Inc., le contraste entre le rire, le rap et le refrain chanté donne lui aussi l’impression que plusieurs personnages se relaient.',
    'Que reconnaît-on d’un groupe quand les musiciens qui jouent changent d’un morceau à l’autre ? Sur Demon Days, ce sont les quatre personnages de Jamie Hewlett qui assurent cette continuité. Leurs visages passent de la pochette aux clips et aux affiches. Gorillaz donne ainsi au dessin un rôle habituellement tenu par les portraits photographiques des vedettes de la pop.',
    'Gorillaz — discographie', 'https://gorillaz.com/?frontpage=true'],
].map(([id, title, creator, year, category, context, analysis, culturalImportance, sourceLabel, source]) => ({
  id, title, creator, year, category, context, analysis, culturalImportance, sourceLabel, source, photo: photo(id, title, category),
  duration: durations[id]?.[0], durationSource: durations[id]?.[1],
  groupAnalysis: id === 'amelie' ? 'https://www.figma.com/slides/pjvv2S8lnBPgXyRvkfRoib?node-id=18-5958' : undefined,
  track: tracks[id] && { src: '/assets/media/' + tracks[id][0], label: tracks[id][1] },
}));
