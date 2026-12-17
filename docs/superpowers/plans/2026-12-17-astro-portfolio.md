# Astro Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Jekyll site with an Astro static portfolio + blog aimed at software/ML/data engineering roles, deployed to GitHub Pages by Actions.

**Architecture:** Astro 7 static output. Typed content modules in `src/data/` feed home-page components; blog posts are a Markdown content collection with routes that reproduce the old Jekyll URLs. Tests run with `node --test` against the built `dist/`.

**Tech Stack:** Astro 7.5, TypeScript, `@astrojs/sitemap`, `@astrojs/rss`, `@fontsource-variable/*`, node:test, GitHub Actions (`withastro/action@v5`, `actions/deploy-pages@v4`).

**Spec:** `docs/superpowers/specs/2026-12-17-portfolio-site-design.md`

## Global Constraints

- Every fact traces to `/home/plato/career-ops/cv.md` (2026-12-17) or the user's own posts. No invented metrics.
- Never on the site: `Vaener`, `vaener_portal`, Doktar's client name, the phone number `+49 178 1350864`, a link to any private repo (`pv-thermal-inspect`, `vaener_portal`, `hackathon-ames-foundation`, `pv-defect-api-db`).
- Doktar's client = "a large Turkish conglomerate"; the solar portal client = "a solar energy client".
- No third-party requests at load: no `fonts.googleapis.com`, `fonts.gstatic.com`, analytics or CDN scripts.
- Fonts must include the latin-ext subset (the name has "Ş").
- German B1 (B2 course in progress), never "B2" as the current level.
- Copy: no em dashes, no "leverage / passionate / crucial / showcase / seamless".
- Step 3 post (`2026-03-10-step-3-finalizing-work.md`) is migrated as `draft: true`: not built, not in RSS, sitemap or the post list.
- Old URLs survive: `/blog/2026/02/17/eo-ml-series-overview/`, `/blog/2026/02/18/eo-ml-day-01-what-is-a-satellite-image/`, `/blog/2026/02/19/eo-ml-day-02-getting-data/`, `/blog/`.
- Posts are copied from the main clone's working tree (`/home/plato/berkesenturk.github.io/_posts/`), which includes uncommitted edits; nothing in the main clone is modified.
- No push, no Pages setting change, no merge without the user's explicit OK.

## Review Focus

1. **360 px wide phone:** nothing overflows horizontally (long words like "Geoinformatics", email address, the stack strip). Test: `no-horizontal-overflow` in Task 6 visual QA via Playwright at 360×740.
2. **Dark mode on first paint:** a dark-preference visitor sees no white flash; the theme script runs inline in `<head>` before CSS paints. Test: Task 1 asserts the inline script precedes the stylesheet link.
3. **Visitor with JS disabled:** all content and nav links work; only the toggle is hidden. Test: Task 1 asserts the toggle button carries `hidden` in the HTML and the script unhides it.
4. **Draft leakage:** the Step 3 post must not appear in `dist/`, `rss.xml`, `sitemap-*.xml` or the post list. Test: Task 4 `draft-not-published`.
5. **"Ş" rendering:** the font files served include latin-ext so the name doesn't fall back mid-word. Test: Task 1 asserts a `latin-ext` woff2 exists in `dist/_astro/`.

---

### Task 1: Scaffold, base layout, theme, deploy workflow, test harness

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `src/layouts/Base.astro`, `src/components/{Nav,Footer,ThemeToggle}.astro`, `src/styles/global.css`, `src/pages/index.astro` (placeholder), `.github/workflows/deploy.yml`, `tests/build.test.mjs`
- Delete: `_layouts/`, `_site/`, `_config.yml`, `Gemfile`, `Gemfile.lock`, `index.md`, `about.md`, `blog.md`, `index_old.html`, `GUIDELINES.md`, `*.jfif:Zone.Identifier`, `berke_pic.jfif`, `profile.jpg`, `BERKE_SENTURK_RESUME.pdf`, `assets/css/` (keep `assets/*.png|webp` until Task 4 moves them)

**Interfaces:**
- Produces: `Base.astro` props `{ title: string; description: string; ogImage?: string; path: string }`; CSS custom properties `--bg --fg --muted --line --accent --card` defined for `[data-theme="light"]` and `[data-theme="dark"]`; `localStorage` key `theme`.
- Produces: `npm run build`, `npm test` (= `node --test tests/`), `npm run check` (= `astro check`).

- [ ] **Step 1: Write failing tests** in `tests/build.test.mjs` (read `dist/index.html`):
  - `html has lang="en" and a <title> containing "Berke Şentürk"`
  - `inline theme script appears before the first <link rel="stylesheet">` (index of `data-theme` script < index of stylesheet)
  - `theme toggle is hidden without JS` (`<button[^>]*id="theme-toggle"[^>]*hidden`)
  - `no third-party font or script hosts` (no `googleapis|gstatic|googletagmanager|cdn.jsdelivr|unpkg` anywhere in `dist/**/*.html`)
  - `latin-ext font subset is shipped` (some file in `dist/_astro/` matches `/latin-ext.*\.woff2$/`)
- [ ] **Step 2:** `npm test` → fails (no dist).
- [ ] **Step 3:** `npm create astro@latest -- --template minimal --no-install --no-git .` equivalent by hand; install `astro@7.5.2 @astrojs/sitemap @astrojs/rss @astrojs/check typescript` and the chosen `@fontsource-variable` families. `astro.config.mjs`: `site: 'https://berkesenturk.github.io'`, `trailingSlash: 'always'`, `build.format: 'directory'`, sitemap integration. Base layout: inline theme script (`localStorage.theme` → else `prefers-color-scheme`) as the first child of `<head>`, meta/OG tags, Nav, slot, Footer. Workflow: on push to `main` + `workflow_dispatch`, `withastro/action@v5` (node 22) then `actions/deploy-pages@v4`, permissions `pages: write, id-token: write`.
- [ ] **Step 4:** `npm run build && npm test` → PASS; `npm run check` → 0 errors.
- [ ] **Step 5:** Commit `feat: scaffold Astro site with theme, base layout and Pages workflow`.

### Task 2: Content modules + content guard tests

**Files:**
- Create: `src/data/types.ts`, `src/data/projects.ts`, `src/data/experience.ts`, `src/data/education.ts`, `src/data/skills.ts`, `src/data/profile.ts`, `tests/content.test.mjs`

**Interfaces:**
- Produces (`types.ts`):
  - `Link = { label: string; href: string }`
  - `Project = { slug: string; title: string; blurb: string; bullets?: string[]; tags: string[]; links: Link[]; private?: boolean; status?: string; image?: ImageMetadata; imageAlt?: string; featured?: boolean; year?: string }`
  - `Role = { org: string; title: string; place: string; start: string; end: string; summary?: string; bullets: string[]; tags: string[]; compact?: boolean }`
  - `Degree = { degree: string; school: string; place: string; start: string; end: string; grade: string; notes: string[] }`
  - `SkillGroup = { label: string; items: string[] }`
  - `profile = { name, eyebrow, pitch, availability, location, email, github, linkedin, cvPath: '/cv/Berke_Senturk_CV.pdf', languages: string[], currently: string }`
- Featured order: `gofrret`, `satellite-etl`, `fraunhofer-thesis`. Non-featured order as in the spec's "More work" list.
- Roles order: Gofrret, Fraunhofer IEE, KIT HiWi, DWD, Inveon, then `compact: true` IMK and Doktar (date order, newest first).

- [ ] **Step 1: Write failing tests** in `tests/content.test.mjs` (scan all `dist/**/*.html` + `rss.xml`):
  - `no banned names or private data` → no match for `/vaener|\+49 ?178|1350864/i`
  - `no links to private repos` → no `href` containing `pv-thermal-inspect|vaener_portal|hackathon-ames-foundation|pv-defect-api-db`
  - `anonymised clients present` → index contains `a large Turkish conglomerate` and `a solar energy client`
  - `German level is B1` → index contains `German (B1` or `German B1`; no `/German[^.]{0,20}\bB2\b(?! course)/`
  - `no em dashes in page copy` → visible text of index (strip tags) contains no `—`
  - `featured order` → the first three `data-project` attributes in index are `gofrret,satellite-etl,fraunhofer-thesis`
- [ ] **Step 2:** `npm run build && npm test` → content tests fail.
- [ ] **Step 3:** Write the modules from cv.md (spec "Content" section is the field list). Temporarily render them as plain lists in `index.astro` so the tests can see them.
- [ ] **Step 4:** build + test → PASS.
- [ ] **Step 5:** Commit `feat: typed content modules from cv.md with content guards`.

### Task 3: Home page components

**Files:**
- Create: `src/components/{Hero,MetaRow,StackStrip,SectionHead,FeaturedCard,WorkRow,TimelineRow,PostCard,Contact}.astro`, `src/assets/img/*` (copied from `/home/plato/career-ops/output/portfolio-2026-12-17/img/`: `profile.jpg gofrret-map.jpg gofrret-steps.jpg etl-diagram.jpg poster.jpg indimate.jpg s2-ndwi.jpg fls-flow.jpg ames-landcover.jpg`)
- Modify: `src/pages/index.astro`, `src/styles/global.css`
- Test: `tests/home.test.mjs`

**Interfaces:**
- Consumes: Task 2 modules; `getCollection('blog')` from Task 4 for the writing section (stub with an empty array until Task 4 lands, then switch).
- Produces: section ids `#work #experience #education #writing #contact`; `FeaturedCard` props `{ project: Project }`; `WorkRow` `{ project: Project }`; `TimelineRow` `{ role?: Role; degree?: Degree }`.

- [ ] **Step 1: Failing tests** `tests/home.test.mjs`:
  - `has sections` → each of the 5 ids present
  - `availability line in hero` → index contains `Open to software, ML and data engineering roles`
  - `CV link points to a shipped file` → every `href="/cv/Berke_Senturk_CV.pdf"` and `dist/cv/Berke_Senturk_CV.pdf` exists (fails until Task 5; mark `todo` until then)
  - `all images have non-empty alt` → no `<img` without `alt="…"` with text
  - `private projects say so` → each `data-private="true"` element contains `Private repository`
- [ ] **Step 2:** build + test → fail.
- [ ] **Step 3:** Invoke `frontend-design:frontend-design` for the visual direction, then build components. Images via `astro:assets` `<Image>` with `widths` and `sizes`; featured frame fixed at 16:10 with `object-fit: cover`. Mobile nav: CSS-only `<details>` menu below 720 px.
- [ ] **Step 4:** build + test → PASS (CV test still todo).
- [ ] **Step 5:** Commit `feat: home page sections`.

### Task 4: Blog migration

**Files:**
- Create: `src/content.config.ts`, `src/content/blog/2026-02-17-eo-ml-series-overview.md`, `…-02-18-eo-ml-day-01-what-is-a-satellite-image.md`, `…-02-19-eo-ml-day-02-getting-data.md`, `…-03-10-step-3-finalizing-work.md`, `src/layouts/Post.astro`, `src/pages/blog/index.astro`, `src/pages/blog/[...slug].astro`, `src/pages/rss.xml.ts`, `src/lib/posts.ts`, `public/assets/*` (moved from `assets/`), `tests/blog.test.mjs`

**Interfaces:**
- Schema: `{ title: string; date: coerce.date; description: string; series?: string; categories?: string[]; read_time?: number; skills?: string[]; github?: url; runtime?: string; data_source?: string; image?: string; draft?: boolean = false }`. `prev_post*`/`next_post*` front matter is dropped; prev/next are computed by date within the series.
- `src/lib/posts.ts`: `getPublishedPosts(): Promise<CollectionEntry<'blog'>[]>` (filters `draft`, sorts newest first) and `postPath(entry): string` → `/blog/YYYY/MM/DD/<name>/` where `<name>` is the file id minus the `YYYY-MM-DD-` prefix.
- Home `#writing` uses `getPublishedPosts().slice(0, 3)`.

- [ ] **Step 1: Failing tests** `tests/blog.test.mjs`:
  - `old URLs exist` → the 3 paths in Global Constraints exist as `dist/<path>/index.html`, plus `dist/blog/index.html`
  - `draft-not-published` → no `dist/blog/2026/03/10/` dir; `step-3-finalizing-work` absent from `rss.xml`, every `sitemap-*.xml`, `blog/index.html`, `index.html`
  - `rss has 3 items` → `<item>` count === 3
  - `posts keep their images` → every `<img src="/assets/…">` in post pages resolves to a file in `dist/assets/`
- [ ] **Step 2:** build + test → fail.
- [ ] **Step 3:** Copy posts from the main clone working tree; strip Liquid (`{% … %}`, `{{ … }}`) by rewriting to plain Markdown/HTML; add `draft: true` to the Step 3 post. Post layout shows series, read time, skills, GitHub link, prev/next.
- [ ] **Step 4:** build + test → PASS.
- [ ] **Step 5:** Commit `feat: migrate blog with original URLs, RSS and draft handling`.

### Task 5: CV PDF, OG image, favicon, robots

**Files:**
- Create: `public/cv/Berke_Senturk_CV.pdf`, `public/og.png` (1200×630), `public/favicon.svg`, `public/robots.txt`
- Modify: `tests/home.test.mjs` (un-todo the CV test), `tests/build.test.mjs`

- [ ] **Step 1: Failing tests:** CV test un-todo'd; `og image meta` → `<meta property="og:image" content="https://berkesenturk.github.io/og.png">` and `dist/og.png` exists; `robots references sitemap` → `robots.txt` contains `Sitemap: https://berkesenturk.github.io/sitemap-index.xml`.
- [ ] **Step 2:** build + test → fail.
- [ ] **Step 3:** CV: compile `/home/plato/career-ops/output/latex-alpine-eagle-cv-engineer/resume.tex` with `node generate-latex.mjs <tex> <pdf> --compile-only` from career-ops; require `verdict: pass`; check page text for B1 and anonymisation; copy. OG image: render a 1200×630 HTML card with Playwright screenshot. Favicon: monogram SVG in the accent colour.
- [ ] **Step 4:** build + test → PASS.
- [ ] **Step 5:** Commit `feat: CV download, OG image, favicon, robots`.

### Task 6: Visual QA, accessibility, Lighthouse

**Files:**
- Create: `tests/visual.mjs` (Playwright script, not part of `npm test`)
- Modify: whatever the QA finds

- [ ] **Step 1:** `npm run preview` (port 4321). `tests/visual.mjs` screenshots `/` and one post at 1440×900 and 360×740 in light and dark into `/tmp/claude-1000/s/042865108561/scratchpad/shots/`, and asserts `document.documentElement.scrollWidth <= innerWidth` at 360 (`no-horizontal-overflow`).
- [ ] **Step 2:** Review the screenshots; fix spacing/contrast issues. Check text contrast of `--muted` and `--accent` against `--bg` in both themes ≥ 4.5:1.
- [ ] **Step 3:** Lighthouse (`npx lighthouse http://localhost:4321/ --form-factor=mobile --only-categories=performance,accessibility,best-practices,seo`) → each ≥ 95; fix and rerun.
- [ ] **Step 4:** Full `npm run build && npm test && npm run check` → all green.
- [ ] **Step 5:** Commit `chore: visual QA fixes`. Then stop: report to the user and ask before push / Pages switch / merge.
