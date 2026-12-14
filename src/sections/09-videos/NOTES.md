# 09 · Featured videos · "Behind the Curtain"

Figma: 463:1072 (1680×1029). Cards: Card / Video 489:241. Section header: Stacked, H2 (491:1246). Dark section.

On desktop the header stays in view (sticky, 120px from the top) while the cards scroll past.

Layout at 1680: 120px top, 79px bottom (makes the frame's 1029). Header 440px wide on the left; a 756px column of three cards on the right, 22px apart. Each card is a 351×260 thumbnail with a centred 52px play button, then the details (28px padding: eyebrow, H5 title, credit, hairline, duration). Behind: the smoky stage photo at 50% under Figma's two gradients, and the mirrored "Lights" beams top right. Both are placed against the centred 1680 frame (105em), so they hold their place at any width; the section clips them (`overflow: clip`).

## Motion

| # | What | Trigger | Timing / easing |
|---|---|---|---|
| 1 | Header (eyebrow, title, text, button) rises 32px and fades in, 0.08s apart | once, header top at 85% of the screen | 1s `power3.out` |
| 2 | Cards rise 56px and fade in, 0.12s apart; each thumbnail settles from 112% to 100% scale | once, each card top at 88% | cards 1.1s `power3.out`; thumbnails 1.6s `power2.out` |
| 3 | Parallax: the smoke photo drifts from -48px to +48px across the section's time on screen; the light beams drift -64px → +32px and brighten from 60% to 100% opacity until the section is centred | scroll (scrubbed) | linear |
| 4 | **Card hover / keyboard focus** (CSS): thumbnail zooms to 105% and brightens slightly; the play button grows to 115% and fills gold (`--ad-action-primary`); the card border warms to the gold hover border with a faint gold tint; a gold line draws left to right over the hairline above the duration | hover / focus-visible | zoom 0.9s, play 0.6s `--ad-ease-out`; colours 0.4s ease; line 0.8s `--ad-ease-out` |

The whole card is one link (`href="#"`).

## Mobile

- Under 992px: the header stacks above the cards (title at 40px), cards full width, 16px apart; the thumbnail stays on the left at 46% of the card (351:260).
- Under 640px: each card stacks, a 16:9 thumbnail on top of the details.
- No horizontal overflow at 390px. The beams move further right; the smoke covers the full section height.

## Reduced motion

Everything is visible from the start; no reveals or parallax. Hover still changes colours (border, play button, gold line), with no zoom, scale or transition.

## To confirm

- Figma's note on the cards: does each video open in a popup (lightbox player) or go to an article page? All links are `#` for now; no players are embedded.
- "View More Videos" goes to News filtered to Videos (Figma link annotation).
- The thumbnails are Figma's stills (900×506 source).

## Media (`media/09-videos/`)

- `stage-smoke.webp`: background photo (2400px wide, 44KB; soft image, so it compresses well)
- `lights.svg`: the three blurred beams (SVG filters), mirrored in CSS with `scale: -1 1`
- `linkin-park.webp`, `linkin-park-from-zero.webp`, `imagine-dragons.webp`: thumbnails, 900px wide
- The play icon is inline SVG in the markup.
