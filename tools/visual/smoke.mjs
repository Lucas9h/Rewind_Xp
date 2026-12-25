import { chromium } from 'playwright';
import { strict as assert } from 'node:assert';
import { readImage } from './compare.mjs';

const browser = await chromium.launch({channel: 'chrome'});
try {
  for (const width of [1270, 700, 500]) {
    const page = await browser.newPage({viewport: {width, height: width > 700 ? 954 : 560}});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.setDefaultTimeout(5000);
    await page.addInitScript(() => {
      if (window === window.top) sessionStorage.setItem('rewind-v1-session', JSON.stringify({
        screen: 'desktop', profile: 'Invité', activeApp: 'photoshop'
      }));
    });
    await page.goto('http://127.0.0.1:4174/');
    const app = page.frameLocator('#desktop-frame').locator('[data-window="photoshop"]');
    const click = selector => app.locator(selector).click();
    const command = async (menu, id) => {
      await app.locator('summary').filter({hasText: menu}).click();
      await click('[data-ps="'+id+'"]');
    };
    const desktop = page.frameLocator('#desktop-frame');
    const splash = desktop.locator('.ps-launch img');
    await splash.waitFor();
    assert.equal(await splash.evaluate(async img => { await img.decode(); return img.naturalWidth; }), 1024);
    assert.equal(await app.count(), 0);
    assert.equal(await desktop.locator('.task-tab[title="Adobe Photoshop"]').count(), 0);
    if (width === 1270) await desktop.locator('.ps-launch').screenshot({path:'reports/splash.png'});
    await splash.waitFor({state:'detached'});
    await click('[data-control="maximize"]');
    await app.locator('.ps-paper canvas:not([width="1"])').waitFor();
    assert.equal(await app.locator('.ps-menu').count(), 9);
    assert.equal(await app.locator('.ps-tool-buttons button:disabled').count(), 17);
    const bounds = await app.locator('.ps-paper canvas').boundingBox();
    await page.mouse.move(bounds.x+10, bounds.y+10);
    await page.mouse.down();
    await page.mouse.move(bounds.x+65, bounds.y+48);
    await page.mouse.up();
    await app.locator('.ps-selection').waitFor();
    await page.keyboard.press('Escape');
    await app.locator('.ps-selection').waitFor({state:'hidden'});
    await app.locator('.ps-layer-settings').waitFor();
    await click('[data-view="channels"]');
    await app.locator('.ps-separations').waitFor();
    await click('[data-view="layers"]');
    for (const tool of ['zoom','sample','hand','move']) {
      await click('[data-ps-tool="'+tool+'"]');
      assert.equal(await app.locator('[data-ps="tool-select"]').inputValue(), tool);
      if (tool === 'zoom') await click('[data-ps="zoom-in"]');
      if (tool === 'sample') await click('[data-ps="sample-centre"]');
    }
    await click('[data-ps-document="1"]');
    const opacity = app.locator('[data-ps="opacity"]');
    assert.equal(await opacity.isDisabled(), true);
    await click('.ps-padlock');
    await click('[data-ps="opacity-toggle"]');
    await opacity.press('ArrowLeft');
    assert.equal(await opacity.inputValue(), '99');
    await opacity.press('ArrowRight');
    await opacity.press('Escape');
    assert.equal(await opacity.isVisible(), false);
    await click('[data-ps="position-lock"]');
    await click('[data-ps="position-lock"]');
    await click('[data-ps="lock"]');
    assert.equal(await opacity.isDisabled(), true);
    await click('.ps-layer-menu summary');
    await click('[data-ps="toggle-layer"]');
    assert.equal(await app.locator('[data-visible]').isChecked(), false);
    await click('[data-visible]');
    assert.equal(await app.locator('[data-visible]').isChecked(), true);
    await command('Window', 'palette-history');
    await click('.ps-module-history button[aria-expanded="true"]');
    assert.equal(await app.locator('#ps-body-history').isVisible(), false);
    await click('.ps-module-history button[aria-expanded="false"]');
    await click('.ps-module-history .ps-palette-controls button:last-child');
    await command('Window', 'palette-history');
    await app.locator('#ps-body-history').waitFor();
    await command('Window', 'palette-notes');
    await app.locator('#ps-notes').waitFor();
    assert.equal(await app.locator('.ps-module-layers').isVisible(), true);
    const dimensions = await app.locator('.ps-paper canvas').evaluate(c => [c.width,c.height]);
    for (const id of ['export','web-export']) {
      const [download] = await Promise.all([page.waitForEvent('download'),command('File',id)]);
      const image = await readImage(await download.path());
      assert.deepEqual([image.width,image.height], dimensions);
    }
    if (width === 1270) {
      await click('[data-control="minimize"]');
      await desktop.locator('.task-tab[title="Adobe Photoshop"]').click();
      await app.waitFor();
      assert.equal(await splash.count(), 0);
      await click('[data-control="close"]');
      await desktop.locator('[data-shortcut="photoshop"]').dblclick();
      await splash.waitFor();
      assert.equal(await app.count(), 0);
      await page.keyboard.press('Escape');
      await splash.waitFor({state:'detached'});
      await page.waitForTimeout(1700);
      assert.equal(await app.count(), 0);
      await desktop.locator('[data-shortcut="photoshop"]').dblclick();
      await splash.waitFor();
      await click('[data-control="close"]');
      await app.waitFor({state:'detached'});
    }
    assert.deepEqual(errors, []);
    console.log(width, dimensions, 'OK');
    await page.close();
  }
} finally { await browser.close(); }
