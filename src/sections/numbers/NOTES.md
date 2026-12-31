# Numbers on a photo

One section on five pages; the texts are in `src/numbers.ts`.

| Page | Figma | Title |
|---|---|---|
| Touring and Festivals | 1907:106653 | Touring Highlights |
| Installed Sound | 1907:107674 | Installed Sound Highlights |
| Performing Arts | 1907:108483 | Why Adamson for Performing Arts |
| Stadiums & Arenas | 1907:109360 | Why Adamson for Stadiums & Arenas |
| Houses of Worship | 1907:110292 | Why Adamson for Houses of Worship |

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Heading, then the numbers left to right, fade in rising 24px | once, top at 85% of the screen | 0.8s `power3.out`, 0.1s apart | One number at a time, in reading order |

The numbers don't count up: IP55 or 50 Hz are not amounts that grow, and counting delays the reading. The photo stands still; parallax stays with the heroes.

## Phones and tablets (under 992px)

As in Figma: 360px tall or more if the text needs it, and the numbers are a row to swipe (native scroll, snaps to a number).

## Reduced motion

No arrival.

## To confirm

- XX: numbers missing in Figma. Installed Sound: XG amplifiers. Performing Arts: three dB values. Houses of Worship: three of the four.
- Houses of Worship: Figma still has the Stadiums & Arenas title and text. The title is corrected here, the text is not.

## Media (`media/numbers/`)

The page's photo, 2400px wide, named after the page id. `stadiums-arenas` is only 1440px in Figma.
