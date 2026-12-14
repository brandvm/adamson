# Adamson homepage · developer handoff

Exported {{DATE}} from the motion prototype (live: https://brandvm.github.io/adamson/ · source: https://github.com/brandvm/adamson).

**Open `Home-1.html` and `Home-2.html` first.** They are the homepage running on exactly the files in this folder, so what you see there is what the Elementor build should match, including motion and scroll feel. They differ only in the preloader: 1 is the Adamson logo, 2 is three words. Confirm with Brand Vision which one to build (`sections/01-hero/markup.html` is 1, `markup-2.html` is 2; the CSS and motion are shared).

## What's here

| Path | Use in WordPress / Elementor |
|---|---|
| `global/tokens.css` | Site Settings → Custom CSS (or the child theme stylesheet). Colours, type styles (`ad-h1`…), buttons (`ad-btn`), scaling. Load before the section CSS. |
| `global/motion-runtime.js` | Footer script on every page, **after** the libraries and section scripts below. |
| `sections/<id>/markup.html` | The section's HTML. Rebuild it as an Elementor container with the same classes and the `data-section` attribute on the outer element, or paste it into an HTML widget. |
| `sections/<id>/section.css` | That section's CSS. Every class is prefixed `ad-`, so it can live in global custom CSS. |
| `sections/<id>/motion.js` | That section's motion. Footer script, after the libraries, before the runtime. |
| `sections/<id>/NOTES.md` | Motion spec: triggers, timing, easing, mobile and reduced-motion behaviour. |
| `MOTION.md` | All the NOTES in page order. |
| `media/` | Images and video. Upload to the media library and swap the `media/…` paths. |

Sections in this export:

{{SECTIONS}}

## Scripts, in this order (footer)

```html
{{CDN}}
<!-- each sections/<id>/motion.js -->
<!-- global/motion-runtime.js -->
```

GSAP and all its plugins are free for commercial use. Lenis provides the smooth scroll; the runtime skips it for visitors with reduced motion turned on.

## Rules that keep the motion working

- Keep the `data-section="<id>"` attribute on each section's outer element: the runtime finds sections by it.
- Keep the class names: the motion scripts select by them.
- Sizes are in `em` and scale with the viewport through the body font-size (`tokens.css` → Scaling). Set Elementor's widget font sizes to `em`, or leave them to the classes.
- Large screens (iMac): the client asked for a 15–20% smaller interface, so above 1680px `em` grows more slowly than the content width, reaching 17.5% smaller at 2240px. To adjust it, change only `--ad-size-large` in `tokens.css`. Sizes written as `calc(n * var(--ad-layout))` follow the content width instead: keep them that way.
- Don't turn on Elementor's own entrance animations or sticky options on these sections: motion is handled by the scripts.

## Line breaks

`global/tokens.css` sets `text-wrap: pretty` on the body (no short last lines) and `text-wrap: balance` on every heading and `.ad-h1`–`.ad-h6` / `.ad-quote` class. In Elementor, add the same two rules to the site's global custom CSS.
