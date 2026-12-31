# Key features

Picture cards on the product pages: VGt (Figma 1825:212942) and XG8 (1069:10127). Content: `src/key-features.ts`. In WordPress, make it a repeater on the product.

The grid follows the number of cards by itself, with no setting: 1 = whole width, 2 = halves, 3 = wide + 2, 4 = four in a row, 5 = wide + 2 then 2 wide, 6 = wide + 2 then 2 + wide (Figma 1837:24671 to 24951). The rules count the `li` elements in `section.css`, so in a loop the cards must be direct children of the grid.

A wide card takes a 1520 × 800 picture, a narrow one 752 × 800. Exposure and crop are already in the pictures; the dark shade at the bottom is CSS.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Heading and cards fade in, rising 24px | each at 85% of the screen, once | 0.8s, 0.1s apart | Same arrival as the other sections |
| Description opens under the title, the picture dims a little | hover or keyboard focus | 0.4s | Figma note "On hover": the grid stays calm, the detail is there when wanted |

Touch screens and everything under 992px always show the description. The pictures don't zoom, because the cards are not links. Reduced motion: no arrival, the description appears at once.

## Differences from Figma

- Titles and "Connectivity" follow the notes on the VGt cards ("Autolock rigging", "Daisy-chained connections"); the drawn cards say "Autolock rigging · single engineer" and "Connections · Daisy-chained power, audio and Milan network", which would repeat the hover text.
- Figma's card widths differ by up to 8px from row to row; here all rows line up.
- Phones: one column. In Figma the wide pictures fill half the card and the last two VGt cards run off the screen.
