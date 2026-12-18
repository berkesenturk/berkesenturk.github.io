// Renders the social preview images: node scripts/og/render.mjs [og|og-de ...]
// Needs Playwright; set PLAYWRIGHT to its index.mjs, as for tests/visual.mjs.
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const names = process.argv.slice(2).length ? process.argv.slice(2) : ['og', 'og-de'];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const n of names) {
  await page.goto(pathToFileURL(join(here, `${n}.html`)).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(here, '..', '..', 'public', `${n}.png`) });
  console.log(`public/${n}.png`);
}
await browser.close();
