import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { read, walk, htmlFiles } from './_util.mjs';

test('html has lang="en" and a title containing "Berke Şentürk"', () => {
  const html = read('index.html');
  assert.match(html, /<html[^>]*lang="en"/);
  assert.match(html, /<title>[^<]*Berke Şentürk[^<]*<\/title>/);
});

test('inline theme script appears before the first stylesheet', () => {
  const html = read('index.html');
  const script = html.indexOf('data-theme');
  const css = html.search(/<link[^>]*rel="stylesheet"|<style/);
  assert.ok(script > -1, 'theme script missing');
  assert.ok(css === -1 || script < css, 'theme script must run before CSS');
});

test('theme toggle is hidden without JS', () => {
  assert.match(read('index.html'), /<button[^>]*id="theme-toggle"[^>]*hidden/);
});

test('no third-party font or script hosts', () => {
  for (const f of htmlFiles()) {
    assert.doesNotMatch(readFileSync(f, 'utf8'), /googleapis|gstatic|googletagmanager|cdn\.jsdelivr|unpkg/, f);
  }
});

test('latin-ext font subset is shipped', () => {
  assert.ok(walk().some((f) => /latin-ext.*\.woff2$/.test(f)), 'no latin-ext woff2 in dist');
});

test('og image meta points to a shipped image', () => {
  assert.match(read('index.html'), /<meta property="og:image" content="https:\/\/berkesenturk\.github\.io\/og\.png">/);
  assert.ok(walk().some((f) => f.endsWith('/dist/og.png')), 'dist/og.png missing');
});

test('robots references the sitemap', () => {
  assert.match(read('robots.txt'), /Sitemap: https:\/\/berkesenturk\.github\.io\/sitemap-index\.xml/);
});

test('favicon is shipped', () => {
  assert.ok(walk().some((f) => f.endsWith('/dist/favicon.svg')));
});
