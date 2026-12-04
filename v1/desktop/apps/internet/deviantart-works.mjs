const archive = [
  ['london', 'London Eye au crépuscule', 'Ville et reportage', 'Diliff', 2006, 'London Eye Twilight April 2006.jpg', 'by-sa/3.0',
    'La grande roue photographiée depuis l’arrière, avec les arbres éclairés qui bordent l’allée.',
    'La pose longue fait ressortir les éclairages. Le cercle chaud de la roue et les points bleus des arbres organisent une composition presque symétrique.'],
  ['shibuya', 'Traversée de Shibuya', 'Ville et reportage', 'Michael Day', 2008, 'Shibuya Crossing (2562167490).jpg', 'by/2.0',
    'Un carrefour de Tokyo vu en plongée, entre enseignes lumineuses, piétons et voitures.',
    'Les lignes de la chaussée convergent vers la foule. Le flou des passants évoque le mouvement, tandis que les écrans et les façades structurent le cadre.'],
  ['portrait', 'Portrait en noir et blanc', 'Ville et reportage', 'Reid Parham (Parhamr)', 2005, 'ReidParham bwPortrait.jpg', 'pd',
    'Portrait de Reid Parham, cadré verticalement, le visage tourné vers l’objectif.',
    'La lumière accroche un côté du visage. Le premier plan assombri et l’arrière-plan clair concentrent le regard sur les yeux.'],
  ['antelope', 'Détroit de grès', 'Nature et paysage', 'Moondigger', 2005, 'Lower antelope 1 md.jpg', 'by-sa/2.5',
    'Les parois de Lower Antelope Canyon, en Arizona, photographiées depuis l’intérieur du canyon.',
    'Le cadre vertical suit les parois. Les plis du grès construisent des plans successifs que la lumière distingue par des tons ocre, rouille et brun.'],
  ['skogafoss', 'Arc-en-ciel en Islande', 'Nature et paysage', 'Hansueli Krapf (Simisa)', 2008, '2008-05-24 17 59 26 Iceland-Eyvindarhólar.jpg', 'by-sa/3.0',
    'Un arc-en-ciel se dessine dans les embruns, devant une paroi rocheuse et un sol sombre.',
    'La diagonale du spectre traverse le cadre. Sa saturation contraste avec la brume grise et le vert sombre de la roche.'],
  ['serengeti', 'Un éléphant dans le Serengeti', 'Nature et paysage', 'Yathin S Krishnappa', 2009, 'Loxodonta africana (Serengeti, 2009).jpg', 'by-sa/3.0',
    'Un éléphant d’Afrique photographié debout dans les herbes sèches du Serengeti.',
    'Les bandes horizontales du paysage isolent le sujet. La courbe de la trompe et la texture de la peau se détachent sur le fond plus uniforme.'],
  ['saltique', 'Face à une araignée sauteuse', 'Nature et paysage', 'Harald Hoyer', 2008, 'Jumping Spider (2780276275).jpg', 'by-sa/2.0',
    'Une araignée sauteuse photographiée en gros plan, de face, sur une surface orangée.',
    'La faible profondeur de champ atténue les pattes et le fond. Le contraste entre les yeux nets et les zones floues donne un point d’accroche précis.'],
  ['saturn', 'Dans l’ombre de Saturne', 'Image scientifique et 3D', 'NASA/JPL/Space Science Institute', 2006, 'Saturn eclipse.jpg', 'nasa',
    'Mosaïque d’images prises par la sonde Cassini quand Saturne masque le Soleil, le 15 septembre 2006.',
    'Le contre-jour rend visibles des parties peu lumineuses des anneaux. Le disque sombre au centre donne l’échelle de la mosaïque et contraste avec les lignes fines.'],
  ['bunny', 'Big Buck Bunny — Portrait', 'Image scientifique et 3D', '© Blender Foundation | www.bigbuckbunny.org', 2008, 'Big.Buck.Bunny.-.Bunny.Portrait.png', 'by/3.0',
    'Image de Big Buck Bunny, court métrage d’animation 3D de la Blender Foundation diffusé en 2008.',
    'Les oreilles prolongent le cadrage vertical et la texture du pelage répond au rendu flou du fond. Les joues et les yeux donnent au personnage une expression lisible à petite taille.'],
];

export const archiveWorks = archive.map(([id, title, group, author, year, file, license, description, analysis]) => ({
  id, title, group, author, year, description, analysis,
  type: id === 'bunny' ? 'Animation 3D' : id === 'saturn' ? 'Imagerie spatiale' : 'Photographie',
  image: `/assets/images/deviantart/${id}.jpg`,
  thumbnail: `/assets/images/deviantart/thumbs/${id}.jpg`,
  source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`,
  license: license === 'nasa' ? 'Domaine public (États-Unis)'
    : license === 'pd' ? 'Domaine public'
      : license.replace('by-sa/', 'CC BY-SA ').replace('by/', 'CC BY '),
  licenseUrl: license === 'nasa' ? 'https://www.nasa.gov/nasa-brand-center/images-and-media/'
    : license === 'pd' ? null : `https://creativecommons.org/licenses/${license}/`,
}));
