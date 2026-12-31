// Builds the developer handoff from the built site (run `npm run export`, which builds first).
//
// export/adamson-handoff/
//   README.md                          how to put it into Elementor
//   elementor/                         Elementor Pro templates (Home-N, Header, Footer, sections, site CSS)
//     Home-N-single.html               each page as one HTML file (media from the live site)
//   other/
//     Home-1.html, Home-2.html         the homepage with each preloader (open offline, uses media/)
//     global/                          tokens.css, motion-runtime.js
//     sections/<id>/                   markup.html, section.css, motion.js, NOTES.md  (built sections only)
//     media/                           images and video used by the sections
//     MOTION.md                        every section's NOTES.md in page order
// and export/adamson-handoff-<date>.zip of the same.

import { readFile, writeFile, mkdir, rm, cp, readdir, rename } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';
import { exportElementor } from './export-elementor.mjs';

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
const notes = [];
const hero2 = parse(await readFile(join(dist, '2/index.html'), 'utf8')).querySelector('[data-section="01-hero"]');
for (const id of built) {
  const src = join(root, 'src/sections', id);
  const dest = join(out, 'sections', id);
  await mkdir(dest, { recursive: true });

  const page = parse(await readFile(join(dist, 's', id, 'index.html'), 'utf8'));
  const el = page.querySelector(`[data-section="${id}"]`);
  await writeFile(join(dest, 'markup.html'), relMedia(el.outerHTML) + '\n');
  // The hero's second version (three words preloader); CSS and motion are shared
  if (id === '01-hero') await writeFile(join(dest, 'markup-2.html'), relMedia(hero2.outerHTML) + '\n');

  await writeFile(join(dest, 'section.css'), relMedia(await readFile(join(src, 'section.css'), 'utf8')));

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

  if (existsSync(join(src, 'NOTES.md'))) {
    const n = await readFile(join(src, 'NOTES.md'), 'utf8');
    await writeFile(join(dest, 'NOTES.md'), n);
    notes.push(n.trim());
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
  const doc = parse(await readFile(join(dist, version === 1 ? '' : String(version), 'index.html'), 'utf8'));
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
    Object.values(motionWrapped).map((c) => `\n<script>\n${c}</script>`).join('') +
    `\n<script>\n${runtime}</script>\n`;
  doc.querySelector('body').insertAdjacentHTML('beforeend', scripts);

  const html = relMedia(doc.toString()).replace(
    /<!DOCTYPE html>/i,
    `<!DOCTYPE html>\n<!-- Adamson homepage prototype · handoff export ${stamp} · source: https://github.com/brandvm/adamson -->`,
  );
  await writeFile(join(out, `Home-${version}.html`), html);
  // One file you can send or open anywhere: same page, media loaded from the live site instead of the media/ folder.
  await mkdir(join(out, 'elementor'), { recursive: true });
  await writeFile(
    join(out, 'elementor', `Home-${version}-single.html`),
    html.replace(/(^|["'(])media\//g, '$1https://brandvm.github.io/adamson/media/'),
  );
}

// ---- MOTION.md + README.md ----
await writeFile(join(out, 'MOTION.md'), `# Adamson homepage · motion spec\n\nExported ${stamp}. One part per section, in page order.\n\n---\n\n${notes.join('\n\n---\n\n')}\n`);
const readme = (await readFile(join(root, 'src/handoff/README.md'), 'utf8'))
  .replaceAll('{{DATE}}', stamp)
  .replaceAll('{{CDN}}', CDN.map((u) => `<script src="${u}"></script>`).join('\n'))
  .replaceAll('{{SECTIONS}}', built.map((id) => `- \`${id}\``).join('\n'));
await writeFile(join(out, 'README.md'), readme);

// ---- Elementor templates (JSON) ----
const MEDIA_BASE = 'https://brandvm.github.io/adamson/media/';
const el = await exportElementor({ root, out, motion: motionWrapped, runtime, cdn: CDN, built, stamp, mediaBase: MEDIA_BASE });
console.log(`Elementor templates:\n  ${el.summary}`);

// ---- Two folders: elementor/ (templates + single-file pages) and other/ (everything else) ----
await mkdir(join(out, 'other'), { recursive: true });
for (const name of ['global', 'sections', 'media', 'Home-1.html', 'Home-2.html', 'MOTION.md']) {
  await rename(join(out, name), join(out, 'other', name));
}

// ---- Zip ----
const zip = join(root, 'export', `adamson-handoff-${stamp}.zip`);
await rm(zip, { force: true });
execFileSync('zip', ['-qr', zip, 'adamson-handoff', '-x', '*.DS_Store', '-x', '*/._*'], { cwd: join(root, 'export') });

const files = (await readdir(out, { recursive: true, withFileTypes: true })).filter((d) => d.isFile() && !d.name.startsWith('._')).length;
console.log(`Handoff: ${built.length} section(s) [${built.join(', ')}], ${files} files → export/adamson-handoff-${stamp}.zip`);
