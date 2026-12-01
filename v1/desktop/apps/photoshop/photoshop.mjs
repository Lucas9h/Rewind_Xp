const layers = [
  { id: 'background', name: 'Fond' },
  { id: 'shapes', name: 'Formes' },
  { id: 'type', name: 'Typographie' },
];
const palettes = [
  ['#ead8bb', '#c86047', '#29375c'],
  ['#cedbd5', '#bb4c52', '#17393c'],
  ['#ded9ea', '#714bb0', '#263c62'],
  ['#eeddb2', '#1d877f', '#353041'],
  ['#d3d9ec', '#a9465c', '#243c7c'],
];

export function mountPhotoshop(win, signal) {
  const content = win.el.querySelector('.xp-window-content');
  content.innerHTML = `<div class="ps-workbench">
    <header class="ps-toolbar">
      <label>Document <select data-ps="document">${palettes.map((_, index) =>
        `<option value="${index}">Document graphique 0${index + 1}</option>`).join('')}</select></label>
      <label><input type="checkbox" data-ps="grid"> Afficher la grille</label>
      <button type="button" data-ps="reset">Réinitialiser le document</button>
      <button type="button" data-ps="export">Exporter en JPEG</button>
    </header>
    <div class="ps-workspace">
      <section class="ps-stage" aria-label="Plan de travail">
        <div class="ps-paper"><canvas width="720" height="500" tabindex="0" aria-label="Plan de travail. Utilise les flèches pour déplacer le calque sélectionné." aria-describedby="ps-help"></canvas></div>
      </section>
      <aside class="ps-panel" aria-label="Calques">
        <h2>Calques</h2>
        <fieldset><legend>Sélection et visibilité</legend>
          ${[...layers].reverse().map(layer => `<div class="ps-layer-row">
            <label><input type="radio" name="ps-layer" value="${layer.id}" ${layer.id === 'shapes' ? 'checked' : ''}> ${layer.name}</label>
            <label><input type="checkbox" data-visible="${layer.id}" checked aria-label="Afficher le calque ${layer.name}"> Visible</label>
          </div>`).join('')}
        </fieldset>
        <p id="ps-help">Sélectionne un calque puis glisse-le sur le plan de travail ou utilise les flèches.</p>
        <p>Les documents sont des études de composition réalisées pour Rewind XP.</p>
      </aside>
    </div>
    <p class="ps-status" role="status">Document d’étude · 720 × 500 px</p>
  </div>`;

  const find = selector => content.querySelector(selector);
  const canvas = find('canvas');
  const ctx = canvas.getContext('2d');
  const documentSelect = find('[data-ps="document"]');
  const grid = find('[data-ps="grid"]');
  const status = find('.ps-status');
  const documents = palettes.map(() => Object.fromEntries(layers.map(({ id }) => [id, { x: 0, y: 0, visible: true }])));
  let documentIndex = 0;
  let drag;

  function draw(showGrid = grid.checked) {
    const [paper, accent, ink] = palettes[documentIndex];
    const state = documents[documentIndex];
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (const { id } of layers) {
      const { x, y, visible } = state[id];
      if (!visible) continue;
      ctx.save();
      ctx.translate(x, y);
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
      ctx.restore();
    }
    if (!showGrid) return;
    ctx.beginPath();
    for (let x = 20; x < canvas.width; x += 20) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
    }
    for (let y = 20; y < canvas.height; y += 20) {
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
    }
    ctx.strokeStyle = '#23365766';
    ctx.stroke();
  }

  function syncLayers() {
    for (const checkbox of content.querySelectorAll('[data-visible]')) {
      checkbox.checked = documents[documentIndex][checkbox.dataset.visible].visible;
    }
    draw();
  }

  const selected = () => documents[documentIndex][find('input[name="ps-layer"]:checked').value];
  documentSelect.addEventListener('change', () => {
    drag = undefined;
    documentIndex = Number(documentSelect.value);
    syncLayers();
  }, { signal });
  grid.addEventListener('change', () => draw(), { signal });
  for (const checkbox of content.querySelectorAll('[data-visible]')) {
    checkbox.addEventListener('change', () => {
      documents[documentIndex][checkbox.dataset.visible].visible = checkbox.checked;
      draw();
    }, { signal });
  }

  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0 || drag) return;
    const layer = selected();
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
    const layer = selected();
    if (!layer.visible) return;
    const step = event.shiftKey ? 10 : 1;
    layer.x += offset[0] * step;
    layer.y += offset[1] * step;
    draw();
  }, { signal });

  find('[data-ps="reset"]').addEventListener('click', () => {
    drag = undefined;
    for (const layer of Object.values(documents[documentIndex])) Object.assign(layer, { x: 0, y: 0, visible: true });
    syncLayers();
    status.textContent = 'Document réinitialisé.';
  }, { signal });
  find('[data-ps="export"]').addEventListener('click', () => {
    draw(false);
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/jpeg', 0.92);
    link.download = `rewind-document-0${documentIndex + 1}.jpg`;
    draw();
    link.click();
    status.textContent = 'Export JPEG déclenché.';
  }, { signal });
  draw();
}
