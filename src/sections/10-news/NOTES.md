# 10 · News · "Making Waves"

Figma: 463:1137 (header: Section header 491:1226, Row layout, H1; cards: Card / News 489:149). Light section (`data-theme="light"`, white, black heading). 1680 × 974 at the frame: 120px padding, 64px header → cards, three 504px square cards 16px apart, author/date row 16px below each.

Each card is a single link (`href="#"`; Figma annotation: News → Article Template). **All News** is the secondary button on a light surface (Figma annotation: News page).

## Motion

| # | What | Trigger | Timing / easing |
|---|---|---|---|
| 1 | Header: eyebrow, title and All News rise 40px and fade in, 0.1s apart | once, header top at 85% of the screen | 1s `power3.out` |
| 2 | Cards rise 60px and fade in, 0.12s apart | once, row top at 85% of the screen | 1.1s `power3.out` |
| 3 | With 2, each photo settles from 115% to 100% (on `.ad-news__zoom`) | same, same stagger | 1.6s `power3.out` |
| 4 | Hover / keyboard focus on a card: photo pushes in to 106% (CSS `scale` on the img, separate layer from 3 so they never conflict); the avatar ring turns gold-light | hover (pointer devices only) / focus-visible | 1.2s `--ad-ease-out` in and out; ring 0.2s |
| 5 | All News: secondary-button hover (gold-tinted fill and border) | hover | 0.2s ease |

## Mobile (< 992px)

Header stacks (title at 56px, button below). The cards become a full-bleed horizontal scroller with scroll-snap, each card `min(82vw, 416px)` wide, content aligned to the page margin, no scrollbar. Card titles drop to 24px, card padding 24px. No page overflow at 390px.

## Reduced motion

`motion.js` returns early: everything visible, no reveals. The hover zoom is off (`.ad-reduced` / `prefers-reduced-motion`).

## To confirm

- Card 1 and 3 photos come from 768 × 1024 sources (≈1.5× at the 504px display), slightly soft on retina at large widths. Higher-res originals would help.
- Articles, dates and links are static placeholders; in Elementor this should be a Posts / Loop Grid of the latest 3 news posts, using this card as the loop item.
- The hover zoom and gold avatar ring are motion additions, not in Figma.

## Media (`media/10-news/`)

- `software-firmware.webp` (768w), `warsaw-theatre.webp` (1008w, from a 1920 × 2560 source), `d-block-europe.webp` (768w): card photos, portrait sources center-cropped square by `object-fit: cover` as in Figma.
- `adamson-mark.svg`: the small gold Adamson mark in the author avatar.
