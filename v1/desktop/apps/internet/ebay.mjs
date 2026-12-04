import { objects } from './ebay-objects.mjs';

const catalogAddress = 'rewind://ebay';
const header = `<header class="market-header">
  <div class="market-brand">
    <img class="market-logo" src="/assets/images/ie7/ebay.svg" alt="eBay" width="1543" height="642">
    <span>Archives Rewind XP</span>
  </div>
  <nav aria-label="Navigation eBay">
    <a href="${catalogAddress}" data-ie-action="ebay">Catalogue</a>
    <a href="rewind://accueil" data-ie-action="home">Accueil Rewind XP</a>
  </nav>
</header>`;
const imagePath = name => `/assets/images/ebay/recherche/${name}`;
const categories = [...new Set(objects.map(object => object.category))];
const featured = [['imac', 'iMac G4'], ['ghost', 'Louis Ghost'], ['nintendo-ds', 'Nintendo DS']];

export const ebayPages = [
  {
    key: 'ebay',
    title: 'eBay — Objets de design',
    address: catalogAddress,
    html: `<section class="market-archive" data-ie-page="ebay" hidden>
      ${header}
      <div class="market-body">
        <div class="market-welcome">
          <h1 tabindex="-1">Objets de design des années 2000</h1>
          <div class="market-featured" aria-label="Objets à découvrir">
            ${featured.map(([id, label]) => {
              const { images } = objects.find(object => object.id === id);
              return `<a href="${catalogAddress}/${id}" data-ie-action="ebay-${id}">
                <img src="${imagePath(images[0][0])}" alt="" loading="lazy"><span>${label}</span>
              </a>`;
            }).join('')}
          </div>
        </div>
        <form id="market-search" class="market-search" role="search" aria-label="Recherche dans le catalogue eBay">
          <label>Rechercher un objet <input type="search" name="query"></label>
          <label>Catégorie <select name="category"><option value="">Toutes</option>${categories.map(category => `<option>${category}</option>`).join('')}</select></label>
          <button type="submit">Rechercher</button>
        </form>
        <div class="market-catalog-layout">
          <aside class="market-categories" aria-label="Catégories">
            <h2>Catégories</h2>
            ${['', ...categories].map(category => `<button type="button" data-market-category="${category}" aria-pressed="${!category}">${category || 'Toutes les catégories'}</button>`).join('')}
          </aside>
          <section class="market-catalog" aria-labelledby="market-results-title">
            <h2 id="market-results-title">Annonces</h2>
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
    </section>`,
  },
  ...objects.map(object => ({
    key: `ebay-${object.id}`,
    title: object.title,
    address: `${catalogAddress}/${object.id}`,
    html: `<article class="market-archive" data-ie-page="ebay-${object.id}" hidden>
      ${header}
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
  }, { signal });
  query.addEventListener('input', filter, { signal });
  category.addEventListener('change', filter, { signal });
  for (const button of categoryButtons) {
    button.addEventListener('click', () => {
      category.value = button.dataset.marketCategory;
      filter();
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
