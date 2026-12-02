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
      <button type="button" class="wmp-open">Ouvrir un fichier…</button>
      <input type="file" accept="audio/*,video/*" hidden>
    </header>
    <nav class="wmp-modes" aria-label="Modes du lecteur">
      <button type="button" data-wmp-mode="playback" aria-pressed="false">Lecture en cours</button>
      <button type="button" data-wmp-mode="library" aria-pressed="true">Médiathèque</button>
    </nav>
    <div class="wmp-workspace">
      <section class="wmp-playback" aria-label="Lecteur de fichiers locaux">
        <div class="wmp-screen">
          <video playsinline hidden aria-label="Média local"></video>
          <div class="wmp-placeholder">
            <img src="${icon}" alt="" width="64" height="64">
            <p>Ouvre un fichier audio ou vidéo pour le lire.</p>
          </div>
        </div>
        <div class="wmp-controls">
          <div class="wmp-timeline">
            <input type="range" min="0" max="0" value="0" step="0.1" aria-label="Position de lecture" disabled>
            <span class="wmp-time">0:00 / 0:00</span>
          </div>
          <div class="wmp-transport">
            <button type="button" data-media="play" aria-label="Lire" title="Lire" disabled>▶</button>
            <button type="button" data-media="stop" aria-label="Arrêter" title="Arrêter" disabled>■</button>
            <label>Volume <input type="range" min="0" max="1" value="1" step="0.05" data-media="volume" aria-label="Volume"></label>
          </div>
          <p class="wmp-status" role="status"></p>
        </div>
      </section>
      <section class="wmp-library" aria-labelledby="wmp-library-title">
        <h2 id="wmp-library-title">Médiathèque</h2>
        <label>Rechercher <input type="search" class="wmp-find" placeholder="Titre ou auteur"></label>
        <label>Catégorie <select class="wmp-category">
          <option value="">Toutes</option>
          ${categories.map(category => `<option>${category}</option>`).join('')}
        </select></label>
        <p class="wmp-empty" role="status" hidden>Aucune fiche trouvée.</p>
        <ul class="wmp-list">${library.map(work => `<li data-category="${work.category}" data-library-work="${work.id}">
          <button type="button" data-work="${work.id}">${work.title}<small>${work.category} · ${work.year}</small></button>
        </li>`).join('')}</ul>
        <article class="wmp-sheet" hidden></article>
      </section>
    </div>
  </div>`;

  const media = find('video');
  const input = find('input[type="file"]');
  const placeholder = find('.wmp-placeholder');
  const play = find('[data-media="play"]');
  const stop = find('[data-media="stop"]');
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

  find('.wmp-open').addEventListener('click', () => input.click(), { signal });
  input.addEventListener('change', () => {
    const file = input.files[0];
    if (!file) return;
    input.value = '';
    clearMedia();
    objectUrl = URL.createObjectURL(file);
    filename = file.name;
    placeholder.hidden = true;
    media.hidden = false;
    media.src = objectUrl;
    showMode('playback');
    status.textContent = filename;
    sync();
  }, { signal });

  play.addEventListener('click', async () => {
    if (!media.paused) {
      media.pause();
      return;
    }
    const requestedUrl = objectUrl;
    try {
      await media.play();
    } catch {
      if (!signal.aborted && objectUrl === requestedUrl) status.textContent = 'Lecture impossible pour ce fichier.';
    }
  }, { signal });
  stop.addEventListener('click', () => {
    media.pause();
    media.currentTime = 0;
    sync();
  }, { signal });
  timeline.addEventListener('input', () => { media.currentTime = Number(timeline.value); }, { signal });
  find('[data-media="volume"]').addEventListener('input', event => { media.volume = Number(event.target.value); }, { signal });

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
  }
  category.addEventListener('change', filterLibrary, { signal });
  searchLibrary.addEventListener('input', filterLibrary, { signal });

  find('.wmp-list').addEventListener('click', event => {
    const button = event.target.closest('[data-work]');
    if (!button) return;
    const work = library.find(item => item.id === button.dataset.work);
    selectedButton = button;
    sheet.innerHTML = `<button type="button" class="wmp-sheet-close">Retour à la médiathèque</button>
      <h3 tabindex="-1">${work.title}</h3>
      <p>${work.creator} · ${work.year} · ${work.category}</p>
      <h4>Contexte</h4><p>${work.context}</p>
      <h4>Piste d’analyse</h4><p>${work.analysis}</p>
      <p><a href="${work.source}" target="_blank" rel="noopener noreferrer">${work.sourceLabel} ↗</a></p>`;
    sheet.hidden = false;
    sheet.querySelector('h3').focus();
  }, { signal });
  sheet.addEventListener('click', event => {
    if (!event.target.closest('.wmp-sheet-close')) return;
    sheet.hidden = true;
    if (selectedButton.closest('li').hidden) category.focus();
    else selectedButton.focus();
  }, { signal });
}
