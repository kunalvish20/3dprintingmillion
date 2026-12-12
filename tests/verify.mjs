import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const base = process.env.BASE_URL || 'http://127.0.0.1:3100';
const browser = await chromium.launch({headless:true, ...(process.env.CHROME_EXECUTABLE ? {executablePath:process.env.CHROME_EXECUTABLE} : {})});
try {
  const page = await browser.newPage({reducedMotion:'reduce'});
  const errors=[]; page.on('pageerror', error=>errors.push(error.message));
  await page.goto(base, {waitUntil:'domcontentloaded'});
  assert.match(await page.locator('h1').innerText(), /3D Printing Business/);
  for (const [selector,count] of [['#opportunities article',4],['#pillars article',5],['#why-now article',4],['#masterclass .sw5-benefits article',6],['#not-for article',4],['#bonuses article',5]]) assert.equal(await page.locator(selector).count(),count,selector);
  for (const width of [320,375,390,600,768,1024,1440,1920]) {
    await page.setViewportSize({width,height:900});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`overflow at ${width}`);
  }
  await page.setViewportSize({width:390,height:844});
  await page.locator('.sw5-mobile-cta a').click();
  assert.equal(new URL(page.url()).hash,'#pricing');
  await page.locator('#founder-story button').click();
  assert.ok(await page.locator('dialog').isVisible());
  await page.keyboard.press('Escape');
  assert.ok(!(await page.locator('dialog').isVisible()));
  await page.locator('.sw5-faq summary').first().click();
  assert.equal(await page.locator('.sw5-faq details[open]').count(),1);
  for (const endpoint of ['/sitemap.xml','/sitemap.txt','/robots.txt','/llms.txt']) assert.equal((await page.request.get(base+endpoint)).status(),200,endpoint);
  assert.match(await (await page.request.get(base+'/sitemap.txt')).text(),/\/future-prod/);
  await page.goto(base+'/workshop'); assert.equal(new URL(page.url()).pathname,'/');
  await page.goto(base+'/future-prod'); assert.match(await page.locator('h1').innerText(),/Turn Your Ideas Into Reality/);
  await page.locator('.hp-tabs button').nth(1).click(); assert.match(await page.locator('.hp-stage h3').innerText(),/Design and Model/);
  assert.deepEqual(errors,[]); console.log('Workshop, route, FAQ, modal, sitemap and responsive checks passed.');
} finally { await browser.close(); }
