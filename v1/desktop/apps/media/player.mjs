import { library } from './library.mjs';

const icon = '/desktop/icons/Windows%20Media%20Player.png';

// Silhouettes redessinées d’après les captures WMP 11 sous XP (ActiveWin, 2006).
const symbols = {
  back: 'M3 8h9L8 4l3-3 9 9-9 9-3-3 4-4H3Z',
  play: 'M5 2Q5 1 6 1.5L19 9Q20 10 19 11L6 18.5Q5 19 5 18Z',
  pause: 'M4 2h4v16H4zM12 2h4v16h-4z',
  stop: 'M3 3h14v14H3z',
  next: 'M1 3l8 7-8 7zM9 3l8 7-8 7zM17 3h2v14h-2z',
  repeat: 'M12 2a8 8 0 1 1-7 1l2 2.5a5 5 0 1 0 5-.4V8L7 3.5 12 0Z',
  shuffle: 'M1 4h3c6 0 6 11 11 11v-3l5 4-5 4v-2C7 18 8 7 4 7H1zM1 15h3q2 0 3-2l2 3q-2 2-5 2H1zM10 6q2-4 5-4V0l5 4-5 4V5q-2 0-3 4Z',
  full: 'M2 11l2.5 2.5 9-9L11 2h7v7l-2.5-2.5-9 9L9 18H2Z',
  panel: 'M1 3h18v14H1zM3 5v10h9V5zM14 5v10h3V5z',
  layout: 'M1 2h4v4H1zM7 3h12v2H7zM1 8h4v4H1zM7 9h12v2H7zM1 14h4v4H1zM7 15h12v2H7z',
};

function pictogram(key) {
  const shape = { forward: 'back', previous: 'next', tree: 'panel' }[key] || key;
  return `<svg class="wmp-symbol" viewBox="0 0 20 20" preserveAspectRatio="none" width="16" height="16" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${symbols[shape]}"/></svg>`;
}

function formatTime(seconds) {
  const total = Math.floor(seconds || 0);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

export function mountMediaPlayer(win, signal) {
  const content = win.el.querySelector('.xp-window-content');
  const find = selector => content.querySelector(selector);
  const menus = {
    File: [['open','Ouvrir des fichiers…'], ['clear','Vider la file de lecture']],
    View: [['library','Médiathèque'], ['playback','Lecture en cours'], ['panel','Afficher / masquer le volet'], ['layout','Changer de présentation']],
    Play: [['play','Lecture / Pause'], ['stop','Arrêter'], ['previous','Précédent'], ['next','Suivant'], ['shuffle','Lecture aléatoire'], ['repeat','Répéter la liste']],
    Tools: [['mute','Muet'], ['visual','Afficher / masquer le visualiseur'], ['reset','Effacer mes notes']],
    Help: [['guide','Guide média'], ['help','Utiliser le lecteur']],
  };
  const tabs = { playback:'Now Playing', library:'Médiathèque', cinema:'Cinéma', series:'Séries', music:'Musique', guide:'Media Guide' };
  const filters = { cinema:'Cinéma', series:'Séries', music:'Musique' };
  const btn = (key, label) => `<button data-action="${key}" aria-label="${label}" title="${label}">${key === 'open' ? label : pictogram(key)}</button>`;
  const ratings = new Map();
  const starIcon = '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5 10 5.7 14.6 6.3 11.3 9.5 12.1 14.1 8 11.9 3.9 14.1 4.7 9.5 1.4 6.3 6 5.7Z"/></svg>';
  const stars = work => `<span class="wmp-stars" data-id="${work.id}">${[1,2,3,4,5].map(n =>
    `<button type="button" data-score="${n}" aria-pressed="false" aria-label="Noter ${work.title} : ${n} sur 5" title="${n} / 5">${starIcon}</button>`).join('')}</span>`;
  content.innerHTML = `<div class="wmp-player">
    <header class="wmp-header">
      ${Object.keys(menus).map(name=>`<button data-menu="${name}" aria-expanded="false">${name}</button>`).join('')}
      <input type="file" accept="audio/*,video/*" multiple hidden>
      <div class="wmp-popup" hidden></div>
    </header>
    <nav class="wmp-modes" aria-label="Modes du lecteur">
      ${btn('back','Précédent dans l’historique')}${btn('forward','Suivant dans l’historique')}
      ${Object.entries(tabs).map(([key,name])=>`<button data-wmp-mode="${key}">${key==='guide'?'<img src="/desktop/icons/Windows%20Flag.png" alt="">':''}${name}</button>`).join('')}
    </nav>
    <div class="wmp-workspace">
      <section class="wmp-now-playing">
        <div class="wmp-screen">
          <video playsinline hidden aria-label="Média local"></video>
          <div class="wmp-placeholder">
            <img alt=""><div><strong class="wmp-screen-text"></strong><p></p></div>
            <canvas aria-hidden="true"></canvas>
          </div>
        </div>
        <aside class="wmp-queue"><div class="wmp-info"></div>
          <section class="wmp-track-list" hidden><h3>File de lecture</h3><ol></ol></section>
          ${btn('open','Ouvrir des fichiers…')}
        </aside>
      </section>
      <section class="wmp-library">
        <div class="wmp-tools"><img src="/desktop/icons/My%20Music.png" alt="" width="17">
          <button data-wmp-mode="library">Médiathèque</button> ▸ <span class="wmp-path"></span>
          ${btn('tree','Volet de navigation')}${btn('layout','Tableau ou vignettes')}
          <input type="search" class="wmp-find" placeholder="Rechercher" aria-label="Rechercher par titre ou auteur">
          ${btn('panel','Afficher ou masquer la fiche')}
        </div>
        <div class="wmp-library-layout">
          <nav class="wmp-categories">
            ${Object.entries({playback:'Lecture en cours',library:'Toutes les fiches',...filters}).map(([key,name],i)=>`<button data-wmp-mode="${key}"><img width="16" height="16" alt="" src="/desktop/icons/${encodeURIComponent(['Windows Media Player','Music Folder','Windows Movie Maker','My Videos','My Music'][i])}.png">${name}</button>`).join('')}
            ${btn('open','Ouvrir des fichiers…')}
          </nav>
          <div class="wmp-results">
            <table><thead><tr>${['Album / œuvre','Titre','Durée','Ma note','Auteur','Année'].map((name,i)=>`<th>${i===0||i===2?name:`<button data-sort="${i}">${name}</button>`}</th>`).join('')}</tr></thead>
            <tbody>${library.map(w=>`<tr data-id="${w.id}" title="Double-cliquer pour lire : ${w.track.label}">
              <td><button data-work="${w.id}" aria-label="Lire : ${w.title}"><img src="${w.photo.src}" alt=""></button></td>
              <td><button data-work="${w.id}">${w.title}</button><small>${w.category}</small></td>
              <td>${w.duration || '—'}</td><td>${stars(w)}</td><td>${w.creator}</td><td>${w.year}</td>
            </tr>`).join('')}</tbody></table>
            <p class="wmp-empty" role="status" hidden>Aucune fiche trouvée.</p>
          </div>
          <article class="wmp-sheet" hidden></article>
        </div>
      </section>
      <div class="wmp-controls">
        <div class="wmp-timeline"><input type="range" min="0" max="0" value="0" step="0.1" aria-label="Position de lecture" disabled></div>
        <div class="wmp-current"><img alt=""><span class="wmp-status" role="status"></span><span class="wmp-time"></span></div>
        <div class="wmp-transport">
          <svg class="wmp-control-curve" viewBox="0 0 360 52" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 3C28 3 28 49 47 49H313C332 49 332 3 358 3"/>
          </svg>
          <div class="wmp-transport-side wmp-transport-before">
            ${btn('shuffle','Lecture aléatoire')}${btn('repeat','Répéter la liste')}
            <span class="wmp-control-divider" aria-hidden="true"></span>
            <button type="button" data-media="stop" aria-label="Arrêter" title="Arrêter" disabled>${pictogram('stop')}</button>
            <button type="button" data-media="previous" aria-label="Fichier précédent" title="Fichier précédent" disabled>${pictogram('previous')}</button>
          </div>
          <button type="button" data-media="play" aria-label="Lire" title="Lire" disabled>${pictogram('play')}</button>
          <div class="wmp-transport-side">
            <button type="button" data-media="next" aria-label="Fichier suivant" title="Fichier suivant" disabled>${pictogram('next')}</button>
            <button type="button" data-media="mute" aria-label="Muet" title="Muet" aria-pressed="false">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M1 6h3l4-4v12l-4-4H1z"/><path stroke="currentColor" fill="none" d="M10 5q3 3 0 6m2-8q5 5 0 10"/></svg>
            </button>
            <label><input type="range" min="0" max="1" value="1" step="0.05" data-media="volume" aria-label="Volume"></label>
          </div>
        </div>
        <div class="wmp-right">${btn('panel','Volet de détails')}${btn('full','Plein écran')}</div>
      </div>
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

  const searchLibrary = find('.wmp-find');
  const emptyLibrary = find('.wmp-empty');
  const sheet = find('.wmp-sheet');
  const player = find('.wmp-player');
  const modes = [...content.querySelectorAll('[data-wmp-mode]')];
  let objectUrl;
  let filename;
  let work = library.find(w => w.category === 'Musique') || library[0];
  const info = find('.wmp-info');
  const popup = find('.wmp-popup');
  const action = key => find(`[data-action="${key}"]`);
  const history = [];
  let cursor = -1;
  let sort = 0, direction = 1;
  let shuffle = false, repeat = false;
  function updateStars() {
    for (const group of player.querySelectorAll('.wmp-stars')) {
      const score = ratings.get(group.dataset.id) || 0;
      for (const button of group.children) {
        button.toggleAttribute('data-filled', +button.dataset.score <= score);
        button.setAttribute('aria-pressed', String(+button.dataset.score === score));
      }
    }
  }
  function details(work) {
    return `      <h3 tabindex="-1">${work.title}</h3>
      <p>${work.creator} · ${work.year} · ${work.category}</p>
      <figure class="wmp-sheet-photo">
        <img src="${work.photo.src}" alt="${work.photo.caption}">
        <figcaption>${work.photo.caption}${work.photo.source ? ` · <a href="${work.photo.source}" target="_blank" rel="noopener noreferrer">${work.photo.credit}</a>
        · <a href="${work.photo.licenseUrl}" target="_blank" rel="noopener noreferrer">${work.photo.license}</a> · Image redimensionnée` : ''}</figcaption>
      </figure>
      ${work.duration ? `<p>Durée : <a href="${work.durationSource}" target="_blank" rel="noopener noreferrer">${work.duration}</a></p>` : ''}
      <h4>Contexte</h4><p>${work.context}</p>
      <h4>Analyse</h4><p>${work.analysis}</p>
      <h4>Importance culturelle</h4><p>${work.culturalImportance}</p>
      ${work.groupAnalysis ? `<p><a href="${work.groupAnalysis}" target="_blank" rel="noopener noreferrer">Analyse du groupe · Figma, diapos 56 et 57</a></p>` : ''}
      <p><a href="${work.source}" target="_blank" rel="noopener noreferrer">${work.sourceLabel} ↗</a></p>`;
  }
  function refreshInfo() {
    const current = queue[queueIndex]?.item || work;
    const local = Boolean(objectUrl) && !queue[queueIndex]?.item;
    const art = local ? icon : current.photo.src;
    find('.wmp-placeholder img').src = find('.wmp-current img').src = art;
    screenText.textContent = status.textContent = objectUrl ? filename : work.title;
    status.title = status.textContent;
    find('.wmp-placeholder p').textContent = local ? 'Fichier local' : current.creator + ' · ' + current.year;
    info.innerHTML = local ? `<img src="${icon}" width="64" alt=""><p></p>` :
      `${stars(current)}${details(current)}`;
    if (local) info.querySelector('p').textContent = filename;
    else updateStars();
    queuePanel.scrollTop = 0;
    sync();
    draw();
  }
  const normalize = value => String(value).toLocaleLowerCase('fr').normalize('NFD').replace(/\p{Diacritic}/gu, '');
  function filterLibrary() {
    const query = normalize(searchLibrary.value.trim());
    const category = filters[player.dataset.mode];
    let count = 0;
    for (const row of find('tbody').rows) {
      const w = library.find(item=>item.id===row.dataset.id);
      row.hidden = Boolean(category && category !== w.category) || !normalize(w.title+' '+w.creator+' '+w.track.label).includes(query);
      if (!row.hidden) count++;
      row.classList.toggle('selected', w===work);
      if (row.hidden && w===work) sheet.hidden = true;
    }
    emptyLibrary.hidden = count > 0;
    find('.wmp-tools [data-action=panel]').disabled = !count && sheet.hidden;
  }
  function showMode(mode, record = true) {
    if (record && history[cursor] !== mode) {
      history.splice(++cursor, history.length, mode);
    }
    action('back').disabled = cursor <= 0;
    action('forward').disabled = cursor >= history.length-1;
    player.dataset.mode = mode;
    for (const button of modes) button.setAttribute('aria-pressed', String(button.dataset.wmpMode===mode));
    find('.wmp-path').textContent = filters[mode] || (mode==='guide'?'Guide média':'Toutes les fiches');
    sheet.hidden = mode !== 'guide';
    if (!sheet.hidden) { searchLibrary.value = ''; openSheet(work); }
    filterLibrary();
    draw();
  }
  function openSheet(item) {
    work = item;
    sheet.innerHTML = details(work);
    sheet.hidden = false;
    sheet.scrollTop = 0;
    if (!objectUrl) refreshInfo();
    filterLibrary();
  }
  function sortRows(index) {
    direction = sort === index ? -direction : 1;
    sort = index;
    const body = find('tbody');
    const value = row => index===3 ? String(ratings.get(row.dataset.id)||0) : row.cells[index].textContent;
    body.append(...[...body.rows].sort((a,b)=>direction*value(a).localeCompare(value(b),'fr')));
    for (const button of player.querySelectorAll('[data-sort]')) {
      button.parentElement.setAttribute('aria-sort', +button.dataset.sort===index ? (direction===1?'ascending':'descending') : 'none');
    }
  }
  function closeMenu() {
    popup.hidden = true;
    for (const b of player.querySelectorAll('[data-menu]')) b.setAttribute('aria-expanded','false');
  }
  function execute(key) {
    if (tabs[key]) return showMode(key);
    const control = find(`button[data-media="${key}"]`);
    if (control) return control.click();
    switch (key) {
      case 'back': showMode(history[--cursor],false); break;
      case 'forward': showMode(history[++cursor],false); break;
      case 'open': input.click(); break;
      case 'clear':
        clearMedia(); queue = []; queueIndex = -1; queueList.replaceChildren();
        find('.wmp-track-list').hidden = true;
        media.hidden = true; placeholder.hidden = false; refreshInfo(); sync(); break;
      case 'full':
        if (document.fullscreenElement) document.exitFullscreen();
        else player.requestFullscreen().catch(()=>{status.textContent='Plein écran indisponible';});
        break;
      case 'tree': player.classList.toggle('no-tree'); break;
      case 'layout': player.classList.toggle('tiles'); break;
      case 'panel':
        if (player.dataset.mode==='playback') queuePanel.hidden = !queuePanel.hidden;
        else if (!sheet.hidden) {
          if (player.dataset.mode === 'guide') showMode('library');
          sheet.hidden = true; filterLibrary();
          find(`[data-work="${work.id}"]`).focus();
        } else {
          const row = find('tbody tr.selected:not([hidden])') || find('tbody tr:not([hidden])');
          if (row) openSheet(library.find(w=>w.id===row.dataset.id));
        }
        break;
      case 'shuffle': shuffle = !shuffle; sync(); break;
      case 'repeat': repeat = !repeat; sync(); break;
      case 'visual': canvas.hidden = !canvas.hidden; draw(); break;
      case 'reset': ratings.clear(); updateStars(); break;
      case 'help':
        showMode('library');
        sheet.hidden = false;
        sheet.innerHTML = '<button data-action="panel">Fermer</button><h3>Utiliser le lecteur</h3><p>Double-cliquez sur une ligne ou appuyez sur Entrée pour lancer la lecture. Sélectionnez une ligne puis ouvrez le volet de détails pour lire son analyse. Now Playing présente la fiche sélectionnée quand aucun fichier local n’est chargé.</p><p>File → Ouvrir des fichiers… permet de lire vos fichiers audio et vidéo. Videz la file pour revenir aux fiches.</p><p>Les étoiles sont vos notes jusqu’à la fermeture du lecteur. Un tiret indique une durée inconnue.</p>';
        break;
    }
  }
  const rows = find('tbody');
  function mediaRow(event) {
    if (event.target.closest('.wmp-stars')) return null;
    return event.target.closest('tr[data-id]');
  }
  rows.addEventListener('click', event => {
    const row = mediaRow(event);
    if (!row) return;
    work = library.find(item => item.id === row.dataset.id);
    if (event.detail === 0) {
      // Activation clavier ou technologie d’assistance.
      playLibrary(work.id);
    } else if (!sheet.hidden) {
      openSheet(work);
    } else {
      filterLibrary();
      if (!objectUrl) refreshInfo();
    }
  }, { signal });
  rows.addEventListener('dblclick', event => {
    const row = mediaRow(event);
    if (row) playLibrary(row.dataset.id);
  }, { signal });

  player.addEventListener('click', event => {
    const b = event.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    const expanded = b.getAttribute('aria-expanded')==='true';
    closeMenu();
    if (d.menu && !expanded) {
      popup.innerHTML = menus[d.menu].map(([key,label])=>{
        const disabled = find(`button[data-media="${key}"]`)?.disabled || (key==='clear' && !queue.length);
        return `<button data-command="${key}" ${disabled?'disabled':''}>${label}</button>`;
      }).join('');
      popup.style.left = Math.min(b.offsetLeft,Math.max(0,player.clientWidth-196))+'px';
      popup.hidden = false;
      b.setAttribute('aria-expanded','true');
    } else if (d.wmpMode) showMode(d.wmpMode);
    else if (d.command || d.action) execute(d.command || d.action);
    else if (d.score) {
      const id = b.parentElement.dataset.id;
      ratings.set(id,ratings.get(id)===+d.score ? 0 : +d.score);
      updateStars();
    } else if (d.sort) sortRows(+d.sort);
  }, {signal});
  document.addEventListener('pointerdown', e=>{ if (!find('.wmp-header').contains(e.target)) closeMenu(); }, {signal});
  player.addEventListener('keydown', e=>{
    if (e.key==='Escape') { find('[data-menu][aria-expanded=true]')?.focus(); closeMenu(); }
  }, {signal});
  searchLibrary.addEventListener('input',filterLibrary,{signal});

  const canvas = find('canvas');
  const ctx = canvas.getContext('2d');
  let audio, analyser, bins, frame;
  function draw() {
    cancelAnimationFrame(frame);
    if (signal.aborted || canvas.hidden || player.dataset.mode!=='playback' || !media.hidden) return;
    const width = canvas.width = canvas.clientWidth;
    canvas.height = 145;
    analyser?.getByteFrequencyData(bins);
    for (let x=0,i=0; x<width; x+=18,i++) {
      const levels = objectUrl ? Math.round((bins?.[i] || 0)/32) : 2+Math.round(1.7*Math.sin(i*1.6)+1.2*Math.cos(i*.5));
      for(let j=0;j<Math.max(1,levels);j++) {
        ctx.fillStyle = 'rgba(25,112,198,'+(.34+j*.09)+')';
        ctx.fillRect(x,92-j*13,12,10);
        ctx.strokeStyle='#2365a999'; ctx.strokeRect(x+.5,92.5-j*13,11,9);
        if(j<3) {ctx.fillStyle='rgba(69,145,219,'+(.23-j*.07)+')';ctx.fillRect(x,107+j*13,12,10);}
      }
    }
    if (!media.paused && !matchMedia('(prefers-reduced-motion: reduce)').matches) frame=requestAnimationFrame(draw);
  }
  const observer = new ResizeObserver(draw);
  observer.observe(find('.wmp-screen'));
  signal.addEventListener('abort',()=>{observer.disconnect();cancelAnimationFrame(frame);audio?.close();},{once:true});
  media.addEventListener('playing',draw,{signal});
  showMode('library');
  refreshInfo();

  function sync() {
    const duration = Number.isFinite(media.duration) ? media.duration : 0;
    const isPlaying = !media.paused && !media.ended;
    play.disabled = objectUrl ? Boolean(media.error) : !work.track;
    stop.disabled = play.disabled || media.readyState === 0;
    action('repeat').setAttribute('aria-pressed',repeat);
    action('shuffle').setAttribute('aria-pressed',shuffle);
    previous.disabled = queueIndex < 1;
    next.disabled = queueIndex < 0 || (!repeat && !shuffle && queueIndex >= queue.length - 1) || queue.length < 2;
    const symbol = isPlaying ? 'pause' : 'play';
    if (play.dataset.symbol !== symbol) {
      play.dataset.symbol = symbol;
      play.innerHTML = pictogram(symbol);
    }
    const playLabel = isPlaying ? 'Mettre en pause' : 'Lire';
    play.setAttribute('aria-label', playLabel);
    play.title = playLabel;
    timeline.disabled = !duration;
    timeline.max = duration;
    timeline.value = media.currentTime;
    timeline.style.setProperty('--played', (duration ? media.currentTime/duration*100 : 0)+'%');
    time.textContent = formatTime(media.currentTime);
  }

  function clearMedia() {
    if (!objectUrl) return;
    media.pause();
    media.removeAttribute('src');
    media.load();
    if (objectUrl.startsWith('blob:')) URL.revokeObjectURL(objectUrl);
    objectUrl = undefined;
  }

  function loadTrack(index, autoplay = false) {
    const file = queue[index];
    if (!file) return;
    clearMedia();
    queueIndex = index;
    objectUrl = file.item ? file.item.track.src : URL.createObjectURL(file);
    filename = file.name;
    placeholder.hidden = false;
    screenText.textContent = file.name;
    media.hidden = true;
    media.src = objectUrl;
    [...queueList.querySelectorAll('button')].forEach((button, position) => {
      button.setAttribute('aria-current', position === index ? 'true' : 'false');
    });
    refreshInfo();
    sync();
    if (autoplay) startPlayback();
  }

  input.addEventListener('change', () => {
    if (!input.files.length) return;
    setQueue([...input.files], 0, false);
    input.value = '';
  }, { signal });

  function playLibrary(id) {
    const items = library.filter(item => item.track).map(item => ({
      item, name: item.category === 'Musique' ? item.track.label : item.title,
    }));
    setQueue(items, items.findIndex(entry => entry.item.id === id), true);
  }

  function setQueue(items, index, autoplay) {
    queue = items;
    find('.wmp-track-list').hidden = player.dataset.mode === 'guide' && Boolean(items[index]?.item);
    queueList.replaceChildren(...queue.map((file, index) => {
      const row = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.track = index;
      button.textContent = file.name;
      row.append(button);
      return row;
    }));
    queuePanel.hidden = false;
    showMode('playback');
    loadTrack(index, autoplay);
  }
  queueList.addEventListener('click', event => {
    const button = event.target.closest('[data-track]');
    if (button && Number(button.dataset.track) !== queueIndex) loadTrack(Number(button.dataset.track), !media.paused);
  }, { signal });
  previous.addEventListener('click', () => loadTrack(queueIndex - 1, !media.paused), { signal });
  function nextIndex() {
    if (shuffle && queue.length > 1) return (queueIndex + 1 + Math.floor(Math.random()*(queue.length-1))) % queue.length;
    return repeat && queueIndex === queue.length-1 ? 0 : queueIndex+1;
  }
  next.addEventListener('click', () => loadTrack(nextIndex(), !media.paused), { signal });
  media.addEventListener('ended', () => loadTrack(nextIndex(), true), { signal });

  async function startPlayback() {
    const requestedUrl = objectUrl;
    try {
      if (!audio && globalThis.AudioContext) {
        audio = new AudioContext();
        analyser = audio.createAnalyser();
        analyser.fftSize = 512;
        bins = new Uint8Array(analyser.frequencyBinCount);
        audio.createMediaElementSource(media).connect(analyser).connect(audio.destination);
      }
      if (audio?.state === 'suspended') await audio.resume();
      if (requestedUrl === objectUrl && !signal.aborted) await media.play();
    } catch {
      if (!signal.aborted && objectUrl === requestedUrl) status.textContent = 'Lecture impossible pour ce fichier.';
    }
  }
  play.addEventListener('click', () => {
    if (!objectUrl && work.track) return playLibrary(work.id);
    if (media.paused) startPlayback();
    else media.pause();
  }, { signal });
  stop.addEventListener('click', () => {
    media.pause();
    media.currentTime = 0;
    sync();
  }, { signal });
  timeline.addEventListener('input', () => { media.currentTime = Number(timeline.value); }, { signal });
  const mute = find('[data-media="mute"]');
  mute.addEventListener('click', () => { media.muted = !media.muted; }, { signal });
  media.addEventListener('volumechange', () => {
    mute.setAttribute('aria-pressed', String(media.muted));
    mute.title = media.muted ? 'Rétablir le son' : 'Muet';
  }, { signal });
  const volume = find('[data-media="volume"]');
  volume.addEventListener('input', () => {
    media.volume = volume.valueAsNumber;
    volume.style.setProperty('--volume', `${volume.valueAsNumber * 100}%`);
    media.muted = false;
  }, { signal });

  media.addEventListener('loadedmetadata', () => {
    const hasVideo = media.videoWidth > 0;
    if (!objectUrl) return;
    media.hidden = !hasVideo;
    placeholder.hidden = hasVideo;
    if (!queue[queueIndex]?.item && Number.isFinite(media.duration)) {
      info.querySelector('p').textContent = filename + ' · ' + formatTime(media.duration);
    }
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

}
