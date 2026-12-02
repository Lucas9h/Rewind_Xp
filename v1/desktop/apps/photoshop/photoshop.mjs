const layers = [
  { id: 'background', name: 'Fond et composition' },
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
const makeLayers = () => Object.fromEntries(layers.map(({ id }) =>
  [id, { x: 0, y: 0, visible: id !== 'grid' }]));
const documents = palettes.map(() => ({ layers: makeLayers(), selected: 'shapes', guide: false }));
const visited = new Set();
const documentName = index => `Document graphique 0${index + 1}`;
let documentIndex = 0;
let zoomLevel = '';

export function mountPhotoshop(win, signal, { saveWebExport, getWebExport, openDeviantArt }) {
  const content = win.el.querySelector('.xp-window-content');
  content.innerHTML = `<div class="ps-workbench">
    <header class="ps-toolbar" aria-label="Commandes de fichier">
      <div class="ps-file">
        <button type="button" data-ps="file" aria-expanded="false" aria-controls="ps-file-menu">Fichier</button>
        <div class="ps-file-menu" id="ps-file-menu" hidden>
          <button type="button" data-ps="web-export">Enregistrer pour le Web…</button>
          <button type="button" data-ps="reset">Rétablir le document</button>
        </div>
      </div>
      <button type="button" data-ps="export">Exporter en JPEG</button>
      <button type="button" data-ps="deviantart" hidden>Ouvrir l’export dans DeviantArt</button>
    </header>
    <div class="ps-options">
      <label><input type="checkbox" data-ps="grid"> Afficher la grille</label>
      <label><input type="checkbox" data-ps="auto-select" checked> Sélection automatique</label>
      <label>Zoom <select data-ps="zoom"><option value="">Ajusté</option><option value="50">50 %</option><option value="75">75 %</option><option value="100">100 %</option></select></label>
      <button type="button" data-ps="notes" aria-expanded="false" aria-controls="ps-notes">Notes de restauration</button>
    </div>
    <div class="ps-documents" aria-label="Documents ouverts">
      ${palettes.map((_, index) => `<button type="button" data-ps-document="${index}" aria-pressed="false">${documentName(index)}.psd</button>`).join('')}
    </div>
    <div class="ps-workspace">
      <div class="ps-tools" aria-label="Outil actif"><span title="Déplacement" aria-hidden="true">✥</span><small>Déplacement</small></div>
      <section class="ps-stage" aria-label="Plan de travail">
        <div class="ps-paper"><p class="ps-document-meta"></p><canvas width="720" height="500" tabindex="0" aria-label="Plan de travail. Utilise les flèches pour déplacer le calque sélectionné." aria-describedby="ps-help"></canvas></div>
      </section>
      <aside class="ps-panel" aria-label="Navigateur et calques">
        <h2>Navigateur</h2>
        <canvas class="ps-navigator" width="144" height="100" aria-label="Aperçu de la composition"></canvas>
        <h2>Calques</h2>
        <fieldset><legend>Sélection et visibilité</legend>
          ${[...layers].reverse().map(layer => `<div class="ps-layer-row">
            <label><input type="checkbox" data-visible="${layer.id}" checked aria-label="Afficher le calque ${layer.name}"><span aria-hidden="true">◉</span></label>
            <label>${layer.id === 'grid' ? '' : `<input type="radio" name="ps-layer" value="${layer.id}">`}<span class="ps-layer-chip ps-chip-${layer.id}" aria-hidden="true"></span> ${layer.name}</label>
          </div>`).join('')}
        </fieldset>
        <p id="ps-help">Sélectionne un calque puis glisse-le sur le plan de travail ou utilise les flèches.</p>
        <section id="ps-notes" hidden>
          <h2>Notes de restauration</h2>
          <p><strong class="ps-notes-title"></strong><br>Années 2000 · Document d’étude simulé</p>
          <p>Masque les formes et les repères typographiques séparément pour observer leur rôle dans la composition. Le calque Grille de construction peut être exporté. La grille d’affichage sert de repère de travail.</p>
          <button type="button" data-ps="close-notes">Fermer les notes</button>
        </section>
      </aside>
    </div>
    <p class="ps-status"><span class="ps-progress"></span><span class="ps-message" role="status"></span></p>
  </div>`;

  const find = selector => content.querySelector(selector);
  const canvas = find('.ps-paper canvas');
  const ctx = canvas.getContext('2d');
  const navigator = find('.ps-navigator').getContext('2d');
  const tabButtons = [...content.querySelectorAll('[data-ps-document]')];
  const visibleInputs = [...content.querySelectorAll('[data-visible]')];
  const layerInputs = [...content.querySelectorAll('input[name="ps-layer"]')];
  const grid = find('[data-ps="grid"]');
  const zoom = find('[data-ps="zoom"]');
  const autoSelect = find('[data-ps="auto-select"]');
  const status = find('.ps-message');
  const exportLink = find('[data-ps="deviantart"]');
  const fileButton = find('[data-ps="file"]');
  const fileMenu = find('.ps-file-menu');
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

  function prepareLayers() {
    const [paper, accent, ink] = palettes[documentIndex];
    for (const [id, ctx] of Object.entries(artworks)) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (id === 'background') {
        ctx.fillStyle = paper;
        ctx.fillRect(0, 0, 720, 500);
        ctx.fillStyle = accent;
        ctx.fillRect(50, 50, 620, 400);
      } else if (id === 'shapes') {
        ctx.fillStyle = ink;
        ctx.beginPath();
        ctx.arc(474, 245, 144, 0, 2 * Math.PI);
        ctx.fill();
        ctx.fillStyle = paper;
        ctx.fillRect(408, 186, 152, 114);
      } else {
        ctx.fillStyle = ink;
        ctx.font = 'bold 53px Arial';
        ctx.fillText('ARCHIVES', 79, 148);
        ctx.fillText('GRAPHIQUES', 79, 210);
        ctx.font = 'bold 20px Arial';
        ctx.fillText(`ÉTUDE 0${documentIndex + 1}  /  REWIND XP`, 79, 410);
      }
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

  function draw({ preview = true } = {}) {
    const state = activeDocument();
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (const [id, artwork] of Object.entries(artworks)) {
      const { x, y, visible } = state.layers[id];
      if (visible) ctx.drawImage(artwork.canvas, x, y);
    }
    if (state.layers.grid.visible) drawGrid('#23365766');
    if (preview) {
      navigator.drawImage(canvas, 0, 0, navigator.canvas.width, navigator.canvas.height);
      if (state.guide && !state.layers.grid.visible) drawGrid('#23365766');
    }
  }

  function selectLayer(id) {
    activeDocument().selected = id;
    for (const input of layerInputs) input.checked = input.value === id;
  }
  function endDrag() {
    const pointer = drag?.id;
    drag = undefined;
    if (pointer !== undefined && canvas.hasPointerCapture(pointer)) canvas.releasePointerCapture(pointer);
  }
  function showDocument(index) {
    endDrag();
    documentIndex = index;
    visited.add(index);
    for (const button of tabButtons) button.setAttribute('aria-pressed', String(Number(button.dataset.psDocument) === index));
    for (const input of visibleInputs) input.checked = activeDocument().layers[input.dataset.visible].visible;
    grid.checked = activeDocument().guide;
    selectLayer(activeDocument().selected);
    find('.ps-document-meta').textContent = `${documentName(index)}.psd · RVB/8`;
    find('.ps-notes-title').textContent = documentName(index);
    find('.ps-progress').textContent = `720 × 500 px · ${visited.size} / ${documents.length} documents consultés`;
    status.textContent = '';
    prepareLayers();
    draw();
  }
  function setZoom() {
    zoomLevel = zoom.value;
    find('.ps-paper').style.width = zoomLevel ? `${canvas.width * Number(zoomLevel) / 100}px` : '';
  }
  for (const button of tabButtons) {
    button.addEventListener('click', () => showDocument(Number(button.dataset.psDocument)), { signal });
  }
  for (const input of layerInputs) {
    input.addEventListener('change', () => selectLayer(input.value), { signal });
  }
  grid.addEventListener('change', () => {
    activeDocument().guide = grid.checked;
    draw();
  }, { signal });
  zoom.addEventListener('change', setZoom, { signal });
  for (const checkbox of visibleInputs) {
    checkbox.addEventListener('change', () => {
      activeDocument().layers[checkbox.dataset.visible].visible = checkbox.checked;
      if (!checkbox.checked && drag?.layer === activeDocument().layers[checkbox.dataset.visible]) endDrag();
      draw();
    }, { signal });
  }

  function hitLayer(event) {
    const bounds = canvas.getBoundingClientRect();
    const x = (event.clientX - bounds.left) * canvas.width / bounds.width;
    const y = (event.clientY - bounds.top) * canvas.height / bounds.height;
    return ['type', 'shapes'].find(id => {
      const layer = activeDocument().layers[id];
      return layer.visible && artworks[id].getImageData(Math.floor(x - layer.x), Math.floor(y - layer.y), 1, 1).data[3] > 0;
    });
  }

  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0 || drag) return;
    if (autoSelect.checked) {
      const hit = hitLayer(event);
      if (hit) selectLayer(hit);
    }
    const state = activeDocument();
    const layer = state.layers[state.selected];
    if (!layer.visible) return;
    drag = { id: event.pointerId, layer, x: event.clientX, y: event.clientY, left: layer.x, top: layer.y };
    canvas.setPointerCapture(event.pointerId);
  }, { signal });
  canvas.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const bounds = canvas.getBoundingClientRect();
    drag.layer.x = drag.left + (event.clientX - drag.x) * canvas.width / bounds.width;
    drag.layer.y = drag.top + (event.clientY - drag.y) * canvas.height / bounds.height;
    draw();
  }, { signal });
  canvas.addEventListener('lostpointercapture', event => {
    if (drag?.id === event.pointerId) drag = undefined;
  }, { signal });
  const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  canvas.addEventListener('keydown', event => {
    const offset = arrows[event.key];
    if (!offset) return;
    event.preventDefault();
    const state = activeDocument();
    const layer = state.layers[state.selected];
    if (!layer.visible) return;
    const step = event.shiftKey ? 10 : 1;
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
  fileButton.addEventListener('click', () => showFile(fileMenu.hidden), { signal });
  document.addEventListener('pointerdown', event => {
    if (!fileMenu.hidden && !fileButton.parentElement.contains(event.target)) {
      fileMenu.hidden = true;
      fileButton.setAttribute('aria-expanded', 'false');
    }
  }, { signal });
  content.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !fileMenu.hidden) showFile(false);
  }, { signal });
  notesButton.addEventListener('click', () => showNotes(notes.hidden), { signal });
  find('[data-ps="close-notes"]').addEventListener('click', () => showNotes(false), { signal });

  find('[data-ps="reset"]').addEventListener('click', () => {
    documents[documentIndex] = { layers: makeLayers(), selected: 'shapes', guide: false };
    showDocument(documentIndex);
    showFile(false);
    status.textContent = 'Document réinitialisé.';
  }, { signal });
  function makeExport(quality) {
    draw({ preview: false });
    const url = canvas.toDataURL('image/jpeg', quality);
    draw();
    return { url, filename: `rewind-document-0${documentIndex + 1}.jpg` };
  }
  find('[data-ps="export"]').addEventListener('click', () => {
    const { url, filename } = makeExport(0.92);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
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
  zoom.value = zoomLevel;
  setZoom();
  showDocument(documentIndex);
}
