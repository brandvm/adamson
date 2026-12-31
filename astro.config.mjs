// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://brandvm.github.io/adamson/
// On a custom domain, set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://brandvm.github.io',
  base: '/adamson/',
  // Addresses have no trailing slash (/adamson/products); only the site root keeps its slash.
  trailingSlash: 'ignore',
  // The logo version used to live at /1/; old links land on the homepage.
  redirects: { '/1': '/adamson/' },
  build: {
    format: 'file', // products.html, served at /products
    // One stylesheet per page, never inlined: keeps the export predictable.
    inlineStylesheets: 'never',
  },
});
