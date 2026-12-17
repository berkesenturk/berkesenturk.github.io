# berkesenturk.github.io: industry portfolio redesign

Date: 2026-12-17 · Branch: `astro-redesign` (worktree `../berkesenturk.github.io-astro`)

## Intent

Rebuild Berke's GitHub Pages site as a portfolio that gets him **software, ML and data engineering
roles** in Germany (and Ireland). A hiring manager or recruiter who lands on it should know within
one screen what he builds, that he is open to roles, and how to reach him. They should then find
proof (shipped work, stack, code) without scrolling through filler.

Visual starting point: https://timlouiswilken.github.io/ (large name hero, project cards, dated
experience and education rows, big "Let's talk" contact block). Keep its calm, typographic,
mostly-white feel and fix its weak spots (below).

## Weak spots in the reference, and the fix for each

| Reference problem | Fix here |
|---|---|
| The hero (giant name and tall portrait) fills the screen; what he does sits below the fold on a laptop | Shorter hero: the name is smaller, the portrait smaller, and the one-line pitch plus availability line and CTAs are visible at 1366×768 |
| The second half of the hero sentence is light grey (about 3.5:1); the tags and dates are tiny grey text | Every text colour meets WCAG AA (4.5:1 body, 3:1 large) in both themes; nothing under 13 px |
| 10 projects all get the same big card; the images mix photos, screenshots and plots; the 01–10 numbers add nothing | 3 featured cards in a consistent image frame + compact rows for the rest; no numbering |
| Unrelated jobs (ship skipper, banking) carry equal weight | Engineering roles in full; minor or old roles shortened to one line each |
| Visitors can't tell whether he is open to work, where, or for what kind of role | An explicit availability line in the hero and in the contact block |
| "Projects." blue-dot heading gimmick repeated 5×, Helvetica, no dark mode | One accent, used sparingly; a distinctive self-hosted font pairing; light + dark themes (system preference + toggle) |
| His standout is a live forecast widget | No fake equivalent. The data model leaves room for a live or interactive block later (one reason for Astro) |

## Goals

- One-page home: nav → hero → stack strip → featured work → more work → experience → education →
  writing (latest 3 posts) → contact.
- Blog kept and restyled in the same design; all 4 existing posts migrated, **including the
  uncommitted post and edits in the main clone's working tree** (copied, never modified there).
- Old blog URLs (`/blog/YYYY/MM/DD/slug/`) keep working.
- Lighthouse ≥ 95 for performance, accessibility, best practices and SEO on the home page (mobile).
- Static output, no client JS except the theme toggle (and a small optional mobile-nav toggle).
- OG/Twitter meta + OG image, sitemap, RSS feed, favicon, `robots.txt`.

## Non-goals

- No CMS, analytics, cookie banner, contact form or comments.
- No Impressum or privacy page for now (private, non-commercial portfolio; no tracking, no forms).
  The user can add one later.
- No German version in this pass.

## Anti-goals (a failure even if it works)

- **Any claim not backed by `career-ops/cv.md`.** Every number, title, date and project fact comes
  from cv.md (or the user's own blog posts). No invented metrics, no "led a team" upgrades.
- Naming Doktar's client or the solar-portal client: use "a large Turkish conglomerate" and
  "a solar energy client". The private repo name `vaener_portal` never appears.
- Links to private repos (pv-thermal-inspect, the solar portal, hackathon-ames-foundation, etc.).
  Show "Private repository" instead.
- Phone number or home address on the public site.
- Calls to third-party hosts at page load (Google Fonts CDN is a known GDPR issue in Germany):
  fonts are self-hosted.
- Overwriting or reverting the user's uncommitted work in `~/berkesenturk.github.io`.

## Constraints

- GitHub user site `berkesenturk/berkesenturk.github.io`, served from `/`.
- Node 22 locally. Astro 7.x (7.5.2 is current).
- Deploy via GitHub Actions (`withastro/action` + `actions/deploy-pages`). The repo's Pages source
  must be switched from "Deploy from a branch" to "GitHub Actions". **That switch, pushing the
  branch, and merging to `main` are the user's go-ahead steps**; the builder stops before them.
- Old Jekyll files (`_layouts`, `_site`, `Gemfile*`, `_config.yml`, `index_old.html`,
  `GUIDELINES.md`, the `*.jfif:Zone.Identifier` junk) are removed on the branch, never on `main`
  before merge.

## Approaches considered

- **A. Keep Jekyll, new home layout, content in `_data/*.yml`.** No build pipeline; GitHub builds
  it. Recommended at first for low upkeep.
- **B. A hand-written `index.html` + the Jekyll blog.** Fastest, but the two halves drift apart.
- **C. Astro static site + GitHub Actions deploy. ← chosen by the user.** Components and
  TypeScript, Markdown content collections for the blog, room for interactive demos later. Costs:
  a 1–2 min CI deploy, an npm dependency set to keep current, and blog front matter/Liquid to port.

Within C, **Astro over Next.js** (builder's call, stated to the user): static by default, Markdown
collections built in, ships zero JS by default; Next needs `output: 'export'` workarounds on Pages.

## Content (source: `career-ops/cv.md`, 2026-12-17)

**Hero**
- Eyebrow: `SOFTWARE · ML · DATA ENGINEERING`
- Name: Berke Şentürk
- Pitch (one sentence, plain, from the cv.md summary): backend and ML engineer who builds data
  pipelines and production services in Python and C#/.NET and runs ML workloads on cloud and HPC.
  Exact wording is the builder's, within cv.md facts and the user's banned-phrase list (no "leverage",
  "passionate", "crucial", em dashes etc.).
- Availability line: "Open to software, ML and data engineering roles · Kassel, Germany ·
  open to relocation in Germany and Ireland" (profile.yml location policy). No salary.
- Meta row (the reference's 4 columns): Currently (Founder & Software Engineer, Gofrret) ·
  Education (M.Sc. Remote Sensing & Geoinformatics, KIT, 1.6) · Based in (Kassel, Germany) · Contact.
- CTAs: "See the work" (anchor) and "Download CV" (PDF).
- Photo: `career-ops/output/portfolio-2026-12-17/img/profile.jpg` (the user picked this photo
  for the portfolio PDF today).

**Stack strip** (grouped, from cv.md Skills): Languages (Python, C#/.NET, TypeScript/JS, SQL) ·
Backend (FastAPI, Flask, PostgreSQL/PostGIS, Redis, RabbitMQ) · Data/ML (PyTorch, scikit-learn,
XGBoost, xarray/zarr, Airflow, MLflow) · Cloud/DevOps (Docker, AWS, Terraform, GitHub Actions/GitLab
CI, Slurm). Items marked "Familiar with" in cv.md are left out or shown as secondary.

**Featured (3 large cards)**, chosen for industry engineering signal:
1. **Gofrret**: drone-based solar inspection platform, built solo: multi-tenant TS/React, S3
   multipart resumable uploads, AWS Batch + Step Functions GPU jobs (Terraform, scale-to-zero, Spot),
   Postgres RLS + transactional outbox; an LLM inspection assistant in progress. Link gofrret.com.
   Image: `gofrret-map.jpg` / `gofrret-steps.jpg` from the portfolio img folder.
2. **SatelliteETL**: containerized microservices ETL (EUMETSAT API → S3, Docker, Redis,
   PostgreSQL, xarray/zarr). Public code link. Image: `etl-diagram.jpg`. Links to the blog series.
3. **Master's thesis at Fraunhofer IEE** (grade 1.0): ensemble ML workflow on HPC Slurm that
   cut data-collection needs by 4×. No code link (not public).

**More work (compact rows: title · one line · tags · links)**
pv-thermal-inspect (private, prototype, say so) · Solar plant monitoring portal (client work,
private) · Inveon reconciliation service is under Experience, not here · URL shortener (public) ·
Cloud-hole detection CNN + Helmholtz AI 2025 poster (public code) · Biodiversity dashboard,
AI for Nature hackathon (private) · ZEISS hackathon YOLO pose fitness app · Indimate (public) ·
NDVI/NDWI masking (public) · Fog monitoring with optical flow (public).

**Experience** (full rows): Gofrret (Sep 2026–present) · Fraunhofer IEE (Jun 2025–Apr 2026) ·
Inveon, Software Engineer (Jan 2022–Sep 2023; 90 % less overselling, C#/.NET + SQL) · KIT HiWi
(Oct 2024–Mar 2025; FAIR-Save, Flask/Neo4j, SEVIRI CNN +40 % F1) · DWD intern (FORTRAN→Python).
**Shorter rows:** KIT IMK intern · Doktar intern (production crop-type model; client anonymised).

**Education**: M.Sc. Remote Sensing & Geoinformatics, KIT, 2023–2026, 1.6 (thesis 1.0) ·
B.Sc. Geomatics Engineering, ITU, 2017–2021.

**Languages** (small line in Education or Contact): English fluent, German B1 (B2 course in
progress), Turkish native, Spanish conversational.

**Contact**: "Let's talk" block; email (berkesenturk11@gmail.com, as on his CV), LinkedIn,
GitHub, CV download.

**CV PDF**: the current general English engineering CV, rebuilt from
`career-ops/output/latex-alpine-eagle-cv-engineer/` so it matches cv.md today (it must pass the
career-ops fact gate), copied to `public/cv/Berke_Senturk_CV.pdf`. The old March
`BERKE_SENTURK_RESUME.pdf` is dropped.

## Structure

```
src/
  content/blog/*.md          migrated posts (front matter kept; Liquid removed)
  content.config.ts          blog schema: title, date, description, series, skills[], github,
                             read_time, image, prev/next (by slug, not hard-coded URL)
  data/{projects,experience,education,skills}.ts   typed content, one place to edit
  components/                Nav, Hero, StackStrip, FeaturedCard, WorkRow, TimelineRow,
                             PostCard, Contact, ThemeToggle, Footer
  layouts/{Base,Post}.astro
  pages/index.astro
  pages/blog/index.astro
  pages/blog/[...slug].astro   slug = YYYY/MM/DD/name so old URLs survive
  pages/rss.xml.ts
public/  img/, cv/, favicon.svg, og.png, robots.txt
.github/workflows/deploy.yml
```

## Design direction

- Light theme default from the system preference, dark theme on preference or toggle (stored in
  localStorage; no flash on load).
- One accent colour; a geospatial/energy hint (for example a deep teal or signal green) is fine,
  but the builder picks it and checks contrast in both themes.
- Self-hosted fonts via `@fontsource` (a characterful sans for headings, a readable text face, a
  mono for tags and dates). Not Helvetica/Arial, not Inter-everywhere.
- Mobile first; must work at 360 px; the nav collapses.
- Featured images in one aspect ratio with a consistent frame; `astro:assets` for responsive
  images.

## Left to the builder

Exact copy within the facts above, font and accent choice, spacing, component internals, OG image
design, whether "More work" filters by tag (fine if it costs no JS beyond a few lines).

## Done means

- `npm run build` is clean; `astro check` passes with no errors.
- Screenshots of home (desktop + 360 px, light + dark) and a blog post reviewed.
- Every fact on the page traced to cv.md; anonymisation and private-repo rules checked by grep.
- All 3 published blog URLs (plus the new post) resolve on the local preview.
- Lighthouse run locally on the preview.
- The user approves the preview → then (with their OK) push the branch, switch Pages to
  GitHub Actions, merge.
