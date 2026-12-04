import { places } from './places.mjs';

const origin = { lat: 29, lon: 10 };
const toRad = degrees => degrees * Math.PI / 180;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const normalizeLon = value => ((value + 540) % 360) - 180;
const icon = name => `<img class="ge-vintage-icon ge-tool-icon" src="/desktop/icons/${encodeURIComponent(name + '.png')}" alt="">`;

export function mountEarth(win, signal) {
  const c = win.el.querySelector('.xp-window-content');
  const $ = (selector, root = c) => root.querySelector(selector);
  c.innerHTML = `<div class="ge-shell">
    <div class="ge-toolbar">
      <span class="ge-toolbar-label">Architecture des années 2000</span>
    </div>
    <div class="ge-workspace">
      <aside class="ge-sidebar" aria-label="Lieux et calques">
        <div class="ge-section-head">Rechercher</div>
        <form class="ge-search-area">
          <div class="ge-search-row">
            <input type="search" placeholder="Lieu, ville, architecte" aria-label="Rechercher un lieu" required>
            <button type="submit">OK</button>
          </div>
          <small class="ge-search-status" role="status"></small>
        </form>
        <div class="ge-section-head">Lieux enregistrés</div>
        <div class="ge-places">${places.map(place => `
          <button type="button" class="ge-place" data-place="${place.id}" aria-pressed="false">${icon('Globe')}${place.name}</button>`).join('')}
        </div>
        <div class="ge-section-head">Calques</div>
        <div class="ge-layers ge-local-layers">
          <label><input type="checkbox" data-layer="markers" checked> Repères</label>
          <label><input type="checkbox" data-layer="grid"> Quadrillage</label>
        </div>
      </aside>
      <section class="ge-scene" aria-label="Carte">
        <canvas class="ge-globe-canvas" tabindex="0" aria-label="Globe interactif. Utiliser les flèches pour tourner le globe, plus ou moins pour zoomer. Les lieux sont accessibles dans le panneau."></canvas>
        <p class="ge-hover-label" aria-hidden="true" hidden></p>
        <div class="ge-map-controls" role="group" aria-label="Commandes de la carte">
          <div class="ge-compass" aria-hidden="true"></div>
          <button type="button" class="ge-tool" data-tool="in" title="Zoom avant" aria-label="Zoom avant">+</button>
          <button type="button" class="ge-tool" data-tool="out" title="Zoom arrière" aria-label="Zoom arrière">−</button>
          <button type="button" class="ge-tool" data-tool="home" title="Recentrer le globe" aria-label="Recentrer le globe">${icon('Globe')}</button>
        </div>
        <p class="ge-load-status" role="status">Chargement du globe…</p>
        <article class="ge-placemark ge-local-sheet" hidden></article>
      </section>
    </div>
    <div class="ge-status"><span id="ge-status-location">Vue globale</span><span>Globe local · imagerie stylisée</span></div>
  </div>`;

  const scene = $('.ge-scene');
  const canvas = $('.ge-globe-canvas');
  const box = $('.ge-placemark');
  const ctx = canvas.getContext('2d', { alpha: false });
  const view = document.createElement('canvas');
  const outSize = 420;
  view.width = view.height = outSize;
  const viewContext = view.getContext('2d');
  const frame = viewContext.createImageData(outSize, outSize);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let center = { ...origin };
  let zoom = 1;
  let selected = null;
  let labels = true;
  let grid = false;
  let source;
  let drag;
  let flight;
  let gallery = [];
  let imageIndex = 0;
  let pendingFrame = 0;

  function project(lat,lon,cx,cy,r){
    const a=toRad(lat),b=toRad(normalizeLon(lon-center.lon)),a0=toRad(center.lat);
    const z=Math.sin(a0)*Math.sin(a)+Math.cos(a0)*Math.cos(a)*Math.cos(b);
    if(z<=0)return null;
    return {x:cx+r*Math.cos(a)*Math.sin(b),y:cy-r*(Math.cos(a0)*Math.sin(a)-Math.sin(a0)*Math.cos(a)*Math.cos(b)),visible:z};
  }
  function draw(){
    if(!source)return;
    const w=canvas.clientWidth,h=canvas.clientHeight;if(w<2||h<2)return;
    const dpr=Math.min(window.devicePixelRatio||1,1.5),pw=Math.round(w*dpr),ph=Math.round(h*dpr);
    if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph;}
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.fillStyle='#050917';ctx.fillRect(0,0,w,h);
    const radius=Math.min(w*.39,h*.47)*zoom,cx=w*.56,cy=h*.52;
    const data = frame.data;
    const sin0=Math.sin(toRad(center.lat)),cos0=Math.cos(toRad(center.lat));
    const tw=source.width,th=source.height,tdata=source.data;
    for(let yy=0;yy<outSize;yy++){
      const ny=1-(yy+.5)*2/outSize;
      for(let xx=0;xx<outSize;xx++){
        const nx=((xx+.5)*2/outSize-1),rho2=nx*nx+ny*ny;
        if(rho2>1)continue;
        const cs=Math.sqrt(Math.max(0,1-rho2));
        const lat=Math.asin(clamp(cs*sin0+ny*cos0,-1,1));
        const lon=toRad(center.lon)+Math.atan2(nx,cos0*cs-ny*sin0);
        const u=Math.floor((((lon)/(2*Math.PI)+.5)%1+1)%1*tw);
        const v=clamp(Math.floor((.5-lat/Math.PI)*th),0,th-1);
        const si=(v*tw+u)*4,di=(yy*outSize+xx)*4;
        const brightness=.56+.44*cs;
        data[di]=tdata[si]*brightness;data[di+1]=tdata[si+1]*brightness;data[di+2]=tdata[si+2]*brightness;data[di+3]=255;
      }
    }
    viewContext.putImageData(frame, 0, 0);
    ctx.save();ctx.shadowColor='#3756ff';ctx.shadowBlur=29;ctx.beginPath();ctx.arc(cx,cy,radius,0,Math.PI*2);ctx.fillStyle='#091c4b';ctx.fill();ctx.restore();
    ctx.drawImage(view,cx-radius,cy-radius,radius*2,radius*2);
    ctx.beginPath();ctx.arc(cx,cy,radius,0,Math.PI*2);ctx.strokeStyle='#6f8bf8aa';ctx.lineWidth=2;ctx.stroke();
    if(grid){ctx.save();ctx.strokeStyle='#cbe5ff42';ctx.lineWidth=1;for(let la=-60;la<=60;la+=30){ctx.beginPath();let started=false;for(let lo=-180;lo<=180;lo+=2){const p=project(la,lo,cx,cy,radius);if(!p){started=false;continue;}if(!started){ctx.moveTo(p.x,p.y);started=true;}else ctx.lineTo(p.x,p.y);}ctx.stroke();}ctx.restore();}
    if(labels){ctx.font='11px Tahoma';for(const p of places){const pt=project(p.lat,p.lon,cx,cy,radius);if(!pt)continue;ctx.fillStyle='#0009';ctx.beginPath();ctx.arc(pt.x,pt.y+2,7,0,Math.PI*2);ctx.fill();ctx.fillStyle=selected===p.id?'#ffe28d':'#ffc838';ctx.beginPath();ctx.arc(pt.x,pt.y,5,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.3;ctx.stroke();ctx.fillStyle='#fff';ctx.shadowColor='#000';ctx.shadowBlur=4;ctx.fillText(p.name,pt.x+10,pt.y+4);ctx.shadowBlur=0;}}
    $('#ge-status-location',c).textContent=`${Math.abs(center.lat).toFixed(1)}° ${center.lat>=0?'N':'S'} / ${Math.abs(center.lon).toFixed(1)}° ${center.lon>=0?'E':'O'} · Altitude simulée`;
  }

  function scheduleDraw() {
    if (pendingFrame) return;
    pendingFrame = requestAnimationFrame(now => {
      pendingFrame = 0;
      let arrived;
      if (flight) {
        const progress = reducedMotion.matches ? 1 : Math.min(1, (now - flight.start) / flight.duration);
        const eased = 1 - (1 - progress) ** 3;
        center = {
          lat: flight.from.lat + (flight.place.lat - flight.from.lat) * eased,
          lon: normalizeLon(flight.from.lon + flight.longitudeDelta * eased),
        };
        if (progress === 1) {
          arrived = flight.place;
          flight = null;
        }
      }
      draw();
      if (arrived) revealSheet(arrived);
      if (flight) scheduleDraw();
    });
  }

  function revealSheet(place) {
    gallery = [
      ...(place.images ?? [{ src: place.photo, alt: `Illustration de ${place.name}`, caption: 'Illustration du prototype Rewind XP' }]),
    ];
    if (source && canvas.clientWidth >= 2 && canvas.clientHeight >= 2) {
      gallery.push({ src: view.toDataURL(), alt: `Globe centré sur ${place.city}`, caption: 'Localisation sur le globe du prototype' });
    }
    imageIndex = 0;
    box.classList.remove('ge-sheet-expanded');
    box.innerHTML = `<header class="ge-sheet-header">
      <div><h3>${place.name}</h3><p class="ge-meta">${place.city} · ${place.year} · ${place.architect}</p></div>
      <div class="ge-sheet-actions">
        <button type="button" data-tool="expand" aria-pressed="false">Pleine fiche</button>
        <button type="button" data-tool="close" aria-label="Fermer la fiche">×</button>
      </div>
    </header>
    <div class="ge-placemark-layout">
      <section class="ge-sheet-research" aria-label="Recherche sur le lieu">
        <h4>Présentation</h4>
        <p>${place.text}</p>
        <div class="ge-sheet-analysis"><h4>Analyse architecturale</h4>
        <p>${place.detail}</p>
        ${place.visualSource ? `<p><a href="${place.visualSource}" target="_blank" rel="noopener noreferrer">Voir les visuels officiels du musée</a></p>` : ''}</div>
      </section>
      <div class="ge-sheet-gallery" role="group" aria-label="Galerie du lieu">
        <figure><img alt=""><figcaption></figcaption></figure>
        <div class="ge-gallery-controls" ${gallery.length < 2 ? 'hidden' : ''}>
          <button type="button" data-tool="previous-image" aria-label="Image précédente">‹</button>
          <span class="ge-gallery-count" role="status"></span>
          <button type="button" data-tool="next-image" aria-label="Image suivante">›</button>
        </div>
      </div>
    </div>`;
    renderImage();
    box.hidden = false;
    box.scrollTop = 0;
  }

  function renderImage() {
    const item = gallery[imageIndex];
    const image = $('figure img', box);
    image.src = item.src;
    image.alt = item.alt;
    const caption = $('figcaption', box);
    caption.textContent = item.caption;
    if (item.source) {
      const credit = document.createElement('a');
      credit.href = item.source;
      credit.target = '_blank';
      credit.rel = 'noopener noreferrer';
      credit.textContent = item.credit;
      caption.append(' · ', credit, ' · ');
      if (item.licenseUrl) {
        const license = document.createElement('a');
        license.href = item.licenseUrl;
        license.target = '_blank';
        license.rel = 'noopener noreferrer';
        license.textContent = item.license;
        caption.append(license);
      } else {
        caption.append(item.license);
      }
      if (item.resized) caption.append(' · Image redimensionnée');
    }
    $('.ge-gallery-count', box).textContent = `${imageIndex + 1} / ${gallery.length}`;
  }

  function showPlace(place) {
    clearHover();
    flight = null;
    selected = place?.id ?? null;
    for (const button of c.querySelectorAll('[data-place]')) {
      const active = button.dataset.place === selected;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    }
    box.hidden = true;
    if (place) {
      const longitudeDelta = normalizeLon(place.lon - center.lon);
      const distance = Math.hypot(place.lat - center.lat, longitudeDelta);
      if (reducedMotion.matches || !source || distance < 0.5) {
        center = { lat: place.lat, lon: place.lon };
        draw();
        revealSheet(place);
      } else {
        flight = {
          place,
          from: center,
          longitudeDelta,
          start: performance.now(),
          duration: clamp(280 + distance * 3, 300, 740),
        };
      }
    }
    scheduleDraw();
  }

  function scale(amount) {
    zoom = clamp(zoom + amount, 0.8, 1.75);
    scheduleDraw();
  }

  c.addEventListener('click', event => {
    const place = event.target.closest('[data-place]');
    if (place) {
      showPlace(places.find(item => item.id === place.dataset.place));
      return;
    }
    const tool = event.target.closest('[data-tool]')?.dataset.tool;
    switch (tool) {
      case 'home':
        center = { ...origin };
        zoom = 1;
        showPlace(null);
        break;
      case 'close':
        c.querySelector('[data-place][aria-pressed="true"]')?.focus();
        showPlace(null);
        break;
      case 'expand': {
        const expanded = box.classList.toggle('ge-sheet-expanded');
        const button = $('[data-tool="expand"]', box);
        button.textContent = expanded ? 'Revenir à la carte' : 'Pleine fiche';
        button.setAttribute('aria-pressed', String(expanded));
        break;
      }
      case 'previous-image':
      case 'next-image': {
        const direction = tool === 'next-image' ? 1 : -1;
        imageIndex = (imageIndex + direction + gallery.length) % gallery.length;
        renderImage();
        break;
      }
      case 'in':
        scale(0.14);
        break;
      case 'out':
        scale(-0.14);
        break;
    }
  }, { signal });

  const normalize = value => value.toLocaleLowerCase('fr').normalize('NFD').replace(/\p{Diacritic}/gu, '');
  $('.ge-search-area').addEventListener('submit', event => {
    event.preventDefault();
    const query = normalize(event.currentTarget.querySelector('input').value.trim());
    const place = query && places.find(item => normalize(`${item.name} ${item.city} ${item.architect}`).includes(query));
    $('.ge-search-status').textContent = place ? place.name : 'Aucun lieu dans la sélection.';
    if (place) showPlace(place);
  }, { signal });

  $('[data-layer="markers"]').addEventListener('change', event => {
    labels = event.target.checked;
    clearHover();
    scheduleDraw();
  }, { signal });
  $('[data-layer="grid"]').addEventListener('change', event => {
    grid = event.target.checked;
    scheduleDraw();
  }, { signal });

  const hoverLabel = $('.ge-hover-label');
  function clearHover() {
    canvas.classList.remove('ge-over-place');
    canvas.title = '';
    hoverLabel.hidden = true;
  }
  canvas.addEventListener('pointerleave', clearHover, { signal });
  canvas.addEventListener('pointerdown', event => {
    if (drag || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, ...center, moved: false };
    canvas.setPointerCapture(event.pointerId);
  }, { signal });
  canvas.addEventListener('pointermove', event => {
    if (!drag) {
      const place = flight ? undefined : placeAt(event);
      canvas.classList.toggle('ge-over-place', Boolean(place));
      canvas.title = place?.name ?? '';
      hoverLabel.hidden = !place;
      hoverLabel.textContent = place?.name ?? '';
      return;
    }
    if (drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) <= 4) return;
    if (flight) showPlace(null);
    drag.moved = true;
    clearHover();
    center = { lon: normalizeLon(drag.lon - dx * 0.26 / zoom), lat: clamp(drag.lat + dy * 0.19 / zoom, -80, 80) };
    scheduleDraw();
  }, { signal });
  function placeAt(event) {
    if (!labels || !source) return;
    const rect = canvas.getBoundingClientRect();
    const radius = Math.min(rect.width * 0.39, rect.height * 0.47) * zoom;
    let closest;
    let bestDistance = 22;
    for (const place of places) {
      const pin = project(place.lat, place.lon, rect.width * 0.56, rect.height * 0.52, radius);
      if (!pin) continue;
      const distance = Math.hypot(pin.x - (event.clientX - rect.left), pin.y - (event.clientY - rect.top));
      if (distance >= bestDistance) continue;
      bestDistance = distance;
      closest = place;
    }
    return closest;
  }
  canvas.addEventListener('pointerup', event => {
    if (drag?.id !== event.pointerId) return;
    const moved = drag.moved;
    drag = null;
    const place = moved ? undefined : placeAt(event);
    if (place) showPlace(place);
  }, { signal });
  canvas.addEventListener('lostpointercapture', event => {
    if (drag?.id === event.pointerId) drag = null;
  }, { signal });
  const rotationKeys = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, 6], ArrowDown: [0, -6] };
  canvas.addEventListener('keydown', event => {
    const rotation = rotationKeys[event.key];
    if (rotation) {
      event.preventDefault();
      if (flight) showPlace(null);
      clearHover();
      center = {
        lon: normalizeLon(center.lon + rotation[0] / zoom),
        lat: clamp(center.lat + rotation[1] / zoom, -80, 80),
      };
      scheduleDraw();
    } else if (['+', '=', '-'].includes(event.key)) {
      event.preventDefault();
      scale(event.key === '-' ? -0.14 : 0.14);
    }
  }, { signal });
  canvas.addEventListener('wheel', event => {
    event.preventDefault();
    scale(event.deltaY < 0 ? 0.07 : -0.07);
  }, { signal, passive: false });

  const observer = new ResizeObserver(scheduleDraw);
  observer.observe(scene);
  signal.addEventListener('abort', () => {
    observer.disconnect();
    cancelAnimationFrame(pendingFrame);
  }, { once: true });

  const texture = new Image();
  texture.addEventListener('load', () => {
    const surface = document.createElement('canvas');
    surface.width = texture.naturalWidth;
    surface.height = texture.naturalHeight;
    const pixels = surface.getContext('2d', { willReadFrequently: true });
    pixels.drawImage(texture, 0, 0);
    source = pixels.getImageData(0, 0, surface.width, surface.height);
    $('.ge-load-status').hidden = true;
    scheduleDraw();
  }, { signal, once: true });
  texture.addEventListener('error', () => {
    $('.ge-load-status').textContent = 'Globe indisponible. Les fiches restent accessibles.';
  }, { signal, once: true });
  texture.src = '/desktop/apps/earth/globe.jpg';
}
