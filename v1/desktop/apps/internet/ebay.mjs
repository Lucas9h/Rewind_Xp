import { objects } from './ebay-objects.mjs';

const catalogAddress = 'rewind://ebay';
const catalogLink = `<a href="${catalogAddress}" data-ie-action="ebay">Catalogue eBay</a>`;
const homeLink = '<a href="rewind://accueil" data-ie-action="home">Accueil Rewind XP</a>';
const dafontLink = '<a href="rewind://dafont" data-ie-action="dafont">DaFont</a>';
const footer = catalog => `<footer class="market-footer">
  <nav class="market-footer-links" aria-label="Autres archives">
    ${homeLink}
    ${dafontLink}
    <a href="rewind://wikipedia/annees-2000" data-ie-action="history">Les années 2000</a>
    <a href="rewind://deviantart" data-ie-action="deviantart">Galerie DeviantArt</a>
  </nav>
  <p class="market-footer-date"><strong>Dernière mise à jour</strong> <time datetime="2026-12-04">4 décembre 2026</time></p>
  <nav class="market-footer-links" aria-label="Accès au catalogue">
    ${catalogLink}
    ${navigationJump('Plan du site', 'categories', catalog)}
    ${navigationJump('Parcourir', 'results', catalog)}
    ${navigationJump('Rechercher', 'search', catalog)}
  </nav>
  <p class="market-footer-notice">Rewind XP · Archive pédagogique sur la culture graphique des années 2000.<br>Les annonces et les prix sont fictifs. Les crédits et les sources sont indiqués dans chaque fiche.</p>
</footer>`;
const navigationInfo = {
  'my-ebay': ['my eBay', 'Les annonces et les galeries de cette archive sont en accès libre.'],
  'sign-in': ['sign in', 'Cette archive se visite sans compte.'],
  sell: ['Sell', 'Les annonces présentent des objets documentés par le groupe, à des prix fictifs.'],
  services: ['Services', 'Le catalogue propose une recherche, des catégories, un tri et des galeries de photos.'],
  help: ['Help', 'Choisissez une catégorie ou saisissez le nom d’un objet. Cliquez sur une annonce pour consulter sa fiche et ses sources.'],
  community: ['Community', 'Retrouvez aussi les études du groupe dans la galerie de Rewind XP. <a href="rewind://deviantart" data-ie-action="deviantart">Ouvrir DeviantArt</a>'],
  'buying-tips': ['buying tips', 'Ouvrez une annonce pour examiner les photos, le prix fictif et les sources de l’objet.'],
  'selling-tips': ['selling tips', 'Les fiches de l’archive montrent comment décrire un objet, ses matériaux et son état à l’aide de photos légendées.'],
  register: ['register now', 'Le catalogue et les galeries sont accessibles sans inscription.'],
  'live-help': ['Live Help', 'Pour trouver un objet, utilisez le champ de recherche ou les catégories de la colonne de gauche.'],
  newcomer: ['new to eBay?', 'Les annonces de Rewind XP sont des fiches pédagogiques sur des objets de design.'],
  chat: ['chat live', 'La messagerie de cette interface historique est simulée.'],
  hours: ['6am–9pm PT', 'Ces horaires figurent dans la référence historique. L’archive Rewind XP est consultable à tout moment.'],
};
function navigationInfoButton(key) {
  return `<button type="button" data-market-info="${key}" aria-expanded="false">${navigationInfo[key][0]}</button>`;
}
function navigationJump(label, key, catalog) {
  return catalog
    ? `<button type="button" data-market-jump="${key}">${label}</button>`
    : `<a href="${catalogAddress}" data-ie-action="ebay" data-market-jump="${key}">${label}</a>`;
}
const infoPanel = `<section class="market-navigation-info" aria-label="Informations eBay" tabindex="-1" hidden>
  <h2></h2>
  <p></p>
</section>`;
const welcomeStrip = `<div class="market-new-users" aria-label="Aide aux nouveaux visiteurs">
  <div class="market-welcome-options">
    <strong>Welcome<br>New Users</strong>
    ${['buying-tips', 'selling-tips', 'register'].map(navigationInfoButton).join('')}
  </div>
  <div class="market-live-help">
    ${navigationInfoButton('live-help')}
    <div class="market-help-links">
      ${['newcomer', 'chat', 'hours'].map(navigationInfoButton).join('')}
    </div>
  </div>
  ${infoPanel}
</div>`;
const header = catalog => `<header class="market-header">
  <a class="market-brand" href="${catalogAddress}" data-ie-action="ebay">
    <img class="market-logo" src="/assets/images/ie7/ebay.svg" alt="eBay" width="1543" height="642">
  </a>
  <div class="market-navigation">
    <nav class="market-utility" aria-label="Liens rapides eBay">
      <a href="${catalogAddress}" data-ie-action="ebay">home</a>
      ${navigationInfoButton('my-ebay')}
      ${navigationJump('site map', 'categories', catalog)}
      ${navigationInfoButton('sign-in')}
    </nav>
    <nav class="market-tabs" aria-label="Navigation eBay">
      ${navigationJump('Browse', 'results', catalog)}
      ${navigationInfoButton('sell')}
      ${navigationInfoButton('services')}
      ${navigationJump('Search', 'search', catalog)}
      ${navigationInfoButton('help')}
      ${navigationInfoButton('community')}
    </nav>
    ${infoPanel}
  </div>
</header>`;
const imagePath = name => `/assets/images/ebay/recherche/${name}`;
const categoryRows = [
  ['Billetterie'],
  ['Antiquités', 'Art'],
  ['Livres', 'BD'],
  ['Photo et vidéo'],
  ['Auto', 'Moto'],
  ['Vêtements', 'Accessoires'],
  ['Monnaies'],
  ['Jeux et collection'],
  ['Informatique'],
  ['Téléphonie', 'Audio'],
  ['Films et DVD'],
  ['Instruments de musique'],
  ['Électroménager'],
  ['Mobilier', 'Décoration'],
  ['Jardin et bricolage'],
  ['Bijoux', 'Montres'],
  ['Jouets', 'Maquettes'],
  ['Sport et loisirs'],
  ['Timbres'],
  ['Voyages', 'Jeux vidéo'],
  ['Autres objets'],
];
const categories = categoryRows.flat();
const featured = [
  ['imac', 'iMac G4', 'market-promo-blue'],
  ['ghost', 'Louis Ghost', 'market-promo-green'],
  ['nintendo-ds', 'Nintendo DS', 'market-promo-sand'],
];
const globalSites = [
  'Allemagne', 'Australie', 'Belgique', 'Canada', 'Espagne', 'États-Unis',
  'France', 'Italie', 'Japon', 'Pays-Bas', 'Royaume-Uni', 'Suisse',
];

function categoryButton(category) {
  return `<button type="button" data-market-category="${category}" aria-pressed="${!category}">${category || 'Toutes les catégories'}</button>`;
}

export const ebayPages = [
  {
    key: 'ebay',
    title: 'eBay — Objets de design',
    address: catalogAddress,
    html: `<section class="market-archive" data-ie-page="ebay" hidden>
      ${header(true)}
      <div class="market-body market-catalog-layout">
        <aside class="market-sidebar" aria-label="Répertoire eBay">
          <section class="market-side-box">
            <h2>À explorer</h2>
            <a href="rewind://wikipedia/annees-2000" data-ie-action="history">Les années 2000</a>
            ${dafontLink}
          </section>
          <section class="market-side-box market-categories">
            <h2 id="market-categories-title" tabindex="-1">Catégories</h2>
            <ul class="market-category-list">
              ${[...categoryRows, ['']].map(row => `<li>${row.map(categoryButton).join('<span aria-hidden="true">|</span>')}</li>`).join('')}
            </ul>
          </section>
          <section class="market-side-box market-global-sites">
            <h2>Global Sites</h2>
            <div class="market-global-links">
              ${globalSites.map(country => `<button type="button" data-market-country="${country}">${country}</button>`).join('')}
            </div>
            <p class="market-global-note" role="status" hidden></p>
          </section>
        </aside>
        <div class="market-main">
          <form id="market-search" class="market-search" role="search" aria-label="Recherche dans le catalogue eBay">
            <label><strong>Que cherchez-vous ?</strong> <input type="search" name="query"></label>
            <button type="submit">Rechercher</button>
            <details class="market-smart-search">
              <summary>Smart Search</summary>
              <label>Catégorie <select name="category"><option value="">Toutes</option>${categories.map(category => `<option>${category}</option>`).join('')}</select></label>
            </details>
          </form>
          ${welcomeStrip}
          <div class="market-welcome">
            <h1 tabindex="-1">Objets de design des années 2000</h1>
          </div>
          <div class="market-discovery">
            <section class="market-showcase" aria-labelledby="market-featured-title">
              <h2 id="market-featured-title" tabindex="-1">Sélection illustrée</h2>
              <div class="market-featured">
                ${featured.map(([id, label, colour]) => {
                  const { images, year } = objects.find(object => object.id === id);
                  return `<a class="${colour}" href="${catalogAddress}/${id}" data-ie-action="ebay-${id}">
                    <img src="${imagePath(images[0][0])}" alt="" loading="lazy">
                    <span>${label} <small>${year}</small></span>
                  </a>`;
                }).join('')}
              </div>
            </section>
            <section class="market-highlights">
              <h2>À voir aussi</h2>
              <ul>
                ${['ipod', 'nokia', 'pokemon', 'dyson-dc11'].map(id => {
                  const { title } = objects.find(object => object.id === id);
                  return `<li><a href="${catalogAddress}/${id}" data-ie-action="ebay-${id}">${title}</a></li>`;
                }).join('')}
              </ul>
            </section>
          </div>
          <section class="market-catalog" aria-labelledby="market-results-title">
            <h2 id="market-results-title" tabindex="-1">Annonces</h2>
            <div class="market-results-bar">
              <label>Trier par <select form="market-search" name="sort"><option value="">Ordre du catalogue</option><option value="year">Année</option><option value="category">Catégorie</option></select></label>
              <p class="market-results" role="status">${objects.length} annonces</p>
            </div>
            <div class="market-columns market-list-row" aria-hidden="true"><span>Photo</span><span>Objet</span><span>Année</span><span>Prix fictif</span></div>
            <ul class="market-list">
              ${objects.map(object => `<li class="market-list-row" data-market-object="${object.id}">
                <a class="market-thumbnail" href="${catalogAddress}/${object.id}" data-ie-action="ebay-${object.id}" aria-label="Voir ${object.title}">
                  <img src="${imagePath(object.images[0][0])}" alt="" loading="lazy">
                </a>
                <div><h3><a href="${catalogAddress}/${object.id}" data-ie-action="ebay-${object.id}">${object.title}</a></h3>
                <p>${object.category}</p></div>
                <span class="market-year">${object.year}</span>
                <span class="market-price"><b>${object.price}</b><small>Prix fictif</small></span>
              </li>`).join('')}
            </ul>
          </section>
        </div>
      </div>
      ${footer(true)}
    </section>`,
  },
  ...objects.map(object => ({
    key: `ebay-${object.id}`,
    title: object.title,
    address: `${catalogAddress}/${object.id}`,
    html: `<article class="market-archive" data-ie-page="ebay-${object.id}" hidden>
      ${header(false)}
      <div class="market-body">
        <p class="market-breadcrumb"><a href="${catalogAddress}" data-ie-action="ebay">Catalogue</a> › ${object.category}</p>
        <h1 class="market-item-title" tabindex="-1">${object.title}</h1>
        <div class="market-details">
          <div class="market-item-info">
            <h2>Détails de l’annonce</h2>
            <p class="market-lot-price"><span>Prix fictif <small class="market-price-year">· ${object.year}</small></span><strong>${object.price}</strong></p>
            <dl>
              <dt>Conception</dt><dd>${object.creator}</dd>
              <dt>Fabricant / éditeur</dt><dd>${object.maker}</dd>
              <dt>Année</dt><dd>${object.year}</dd>
              <dt>Matériaux</dt><dd>${object.materials}</dd>
              <dt>Dimensions</dt><dd>${object.dimensions}</dd>
            </dl>
          </div>
          <div class="market-gallery" role="group" aria-label="Galerie du produit">
            ${object.images.map(([name, caption, credit, source], index) => `<figure ${index ? 'hidden' : ''}>
              <button type="button" class="ie-image-zoom" data-ie-image aria-label="Agrandir la photo"><img src="${imagePath(name)}" alt="${caption}" loading="lazy"></button>
              <figcaption>${caption}<br><a href="${source}" target="_blank" rel="noopener noreferrer">${credit}</a></figcaption>
            </figure>`).join('')}
            <div class="market-gallery-controls">
              <button type="button" data-gallery-step="-1" aria-label="Image précédente">‹</button>
              <span role="status">1 / ${object.images.length}</span>
              <button type="button" data-gallery-step="1" aria-label="Image suivante">›</button>
            </div>
            <div class="market-gallery-thumbnails" aria-label="Vues du produit">
              ${object.images.map(([name, caption], index) => `<button type="button" data-gallery-index="${index}" aria-label="${caption}" aria-pressed="${index === 0}">
                <img src="${imagePath(name)}" alt="" loading="lazy">
              </button>`).join('')}
            </div>
          </div>
        </div>
        <div class="market-description">
          <h2>Contexte</h2><p>${object.context}</p>
          <h2>Analyse du design</h2><p>${object.analysis}</p>
          <h2>Importance</h2><p>${object.importance}</p>
          <h2>Sources</h2><ul class="market-sources">${object.sources.map(([label, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a></li>`).join('')}</ul>
        </div>
      </div>
      ${footer(false)}
    </article>`,
  })),
];

const normalize = text => text.toLocaleLowerCase('fr').normalize('NFD').replace(/\p{Diacritic}/gu, '');

export function bindEbay(page, signal) {
  const form = page.querySelector('.market-search');
  const query = form.elements.namedItem('query');
  const category = form.elements.namedItem('category');
  const sort = form.elements.namedItem('sort');
  const list = page.querySelector('.market-list');
  const rows = [...page.querySelectorAll('[data-market-object]')];
  const status = page.querySelector('.market-results');
  const categoryButtons = [...page.querySelectorAll('[data-market-category]')];
  const jumpTargets = {
    categories: page.querySelector('#market-categories-title'),
    results: page.querySelector('#market-results-title'),
    search: query,
  };
  function jumpTo(target) {
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'nearest' });
  }
  for (const control of page.querySelectorAll('[data-market-jump]')) {
    control.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey) return;
      const target = jumpTargets[control.dataset.marketJump];
      if (control.matches('a')) queueMicrotask(() => jumpTo(target));
      else jumpTo(target);
    }, { signal });
  }
  for (const navigation of page.querySelectorAll('.market-navigation, .market-new-users')) {
    const panel = navigation.querySelector('.market-navigation-info');
    let activeButton;
    function closeInfo() {
      if (!activeButton) return;
      panel.hidden = true;
      activeButton.setAttribute('aria-expanded', 'false');
      activeButton = undefined;
    }
    navigation.addEventListener('click', event => {
      const button = event.target.closest('[data-market-info]');
      if (!button) return;
      const isOpen = button === activeButton;
      closeInfo();
      if (isOpen) return;
      const [title, description] = navigationInfo[button.dataset.marketInfo];
      panel.querySelector('h2').textContent = title;
      panel.querySelector('p').innerHTML = description;
      panel.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      activeButton = button;
      panel.focus({ preventScroll: true });
    }, { signal });
    navigation.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !activeButton) return;
      activeButton.focus();
      closeInfo();
    }, { signal });
  }

  const globalNote = page.querySelector('.market-global-note');
  for (const button of page.querySelectorAll('[data-market-country]')) {
    button.addEventListener('click', () => {
      globalNote.hidden = false;
      globalNote.textContent = `${button.dataset.marketCountry} · Catalogue commun de l’archive Rewind XP.`;
    }, { signal });
  }

  function filter() {
    for (const button of categoryButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.marketCategory === category.value));
    }
    const terms = normalize(query.value.trim()).split(/\s+/);
    let count = 0;
    for (const [index, object] of objects.entries()) {
      const text = normalize(`${object.title} ${object.creator} ${object.maker} ${object.category} ${object.year}`);
      const matches = (!category.value || category.value === object.category) && terms.every(term => text.includes(term));
      rows[index].hidden = !matches;
      if (matches) count++;
    }
    status.textContent = count === 0 ? 'Aucune annonce' : `${count} annonce${count > 1 ? 's' : ''}`;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    filter();
    jumpTo(jumpTargets.results);
  }, { signal });
  query.addEventListener('input', filter, { signal });
  category.addEventListener('change', filter, { signal });
  for (const button of categoryButtons) {
    button.addEventListener('click', () => {
      category.value = button.dataset.marketCategory;
      filter();
      jumpTo(jumpTargets.results);
    }, { signal });
  }
  sort.addEventListener('change', () => {
    const order = objects.map((object, index) => ({ object, row: rows[index] }));
    switch (sort.value) {
      case 'year':
        order.sort((a, b) => a.object.year - b.object.year);
        break;
      case 'category':
        order.sort((a, b) => a.object.category.localeCompare(b.object.category, 'fr'));
        break;
    }
    list.append(...order.map(entry => entry.row));
  }, { signal });

  for (const gallery of page.querySelectorAll('.market-gallery')) {
    const slides = [...gallery.querySelectorAll('figure')];
    const counter = gallery.querySelector('[role="status"]');
    const thumbnails = [...gallery.querySelectorAll('[data-gallery-index]')];
    let active = 0;
    function selectImage(index) {
      slides[active].hidden = true;
      active = (index + slides.length) % slides.length;
      slides[active].hidden = false;
      thumbnails.forEach((button, index) => button.setAttribute('aria-pressed', String(index === active)));
      counter.textContent = `${active + 1} / ${slides.length}`;
    }
    gallery.addEventListener('click', event => {
      const control = event.target.closest('[data-gallery-step], [data-gallery-index]');
      if (!control) return;
      selectImage(control.hasAttribute('data-gallery-index')
        ? Number(control.dataset.galleryIndex)
        : active + Number(control.dataset.galleryStep));
    }, { signal });
    gallery.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      selectImage(active + (event.key === 'ArrowRight' ? 1 : -1));
      thumbnails[active].focus();
    }, { signal });
  }
}
