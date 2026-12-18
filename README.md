# berkesenturk.github.io

Personal portfolio and blog, built with [Astro](https://astro.build) and deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`.

```bash
npm ci
npm run dev       # http://localhost:4321
npm run build && npm test
```

- Home page content: `src/data/*.ts`
- Blog posts: `src/content/blog/*.md` (set `draft: true` to keep a post unpublished)

## German version

The German homepage lives at `/de/` (`src/pages/de/index.astro`); both homepages render `src/components/Home.astro`. The blog stays English.

- UI strings (nav, headings, buttons, footer): `src/i18n/ui.ts`. The German entry is typed against the English keys, so a missing string fails `npm run check`.
- Content: German text for projects, roles, degrees, skills and the profile lives in `src/data/de/`, keyed to the English records (project `slug`, role `org`, degree `school`, skill `label`). `src/data/localized.ts` merges it over the English data; tags, links, images and order always come from the English files. **Adding a project, role or degree without a German entry fails the build.**
- German CV: `public/cv/Berke_Senturk_Lebenslauf.pdf`, built from `career-ops/output/website-cv-de-2026-12-17/` (`pdflatex resume.tex`, twice).
- Social preview images: edit `scripts/og/og.html` or `scripts/og/og-de.html`, then `PLAYWRIGHT=/path/to/playwright/index.mjs node scripts/og/render.mjs` writes `public/og.png` and `public/og-de.png`.
- `tests/de.test.mjs` checks the German page; `tests/visual.mjs` includes `/de/` in its overflow checks.
