# 08 · Trusted by top engineers

Figma: 463:1002 (1680 × 1115). Quote cards are the Figma component "Card / Quote" 489:308 (Quote / Name / Role text, "Video button" toggle). Dark section.

Fits one screen on desktop: text and cards scale with the screen's height (`font-size: min(1em, max(14px, 100vh / 72))`) and the padding takes up what is left, up to 120px.

Layout: 120px top and bottom, section header (eyebrow, H2, secondary "User Recommendations" button, bottom-aligned), 60px, then one 723px row: a photo testimonial card + a 2 × 2 grid (stat card, three quote cards), 16px gaps, 20px radius, 1px `--ad-border-subtle`.

## Motion

| # | What | Trigger | Timing / easing |
|---|---|---|---|
| 1 | Eyebrow, title, button, then each card rise 40px and fade in, 0.1s apart | once, as each reaches 85% down the screen (`ScrollTrigger.batch`) | 1s `power3.out` |
| 2 | Feature photo settles from 112% to 100% scale as its card comes in (origin 50% 30%) | with #1 | 1.8s `power3.out` |
| 3 | Stat card: the four avatars slide in from 12px left, 0.08s apart; "27" counts up from 0 | with the stat card's reveal, +0.2s | avatars 0.7s `power3.out`; count 1.6s `power2.out` |
| 4 | Feature photo parallax: drifts up 3em (48px at 1680) while the card crosses the screen. The photo's bottom edge sits under the dark end of the gradient, so no seam shows | scroll, scrubbed | linear |
| 5 | Hover any card: border goes from 10% to 20% white (0.5s); the gold quote mark lifts 4px (0.6s). Grid cards' background warms very slightly (#070605) | hover | `--ad-ease-out` |
| 6 | Hover the feature card: photo zooms to 104% | hover | 1.4s `--ad-ease-out` |

The photo has three layers, so that each transform belongs to one owner: `.ad-trust__media` (GSAP parallax), `.ad-trust__zoom` (CSS hover `scale`), `.ad-trust__photo` (GSAP reveal zoom). GSAP writes `scale: none` inline on what it animates, so a CSS hover `scale` can't share an element with it.

Buttons use the global `.ad-btn--secondary` hover.

## Mobile (< 992px)

Header stacks (title 40px, button below). The feature card goes full width, 512px tall (448px under 640px). The grid is 2 columns at 640–991px and 1 column below, cards 272px minimum with 24px padding. Motion is the same. Checked at 390px: no horizontal overflow.

## Reduced motion

`motion.js` returns at once: everything is visible and static, "27" shows as is. The hover border/background changes stay; the zoom and quote-mark lift are switched off.

## To confirm with the designer

- **Row width**: in Figma the row is 648 + 16 + 856 = 1520px, 24px short of the 1544px content width, so the cards' right edge doesn't line up with the header button. Here the two columns keep Figma's 648 : 856 ratio and fill the content width (659 / 869px at 1680). Easy to revert: set `.ad-trust__row` to `width: 95em`.
- The **avatars** in Figma repeat one image (4th = 2nd), and avatars 1 and 3 look the same. Real headshots of the 27 engineers are needed.
- **Feature photo** is 1200 × 801 from Figma; it's shown at ~695px wide, so fine at 1x, slightly soft on 2x screens. A larger original would help.
- "Watch Video" buttons link to `#` (Figma note: "Depends on Review"). "User Recommendations" should go to the News page, User Recommendations section.
- POC check: the POC's "Heard At" marquee isn't part of this Figma section, so it isn't used here.

## Media (`media/08-trusted/`)

- `pab-boothroyd.webp`: feature photo, 1200 × 801, q80 (118KB)
- `avatar-1/2/3.webp`: 104 × 104 (2x of 52), each with its 3px black ring baked in, as in Figma
- The gold quote mark is inline SVG in `Section.astro` (`currentColor`, set to #8b6f4c in CSS)
