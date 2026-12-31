# Adamson · motion prototype

The Adamson site, built section by section so the team can review motion before the design, this
prototype and the Elementor code go to the developer.

**What it is for:** on past projects, impressive animation added up to too much and gave the design little
meaning. Here every piece of motion has to earn its place: it should help someone understand the product,
see where they are, or notice what matters. If a section reads just as well without it (`?reduced`), cut it.
Judge motion on the whole page as well as section by section.

- **Live:** [home](https://brandvm.github.io/adamson/) (logo preloader) · [home with the five-word preloader](https://brandvm.github.io/adamson/2/) · [sitemap](https://brandvm.github.io/adamson/sitemap/), the way into every page · [homepage sections](https://brandvm.github.io/adamson/sections/)
- **Design:** [Figma · Home](https://www.figma.com/design/Z9vjuAohqnHDLjOBc5ZQBb/Adamson?node-id=463-596)
- **Earlier studies:** [brandvm/adamson-poc](https://github.com/brandvm/adamson-poc) ([live](https://brandvm.github.io/adamson-poc/))

## Reviewing

Every push to `main` deploys in about a minute.

- Add `?review` to any URL to show the review bar (it is hidden by default so pages look final). The preloader plays on every page load; `?skip` opens straight on the hero.
- **Full page / Sections** switch between the whole homepage and the list of sections (each can be opened on its own at `/s/<id>/`).
- **Smooth scroll** turns Lenis off and on (`?nosmooth`).
- **Reduced motion** shows what visitors with reduced motion get (`?reduced`).
- The fps counter shows jank. Press **H** to hide the bar for screen recordings.

## Running it locally

```bash
npm install
npm run dev        # http://localhost:4321/adamson/
npm run export     # builds, then writes the handoff to export/
```

## How it's built

Astro is only the frame: every section is plain HTML, CSS and JS that maps onto one Elementor section.

```
src/site.ts                  every page: address, parent, Figma frame
src/sections/registry.ts     homepage order, Figma node and status of each section
src/sections/<id>/
  Section.astro              markup; imports ./section.css
  section.css                styles; every class prefixed ad-
  motion.js                  export default function init(root, { gsap, ScrollTrigger, lenis, reduced })
  NOTES.md                   motion spec for the developer
src/styles/tokens.css        Figma variables, type styles, buttons, em scaling
src/scripts/motion.ts        GSAP + ScrollTrigger + Lenis, runs each section's motion.js
src/handoff/                 the runtime and README that go into the export
scripts/export.mjs           builds the handoff
```

### Page structure

```
body
  div.ad-page [data-page]                page wrapper
    a.ad-skip                            skip link, visible on keyboard focus
    header.ad-header                     same on every page
    main.ad-main #content                main wrapper
      section.ad-<name> [data-section]   full width: background, spacing
        div.ad-container                 content width (1544px at 1680)
    footer.ad-footer                     same on every page
```

`src/components/SitePage.astro` holds it. In Elementor, header and footer are Theme Builder templates and a page
holds only what is inside `main`. All pages are listed in `src/site.ts`; link with `url('<id>')`.

### Adding a section

1. Create `src/sections/<id>/` with the four files above (copy `00-header`).
2. In `registry.ts`, import `Section.astro`, set `component`, and set `status` to `in-progress`.
3. Open a branch and a pull request per section, so review comments stay with the section.

Rules that keep sections portable to Elementor:

- Plain HTML in `Section.astro`: no client frameworks, and no Astro-scoped `<style>` (use `section.css`).
- `motion.js` imports nothing. It gets GSAP, ScrollTrigger and Lenis as arguments, because on the WordPress site they come from the CDN. The export fails if it finds an `import`.
- Sizes in `em` (1em = 16px at the 1680px Figma frame); use the `--ad-*` tokens.
- Column positions, and anything that must line up with a full-width picture, in `calc(n * var(--ad-layout))` (n = Figma px / 16). Above 1680px `em` grows more slowly than the layout, so the interface is 17.5% smaller on iMacs (client request) while the content width stays the same. See `tokens.css` → Scaling.
- Respect `reduced`: give the resting state, with no scroll-driven or looping motion.
- Media goes in `public/media/<id>/`, compressed (WebP/AVIF images, H.264 + WebM video).

## Handoff export

`npm run export` writes `export/adamson-handoff/` and a dated zip, in two folders plus a README for the developer:
`elementor/` (importable Elementor Pro templates, and each page as a single HTML file) and `other/` (`Home-1.html` /
`Home-2.html` running on the handoff files, global tokens and runtime, a folder per built section with markup, CSS, motion
and notes, the media, `MOTION.md`). CI builds the same zip on every push: see the **adamson-handoff** artifact on the workflow run.

The export also writes `elementor/` (importable Elementor Pro templates: both homepages, header, footer, one per
section, and the site CSS). `scripts/export-elementor.mjs` converts each section's markup to flexbox containers,
Heading / Text Editor and HTML widgets; `src/handoff/elementor-bridge.css` is the CSS that neutralises Elementor and theme
defaults. When a section's markup changes, just re-run the export. Developer instructions are in `src/handoff/README.md`.
