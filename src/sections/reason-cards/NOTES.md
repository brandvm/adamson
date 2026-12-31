# Reason cards

"Why work at Adamson" on Careers (Figma 1218:15536, layout `grid`) and "Quality & Performance" on Manufacturing (1307:36047, layout `row`). Content: `src/reason-cards.ts`. The look of "Why Adamson" on the homepage. The number of open positions is counted from `src/jobs.ts`.

On desktop the `grid` layout fits one screen, and its heading stays in view (sticky) if the cards are taller. A card with an address is one link, with an arrow; without one it has no arrow.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Items fade in, rising 24px | each at 85% of the screen, once | 0.8s, 0.1s apart | Same arrival as the other sections |
| Numbers count up from 0 (Careers; not "6") | with their card | 1.8s, starts 0.15s after the card | Same as the homepage |
| Photo zooms to 104%, arrow border brightens | hover on a linked card | 0.8s / 0.2s | Shows the card is a link |

Reduced motion: final numbers at once, no fades or zoom.

## Differences from Figma

- Photos stand still: no parallax or zoom on arrival, unlike the homepage.
- Craftsmen and Years have no link: their arrows are hidden in Figma.
- The array photo is stretched sideways in Figma; here it keeps its shape.
- Phones: Careers shows all four cards in one column (Figma has two outside the frame). Quality is a row to swipe.
