// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import {
  markdownOnly,
  documentElements,
  siteLinks,
} from './scripts/markdown-plugins.mjs';

export default defineConfig({
  site: 'https://macro-evidence.com',
  output: 'static',
  trailingSlash: 'never',
  integrations: [sitemap()],
  markdown: {
    // Highlighting adds inline colours. Smart punctuation changes characters.
    syntaxHighlight: false,
    processor: satteri({
      features: { smartPunctuation: false },
      mdastPlugins: [markdownOnly],
      hastPlugins: [documentElements, siteLinks],
    }),
  },
  build: {
    format: 'file',
    inlineStylesheets: 'never',
  },
});
