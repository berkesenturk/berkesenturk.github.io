import { test } from 'node:test';
import assert from 'node:assert/strict';
import { read, exists, visibleText } from './_util.mjs';

const de = () => read('de/index.html');
const texts = (html, re) => [...html.matchAll(re)].map((m) => visibleText(m[1]).trim()).filter(Boolean);

test('German homepage exists with lang="de"', () => {
  assert.ok(exists('de/index.html'));
  assert.match(de(), /<html[^>]*lang="de"/);
});

test('German section headings', () => {
  assert.deepEqual(texts(de(), /<h2[^>]*>([\s\S]*?)<\/h2>/g),
    ['Werkzeuge, mit denen ich arbeite', 'Projekte', 'Erfahrung', 'Ausbildung', 'Artikel', 'Kontakt']);
});

test('German nav, buttons and labels', () => {
  const h = de();
  assert.deepEqual(texts(h.match(/<nav[\s\S]*?<\/nav>/)[0], /<li[^>]*><a[^>]*>([^<]+)<\/a><\/li>/g),
    ['Projekte', 'Erfahrung', 'Artikel', 'Kontakt']);
  const text = visibleText(h);
  for (const s of ['Projekte ansehen', 'Lebenslauf herunterladen (PDF)', 'Weitere Projekte', 'Privates Repository',
    'Zum Inhalt springen', 'Alle Artikel', 'Aktuell', 'Sprachen', 'Keine Cookies, kein Tracking']) {
    assert.ok(text.includes(s), s);
  }
});

test('German nav anchors stay on the German page', () => {
  const hrefs = [...de().match(/<nav[\s\S]*?<\/nav>/)[0].matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  for (const h of hrefs.filter((h) => h.includes('#'))) assert.match(h, /^\/de\/#/, h);
  assert.ok(hrefs.includes('/blog/'));
});

test('German theme toggle labels', () => {
  assert.match(de(), /data-label-dark="Zu dunklem Design wechseln"/);
  assert.match(de(), /data-label-light="Zu hellem Design wechseln"/);
});
