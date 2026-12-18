import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://berkesenturk.github.io',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({
    filter: (page) => !page.endsWith('/about/'),
    i18n: { defaultLocale: 'en', locales: { en: 'en', de: 'de' } },
  })],
  redirects: { '/about': '/' },
  i18n: { defaultLocale: 'en', locales: ['en', 'de'], routing: { prefixDefaultLocale: false } },
});
