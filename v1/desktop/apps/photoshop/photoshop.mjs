import { posters } from './posters.mjs';

const layers = [
  { id: 'background', name: 'Fond et composition' },
  { id: 'poster', name: 'Affiche originale' },
  { id: 'shapes', name: 'Formes principales' },
  { id: 'type', name: 'Repères typographiques' },
  { id: 'grid', name: 'Grille de construction' },
];
const palettes = [
  ['#ead8bb', '#c86047', '#29375c'],
  ['#cedbd5', '#bb4c52', '#17393c'],
  ['#ded9ea', '#714bb0', '#263c62'],
  ['#eeddb2', '#1d877f', '#353041'],
  ['#d3d9ec', '#a9465c', '#243c7c'],
];
const originals = palettes.map((palette, index) => ({
  id: `document-0${index + 1}`, title: `Document graphique 0${index + 1}`, palette,
}));
const references = [...originals, ...posters];
const tools = {
  move: { label: 'Déplacement', key: 'V', icon: '✥', hint: 'Glisser sur la toile pour déplacer un calque.' },
  hand: { label: 'Main', key: 'H', icon: '✋︎', hint: 'Glisser pour déplacer la vue.' },
  zoom: { label: 'Loupe', key: 'Z', icon: '', hint: 'Cliquer pour agrandir. Alt + clic pour réduire.' },
  sample: { label: 'Pipette', key: 'I', icon: '', hint: 'Cliquer sur la toile pour relever une couleur. Entrée relève le centre.' },
};
const makeDocument = reference => {
  const hasPoster = Boolean(reference.year);
  const available = layers.filter(layer => layer.id !== 'poster' || hasPoster).map(layer => layer.id);
  return {
    layers: Object.fromEntries(available.map(id =>
      [id, { x: 0, y: 0, visible: id !== 'grid', opacity: 1, locked: id === 'poster' }],
    )),
    order: available.filter(id => id !== 'grid'),
    selected: hasPoster ? 'poster' : 'shapes',
    guide: false, annotations: false, zoom: '', undo: [], redo: [],
  };
};
const documents = references.map(makeDocument);
const visited = new Set();
let documentIndex = originals.length;

export function mountPhotoshop(win, signal, { saveWebExport, getWebExport, openDeviantArt }) {
  const content = win.el.querySelector('.xp-window-content');
  content.innerHTML = `<div class="ps-workbench">
    <header class="ps-toolbar" aria-label="Menu de Photoshop">
      <div class="ps-file">
        <button type="button" data-ps="file" aria-expanded="false" aria-controls="ps-file-menu">Fichier</button>
        <div class="ps-file-menu" id="ps-file-menu" hidden>
          <button type="button" data-ps="web-export">Enregistrer pour le Web…</button>
          <button type="button" data-ps="export">Exporter en JPEG</button>
          <button type="button" data-ps="reset">Rétablir le document</button>
        </div>
      </div>
      <details class="ps-edit">
        <summary>Édition</summary>
        <div class="ps-file-menu">
          <button type="button" data-ps="undo" disabled>Annuler <span>Ctrl+Z</span></button>
          <button type="button" data-ps="redo" disabled>Rétablir <span>Ctrl+Maj+Z</span></button>
        </div>
      </details>
      <button type="button" class="ps-menu-button" data-ps="notes" aria-expanded="false" aria-controls="ps-notes">Notes de restauration</button>
    </header>
    <div class="ps-options">
      <label class="ps-tool-select"><span class="ps-icon" data-icon="move" aria-hidden="true">✥</span><select data-ps="tool-select" aria-label="Outil actif">${Object.entries(tools).map(([id, { label }]) => `<option value="${id}">${label}</option>`).join('')}</select></label>
      <label class="ps-auto-select"><input type="checkbox" data-ps="auto-select" checked> Sélection automatique</label>
      <label><input type="checkbox" data-ps="grid"> Grille</label>
      <label><input type="checkbox" data-ps="annotations"> Annotations</label>
    </div>
    <div class="ps-workspace">
      <aside class="ps-tools" aria-label="Outils">
        <div class="ps-grip" aria-hidden="true"></div>
        <div class="ps-tool-buttons">
          ${Object.entries(tools).map(([id, { label, key, icon }]) => `<button type="button" data-ps-tool="${id}" title="${label} (${key})" aria-label="${label}" aria-keyshortcuts="${key}"><span class="ps-icon" data-icon="${id}" aria-hidden="true">${icon}</span></button>`).join('')}
        </div>
      </aside>
      <div class="ps-document-area">
        <nav class="ps-documents" aria-label="Fenêtres de document">
          ${[...posters, ...originals].map(reference => {
            const index = references.indexOf(reference);
            const title = reference.year ? `${reference.title} · ${reference.year}` : `${reference.title}.psd`;
            const label = reference.year ? title : `Graphique ${reference.id.slice(-2)}.psd`;
            return `<button type="button" data-ps-document="${index}" aria-pressed="false" title="${title}">${label}</button>`;
          }).join('')}
        </nav>
        <section class="ps-stage" aria-label="Plan de travail">
          <div class="ps-paper"><p class="ps-document-meta"></p><canvas width="720" height="500" tabindex="0" aria-label="Toile. Les flèches déplacent le calque sélectionné avec l’outil Déplacement." aria-describedby="ps-help"></canvas></div>
        </section>
      </div>
      <aside class="ps-panel" aria-label="Palettes">
        <section class="ps-module ps-module-navigator">
          <h2 id="ps-heading-navigator">Navigateur</h2>
          <div class="ps-module-content" role="region" aria-labelledby="ps-heading-navigator" tabindex="0">
            <div class="ps-preview">
              <canvas class="ps-navigator" width="144" height="100" aria-label="Aperçu de la composition. Cliquer pour recentrer la toile." title="Recentrer la toile"></canvas>
            </div>
            <label class="ps-navigator-controls">Zoom <select data-ps="zoom"><option value="">Ajusté</option><option value="50">50 %</option><option value="75">75 %</option><option value="100">100 %</option><option value="150">150 %</option><option value="200">200 %</option></select></label>
          </div>
        </section>
        <section class="ps-module ps-module-colour">
          <h2 id="ps-heading-colour">Couleur prélevée</h2>
          <div class="ps-module-content" role="region" aria-labelledby="ps-heading-colour" tabindex="0">
            <div class="ps-colour">
              <span class="ps-swatch" aria-hidden="true"></span>
              <div class="ps-channels">
                ${['Rouge', 'Vert', 'Bleu'].map(channel => `<div><span aria-hidden="true">${channel[0]}</span><meter min="0" max="255" value="0" aria-label="${channel}"></meter><output aria-label="${channel}">–</output></div>`).join('')}
              </div>
            </div>
          </div>
        </section>
        <section class="ps-module ps-module-history">
          <h2 id="ps-heading-history">Historique</h2>
          <div class="ps-module-content" role="region" aria-labelledby="ps-heading-history" tabindex="0">
            <ol class="ps-history" aria-label="Dernières modifications"></ol>
          </div>
        </section>
        <section class="ps-module ps-module-layers">
          <h2 id="ps-heading-layers">Calques</h2>
          <div class="ps-module-content" role="region" aria-labelledby="ps-heading-layers" tabindex="0">
            <label class="ps-opacity"><span>Opacité</span><input type="range" min="0" max="100" step="1" value="100" data-ps="opacity"><output>100 %</output></label>
            <div class="ps-layer-actions">
              <label><input type="checkbox" data-ps="lock"> Verrouiller</label>
              <button type="button" data-ps="raise" aria-label="Monter le calque" title="Monter le calque">↑</button>
              <button type="button" data-ps="lower" aria-label="Descendre le calque" title="Descendre le calque">↓</button>
            </div>
            <fieldset aria-label="Sélection et visibilité">
              ${[...layers].reverse().map(layer => `<div class="ps-layer-row" data-ps-layer-row="${layer.id}">
                <label><input type="checkbox" data-visible="${layer.id}" checked aria-label="Afficher le calque ${layer.name}"><span class="ps-eye" aria-hidden="true"></span></label>
                <label>${layer.id === 'grid' ? '' : `<input type="radio" name="ps-layer" value="${layer.id}">`}<canvas class="ps-layer-chip ps-chip-${layer.id}" width="28" height="20" aria-hidden="true"></canvas> ${layer.name}</label>
              </div>`).join('')}
            </fieldset>
          </div>
        </section>
        <section id="ps-notes" class="ps-module ps-module-notes" hidden>
          <h2 id="ps-heading-notes">Notes de restauration</h2>
          <div class="ps-module-content" role="region" aria-labelledby="ps-heading-notes" tabindex="0">
            <p><strong class="ps-notes-title"></strong><br>Années 2000 · Planche d’étude</p>
            <p class="ps-notes-copy"></p>
            <p class="ps-reference-credit" hidden><a target="_blank" rel="noopener noreferrer"></a> · <a target="_blank" rel="noopener noreferrer"></a></p>
            <button type="button" data-ps="close-notes">Fermer les notes</button>
          </div>
        </section>
      </aside>
    </div>
    <p class="ps-status"><span class="ps-progress"></span><span id="ps-help"></span><span class="ps-message" role="status"></span><button type="button" data-ps="deviantart" hidden>Ouvrir l’export dans DeviantArt</button></p>
  </div>`;

  const find = selector => content.querySelector(selector);
  const canvas = find('.ps-paper canvas');
  const ctx = canvas.getContext('2d');
  const stage = find('.ps-stage');
  const toolSelect = find('[data-ps="tool-select"]');
  const toolButtons = [...content.querySelectorAll('[data-ps-tool]')];
  const navigator = find('.ps-navigator').getContext('2d');
  const documentButtons = [...content.querySelectorAll('[data-ps-document]')];
  const visibleInputs = [...content.querySelectorAll('[data-visible]')];
  const layerInputs = [...content.querySelectorAll('input[name="ps-layer"]')];
  const grid = find('[data-ps="grid"]');
  const opacity = find('[data-ps="opacity"]');
  const opacityValue = find('.ps-opacity output');
  const annotations = find('[data-ps="annotations"]');
  const zoom = find('[data-ps="zoom"]');
  const autoSelect = find('[data-ps="auto-select"]');
  const status = find('.ps-message');
  const help = find('#ps-help');
  const toolIcon = find('.ps-tool-select .ps-icon');
  const documentMeta = find('.ps-document-meta');
  const swatch = find('.ps-swatch');
  const channels = [...content.querySelectorAll('.ps-channels meter')];
  const exportLink = find('[data-ps="deviantart"]');
  const fileButton = find('[data-ps="file"]');
  const fileMenu = find('.ps-file-menu');
  const editMenu = find('.ps-edit');
  const undoButton = find('[data-ps="undo"]');
  const redoButton = find('[data-ps="redo"]');
  const historyList = find('.ps-history');
  const layerList = find('.ps-panel fieldset');
  const layerRows = [...layerList.querySelectorAll('[data-ps-layer-row]')];
  const lock = find('[data-ps="lock"]');
  const raise = find('[data-ps="raise"]');
  const lower = find('[data-ps="lower"]');
  const exportButtons = [find('[data-ps="export"]'), find('[data-ps="web-export"]')];
  const notesButton = find('[data-ps="notes"]');
  const notes = find('#ps-notes');
  const activeDocument = () => documents[documentIndex];
  const artworks = Object.fromEntries(layers.filter(({ id }) => id !== 'grid').map(({ id }) => {
    const artwork = document.createElement('canvas');
    artwork.width = canvas.width;
    artwork.height = canvas.height;
    return [id, artwork.getContext('2d', { willReadFrequently: id !== 'background' })];
  }));
  let drag;
  let tool = 'move';
  let opacityStart;
  const navigatorView = find('.ps-preview');
  const viewportOutline = document.createElement('span');
  viewportOutline.className = 'ps-viewport-outline';
  viewportOutline.setAttribute('aria-hidden', 'true');
  navigatorView.append(viewportOutline);
  const posterImages = new Map(posters.map(poster => {
    const image = new Image();
    image.addEventListener('load', () => {
      if (references[documentIndex] !== poster) return;
      prepareLayers();
      draw();
    }, { signal });
    image.addEventListener('error', () => {
      if (references[documentIndex] === poster) status.textContent = 'Affiche indisponible.';
    }, { signal });
    image.src = `/assets/images/photoshop/${poster.id}.jpg`;
    return [poster.id, image];
  }));

  function prepareLayers() {
    const reference = references[documentIndex];
    const [paper, accent, ink] = reference.palette;
    const image = posterImages.get(reference.id);
    for (const button of exportButtons) button.disabled = Boolean(image && !image.naturalWidth);
    if (image && !image.naturalWidth) status.textContent = image.complete ? 'Affiche indisponible.' : 'Chargement de l’affiche…';
    else if (image) status.textContent = '';
    if (image?.naturalWidth) {
      const frameHeight = 414;
      const frameWidth = frameHeight * image.naturalWidth / image.naturalHeight;
      artworks.poster.clearRect(0, 0, canvas.width, canvas.height);
      artworks.poster.drawImage(image, 34, 30, frameWidth, frameHeight);
    }
    for (const [id, ctx] of Object.entries(artworks)) {
      if (id === 'poster') continue;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (id === 'background') {
        ctx.fillStyle = paper;
        ctx.fillRect(0, 0, 720, 500);
        if (image) continue;
        ctx.fillStyle = accent;
        ctx.fillRect(50, 50, 620, 400);
      } else if (id === 'shapes') {
        if (image) {
          ctx.fillStyle = accent;
          ctx.fillRect(374, 84, 36, 5);
          ctx.fillRect(374, 330, 260, 2);
          continue;
        }
        ctx.fillStyle = ink;
        ctx.beginPath();
        ctx.arc(511, 252, 117, 0, 2 * Math.PI);
        ctx.fill();
        ctx.fillStyle = paper;
        ctx.fillRect(454, 198, 121, 108);
      } else {
        ctx.fillStyle = ink;
        if (image) {
          ctx.font = 'bold 16px Arial';
          ctx.fillText(`AFFICHE DE FILM  /  ${reference.year}`, 374, 117);
          ctx.font = 'bold 50px Arial';
          reference.titleLines.forEach((text, index) => ctx.fillText(text, 370, 179 + index * 51, 315));
          ctx.font = 'bold 13px Arial';
          ctx.fillText('ÉTUDE DE COMPOSITION', 374, 352);
          continue;
        }
        ctx.font = 'bold 46px Arial';
        ctx.fillText('ARCHIVES', 79, 148);
        ctx.fillText('GRAPHIQUES', 79, 210);
        ctx.font = 'bold 20px Arial';
        ctx.fillText(`ÉTUDE 0${documentIndex + 1}  /  REWIND XP`, 79, 410);
      }
    }
    for (const row of layerRows) {
      const thumb = row.querySelector('canvas');
      const thumbnailCtx = thumb.getContext('2d');
      const layer = artworks[row.dataset.psLayerRow];
      thumbnailCtx.clearRect(0, 0, thumb.width, thumb.height);
      if (layer) thumbnailCtx.drawImage(layer.canvas, 0, 0, thumb.width, thumb.height);
    }
  }

  function drawGrid(color) {
    ctx.beginPath();
    for (let x = 20; x < canvas.width; x += 20) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
    }
    for (let y = 20; y < canvas.height; y += 20) {
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
    }
    ctx.strokeStyle = color;
    ctx.stroke();
  }

  function drawAnnotations(state) {
    ctx.save();
    ctx.font = 'bold 16px Tahoma, Arial, sans-serif';
    const marks = references[documentIndex].year
      ? [['poster', 'Affiche originale', 47, 42], ['type', 'Titre de la planche', 376, 244]]
      : [['type', 'Repères typographiques', 90, 83], ['shapes', 'Formes principales', 440, 392]];
    for (const [id, label, baseX, baseY] of marks) {
      const layer = state.layers[id];
      if (!layer.visible) continue;
      const width = Math.ceil(ctx.measureText(label).width) + 16;
      const x = Math.max(0, Math.min(canvas.width - width, baseX + layer.x));
      const y = Math.max(0, Math.min(canvas.height - 25, baseY + layer.y));
      ctx.fillStyle = '#fff8d5';
      ctx.fillRect(x, y, width, 25);
      ctx.strokeStyle = '#624c2f';
      ctx.strokeRect(x, y, width, 25);
      ctx.fillStyle = '#36291c';
      ctx.fillText(label, x + 8, y + 18);
    }
    ctx.restore();
  }

  function updateViewport() {
    const rect = canvas.getBoundingClientRect();
    const view = stage.getBoundingClientRect();
    const mini = navigator.canvas.getBoundingClientRect();
    const frame = navigatorView.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const clampUnit = value => Math.max(0, Math.min(1, value));
    const left = clampUnit((view.left - rect.left) / rect.width);
    const top = clampUnit((view.top - rect.top) / rect.height);
    const right = clampUnit((view.left + stage.clientWidth - rect.left) / rect.width);
    const bottom = clampUnit((view.top + stage.clientHeight - rect.top) / rect.height);
    viewportOutline.hidden = (left === 0 && top === 0 && right === 1 && bottom === 1)
      || right <= left || bottom <= top;
    viewportOutline.style.left = `${mini.left - frame.left + mini.width * left}px`;
    viewportOutline.style.top = `${mini.top - frame.top + mini.height * top}px`;
    viewportOutline.style.width = `${mini.width * (right - left)}px`;
    viewportOutline.style.height = `${mini.height * (bottom - top)}px`;
  }
  stage.addEventListener('scroll', updateViewport, { signal });
  const resize = new ResizeObserver(updateViewport);
  resize.observe(stage);
  resize.observe(canvas);
  signal.addEventListener('abort', () => resize.disconnect(), { once: true });
  navigator.canvas.addEventListener('click', event => {
    const box = navigator.canvas.getBoundingClientRect();
    const rect = canvas.getBoundingClientRect();
    const view = stage.getBoundingClientRect();
    stage.scrollBy(
      rect.left - view.left + rect.width * (event.clientX - box.left) / box.width - stage.clientWidth / 2,
      rect.top - view.top + rect.height * (event.clientY - box.top) / box.height - stage.clientHeight / 2,
    );
  }, { signal });

  function draw({ preview = true } = {}) {
    const state = activeDocument();
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (const id of state.order) {
      const artwork = artworks[id];
      const { x, y, visible, opacity } = state.layers[id];
      if (!visible) continue;
      ctx.globalAlpha = opacity;
      ctx.drawImage(artwork.canvas, x, y);
    }
    ctx.globalAlpha = 1;
    if (state.layers.grid.visible) drawGrid('#23365766');
    const reference = references[documentIndex];
    if (reference.year && state.layers.poster.visible && state.layers.poster.opacity > 0) {
      ctx.fillStyle = '#f6f3eb';
      ctx.fillRect(0, 451, canvas.width, 49);
      ctx.fillStyle = '#332d28';
      ctx.font = '12px Arial';
      reference.creditLines.forEach((text, index) => ctx.fillText(text, 34, 469 + index * 15));
      ctx.fillText(`${reference.license} · Planche d’étude Rewind XP`, 374, 469);
      ctx.fillText(reference.licenseUrl, 374, 484);
    }
    if (preview) {
      navigator.drawImage(canvas, 0, 0, navigator.canvas.width, navigator.canvas.height);
      updateViewport();
      if (state.guide && !state.layers.grid.visible) drawGrid('#23365766');
      if (state.annotations) drawAnnotations(state);
    }
  }

  function selectLayer(id) {
    const state = activeDocument();
    state.selected = id;
    const layer = state.layers[id];
    const position = state.order.indexOf(id);
    opacity.value = Math.round(layer.opacity * 100);
    opacityValue.value = `${opacity.value} %`;
    lock.checked = layer.locked;
    opacity.disabled = layer.locked;
    raise.disabled = layer.locked || position === state.order.length - 1;
    lower.disabled = layer.locked || position === 0;
    for (const input of layerInputs) input.checked = input.value === id;
    updateDocumentMeta();
  }
  function syncLayers() {
    const state = activeDocument();
    for (const input of visibleInputs) input.checked = state.layers[input.dataset.visible]?.visible ?? false;
    for (const row of layerRows) row.hidden = !state.layers[row.dataset.psLayerRow];
    for (const id of ['grid', ...[...state.order].reverse()]) {
      layerList.append(layerRows.find(row => row.dataset.psLayerRow === id));
    }
    selectLayer(state.selected);
  }
  function snapshot() {
    const { layers, order, selected } = activeDocument();
    return { layers: structuredClone(layers), order: [...order], selected };
  }
  function syncHistory() {
    const { undo, redo } = activeDocument();
    undoButton.disabled = !undo.length;
    redoButton.disabled = !redo.length;
    historyList.replaceChildren(...['Ouverture', ...undo.map(entry => entry.label)].map(label => {
      const row = document.createElement('li');
      row.textContent = label;
      return row;
    }));
    historyList.parentElement.scrollTop = historyList.scrollHeight;
  }
  function record(label, before) {
    const state = activeDocument();
    state.undo.push({ label, before });
    if (state.undo.length > 50) state.undo.shift();
    state.redo.length = 0;
    syncHistory();
  }
  function finishOpacity() {
    if (!opacityStart) return;
    if (opacityStart.layers[opacityStart.selected].opacity !== activeDocument().layers[opacityStart.selected].opacity) {
      record('Opacité', opacityStart);
    }
    opacityStart = undefined;
  }
  function finishDrag() {
    if (!drag) return;
    if (drag.layer && (drag.left !== drag.layer.x || drag.top !== drag.layer.y)) {
      record('Déplacement', drag.before);
    }
    drag = undefined;
  }
  function endDrag() {
    const pointer = drag?.id;
    finishDrag();
    if (pointer !== undefined && canvas.hasPointerCapture(pointer)) canvas.releasePointerCapture(pointer);
  }
  function showDocument(index) {
    endDrag();
    finishOpacity();
    documentIndex = index;
    visited.add(index);
    syncHistory();
    for (const button of documentButtons) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.psDocument) === index));
    }
    showColour();
    syncLayers();
    grid.checked = activeDocument().guide;
    annotations.checked = activeDocument().annotations;
    zoom.value = activeDocument().zoom;
    setZoom();
    stage.scrollTo(0, 0);
    const reference = references[index];
    find('.ps-notes-title').textContent = reference.title;
    find('.ps-notes-copy').textContent = reference.observation ? `${reference.observation} L’affiche est une image aplatie. Le fond, les repères et le titre de la planche ont été ajoutés dans Rewind XP.` :
      'Masque les formes et les repères typographiques pour comparer leur rôle dans la composition. La grille d’affichage reste hors du JPEG.';
    const credit = find('.ps-reference-credit');
    credit.hidden = !reference.year;
    if (reference.year) {
      const [source, license] = credit.querySelectorAll('a');
      source.href = reference.source;
      source.textContent = `Affiche ${reference.year} · ${reference.credits}`;
      license.href = reference.licenseUrl;
      license.textContent = reference.license;
    }
    find('.ps-progress').textContent = `720 × 500 px · ${visited.size} / ${documents.length} documents consultés`;
    status.textContent = '';
    prepareLayers();
    draw();
  }
  function updateDocumentMeta() {
    const { selected, zoom: scale } = activeDocument();
    const layer = layers.find(({ id }) => id === selected);
    const title = references[documentIndex].title;
    documentMeta.textContent = `${title} · ${scale ? scale + ' %' : 'Ajusté'} · ${layer.name} · RVB/8`;
    documentMeta.title = documentMeta.textContent;
  }
  function setZoom() {
    activeDocument().zoom = zoom.value;
    updateDocumentMeta();
    find('.ps-paper').style.width = zoom.value ? `${canvas.width * Number(zoom.value) / 100}px` : '';
    updateViewport();
  }
  for (const button of documentButtons) {
    button.addEventListener('click', () => showDocument(Number(button.dataset.psDocument)), { signal });
  }
  for (const input of layerInputs) {
    input.addEventListener('change', () => {
      finishOpacity();
      selectLayer(input.value);
    }, { signal });
  }
  grid.addEventListener('change', () => {
    activeDocument().guide = grid.checked;
    draw();
  }, { signal });
  zoom.addEventListener('change', setZoom, { signal });
  opacity.addEventListener('input', () => {
    const state = activeDocument();
    opacityStart ??= snapshot();
    state.layers[state.selected].opacity = Number(opacity.value) / 100;
    opacityValue.value = `${opacity.value} %`;
    draw();
  }, { signal });
  opacity.addEventListener('change', finishOpacity, { signal });
  annotations.addEventListener('change', () => {
    activeDocument().annotations = annotations.checked;
    draw();
  }, { signal });
  for (const checkbox of visibleInputs) {
    checkbox.addEventListener('change', () => {
      endDrag();
      finishOpacity();
      const before = snapshot();
      activeDocument().layers[checkbox.dataset.visible].visible = checkbox.checked;
      record('Visibilité', before);
      draw();
    }, { signal });
  }

  function canvasPoint(event) {
    const bounds = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - bounds.left) * canvas.width / bounds.width,
      y: (event.clientY - bounds.top) * canvas.height / bounds.height,
    };
  }
  function showColour(rgb) {
    swatch.style.setProperty('--ps-sampled-colour', rgb ? `rgb(${rgb.join(' ')})` : '');
    channels.forEach((meter, index) => {
      meter.value = rgb?.[index] ?? 0;
      meter.nextElementSibling.value = rgb?.[index] ?? '–';
    });
  }
  function sampleColour({ x, y }) {
    const [red, green, blue] = ctx.getImageData(Math.floor(x), Math.floor(y), 1, 1).data;
    showColour([red, green, blue]);
  }
  function hitLayer(event) {
    const { x, y } = canvasPoint(event);
    return [...activeDocument().order].reverse().filter(id => id !== 'background').find(id => {
      const layer = activeDocument().layers[id];
      return layer.visible && layer.opacity > 0 && artworks[id].getImageData(Math.floor(x - layer.x), Math.floor(y - layer.y), 1, 1).data[3] > 0;
    });
  }

  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0 || drag) return;
    finishOpacity();
    if (tool === 'sample') {
      sampleColour(canvasPoint(event));
      return;
    }
    if (tool === 'zoom') {
      stepZoom(event.altKey ? -1 : 1);
      return;
    }
    if (tool === 'hand') {
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: stage.scrollLeft, top: stage.scrollTop };
      canvas.setPointerCapture(event.pointerId);
      return;
    }
    if (autoSelect.checked) {
      const hit = hitLayer(event);
      if (hit) selectLayer(hit);
    }
    const state = activeDocument();
    const layer = state.layers[state.selected];
    if (!layer.visible || layer.locked) return;
    drag = { id: event.pointerId, layer, before: snapshot(), x: event.clientX, y: event.clientY, left: layer.x, top: layer.y };
    canvas.setPointerCapture(event.pointerId);
  }, { signal });
  canvas.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    if (!drag.layer) {
      stage.scrollTo(drag.left + drag.x - event.clientX, drag.top + drag.y - event.clientY);
      return;
    }
    const bounds = canvas.getBoundingClientRect();
    drag.layer.x = drag.left + (event.clientX - drag.x) * canvas.width / bounds.width;
    drag.layer.y = drag.top + (event.clientY - drag.y) * canvas.height / bounds.height;
    draw();
  }, { signal });
  canvas.addEventListener('lostpointercapture', event => {
    if (drag?.id === event.pointerId) finishDrag();
  }, { signal });
  const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  canvas.addEventListener('keydown', event => {
    if (tool === 'sample' && event.key === 'Enter') {
      event.preventDefault();
      sampleColour({ x: canvas.width / 2, y: canvas.height / 2 });
      return;
    }
    const offset = arrows[event.key];
    if (!offset) return;
    event.preventDefault();
    if (tool === 'hand') {
      stage.scrollBy(offset[0] * 24, offset[1] * 24);
      return;
    }
    if (tool !== 'move') return;
    const state = activeDocument();
    const layer = state.layers[state.selected];
    if (!layer.visible || layer.locked) return;
    const step = event.shiftKey ? 10 : 1;
    endDrag();
    finishOpacity();
    record('Déplacement', snapshot());
    layer.x += offset[0] * step;
    layer.y += offset[1] * step;
    draw();
  }, { signal });

  function showFile(open) {
    fileMenu.hidden = !open;
    fileButton.setAttribute('aria-expanded', String(open));
    (open ? fileMenu.querySelector('button') : fileButton).focus();
  }
  function showNotes(open) {
    notes.hidden = !open;
    notesButton.setAttribute('aria-expanded', String(open));
    if (open) {
      notes.scrollIntoView({ block: 'nearest' });
      find('[data-ps="close-notes"]').focus();
    } else notesButton.focus();
  }
  function traverseHistory(backward) {
    endDrag();
    finishOpacity();
    const state = activeDocument();
    const from = backward ? state.undo : state.redo;
    const to = backward ? state.redo : state.undo;
    const entry = from.pop();
    if (!entry) return;
    to.push({ label: entry.label, before: snapshot() });
    Object.assign(state, entry.before);
    syncLayers();
    syncHistory();
    status.textContent = backward ? `${entry.label} : annulé.` : `${entry.label} : rétabli.`;
    draw();
  }
  for (const [button, backward] of [[undoButton, true], [redoButton, false]]) {
    button.addEventListener('click', () => {
      traverseHistory(backward);
      editMenu.open = false;
      editMenu.querySelector('summary').focus();
    }, { signal });
  }
  lock.addEventListener('change', () => {
    endDrag();
    finishOpacity();
    record('Verrouillage', snapshot());
    const state = activeDocument();
    state.layers[state.selected].locked = lock.checked;
    selectLayer(state.selected);
  }, { signal });
  function reorderLayer(offset) {
    endDrag();
    finishOpacity();
    const state = activeDocument();
    const index = state.order.indexOf(state.selected);
    const destination = index + offset;
    if (destination < 0 || destination >= state.order.length || state.layers[state.selected].locked) return;
    record('Ordre des calques', snapshot());
    state.order.splice(index, 1);
    state.order.splice(destination, 0, state.selected);
    syncLayers();
    draw();
  }
  raise.addEventListener('click', () => reorderLayer(1), { signal });
  lower.addEventListener('click', () => reorderLayer(-1), { signal });

  function selectTool(id) {
    endDrag();
    tool = id;
    const { icon, hint } = tools[id];
    toolSelect.value = id;
    toolIcon.dataset.icon = id;
    toolIcon.textContent = icon;
    help.textContent = hint;
    canvas.dataset.tool = id;
    autoSelect.disabled = id !== 'move';
    for (const button of toolButtons) button.setAttribute('aria-pressed', String(button.dataset.psTool === id));
  }
  function stepZoom(direction) {
    const options = [...zoom.options].slice(1).map(option => Number(option.value));
    const current = zoom.value ? Number(zoom.value) : canvas.clientWidth * 100 / canvas.width;
    const next = direction > 0 ? options.find(value => value > current + 1)
      : options.findLast(value => value < current - 1);
    if (next === undefined) return;
    zoom.value = String(next);
    setZoom();
  }
  for (const button of toolButtons) button.addEventListener('click', () => selectTool(button.dataset.psTool), { signal });
  toolSelect.addEventListener('change', () => selectTool(toolSelect.value), { signal });
  selectTool('move');

  fileButton.addEventListener('click', () => {
    editMenu.open = false;
    showFile(fileMenu.hidden);
  }, { signal });
  document.addEventListener('pointerdown', event => {
    if (editMenu.open && !editMenu.contains(event.target)) editMenu.open = false;
    if (!fileMenu.hidden && !fileButton.parentElement.contains(event.target)) {
      fileMenu.hidden = true;
      fileButton.setAttribute('aria-expanded', 'false');
    }
  }, { signal });
  content.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !fileMenu.hidden) showFile(false);
    if (event.key === 'Escape' && editMenu.open) {
      editMenu.open = false;
      editMenu.querySelector('summary').focus();
    }
    const key = event.key.toLowerCase();
    if ((event.ctrlKey || event.metaKey) && !event.altKey && (key === 'z' || key === 'y')) {
      event.preventDefault();
      traverseHistory(key === 'z' && !event.shiftKey);
    } else if (event.target === canvas && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const match = Object.keys(tools).find(id => tools[id].key.toLowerCase() === key);
      if (match) selectTool(match);
    }
  }, { signal });
  notesButton.addEventListener('click', () => showNotes(notes.hidden), { signal });
  find('[data-ps="close-notes"]').addEventListener('click', () => showNotes(false), { signal });

  find('[data-ps="reset"]').addEventListener('click', () => {
    endDrag();
    finishOpacity();
    documents[documentIndex] = makeDocument(references[documentIndex]);
    showDocument(documentIndex);
    showFile(false);
    status.textContent = 'Document réinitialisé.';
  }, { signal });
  function makeExport(quality) {
    draw({ preview: false });
    const url = canvas.toDataURL('image/jpeg', quality);
    draw();
    return { url, filename: `rewind-${references[documentIndex].id}.jpg` };
  }
  find('[data-ps="export"]').addEventListener('click', () => {
    const { url, filename } = makeExport(0.92);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    showFile(false);
    status.textContent = 'Export JPEG déclenché.';
  }, { signal });
  find('[data-ps="web-export"]').addEventListener('click', () => {
    saveWebExport(makeExport(0.72));
    showFile(false);
    exportLink.hidden = false;
    status.textContent = 'JPEG prêt à publier dans DeviantArt.';
  }, { signal });
  exportLink.addEventListener('click', openDeviantArt, { signal });
  exportLink.hidden = !getWebExport();
  showDocument(documentIndex);
}
