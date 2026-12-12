import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const output = path.resolve('screenshots/reference');
fs.mkdirSync(output, { recursive: true });
const viewports = [['desktop-1920x1080',1920,1080],['desktop-1440x900',1440,900],['laptop-1280x800',1280,800],['tablet-1024x1366',1024,1366],['tablet-768x1024',768,1024],['mobile-430x932',430,932],['mobile-390x844',390,844],['mobile-375x812',375,812],['mobile-320x568',320,568]];
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage();
for (const [name,width,height] of viewports) {
  await page.setViewportSize({ width, height });
  await page.goto('https://www.acquisition.com/workshop-5-proof?lp_var=4080-v1-w5pf', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(output, `${name}.png`), fullPage: true });
}
console.log(output);
await browser.close();
