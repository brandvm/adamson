// Builds the developer handoff from the built site (run `npm run export`, which builds first).
//
// export/adamson-handoff/
//   Home-1.html, Home-2.html  the homepage with each preloader, self-contained apart from media/ (open offline)
//   global/tokens.css         global CSS: tokens, type, buttons
//   global/motion-runtime.js  starts Lenis + ScrollTrigger and runs the section inits
//   sections/<id>/            markup.html, section.css, motion.js, NOTES.md  (built sections only);
//                             the inner page heroes have one markup-<page>.html per page
//   media/                    images and video used by the sections
//   MOTION.md                 every section's NOTES.md in page order
//   README.md                 how to put it into Elementor
// and export/adamson-handoff-<date>.zip of the same.

import { readFile, writeFile, mkdir, rm, cp, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const out = join(root, 'export', 'adamson-handoff');
const BASE = '/adamson/';

const pkgVersion = async (name) => JSON.parse(await readFile(join(root, 'node_modules', name, 'package.json'), 'utf8')).version;
const gsapV = await pkgVersion('gsap');
const lenisV = await pkgVersion('lenis');
const CDN = [
  `https://cdn.jsdelivr.net/npm/gsap@${gsapV}/dist/gsap.min.js`,
  `https://cdn.jsdelivr.net/npm/gsap@${gsapV}/dist/ScrollTrigger.min.js`,
  `https://cdn.jsdelivr.net/npm/lenis@${lenisV}/dist/lenis.min.js`,
];

if (!existsSync(dist)) throw new Error('No dist/: run `npm run export` (it builds first).');
await rm(out, { recursive: true, force: true });
await mkdir(join(out, 'global'), { recursive: true });

// Prototype paths (/adamson/media/x) → handoff-relative (media/x)
const relMedia = (s) => s.replaceAll(`${BASE}media/`, 'media/').replaceAll(`href="${BASE}`, 'href="/');

// ---- Sections, in registry order (read the order from the built full page) ----
const homeHtml = await readFile(join(dist, 'index.html'), 'utf8');
const ids = [...homeHtml.matchAll(/data-section="([^"]+)"/g)].map((m) => m[1]);
const built = ids.filter((id) => existsSync(join(root, 'src/sections', id, 'Section.astro')));

const motionWrapped = {};
async function exportMotion(id, src, dest) {
  if (existsSync(join(src, 'motion.js'))) {
    const code = await readFile(join(src, 'motion.js'), 'utf8');
    if (/^\s*import\s/m.test(code)) throw new Error(`${id}/motion.js has an import: section motion must be self-contained.`);
    const body = code.replace(/export\s+default\s+function\s+init/, 'function init');
    const wrapped =
      `/* Adamson · ${id} motion. Load after GSAP/ScrollTrigger/Lenis, before global/motion-runtime.js */\n` +
      `(function () {\n${body.trim()}\n\nwindow.AdamsonMotion = window.AdamsonMotion || {};\nwindow.AdamsonMotion['${id}'] = init;\n})();\n`;
    motionWrapped[id] = wrapped;
    await writeFile(join(dest, 'motion.js'), wrapped);
  }
}
const notes = [];
const hero2 = parse(await readFile(join(dist, '2.html'), 'utf8')).querySelector('[data-section="01-hero"]');
for (const id of built) {
  const src = join(root, 'src/sections', id);
  const dest = join(out, 'sections', id);
  await mkdir(dest, { recursive: true });

  const page = parse(await readFile(join(dist, 's', `${id}.html`), 'utf8'));
  const el = page.querySelector(`[data-section="${id}"]`);
  await writeFile(join(dest, 'markup.html'), relMedia(el.outerHTML) + '\n');
  // The hero's second version (three words preloader); CSS and motion are shared
  if (id === '01-hero') await writeFile(join(dest, 'markup-2.html'), relMedia(hero2.outerHTML) + '\n');

  await writeFile(join(dest, 'section.css'), relMedia(await readFile(join(src, 'section.css'), 'utf8')).replaceAll('url(media/', 'url(../../media/'));

  await exportMotion(id, src, dest);

  if (existsSync(join(src, 'NOTES.md'))) {
    const n = await readFile(join(src, 'NOTES.md'), 'utf8');
    await writeFile(join(dest, 'NOTES.md'), n);
    notes.push(n.trim());
  }
}

// ---- Heroes and repeated sections of the inner pages: shared by many pages, so one markup file per page ----
const homeIds = [...built];
const heroIds = ['page-hero', 'search-hero', 'contact-hero', 'not-found-hero', 'product-slider', 'case-studies', 'video-cards', 'numbers', 'technology-list', 'overview', 'quotes', 'audio-first', 'benefits', 'software-cards', 'designed-space', 'application-cards', 'category-cards', 'staff-photo', '07-timeline', 'open-positions', 'apply-form',
  'key-features', 'specifications', 'connections', 'download-tiles', 'product-list', 'product-categories', 'software-products', 'file-library', 'software-versions', 'video-library', 'project-cards', 'help-cards', 'region-support', 'how-it-works', 'feature-list', 'whats-new', 'natural-sound', 'system-models', 'fletcher-remote', 'integrations', 'transducers', 'wave-shaping', 'amplification', 'dsp-network', 'card-slider', 'reason-cards', 'what-we-do', 'team', 'made-with-passion', 'canada-word', 'export-numbers', 'quality-steps', 'inside-adamson', 'programs', 'certification', 'events', 'locations', 'applications-overview', 'touring-partners', 'is-series', 'artist-strip', 'case-hero', 'event-facts', 'stage-systems', 'case-gallery', 'video-feature', 'related-projects', 'north-america', 'recognition', 'vision-mission'];
const inner = (await readdir(dist, { recursive: true })).filter((f) => f.endsWith('.html') && !f.startsWith('s/') && !f.split('/').pop().startsWith('._')).sort();
for (const id of heroIds) {
  const src = join(root, 'src/sections', id);
  const dest = join(out, 'sections', id);
  await mkdir(dest, { recursive: true });
  let pages = 0;
  for (const f of inner) {
    const el = parse(await readFile(join(dist, f), 'utf8')).querySelector(`[data-section="${id}"]`);
    if (!el) continue;
    pages++;
    await writeFile(join(dest, `markup-${f.slice(0, -5).split('/').pop()}.html`), relMedia(el.outerHTML) + '\n');
  }
  if (!pages) throw new Error(`${id} is on no page`);
  await writeFile(join(dest, 'section.css'), relMedia(await readFile(join(src, 'section.css'), 'utf8')).replaceAll('url(media/', 'url(../../media/'));
  await exportMotion(id, src, dest);
  const n = await readFile(join(src, 'NOTES.md'), 'utf8');
  await writeFile(join(dest, 'NOTES.md'), n);
  notes.push(n.trim());
  built.push(id);
}

// ---- Homepage sections that differ on other pages: their extra versions next to markup.html ----
for (const f of inner.filter((n) => !['index.html', '2.html'].includes(n))) {
  const page = parse(await readFile(join(dist, f), 'utf8'));
  for (const id of ['10-news', '11-global-support']) {
    const el = page.querySelector(`[data-section="${id}"]`);
    if (el) await writeFile(join(out, 'sections', id, `markup-${f.slice(0, -5).split('/').pop()}.html`), relMedia(el.outerHTML) + '\n');
  }
}

// ---- Global files ----
const tokens = await readFile(join(root, 'src/styles/tokens.css'), 'utf8');
await writeFile(join(out, 'global/tokens.css'), tokens);
const runtime = await readFile(join(root, 'src/handoff/motion-runtime.js'), 'utf8');
await writeFile(join(out, 'global/motion-runtime.js'), runtime);
await cp(join(root, 'public/media'), join(out, 'media'), { recursive: true });

// ---- Home-1.html / Home-2.html: the built pages, rewired to run on the handoff files ----
// Astro's bundles are replaced by exactly what the WordPress site will load (CDN libraries,
// the wrapped section motion and the runtime), so this file also tests the handoff code.
const stamp = new Date().toISOString().slice(0, 10);
for (const version of [1, 2]) {
  const doc = parse(await readFile(join(dist, version === 1 ? 'index.html' : `${version}.html`), 'utf8'));
  doc.querySelectorAll('[data-review-only], .ad-placeholder').forEach((n) => n.remove());
  doc.querySelectorAll('script[type="module"], link[rel="modulepreload"]').forEach((n) => n.remove());

  let css = '';
  for (const link of doc.querySelectorAll('link[rel="stylesheet"]')) {
    const href = link.getAttribute('href');
    if (href.startsWith(BASE)) {
      css += await readFile(join(dist, href.slice(BASE.length)), 'utf8');
      link.remove();
    }
  }
  doc.querySelector('head').insertAdjacentHTML('beforeend', `<style>\n${css}\n</style>`);
  doc.querySelector('link[rel="icon"]')?.remove();

  const scripts =
    CDN.map((u) => `<script src="${u}"></script>`).join('\n') +
    homeIds.filter((id) => motionWrapped[id]).map((id) => motionWrapped[id]).map((c) => `\n<script>\n${c}</script>`).join('') +
    `\n<script>\n${runtime}</script>\n`;
  doc.querySelector('body').insertAdjacentHTML('beforeend', scripts);

  const html = relMedia(doc.toString()).replace(
    /<!DOCTYPE html>/i,
    `<!DOCTYPE html>\n<!-- Adamson homepage prototype · handoff export ${stamp} · source: https://github.com/brandvm/adamson -->`,
  );
  await writeFile(join(out, `Home-${version}.html`), html);
}

// ---- MOTION.md + README.md ----
await writeFile(join(out, 'MOTION.md'), `# Adamson · motion spec\n\nExported ${stamp}. One part per section: the homepage in page order, then the heroes and repeated sections of the other pages.\n\n---\n\n${notes.join('\n\n---\n\n')}\n`);
const readme = (await readFile(join(root, 'src/handoff/README.md'), 'utf8'))
  .replaceAll('{{DATE}}', stamp)
  .replaceAll('{{CDN}}', CDN.map((u) => `<script src="${u}"></script>`).join('\n'))
  .replaceAll('{{SECTIONS}}', built.map((id) => `- \`${id}\``).join('\n'));
await writeFile(join(out, 'README.md'), readme);

// ---- Zip ----
const zip = join(root, 'export', `adamson-handoff-${stamp}.zip`);
await rm(zip, { force: true });
execFileSync('zip', ['-qr', zip, 'adamson-handoff', '-x', '*.DS_Store', '-x', '*/._*'], { cwd: join(root, 'export') });

const files = (await readdir(out, { recursive: true, withFileTypes: true })).filter((d) => d.isFile() && !d.name.startsWith('._')).length;
console.log(`Handoff: ${built.length} section(s) [${built.join(', ')}], ${files} files → export/adamson-handoff-${stamp}.zip`);
