# German version of berkesenturk.github.io: design

Date: 2026-12-17
Status: draft, waiting for Berke's approval

## Intent

German recruiters and hiring companies should be able to read the portfolio in German. The site already targets software, ML and data engineering roles in Germany; a German version lowers the barrier for HR people and smaller German firms who would rather read German, and it signals that Berke is settling in Germany.

The blog stays in English (Berke's decision).

## Goals

1. A full German homepage at `/de/`: hero, meta row, stack, work, experience, education, writing and contact are all in German.
2. An "EN / DE" switch in the navigation on every page. On the homepage it switches to the same page in the other language. On blog pages there is no German version, so "DE" goes to `/de/`.
3. Search engines know the two homepages are translations of each other: `hreflang` alternates (`en`, `de`, `x-default` → English) on both, the `<html lang>` attribute is right on each, and the sitemap lists `/de/` with its alternates.
4. A German CV PDF ("Lebenslauf") is behind the German download button.
5. A German social preview image (`og-de.png`) for `/de/`, so a link shared on LinkedIn by a German recruiter previews in German.
6. On the German page, the writing section lists the English posts and marks each one as English ("auf Englisch", with `lang="en"` on the title). The German nav's blog link goes to `/blog/`.

## Non-goals

- Translating blog posts, the blog index, the RSS feed or post pages.
- Redirecting automatically based on browser language. Recruiters share links, and a link has to open the same page for everyone. The English site stays the default at `/`.
- An Impressum or a privacy page. Berke decides separately; an Impressum needs a postal address.
- Any language besides English and German.

## Anti-goals (a failure even if it works)

- German that reads as machine translation, or that overstates Berke's German. The languages line still says "Deutsch (B1, B2-Kurs läuft)".
- Facts in German that are not in the English site or in `career-ops/cv.md`. Translation rewords; it never adds claims.
- Names that the English site hides: no "Vaener" (say "ein Kunde aus der Solarbranche"), and no name for Doktar's client (say "ein großer türkischer Mischkonzern").
- A phone number on the German CV or the German page.
- The two languages drifting apart: a project, role or degree that exists in English and not in German has to fail the build's tests.
- Breaking any existing English URL, or the old Jekyll post URLs.

## Constraints

- Astro 7.4.0 (pinned: local Node 22.23.2). No new runtime dependencies. Everything works without JavaScript; the theme toggle stays the only script.
- Content rules from the English site apply: source is `career-ops/cv.md` and what Berke has said; German level B1; no private-repo links.
- English technical terms stay in English where German engineers and recruiters use them (Backend, Pipeline, Machine Learning, Multi-Tenant, Data Engineering, Microservices). Proper nouns, stack tags and link labels such as "Code" do not change.
- German conventions: grade "1,6" (decimal comma), German month names, "heute" for an end date that is the present, "Kassel, Deutschland".
- The existing tests keep passing; the deploy workflow (build, `npm test`, Pages) does not change.
- Berke reviews the German text before anything is pushed. Pushing to main deploys, so the push waits for his go.

## Approaches considered

- **A. Astro's built-in i18n routing, shared components (chosen).** `i18n: { defaultLocale: 'en', locales: ['en', 'de'], routing: { prefixDefaultLocale: false } }`. The components take a language, and the strings come from per-language data. One refactor up front; afterwards a test catches a missing German entry.
- **B. A copied German homepage.** Faster to start, but the two copies drift apart after the first edit made to one of them.
- **C. Client-side text swap.** Invisible to search engines, impossible to link to, and broken without JavaScript. Ruled out.

Berke chose A.

## The parts of the how that are decided

- **URLs:** English stays at `/`. German is at `/de/`; the section anchors keep the same ids (`/de/#work`, `/de/#contact`) so CSS and tests stay shared. `/de/blog/` is not created.
- **UI strings** (nav labels, section titles and ledes, button labels, "More projects", "Private repository", the skip link, the footer, the theme toggle's accessible labels, page title and description): a dictionary at `src/i18n/ui.ts` with `en` and `de` entries and a `t(lang, key)` helper. A missing key is a type error.
- **Content data** (projects, experience, education, skills, profile): the English files stay as they are. German text for the translatable fields (title where it is a description rather than a name, blurb, bullets, status, year, image alt, figure label, role title and place, degree name and notes, pitch, background, availability, languages, skill group labels) goes in `src/data/de/`, keyed by project slug, by role `org` and by degree `school`. Helpers such as `getProjects(lang)` merge the German fields over the English record. Untranslated fields (tags, links, images, dates) come from the English record, so they cannot drift.
- **Pages:** the homepage body moves into a `Home.astro` component that takes `lang`; `src/pages/index.astro` and `src/pages/de/index.astro` each render it. `Base.astro` takes `lang` and the alternate path, sets `<html lang>`, and writes the `hreflang` links.
- **Language switch:** in `Nav.astro`, after the nav links: a link labelled "DE" on English pages and "EN" on German pages, with `hreflang` and `lang` attributes and an accessible name ("Deutsche Version" / "English version"). It goes to the counterpart page.
- **German CV:** built in `career-ops/output/website-cv-de-2026-12-17/` from the English website CV (`output/website-cv-2026-12-17/`), translated, with `babel` set to `ngerman`, no phone line, and the German level at B1. Published as `public/cv/Berke_Senturk_Lebenslauf.pdf`.
- **German OG image:** `public/og-de.png`, 1200×630, rendered the same way as `og.png`, with German text.
- **Sitemap:** the `@astrojs/sitemap` i18n option, so `/` and `/de/` are listed with `xhtml:link` alternates.

## Tests (added to the existing node:test suite, run against `dist/`)

- `/de/index.html` exists, has `<html lang="de">`, and each homepage carries `hreflang` links for `en`, `de` and `x-default` that point at the right URLs.
- The English homepage links to `/de/` from the nav, and the German homepage links back to `/`.
- Every English project, role and degree has a German entry (a data test, so a new project fails until it is translated).
- The German page's visible text contains none of the English UI labels (Work, Experience, Education, Writing, Get in touch, More projects, Private repository, Download CV), and it contains the German ones.
- The German page links `/cv/Berke_Senturk_Lebenslauf.pdf`, and that file exists. The German page carries `og-de.png`.
- The German page contains no phone number and no "Vaener", and its languages line says B1.
- The writing section on the German page links to English posts marked `lang="en"`.
- The sitemap lists `/de/`.

## Left to the builder

- The exact German copy, written to the rules above, then reviewed by Berke.
- The look of the language switch, which should fit the existing nav (same type, no flags).
- Whether the German CV's layout needs small spacing changes for longer German words.
