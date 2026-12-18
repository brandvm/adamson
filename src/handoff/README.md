# Adamson homepage · developer handoff

Exported {{DATE}} from the motion prototype (live: https://brandvm.github.io/adamson/ · source: https://github.com/brandvm/adamson).

**Two folders: `elementor/` (the Elementor templates, plus each page as a single HTML file) and `other/` (the plain-code version: markup, CSS, motion, media).**

**Open `other/Home-1.html` and `other/Home-2.html` first.** They are the homepage running on exactly the files in this folder, so what you see there is what the Elementor build should match, including motion and scroll feel. They differ only in the preloader: 1 is the Adamson logo, 2 is five words. Confirm with Brand Vision which one to build (`other/sections/01-hero/markup.html` is 1, `markup-2.html` is 2; the CSS and motion are shared).

**Single-file versions:** `elementor/Home-1-single.html` and `elementor/Home-2-single.html` are the same pages as one file each (CSS, scripts and markup inline). Images and video load from the live site, so they need an internet connection but nothing else: email them, open them anywhere. `other/Home-1.html` / `other/Home-2.html` use the local `other/media/` folder instead and work offline.

## Elementor templates (start here to build)

`elementor/` holds the homepage already built as Elementor templates (flexbox containers, Elementor Pro). Nothing to rebuild by hand.

1. **Templates → Saved Templates → Import Templates**: import `Home-1.elementor.json` or `Home-2.elementor.json` (pick one), `Header.elementor.json` and `Footer.elementor.json`.
2. Create a page from the Home template (it sets the *Elementor Full Width* page layout and hides the title). Header and Footer are theme-builder templates: **Templates → Theme Builder**, set the display condition to the whole site. If the page still shows the theme's own header or footer, switch it off in the theme.
3. Each section is also a template of its own in `elementor/sections/`, to re-import one section after a design change.
4. `elementor/adamson-site.css` is the same CSS that is in the Home template's **Page Settings → Custom CSS**. To use it site-wide, paste it in **Site Settings → Custom CSS** instead and clear the page one.

How it is built (hybrid): headings and plain text are native Heading / Text Editor widgets; anything with its own layout or behaviour (video, forms, buttons, SVG, lists, the sliders) is an HTML widget holding the prototype's markup. Every element keeps its `ad-` class and the sections keep `data-section`, so the motion works unchanged. The last widget on the page holds the scripts (fonts, the three libraries, each section's motion and the runtime); it can be moved to the footer.

Things to know:

- **Elementor Pro is required** for the *Attributes* (`data-*`, `style`, `aria-*`), the page Custom CSS and the Header/Footer templates.
- The CSS is written to win over Elementor's and the theme's defaults (`:not(.ad--)` is an inert class that only raises specificity), and `elementor-bridge.css` neutralises container padding/gap/flex defaults on the `ad-` elements. It was checked on Hello Elementor; a heavier theme may need more resets.
- Change a section by editing the HTML in its widget or the CSS, not through the panel's Style tab: the panel can be overridden by the section CSS on the same properties.
- The editor shows the sections at rest (motion is switched off there and the hero preloader is hidden). Judge motion on the front end.
- Media (images, video, posters) in the templates point at `https://brandvm.github.io/adamson/media/`, so the page works straight after import. Elementor does not copy files referenced inside HTML widgets, so before launch upload `media/` to the site and replace that base URL (a search-and-replace on the exported JSON before import does it in one go).

## What's here

| Path | Use in WordPress / Elementor |
|---|---|
| `other/global/tokens.css` | Site Settings → Custom CSS (or the child theme stylesheet). Colours, type styles (`ad-h1`…), buttons (`ad-btn`), scaling. Load before the section CSS. |
| `other/global/motion-runtime.js` | Footer script on every page, **after** the libraries and section scripts below. |
| `other/sections/<id>/markup.html` | The section's HTML. Rebuild it as an Elementor container with the same classes and the `data-section` attribute on the outer element, or paste it into an HTML widget. |
| `other/sections/<id>/section.css` | That section's CSS. Every class is prefixed `ad-`, so it can live in global custom CSS. |
| `other/sections/<id>/motion.js` | That section's motion. Footer script, after the libraries, before the runtime. |
| `other/sections/<id>/NOTES.md` | Motion spec: triggers, timing, easing, mobile and reduced-motion behaviour. |
| `other/MOTION.md` | All the NOTES in page order. |
| `other/media/` | Images and video. Upload to the media library and swap the `media/…` paths. |

Sections in this export:

{{SECTIONS}}

## Scripts, in this order (footer)

```html
{{CDN}}
<!-- each other/sections/<id>/motion.js -->
<!-- other/global/motion-runtime.js -->
```

GSAP and all its plugins are free for commercial use. Lenis provides the smooth scroll; the runtime skips it for visitors with reduced motion turned on.

## Rules that keep the motion working

- Keep the `data-section="<id>"` attribute on each section's outer element: the runtime finds sections by it.
- Keep the class names: the motion scripts select by them.
- Sizes are in `em` and scale with the viewport through the body font-size (`tokens.css` → Scaling). Set Elementor's widget font sizes to `em`, or leave them to the classes.
- Large screens (iMac): the client asked for a 15–20% smaller interface, so above 1680px `em` grows more slowly than the content width, reaching 17.5% smaller at 2240px. To adjust it, change only `--ad-size-large` in `tokens.css`. Sizes written as `calc(n * var(--ad-layout))` follow the content width instead: keep them that way.
- Don't turn on Elementor's own entrance animations or sticky options on these sections: motion is handled by the scripts.

## Line breaks

`other/global/tokens.css` sets `text-wrap: pretty` on the body (no short last lines) and `text-wrap: balance` on every heading and `.ad-h1`–`.ad-h6` / `.ad-quote` class. In Elementor, add the same two rules to the site's global custom CSS.
