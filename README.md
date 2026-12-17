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
