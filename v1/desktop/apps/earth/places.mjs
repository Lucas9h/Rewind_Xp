function earthPhotoData(title, palette, landmark, city){
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 250">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${palette[0]}"/>
        <stop offset="58%" stop-color="${palette[1]}"/>
        <stop offset="100%" stop-color="${palette[2]}"/>
      </linearGradient>
      <linearGradient id="ground" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${palette[3]}"/>
        <stop offset="100%" stop-color="${palette[4]}"/>
      </linearGradient>
    </defs>
    <rect width="420" height="250" fill="url(#sky)"/>
    <rect y="168" width="420" height="82" fill="url(#ground)"/>
    <circle cx="338" cy="46" r="23" fill="rgba(255,255,255,.75)"/>
    <g fill="rgba(255,255,255,.24)">
      <ellipse cx="94" cy="76" rx="72" ry="24"/><ellipse cx="206" cy="58" rx="56" ry="18"/>
    </g>
    <g fill="rgba(16,28,46,.72)">${landmark}</g>
    <rect x="0" y="207" width="420" height="43" fill="rgba(255,255,255,.16)"/>
    <text x="18" y="224" font-size="23" font-family="Tahoma, Arial, sans-serif" fill="#ffffff" font-weight="700">${title}</text>
    <text x="18" y="241" font-size="13" font-family="Tahoma, Arial, sans-serif" fill="#eef5ff">${city}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const commonsPhoto = (id, file, alt, credit, license, licenseUrl, resized = true) => ({
  src: `/assets/images/earth/${id}.jpg`,
  alt,
  caption: alt,
  credit,
  source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
  license,
  licenseUrl,
  resized,
});

const ccBy2 = 'https://creativecommons.org/licenses/by/2.0/';
const ccBySa3 = 'https://creativecommons.org/licenses/by-sa/3.0/';

export const places = [
    {id:'disney',name:'Walt Disney Concert Hall',city:'Los Angeles, États-Unis',lat:34.0554,lon:-118.2498,year:'2003',architect:'Frank Gehry',category:'Architecture culturelle',text:'Inaugurée en 2003, cette salle de concert est emblématique des formes sculpturales et des surfaces métalliques associées au déconstructivisme de Gehry.',detail:'Son enveloppe en acier inoxydable transforme le bâtiment en véritable signal urbain. Elle permet d’aborder les questions de matérialité, d’icône architecturale et de rapport entre image et espace public.',
    images: [
      commonsPhoto('disney', 'WaltDisneyConcertHall.jpeg', 'Volumes métalliques du Walt Disney Concert Hall', 'Jon Sullivan', 'Domaine public', null, false),
    ],photo:earthPhotoData('Walt Disney Concert Hall',['#7da5dd','#5477b5','#20335f','#7b858d','#575f69'],'<path d="M90 172h145l36-78 28 78h33v18H90z"/><path d="M118 172c20-55 27-98 67-126-7 36 21 51 36 94-23-9-42 2-58 32z"/><path d="M233 172c12-39 34-67 55-95-2 30 17 48 22 95z"/>','Los Angeles · 2003')},
    {id:'gherkin',name:'30 St Mary Axe — The Gherkin',city:'Londres, Royaume-Uni',lat:51.5145,lon:-0.0803,year:'2004',architect:'Foster + Partners',category:'Tour / high-tech',text:'Ce gratte-ciel achevé en 2004 se distingue par sa silhouette fuselée, sa structure diagonale et une conception attentive aux performances environnementales.',detail:'La tour permet d’évoquer la montée d’une architecture high-tech plus durable, ainsi que la place des grands marqueurs de skyline dans l’identité des métropoles.',
    images: [
      commonsPhoto('gherkin', 'London_UK_Gherkin-01.jpg', 'Silhouette du Gherkin et trame diagonale de sa façade', 'CEphoto, Uwe Aranas', 'CC BY-SA 3.0', ccBySa3),
    ],photo:earthPhotoData('30 St Mary Axe — The Gherkin',['#88b9ef','#5f8fca','#24477f','#8c959e','#5c636b'],'<ellipse cx="216" cy="106" rx="54" ry="95"/><path d="M216 18c26 18 42 53 42 90 0 29-9 47-18 64H192c-9-17-18-35-18-64 0-37 16-72 42-90z" fill="rgba(18,39,62,.55)"/><g stroke="rgba(255,255,255,.18)" stroke-width="3" fill="none"><path d="M176 42l79 106"/><path d="M170 70l93 89"/><path d="M170 100l90 63"/><path d="M250 42l-79 106"/><path d="M257 70l-93 89"/><path d="M260 100l-90 63"/></g>','Londres · 2004')},
    {id:'stadium',name:'Stade national de Pékin',city:'Pékin, Chine',lat:39.9911,lon:116.3907,year:'2008',architect:'Herzog & de Meuron, avec Ai Weiwei comme consultant artistique',category:'Équipement sportif',text:'Construit pour les Jeux olympiques de 2008, le « Nid d’oiseau » se caractérise par son entrelacs spectaculaire d’éléments d’acier.',detail:'Le stade est intéressant pour parler de gigantisme, de structure apparente et de la manière dont un bâtiment devient le symbole d’un événement global.',
    images: [
      commonsPhoto('stadium', "Bird's_Nest,_Beijing_National_Stadium.jpg", 'Vue d’ensemble du Stade national de Pékin', 'Fanghong', 'CC BY-SA 3.0', ccBySa3),
      commonsPhoto('stadium-detail', 'Beijing_Birds_Nest_Closeup.jpg', 'Détail des poutres entrecroisées du Nid d’oiseau', 'Tom Nguyen', 'CC BY 2.0', ccBy2),
    ],photo:earthPhotoData('Stade national de Pékin',['#87add7','#5f83a9','#2d4156','#83796a','#584f45'],'<ellipse cx="210" cy="132" rx="105" ry="54" fill="rgba(38,25,18,.48)"/><ellipse cx="210" cy="132" rx="78" ry="32" fill="rgba(0,0,0,.10)"/><g stroke="rgba(49,32,22,.82)" stroke-width="7" fill="none"><path d="M115 137l187-17"/><path d="M124 106l171 57"/><path d="M135 86l154 85"/><path d="M154 75l125 96"/><path d="M309 139L117 117"/><path d="M286 86L139 165"/><path d="M279 74L154 170"/></g>','Pékin · 2008')},
    {id:'maxxi',name:'MAXXI — Musée national des arts du XXIe siècle',city:'Rome, Italie',lat:41.9271,lon:12.4666,year:'2009',architect:'Zaha Hadid Architects',category:'Musée / architecture fluide',text:'Achevé en 2009 et ouvert au public en 2010, le MAXXI déploie des parcours fluides et des volumes entrelacés qui renouvellent le rapport entre circulation et exposition.',detail:'Le MAXXI permet de montrer l’importance du mouvement, des trajectoires et de l’espace continu dans l’architecture des années 2000.',visualSource:'https://www.maxxi.art/progetto-architettonico/',photo:earthPhotoData('MAXXI — musée du XXIe siècle',['#89a3c8','#677fa6','#33496f','#8b8b8c','#616264'],'<path d="M78 155c35-34 68-54 126-58 51-4 92 5 139 31v25H89z"/><path d="M92 146c33-23 53-36 82-38 32-2 64 10 81 24-18 0-56 7-80 18-17 7-29 17-44 30H92z" fill="rgba(255,255,255,.18)"/><path d="M227 153c20-14 46-22 70-21 14 1 31 6 46 15v8h-99z" fill="rgba(255,255,255,.28)"/>','Rome · 2009')}
  ];
  // Point de transition muséal ajouté sans modifier le globe historique.
  places.push({id:'moma',name:'Museum of Modern Art (MoMA)',city:'New York, États-Unis',lat:40.7614,lon:-73.9776,year:'1929 (institution)',architect:'Plusieurs architectes',category:'Musée et collection de design',text:'Le MoMA est une institution majeure de l’art moderne et du design. Cette localisation sert de transition scénographique depuis la fiche d’objet eBay.',detail:'Le rattachement précis de l’objet choisi à la collection reste à vérifier avant publication.',
    images: [
      commonsPhoto('moma', 'MoMA_exterior_(1629399048).jpg', 'Façade et entrée du Museum of Modern Art', 'Casper Moller', 'CC BY 2.0', ccBy2),
    ],photo:earthPhotoData('MoMA',['#9ab6d5','#7c9fb9','#536a81','#7b8188','#667078'],'<path d="M55 90h300v132H55z"/><path d="M84 125h250v55H84z" fill="#c5d9e6"/>','New York')});
