# 09 · Featured videos · "Behind the Curtain"

Figma: 1907:28266 (1680×1029). Dark section.

On desktop the header stays in view (sticky, 120px from the top) while the cards scroll past.

Layout at 1680: 120px top, 79px bottom. Header 440px wide on the left; an 800px column of three cards on the right, 22px apart. Each card is a 462×260 picture with a centred 52px play button, then eyebrow, title and credit. The videos are in `src/videos.ts`, shared with Touring. Behind: the smoky stage photo at 50% under Figma's two gradients, and the mirrored "Lights" beams top right. Both are placed against the centred 1680 frame (105em), so they hold their place at any width; the section clips them (`overflow: clip`).

## Motion

| # | What | Trigger | Timing / easing |
|---|---|---|---|
| 1 | Header (eyebrow, title, text, button) fades in rising 24px, 0.08s apart | once, header top at 85% of the screen | 0.8s `power3.out` |
| 2 | Cards fade in rising 24px, 0.1s apart | once, each card top at 88% | 0.8s `power3.out` |
| 3 | Parallax: the smoke photo drifts from -48px to +48px across the section's time on screen; the light beams drift -64px → +32px and brighten from 60% to 100% opacity until the section is centred | scroll (scrubbed) | linear |
| 4 | **Card hover / keyboard focus** (CSS): thumbnail zooms to 105% and brightens slightly; the play button grows to 115% and fills gold (`--ad-action-primary`); the card border warms to the gold hover border with a faint gold tint | hover / focus-visible | zoom 0.9s, play 0.6s `--ad-ease-out`; colours 0.4s ease |

The whole card is one link.

## Phones and tablets (under 992px)

Header above; the cards are a row to swipe (native scroll, snaps to a card), picture on top, 280px wide on phones.

## Reduced motion

Everything is visible from the start; no reveals or parallax. Hover still changes colours (border, play button), with no zoom, scale or transition.

## To confirm

- Figma's note on the cards: does each video open in a popup or go to an article page? No video addresses yet, so all go to the Videos page.
- The thumbnails are Figma's stills (900×506 source).

## Media (`media/09-videos/`)

- `stage-smoke.webp`: background photo (2400px wide, 44KB; soft image, so it compresses well)
- `lights.svg`: the three blurred beams (SVG filters), mirrored in CSS with `scale: -1 1`
- `linkin-park.webp`, `linkin-park-from-zero.webp`, `imagine-dragons.webp`: thumbnails, 900px wide
- The play icon is inline SVG in the markup.
