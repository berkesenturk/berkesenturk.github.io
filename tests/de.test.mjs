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

const en = () => read('index.html');
const section = (h, id) => h.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</section>`))?.[0] ?? '';
const blurbs = (h) => Object.fromEntries([...h.matchAll(/data-project="([^"]+)"[\s\S]*?class="blurb"[^>]*>([\s\S]*?)<\/p>/g)].map((m) => [m[1], m[2].trim()]));
const englishFree = (h) => visibleText(h.replace(/<(\w+)[^>]*\blang="en"[^>]*>[\s\S]*?<\/\1>/g, ''));

test('every project has German text, same order', () => {
  const e = blurbs(en()), d = blurbs(de());
  assert.equal(Object.keys(e).length, 12);
  assert.deepEqual(Object.keys(d), Object.keys(e));
  for (const k of Object.keys(e)) assert.notEqual(d[k], e[k], k);
});

test('every role and degree has German text', () => {
  for (const id of ['experience', 'education']) {
    const es = section(en(), id), ds = section(de(), id);
    assert.equal((ds.match(/class="when/g) ?? []).length, (es.match(/class="when/g) ?? []).length, id);
    const dText = visibleText(ds);
    for (const m of es.matchAll(/<li[^>]*>([^<]{20,})<\/li>/g)) assert.ok(!dText.includes(m[1].trim()), m[1]);
  }
});

test('German page has no English UI words', () => {
  assert.doesNotMatch(englishFree(de()),
    /\b(Work|Experience|Education|Writing|Get in touch|More projects|Private repository|Download CV|See the work|Currently|Languages|All posts|Present|min read|see Work)\b/);
});

test('German content rules', () => {
  const text = visibleText(de());
  assert.match(text, /Deutsch \(B1/);
  assert.doesNotMatch(text, /Deutsch[^.]{0,20}\bB2\b(?!-Kurs)/);
  assert.match(text, /türkische[nmr]? Mischkonzern/);
  assert.match(text, /aus der Solarbranche/);
  assert.match(text, /1,6/);
  assert.doesNotMatch(text, /Grade 1\.6/);
  assert.match(text, /\bheute\b/);
  assert.match(text, /NIR-Schwellenwert/);
  assert.doesNotMatch(englishFree(section(de(), 'work') + section(de(), 'experience')), /—/);
});

test('German writing section lists English posts, marked as English', () => {
  const w = section(de(), 'writing');
  assert.match(w, /<h3[^>]*lang="en"/);
  assert.match(visibleText(w), /auf Englisch/);
  assert.match(w, /href="\/blog\/\d{4}\/\d{2}\/\d{2}\/[^"]+\/"/);
});
