# 06 · Why Adamson · "Manufactured with passion"

Figma: 463:922 (1680 × 1136). Cards: Card / Stat 488:505 (Image, Raised and Glow backgrounds); arrows: Arrow link 463:1514. Dark section with a gold radial glow from the bottom-left corner.

Fits one screen on desktop: text and cards scale with the screen's height (`font-size: min(1em, max(14px, 100vh / 72))`) and the padding takes up what is left, up to 120px.

Layout at 1680: 120px top and bottom; header (eyebrow, H2, 330px body, secondary button) 440px wide on the left; 2 × 2 grid of 500 × 440 cards, 16px gaps, on the right.

## Motion

| # | What | Trigger / timing / easing |
|---|---|---|
| 1 | Header: eyebrow, title, text, button rise 32px and fade in, 0.08s apart | once at 85% of the viewport; 1s `power3.out` |
| 2 | Cards rise 48px and fade in; cards entering together go 0.12s apart (so 1-2, then 3-4 on a short screen) | once at 88% (ScrollTrigger.batch); 1.1s `power3.out` |
| 3 | Number counts up from 0 to the figure (45, 100, 14, 2,000; prefix/suffix fixed). The digits sit in a box fixed at the final width, right-aligned, so "+ Years" etc. never shift | starts 0.15s after its card; 1.8s `power2.out` |
| 4 | Photo cards: the photo settles from 1.12 to 1 as the card arrives | with its card; 1.8s `power2.out` |
| 5 | Photo parallax: the photo wrapper is 12% taller than the card and drifts -5% → +5% while the card crosses the screen | scrubbed with scroll |
| 6 | Header is `position: sticky` (top 120px) so it holds while the taller grid scrolls past (desktop only) | CSS |
| 7 | Hover a card: photo zooms to 1.05 (1.4s), Raised card lightens to #2a2a2a, Glow card's glow grows 15% (1.2s), arrow circle border brightens and the arrow nudges 3px right (0.5s); all `--ad-ease-out` | CSS hover |

The whole card is clickable: the arrow link's `::after` covers the card. Screen readers get the full figure from a visually hidden span; the animated digits are `aria-hidden`.

## Mobile

- Under 992px: header above the grid (not sticky), 2 columns, cards 416px tall, numbers 56px.
- Under 600px: 1 column, cards 336px tall, numbers 64px, title 40px, 48px arrows. No horizontal overflow at 390px.

## Reduced motion

No reveals, counters or parallax (motion.js returns early; final numbers are in the markup). Hover colour changes stay, without zoom or movement.

## Content to confirm

- Patents description is a placeholder in Figma: "[ Text needs to be provided ]".
- Link targets (all `#` for now), from the Figma annotations: 45+ Years → History & Patents page; +100k ft² → Manufacturing & Innovation; 14+ → History & Patents page, Patents section; 2,000+ → YouTube channel (https://www.youtube.com/c/adamsonsystemsengineering); About Adamson → History & Patents page (marked "needs confirmation").
- The Figma button uses a 5px background blur (the shared token is 10px); kept 5px here.

## Media (`media/06-why-adamson/`)

- `stat-years.webp` (speaker grille, 1400px, 118KB), `stat-shows.webp` (concert, 1400px, 205KB): from 4096px Figma originals, so plenty of resolution.
- `icon-arrow-right.svg` (Figma arrow-right-line, 20px, white).
