import { years2000Article } from './years-2000.mjs';
import { bindDaFont, dafontPages } from './dafont.mjs';
import { bindEbay, ebayPages } from './ebay.mjs';
import { bindDeviantArt, deviantArtPages } from './deviantart.mjs';

const archivePages = [...dafontPages, ...ebayPages, ...deviantArtPages];

const internetIcon = '/desktop/icons/Internet%20Explorer.png';

export function mountInternetExplorer(win, signal) {
  const content = win.el.querySelector('.xp-window-content');
  content.innerHTML = `
    <div class="ie7-navigation" role="group" aria-label="Navigation Internet Explorer">
      <button type="button" data-ie-action="back" title="Précédente" aria-label="Précédente" disabled>
        <span class="ie-navball"><svg class="ie7-arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4L4 12l8 8v-5.1c4.5-.1 6.5.4 8 3.1-.1-6.9-3-9.1-8-9.1V4z"/></svg></span>
      </button>
      <button type="button" data-ie-action="forward" title="Suivante" aria-label="Suivante" disabled>
        <span class="ie-navball"><svg class="ie7-arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l8 8-8 8v-5.1c-4.5-.1-6.5.4-8 3.1.1-6.9 3-9.1 8-9.1V4z"/></svg></span>
      </button>
      <div class="ie-address-field">
        <img src="${internetIcon}" alt="">
        <input type="text" aria-label="Adresse" value="rewind://accueil" readonly>
      </div>
      <form class="ie7-search" role="search" aria-label="Recherche dans la page">
        <input type="search" placeholder="Rechercher" aria-label="Rechercher dans la page">
        <button type="submit" title="Rechercher" aria-label="Rechercher"><span class="ie7-search-mag" aria-hidden="true"></span></button>
      </form>
    </div>
    <div class="rewind-ie-menubar" role="group" aria-label="Barre de menus">
      <button type="button" class="rewind-ie-history-toggle" aria-expanded="false" aria-controls="rewind-ie-history">Historique</button>
      <button type="button" data-ie-action="find">Rechercher dans la page</button>
      <button type="button" data-ie-action="view">Affichage</button>
    </div>
    <div class="ie7-tabsbar">
      <div class="ie7-tabs">
        <div class="ie7-tab active">
          <img src="${internetIcon}" alt="" width="16" height="16">
          <span class="ie7-tab-label">Accueil</span>
        </div>
      </div>
      <div class="ie7-commandbar">
        <button type="button" data-ie-action="home" title="Accueil">
          <span class="ie7-home-glyph" aria-hidden="true"></span>Accueil
        </button>
        <button type="button" data-ie-action="tools" aria-expanded="false" aria-controls="rewind-ie-tools">
          <span class="ie7-tools-glyph" aria-hidden="true"></span>Outils <span aria-hidden="true">▾</span>
        </button>
      </div>
    </div>
    <div id="rewind-ie-tools" role="group" aria-label="Outils Internet Explorer" hidden>
      <button type="button" data-ie-action="find">Rechercher dans la page</button>
      <button type="button" data-ie-action="view">Zoom de la page</button>
      <button type="button" data-ie-action="reset-zoom">Rétablir le zoom à 100 %</button>
    </div>
    <div class="ie-layout">
      <aside class="rewind-ie-history" id="rewind-ie-history" aria-label="Historique local" hidden>
        <strong>Historique</strong>
        <ol></ol>
      </aside>
      <div class="browser-content">
        <div class="ie7-homepage" data-ie-page="home">
          <div class="ie7-portal-banner">
            <img src="${internetIcon}" width="64" height="64" alt="">
            <div>
              <h1 tabindex="-1">Rewind XP</h1>
              <p>Explorez la culture graphique des années 2000.</p>
            </div>
          </div>
          <h2 class="ie7-portal-heading">Sites à explorer</h2>
          <ul class="ie7-archive-links">
            <li><a href="rewind://wikipedia/annees-2000" data-ie-action="history">
              <span class="ie7-portal-preview ie7-preview-wiki"><img src="/assets/images/ie7/wikipedia.png" alt="" width="1058" height="1058"></span>
              <strong>Wikipédia</strong><span>Histoire des années 2000</span>
            </a></li>
            <li><a href="rewind://dafont" data-ie-action="dafont">
              <span class="ie7-portal-preview ie7-preview-dafont"><img src="/assets/images/ie7/dafont.gif" alt="" width="245" height="69"></span>
              <strong>DaFont</strong><span>Catalogue de typographies</span>
            </a></li>
            <li><a href="rewind://ebay" data-ie-action="ebay">
              <span class="ie7-portal-preview ie7-preview-ebay"><img src="/assets/images/ie7/ebay.svg" alt="" width="1543" height="642"></span>
              <strong>eBay</strong><span>Objets de design</span>
            </a></li>
            <li><a href="rewind://deviantart" data-ie-action="deviantart">
              <span class="ie7-portal-preview ie7-preview-deviantart"><img src="/assets/images/ie7/deviantart.webp" alt="" width="310" height="146"></span>
              <strong>DeviantArt</strong><span>Arts et photographie</span>
            </a></li>
          </ul>
        </div>
        ${years2000Article}
        ${archivePages.map(view => view.html).join('')}
      </div>
    </div>
    <div class="ie-statusbar">
      <span class="ie-statustext" role="status">Terminé</span>
      <span class="ie-security"><img src="${internetIcon}" alt=""> Page locale</span>
      <select class="rewind-ie-zoom" aria-label="Zoom de la page">
        <option value="75">75 %</option>
        <option value="100" selected>100 %</option>
        <option value="125">125 %</option>
        <option value="150">150 %</option>
        <option value="200">200 %</option>
      </select>
    </div>`;

  const page = content.querySelector('.browser-content');
  const views = {
    home: { element: page.querySelector('[data-ie-page="home"]'), title: 'Accueil', address: 'rewind://accueil' },
    history: { element: page.querySelector('[data-ie-page="history"]'), title: 'Années 2000', address: 'rewind://wikipedia/annees-2000' },
  };
  for (const { key, title, address } of archivePages) {
    views[key] = { element: page.querySelector(`[data-ie-page="${key}"]`), title, address };
  }
  const entries = [{ key: 'home', scrollTop: 0 }];
  let position = 0;
  let activeView = views.home;
  const address = content.querySelector('.ie-address-field input');
  const tabLabel = content.querySelector('.ie7-tab-label');
  const back = content.querySelector('[data-ie-action="back"]');
  const forward = content.querySelector('[data-ie-action="forward"]');
  const search = content.querySelector('.ie7-search');
  const query = search.querySelector('input');
  const status = content.querySelector('.ie-statustext');
  const zoom = content.querySelector('.rewind-ie-zoom');
  const tools = content.querySelector('#rewind-ie-tools');
  const toolsButton = content.querySelector('[data-ie-action="tools"]');
  const historyPanel = content.querySelector('#rewind-ie-history');
  const historyList = historyPanel.querySelector('ol');
  const historyToggle = content.querySelector('.rewind-ie-history-toggle');
  const searchable = [...page.querySelectorAll('h1, h2:not(:has(a)), h3, .wiki-intro, .wiki-section > p, .ie7-portal-banner p, .ie7-archive-links a > :is(strong, span:last-child), .font-archive-body > p:not(.font-specimen), .market-body > p:not(:has(a), [role]), .da-analysis > p')].map(element => ({
    element,
    text: element.textContent,
  }));

  bindDaFont(page, signal);
  bindEbay(page, signal);
  const syncDeviantArt = bindDeviantArt(page, signal);

  function showTools(open) {
    tools.hidden = !open;
    toolsButton.setAttribute('aria-expanded', String(open));
  }

  function applyZoom() {
    activeView.element.style.zoom = Number(zoom.value) / 100;
  }

  function renderHistory() {
    historyList.replaceChildren(...entries.map((entry, index) => {
      const row = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.historyIndex = index;
      button.textContent = views[entry.key].title;
      if (index === position) button.setAttribute('aria-current', 'page');
      row.append(button);
      return row;
    }));
  }

  function showEntry(entry) {
    const nextView = views[entry.key];
    if (activeView !== nextView) {
      activeView.element.hidden = true;
      activeView = nextView;
      activeView.element.hidden = false;
    }
    address.value = activeView.address;
    if (entry.key === 'deviantart') syncDeviantArt();
    tabLabel.textContent = activeView.title;
    back.disabled = position === 0;
    forward.disabled = position === entries.length - 1;
    query.value = '';
    search.requestSubmit();
    applyZoom();
    activeView.element.querySelector('h1').focus({ preventScroll: true });
    page.scrollTo(0, entry.scrollTop);
    if (!historyPanel.hidden) renderHistory();
  }

  function navigate(key) {
    const entry = entries[position];
    if (entry.key !== key) {
      entry.scrollTop = page.scrollTop;
      const scrollTop = ['dafont', 'ebay', 'deviantart'].includes(key)
        ? entries.findLast(item => item.key === key)?.scrollTop ?? 0
        : 0;
      entries.splice(++position, entries.length, { key, scrollTop });
    } else {
      entry.scrollTop = 0;
    }
    showEntry(entries[position]);
  }
  win.navigate = navigate;

  function moveHistory(offset) {
    const next = position + offset;
    if (next < 0 || next >= entries.length) return;
    entries[position].scrollTop = page.scrollTop;
    position = next;
    showEntry(entries[position]);
  }

  search.addEventListener('submit', event => {
    event.preventDefault();
    const term = query.value.trim();
    let firstMatch;
    for (const { element, text } of searchable) {
      element.textContent = text;
      if (!term || !activeView.element.contains(element)) continue;
      const index = text.toLowerCase().indexOf(term.toLowerCase());
      if (index < 0) continue;
      const mark = document.createElement('mark');
      mark.textContent = text.slice(index, index + term.length);
      element.replaceChildren(text.slice(0, index), mark, text.slice(index + term.length));
      firstMatch ??= mark;
    }
    status.textContent = term && !firstMatch ? 'Texte introuvable' : 'Terminé';
    firstMatch?.scrollIntoView({ block: 'nearest' });
  }, { signal });

  for (const link of page.querySelectorAll('a[data-ie-action]')) {
    link.addEventListener('click', event => {
      event.preventDefault();
      navigate(link.dataset.ieAction);
    }, { signal });
  }
  content.querySelector('button[data-ie-action="home"]').addEventListener('click', () => navigate('home'), { signal });
  back.addEventListener('click', () => moveHistory(-1), { signal });
  forward.addEventListener('click', () => moveHistory(1), { signal });
  historyToggle.addEventListener('click', () => {
    historyPanel.hidden = !historyPanel.hidden;
    historyToggle.setAttribute('aria-expanded', String(!historyPanel.hidden));
    if (!historyPanel.hidden) renderHistory();
  }, { signal });
  historyList.addEventListener('click', event => {
    const entry = event.target.closest('[data-history-index]');
    if (entry) moveHistory(Number(entry.dataset.historyIndex) - position);
  }, { signal });
  for (const link of page.querySelectorAll('[data-wiki-jump]')) {
    link.addEventListener('click', event => {
      event.preventDefault();
      const target = page.querySelector(link.hash);
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    }, { signal });
  }
  zoom.addEventListener('change', applyZoom, { signal });
  toolsButton.addEventListener('click', () => showTools(tools.hidden), { signal });
  for (const button of content.querySelectorAll('[data-ie-action="find"], [data-ie-action="view"]')) {
    button.addEventListener('click', () => {
      showTools(false);
      (button.dataset.ieAction === 'find' ? query : zoom).focus();
    }, { signal });
  }
  tools.querySelector('[data-ie-action="reset-zoom"]').addEventListener('click', () => {
    zoom.value = '100';
    applyZoom();
    showTools(false);
    toolsButton.focus();
  }, { signal });
  document.addEventListener('pointerdown', event => {
    if (!tools.contains(event.target) && !toolsButton.contains(event.target)) showTools(false);
  }, { signal });
  content.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !tools.hidden) {
      showTools(false);
      toolsButton.focus();
    }
  }, { signal });
}
