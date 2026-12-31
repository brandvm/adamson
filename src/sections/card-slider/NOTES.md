# Card slider

One section on four pages; the content is in `src/card-slider.ts`, pictures in `media/card-slider/`.

| Page | Figma | What it shows |
|---|---|---|
| Technology, `#patents` | 1112:11562 | The five newest patents in a row |
| Company, `#history` | 1276:27542 | All 13 patents, five per row |
| History & Patents, `#patents` | 1224:15663 | The same 13. Its Figma layer still has an older list of 10 US patents since 1988 |
| Careers, `#life` | 1307:36414 | Five photos: one open wide, the others narrow |

In WordPress, make each patent a post (number, title, year, drawing); Technology shows the newest five. A patent card is one link and opens Espacenet in a new tab.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Header and cards fade in, rising 24px | once, at 85% of the screen | 0.8s `power3.out`, 0.1s apart | Same arrival as the other sections |
| Photos: the next one opens wide, the last one closes, the row slides along | arrow, ← →, click on a photo | 0.8s, `--ad-ease-in-out` (row: `power2.inOut`) | One photo at a time gets the space |
| Swiping row moves one card | arrow, ← → | 0.7s `power3.out` | |
| Arrow dims to 35% | first or last card | 0.2s | Says there is no more |
| Patent drawing grows to 1.04 | hover | 0.8s `--ad-ease-out` | The card is a link |

No autoplay and no loop. Reduced motion: no fades, photos open at once.

The photo row keeps one height (494px) and one length, so nothing below or beside it jumps.

## Phones and tablets

Under 992px all three are rows of 300px cards that swipe, with arrows and a counter; no card opens wide there, as it would move under the finger. Technology's row swipes from 1279px down, Company's grid has three columns from 992 to 1279px.

## Differences from Figma

- The patents' layer is called "active card opens wide", but both frames draw all patents the same size and without arrows. The drawing is followed; only the photos open.
- The counter is new. Careers' Figma layer still holds five old patents after the photos (off the edge on desktop, visible on the phone frame): left out.
- Company on phones: one row of 13 instead of three rows below each other.
- Year and title are one step darker, to be readable at 14px.
