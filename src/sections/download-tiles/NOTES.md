# Downloads and Learn online

One section on three pages. Content: `src/download-tiles.ts`.

| Page | Figma | Address | Shows |
|---|---|---|---|
| E Series | 1556:36592 | `#downloads` | 4 files and "View all downloads" |
| FletcherMachine | 927:8337 | `#downloads` | 5 files |
| Training & Education | 1313:17471 | `#learn-online` | 3 picture tiles, black |

The whole row downloads the file; the whole tile opens the page.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Heading, rows, tiles fade in, rising 24px | each at 85% of the screen, once | 0.8s, 0.1s apart | Same arrival as the other sections |
| File name turns gold | hover | 0.2s | Shows the row is a link |
| Picture grows to 104%, the arrow lights up | hover on a tile | 0.8s / 0.2s | The whole tile is a link |

Reduced motion: no arrival, no zoom.

## Differences from Figma

- Tiles: one shade for all three, darker at the bottom, so the text can be read on the light laptop picture.
- Sizes and descriptions are a step darker than Figma's light grey, to be readable.
- Phones: product and size share a line; tiles swipe sideways on phones and tablets (in Figma they are broken: the arrow covers the card).

## To confirm

- All file addresses are missing (`#`), and four FletcherMachine sizes are [TBC].
- "View all downloads" opens Downloads filtered by E Series; the two video tiles open their own group on Videos.
