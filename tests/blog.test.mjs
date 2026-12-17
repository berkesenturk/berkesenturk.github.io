import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { DIST, read, exists } from './_util.mjs';

const OLD = [
  'blog/2026/02/17/eo-ml-series-overview',
  'blog/2026/02/18/eo-ml-day-01-what-is-a-satellite-image',
  'blog/2026/02/19/eo-ml-day-02-getting-data',
];

test('old URLs exist', () => {
  for (const p of OLD) assert.ok(exists(`${p}/index.html`), p);
  assert.ok(exists('blog/index.html'), 'blog index');
});

test('draft-not-published', () => {
  assert.ok(!exists('blog/2026/03/10'), 'draft built');
  const sitemaps = readdirSync(DIST).filter((f) => /^sitemap.*\.xml$/.test(f));
  for (const f of ['rss.xml', 'blog/index.html', 'index.html', ...sitemaps]) {
    assert.doesNotMatch(read(f), /step-3-finalizing-work|Finalizing the project/, f);
  }
});

test('rss has 3 items', () => {
  assert.equal((read('rss.xml').match(/<item>/g) ?? []).length, 3);
});

test('posts keep their images', () => {
  for (const p of OLD) {
    for (const [, src] of read(`${p}/index.html`).matchAll(/<img[^>]*src="(\/assets\/[^"]+)"/g)) {
      assert.ok(exists(src.slice(1)), `${p}: ${src}`);
    }
  }
});

test('home lists the latest posts', () => {
  const html = read('index.html');
  for (const p of OLD) assert.match(html, new RegExp(`href="/${p}/"`), p);
});

test('old /about/ page redirects home', () => {
  assert.match(read('about/index.html'), /http-equiv="refresh" content="0;url=\/"/);
});
