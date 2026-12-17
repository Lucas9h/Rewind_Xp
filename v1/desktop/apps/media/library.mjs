function photo(id, title, category) {
  const extension = { amelie: 'webp', wire: 'avif' }[id] || 'jpg';
  const type = category === 'Musique' ? 'Pochette' : 'Visuel';
  return { src: `/assets/images/media/${id}-cover.${extension}`, caption: `${type} · ${title}` };
}

// Durées arrondies à la minute (sorties cinéma et albums standard).
const durations = {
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
    'À Montmartre, Amélie intervient en secret dans la vie de ses voisins. Les gros plans sur les objets et les couleurs saturées donnent au quartier l’allure d’un décor de conte.',
    'Repère les touches de rouge et de vert dans la bande-annonce. Comment guident-elles ton regard d’un plan à l’autre ?',
    'Unifrance', 'https://www.unifrance.org/film/20864/le-fabuleux-destin-d-amelie-poulain'],
  ['eternal', 'Eternal Sunshine of the Spotless Mind', 'Michel Gondry', 2004, 'Cinéma',
    'Le récit passe d’un souvenir à un autre pendant l’effacement de la relation de Joel et Clementine. Les ruptures spatiales et temporelles donnent une forme visible à l’oubli.',
    'Repère ce qui disparaît dans le cadre et à quel moment le montage change d’espace. Ces coupures font éprouver au spectateur la perte de repères du personnage.',
    'AFI Catalog', 'https://catalog.afi.com/Catalog/MovieDetails/54370'],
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
  id, title, creator, year, category, context, analysis, sourceLabel, source, photo: photo(id, title, category),
  duration: durations[id]?.[0], durationSource: durations[id]?.[1],
  track: tracks[id] && { src: '/assets/media/' + tracks[id][0], label: tracks[id][1] },
}));
