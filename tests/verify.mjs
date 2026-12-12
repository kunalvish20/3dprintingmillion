import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const base = process.env.BASE_URL || 'http://localhost:3100';
const browser = await chromium.launch({headless:true, ...(process.env.CHROME_EXECUTABLE ? {executablePath:process.env.CHROME_EXECUTABLE} : {})});
try {
  const page = await browser.newPage({reducedMotion:'reduce'});
  const errors=[]; page.on('pageerror', error=>errors.push(error.message));
  await page.route('https://cdn.deftform.com/embed.js', route => route.fulfill({
    contentType: 'application/javascript',
    body: `window.initDeftform = index => {
      const frame = document.createElement('iframe');
      frame.srcdoc = '<label>Name <input /></label>';
      document.getElementsByClassName('deftform')[index].appendChild(frame);
    };`,
  }));
  await page.goto(base, {waitUntil:'domcontentloaded'});
  assert.match(await page.locator('h1').innerText(), /3D Printing Business/);
  assert.equal(await page.locator('.sw5-platform-link').count(),0,'course homepage platform link removed');
  const productImage = page.locator('img[src*="device-products-bb4ace55.webp"]').first();
  assert.ok(await productImage.count(), 'updated product image is rendered');
  assert.equal((await page.request.get(base + (await productImage.getAttribute('src')))).status(), 200, 'updated optimized product image loads');
  for (const [selector,count] of [['#opportunities article',4],['#pillars article',5],['#why-now article',4],['#masterclass .sw5-benefits article',6],['#not-for article',4],['#bonuses article',5]]) assert.equal(await page.locator(selector).count(),count,selector);
  for (const width of [320,375,390,600,768,1024,1440,1920]) {
    await page.setViewportSize({width,height:900});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`overflow at ${width}`);
  }
  await page.setViewportSize({width:390,height:844});
  assert.equal(await page.locator('.mobile-enroll-bar.is-visible').count(),0,'no duplicate CTA before scrolling');
  await page.locator('.sw5-hero-action button').click();
  await page.getByRole('dialog', {name:/masterclass enrolment form/i}).waitFor({state:'visible'});
  assert.ok(await page.getByRole('dialog', {name:/masterclass enrolment form/i}).isVisible());
  const embed = page.locator('.enroll-dialog iframe[title="Masterclass enquiry form"]');
  await embed.waitFor({state:'visible'});
  assert.equal(await embed.count(), 1);
  assert.equal(await page.locator('.enroll-dialog form').count(), 0, 'no separate checkout form in popup');
  assert.doesNotMatch(await page.locator('.enroll-dialog').innerText(), /Razorpay/);
  await page.setViewportSize({width:320,height:844});
  assert.ok(await page.locator('.enroll-dialog').evaluate((element) => element.getBoundingClientRect().width <= innerWidth - 12),'popup fits a narrow phone');
  await page.setViewportSize({width:390,height:844});
  assert.equal(await page.locator('.sw5-offer-price').count(),0);
  assert.equal(await page.locator('a[href="#pricing"]').count(),0);
  await page.keyboard.press('Escape');
  await embed.waitFor({state:'detached'});
  assert.ok(await page.locator('.sw5-hero-action button').evaluate(button => document.activeElement === button), 'focus returns to the CTA');
  await page.locator('#opportunities').evaluate((element) => element.scrollIntoView({block:'start'}));
  await page.locator('.mobile-enroll-bar.is-visible').waitFor({state:'visible'});
  assert.ok(await page.locator('.mobile-enroll-bar.is-visible').isVisible(),'sticky enrollment action after hero');
  await page.locator('.mobile-enroll-bar button').click();
  await page.getByRole('dialog', {name:/masterclass enrolment form/i}).waitFor({state:'visible'});
  assert.ok(await page.getByRole('dialog', {name:/masterclass enrolment form/i}).isVisible());
  await page.getByRole('button', {name:'Close enrolment form'}).click();
  await page.locator('#founder-story button').click();
  assert.ok(await page.locator('dialog').isVisible());
  await page.keyboard.press('Escape');
  assert.ok(!(await page.locator('dialog').isVisible()));
  await page.locator('.sw5-faq summary').first().click();
  assert.equal(await page.locator('.sw5-faq details[open]').count(),1);
  for (const endpoint of ['/sitemap.xml','/sitemap.txt','/robots.txt','/llms.txt']) assert.equal((await page.request.get(base+endpoint)).status(),200,endpoint);
  assert.match(await (await page.request.get(base+'/sitemap.txt')).text(),/\/future-prod/);
  const sitemapText = await (await page.request.get(base+'/sitemap.txt')).text();
  for (const path of ['/privacy-policy','/terms-and-conditions','/refund-policy','/contact']) {
    assert.ok(sitemapText.includes(path), `missing sitemap entry: ${path}`);
    await page.goto(base+path, {waitUntil:'domcontentloaded'});
    assert.equal((await page.locator('h1').count()), 1, path);
    assert.ok((await page.locator('main').innerText()).includes('3dprintingmillinaire@gmail.com'), path);
    assert.equal(await page.locator('.legal-links a').count(), 4, path);
  }
  await page.goto(base+'/workshop'); assert.equal(new URL(page.url()).pathname,'/');
  await page.goto(base+'/future-prod',{waitUntil:'networkidle'}); assert.match(await page.locator('h1').innerText(),/Turn Your Ideas Into Reality/);
  for (const width of [320,375,390,600,768,1024]) {
    await page.setViewportSize({width,height:844});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`platform overflow at ${width}`);
  }
  await page.setViewportSize({width:390,height:844});
  await page.locator('.hp-hero .hp-btn:not(.outline)').click();
  await page.getByRole('dialog', {name:/masterclass enrolment form/i}).waitFor({state:'visible'});
  assert.ok(await page.getByRole('dialog', {name:/masterclass enrolment form/i}).isVisible());
  await page.getByRole('button', {name:'Close enrolment form'}).click();
  await page.locator('.hp-hero .hp-btn.outline').click();
  assert.equal(new URL(page.url()).pathname,'/future-prod','Explore Programs stays on the overview');
  assert.ok(await page.locator('#journey').evaluate((element) => element.getBoundingClientRect().top < innerHeight));
  await page.locator('.hp-tabs button').nth(1).click(); assert.match(await page.locator('.hp-stage h3').innerText(),/Design and Model/);
  for (const path of ['/programs/learning-journey','/programs/design-cad','/programs/print-create','/programs/who-its-for','/resources/tools-technology','/resources/material-guide','/resources/learning-studio','/resources/creator-stories']) {
    await page.goto(base+path,{waitUntil:'networkidle'});
    for (const width of [320,390,768]) {
      await page.setViewportSize({width,height:844});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`overflow at ${path} ${width}`);
    }
    await page.setViewportSize({width:390,height:844});
    await page.locator('.hp-subhero-copy .hp-btn:not(.outline)').click();
    assert.equal(new URL(page.url()).pathname,path,`enrollment stayed on ${path}`);
    await page.getByRole('dialog', {name:/masterclass enrolment form/i}).waitFor({state:'visible'});
    assert.ok(await page.getByRole('dialog', {name:/masterclass enrolment form/i}).isVisible(),`direct popup at ${path}`);
    await page.getByRole('button', {name:'Close enrolment form'}).click();
  }
  await page.goto(base+'/payment');
  assert.equal(await page.getByRole('button',{name:'Check payment status'}).count(),0,'recovery action stays hidden before a payment attempt');
  await page.goto(base+'/payment'); assert.doesNotMatch(await page.locator('main').innerText(),/₹|Total payable|Pay ₹/);
  await page.goto(base+'/thank-you?preview=1'); assert.doesNotMatch(await page.locator('main').innerText(),/₹|AMOUNT PAID|EXAMPLE AMOUNT/);
  assert.deepEqual(errors,[]); console.log('Workshop, route, FAQ, modal, sitemap and responsive checks passed.');
} finally { await browser.close(); }
