import { test } from 'node:test';
import assert from 'node:assert/strict';
import { read, exists } from './_util.mjs';

test('has sections', () => {
  const html = read('index.html');
  for (const id of ['work', 'experience', 'education', 'writing', 'contact']) {
    assert.match(html, new RegExp(`id="${id}"`), id);
  }
});

test('hero has no availability line (removed at the user request)', () => {
  const hero = read('index.html').match(/<section[^>]*class="[^"]*hero[\s\S]*?<\/section>/)?.[0] ?? '';
  assert.ok(hero, 'hero section not found');
  assert.doesNotMatch(hero, /Open to software|Happy to relocate|class="[^"]*status/);
});

test('contact section still states availability', () => {
  const contact = read('index.html').match(/<section[^>]*id="contact"[\s\S]*?<\/section>/)?.[0] ?? '';
  assert.match(contact, /Open to software, ML and data engineering roles/);
});

test('CV link points to a shipped file', () => {
  assert.match(read('index.html'), /href="\/cv\/Berke_Senturk_CV\.pdf"/);
  assert.ok(exists('cv/Berke_Senturk_CV.pdf'));
});

test('all images have non-empty alt', () => {
  const imgs = read('index.html').match(/<img[^>]*>/g) ?? [];
  assert.ok(imgs.length > 0, 'expected images on the home page');
  for (const tag of imgs) assert.match(tag, /alt="[^"]+"/, tag);
});

test('private projects say so', () => {
  const html = read('index.html');
  const blocks = html.match(/<(li|article)[^>]*data-private="true"[\s\S]*?<\/\1>/g) ?? [];
  assert.ok(blocks.length >= 3, `expected the private projects, got ${blocks.length}`);
  for (const b of blocks) assert.match(b, /Private repository/);
});

test('project links sit in the title row, above the description', () => {
  const html = read('index.html');
  const blocks = html.match(/<(li|article)[^>]*data-project="[^"]+"[\s\S]*?<\/\1>/g) ?? [];
  assert.ok(blocks.length >= 12, `expected all projects, got ${blocks.length}`);
  for (const b of blocks) {
    if (!/class="[^"]*links/.test(b)) continue; // projects with no link and no private note
    const row = b.match(/<div[^>]*class="[^"]*title-row[\s\S]*?<\/div>/)?.[0] ?? '';
    assert.match(row, /<h3/, `title row missing in ${b.slice(0, 80)}`);
    assert.match(row, /class="[^"]*links/, `links not next to title in ${b.slice(0, 80)}`);
    assert.ok(b.indexOf('class="links') < b.indexOf('class="blurb'), 'links must come before the description');
  }
});
