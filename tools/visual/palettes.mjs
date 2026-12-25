import { chromium } from 'playwright';
import { references } from '../../v1/desktop/apps/photoshop/references.mjs';
import assert from 'node:assert/strict';
const browser = await chromium.launch({channel:'chrome'});
try {
  const page = await browser.newPage({reducedMotion:'reduce'});
  page.setDefaultTimeout(5000);
  await page.goto('http://127.0.0.1:4174/desktop/');
  await page.locator('[data-shortcut="photoshop"]').dblclick();
  await page.locator('[data-control="maximize"]').click();
  const panel = page.locator('.ps-panel');
  for (const [width,height] of [[890,640],[1024,774],[700,560],[1270,954]]) {
    await page.setViewportSize({width,height});
    await page.waitForTimeout(100);
    const info = panel.locator('#ps-notes .ps-module-content');
    const layers = panel.locator('.ps-module-layers');
    assert.equal(await panel.locator('.ps-module:visible').count(),2);
    assert.ok(await panel.evaluate(el => el.clientHeight===el.scrollHeight));
    const rect = await layers.boundingBox();
    for (const [index, item] of references.entries()) {
      await page.locator('[data-ps-document="'+index+'"]').click();
      assert.equal(await info.locator('.ps-notes-title').textContent(),item.title);
      assert.equal(await info.locator('.ps-notes-identification').textContent(),item.identification);
      assert.equal(await info.locator('.ps-notes-copy').textContent(),item.analysis);
      assert.equal(await info.locator('.ps-reference-source').getAttribute('href'),item.source);
      assert.equal(await info.evaluate(el => el.scrollTop),0);
      if (width===1024 && index===3) await panel.screenshot({path:'reports/palettes.png'});
      await info.hover();
      await page.mouse.wheel(0,230);
      await page.waitForFunction(()=>document.querySelector('#ps-notes .ps-module-content').scrollTop > 0);
      assert.deepEqual(await layers.boundingBox(),rect);
    }
    console.log(width,height,'5 fiches et calques fixes');
  }
} finally { await browser.close(); }
