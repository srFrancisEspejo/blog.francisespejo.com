import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch();
try {
  for (const width of [320, 390, 768, 1024, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const base = process.argv[2] || 'http://localhost:4000';
    for (const path of ['/', '/categorias/', '/etiquetas/', '/archivo/', '/sobre-mi/']) {
      await page.goto(base + path);
      await page.evaluate(() => document.fonts.ready);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path);
    }
    await page.click('#search');
    await page.fill('#query', 'mascara');
    await page.locator('#results a:visible').first().click();
    await page.waitForSelector('#toc a');
    assert(await page.locator('pre.notranslate').count() > 0);
    await page.locator('.copy').first().click();
    await page.click('#activate');
    assert(await page.isVisible('#notice'));
    assert.deepEqual(errors, []);
    console.log(width, 'OK');
    await page.close();
  }
} finally {
  await browser.close();
}
