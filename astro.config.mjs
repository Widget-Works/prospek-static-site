// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// A collection index stays out of the sitemap until it has at least one published (draft: false) entry.
const hasPublished = (dir) =>
  readdirSync(new URL(`./src/content/${dir}/`, import.meta.url)).some(
    (f) => f.endsWith('.md') && /^draft:\s*false\s*$/m.test(readFileSync(new URL(`./src/content/${dir}/${f}`, import.meta.url), 'utf8')),
  );
const emptyIndexes = ['blog', 'use-cases'].filter((d) => !hasPublished(d)).map((d) => `https://prospek.app/${d}/`);

// Static site for GitHub Pages (prospek.app). No SSR, no UI framework.
export default defineConfig({
  site: 'https://prospek.app',
  output: 'static',
  // Keep the HTML readable and the GA4 snippet byte-for-byte as on the landing branch.
  compressHTML: false,
  trailingSlash: 'ignore',
  build: {
    // 'preserve' keeps the old URLs: src/pages/privacy-policy.astro -> /privacy-policy.html,
    // src/pages/blog/index.astro -> /blog/index.html (served at /blog/).
    format: 'preserve',
  },
  integrations: [
    sitemap({
      // With build.format 'preserve' the integration lists extensionless URLs; map them back to the
      // canonical URLs the pages declare. Drop the unlisted register page and empty collection indexes.
      serialize(item) {
        const url = new URL(item.url);
        let path = url.pathname.replace(/\/$/, '') || '/';
        if (path === '/register') return undefined;
        if (path === '/blog' || path === '/use-cases') {
          if (emptyIndexes.includes(`https://prospek.app${path}/`)) return undefined;
          path += '/';
        } else if (path !== '/' && path !== '/data-deletion' && !path.endsWith('.html')) {
          path += '.html';
        }
        item.url = `https://prospek.app${path}`;
        return item;
      },
    }),
  ],
});
