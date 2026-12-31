# 03 · Technology · "Adamson’s Technology"

Figma: 463:894 (cards: Card / Feature 486:568); open cards from the review page: 1342:1406, 1342:1421, 1342:1429. Light section (`data-theme="light"`, white, black heading).

## Motion

| # | What | Trigger / timing |
|---|---|---|
| 1 | Title, line, button and the three cards rise 40px and fade in, 0.1s apart, 1s `power3.out` | once, when each reaches 85% down the screen |
| 2 | **Hover to open**: hovering (or keyboard-focusing) a card opens it; the last one opened stays open. Transducers is open to start | hover / focus |
| 3 | Widths: cards are `flex-grow` 760 (open) / 376 (closed) with 16px gaps, so at 1680 they are exactly 760 / 376 / 376 px, and they animate together: 0.7s `cubic-bezier(0.65, 0, 0.35, 1)` | 0.7s |
| 4 | Picture: closed cards' picture (photo, glows, render) sits at 40% opacity, open at 100% (0.7s). The render keeps the card's height and its proportions; only its position across the card moves (`left`, same 0.7s curve), so it never rescales | 0.7s |
| 5 | Copy: eyebrow and title always show. The title has one fixed width in both states (a closed card's text width: 312px at 1680), so it never re-wraps on hover. The description and **Learn More** button open below the title (`grid-template-rows 0fr → 1fr`, 0.7s), then fade and rise 12px in (0.5s / 0.7s, after 0.25s). Closing, they fade out in 0.25s. The text keeps a fixed 535px width so it never re-wraps while the card changes width | 0.7s |
| 6 | Touch on desktop widths: tapping a closed card opens it instead of following its link | tap |

- Under 992px the cards stack, all open, 448px tall; no hover.
- Reduced motion: the cards still open on hover, instantly.
- The site header turns light (white glass, dark text and icons, black Contact Us) while this section is under it. See 00-header.

## Copy to confirm

The line under the title is a placeholder in Figma ("One short line that explains the section."); the one here is from the Technology page's hero.

Figma only has the open-state text for Transducers. The Amplification and Software descriptions are placeholders taken from existing copy (the Electronics category and the POC's software card).

## Media (`media/03-technology/`)

From Figma (WebP, alpha kept): `<card>-bg.webp` is the photo, `<card>.webp` the product render, both 1672px wide. The photo has the product in it too, so the pair must come from the same Figma crop: they sit exactly on top of each other (`--x-open` / `--x-closed`).
