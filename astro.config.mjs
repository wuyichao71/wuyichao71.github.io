// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import remarkBreaks from 'remark-breaks';
import rehypeKatex from 'rehype-katex';
import { rehypeExternalLinks } from './src/lib/rehype-external-links.mjs';

const site = 'https://wuyichao71.github.io';

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // leave out legacy redirect pages and the search page
      filter: (page) => !/\/(archives\/(\d{4}|page)|gallery|search)\//.test(page),
    }),
  ],
  markdown: {
    // remark-breaks keeps Hexo's `breaks: true` behaviour (single newline = line break)
    remarkPlugins: [remarkMath, remarkBreaks],
    rehypePlugins: [[rehypeKatex, { strict: false }], [rehypeExternalLinks, { site }]],
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: false,
    },
  },
});
