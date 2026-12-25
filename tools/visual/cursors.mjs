import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch({channel: 'chrome'});
try {
  const page = await browser.newPage({viewport: {width: 1440, height: 900}, reducedMotion: 'no-preference'});
  page.setDefaultTimeout(4500);
  const cursor = locator => locator.evaluate(el => getComputedStyle(el).cursor);
  await page.goto('http://127.0.0.1:4174/');
  assert.match(await cursor(page.locator('body')), /arrow.png/);
  await page.goto('http://127.0.0.1:4174/desktop/');
  const shortcut = page.locator('[data-shortcut="photoshop"]');
  assert.match(await cursor(shortcut), /arrow.png/);
  await shortcut.dblclick();
  const splash = page.locator('.ps-splash img');
  await splash.waitFor();
  const frames = await splash.evaluate(async el => {
    const seen = new Set();
    for (let i=0; i<35; i++) {
      seen.add(getComputedStyle(el).cursor);
      await new Promise(resolve => setTimeout(resolve, 30));
    }
    return [...seen];
  });
  assert.equal(frames.length, 4, frames.join(' '));
  await page.emulateMedia({reducedMotion:'reduce'});
  assert.match(await cursor(splash), /wait.png/);
  assert.doesNotMatch(await cursor(splash), /svg/);
  const app = page.locator('[data-window="photoshop"]');
  await app.waitFor();
  assert.match(await cursor(app.locator('.xp-titlebar')), /move.png/);
  assert.match(await cursor(app.locator('.ps-paper canvas')), /crosshair.png/);
  assert.match(await cursor(app.locator('.ps-menu summary').first()), /link.png/);
  for (const edge of ['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se']) {
    const handle = app.locator('[data-edge="'+edge+'"]');
    assert.match(await cursor(handle), /resize/);
    const start = await app.boundingBox();
    const box = await handle.boundingBox();
    const x = box.x + box.width/2, y = box.y + box.height/2;
    const dx = edge.includes('e') ? -10 : edge.includes('w') ? 10 : 0;
    const dy = edge.includes('s') ? -10 : edge.includes('n') ? 10 : 0;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x+dx, y+dy, {steps: 3});
    await page.mouse.up();
    assert.deepEqual(await app.boundingBox(), {
      x:start.x+Math.max(0,dx), y:start.y+Math.max(0,dy),
      width:start.width-Math.abs(dx), height:start.height-Math.abs(dy)
    });
  }
  await app.locator('[data-control="maximize"]').click();
  assert.equal(await app.locator('.xp-resize:visible').count(), 0);
  await page.evaluate(async () => {
    for(const id of ['arrow','link','wait','crosshair','text','move','ns','ew','nesw','nwse','wait-45','wait-90','wait-135']) {
      const img = new Image();
      img.src = '/assets/cursors/'+id+(id.includes('-')?'.svg':'.png');
      await img.decode();
      if(img.naturalWidth !== 32) throw Error(id);
    }
  });
  console.log('Curseurs XP, animation, mouvement réduit et huit poignées vérifiés.');
} finally { await browser.close(); }
