import { readdir, readFile, stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { library } from './desktop/apps/media/library.mjs';
import { createServer } from 'node:http';

const host = '127.0.0.1';
const port = Number(process.env.PORT ?? 4174);
const iconFolder = '../public/assets/icons/Windows_XP - Icons_Kit/';
const routes = new Map([
  ['/desktop/apps/photoshop/layers.png', ['../docs/references/photoshop-cs2/adobe-photoshop-6-0-08.png', 'image/png']],
  ['/desktop/icons/Photoshop6.png', ['../docs/references/photoshop-cs2/6fc49646-f115-4614-a2ca-47f459db9506.png', 'image/png']],
  ['/desktop/apps/photoshop/icons.png', ['../docs/references/photoshop-cs2/adobe-photoshop-6-0-07.png', 'image/png']],
  ['/desktop/apps/photoshop/launch.png', ['../docs/references/photoshop-cs2/adobe-photoshop-6-0-01.png', 'image/png']],
  ['/', ['./index.html', 'text/html; charset=utf-8']],
  ['/design-system.css', ['./design-system.css', 'text/css; charset=utf-8']],
  ['/styles.css', ['./styles.css', 'text/css; charset=utf-8']],
  ['/assets/fonts/VT323-Regular.ttf', ['../public/assets/fonts/VT323-Regular.ttf', 'font/ttf']],
  ['/assets/fonts/VT323.zip', ['../public/assets/fonts/VT323.zip', 'application/zip']],
  ['/session.mjs', ['./session.mjs', 'text/javascript; charset=utf-8']],
  ['/session-state.mjs', ['./session-state.mjs', 'text/javascript; charset=utf-8']],
  ['/desktop/', ['./desktop/index.html', 'text/html; charset=utf-8']],
  ['/desktop/styles.css', ['./desktop/styles.css', 'text/css; charset=utf-8']],
  ['/desktop/desktop.js', ['./desktop/desktop.js', 'text/javascript; charset=utf-8']],
  ['/desktop/windows.mjs', ['./desktop/windows.mjs', 'text/javascript; charset=utf-8']],
  ['/desktop/apps/earth/earth.mjs', ['./desktop/apps/earth/earth.mjs', 'text/javascript; charset=utf-8']],
  ['/desktop/apps/earth/places.mjs', ['./desktop/apps/earth/places.mjs', 'text/javascript; charset=utf-8']],
  ['/desktop/apps/earth/styles.css', ['./desktop/apps/earth/styles.css', 'text/css; charset=utf-8']],
  ['/desktop/apps/earth/globe.jpg', ['./desktop/apps/earth/globe.jpg', 'image/jpeg']],
  ['/desktop/apps/media/player.mjs', ['./desktop/apps/media/player.mjs', 'text/javascript; charset=utf-8']],
  ['/desktop/apps/media/library.mjs', ['./desktop/apps/media/library.mjs', 'text/javascript; charset=utf-8']],
  ['/desktop/apps/media/styles.css', ['./desktop/apps/media/styles.css', 'text/css; charset=utf-8']],
  ['/desktop/apps/photoshop/photoshop.mjs', ['./desktop/apps/photoshop/photoshop.mjs', 'text/javascript; charset=utf-8']],
  ['/desktop/apps/photoshop/references.mjs', ['./desktop/apps/photoshop/references.mjs', 'text/javascript; charset=utf-8']],
  ['/desktop/apps/photoshop/styles.css', ['./desktop/apps/photoshop/styles.css', 'text/css; charset=utf-8']],
  ['/desktop/apps/internet/internet.mjs', ['./desktop/apps/internet/internet.mjs', 'text/javascript; charset=utf-8']],
  ['/desktop/apps/internet/dafont.mjs', ['./desktop/apps/internet/dafont.mjs', 'text/javascript; charset=utf-8']],
  ['/desktop/apps/internet/ebay.mjs', ['./desktop/apps/internet/ebay.mjs', 'text/javascript; charset=utf-8']],
  ['/desktop/apps/internet/ebay-objects.mjs', ['./desktop/apps/internet/ebay-objects.mjs', 'text/javascript; charset=utf-8']],
  ['/desktop/apps/internet/years-2000.mjs', ['./desktop/apps/internet/years-2000.mjs', 'text/javascript; charset=utf-8']],
  ['/desktop/apps/internet/styles.css', ['./desktop/apps/internet/styles.css', 'text/css; charset=utf-8']],
  ['/assets/images/ie7/wikipedia.png', ['../public/assets/images/ie7/wikipedia.png', 'image/png']],
  ['/assets/images/ie7/dafont.gif', ['../public/assets/images/ie7/dafont.gif', 'image/gif']],
  ['/assets/images/ie7/ebay.svg', ['../public/assets/images/ie7/ebay.svg', 'image/svg+xml']],
  ['/assets/flag.png', [iconFolder + 'Windows Flag.png', 'image/png']],
  ['/assets/profile-logo.png', ['../public/assets/logo/Windows_XP_Logo.png', 'image/png']],
  ['/assets/user.png', [iconFolder + 'User Account.png', 'image/png']],
  ['/assets/wallpaper.jpg', ['../public/assets/wallpapers/Windows_XP - Wallpaper_hd.jpg', 'image/jpeg']],
]);
for (const name of await readdir(new URL('../public/assets/cursors/', import.meta.url))) {
  if (!/^[a-z0-9-]+\.(png|svg)$/.test(name)) continue;
  routes.set('/assets/cursors/' + name, ['../public/assets/cursors/' + name,
    name.endsWith('.svg') ? 'image/svg+xml' : 'image/png']);
}

for (const icon of await readdir(new URL(iconFolder, import.meta.url))) {
  if (icon.endsWith('.png')) {
    routes.set('/desktop/icons/' + encodeURIComponent(icon), [iconFolder + icon, 'image/png']);
  }
}
const galleryImageTypes = new Map([['.png', 'image/png'], ['.webp', 'image/webp'], ['.avif', 'image/avif'], ['.jpg', 'image/jpeg']]);
for (const gallery of ['dafont', 'ebay', 'ebay/recherche', 'earth', 'media', 'photoshop']) {
  const folder = `../public/assets/images/${gallery}/`;
  for (const image of await readdir(new URL(folder, import.meta.url))) {
    const type = galleryImageTypes.get(image.slice(image.lastIndexOf('.')));
    if (type) {
      routes.set(`/assets/images/${gallery}/` + encodeURIComponent(image), [folder + image, type]);
    }
  }
}

for (const { track } of library) {
  if (track) routes.set(track.src, ['../public' + track.src, track.src.endsWith('.mp3') ? 'audio/mpeg' : 'video/mp4']);
}

async function streamMedia(request, response, file, type) {
  const { size } = await stat(file);
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range || '');
  const headers = { 'Content-Type': type, 'Accept-Ranges': 'bytes' };
  let start = 0, end = size - 1;
  if (range) {
    start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    if (range[1] && range[2]) end = Math.min(end, Number(range[2]));
    if (start > end) {
      response.writeHead(416, { 'Content-Range': 'bytes */' + size }).end();
      return;
    }
    headers['Content-Range'] = `bytes ${start}-${end}/${size}`;
  }
  response.writeHead(range ? 206 : 200, { ...headers, 'Content-Length': end - start + 1 });
  if (request.method === 'HEAD') return response.end();
  await pipeline(createReadStream(file, { start, end }), response);
}

const server = createServer(async (request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  const route = routes.get(request.url.split('?', 1)[0]);
  if (!route) {
    response.writeHead(404).end();
    return;
  }
  const [path, contentType] = route;
  try {
    if (contentType === 'audio/mpeg' || contentType === 'video/mp4') {
      await streamMedia(request, response, new URL(path, import.meta.url), contentType);
      return;
    }
    const contents = await readFile(new URL(path, import.meta.url));
    response.writeHead(200, { 'Content-Type': contentType, 'Content-Length': contents.length });
    response.end(request.method === 'HEAD' ? undefined : contents);
  } catch (error) {
    if (response.headersSent || response.destroyed) return response.destroy();
    console.error(path, error.message);
    response.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
  }
});

server.on('error', error => {
  console.error('Impossible de lancer Rewind XP V1.', error.message);
  process.exitCode = 1;
});
server.listen(port, host, () => console.log(`Rewind XP V1 : http://${host}:${server.address().port}/`));
