const works = [
  ['light', 'Lumière de passage', 'Photographie', 'Étude du contraste entre un premier plan sombre et une lumière dirigée.', 'Le contraste organise la profondeur et attire le regard avant même que le sujet soit identifié.', '#27354c', '#ffb86b'],
  ['bitmap', 'Signal bitmap', 'Art numérique', 'Composition sur la répétition de formes et la visibilité de la grille.', 'Une rupture dans le motif suffit à créer un point d’attention. La grille rend ce changement mesurable.', '#183f37', '#d2f66e'],
  ['space', 'Espace traversé', 'Installation', 'Étude du rapport entre une forme, son environnement et la position du spectateur.', 'Une même forme peut paraître massive ou légère selon les points d’appui que la composition nous laisse voir.', '#493a62', '#e7b5eb'],
  ['territory', 'Ligne d’horizon', 'Photographie', 'Étude du cadrage et de la place accordée au paysage.', 'Décaler l’horizon change la relation entre espace ouvert et éléments au premier plan.', '#2b4a57', '#b7decf'],
  ['material', 'Surface pliée', 'Art contemporain', 'Composition sur la matérialité et les variations d’ombre.', 'La direction des lignes et l’alternance des valeurs suggèrent une surface sans décrire précisément son volume.', '#632c3f', '#ffc4a0'],
  ['archive', 'Fragments d’archive', 'Photographie', 'Étude de la série, du classement et de la répétition des cadrages.', 'Le rapprochement de plusieurs fragments donne du sens aux écarts de rythme, de taille et de lumière.', '#3c3a2a', '#efdf86'],
].map(([id, title, category, description, analysis, shade, accent]) => ({ id, title, category, description, analysis, shade, accent }));

const address = 'rewind://deviantart';
const header = `<header class="da-header"><strong>deviantArt</strong>
  <a href="${address}" data-ie-action="deviantart">Galerie</a>
  <a href="rewind://accueil" data-ie-action="home">Accueil Rewind XP</a></header>`;
const visual = work => `<div class="da-visual da-visual-${work.id}" style="--da-shade:${work.shade};--da-accent:${work.accent}" role="img" aria-label="Composition illustrative pour ${work.title}"><i></i><i></i><i></i></div>`;
const categories = [...new Set(works.map(work => work.category))];
const comments = new Map();
const favorites = new Set();

export const deviantArtPages = [
  {
    key: 'deviantart',
    title: 'deviantArt — Galerie',
    address,
    html: `<section class="da-archive" data-ie-page="deviantart" hidden>
      ${header}
      <div class="da-body">
        <h1 tabindex="-1">Galerie d’arts et de photographie</h1>
        <p>Études illustratives de Rewind XP en attendant la sélection du groupe.</p>
        <label>Catégorie <select class="da-filter"><option value="">Toutes</option>
          ${categories.map(category => `<option>${category}</option>`).join('')}
        </select></label>
        <ul class="da-grid">${works.map(work => `<li data-da-category="${work.category}">
          <a href="${address}/${work.id}" data-ie-action="deviantart-${work.id}">
            ${visual(work)}<strong>${work.title}</strong><small>${work.category}</small>
          </a>
        </li>`).join('')}</ul>
      </div>
    </section>`,
  },
  ...works.map(work => ({
    key: `deviantart-${work.id}`,
    title: work.title,
    address: `${address}/${work.id}`,
    html: `<article class="da-archive" data-ie-page="deviantart-${work.id}" hidden>
      ${header}
      <div class="da-body">
        <h1 tabindex="-1">${work.title}</h1>
        <p>${work.category} · Étude illustrative Rewind XP</p>
        <button type="button" class="da-favorite" data-work="${work.id}" aria-pressed="false">Ajouter aux favoris</button>
        <div class="da-detail">
          <figure>${visual(work)}<figcaption>Composition de démonstration</figcaption></figure>
          <div class="da-analysis"><h2>Description</h2><p>${work.description}</p><h2>Analyse</h2><p>${work.analysis}</p></div>
        </div>
        <section class="da-comments" aria-label="Commentaires">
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
  filter.addEventListener('change', () => {
    for (const tile of page.querySelectorAll('[data-da-category]')) {
      tile.hidden = Boolean(filter.value && tile.dataset.daCategory !== filter.value);
    }
  }, { signal });

  for (const button of page.querySelectorAll('.da-favorite')) {
    const id = button.dataset.work;
    function syncFavorite() {
      const active = favorites.has(id);
      button.setAttribute('aria-pressed', String(active));
      button.textContent = active ? 'Retirer des favoris' : 'Ajouter aux favoris';
    }
    syncFavorite();
    button.addEventListener('click', () => {
      if (!favorites.delete(id)) favorites.add(id);
      syncFavorite();
    }, { signal });
  }

  for (const form of page.querySelectorAll('.da-comment-form')) {
    const field = form.querySelector('textarea');
    const status = form.querySelector('[role="status"]');
    const list = form.closest('.da-comments').querySelector('.da-comment-list');
    const id = form.dataset.work;
    const entries = comments.get(id) ?? [];
    function appendComment(text) {
      const entry = document.createElement('li');
      const author = document.createElement('b');
      const message = document.createElement('p');
      author.textContent = 'Visiteur · commentaire de session';
      message.textContent = text;
      entry.append(author, message);
      list.append(entry);
    }
    entries.forEach(appendComment);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const comment = field.value.trim();
      if (!comment) {
        status.textContent = 'Saisis un commentaire avant de publier.';
        return;
      }
      if (comment.length > field.maxLength) return;
      entries.push(comment);
      comments.set(id, entries);
      appendComment(comment);
      field.value = '';
      status.textContent = 'Commentaire ajouté pour cette session.';
    }, { signal });
  }
}
