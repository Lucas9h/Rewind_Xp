const objects = [
  ['imac', 'Apple iMac G4', 2002, 'Apple', 'Informatique', 'Polycarbonate, métal, verre', '149,00 €',
    'L’écran plat est porté par un bras articulé fixé à une base hémisphérique. Apple réunit dans le même ordinateur des outils destinés à la musique, à la photo et au montage domestique.',
    'La base rassemble les composants et dégage l’écran. Le bras rend visible le geste d’orienter l’affichage et donne à l’ordinateur une silhouette proche de celle d’une lampe.',
    'Apple — présentation de l’iMac', 'https://www.apple.com/uk/newsroom/2002/01/07Apple-Unveils-the-New-iMac/'],
  ['ipod', 'Apple iPod (1re génération)', 2001, 'Apple', 'Audio', 'Polycarbonate, acier inoxydable', '79,00 €',
    'Apple lance un lecteur de poche associé à iTunes et capable d’emporter jusqu’à un millier de morceaux.',
    'L’écran organise la collection en listes et la molette permet de la parcourir avec le pouce. La navigation devient aussi importante que la miniaturisation du lecteur.',
    'Apple — présentation de l’iPod', 'https://www.apple.com/newsroom/2001/10/23Apple-Presents-iPod/'],
  ['wii', 'Nintendo Wii', 2006, 'Nintendo', 'Jeux vidéo', 'Plastique et composants électroniques', '65,00 €',
    'Le premier modèle sort en novembre 2006. La télécommande Wii introduit de nouveaux gestes dans les jeux de salon.',
    'La manette évoque une télécommande familière. Son format à une main donne une place centrale au pointage et au mouvement.',
    'Nintendo — les modèles de Wii', 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/2650/~/what-is-the-difference-between-the-models-of-wii-consoles'],
  ['ghost', 'Louis Ghost', 2002, 'Philippe Starck / Kartell', 'Mobilier', 'Polycarbonate transparent', '180,00 €',
    'Kartell produit cette chaise en injectant du polycarbonate dans un seul moule. Le dossier reprend la silhouette d’un siège Louis XV.',
    'La transparence rend la silhouette classique moins imposante dans une pièce. L’objet rapproche une référence historique d’un procédé industriel.',
    'Kartell — Louis Ghost', 'https://www.kartell.com/us/en/ktus/shop/product/louis-ghost/karg4853b4'],
  ['nokia', 'Nokia 7280', 2004, 'Nokia', 'Téléphonie', 'Plastique, métal', '45,00 €',
    'Le 7280 appartient à la Fashion Collection de Nokia, inspirée de l’Art déco. Son format coulissant est dépourvu de clavier numérique.',
    'Le boîtier allongé et le traitement des finitions rapprochent le téléphone d’un accessoire de mode. La suppression du clavier change aussi la manière de composer un numéro.',
    'Nokia — rapport annuel 2004', 'https://www.nokia.com/system/files/files/request-nokia-in-2004-pdf.pdf#page=6'],
  ['xo', 'OLPC XO-1', 2007, 'One Laptop per Child / fuseproject', 'Informatique', 'Plastique et électronique', '95,00 €',
    'One Laptop per Child et fuseproject conçoivent un ordinateur portable pour l’apprentissage des enfants.',
    'La poignée, les zones colorées et les antennes rabattables rendent les éléments à manipuler faciles à repérer. Ces choix donnent à l’ordinateur une identité adaptée à son usage scolaire.',
    'fuseproject — conception du XO', 'https://fuseproject.com/case-studies/laptop/'],
].map(([id, title, year, creator, category, materials, price, context, analysis, sourceLabel, source]) => ({
  id, title, year, creator, category, materials, price, context, analysis, sourceLabel, source,
}));

const catalogAddress = 'rewind://ebay';
const header = `<header class="market-header">
  <strong>eBay</strong>
  <a href="${catalogAddress}" data-ie-action="ebay">Catalogue</a>
  <a href="rewind://accueil" data-ie-action="home">Accueil Rewind XP</a>
</header>`;
const detailCaptions = {
  imac: 'Détail du bras articulé',
  ipod: 'Détail de la molette',
  wii: 'Détail de la télécommande',
  ghost: 'Détail du dossier et de l’assise',
  nokia: 'Détail de la commande circulaire',
  xo: 'Détail de la poignée',
};
const imagePath = (object, view) => `/assets/images/ebay/${object.id}-${view}.png`;
const categories = [...new Set(objects.map(object => object.category))];

export const ebayPages = [
  {
    key: 'ebay',
    title: 'eBay — Objets de design',
    address: catalogAddress,
    html: `<section class="market-archive" data-ie-page="ebay" hidden>
      ${header}
      <div class="market-body">
        <h1 tabindex="-1">Objets de design des années 2000</h1>
        <form class="market-search" role="search" aria-label="Recherche dans le catalogue eBay">
          <label>Rechercher un objet <input type="search" name="query"></label>
          <label>Catégorie <select name="category"><option value="">Toutes</option>${categories.map(category => `<option>${category}</option>`).join('')}</select></label>
          <button type="submit">Rechercher</button>
        </form>
        <p class="market-results" role="status">${objects.length} annonces</p>
        <ul class="market-list">
          ${objects.map(object => `<li data-market-object="${object.id}">
            <a class="market-thumbnail" href="${catalogAddress}/${object.id}" data-ie-action="ebay-${object.id}" aria-label="Voir ${object.title}">
              <img src="${imagePath(object, 'object')}" alt="" width="720" height="460" loading="lazy">
            </a>
            <div><h2><a href="${catalogAddress}/${object.id}" data-ie-action="ebay-${object.id}">${object.title}</a></h2>
            <p>${object.category} · ${object.year}</p></div>
            <span class="market-price"><b>${object.price}</b><small>Prix fictif</small></span>
          </li>`).join('')}
        </ul>
      </div>
    </section>`,
  },
  ...objects.map(object => ({
    key: `ebay-${object.id}`,
    title: object.title,
    address: `${catalogAddress}/${object.id}`,
    html: `<article class="market-archive" data-ie-page="ebay-${object.id}" hidden>
      ${header}
      <div class="market-body">
        <p>${object.category} · Annonce d’archive</p>
        <h1 tabindex="-1">${object.title}</h1>
        <div class="market-details">
          <div class="market-gallery" role="group" aria-label="Galerie du produit">
            ${[['object', 'Vue d’ensemble'], ['detail', detailCaptions[object.id]]].map(([view, caption], index) => `<figure ${index ? 'hidden' : ''}>
              <img src="${imagePath(object, view)}" alt="${caption} — ${object.title}" width="720" height="460" loading="lazy">
              <figcaption>${caption} · Illustration Rewind XP</figcaption>
            </figure>`).join('')}
            <div class="market-gallery-controls">
              <button type="button" data-gallery-step="-1" aria-label="Image précédente">‹</button>
              <span role="status">1 / 2</span>
              <button type="button" data-gallery-step="1" aria-label="Image suivante">›</button>
            </div>
          </div>
          <dl>
            <dt>Conception</dt><dd>${object.creator}</dd>
            <dt>Année</dt><dd>${object.year}</dd>
            <dt>Matériaux</dt><dd>${object.materials}</dd>
            <dt>Prix fictif</dt><dd>${object.price}</dd>
          </dl>
        </div>
        <h2>Contexte</h2><p>${object.context}</p>
        <h2>Analyse du design</h2><p>${object.analysis}</p>
        <h2>Source</h2><p><a href="${object.source}" target="_blank" rel="noopener noreferrer">${object.sourceLabel}</a></p>
      </div>
    </article>`,
  })),
];

const normalize = text => text.toLocaleLowerCase('fr').normalize('NFD').replace(/\p{Diacritic}/gu, '');

export function bindEbay(page, signal) {
  const form = page.querySelector('.market-search');
  const query = form.elements.namedItem('query');
  const category = form.elements.namedItem('category');
  const rows = [...page.querySelectorAll('[data-market-object]')];
  const status = page.querySelector('.market-results');

  function filter() {
    const terms = normalize(query.value.trim()).split(/\s+/);
    let count = 0;
    for (const [index, object] of objects.entries()) {
      const text = normalize(`${object.title} ${object.creator} ${object.category} ${object.year}`);
      const matches = (!category.value || category.value === object.category) && terms.every(term => text.includes(term));
      rows[index].hidden = !matches;
      if (matches) count++;
    }
    status.textContent = count === 0 ? 'Aucune annonce' : `${count} annonce${count > 1 ? 's' : ''}`;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    filter();
  }, { signal });
  query.addEventListener('input', filter, { signal });
  category.addEventListener('change', filter, { signal });

  for (const gallery of page.querySelectorAll('.market-gallery')) {
    const slides = [...gallery.querySelectorAll('figure')];
    const counter = gallery.querySelector('[role="status"]');
    let active = 0;
    gallery.addEventListener('click', event => {
      const control = event.target.closest('[data-gallery-step]');
      if (!control) return;
      slides[active].hidden = true;
      active = (active + Number(control.dataset.galleryStep) + slides.length) % slides.length;
      slides[active].hidden = false;
      counter.textContent = `${active + 1} / ${slides.length}`;
    }, { signal });
  }
}
