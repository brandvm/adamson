# 12 · Let's connect

Figma: 505:770 (instance of the component "Section / Let's connect" 505:756, the closing CTA used at the foot of every page). 1680 × 996, dark.

At most 996px tall on large screens; the photo moves up with its width so the bottom of the hang stays in view.

## Layers (bottom to top, as in Figma)

1. Photo (1682 × 1122 at -49px): gold hue overlay (`#8b6f4c`, `mix-blend-mode: hue`) and a clear → 70% black fade.
2. "ADAMSON" wordmark (1685 × 284, on the bottom edge), frosted glass: one element masked with `wordmark.svg`. `backdrop-filter` blurs the photo behind it (32px at 1680, scales with the screen), brightens it and takes some colour out; a light tint goes on top. Figma stacks four layers for this (blur 64, white soft-light, `#564E81` at 20%, white soft-light). Browsers mix soft-light differently on a picture this dark, so the values are matched to the colours in Figma's render instead. Do not wrap it in a group with opacity, filter or a blend mode: it would no longer see the photo.
3. Black fade over the top (black to 15%, then clear; Figma's flipped gradient).
4. The line-array hang: a **second copy of the photo, masked** to the hang (`hang-mask.webp`), so it stands above the top fade. Figma's "Subtract" layer exports flattened on a solid tan background, so the mask was keyed out of that export.
5. Bottom fade (513px from y 603, clear → black at 85%).
6. Copy: logo mark, H2, Body M line, Contact Us (`.ad-btn--lg --contrast`), centred from y 80, 28px apart.

## Motion

The same section closes every page, so it makes one gesture and stays quiet otherwise.

| What | Trigger | Timing | Why |
|---|---|---|---|
| "ADAMSON" rises out of the bottom edge: from 70% of its height down and 30% opacity | scrubbed, section top at 60% of the screen → section bottom at screen bottom | `power1.out` over the scrub | The page signs off with the name; it is complete exactly when you reach the end |
| Photo + hang drift 48px (30px on phones), slower than the page | scrubbed, section enters → its bottom reaches the screen bottom | linear to scroll | Same depth as the heroes: a page opens and closes the same way |
| Copy fades in, rising 24px, as one piece | once, section top at 75% of the screen | 0.8s `power3.out` | Brings the eye to the button |
| Contact Us: white → `#e9e2d8` | hover | 0.2s | |

Removed when it went onto every page: the photo's zoom and the line-by-line reveal. They repeated 26 times without saying anything.

Everything lands on the Figma layout when the section's foot reaches the bottom of the screen.

## Phones and tablets (under 992px)

Figma 1907:29088: 460px tall, copy from 48px, title 30px, wordmark inside the 20px margins and 20px off the bottom. The line array is outside the picture on phones and comes into view on tablets, behind the wordmark (the cut-out copy is off here, or it would cover the last letters).

Small laptops (992 to about 1340px): the photo is a little wider than the screen, cut on the left, so it always reaches the bottom.

## Where it is used

Every page except Contact Us (Figma has none there), always just before the footer. In Elementor: save it once as a global section or template and place it on each page.

## Reduced motion

No reveal, no parallax: everything shows in its Figma place. Button hover colour still changes.

## To confirm

- Wording: the homepage and every phone screen say "solve problems", the other desktop screens still say "problem solve". Built with "solve problems" everywhere.
- The hang mask was keyed from a flattened export; on very large screens check its smoky edges against Figma. A clean alpha cut-out from the designer would be better.

## Media (`media/12-connect/`)

- `photo.webp`: concert photo, 2560px wide (source 4096px), 263KB.
- `hang-mask.webp`: alpha mask of the hang, 1680px wide (sized to the photo's top 78.3%).
- `wordmark.svg`: "ADAMSON", white fill, used as a CSS mask.
- `logo-mark.svg`: gold triangle mark.
