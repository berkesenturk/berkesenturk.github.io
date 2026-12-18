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

const tag = (h, re) => h.match(re)?.[0] ?? '';
const SITE = 'https://berkesenturk.github.io';
const LANG_A = /<a[^>]*class="lang[^"]*"[^>]*>[^<]*<\/a>/;

test('homepages declare each other as translations', () => {
  for (const p of ['index.html', 'de/index.html']) {
    const h = read(p);
    assert.match(h, new RegExp(`<link rel="alternate" hreflang="en" href="${SITE}/">`), p);
    assert.match(h, new RegExp(`<link rel="alternate" hreflang="de" href="${SITE}/de/">`), p);
    assert.match(h, new RegExp(`<link rel="alternate" hreflang="x-default" href="${SITE}/">`), p);
  }
});

test('language switch links the counterpart page', () => {
  const enA = tag(read('index.html'), LANG_A);
  assert.match(enA, /href="\/de\/"/); assert.match(enA, /hreflang="de"/); assert.match(enA, />DE</);
  const deA = tag(de(), LANG_A);
  assert.match(deA, /href="\/"/); assert.match(deA, /hreflang="en"/); assert.match(deA, />EN</);
});

test('blog pages stay English, without hreflang, switch to /de/', () => {
  for (const p of ['blog/index.html', 'blog/2026/02/19/eo-ml-day-02-getting-data/index.html']) {
    const h = read(p);
    assert.match(h, /<html[^>]*lang="en"/, p);
    assert.doesNotMatch(h, /<link rel="alternate" hreflang=/, p);
    assert.match(tag(h, LANG_A), /href="\/de\/"/, p);
  }
});

test('German page has its own social preview', () => {
  assert.match(de(), new RegExp(`<meta property="og:image" content="${SITE}/og-de\\.png">`));
  assert.match(de(), /<meta property="og:locale" content="de_DE">/);
  assert.match(read('index.html'), /<meta property="og:locale" content="en_GB">/);
  assert.ok(exists('og-de.png'));
});

test('sitemap lists /de/ with alternates and no German blog', () => {
  const xml = read('sitemap-0.xml');
  assert.match(xml, new RegExp(`<loc>${SITE}/de/</loc>`));
  assert.match(xml, /hreflang="de"/);
  assert.doesNotMatch(xml, /\/de\/blog/);
});

test('German page offers the German CV', () => {
  const links = [...de().matchAll(/href="(\/cv\/[^"]+)"/g)].map((m) => m[1]);
  assert.ok(links.length >= 2);
  for (const l of links) assert.equal(l, '/cv/Berke_Senturk_Lebenslauf.pdf');
  assert.ok(exists('cv/Berke_Senturk_Lebenslauf.pdf'));
  assert.ok([...read('index.html').matchAll(/href="(\/cv\/[^"]+)"/g)].every((m) => m[1] === '/cv/Berke_Senturk_CV.pdf'));
});

test('language switch name contains its visible text (WCAG 2.5.3)', () => {
  for (const [p, code] of [['index.html', 'DE'], ['de/index.html', 'EN']]) {
    const a = tag(read(p), LANG_A);
    const name = a.match(/aria-label="([^"]*)"/)?.[1] ?? '';
    assert.ok(name.startsWith(code), `${p}: "${name}" should start with ${code}`);
  }
});
