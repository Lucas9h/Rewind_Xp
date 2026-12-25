import { references } from './references.mjs';

const layers = [{ id: 'poster', name: 'Image' }];
const tools = {
  marquee: { label: 'Sélection rectangulaire', key: 'M', hint: 'Tracer pour mesurer une zone. Maj pour un carré, Échap pour effacer.' },
  move: { label: 'Déplacement', key: 'V', hint: 'Glisser sur la toile pour déplacer un calque.' },
  hand: { label: 'Main', key: 'H', hint: 'Glisser pour déplacer la vue.' },
  zoom: { label: 'Loupe', key: 'Z', hint: 'Cliquer pour agrandir. Alt + clic pour réduire.' },
  sample: { label: 'Pipette', key: 'I', hint: 'Cliquer sur la toile pour relever une couleur. Entrée relève le centre.' },
};
// Centres des pictogrammes dans adobe-photoshop-6-0-07.png.
const toolboxRows = [
  [137, 'marquee', 'move'],
  [158, 'Lasso', 'Baguette magique'],
  [179, 'Recadrage', 'Tranche'],
  [204, 'Correcteur', 'Pinceau'],
  [225, 'Tampon', 'Forme d’historique'],
  [246, 'Gomme', 'Dégradé'],
  [267, 'Goutte d’eau', 'Densité –'],
  [292, 'Sélection de tracé', 'Texte'],
  [313, 'Plume', 'Rectangle'],
  [338, 'Annotations', 'sample'],
  [359, 'hand', 'zoom'],
];

function renderToolbox() {
  return toolboxRows.map(([y, left, right], row) => {
    const separator = [3, 7, 9].includes(row) ? '<hr>' : '';
    return separator + [left, right].map((id, column) => {
      const tool = tools[id];
      const title = tool ? `${tool.label} (${tool.key})` : `${id} — indisponible`;
      const state = tool ? `data-ps-tool="${id}" aria-keyshortcuts="${tool.key}"` : 'disabled';
      const position = `--sprite-x:${column ? -36 : -12}px;--sprite-y:${9 - y}px`;
      return `<button type="button" ${state} title="${title}" aria-label="${tool?.label ?? title}"><span class="ps-glyph" style="${position}" aria-hidden="true"></span></button>`;
    }).join('');
  }).join('');
}

const zoomOptions = '<option value="">Ajusté</option>' +
  [50, 75, 100, 150, 200].map(value => `<option value="${value}">${value} %</option>`).join('');
const menus = {
  File: [
    'New…', 'Open…', 'Browse…', 'Open As…', 'Open Recent', null,
    'Close', 'Close All', 'Close and Go to Bridge…', 'Save', 'Save As…',
    ['Save for Web…', 'web-export', 'disabled'], ['Revert', 'reset'],
    null, 'Place…', 'Import', 'Export', 'Automate', 'Scripts', 'File Info…',
    null, 'Page Setup…', 'Print with Preview…', 'Print…', 'Print One Copy', 'Edit in ImageReady', 'Exit',
    null, ['Exporter en JPEG', 'export', 'disabled'],
  ],
  Edit: [
    ['Undo', 'undo', 'disabled'], ['Step Forward', 'redo', 'disabled'],
    ['Step Backward', 'step-backward', 'disabled'], 'Fade…',
    null, 'Cut', 'Copy', 'Copy Merged', 'Paste', 'Paste Into', 'Clear',
    null, 'Fill…', 'Stroke…', 'Free Transform', 'Transform',
    null, 'Define Brush Preset…', 'Define Pattern…', 'Define Custom Shape…', 'Purge',
    null, 'Preset Manager…', 'Color Settings…', 'Assign Profile…', 'Convert to Profile…',
    'Keyboard Shortcuts…', 'Menus…', 'Preferences',
  ],
  Image: [
    'Mode', 'Adjustments', null, 'Duplicate…', 'Apply Image…', 'Calculations…',
    null, 'Image Size…', 'Canvas Size…', 'Pixel Aspect Ratio', 'Rotate Canvas',
    'Crop', 'Trim…', 'Reveal All', null, 'Variables', 'Apply Data Set…',
  ],
  Layer: [
    'New', 'Duplicate Layer…', 'Delete', 'Layer Properties…', 'Layer Style',
    'New Fill Layer', 'New Adjustment Layer', 'Change Layer Content', 'Layer Content Options…',
    null, 'Layer Mask', 'Vector Mask', 'Create Clipping Mask', 'Smart Objects', 'Type',
    'Rasterize', null, 'Group Layers', 'Ungroup Layers', 'Arrange', 'Align', 'Distribute',
    'Lock All Layers in Group…', 'Link Layers', 'Select Linked Layers',
    null, 'Merge Layers', 'Merge Visible', 'Flatten Image', 'Matting',
  ],
  Select: [
    'All', 'Deselect', 'Reselect', 'Inverse', null, 'All Layers', 'Deselect Layers', 'Similar Layers',
    null, 'Color Range…', 'Feather…', 'Modify', 'Grow', 'Similar', 'Transform Selection',
    null, 'Load Selection…', 'Save Selection…',
  ],
  Filter: [
    'Last Filter', null, 'Extract…', 'Filter Gallery…', 'Liquify…', 'Pattern Maker…', 'Vanishing Point…',
    null, 'Artistic', 'Blur', 'Brush Strokes', 'Distort', 'Noise', 'Pixelate', 'Render',
    'Sharpen', 'Sketch', 'Stylize', 'Texture', 'Video', 'Other', 'Digimarc',
  ],
  View: [
    'Proof Setup', 'Proof Colors', 'Gamut Warning', null,
    ['Zoom In', 'view-zoom-in'], ['Zoom Out', 'view-zoom-out'],
    ['Fit on Screen', 'fit-screen'], ['Actual Pixels', 'actual-pixels'], 'Print Size', 'Screen Mode',
    null, 'Extras', ['Show › Grid', 'grid', 'aria-pressed="false"'], 'Rulers', 'Snap', 'Snap To',
    'Lock Guides', 'Clear Guides', 'New Guide…', 'Lock Slices', 'Clear Slices',
  ],
  Window: [
    'Arrange', 'Workspace', null, 'Actions', 'Animation', 'Brushes', 'Channels', 'Character',
    ['Color', 'palette-colour', 'aria-pressed="true"'], 'Histogram',
    ['History', 'palette-history', 'aria-pressed="true"'], 'Info', 'Layer Comps',
    ['Layers', 'palette-layers', 'aria-pressed="true"'],
    ['Navigator', 'palette-navigator', 'aria-pressed="true"'],
    'Options', 'Paragraph', 'Paths', 'Styles', 'Swatches', 'Tool Presets', 'Tools',
    null, ['Notes d’analyse', 'notes', 'aria-expanded="false" aria-controls="ps-notes"'],
  ],
  Help: [
    'Photoshop Help…', 'Welcome Screen…', 'About Photoshop…', 'About Plug-In',
    'System Info…', null, 'Registration…', 'Updates…',
  ],
};

function renderMenuEntry(entry) {
  if (entry === null) return '<hr>';
  if (typeof entry === 'string') return `<button type="button" disabled>${entry}</button>`;
  const [label, command, attributes = ''] = entry;
  return `<button type="button" data-ps="${command}" ${attributes}>${label}</button>`;
}

const makeDocument = () => {
  const available = layers.map(layer => layer.id);
  return {
    layers: Object.fromEntries(available.map(id =>
      [id, { x: 0, y: 0, visible: true, opacity: 1, locked: id === 'poster' }],
    )),
    order: available,
    selected: 'poster',
    guide: false, zoom: '', undo: [], redo: [],
  };
};
const documents = references.map(makeDocument);
const visited = new Set();
let documentIndex = 0;

// Le visuel de démarrage 6.0 est isolé de la capture 01 par le cadre CSS.
export function launchPhotoshop(dialogLayer, open) {
  if (dialogLayer.querySelector('.ps-launch')) return;
  const launch = document.createElement('div');
  launch.className = 'ps-launch';
  launch.setAttribute('role', 'status');
  launch.innerHTML = `<div class="ps-splash">
    <img src="/desktop/apps/photoshop/launch.png" alt="Adobe Photoshop 6.0">
    <span>Initialisation de Photoshop…</span>
  </div>`;
  dialogLayer.append(launch);
  setTimeout(() => {
    // Échap ou une fermeture de session peut avoir annulé le lancement.
    if (!launch.isConnected) return;
    launch.remove();
    open();
  }, 1650);
}

export function mountPhotoshop(win, signal, { initialDocument, onDocumentChange } = {}) {
  const content = win.el.querySelector('.xp-window-content');
  content.innerHTML = `<div class="ps-workbench">
    <nav class="ps-toolbar" aria-label="Menus de Photoshop">
      ${Object.entries(menus).map(([name, commands]) => `
        <details class="ps-menu">
          <summary>${name}</summary>
          <div class="ps-menu-dropdown">${commands.map(renderMenuEntry).join('')}</div>
        </details>`).join('')}
    </nav>
    <div class="ps-options" role="group" aria-label="Options de l’outil">
      <label class="ps-tool-select"><span class="ps-glyph" aria-hidden="true"></span><select data-ps="tool-select" aria-label="Outil actif">${Object.entries(tools).map(([id, { label }]) => `<option value="${id}">${label}</option>`).join('')}</select></label>
      <div class="ps-marquee-options" data-ps-options="marquee">
        <button type="button" class="ps-combine" disabled aria-label="Combinaisons indisponibles"></button>
        <label class="ps-feather">Feather <input disabled value="0 px"></label>
        <label>Style <select data-ps="shape"><option value="free">Normal</option><option value="square">Carré</option></select></label>
        <label>Width <output data-ps="width"></output></label>
        <label>Height <output data-ps="height"></output></label>
      </div>
      <label data-ps-options="move"><input type="checkbox" data-ps="auto-select" checked> Sélection automatique</label>
      <div class="ps-tool-options" data-ps-options="zoom" hidden>
        <button type="button" data-ps="zoom-out" aria-label="Réduire le zoom" title="Réduire le zoom">−</button>
        <button type="button" data-ps="zoom-in" aria-label="Agrandir le zoom" title="Agrandir le zoom">+</button>
        <label>Zoom <select data-ps="tool-zoom">${zoomOptions}</select></label>
      </div>
      <button type="button" data-ps-options="hand" data-ps="reset-pan" hidden>Revenir à l’origine</button>
      <button type="button" data-ps-options="sample" data-ps="sample-centre" hidden>Prélever au centre</button>
    </div>
    <div class="ps-workspace">
      <aside class="ps-tools" aria-label="Outils">
        <div class="ps-grip" aria-hidden="true"></div>
        <div class="ps-tool-buttons">${renderToolbox()}</div>
        <div class="ps-inks" aria-hidden="true"><span></span></div>
        <div class="ps-modes">
          <button type="button" disabled title="Modes de masque indisponibles" aria-label="Modes de masque"></button>
          <button type="button" disabled title="Modes d’affichage indisponibles" aria-label="Modes d’affichage"></button>
          <button type="button" disabled title="ImageReady indisponible" aria-label="ImageReady"></button>
        </div>
      </aside>
      <div class="ps-document-area">
        <nav class="ps-documents" aria-label="Fenêtres de document">
          ${references.map((reference, index) => {
            const title = `${reference.title} · ${reference.year}`;
            return `<button type="button" data-ps-document="${index}" aria-pressed="false" title="${title}">${reference.title}</button>`;
          }).join('')}
        </nav>
        <section class="ps-stage" aria-label="Plan de travail">
          <div class="ps-paper"><div class="ps-image"><span class="ps-selection" hidden></span><canvas width="1" height="1" tabindex="0" aria-label="Toile. Les flèches déplacent le calque sélectionné avec l’outil Déplacement." aria-describedby="ps-help"></canvas></div></div>
        </section>
      </div>
      <aside class="ps-panel" aria-label="Palettes">
        <section class="ps-module ps-module-navigator">
          <h2 id="ps-heading-navigator"><span>Navigateur</span><small>Info</small></h2>
          <div class="ps-module-content" role="region" aria-labelledby="ps-heading-navigator" tabindex="0">
            <div class="ps-preview">
              <canvas class="ps-navigator" width="144" height="100" aria-label="Aperçu de la composition. Cliquer pour recentrer la toile." title="Recentrer la toile"></canvas>
            </div>
            <label class="ps-navigator-controls">Zoom <select data-ps="zoom">${zoomOptions}</select></label>
          </div>
        </section>
        <section class="ps-module ps-module-colour">
          <h2 id="ps-heading-colour"><span>Couleur</span><small>Nuancier</small><small>Styles</small></h2>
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
          <h2 id="ps-heading-history"><span>Historique</span><small>Actions</small></h2>
          <div class="ps-module-content" role="region" aria-labelledby="ps-heading-history" tabindex="0">
            <ol class="ps-history" aria-label="Dernières modifications"></ol>
          </div>
        </section>
        <section class="ps-module ps-module-layers">
          <h2 id="ps-heading-layers"><button type="button" data-view="layers" aria-pressed="false">Calques</button><button type="button" data-view="channels" aria-pressed="true">Couches</button><small>Tracés</small></h2>
          <div class="ps-module-content" role="region" aria-labelledby="ps-heading-layers" tabindex="0">
            <div class="ps-separations">
              ${['RVB','Rouge','Vert','Bleu'].map(name => `<div><canvas width="32" height="32" aria-hidden="true"></canvas>${name}</div>`).join('')}
            </div>
            <div class="ps-layer-settings" hidden>
            <label class="ps-opacity"><span>Opacité</span><input type="range" min="0" max="100" step="1" value="100" data-ps="opacity"><output>100 %</output></label>
            <div class="ps-layer-actions">
              <label><input type="checkbox" data-ps="lock"> Verrouiller</label>
              <button type="button" data-ps="raise" aria-label="Monter le calque" title="Monter le calque">↑</button>
              <button type="button" data-ps="lower" aria-label="Descendre le calque" title="Descendre le calque">↓</button>
            </div>
            <fieldset aria-label="Sélection et visibilité">
              ${[...layers].reverse().map(layer => `<div class="ps-layer-row" data-ps-layer-row="${layer.id}">
                <label><input type="checkbox" data-visible="${layer.id}" checked aria-label="Afficher le calque ${layer.name}"><span class="ps-eye" aria-hidden="true"></span></label>
                <label><input type="radio" name="ps-layer" value="${layer.id}"><canvas class="ps-layer-chip ps-chip-${layer.id}" width="40" height="38" aria-hidden="true"></canvas> ${layer.name}</label>
              </div>`).join('')}
            </fieldset>
            </div>
          </div>
        </section>
        <section id="ps-notes" class="ps-module ps-module-notes" hidden>
          <h2 id="ps-heading-notes"><span>Notes d’analyse</span></h2>
          <div class="ps-module-content" role="region" aria-labelledby="ps-heading-notes" tabindex="0">
            <p><strong class="ps-notes-title"></strong><br>Années 2000 · Planche d’étude</p>
            <p class="ps-notes-identification"></p>
            <h3>Contexte</h3>
            <p class="ps-notes-context"></p>
            <h3>Analyse graphique</h3>
            <p class="ps-notes-copy"></p>
            <h3>Importance</h3>
            <p class="ps-notes-importance"></p>
            <div class="ps-notes-details"></div>
            <h3>Crédits</h3>
            <p class="ps-reference-caption"></p>
            <p class="ps-reference-rights"></p>
            <p><a class="ps-reference-source" target="_blank" rel="noopener noreferrer">Planche dans la présentation du groupe</a><br>
              <a href="https://www.figma.com/slides/pjvv2S8lnBPgXyRvkfRoib?node-id=18-3993" target="_blank" rel="noopener noreferrer">Sources et crédits du chapitre</a></p>
            <button type="button" data-ps="close-notes">Fermer les notes</button>
          </div>
        </section>
      </aside>
    </div>
    <p class="ps-status"><span class="ps-scale"></span><span class="ps-progress"></span><span id="ps-help"></span><span class="ps-message" role="status"></span></p>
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
  const zoom = find('[data-ps="zoom"]');
  const toolZoom = find('[data-ps="tool-zoom"]');
  const toolOptions = content.querySelectorAll('[data-ps-options]');
  const autoSelect = find('[data-ps="auto-select"]');
  const status = find('.ps-message');
  const help = find('#ps-help');
  const toolIcon = find('.ps-tool-select .ps-glyph');
  const documentMeta = win.el.querySelector('.window-title');

  const channels = [...content.querySelectorAll('.ps-channels meter')];
  const menuElements = [...content.querySelectorAll('.ps-menu')];
  const undoButtons = [find('[data-ps="undo"]'), find('[data-ps="step-backward"]')];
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
  const artworks = Object.fromEntries(layers.map(({ id }) => {
    const artwork = document.createElement('canvas');
    return [id, artwork.getContext('2d', { willReadFrequently: id !== 'background' })];
  }));
  let drag;
  let tool = 'marquee';
  let opacityStart;
  const navigatorView = find('.ps-preview');
  const viewportOutline = document.createElement('span');
  viewportOutline.className = 'ps-viewport-outline';
  viewportOutline.setAttribute('aria-hidden', 'true');
  navigatorView.append(viewportOutline);
  const referenceImages = new Map(references.map(reference => {
    const image = new Image();
    image.addEventListener('load', () => {
      if (references[documentIndex] !== reference) return;
      prepareLayers();
      draw();
    }, { signal });
    image.addEventListener('error', () => {
      if (references[documentIndex] === reference) status.textContent = 'Visuel indisponible.';
    }, { signal });
    image.src = `/assets/images/photoshop/${reference.id}.jpg`;
    return [reference.id, image];
  }));

  function prepareLayers() {
    const image = referenceImages.get(references[documentIndex].id);
    const loaded = image.naturalWidth > 0;
    for (const button of exportButtons) button.disabled = !loaded;
    status.textContent = loaded ? '' : image.complete ? 'Visuel indisponible.' : 'Chargement du visuel…';

    canvas.width = image.naturalWidth || 1;
    canvas.height = image.naturalHeight || 1;
    const ratio = canvas.width / canvas.height;
    const previewScale = Math.min(144 / canvas.width, 100 / canvas.height);
    navigator.canvas.width = Math.max(1, Math.round(canvas.width * previewScale));
    navigator.canvas.height = Math.max(1, Math.round(canvas.height * previewScale));
    navigator.canvas.style.setProperty('--ps-preview-width', `${navigator.canvas.width * 2 / 3}px`);
    find('.ps-paper').style.setProperty('--ps-image-ratio', ratio);
    const dimensions = loaded ? `${canvas.width} × ${canvas.height} px · ` : '';
    find('.ps-progress').textContent = `${dimensions}${visited.size} / ${documents.length} documents consultés`;
    setZoom();

    const visual = artworks.poster;
    visual.canvas.width = canvas.width;
    visual.canvas.height = canvas.height;
    if (loaded) visual.drawImage(image, 0, 0);
    for (const row of layerRows) {
      const thumb = row.querySelector('canvas');
      const thumbnailCtx = thumb.getContext('2d');
      const layer = artworks[row.dataset.psLayerRow];
      thumbnailCtx.clearRect(0, 0, thumb.width, thumb.height);
      if (layer) {
        const scale = Math.min(thumb.width / canvas.width, thumb.height / canvas.height);
        const width = canvas.width * scale;
        const height = canvas.height * scale;
        thumbnailCtx.drawImage(layer.canvas, (thumb.width - width) / 2, (thumb.height - height) / 2, width, height);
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

  const separations = find('.ps-separations');
  function drawChannels() {
    if (separations.hidden) return;
    const scale = 32 / Math.max(canvas.width, canvas.height);
    const w = canvas.width * scale, h = canvas.height * scale;
    separations.querySelectorAll('canvas').forEach((thumb, index) => {
      const brush = thumb.getContext('2d');
      brush.clearRect(0, 0, 32, 32);
      brush.drawImage(canvas, (32-w)/2, (32-h)/2, w, h);
      if (!index) return;
      const image = brush.getImageData(0, 0, 32, 32);
      for (let i = 0; i < image.data.length; i += 4) {
        image.data.fill(image.data[i + index - 1], i, i + 3);
      }
      brush.putImageData(image, 0, 0);
    });
  }
  const views = content.querySelectorAll('.ps-module-layers [data-view]');
  for (const tab of views) {
    tab.addEventListener('click', () => {
      for (const item of views) item.setAttribute('aria-pressed', String(item === tab));
      separations.hidden = tab.dataset.view !== 'channels';
      find('.ps-layer-settings').hidden = !separations.hidden;
      drawChannels();
    }, { signal });
  }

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
    if (preview) {
      drawChannels();
      navigator.drawImage(canvas, 0, 0, navigator.canvas.width, navigator.canvas.height);
      updateViewport();
      if (state.guide) drawGrid('#23365766');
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
    for (const id of [...state.order].reverse()) {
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
    for (const button of undoButtons) button.disabled = !undo.length;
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
    onDocumentChange?.(references[index].id);
    visited.add(index);
    syncHistory();
    for (const button of documentButtons) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.psDocument) === index));
    }
    clearSelection();
    showColour([0, 0, 0]);
    syncLayers();
    grid.setAttribute('aria-pressed', String(activeDocument().guide));
    zoom.value = activeDocument().zoom;

    const reference = references[index];
    find('.ps-notes-title').textContent = reference.title;
    find('.ps-notes-identification').textContent = reference.identification;
    find('.ps-notes-context').textContent = reference.context;
    find('.ps-notes-copy').textContent = reference.analysis;
    find('.ps-notes-importance').textContent = reference.importance;
    find('.ps-reference-caption').textContent = reference.caption;
    find('.ps-reference-rights').textContent = reference.rights;
    find('.ps-reference-source').href = reference.source;
    find('.ps-notes-details').replaceChildren(...reference.details.map((caption, index) => {
      const figure = document.createElement('figure');
      const image = document.createElement('img');
      image.src = `/assets/images/photoshop/${reference.id}-detail-${index + 1}.jpg`;
      image.alt = '';
      image.loading = 'lazy';
      const label = document.createElement('figcaption');
      label.textContent = caption;
      figure.append(image, label);
      return figure;
    }));
    status.textContent = '';
    prepareLayers();
    stage.scrollTo(0, 0);
    draw();
  }
  function updateDocumentMeta() {
    const { selected, zoom: scale } = activeDocument();
    const layer = layers.find(({ id }) => id === selected);
    const title = references[documentIndex].title;
    documentMeta.textContent = `Adobe Photoshop - [${title} @ ${scale ? scale + ' %' : 'Ajusté'} (${layer.name}, RVB)]`;
    documentMeta.title = documentMeta.textContent;
  }
  function setZoom() {
    find('.ps-scale').textContent = zoom.value ? zoom.value + ' %' : 'Ajusté';
    activeDocument().zoom = zoom.value;
    toolZoom.value = zoom.value;
    updateDocumentMeta();
    find('.ps-paper').style.width = zoom.value ? `${canvas.width * Number(zoom.value) / 100 + 10}px` : '';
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
  grid.addEventListener('click', () => {
    const state = activeDocument();
    state.guide = !state.guide;
    grid.setAttribute('aria-pressed', String(state.guide));
    draw();
    closeMenu(grid.closest('.ps-menu'), true);
  }, { signal });
  zoom.addEventListener('change', setZoom, { signal });
  toolZoom.addEventListener('change', () => {
    zoom.value = toolZoom.value;
    setZoom();
  }, { signal });
  find('[data-ps="zoom-out"]').addEventListener('click', () => stepZoom(-1), { signal });
  find('[data-ps="zoom-in"]').addEventListener('click', () => stepZoom(1), { signal });
  find('[data-ps="reset-pan"]').addEventListener('click', () => stage.scrollTo(0, 0), { signal });
  find('[data-ps="sample-centre"]').addEventListener('click', () => {
    sampleColour({ x: canvas.width / 2, y: canvas.height / 2 });
  }, { signal });
  opacity.addEventListener('input', () => {
    const state = activeDocument();
    opacityStart ??= snapshot();
    state.layers[state.selected].opacity = Number(opacity.value) / 100;
    opacityValue.value = `${opacity.value} %`;
    draw();
  }, { signal });
  opacity.addEventListener('change', finishOpacity, { signal });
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
    find('.ps-workbench').style.setProperty('--ps-sampled-colour', rgb ? `rgb(${rgb.join(' ')})` : '');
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

  const selection = find('.ps-selection');
  const widthField = find('[data-ps="width"]');
  const heightField = find('[data-ps="height"]');
  function clearSelection() {
    selection.hidden = true;
    widthField.value = heightField.value = '';
  }
  function measureSelection(event) {
    const {x, y} = drag.start;
    const point = canvasPoint(event);
    let dx = Math.min(canvas.width, Math.max(0, point.x)) - x;
    let dy = Math.min(canvas.height, Math.max(0, point.y)) - y;
    if (event.shiftKey || find('[data-ps="shape"]').value === 'square') {
      const side = Math.min(Math.abs(dx), Math.abs(dy));
      dx = Math.sign(dx) * side;
      dy = Math.sign(dy) * side;
    }
    const w = Math.abs(dx), h = Math.abs(dy);
    if (w < 1 || h < 1) return clearSelection();
    Object.assign(selection.style, {
      left: Math.min(x, x + dx) * 100 / canvas.width + '%',
      top: Math.min(y, y + dy) * 100 / canvas.height + '%',
      width: w * 100 / canvas.width + '%',
      height: h * 100 / canvas.height + '%'
    });
    selection.hidden = false;
    widthField.value = Math.round(w) + ' px';
    heightField.value = Math.round(h) + ' px';
  }

  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0 || drag) return;
    finishOpacity();
    if (tool === 'marquee') {
      clearSelection();
      canvas.focus({preventScroll: true});
      drag = { id: event.pointerId, start: canvasPoint(event) };
      canvas.setPointerCapture(event.pointerId);
      return;
    }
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
    if (drag.start) return measureSelection(event);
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

  function closeMenu(menu, restoreFocus = false) {
    menu.open = false;
    if (restoreFocus) menu.querySelector('summary').focus();
  }
  function showNotes(open) {
    notes.hidden = !open;
    notesButton.setAttribute('aria-expanded', String(open));
    if (open) {
      notes.scrollIntoView({ block: 'nearest' });
      find('[data-ps="close-notes"]').focus();
    } else notesButton.closest('.ps-menu').querySelector('summary').focus();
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
  for (const [button, backward] of [...undoButtons.map(button => [button, true]), [redoButton, false]]) {
    button.addEventListener('click', () => {
      traverseHistory(backward);
      closeMenu(button.closest('.ps-menu'), true);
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
    clearSelection();
    tool = id;
    const { hint } = tools[id];
    toolSelect.value = id;
    toolIcon.style.cssText = find(`[data-ps-tool="${id}"] .ps-glyph`).style.cssText;
    help.textContent = hint;
    canvas.dataset.tool = id;
    for (const options of toolOptions) options.hidden = options.dataset.psOptions !== id;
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
  selectTool('marquee');

  const viewCommands = {
    'view-zoom-in': () => stepZoom(1),
    'view-zoom-out': () => stepZoom(-1),
    'fit-screen': () => { zoom.value = ''; setZoom(); },
    'actual-pixels': () => { zoom.value = '100'; setZoom(); },
  };
  for (const [command, run] of Object.entries(viewCommands)) {
    const button = find(`[data-ps="${command}"]`);
    button.addEventListener('click', () => {
      run();
      closeMenu(button.closest('.ps-menu'), true);
    }, { signal });
  }
  for (const name of ['colour', 'history', 'layers', 'navigator']) {
    const button = find(`[data-ps="palette-${name}"]`);
    const palette = find(`.ps-module-${name}`);
    const heading = palette.querySelector('h2');
    const label = heading.firstElementChild.textContent;
    const body = palette.querySelector('.ps-module-content');
    const controls = document.createElement('div');
    controls.className = 'ps-palette-controls';
    body.id = 'ps-body-' + name;
    controls.innerHTML = `<button type="button" aria-expanded="true" aria-controls="${body.id}">−</button>
      <button type="button" aria-label="Fermer · ${label}" title="Fermer · ${label}">×</button>`;
    heading.before(controls);
    const [collapse, close] = controls.children;
    function expand(open) {
      body.hidden = !open;
      collapse.setAttribute('aria-expanded', String(open));
      collapse.title = (open ? 'Réduire' : 'Développer') + ' · ' + label;
      collapse.setAttribute('aria-label', collapse.title);
      collapse.textContent = open ? '−' : '+';
      updateViewport();
    }
    collapse.addEventListener('click', () => expand(body.hidden), { signal });
    function togglePalette() {
      palette.hidden = !palette.hidden;
      button.setAttribute('aria-pressed', String(!palette.hidden));
      expand(true);
    }
    close.addEventListener('click', togglePalette, { signal });
    button.addEventListener('click', () => {
      togglePalette();
      closeMenu(button.closest('.ps-menu'), true);
    }, { signal });
    expand(true);
  }

  for (const menu of menuElements) {
    menu.querySelector('summary').addEventListener('click', () => {
      for (const other of menuElements) if (other !== menu) closeMenu(other);
    }, { signal });
  }
  document.addEventListener('pointerdown', event => {
    for (const menu of menuElements) {
      if (menu.open && !menu.contains(event.target)) closeMenu(menu);
    }
  }, { signal });
  content.addEventListener('keydown', event => {
    const openMenu = menuElements.find(menu => menu.open);
    if (event.key === 'Escape' && !openMenu && !selection.hidden) {
      event.stopPropagation();
      endDrag();
      clearSelection();
      return;
    }
    if (event.key === 'Escape' && openMenu) {
      event.stopPropagation();
      closeMenu(openMenu, true);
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
  notesButton.addEventListener('click', () => {
    closeMenu(notesButton.closest('.ps-menu'));
    showNotes(notes.hidden);
  }, { signal });
  find('[data-ps="close-notes"]').addEventListener('click', () => showNotes(false), { signal });

  find('[data-ps="reset"]').addEventListener('click', () => {
    endDrag();
    finishOpacity();
    documents[documentIndex] = makeDocument();
    showDocument(documentIndex);
    closeMenu(exportButtons[0].closest('.ps-menu'), true);
    status.textContent = 'Document réinitialisé.';
  }, { signal });
  function makeExport(quality) {
    draw({ preview: false });
    const url = canvas.toDataURL('image/jpeg', quality);
    draw();
    return { url, filename: `rewind-${references[documentIndex].id}.jpg` };
  }
  function downloadExport(quality) {
    const { url, filename } = makeExport(quality);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    closeMenu(exportButtons[0].closest('.ps-menu'), true);
    status.textContent = 'Export JPEG déclenché.';
  }
  exportButtons[0].addEventListener('click', () => downloadExport(0.92), { signal });
  exportButtons[1].addEventListener('click', () => downloadExport(0.72), { signal });
  const restoredIndex = references.findIndex(reference => reference.id === initialDocument);
  if (restoredIndex !== -1) documentIndex = restoredIndex;
  showDocument(documentIndex);
}
