const images = {
  eternal: ['Michel Gondry en 2008', 'Collaborationfoundation', 'Michel_gondry.jpg', 'by-sa/3.0'],
  matrix: ['Lana et Lilly Wachowski au Fantastic Fest en 2012', 'Anna Hanks', 'Wachowskis,_Fantastic_Fest,_Cloud_Atlas.jpg', 'by/2.0'],
  lost: ['Participants à la table ronde de Lost au Comic-Con de San Diego en 2009', 'Ewen Roberts', 'Josh,_Carlton,_Nestor_and_Dominic_Lost_Comic_Con_2009.jpg', 'by/2.0'],
  wire: ['David Simon à la cérémonie des Peabody Awards en 2004', 'Peabody Awards', 'David_Simon,_May_2004_(2).jpg', 'by/2.0'],
  discovery: ['Daft Punk sur scène à Coachella en 2006', 'Marcelo Teson', 'Daft_punk_at_coachella.jpg', 'by/2.0'],
  'demon-days': ['Damon Albarn avec Gorillaz au BUE Festival en 2017', 'leonardo samrani', 'Gorillaz_-_Damon_Albarn_(43302476612).jpg', 'by/2.0'],
};

function photo(id) {
  const [caption, credit, file, license] = images[id];
  return {
    src: `/assets/images/media/${id}.jpg`,
    caption,
    credit,
    source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
    license: license.replace('by-sa/', 'CC BY-SA ').replace('by/', 'CC BY '),
    licenseUrl: `https://creativecommons.org/licenses/${license}/`,
  };
}

export const library = [
  ['eternal', 'Eternal Sunshine of the Spotless Mind', 'Michel Gondry', 2004, 'Cinéma',
    'Le récit passe d’un souvenir à un autre pendant l’effacement de la relation de Joel et Clementine. Les ruptures spatiales et temporelles donnent une forme visible à l’oubli.',
    'Repère ce qui disparaît dans le cadre et à quel moment le montage change d’espace. Ces coupures font éprouver au spectateur la perte de repères du personnage.',
    'AFI Catalog', 'https://catalog.afi.com/Catalog/MovieDetails/54370'],
  ['matrix', 'The Matrix Reloaded', 'Lana et Lilly Wachowski', 2003, 'Cinéma',
    'Le deuxième film prolonge l’imaginaire de la simulation par les interfaces, le traitement numérique des corps et la chorégraphie des combats.',
    'Observe les passages où un corps semble défier la gravité. La mise en scène propose une manière de rendre visibles les règles d’un monde simulé.',
    'Warner Bros.', 'https://www.warnerbros.com/movies/matrix-reloaded'],
  ['lost', 'Lost', 'J. J. Abrams, Damon Lindelof et Jeffrey Lieber', 2004, 'Séries',
    'La série alterne la vie sur l’île et les récits individuels des survivants. Sa diffusion s’étend progressivement à plusieurs supports, dont ABC.com, iTunes et les podcasts.',
    'Observe comment un objet ou un signe revient d’un épisode à l’autre. Sa répétition peut orienter l’attention et alimenter des interprétations entre les épisodes.',
    'Disney — rapport annuel 2006', 'https://thewaltdisneycompany.com/app/uploads/WDC-AR-2006.pdf#page=34'],
  ['wire', 'The Wire', 'David Simon', 2002, 'Séries',
    'Située à Baltimore, la série déplace le point de vue entre les habitants, la police et d’autres institutions.',
    'Compare la manière dont un même quartier est cadré selon le personnage suivi. Les lieux aident à lire les rapports entre les groupes, au-delà de l’intrigue policière.',
    'HBO — catalogue des séries', 'https://www.hbo.com/series'],
  ['discovery', 'Discovery', 'Daft Punk', 2001, 'Musique',
    'L’album devient la bande-son d’Interstella 5555, un film d’animation réalisé en collaboration avec Leiji Matsumoto.',
    'Le même morceau peut se lire comme une chanson autonome et comme le support d’une scène animée. Compare les informations que produisent le rythme et celles qu’ajoute l’image.',
    'Daft Punk — Discovery', 'https://daftpunk.com/discovery/'],
  ['demon-days', 'Demon Days', 'Gorillaz', 2005, 'Musique',
    'L’album s’inscrit dans l’univers du groupe fictionnel Gorillaz, où musique, personnages dessinés et clips se complètent.',
    'Compare une pochette et un clip. La silhouette, les couleurs et les expressions permettent de reconnaître les personnages d’un support à l’autre.',
    'Gorillaz — discographie', 'https://gorillaz.com/?frontpage=true'],
].map(([id, title, creator, year, category, context, analysis, sourceLabel, source]) => ({
  id, title, creator, year, category, context, analysis, sourceLabel, source, photo: photo(id),
}));
