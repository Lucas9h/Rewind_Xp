const fonts = [
  ['techno', 'Techno 2000', 'Techno', 'Trebuchet MS', 'Les lettres aux formes nettes et ouvertes rappellent les interfaces de bureau. Un titre en capitales et un espacement généreux suffisent à donner au même dessin un aspect plus technique.'],
  ['pixel', 'Pixel 8bit', 'Pixel', 'Courier New', 'Chaque caractère occupe la même largeur. Compare « III » et « MMM » pour observer comment les lettres se rangent dans une grille, principe récurrent dans les interfaces et jeux à faible résolution.'],
  ['future', 'Future Display', 'Science-fiction', 'Arial Black', 'Les traits épais et les formes rondes donnent du poids à un mot court. À petite taille, les espaces à l’intérieur des lettres se resserrent. Ce dessin est plus adapté à un titre qu’à un long paragraphe.'],
  ['hand', 'Web Handwriting', 'Manuscrite', 'Comic Sans MS', 'Les proportions irrégulières et les extrémités arrondies évoquent une note personnelle. Sur une page web, ce registre distingue une voix familière du texte de navigation.'],
  ['editorial', 'Editorial Sans', 'Sans serif', 'Verdana', 'La hauteur des minuscules et les ouvertures de lettres comme « e » et « c » aident à les distinguer à petite taille. Observe leur forme dans une ligne de texte, puis dans le titre.'],
  ['archive', 'Archive Serif', 'Serif', 'Georgia', 'Les empattements et les différences entre traits fins et épais évoquent les textes imprimés. Observe comment ces détails donnent un rythme différent à la lecture par rapport à une police sans empattement.'],
];

const specimenText = 'Rewind XP — Années 2000';
const contexts = {
  techno: 'Interfaces de bureau et titres d’inspiration technologique.',
  pixel: 'Grilles de caractères des terminaux et esthétique des jeux à basse résolution.',
  future: 'Titres de jeux, génériques et affiches de science-fiction.',
  hand: 'Journaux personnels, pages de fans et signatures du web amateur.',
  editorial: 'Textes de navigation et paragraphes destinés à la lecture sur écran.',
  archive: 'Mise en page éditoriale et reprise des conventions de l’imprimé sur le web.',
};
const references = {
  techno: ['trebuchet-ms', 'Trebuchet MS', 'Interface de navigation', 'Titre événementiel'],
  pixel: ['courier-new', 'Courier New', 'Terminal monochrome', 'Tableau de scores'],
  future: ['arial-black', 'Arial Black', 'Affiche de science-fiction', 'Écran de jeu'],
  hand: ['comic-sans-ms', 'Comic Sans MS', 'Bulle de dialogue', 'Blog personnel'],
  editorial: ['verdana', 'Verdana', 'Menu de site web', 'Texte informatif'],
  archive: ['georgia', 'Georgia', 'Une de journal', 'Couverture de revue'],
};

function referenceSection(id) {
  const [slug, family, ...captions] = references[id];
  return `<h2>Références de design et d’usage</h2>
    <p>Exemples de composition en ${family}, réalisés pour Rewind XP.</p>
    <div class="font-reference-gallery">
      ${captions.map((caption, index) => {
        const image = `/assets/images/dafont/${id}-${index + 1}.png`;
        return `<figure>
          <button type="button" class="ie-image-zoom" data-ie-image aria-label="Agrandir : ${caption}">
            <img src="${image}" alt="${caption} composée en ${family}" width="720" height="420" loading="lazy">
          </button>
          <figcaption>${caption}</figcaption>
        </figure>`;
      }).join('')}
    </div>
    <ul class="font-references">
      <li><a href="https://learn.microsoft.com/en-us/typography/font-list/${slug}" target="_blank" rel="noopener noreferrer">Microsoft Typography — ${family}</a></li>
      ${id === 'pixel' ? '<li><a href="https://github.com/phoikoi/VT323" target="_blank" rel="noopener noreferrer">Projet VT323 — caractères du terminal DEC VT320</a></li>' : ''}
    </ul>
    <h2>Téléchargement</h2>
    ${id === 'pixel' ? '<a class="font-download" href="/assets/fonts/VT323.zip" download>Télécharger VT323</a><p>Archive ZIP contenant le TTF et la licence OFL. VT323 complète le spécimen Courier New.</p>' : ''}
    <p>${family} est utilisée comme police système pour l’aperçu. Les conditions d’obtention figurent dans sa fiche officielle ci-dessus.</p>`;
}
const catalogLink = '<a href="rewind://dafont" data-ie-action="dafont">Catalogue de polices</a>';
const archiveHeader = `
  <header class="font-archive-header">
    <a href="rewind://dafont" data-ie-action="dafont"><img src="/assets/images/ie7/dafont.gif" alt="DaFont — Catalogue" width="245" height="69"></a>
  </header>
  <div class="font-archive-band" aria-hidden="true"></div>`;

const themes = [
  ['', 'Tous'],
  ['tech', 'Tech'],
  ...fonts.map(([, , category]) => [category, category]),
];
const techCategories = new Set(['Techno', 'Pixel', 'Science-fiction']);

function themeButtons() {
  return themes.map(([key, label]) => `<button type="button" data-font-theme="${key}" aria-pressed="${key === ''}">${label}</button>`).join('');
}

function specimen(family, sample = specimenText) {
  return `<p class="font-specimen" data-font-sample="${sample}" style="font-family: '${family}', sans-serif">${sample}</p>`;
}

export const dafontPages = [
  {
    key: 'dafont',
    title: 'DaFont — Catalogue',
    address: 'rewind://dafont',
    html: `<section class="font-archive" data-ie-page="dafont" hidden>
      ${archiveHeader}
      <div class="font-catalog-layout">
        <aside class="font-themes" aria-labelledby="font-themes-title">
          <h2 id="font-themes-title">Thèmes</h2>
          <div class="font-theme-buttons">${themeButtons()}</div>
          <nav class="font-partners" aria-labelledby="font-partners-title">
            <h2 id="font-partners-title">Partenaires</h2>
            <div class="font-partner-links">
              <a href="rewind://wikipedia/annees-2000" data-ie-action="history"><img src="/assets/images/ie7/wikipedia.png" alt="Wikipédia" width="1058" height="1058"></a>
              <a href="rewind://deviantart" data-ie-action="deviantart"><img src="/assets/images/ie7/deviantart.webp" alt="DeviantArt" width="310" height="146"></a>
            </div>
          </nav>
        </aside>
        <div class="font-archive-body font-catalog-body">
          <h1 class="font-catalog-heading" tabindex="-1">Catalogue de polices</h1>
          <div class="font-preview-controls">
            <input type="text" data-font-preview maxlength="120" aria-label="Texte d’essai" placeholder="Saisir un texte">
            <button type="button" data-font-preview-reset disabled>Effacer</button>
            <select data-font-size aria-label="Taille"><option value="">Auto</option><option value="18">18 px</option><option value="24">24 px</option><option value="32">32 px</option><option value="42">42 px</option></select>
            <select data-font-layout aria-label="Affichage">
              <option value="grid">Grille</option>
              <option value="list">Liste</option>
            </select>
          </div>
          <ul class="font-catalog">
            ${fonts.map(([id, name, category, family]) => `<li data-font-category="${category}">
              <a href="rewind://dafont/${id}" data-ie-action="dafont-${id}" aria-label="${name}">
                <span class="font-catalog-label">${name}</span>
                ${specimen(family, name)}
              </a>
            </li>`).join('')}
          </ul>
          <nav class="font-theme-index" aria-label="Index des thèmes">
            ${themeButtons()}
          </nav>
        </div>
      </div>
    </section>`,
  },
  ...fonts.map(([id, name, category, family, analysis]) => ({
    key: `dafont-${id}`,
    title: name,
    address: `rewind://dafont/${id}`,
    html: `<section class="font-archive" data-ie-page="dafont-${id}" hidden>
      ${archiveHeader}
      <div class="font-archive-body">
        <p>${catalogLink}</p>
        <h1 tabindex="-1">${name}</h1>
        <dl class="font-metadata">
          <dt>Classification</dt><dd>${category}</dd>
          <dt>Police d’aperçu</dt><dd>${family}</dd>
          <dt>Concepteur</dt><dd>À documenter pour la police étudiée</dd>
          <dt>Date ou période</dt><dd>À documenter pour la police étudiée</dd>
        </dl>
        <h2>Spécimen</h2>
        ${specimen(family)}
        <h2>Contexte d’usage</h2>
        <p>${contexts[id]}</p>
        <h2>Analyse typographique</h2>
        <p>${analysis}</p>
        ${referenceSection(id)}
      </div>
    </section>`,
  })),
];

export function bindDaFont(page, signal) {
  const themeButtons = page.querySelectorAll('[data-font-theme]');
  const fontCards = page.querySelectorAll('[data-font-category]');
  const preview = page.querySelector('[data-font-preview]');
  const layout = page.querySelector('[data-font-layout]');
  const size = page.querySelector('[data-font-size]');
  const catalog = page.querySelector('.font-catalog');
  const specimens = page.querySelectorAll('[data-font-sample]');

  const resetPreview = page.querySelector('[data-font-preview-reset]');
  function updatePreview() {
    resetPreview.disabled = !preview.value;
    const sample = preview.value.trim();
    for (const specimen of specimens) {
      specimen.textContent = sample || specimen.dataset.fontSample;
    }
  }
  preview.addEventListener('input', updatePreview, { signal });
  resetPreview.addEventListener('click', () => {
    preview.value = '';
    preview.focus();
    updatePreview();
  }, { signal });

  layout.addEventListener('change', () => {
    catalog.classList.toggle('font-catalog-list', layout.value === 'list');
  }, { signal });
  size.addEventListener('change', () => {
    for (const specimen of specimens) {
      specimen.style.fontSize = size.value ? `${size.value}px` : '';
    }
  }, { signal });

  for (const button of themeButtons) {
    button.addEventListener('click', () => {
      const theme = button.dataset.fontTheme;
      for (const option of themeButtons) {
        option.setAttribute('aria-pressed', String(option.dataset.fontTheme === theme));
      }
      for (const card of fontCards) {
        const { fontCategory } = card.dataset;
        const matches = theme === 'tech' ? techCategories.has(fontCategory) : fontCategory === theme;
        card.hidden = Boolean(theme && !matches);
      }
    }, { signal });
  }
}
