// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://brandvm.github.io/adamson/
// On a custom domain, set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://brandvm.github.io',
  base: '/adamson',
  trailingSlash: 'always',
  build: {
    // One stylesheet per page, never inlined: keeps the export predictable.
    inlineStylesheets: 'never',
  },
});
