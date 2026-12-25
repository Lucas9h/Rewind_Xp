// Dimensions de la fenêtre XP, hors barre des tâches.
export async function capture({browser, baseURL, output, width = 1024, height = 738}) {
  const page = await browser.newPage({
    viewport: {width, height: height + 36}, deviceScaleFactor: 1,
    reducedMotion: 'reduce', locale: 'fr-FR', colorScheme: 'light'
  });
  try {
    page.setDefaultTimeout(15000);
    await page.addInitScript(() => {
      if (window === window.top) {
        sessionStorage.setItem('rewind-v1-session', JSON.stringify({
          screen: 'desktop', profile: 'Invité', activeApp: 'photoshop'
        }));
        localStorage.setItem('rewind-v1-crt-mode', 'light');
      }
    });
    await page.goto(baseURL);
    await page.addStyleTag({content: '#crt-overlay {display:none!important}'});
    const desktop = page.frameLocator('#desktop-frame');
    const win = desktop.locator('[data-window="photoshop"]');
    await win.locator('[data-control="maximize"]').click();
    await page.mouse.move(0, height + 1);
    await desktop.locator('.maximized .ps-paper canvas:not([width="1"])').waitFor();
    const geometry = await win.evaluate(async root => {
      await document.fonts.ready;
      await Promise.all([...root.querySelectorAll('img')].filter(el => el.clientWidth).map(el => el.decode()));
      const bounds = root.getBoundingClientRect();
      const zones = {};
      for (const selector of ['.xp-titlebar', '.ps-toolbar', '.ps-options', '.ps-tools',
        '.ps-documents', '.ps-stage', '.ps-panel', '.ps-status']) {
        const node = root.querySelector(selector);
        if (!node) continue;
        const rect = node.getBoundingClientRect();
        const css = getComputedStyle(node);
        zones[selector] = {x: rect.x - bounds.x, y: rect.y - bounds.y,
          width: rect.width, height: rect.height, font: css.font, color: css.color,
          background: css.backgroundColor};
      }
      return {width: bounds.width, height: bounds.height, zones};
    });
    if (geometry.width !== width || geometry.height !== height) {
      throw new Error(`Fenêtre obtenue : ${geometry.width} × ${geometry.height}, attendu : ${width} × ${height}.`);
    }
    await win.screenshot({path: output, animations: 'disabled', scale: 'css'});
    return geometry;
  } finally {
    await page.close();
  }
}
