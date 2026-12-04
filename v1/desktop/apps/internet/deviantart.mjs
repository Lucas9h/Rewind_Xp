import { archiveWorks } from './deviantart-works.mjs';

const studies = [
  ['light', 'Lumière de passage', 'Photographie', 'Étude du contraste entre un premier plan sombre et une lumière dirigée.', 'Le contraste organise la profondeur et attire le regard avant même que le sujet soit identifié.', '#27354c', '#ffb86b'],
  ['bitmap', 'Signal bitmap', 'Art numérique', 'Composition sur la répétition de formes et la visibilité de la grille.', 'Une rupture dans le motif suffit à créer un point d’attention. La grille rend ce changement mesurable.', '#183f37', '#d2f66e'],
  ['space', 'Espace traversé', 'Installation', 'Étude du rapport entre une forme, son environnement et la position du spectateur.', 'Une même forme peut paraître massive ou légère selon les points d’appui que la composition nous laisse voir.', '#493a62', '#e7b5eb'],
  ['territory', 'Ligne d’horizon', 'Photographie', 'Étude du cadrage et de la place accordée au paysage.', 'Décaler l’horizon change la relation entre espace ouvert et éléments au premier plan.', '#2b4a57', '#b7decf'],
  ['material', 'Surface pliée', 'Art contemporain', 'Composition sur la matérialité et les variations d’ombre.', 'La direction des lignes et l’alternance des valeurs suggèrent une surface sans décrire précisément son volume.', '#632c3f', '#ffc4a0'],
  ['archive', 'Fragments d’archive', 'Photographie', 'Étude de la série, du classement et de la répétition des cadrages.', 'Le rapprochement de plusieurs fragments donne du sens aux écarts de rythme, de taille et de lumière.', '#3c3a2a', '#efdf86'],
].map(([id, title, category, description, analysis, shade, accent]) => ({ id, title, category, description, analysis, shade, accent }));

const works = [...archiveWorks, ...studies.map(work => ({
  ...work, type: work.category, group: 'Études Rewind XP', author: 'Rewind XP',
}))];
const address = 'rewind://deviantart';
const groups = [...new Set(works.map(work => work.group))];
const categories = [...new Set(works.map(work => work.type))];
const normalize = text => text.toLocaleLowerCase('fr').normalize('NFD').replace(/\p{Diacritic}/gu, '');

function header(gallery = false) {
  return `<header class="da-header">
    <a class="da-wordmark" href="${address}" data-ie-action="deviantart">deviantArt</a>
    <div class="da-header-tools">
      <nav aria-label="DeviantArt">
        <a href="${address}" data-ie-action="deviantart" ${gallery ? 'aria-current="page"' : ''}>Parcourir</a>
        <a href="rewind://accueil" data-ie-action="home">Accueil Rewind XP</a>
      </nav>
      ${gallery ? `<form class="da-search" role="search" aria-label="Rechercher dans la galerie">
        <input type="search" name="query" aria-label="Titre, auteur ou thème" placeholder="Titre, auteur ou thème">
        <button type="submit">Rechercher</button>
      </form>` : ''}
    </div>
  </header>`;
}

function visual(work, thumbnail = false) {
  if (work.image) return `<img class="da-photo" src="${thumbnail ? work.thumbnail : work.image}" alt="${thumbnail ? '' : work.description}" loading="lazy">`;
  return `<div class="da-visual da-visual-${work.id}" style="--da-shade:${work.shade};--da-accent:${work.accent}" role="img" aria-label="Composition illustrative pour ${work.title}"><i></i><i></i><i></i></div>`;
}

function workTile(work) {
  return `<li data-da-category="${work.type}" data-work="${work.id}">
    <a href="${address}/${work.id}" data-ie-action="deviantart-${work.id}">
      <span class="da-thumb">${visual(work, true)}</span>
      <strong>${work.title}</strong>
      <small>${work.author}${work.year ? ` · ${work.year}` : ''}</small>
    </a>
  </li>`;
}

function attribution(work) {
  if (!work.image) return 'Étude illustrative · Rewind XP';
  const license = work.licenseUrl ? `<a href="${work.licenseUrl}" target="_blank" rel="noopener noreferrer">${work.license}</a>` : work.license;
  return `<a href="${work.source}" target="_blank" rel="noopener noreferrer">${work.author}</a> · ${license} · Image redimensionnée`;
}

const comments = new Map();
const favorites = new Set();
let photoshopExport;
let publishedExport;

export const getPhotoshopExport = () => photoshopExport;
export function setPhotoshopExport(file) {
  photoshopExport = file;
}

export const deviantArtPages = [
  {
    key: 'deviantart',
    title: 'deviantArt — Galerie',
    address,
    html: `<section class="da-archive" data-ie-page="deviantart" hidden>
      ${header(true)}
      <div class="da-browse-bar">
        <h1 tabindex="-1">Galerie d’arts et de photographie</h1>
        <div class="da-gallery-tools">
          <label>Catégorie <select class="da-filter"><option value="">Toutes</option>
            <optgroup label="Par technique">${categories.map(category => `<option>${category}</option>`).join('')}</optgroup>
            <optgroup label="Par collection">${groups.map(group => `<option value="group:${group}">${group}</option>`).join('')}</optgroup>
          </select></label>
          <label><input type="checkbox" class="da-only-favorites"> Mes favoris</label>
          <span class="da-result-count" role="status"></span>
        </div>
      </div>
      <div class="da-browse-layout">
        <div class="da-browse-results">
          <p class="da-empty" hidden>Aucune œuvre dans cette sélection.</p>
          ${groups.map(group => `<section class="da-collection" data-da-group="${group}">
            <h2>${group}</h2>
            <ul class="da-grid">${works.filter(work => work.group === group).map(workTile).join('')}</ul>
          </section>`).join('')}
        </div>
        <aside class="da-community" aria-label="Ma galerie">
          <h2>Ma galerie</h2>
          <p><strong class="da-favorite-count">0</strong> <span>dans mes favoris</span></p>
          <section class="da-upload" aria-label="Publication Photoshop">
            <h3>Depuis Photoshop</h3>
            <button type="button" class="da-upload-publish" hidden>Publier mon image</button>
            <p class="da-upload-status" role="status"></p>
          </section>
          <figure class="da-publication" hidden>
            <img width="720" height="500" alt="Image publiée depuis Photoshop">
            <figcaption><a download>Télécharger le JPEG</a></figcaption>
          </figure>
        </aside>
      </div>
    </section>`,
  },
  ...works.map(work => ({
    key: `deviantart-${work.id}`,
    title: work.title,
    address: `${address}/${work.id}`,
    html: `<article class="da-archive" data-ie-page="deviantart-${work.id}" hidden>
      ${header()}
      <div class="da-current-body">
        <nav class="da-work-navigation" aria-label="Navigation dans la galerie">
          <a href="${address}" data-ie-action="deviantart">Retour à la galerie</a>
          <a data-da-neighbor="-1" hidden>Œuvre précédente</a>
          <a data-da-neighbor="1" hidden>Œuvre suivante</a>
        </nav>
        <h1 tabindex="-1">${work.title}</h1>
        <p class="da-byline">${work.author} · ${work.type}${work.year ? ` · ${work.year}` : ''}</p>
        <div class="da-work-actions">
          <button type="button" class="da-favorite" data-work="${work.id}" aria-pressed="false">Ajouter aux favoris</button>
          ${work.image ? `<a href="${work.image}" download>Télécharger le JPEG</a>` : ''}
          <a href="#da-comments-${work.id}" data-wiki-jump>Lire les commentaires</a>
        </div>
        <div class="da-detail">
          <figure><button type="button" class="ie-image-zoom da-work-zoom" data-ie-image aria-label="Agrandir l’œuvre">${visual(work)}</button><figcaption>${attribution(work)}</figcaption></figure>
          <div class="da-work-info">
            <div class="da-analysis"><h2>Description</h2><p>${work.description}</p><h2>Analyse</h2><p>${work.analysis}</p></div>
            <dl class="da-work-meta">
              <dt>Auteur</dt><dd>${work.author}</dd>
              ${work.year ? `<dt>Année</dt><dd>${work.year}</dd>` : ''}
              <dt>Collection</dt><dd>${work.group}</dd>
              ${work.image ? `<dt>Source</dt><dd><a href="${work.source}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></dd>` : ''}
            </dl>
          </div>
        </div>
        <section class="da-comments" id="da-comments-${work.id}" tabindex="-1" aria-label="Commentaires">
          <h2>Commentaires</h2>
          <ul class="da-comment-list">
            <li><b>Archiviste · commentaire fictif</b><p>Le cadrage change la manière dont je lis l’image.</p></li>
            <li><b>Pixel Mémoire · commentaire fictif</b><p>La palette donne envie de comparer cette étude aux autres de la galerie.</p></li>
          </ul>
          <form class="da-comment-form" data-work="${work.id}">
            <label>Commentaire de session <textarea required maxlength="190" rows="2"></textarea></label>
            <button type="submit">Publier</button>
            <p role="status"></p>
          </form>
        </section>
      </div>
    </article>`,
  })),
];

export function bindDeviantArt(page, signal) {
  const filter = page.querySelector('.da-filter');
  const onlyFavorites = page.querySelector('.da-only-favorites');
  const empty = page.querySelector('.da-empty');
  const search = page.querySelector('.da-search');
  const results = page.querySelector('.da-result-count');
  const favoriteCount = page.querySelector('.da-favorite-count');
  const tileGroups = [...page.querySelectorAll('.da-collection')].map(section => ({
    section,
    tiles: [...section.querySelectorAll('[data-da-category]')].map(tile => ({
      tile,
      searchText: normalize(tile.textContent + ' ' + tile.dataset.daCategory + ' ' + section.dataset.daGroup),
    })),
  }));
  const upload = page.querySelector('.da-upload');
  const uploadStatus = upload.querySelector('.da-upload-status');
  const publish = upload.querySelector('.da-upload-publish');
  const publication = page.querySelector('.da-publication');
  const preview = publication.querySelector('img');
  const download = publication.querySelector('a');

  function syncPublication() {
    const pending = photoshopExport && photoshopExport !== publishedExport;
    publish.hidden = !pending;
    uploadStatus.textContent = pending
      ? `${photoshopExport.filename} est prêt à être publié pour cette session.`
      : publishedExport
        ? 'Image publiée dans cette session.'
        : 'Utilise Fichier → Enregistrer pour le Web dans Photoshop pour préparer une image.';
    publication.hidden = !publishedExport;
    if (publishedExport) {
      preview.src = publishedExport.url;
      download.href = publishedExport.url;
      download.download = publishedExport.filename;
    }
  }
  publish.addEventListener('click', () => {
    if (!photoshopExport) return;
    publishedExport = photoshopExport;
    syncPublication();
  }, { signal });
  function filterGallery() {
    const terms = normalize(search.elements.query.value.trim()).split(/\s+/);
    const category = filter.value;
    let count = 0;
    for (const { section, tiles } of tileGroups) {
      let hasWorks = false;
      for (const { tile, searchText } of tiles) {
        const matchesCategory = !category || category === tile.dataset.daCategory || category === `group:${section.dataset.daGroup}`;
        tile.hidden = !matchesCategory || (onlyFavorites.checked && !favorites.has(tile.dataset.work))
          || !terms.every(term => searchText.includes(term));
        if (!tile.hidden) {
          count++;
          hasWorks = true;
        }
      }
      section.hidden = !hasWorks;
    }
    empty.hidden = count > 0;
    results.textContent = `${count} œuvre${count === 1 ? '' : 's'}`;
    favoriteCount.textContent = favorites.size;
    syncWorkNavigation();
  }
  filter.addEventListener('change', filterGallery, { signal });
  onlyFavorites.addEventListener('change', filterGallery, { signal });
  search.addEventListener('submit', event => {
    event.preventDefault();
    filterGallery();
    results.scrollIntoView({ block: 'nearest' });
  }, { signal });
  search.elements.query.addEventListener('input', filterGallery, { signal });

  const syncFavorites = [];
  for (const button of page.querySelectorAll('.da-favorite')) {
    const id = button.dataset.work;
    function syncFavorite() {
      const active = favorites.has(id);
      button.setAttribute('aria-pressed', String(active));
      button.textContent = active ? 'Retirer des favoris' : 'Ajouter aux favoris';
    }
    syncFavorites.push(syncFavorite);
    button.addEventListener('click', () => {
      if (!favorites.delete(id)) favorites.add(id);
      syncFavorite();
      filterGallery();
    }, { signal });
  }

  const syncComments = [];
  for (const form of page.querySelectorAll('.da-comment-form')) {
    const field = form.querySelector('textarea');
    const status = form.querySelector('[role="status"]');
    const list = form.closest('.da-comments').querySelector('.da-comment-list');
    const id = form.dataset.work;
    let renderedCount = 0;
    function appendComment(text) {
      const entry = document.createElement('li');
      const author = document.createElement('b');
      const message = document.createElement('p');
      author.textContent = 'Visiteur · commentaire de session';
      message.textContent = text;
      entry.append(author, message);
      list.append(entry);
    }
    function syncCommentList() {
      const entries = comments.get(id) ?? [];
      for (const text of entries.slice(renderedCount)) appendComment(text);
      renderedCount = entries.length;
    }
    syncComments.push(syncCommentList);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const comment = field.value.trim();
      if (!comment) {
        status.textContent = 'Saisis un commentaire avant de publier.';
        return;
      }
      if (comment.length > field.maxLength) return;
      const entries = comments.get(id) ?? [];
      entries.push(comment);
      comments.set(id, entries);
      syncCommentList();
      field.value = '';
      status.textContent = 'Commentaire ajouté pour cette session.';
    }, { signal });
  }
  function syncWorkNavigation() {
    const visibleWorks = [...page.querySelectorAll('[data-da-category]:not([hidden])')]
      .map(tile => tile.dataset.work);
    for (const link of page.querySelectorAll('[data-da-neighbor]')) {
      const current = link.closest('[data-ie-page]').dataset.iePage.slice('deviantart-'.length);
      const index = visibleWorks.indexOf(current);
      const neighbor = index < 0 ? undefined : visibleWorks[index + Number(link.dataset.daNeighbor)];
      link.hidden = !neighbor;
      if (neighbor) {
        link.href = `${address}/${neighbor}`;
        link.dataset.ieAction = `deviantart-${neighbor}`;
      }
    }
  }

  function sync() {
    syncPublication();
    for (const update of syncFavorites) update();
    for (const update of syncComments) update();
    filterGallery();
  }
  sync();
  return sync;
}
