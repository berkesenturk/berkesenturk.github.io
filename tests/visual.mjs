// Visual QA against a running preview (npm run preview). Not part of `npm test`.
// Usage: PLAYWRIGHT=/path/to/playwright/index.mjs node tests/visual.mjs [outDir]
const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const base = process.env.BASE ?? 'http://localhost:4321';
const out = process.argv[2] ?? 'shots';
const pages = ['/', '/de/', '/blog/', '/blog/2026/02/19/eo-ml-day-02-getting-data/'];
const sizes = [[1440, 900], [360, 740]];
const browser = await chromium.launch();
let failed = false;
for (const scheme of ['light', 'dark']) {
  for (const [w, h] of sizes) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, colorScheme: scheme });
    for (const path of pages) {
      await page.goto(base + path, { waitUntil: 'networkidle' });
      const [sw, iw] = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
      const ok = sw <= iw;
      if (!ok) failed = true;
      const name = `${out}/${scheme}-${w}${path.replace(/\//g, '_') || '_'}.png`;
      await page.screenshot({ path: name, fullPage: false });
      console.log(`${ok ? 'ok  ' : 'FAIL'} no-horizontal-overflow ${scheme} ${w}px ${path} (${sw}/${iw})`);
    }
    await page.close();
  }
}
await browser.close();
process.exit(failed ? 1 : 0);
