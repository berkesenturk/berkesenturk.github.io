import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { read, walk, visibleText } from './_util.mjs';

const pages = () =>
  walk().filter((f) => /\.(html|xml)$/.test(f)).map((f) => [f, readFileSync(f, 'utf8')]);

test('no banned names or private data', () => {
  for (const [f, s] of pages()) assert.doesNotMatch(s, /vaener|\+49 ?178|1350864/i, f);
});

test('no links to private repos', () => {
  for (const [f, s] of pages()) {
    assert.doesNotMatch(s, /href="[^"]*(pv-thermal-inspect|vaener_portal|hackathon-ames-foundation|pv-defect-api-db)/, f);
  }
});

test('anonymised clients present', () => {
  const html = read('index.html');
  assert.match(html, /a large Turkish conglomerate/);
  assert.match(html, /a solar energy client/);
});

test('German level is B1', () => {
  const text = visibleText(read('index.html'));
  assert.match(text, /German (\()?B1/);
  assert.doesNotMatch(text, /German[^.]{0,20}\bB2\b(?! course)/);
});

test('no em dashes in page copy', () => {
  // The writing section quotes the user's own post titles verbatim; only our copy is checked.
  const html = read('index.html').replace(/<section[^>]*id="writing"[\s\S]*?<\/section>/, '');
  assert.doesNotMatch(visibleText(html), /—/);
});

test('featured order', () => {
  const ids = [...read('index.html').matchAll(/data-project="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids.slice(0, 3), ['gofrret', 'satellite-etl', 'fraunhofer-thesis']);
});

test('project wording stays within cv.md', () => {
  const text = visibleText(read('index.html'));
  // cv.md: "a unique count per clip" (no species claim); "an examined NIR threshold"
  assert.doesNotMatch(text, /animal counts/);
  assert.match(text, /examined NIR threshold/);
});
