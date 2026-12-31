# Specifications

Three tabs on the product pages. Content: `src/specifications.ts`.

| Page | Figma | Tabs |
|---|---|---|
| VGt | 941:8877, 1012:10028, 1012:10156 | Specifications, Accessories, Downloads |
| XG8 | 1069:10268, 1087:10501, 1087:10741 | Specifications, Works with, Downloads |

A tab can hold a drawing with a table, groups of accessories, charts per series, or files. The Downloads button in the hero links to `#downloads`: `motion.js` opens that tab and scrolls to the section. It works from other pages too (`…/vgt#downloads`).

"Download series brochure" is optional: only show it when the series has its own brochure (Figma note). "View all downloads" opens Downloads filtered by this series (`?product=`).

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Tabs and content fade in, rising 24px | at 85% of the screen, once | 0.8s, 0.1s apart | Same arrival as the other sections |
| New content fades in from the side of its tab, 24px | click, arrow keys | 0.35s | Shows which way you went, without waiting |
| Drawing stays on screen while the table scrolls | scroll (`position: sticky`) | – | Figma layer "sticky" |

Reduced motion: tabs switch at once.

## Differences from Figma

- Grey labels are `--ad-text-secondary`, a step darker, to be readable at 14px.
- XG8's table rows have the same 8px side padding as VGt's (0 in Figma).
- "View all downloads" has an arrow instead of a download icon: it opens a page.
- "Works with": three charts to a row between 992px and 1439px. Download cards: two to a row under 1200px, so the longest button fits.
- Phones: all three tabs fit in one row; Figma shows only the first.
