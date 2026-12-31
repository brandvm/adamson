// Turns the handoff sections into importable Elementor templates (Elementor + Elementor Pro, flexbox containers).
// Run by export.mjs after the handoff folder is written; it reads that folder, so the two always agree.
//
// export/adamson-handoff/elementor/
//   Home-1.elementor.json, Home-2.elementor.json   whole homepage (CSS and scripts included): Templates → Import
//   Header.elementor.json, Footer.elementor.json    theme builder templates (type header / footer)
//   sections/<id>.elementor.json                    one container template per section
//   adamson-site.css                                tokens + every section's CSS + the Elementor bridge
//
// How the markup is mapped (hybrid):
//   div / section / header / footer / article / aside / nav / main   → Container (same tag, same classes)
//   h1-h6 with only inline content                                    → Heading widget
//   p, or a block with only inline content                            → Text Editor widget
//   img (when its class does not size or position it)                 → Image widget
//   anything else (svg, video, button, a, ul, form, script…)          → HTML widget with the original markup
// Classes go on the container / widget wrapper, id on _element_id, every other attribute (data-*, style,
// aria-*, role) on Pro's "Attributes" (_attributes), so the motion scripts find what they expect.

import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { parse } from 'node-html-parser';
import postcss from 'postcss';

export async function exportElementor({ root, out, motion, runtime, cdn, built, stamp, mediaBase }) {
  const dir = join(out, 'elementor');
  await mkdir(join(dir, 'sections'), { recursive: true });

  const absMedia = (s) => s.replace(/(^|["'(])media\//g, `$1${mediaBase}`);

  // Elementor's container CSS (.e-con-full.e-flex { flex-direction: var(--flex-direction) } …) has two classes of
  // specificity, so a plain `.ad-x { flex-direction: row }` loses. Every selector gets one inert class
  // (`:not(.ad--)`), which makes ours win while Elementor's per-element panel settings (3 classes) still win over ours.
  const PSEUDO_EL = /((?:::[\w-]+(?:\([^)]*\))?|:(?:before|after|first-line|first-letter))+)$/;
  // A <p> that became a Text Editor widget is a <div> now, so `.x > p` must also match the widget
  // `.x > p` must also match a text widget; `.x > .y` must also match .y when it sits inside an HTML widget (the widget
  // adds a wrapper between .x and .y), so one selector becomes up to three. :where() keeps the extra forms at the
  // original specificity.
  const widgetTags = (sel) => {
    const t = sel.replace(/(^|[\s>+~(,])p(?![\w-])/g, '$1:is(p, .elementor-widget-text-editor)');
    const m = t.match(/>\s*(\.[\w-]+)(?![\w-])/);
    if (!m) return [t];
    const at = (rep) => t.slice(0, m.index) + rep + t.slice(m.index + m[0].length);
    return [t,
      at(`> :where(.elementor-widget-html) > ${m[1]}`),
      at(`> :where(.elementor-widget-html) > :where(.elementor-widget-container) > ${m[1]}`)];
  };
  const bumpSelector = (sel, n = 1) => {
    const parts = [];
    let depth = 0, cur = '';
    for (const ch of sel) {
      if (ch === '(' || ch === '[') depth++;
      if (ch === ')' || ch === ']') depth--;
      if (ch === ',' && depth === 0) { parts.push(cur); cur = ''; } else cur += ch;
    }
    parts.push(cur);
    return parts.flatMap((x) => widgetTags(x.trim()).map((t) => {
      const m = t.match(PSEUDO_EL);
      const bump = ':not(.ad--)'.repeat(n);
      return m ? `${t.slice(0, m.index)}${bump}${m[1]}` : `${t}${bump}`;
    })).join(', ');
  };
  const bumpCss = (css) => {
    const tree = postcss.parse(css);
    tree.walkRules((rule) => {
      if (rule.parent?.type === 'atrule' && /keyframes$/i.test(rule.parent.name)) return;
      rule.selector = bumpSelector(rule.selector);
    });
    return tree.toString();
  };

  const RAW = new Set(['script', 'style', 'noscript', 'svg', 'video', 'canvas', 'form', 'button', 'input', 'select', 'textarea', 'label',
    'ul', 'ol', 'dl', 'table', 'a', 'blockquote', 'figure', 'time', 'address', 'picture', 'iframe', 'details']);
  const CONTAINER = new Set(['div', 'section', 'header', 'footer', 'article', 'aside', 'nav', 'main', 'span', 'p']);
  const CONTAINER_TAG = new Set(['div', 'section', 'header', 'footer', 'article', 'aside', 'nav', 'main']);
  const INLINE = new Set(['span', 'em', 'strong', 'b', 'i', 'small', 'sup', 'sub', 'mark', 'abbr', 'br', 'wbr']);
  const HEADING = /^h[1-6]$/;
  const stats = {};

  const hid = (s) => createHash('sha1').update(s).digest('hex').slice(0, 7);
  const isEl = (n) => n.nodeType === 1;
  const tag = (n) => n.tagName.toLowerCase();

  // Inline-only: text plus inline tags, none carrying a style attribute (WordPress would strip custom properties)
  const inlineOnly = (el) => el.childNodes.every((n) => {
    if (n.nodeType === 3) return true;
    if (!isEl(n)) return false;
    const t = tag(n);
    if (t === 'a') return Object.keys(n.attributes).every((k) => ['href', 'class', 'target', 'rel', 'aria-label'].includes(k)) && inlineOnly(n);
    return INLINE.has(t) && !('style' in n.attributes) && inlineOnly(n);
  });

  // Inline content that WordPress would alter (spans with style="--n: 3", data-* …): keep the element exactly as it is
  const allInline = (el) => el.childNodes.every((n) => n.nodeType === 3 || (isEl(n) && (INLINE.has(tag(n)) || tag(n) === 'a') && allInline(n)));

  const attrLines = (el, skip = []) =>
    Object.entries(el.attributes)
      .filter(([k]) => k !== 'class' && k !== 'id' && !skip.includes(k))
      .map(([k, v]) => `${k}|${absMedia(v)}`)
      .join('\n');

  const common = (el, skipAttrs = []) => {
    const s = {};
    if (el.attributes.class) s._css_classes = el.attributes.class;
    if (el.attributes.id) s._element_id = el.attributes.id;
    const a = attrLines(el, skipAttrs);
    if (a) s._attributes = a;
    return s;
  };

  // The container uses css_classes / _element_id / _attributes (container has no underscore names for the first two)
  const containerSettings = (el) => {
    const s = { content_width: 'full' };
    const t = tag(el);
    if (CONTAINER_TAG.has(t) && t !== 'div') s.html_tag = t;
    const c = common(el);
    if (c._css_classes) s.css_classes = c._css_classes;
    if (c._element_id) s._element_id = c._element_id;
    if (c._attributes) s._attributes = c._attributes;
    return s;
  };

  // CSS that sizes or positions an <img> (by its own class, or `.ancestor img`) cannot move to a widget wrapper: keep it as HTML
  // (width and object-fit are fine: the widget wrapper is a block that fills its parent; height %, positioning and grid placement are not)
  const SIZING = /^(position|inset|top|left|right|bottom|height|min-height|max-height|aspect-ratio|grid-area|transform|translate)$/;
  const sizingRules = (css) => {
    const rules = [];
    postcss.parse(css).walkRules((r) => {
      if (r.parent?.type === 'atrule' && /keyframes$/i.test(r.parent.name)) return;
      let hit = false;
      r.walkDecls((d) => { if (SIZING.test(d.prop)) hit = true; });
      if (hit) rules.push(r.selectors);
    });
    return rules;
  };
  // Classes that must stay one real element: their ::before / ::after live on it, or they lay their own children out
  // (display: flex / grid). A widget would add a wrapper (and an inner <p>) between the class and its children.
  const pseudoClasses = (css) => {
    const set = new Set();
    const lastCompoundClasses = (sel) => (sel.trim().split(/[\s>+~]+/).pop().match(/\.[\w-]+/g) || []).map((c) => c.slice(1));
    postcss.parse(css).walkRules((r) => {
      for (const sel of r.selectors) {
        const m = sel.match(/((?:\.[\w-]+)+)(?::[\w-]+(?:\([^)]*\))?)*(?:::?(?:before|after))/);
        if (m) m[1].split('.').filter(Boolean).forEach((c) => set.add(c));
      }
      r.walkDecls('display', (d) => {
        if (/flex|grid/.test(d.value)) r.selectors.forEach((sel) => lastCompoundClasses(sel).forEach((c) => set.add(c)));
      });
    });
    return set;
  };
  const hasPseudo = (el, ctx) => (el.attributes.class || '').split(/\s+/).some((c) => ctx.pseudo.has(c));
  const hasClass = (sel, cls) => new RegExp(`\\.${cls.replace(/[-_]/g, '[-_]')}(?![\\w-])`).test(sel);
  const imgNeedsHtml = (el, { rules }) => {
    const own = (el.attributes.class || '').split(/\s+/).filter(Boolean);
    const anc = [];
    for (let n = el.parentNode; n && n.attributes; n = n.parentNode) anc.push(...(n.attributes.class || '').split(/\s+/).filter(Boolean));
    return rules.some((sels) => sels.some((sel) => {
      const last = sel.trim().split(/[\s>+~]+/).pop();
      if (own.some((c) => hasClass(last, c))) return true;                      // .ad-x__photo { … }
      return /^img(?![\w-])/.test(last) && anc.some((c) => hasClass(sel, c));   // .ad-x img { … }
    }));
  };

  const count = (id, key) => { (stats[id] ||= {})[key] = (stats[id][key] || 0) + 1; };

  const html = (id, path, el) => {
    count(id, 'html');
    return { id: hid(path), elType: 'widget', widgetType: 'html', settings: { html: absMedia(el.outerHTML) }, elements: [] };
  };

  function convert(el, id, path, ctx) {
    const t = tag(el);
    if (RAW.has(t)) return html(id, path, el);

    if (HEADING.test(t)) {
      if (!inlineOnly(el) || hasPseudo(el, ctx)) return html(id, path, el);
      count(id, 'heading');
      return { id: hid(path), elType: 'widget', widgetType: 'heading', settings: { title: el.innerHTML.trim(), header_size: t, ...common(el) }, elements: [] };
    }

    if (t === 'img') {
      if (imgNeedsHtml(el, ctx) || !el.attributes.src) return html(id, path, el);
      count(id, 'image');
      const url = absMedia(`"${el.attributes.src}"`).slice(1, -1);
      return {
        id: hid(path), elType: 'widget', widgetType: 'image',
        settings: { image: { url, id: '', alt: el.attributes.alt || '', source: 'library' }, image_size: 'full', ...common(el, ['src', 'alt', 'width', 'height', 'loading', 'decoding']) },
        elements: [],
      };
    }

    if (CONTAINER.has(t)) {
      const kids = el.childNodes.filter((n) => isEl(n) || (n.nodeType === 3 && n.rawText.trim()));
      if (!kids.length) { count(id, 'container'); return { id: hid(path), elType: 'container', isInner: true, settings: containerSettings(el), elements: [] }; }
      if ((!inlineOnly(el) || hasPseudo(el, ctx)) && allInline(el)) return html(id, path, el);
      if (inlineOnly(el)) {
        count(id, 'text');
        const inner = el.innerHTML.trim();
        return { id: hid(path), elType: 'widget', widgetType: 'text-editor', settings: { editor: t === 'p' ? `<p>${inner}</p>` : inner, ...common(el) }, elements: [] };
      }
      count(id, 'container');
      const elements = kids.map((n, i) => {
        if (isEl(n)) return convert(n, id, `${path}/${i}`, ctx);
        count(id, 'text');
        return { id: hid(`${path}/${i}t`), elType: 'widget', widgetType: 'text-editor', settings: { editor: n.rawText.trim() }, elements: [] };
      });
      // Neighbouring HTML widgets become one: sibling selectors (.arrow + .arrow) keep working, and the editor shows less
      const merged = [];
      for (const e of elements) {
        const last = merged[merged.length - 1];
        if (last && last.widgetType === 'html' && e.widgetType === 'html') { last.settings.html += e.settings.html; stats[id].html--; }
        else merged.push(e);
      }
      return { id: hid(path), elType: 'container', isInner: true, settings: containerSettings(el), elements: merged };
    }

    return html(id, path, el);
  }

  // ---- Sections ----
  const sectionEl = {};
  let allCss = '';
  const sectionsDir = join(out, 'sections');
  for (const id of built) {
    const css = await readFile(join(sectionsDir, id, 'section.css'), 'utf8');
    allCss += `\n/* ===== ${id} ===== */\n${bumpCss(absMedia(css))}`;
    const versions = id === '01-hero' ? ['markup.html', 'markup-2.html'] : ['markup.html'];
    for (const file of versions) {
      const el = parse(await readFile(join(sectionsDir, id, file), 'utf8')).childNodes.find(isEl);
      const top = convert(el, id, `${id}/${file}`, { rules: sizingRules(css), pseudo: pseudoClasses(css) });
      top.isInner = false;
      sectionEl[file === 'markup-2.html' ? `${id}#2` : id] = top;
    }
  }

  const tokens = await readFile(join(out, 'global/tokens.css'), 'utf8');
  const bridge = await readFile(join(root, 'src/handoff/elementor-bridge.css'), 'utf8');
  const siteCss = `/* Adamson · site CSS for Elementor (${stamp}). Site Settings → Custom CSS, or the child theme stylesheet. */\n${bumpCss(absMedia(tokens))}\n${allCss}\n\n${bridge}`;
  await writeFile(join(dir, 'adamson-site.css'), siteCss);

  const tpl = (title, type, content, page_settings = {}) => ({ version: '0.4', title, type, content, page_settings });

  // ---- Scripts widget (end of the page): fonts, libraries, section motion, runtime ----
  const scripts =
    `<!-- Adamson motion. Fine to leave here while testing; the dev can move these to the footer / a plugin later. -->\n` +
    `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n` +
    `<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500&display=swap" rel="stylesheet">\n` +
    cdn.map((u) => `<script src="${u}"></script>`).join('\n') +
    Object.values(motion).map((c) => `\n<script>\n${c}</script>`).join('') +
    `\n<script>\n${runtime}</script>\n`;
  const scriptsWidget = { id: hid('scripts'), elType: 'widget', widgetType: 'html', settings: { html: scripts }, elements: [] };

  const pageSettings = { custom_css: siteCss, template: 'elementor_header_footer', hide_title: 'yes' };
  const bodyIds = built.filter((id) => id !== '00-header' && id !== '13-footer');
  const homes = [];
  for (const v of [1, 2]) {
    const content = [...bodyIds.map((id) => (v === 2 && sectionEl[`${id}#2`] ? sectionEl[`${id}#2`] : sectionEl[id])), scriptsWidget];
    const file = `Home-${v}.elementor.json`;
    await writeFile(join(dir, file), JSON.stringify(tpl(`Adamson Home ${v}`, 'page', content, pageSettings)));
    homes.push(file);
  }
  if (sectionEl['00-header']) await writeFile(join(dir, 'Header.elementor.json'), JSON.stringify(tpl('Adamson Header', 'header', [sectionEl['00-header']])));
  if (sectionEl['13-footer']) await writeFile(join(dir, 'Footer.elementor.json'), JSON.stringify(tpl('Adamson Footer', 'footer', [sectionEl['13-footer']])));
  for (const id of built) {
    await writeFile(join(dir, 'sections', `${id}.elementor.json`), JSON.stringify(tpl(`Adamson ${id}`, 'container', [sectionEl[id]])));
    if (sectionEl[`${id}#2`]) await writeFile(join(dir, 'sections', `${id}-2.elementor.json`), JSON.stringify(tpl(`Adamson ${id} (version 2)`, 'container', [sectionEl[`${id}#2`]])));
  }

  const line = Object.entries(stats).map(([id, s]) => `${id}: ${s.container || 0}c ${(s.heading || 0) + (s.text || 0)}t ${s.image || 0}i ${s.html || 0}html`).join('\n  ');
  return { homes, summary: line, stats };
}
