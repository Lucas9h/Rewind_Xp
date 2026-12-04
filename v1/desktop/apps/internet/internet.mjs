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
      <form class="ie-address-field" aria-label="Ouvrir une adresse locale">
        <img src="${internetIcon}" alt="">
        <input type="text" aria-label="Adresse" value="rewind://accueil" list="rewind-ie-addresses" autocomplete="off" spellcheck="false">
        <datalist id="rewind-ie-addresses"></datalist>
        <button type="submit" class="rewind-ie-go" aria-label="Aller à l’adresse" title="Aller à l’adresse">→</button>
      </form>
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
      <div class="ie7-tabs" role="group" aria-label="Onglets ouverts"></div>
      <button class="ie7-newtab" type="button" aria-label="Nouvel onglet" title="Nouvel onglet">+</button>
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
    <dialog class="ie-image-viewer" aria-label="Image agrandie">
      <form method="dialog"><button type="submit" autofocus>Fermer</button></form>
      <figure><div class="ie-image-preview"></div><figcaption></figcaption></figure>
    </dialog>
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

  const firstPage = content.querySelector('.browser-content');
  const template = firstPage.cloneNode(true);
  const tabStrip = content.querySelector('.ie7-tabs');
  const newTab = content.querySelector('.ie7-newtab');
  const tabs = [];
  let activeTab;

  const addressForm = content.querySelector('.ie-address-field');
  const address = addressForm.querySelector('input');
  const suggestions = addressForm.querySelector('datalist');
  const destinations = new Map([
    ['rewind://accueil', 'home'],
    ['rewind://wikipedia/annees-2000', 'history'],
    ...archivePages.map(view => [view.address, view.key]),
  ]);
  const aliases = new Map([
    ['accueil', 'home'], ['wikipedia.org', 'history'], ['fr.wikipedia.org', 'history'],
    ['fr.wikipedia.org/wiki/années_2000', 'history'],
    ['dafont.com', 'dafont'], ['dafont.com/fr', 'dafont'],
    ['ebay.fr', 'ebay'], ['ebay.com', 'ebay'], ['deviantart.com', 'deviantart'],
  ]);
  for (const [url, key] of destinations) {
    if (['home', 'history', 'dafont', 'ebay', 'deviantart'].includes(key)) {
      suggestions.append(new Option('', url));
    }
  }
  addressForm.addEventListener('submit', event => {
    event.preventDefault();
    let input = address.value.trim().toLowerCase();
    try { input = decodeURI(input); } catch { /* L’adresse reste telle qu’elle a été saisie. */ }
    const normalized = input.replace(/\/+$/, '');
    const key = destinations.get(normalized)
      ?? aliases.get(normalized.replace(/^https?:\/\//, '').replace(/^www\./, ''));
    if (key) navigate(key);
    else status.textContent = 'Adresse indisponible dans les archives locales.';
  }, { signal });
  address.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      address.value = activeTab.view.address;
      status.textContent = 'Terminé';
    }
  }, { signal });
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
  const imageViewer = content.querySelector('.ie-image-viewer');
  content.addEventListener('click', event => {
    const trigger = event.target.closest('[data-ie-image]');
    if (!trigger) return;
    const visual = trigger.firstElementChild;
    const enlarged = visual.cloneNode(true);
    if (visual instanceof HTMLImageElement) {
      enlarged.src = visual.currentSrc || visual.src;
      enlarged.removeAttribute('width');
      enlarged.removeAttribute('height');
      enlarged.loading = 'eager';
    }
    imageViewer.querySelector('.ie-image-preview').replaceChildren(enlarged);
    const caption = trigger.closest('figure').querySelector('figcaption');
    imageViewer.querySelector('figcaption').replaceChildren(
      ...Array.from(caption.childNodes, node => node.cloneNode(true)),
    );
    imageViewer.showModal();
  }, { signal });
  signal.addEventListener('abort', () => imageViewer.close(), { once: true });

  function addTab(key = 'home', initialPage) {
    saveTab();
    const page = initialPage ?? template.cloneNode(true);
    activeTab?.page.replaceWith(page);
    const resources = new AbortController();
    const tabSignal = AbortSignal.any([signal, resources.signal]);
    const views = Object.fromEntries([
      { key: 'home', title: 'Accueil', address: 'rewind://accueil' },
      { key: 'history', title: 'Années 2000', address: 'rewind://wikipedia/annees-2000' },
      ...archivePages,
    ].map(({ key, title, address }) => [
      key, { element: page.querySelector(`[data-ie-page="${key}"]`), title, address },
    ]));
    const searchable = [...page.querySelectorAll('h1, :is(h2, h3):not(:has(a)), .wiki-intro, .wiki-section > p, .ie7-portal-banner p, .ie7-archive-links a > :is(strong, span:last-child), .font-archive-body > p:not(.font-specimen), .market-description > p, .da-analysis > p')].map(element => ({
      element,
      text: element.textContent,
    }));

    bindDaFont(page, tabSignal);
    bindEbay(page, tabSignal);
    const syncDeviantArt = bindDeviantArt(page, tabSignal);

    const element = document.createElement('div');
    element.className = 'ie7-tab';
    element.innerHTML = `<button type="button" class="ie7-tab-select">
      <img src="${internetIcon}" alt="" width="16" height="16">
      <span class="ie7-tab-label"></span>
    </button><button type="button" class="ie7-tab-close" title="Fermer l’onglet">×</button>`;
    const tab = {
      page, resources, views, searchable, syncDeviantArt, element,
      select: element.querySelector('.ie7-tab-select'),
      close: element.querySelector('.ie7-tab-close'),
      label: element.querySelector('.ie7-tab-label'),
      entries: [{ key, scrollTop: 0 }],
      position: 0,
      view: views.home,
      query: '',
      zoom: '100',
    };
    tab.select.addEventListener('click', () => activateTab(tab), { signal: tabSignal });
    tab.close.addEventListener('click', () => closeTab(tab), { signal: tabSignal });
    tabs.push(tab);
    tabStrip.append(element);
    activeTab = tab;
    updateCloseButtons();
    renderTab(true);
  }

  function saveTab() {
    if (!activeTab) return;
    activeTab.entries[activeTab.position].scrollTop = activeTab.page.scrollTop;
    activeTab.query = query.value;
    activeTab.zoom = zoom.value;
  }

  function activateTab(tab) {
    if (tab !== activeTab) {
      saveTab();
      activeTab.page.replaceWith(tab.page);
      activeTab = tab;
      renderTab(true);
    }
    tab.select.focus({ preventScroll: true });
  }

  function updateCloseButtons() {
    for (const tab of tabs) tab.close.hidden = tabs.length === 1;
  }

  function closeTab(tab) {
    const index = tabs.indexOf(tab);
    if (tabs.length === 1) return;
    tabs.splice(index, 1);
    if (activeTab === tab) activateTab(tabs[index] ?? tabs[index - 1]);
    else if (tab.element.contains(document.activeElement)) activeTab.select.focus({ preventScroll: true });
    tab.resources.abort();
    tab.element.remove();
    updateCloseButtons();
  }

  function showTools(open) {
    tools.hidden = !open;
    toolsButton.setAttribute('aria-expanded', String(open));
  }

  function applyZoom() {
    activeTab.view.element.style.zoom = Number(zoom.value) / 100;
  }

  function renderHistory() {
    const { entries, position, views } = activeTab;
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

  function renderTab(switching = false) {
    const tab = activeTab;
    const entry = tab.entries[tab.position];
    const view = tab.views[entry.key];
    if (tab.view !== view) {
      tab.view.element.hidden = true;
      tab.view = view;
      view.element.hidden = false;
    }
    if (entry.key.startsWith('deviantart')) tab.syncDeviantArt();
    address.value = view.address;
    tab.label.textContent = view.title;
    tab.select.title = view.title;
    tab.close.setAttribute('aria-label', `Fermer l’onglet ${view.title}`);
    back.disabled = tab.position === 0;
    forward.disabled = tab.position === tab.entries.length - 1;
    query.value = switching ? tab.query : '';
    zoom.value = tab.zoom;
    applyZoom();
    highlightSearch(false);
    if (switching) {
      for (const item of tabs) {
        item.element.classList.toggle('active', item === tab);
        item.select.setAttribute('aria-pressed', String(item === tab));
      }
      showTools(false);
      const offset = tab.element.getBoundingClientRect().left - tabStrip.getBoundingClientRect().left + tabStrip.scrollLeft;
      if (offset < tabStrip.scrollLeft) tabStrip.scrollLeft = offset;
      if (offset + tab.element.offsetWidth > tabStrip.scrollLeft + tabStrip.clientWidth) {
        tabStrip.scrollLeft = offset + tab.element.offsetWidth - tabStrip.clientWidth;
      }
    } else {
      view.element.querySelector('h1').focus({ preventScroll: true });
    }
    tab.page.scrollTo(0, entry.scrollTop);
    if (!historyPanel.hidden) renderHistory();
  }

  function navigate(key) {
    if (!Object.hasOwn(activeTab.views, key)) return;
    saveTab();
    const tab = activeTab;
    const entry = tab.entries[tab.position];
    if (entry.key !== key) {
      const scrollTop = ['dafont', 'ebay', 'deviantart'].includes(key)
        ? tab.entries.findLast(item => item.key === key)?.scrollTop ?? 0
        : 0;
      tab.entries.splice(++tab.position, tab.entries.length, { key, scrollTop });
    } else {
      entry.scrollTop = 0;
    }
    renderTab();
  }
  win.navigate = navigate;

  function moveHistory(offset) {
    const tab = activeTab;
    const next = tab.position + offset;
    if (next < 0 || next >= tab.entries.length) return;
    saveTab();
    tab.position = next;
    renderTab();
  }

  function highlightSearch(reveal) {
    const term = query.value.trim();
    let firstMatch;
    for (const { element, text } of activeTab.searchable) {
      if (element.querySelector('mark')) element.textContent = text;
      if (!term || !activeTab.view.element.contains(element)) continue;
      const index = text.toLowerCase().indexOf(term.toLowerCase());
      if (index < 0) continue;
      const mark = document.createElement('mark');
      mark.textContent = text.slice(index, index + term.length);
      element.replaceChildren(text.slice(0, index), mark, text.slice(index + term.length));
      firstMatch ??= mark;
    }
    status.textContent = term && !firstMatch ? 'Texte introuvable' : 'Terminé';
    if (reveal) firstMatch?.scrollIntoView({ block: 'nearest' });
  }

  search.addEventListener('submit', event => {
    event.preventDefault();
    highlightSearch(true);
  }, { signal });

  function openTab(key) {
    addTab(key);
    activeTab.select.focus({ preventScroll: true });
  }

  newTab.addEventListener('click', () => openTab('home'), { signal });
  tabStrip.addEventListener('wheel', event => {
    if (event.deltaX || !event.deltaY || tabStrip.scrollWidth <= tabStrip.clientWidth) return;
    event.preventDefault();
    tabStrip.scrollLeft += event.deltaY * (event.deltaMode ? 30 : 1);
  }, { signal, passive: false });
  tabStrip.addEventListener('keydown', event => {
    const index = tabs.findIndex(tab => tab.select === event.target);
    if (index < 0) return;
    if (event.key === 'Delete') {
      event.preventDefault();
      closeTab(tabs[index]);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      activateTab(tabs[(index + direction + tabs.length) % tabs.length]);
    }
  }, { signal });
  for (const type of ['click', 'auxclick']) {
    content.addEventListener(type, event => {
      const link = event.target.closest('a[data-ie-action]');
      if (!link || !activeTab.page.contains(link)) return;
      if (type === 'auxclick' && event.button !== 1) return;
      event.preventDefault();
      if (event.ctrlKey || event.metaKey || event.button === 1) openTab(link.dataset.ieAction);
      else navigate(link.dataset.ieAction);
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
    if (entry) moveHistory(Number(entry.dataset.historyIndex) - activeTab.position);
  }, { signal });
  content.addEventListener('click', event => {
    const link = event.target.closest('[data-wiki-jump]');
    if (!link) return;
    event.preventDefault();
    const target = activeTab.page.querySelector(link.hash);
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  }, { signal });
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
  addTab('home', firstPage);
}
