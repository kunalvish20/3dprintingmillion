import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium, firefox, webkit } from 'playwright';

const base = process.env.BASE_URL ?? 'http://127.0.0.1:3115';
const folder = 'screenshots/phase04';
await mkdir(folder, { recursive: true });
const results = [];

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  let browser;
  try {
    browser = await engine.launch(name === 'chromium' ? { channel: 'chrome' } : {});
    for (const [width, height] of [[1619, 934], [768, 1024], [390, 844]]) {
      const page = await browser.newPage({ viewport: { width, height } });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(base);
      const nativeTimeline = await page.evaluate(() => CSS.supports('animation-timeline: view()'));
      assert.equal(await page.locator('.is-floating').count(), 0);
      await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'instant' }));
      await page.locator('.is-floating').waitFor();
      await page.locator('.hp-showcase').scrollIntoViewIfNeeded();
      if (!nativeTimeline) await page.locator('.hp-showcase.hp-motion-fallback').waitFor();
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await page.locator('.is-floating').waitFor({ state: 'detached' });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      assert.equal(await page.locator('.hp-showcase').evaluate(el => getComputedStyle(el).animationName), 'none');

      const link = page.locator('.hp-hero-copy a[href="/workshop"]');
      await link.click();
      await page.waitForURL('**/workshop');
      const destinations = await page.locator('a.cta').evaluateAll(links => links.map(item => item.getAttribute('href')));
      assert.ok(destinations.length && destinations.every(destination => destination === '#enrolment-pending'));
      await page.reload();
      await page.locator('.faq summary').first().click();
      assert.equal(await page.locator('.faq details[open]').count(), 1);
      await page.screenshot({ path: `${folder}/${name}-workshop-${width}.png`, fullPage: true });
      await page.goBack();
      await page.locator('.hp-hero').waitFor();
      await page.goForward();
      await page.locator('.announcement').waitFor();
      assert.deepEqual(errors, []);
      results.push({ name, width, height, nativeTimeline, status: 'passed' });
      await page.close();
    }
  } catch (error) {
    results.push({ name, status: 'failed', error: error.message });
  } finally {
    await browser?.close();
  }
}

await writeFile(`${folder}/browser-results.json`, JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
if (results.some(result => result.status === 'failed')) process.exitCode = 1;
