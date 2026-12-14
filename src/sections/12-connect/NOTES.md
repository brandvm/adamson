# 12 · Let's connect

Figma: 505:770 (instance of the component "Section / Let's connect" 505:756, the closing CTA used at the foot of every page). 1680 × 996, dark.

At most 996px tall on large screens; the photo moves up with its width so the bottom of the hang stays in view.

## Layers (bottom to top, as in Figma)

1. Photo (1682 × 1122 at -49px): gold hue overlay (`#8b6f4c`, `mix-blend-mode: hue`) and a clear → 70% black fade.
2. "ADAMSON" wordmark (1685 × 284, on the bottom edge), three stacked copies as in Figma: white soft-light, `#564E81` at 20%, white soft-light. Drawn as CSS masks (`wordmark.svg`) so the blend modes act on the photo. They are siblings, not grouped: a wrapper would isolate the blend.
3. Black fade over the top (black to 15%, then clear; Figma's flipped gradient).
4. The line-array hang: a **second copy of the photo, masked** to the hang (`hang-mask.webp`), so it stands above the top fade. Figma's "Subtract" layer exports flattened on a solid tan background, so the mask was keyed out of that export.
5. Bottom fade (513px from y 603, clear → black at 85%).
6. Copy: logo mark, H2, Body M line, Contact Us (`.ad-btn--lg --contrast`), centred from y 80, 28px apart.

## Motion

| # | What | Trigger | Timing / easing |
|---|---|---|---|
| 1 | Copy (mark, title, line, button) rises 32px and fades in, 0.1s apart | once, section top at 70% of the screen | 1s `power3.out` |
| 2 | Photo + hang parallax: from 6em lower and scale 1.06 (origin top) to their Figma place, scale 1. Both copies get the same tween, so the hang never slips | scrubbed, section top at screen bottom → section bottom at screen bottom | linear to scroll |
| 3 | Wordmark rises out of the bottom edge: from 70% of its height down and 30% opacity to its place | scrubbed, section top at 60% → section bottom at screen bottom | `power1.out` over the scrub |
| 4 | Contact Us hover: white → `#e9e2d8` (global `.ad-btn--contrast`) | hover | 0.2s |

Everything lands exactly on the Figma layout when the section's foot reaches the bottom of the screen.

POC ideas not used: the POC's glowing gold ring (it was drawn because that Figma version had a ring; the current Figma has none) and the Chladni sand / sound-wave canvases (hero effects, too heavy for a closing CTA).

## Mobile (under 992px)

Section 736px tall; copy from 80px with 20px side margins, title 40px, line wraps to two. The photo is 960px wide (or the screen width, if wider) and placed so the right-hand hang stays in view, from 224px down; the hang copy also fades in over its top 160px (on desktop its top is above the frame). Wordmark spans the width on the bottom edge. Same motion.

## Reduced motion

No reveal, no parallax: everything shows in its Figma place. Button hover colour still changes.

## To confirm

- Contact Us links to the Contact Us page (`#` for now).
- The hang mask was keyed from a flattened export; on very large screens check its smoky edges against Figma. A clean alpha cut-out from the designer would be better.

## Media (`media/12-connect/`)

- `photo.webp`: concert photo, 2560px wide (source 4096px), 263KB.
- `hang-mask.webp`: alpha mask of the hang, 1680px wide (sized to the photo's top 78.3%).
- `wordmark.svg`: "ADAMSON", white fill, used as a CSS mask.
- `logo-mark.svg`: gold triangle mark.
