# German Version Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Serve a full German homepage at `/de/` next to the English one, with a language switch, hreflang, a German CV PDF and a German social preview image, while the blog stays English.

**Architecture:** Astro's built-in i18n config (`en` default, unprefixed; `de` under `/de/`). UI strings live in a typed dictionary (`src/i18n/ui.ts`). German content lives in `src/data/de/` as overrides keyed to the English records and is merged by `get*(lang)` helpers, so tags, links, images and order always come from the English data. The homepage body moves into `Home.astro`, which takes `lang` and is rendered by `src/pages/index.astro` and `src/pages/de/index.astro`.

**Tech Stack:** Astro 7.4.0, TypeScript, @astrojs/sitemap (i18n option), node:test against `dist/`, Playwright (visual QA, OG render), pdflatex (TLCresume CV).

**Spec:** `docs/superpowers/specs/2026-12-17-german-version-design.md`

## Global Constraints

- Astro stays at 7.4.0; no new runtime dependencies; the site works without JavaScript.
- English URLs and the old Jekyll post URLs do not change. `/de/blog/` is not created.
- German copy rewords the English site and `career-ops/cv.md`; it never adds a claim.
- German level is written "Deutsch (B1, B2-Kurs läuft)" in the education lede and "Deutsch (B1)" in the meta row.
- Never "Vaener": say "ein Kunde aus der Solarbranche" (inflect as grammar needs). Never Doktar's client: say "ein großer türkischer Mischkonzern" (inflect as needed).
- No phone number anywhere, including the German CV.
- No em dashes in German copy.
- Formal "Sie" in every German sentence that addresses the reader.
- English technical terms stay English where German engineers use them (Backend, Pipeline, Machine Learning, Microservices, Multi-Tenant, Data Engineering). Stack tags and the link label "Code" never change.
- German formats: decimal comma ("1,6", "1,0", "1,7"), German month abbreviations, "heute" for Present, "Kassel, Deutschland".
- Nothing is pushed. Berke reviews the German copy first; the merge and push wait for his go.

## Review Focus

1. Longer German labels overflow at 360 px (hero buttons, nav plus the new switch). → Task 5 adds `/de/` to `tests/visual.mjs` overflow checks.
2. The theme toggle's accessible label is set by an inline script and stays English on `/de/`. → Task 1 test: the German toggle carries German `data-label-*` attributes.
3. German nav anchors point at the English page (`/#work`). → Task 1 test: every German nav anchor starts with `/de/#`, except the blog link.
4. The sitemap i18n option invents `/de/blog/...` alternates for English-only pages. → Task 3 test: the sitemap never mentions `/de/blog`.
5. Blog pages render German or broken chrome after the `lang` refactor (dates, labels, switch). → Task 3 test: blog pages keep `lang="en"`, carry no hreflang, and their switch goes to `/de/`.

---

### Task 0: Workspace

- [ ] **Step 1:** `git -C /home/plato/berkesenturk.github.io worktree add ../berkesenturk.github.io-de -b german-version`, then `cd` there and `npm ci`.
- [ ] **Step 2:** Commit the spec and this plan on the branch: `git add docs/superpowers && git commit -m "docs: German version spec and plan"`.
- [ ] **Step 3:** Baseline: `npm run build && npm test`. Expected: 28 pass, 0 fail.

### Task 1: i18n foundation and German UI chrome

**Files:**
- Modify: `astro.config.mjs`, `src/layouts/Base.astro`, `src/layouts/Post.astro`, `src/pages/index.astro`, `src/pages/blog/index.astro`, every component in `src/components/` that prints UI text
- Create: `src/i18n/ui.ts`, `src/components/Home.astro`, `src/pages/de/index.astro`
- Test: `tests/de.test.mjs`

**Interfaces:**
- Produces: `type Lang = 'en' | 'de'`; `ui` dictionary; `t(lang: Lang, key: UiKey): string`; `homePath(lang: Lang): '/' | '/de/'`; `localizeDate(lang: Lang, s: string): string` (maps "Sep 2026" → "Sept. 2026", "Present" → "heute", year-only strings unchanged; identity for `en`); every text-printing component takes `lang: Lang` (default `'en'`); `Base` takes `lang?: Lang` (default `'en'`).

- [ ] **Step 1: Write the failing tests** in `tests/de.test.mjs`:

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { read, exists, visibleText } from './_util.mjs';

export const de = () => read('de/index.html');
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
  assert.deepEqual(texts(h.match(/<nav[\s\S]*?<\/nav>/)[0], /<li><a[^>]*>([^<]+)<\/a><\/li>/g),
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
```

- [ ] **Step 2:** `npm run build && npm test`. Expected: the 5 new tests FAIL (no `de/index.html`); the 28 old ones pass.
- [ ] **Step 3: Implement.**
  - `astro.config.mjs`: add `i18n: { defaultLocale: 'en', locales: ['en', 'de'], routing: { prefixDefaultLocale: false } }`.
  - `src/i18n/ui.ts`: the dictionary, with an `en` entry holding today's exact English strings (so the English page does not change) and a `de` entry. German values the tests pin: the headings, nav labels and labels above, plus `contact.lead` suffix "Schreiben Sie mir gern direkt eine E-Mail.", `theme.toDark`/`theme.toLight` as above, `time.to` " bis ", `post.minRead` "Min. Lesezeit", `writing.inEnglish` "auf Englisch", `writing.none` "Noch keine Artikel.", `education.languagesPrefix` "Sprachen: ", `hero.portraitAlt` "Porträt von Berke Şentürk", page title "Berke Şentürk: Software-, ML- und Data Engineer" and a German description. Type the `de` entry as `Record<UiKey, string>` so a missing key fails `astro check`.
  - Move the body of `src/pages/index.astro` into `src/components/Home.astro` (`lang: Lang` prop). `src/pages/index.astro` and `src/pages/de/index.astro` each render `<Home lang=… />` inside `<Base lang=… path=…>`.
  - `Base.astro`: `<html lang={lang}>`, skip-link text from `t`, passes `lang` to `Nav` and `Footer`.
  - Components take `lang` and read every UI string through `t`. `Nav` builds anchors from `homePath(lang)` (`/de/#work`); its blog link is always `/blog/`. `ThemeToggle` writes `data-label-dark`/`data-label-light` on the button, and the inline script reads them instead of its hard-coded English. `TimelineRow` runs `start`/`end` through `localizeDate`. `PostCard` formats dates with `de-DE` on German.
  - Data stays English in this task.
- [ ] **Step 4:** `npm run build && npm test && npx astro check`. Expected: 33 pass, 0 fail; check 0 errors. Compare `dist/index.html` with the Task 0 build: the visible text is unchanged (`diff <(node -e "...visibleText...")` on both).
- [ ] **Step 5:** `git add -A && git commit -m "feat: i18n foundation and German UI chrome at /de/"`

### Task 2: German content

**Files:**
- Create: `src/data/de/projects.ts`, `src/data/de/experience.ts`, `src/data/de/education.ts`, `src/data/de/skills.ts`, `src/data/de/profile.ts`, `src/data/localized.ts`
- Modify: `src/components/Home.astro`, `Hero.astro`, `MetaRow.astro`, `StackStrip.astro`, `Contact.astro`, `PostCard.astro` (use the helpers)
- Test: `tests/de.test.mjs`

**Interfaces:**
- Consumes: `Lang`, `t`, `localizeDate` from Task 1.
- Produces, in `src/data/localized.ts`: `getProjects(lang): Project[]`, `getExperience(lang): Role[]`, `getEducation(lang): Degree[]`, `getSkills(lang): SkillGroup[]`, `getProfile(lang)` (same shape as `profile`). German override types: `ProjectDe = { blurb: string; title?; bullets?; status?; year?; imageAlt?; figureLabel? }` keyed by slug; `RoleDe = { title: string; bullets: string[]; place: string; org? }` keyed by English `org`; `DegreeDe = { notes: string[]; place: string; grade: string; degree?; school? }` keyed by English `school`; skills keyed by English label. A missing key throws at build time with the record's key in the message.

- [ ] **Step 1: Write the failing tests** (append to `tests/de.test.mjs`):

```js
const en = () => read('index.html');
const section = (h, id) => h.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</section>`))?.[0] ?? '';
const blurbs = (h) => Object.fromEntries([...h.matchAll(/data-project="([^"]+)"[\s\S]*?class="blurb">([\s\S]*?)<\/p>/g)].map((m) => [m[1], m[2].trim()]));
const englishFree = (h) => visibleText(h.replace(/<(\w+)[^>]*\blang="en"[^>]*>[\s\S]*?<\/\1>/g, ''));

test('every project has German text, same order', () => {
  const e = blurbs(en()), d = blurbs(de());
  assert.deepEqual(Object.keys(d), Object.keys(e));
  for (const k of Object.keys(e)) assert.notEqual(d[k], e[k], k);
});

test('every role and degree has German text', () => {
  for (const id of ['experience', 'education']) {
    const es = section(en(), id), ds = section(de(), id);
    assert.equal((ds.match(/class="when/g) ?? []).length, (es.match(/class="when/g) ?? []).length, id);
    const dText = visibleText(ds);
    for (const m of es.matchAll(/<li>([^<]{20,})<\/li>/g)) assert.ok(!dText.includes(m[1].trim()), m[1]);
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
```

- [ ] **Step 2:** `npm run build && npm test`. Expected: the 5 new tests FAIL (blurbs identical, English words present); everything else passes.
- [ ] **Step 3: Implement.** Write the German overrides for all 12 projects, 7 roles, 2 degrees, 5 skill groups and the profile, following Global Constraints. Values the tests or spec pin: profile `location` "Kassel, Deutschland", `cvPath` stays English until Task 4, languages "Englisch (fließend)", "Deutsch (B1, B2-Kurs läuft)", "Türkisch (Muttersprache)", "Spanisch (Grundkenntnisse für Gespräche)"; meta-row languages "Englisch, Deutsch (B1), Türkisch"; degree grade "Note 1,6"; ITU note and Gofrret bullet say "(siehe Projekte)". Official names may stay as they are (`M.Sc. Remote Sensing and Geoinformatics`, "Fraunhofer IEE", "Deutscher Wetterdienst"); use the German names "Karlsruher Institut für Technologie" and "KIT Institut für Meteorologie und Klimaforschung" as `org` overrides. `PostCard` on German puts `lang="en"` on the title `h3` and the description `p`, and adds "auf Englisch" to the date line. Components switch from the raw data imports to the `get*(lang)` helpers.
- [ ] **Step 4:** `npm run build && npm test && npx astro check`. Expected: 38 pass, 0 fail; 0 errors. `dist/index.html` visible text still unchanged from Task 0.
- [ ] **Step 5:** `git add -A && git commit -m "feat: German content for every project, role and degree"`

### Task 3: Language switch, hreflang, sitemap, German OG image

**Files:**
- Modify: `src/components/Nav.astro`, `src/layouts/Base.astro`, `src/pages/index.astro`, `src/pages/de/index.astro`, `astro.config.mjs`
- Create: `scripts/og/og.html` (copied from the scratchpad source, font paths pointed at this repo's `node_modules`), `scripts/og/og-de.html`, `scripts/og/render.mjs`, `public/og-de.png`
- Test: `tests/de.test.mjs`

**Interfaces:**
- Consumes: `homePath`, `t`.
- Produces: `Base` props `alternates?: boolean` (true only on the two homepages) and `ogImage` (`/og-de.png` on German); `og:locale` `en_GB` / `de_DE`.

- [ ] **Step 1: Write the failing tests:**

```js
const tag = (h, re) => h.match(re)?.[0] ?? '';
const SITE = 'https://berkesenturk.github.io';

test('homepages declare each other as translations', () => {
  for (const p of ['index.html', 'de/index.html']) {
    const h = read(p);
    assert.match(h, new RegExp(`<link rel="alternate" hreflang="en" href="${SITE}/">`), p);
    assert.match(h, new RegExp(`<link rel="alternate" hreflang="de" href="${SITE}/de/">`), p);
    assert.match(h, new RegExp(`<link rel="alternate" hreflang="x-default" href="${SITE}/">`), p);
  }
});

test('language switch links the counterpart page', () => {
  const enA = tag(read('index.html'), /<a[^>]*class="lang[^"]*"[^>]*>[^<]*<\/a>/);
  assert.match(enA, /href="\/de\/"/); assert.match(enA, /hreflang="de"/); assert.match(enA, />DE</);
  const deA = tag(de(), /<a[^>]*class="lang[^"]*"[^>]*>[^<]*<\/a>/);
  assert.match(deA, /href="\/"/); assert.match(deA, /hreflang="en"/); assert.match(deA, />EN</);
});

test('blog pages stay English, without hreflang, switch to /de/', () => {
  for (const p of ['blog/index.html', 'blog/2026/02/19/eo-ml-day-02-getting-data/index.html']) {
    const h = read(p);
    assert.match(h, /<html[^>]*lang="en"/, p);
    assert.doesNotMatch(h, /<link rel="alternate" hreflang=/, p);
    assert.match(tag(h, /<a[^>]*class="lang[^"]*"[^>]*>/), /href="\/de\/"/, p);
  }
});

test('German page has its own social preview', () => {
  assert.match(de(), new RegExp(`<meta property="og:image" content="${SITE}/og-de\\.png">`));
  assert.match(de(), /<meta property="og:locale" content="de_DE">/);
  assert.ok(exists('og-de.png'));
});

test('sitemap lists /de/ with alternates and no German blog', () => {
  const xml = read('sitemap-0.xml');
  assert.match(xml, new RegExp(`<loc>${SITE}/de/</loc>`));
  assert.match(xml, /hreflang="de"/);
  assert.doesNotMatch(xml, /\/de\/blog/);
});
```

- [ ] **Step 2:** `npm run build && npm test`. Expected: the 5 new tests FAIL.
- [ ] **Step 3: Implement.** Switch link in `Nav.astro` after the nav list, before the icons: `<a class="lang ui" href={…} hreflang={…} lang={…} aria-label={…}>DE</a>`, styled like the nav links (same type, no flag). Its target is the other homepage on homepages, `/de/` on English-only pages. `Base` writes the three `hreflang` links only when `alternates` is set. Sitemap: `sitemap({ filter, i18n: { defaultLocale: 'en', locales: { en: 'en', de: 'de' } } })`; if it still produces `/de/blog` alternates, add a `serialize` that drops `links` on non-home URLs. OG: `og-de.html` says "Berke Şentürk", "Backend-, ML- und Data Engineer. Python- und C#-Services, Datenpipelines und ML-Systeme.", "Offen für Stellen in Deutschland und Irland". `render.mjs` renders both to 1200×630 PNG with `$PLAYWRIGHT` (same as `tests/visual.mjs`); only `og-de.png` changes.
- [ ] **Step 4:** `npm run build && npm test && npx astro check`. Expected: 43 pass, 0 fail; 0 errors. Look at `public/og-de.png`.
- [ ] **Step 5:** `git add -A && git commit -m "feat: language switch, hreflang, sitemap alternates and German OG image"`

### Task 4: German CV (Lebenslauf)

**Files:**
- Create: `/home/plato/career-ops/output/website-cv-de-2026-12-17/` (copy of `output/website-cv-2026-12-17/`, translated), `public/cv/Berke_Senturk_Lebenslauf.pdf`
- Modify: `src/data/de/profile.ts` (`cvPath`)
- Test: `tests/de.test.mjs`

- [ ] **Step 1: Write the failing test:**

```js
test('German page offers the German CV', () => {
  const links = [...de().matchAll(/href="(\/cv\/[^"]+)"/g)].map((m) => m[1]);
  assert.ok(links.length >= 2);
  for (const l of links) assert.equal(l, '/cv/Berke_Senturk_Lebenslauf.pdf');
  assert.ok(exists('cv/Berke_Senturk_Lebenslauf.pdf'));
  assert.ok([...read('index.html').matchAll(/href="(\/cv\/[^"]+)"/g)].every((m) => m[1] === '/cv/Berke_Senturk_CV.pdf'));
});
```

- [ ] **Step 2:** `npm run build && npm test`. Expected: FAIL (German page links the English CV).
- [ ] **Step 3: Implement.** Copy the English website CV directory. In `resume.tex`: `\usepackage[ngerman]{babel}`, `\city{Kassel, Deutschland}`, `\role{Software Engineer}` stays, section titles "Kenntnisse", "Berufserfahrung", "Ausbildung"; remove the `\def\phone` line. Translate `sections/*.tex` from the German site copy (same facts, same rules). Build with `pdflatex -interaction=nonstopmode resume.tex` (twice). Check: `pdftotext resume.pdf - | grep -cE "\+49|1350864|Vaener"` prints 0; `pdftotext` shows "B1", "Mischkonzern" and one page. Copy it to `public/cv/Berke_Senturk_Lebenslauf.pdf`; set the German `cvPath`.
- [ ] **Step 4:** `npm run build && npm test`. Expected: 44 pass, 0 fail.
- [ ] **Step 5:** `git add -A && git commit -m "feat: German CV behind the German download buttons"` (the career-ops output folder is not in this repo; it is gitignored there).

### Task 5: Visual QA, README, review sheet

**Files:**
- Modify: `tests/visual.mjs` (add `'/de/'` to `pages`), `README.md` (a "German version" section: where German text lives, that a new project needs a German entry or the build fails, how to re-render the OG images)

- [ ] **Step 1:** Add `/de/` to `tests/visual.mjs`, run it against `npx astro preview`. Expected: every `no-horizontal-overflow` line `ok` at 360 px and 1440 px, light and dark, on 4 pages. Fix any overflow (likely the hero buttons or the nav) and re-run.
- [ ] **Step 2:** Screenshot `/de/` (desktop and mobile, light and dark) and look at each one: the switch, the hero, a featured card, the experience list, the writing section.
- [ ] **Step 3:** Update `README.md`. Run `npm run build && npm test && npx astro check`. Expected: 44 pass, 0 fail; 0 errors. Commit: `git commit -am "docs: German version notes; visual QA covers /de/"`.
- [ ] **Step 4:** Write `/tmp/claude-1000/s/042865108561/scratchpad/german-review.md`: English and German side by side for every section and the CV, so Berke can review the German at B1. Stop the preview server you started.

### Final review and handoff

- [ ] Self-review of the whole branch against the spec (no reviewer subagent unless Berke asks for one). Fix Critical and Important findings with a failing test first.
- [ ] Give Berke the review sheet, the screenshots and the local preview command. **Stop.** Merge to main and push only after he approves the German copy.
