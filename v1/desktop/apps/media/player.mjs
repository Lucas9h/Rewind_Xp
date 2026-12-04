import { library } from './library.mjs';

const icon = '/desktop/icons/Windows%20Media%20Player.png';
const categories = ['Cinéma', 'Séries', 'Musique'];

function formatTime(seconds) {
  const total = Math.floor(seconds || 0);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

export function mountMediaPlayer(win, signal) {
  const content = win.el.querySelector('.xp-window-content');
  const find = selector => content.querySelector(selector);
  content.innerHTML = `<div class="wmp-player" data-mode="library">
    <header class="wmp-header">
      <img src="${icon}" alt="" width="24" height="24">
      <strong>Lecteur Windows Media</strong>
      <button type="button" class="wmp-open">Ouvrir des fichiers…</button>
      <input type="file" accept="audio/*,video/*" multiple hidden>
    </header>
    <nav class="wmp-modes" aria-label="Modes du lecteur">
      <button type="button" data-wmp-mode="playback" aria-pressed="false">Lecture en cours</button>
      <button type="button" data-wmp-mode="library" aria-pressed="true">Médiathèque</button>
    </nav>
    <div class="wmp-workspace">
      <section class="wmp-playback" aria-label="Lecteur de fichiers locaux">
        <div class="wmp-now-playing">
        <div class="wmp-screen">
          <video playsinline hidden aria-label="Média local"></video>
          <div class="wmp-placeholder">
            <img src="${icon}" alt="" width="64" height="64">
            <p class="wmp-screen-text">Ouvre un fichier audio ou vidéo pour le lire.</p>
          </div>
        </div>
        <section class="wmp-queue" aria-label="File de lecture" hidden><h3>File de lecture</h3><ol></ol></section>
        </div>
        <div class="wmp-controls">
          <div class="wmp-timeline">
            <input type="range" min="0" max="0" value="0" step="0.1" aria-label="Position de lecture" disabled>
            <span class="wmp-time">0:00 / 0:00</span>
          </div>
          <div class="wmp-transport">
            <button type="button" data-media="previous" aria-label="Fichier précédent" title="Fichier précédent" disabled>‹</button>
            <button type="button" data-media="play" aria-label="Lire" title="Lire" disabled>▶</button>
            <button type="button" data-media="stop" aria-label="Arrêter" title="Arrêter" disabled>■</button>
            <button type="button" data-media="next" aria-label="Fichier suivant" title="Fichier suivant" disabled>›</button>
            <label>Volume <input type="range" min="0" max="1" value="1" step="0.05" data-media="volume" aria-label="Volume"></label>
          </div>
          <p class="wmp-status" role="status"></p>
        </div>
      </section>
      <section class="wmp-library" aria-labelledby="wmp-library-title">
        <h2 id="wmp-library-title">Médiathèque</h2>
        <label>Rechercher <input type="search" class="wmp-find" placeholder="Titre ou auteur"></label>
        <div class="wmp-library-layout"><div class="wmp-categories">
        <label>Catégorie <select class="wmp-category">
          <option value="">Toutes</option>
          ${categories.map(category => `<option>${category}</option>`).join('')}
        </select></label>
        </div><div class="wmp-results">
        <p class="wmp-empty" role="status" hidden>Aucune fiche trouvée.</p>
        <ul class="wmp-list">${library.map(work => `<li data-category="${work.category}" data-library-work="${work.id}">
          <button type="button" data-work="${work.id}" aria-expanded="false"><img class="wmp-cover" src="${work.photo.src}" alt="" loading="lazy"><strong>${work.title}</strong><small>${work.category} · ${work.year}</small></button>
        </li>`).join('')}</ul></div>
        <article class="wmp-sheet" hidden></article></div>
      </section>
    </div>
  </div>`;

  const media = find('video');
  const input = find('input[type="file"]');
  const placeholder = find('.wmp-placeholder');
  const screenText = find('.wmp-screen-text');
  const play = find('[data-media="play"]');
  const stop = find('[data-media="stop"]');
  const previous = find('[data-media="previous"]');
  const next = find('[data-media="next"]');
  const queuePanel = find('.wmp-queue');
  const queueList = queuePanel.querySelector('ol');
  let queue = [];
  let queueIndex = -1;
  const timeline = find('.wmp-timeline input');
  const time = find('.wmp-time');
  const status = find('.wmp-status');
  const category = find('.wmp-category');
  const searchLibrary = find('.wmp-find');
  const emptyLibrary = find('.wmp-empty');
  const sheet = find('.wmp-sheet');
  const player = find('.wmp-player');
  const modes = [...content.querySelectorAll('[data-wmp-mode]')];
  let objectUrl;
  let filename;
  let selectedButton;

  function showMode(mode) {
    player.dataset.mode = mode;
    for (const button of modes) button.setAttribute('aria-pressed', String(button.dataset.wmpMode === mode));
  }
  for (const button of modes) {
    button.addEventListener('click', () => showMode(button.dataset.wmpMode), { signal });
  }

  function sync() {
    const duration = Number.isFinite(media.duration) ? media.duration : 0;
    const isPlaying = !media.paused && !media.ended;
    play.disabled = !objectUrl || Boolean(media.error);
    stop.disabled = play.disabled || media.readyState === 0;
    previous.disabled = queueIndex < 1;
    next.disabled = queueIndex < 0 || queueIndex >= queue.length - 1;
    play.textContent = isPlaying ? 'Ⅱ' : '▶';
    const action = isPlaying ? 'Mettre en pause' : 'Lire';
    play.setAttribute('aria-label', action);
    play.title = action;
    timeline.disabled = !duration;
    timeline.max = duration;
    timeline.value = media.currentTime;
    time.textContent = `${formatTime(media.currentTime)} / ${formatTime(duration)}`;
  }

  function clearMedia() {
    if (!objectUrl) return;
    media.pause();
    media.removeAttribute('src');
    media.load();
    URL.revokeObjectURL(objectUrl);
    objectUrl = undefined;
  }

  function loadTrack(index, autoplay = false) {
    const file = queue[index];
    if (!file) return;
    clearMedia();
    queueIndex = index;
    objectUrl = URL.createObjectURL(file);
    filename = file.name;
    placeholder.hidden = false;
    screenText.textContent = file.name;
    media.hidden = true;
    media.src = objectUrl;
    [...queueList.querySelectorAll('button')].forEach((button, position) => {
      button.setAttribute('aria-current', position === index ? 'true' : 'false');
    });
    status.textContent = filename;
    sync();
    if (autoplay) startPlayback();
  }

  find('.wmp-open').addEventListener('click', () => input.click(), { signal });
  input.addEventListener('change', () => {
    if (!input.files.length) return;
    queue = [...input.files];
    input.value = '';
    queueList.replaceChildren(...queue.map((file, index) => {
      const row = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.track = index;
      button.textContent = file.name;
      row.append(button);
      return row;
    }));
    queuePanel.hidden = queue.length < 2;
    showMode('playback');
    loadTrack(0);
  }, { signal });
  queueList.addEventListener('click', event => {
    const button = event.target.closest('[data-track]');
    if (button && Number(button.dataset.track) !== queueIndex) loadTrack(Number(button.dataset.track), !media.paused);
  }, { signal });
  previous.addEventListener('click', () => loadTrack(queueIndex - 1, !media.paused), { signal });
  next.addEventListener('click', () => loadTrack(queueIndex + 1, !media.paused), { signal });
  media.addEventListener('ended', () => loadTrack(queueIndex + 1, true), { signal });

  async function startPlayback() {
    const requestedUrl = objectUrl;
    try {
      await media.play();
    } catch {
      if (!signal.aborted && objectUrl === requestedUrl) status.textContent = 'Lecture impossible pour ce fichier.';
    }
  }
  play.addEventListener('click', () => {
    if (media.paused) startPlayback();
    else media.pause();
  }, { signal });
  stop.addEventListener('click', () => {
    media.pause();
    media.currentTime = 0;
    sync();
  }, { signal });
  timeline.addEventListener('input', () => { media.currentTime = Number(timeline.value); }, { signal });
  find('[data-media="volume"]').addEventListener('input', event => { media.volume = Number(event.target.value); }, { signal });

  media.addEventListener('loadedmetadata', () => {
    const hasVideo = media.videoWidth > 0;
    media.hidden = !hasVideo;
    placeholder.hidden = hasVideo;
  }, { signal });
  for (const event of ['loadedmetadata', 'durationchange', 'timeupdate', 'play', 'pause', 'ended']) {
    media.addEventListener(event, sync, { signal });
  }
  media.addEventListener('error', () => {
    if (!objectUrl) return;
    status.textContent = `Format illisible : ${filename}`;
    sync();
  }, { signal });
  signal.addEventListener('abort', clearMedia, { once: true });

  const normalize = value => value.toLocaleLowerCase('fr').normalize('NFD').replace(/\p{Diacritic}/gu, '');
  function filterLibrary() {
    const query = normalize(searchLibrary.value.trim());
    let hasResults = false;
    for (const row of content.querySelectorAll('[data-category]')) {
      const work = library.find(item => item.id === row.dataset.libraryWork);
      row.hidden = Boolean(category.value && row.dataset.category !== category.value)
        || !normalize(`${work.title} ${work.creator}`).includes(query);
      hasResults ||= !row.hidden;
    }
    emptyLibrary.hidden = hasResults;
    if (selectedButton?.closest('li').hidden) closeSheet();
  }
  category.addEventListener('change', filterLibrary, { signal });
  searchLibrary.addEventListener('input', filterLibrary, { signal });

  find('.wmp-list').addEventListener('click', event => {
    const button = event.target.closest('[data-work]');
    if (!button) return;
    const work = library.find(item => item.id === button.dataset.work);
    selectedButton?.setAttribute('aria-expanded', 'false');
    selectedButton = button;
    button.setAttribute('aria-expanded', 'true');
    sheet.innerHTML = `<button type="button" class="wmp-sheet-close">Retour à la médiathèque</button>
      <h3 tabindex="-1">${work.title}</h3>
      <p>${work.creator} · ${work.year} · ${work.category}</p>
      <figure class="wmp-sheet-photo">
        <img src="${work.photo.src}" alt="${work.photo.caption}">
        <figcaption>${work.photo.caption} · <a href="${work.photo.source}" target="_blank" rel="noopener noreferrer">${work.photo.credit}</a>
        · <a href="${work.photo.licenseUrl}" target="_blank" rel="noopener noreferrer">${work.photo.license}</a> · Image redimensionnée</figcaption>
      </figure>
      <h4>Contexte</h4><p>${work.context}</p>
      <h4>Piste d’analyse</h4><p>${work.analysis}</p>
      <p><a href="${work.source}" target="_blank" rel="noopener noreferrer">${work.sourceLabel} ↗</a></p>`;
    sheet.hidden = false;
    sheet.querySelector('h3').focus();
  }, { signal });
  function closeSheet(restoreFocus = false) {
    sheet.hidden = true;
    selectedButton.setAttribute('aria-expanded', 'false');
    if (!restoreFocus) return;
    if (selectedButton.closest('li').hidden) category.focus();
    else selectedButton.focus();
  }
  sheet.addEventListener('click', event => {
    if (event.target.closest('.wmp-sheet-close')) closeSheet(true);
  }, { signal });
}
