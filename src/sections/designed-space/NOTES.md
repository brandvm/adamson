# Designed for the space

One section on three pages; the texts are in `src/designed-space.ts`, the photos in `media/designed-space/`. Figma: Performing Arts 1907:108588, Stadiums & Arenas 1907:109532, Houses of Worship 1907:110394 (phones 1907:109083, 1907:110048).

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Heading and points fade in rising 24px; the photo comes with the heading | once, each at 85% of the screen | 0.8s `power3.out`, 0.1s apart | The points are read one after another |

The photo stays still: parallax is kept for the heroes. Nothing is a link, so nothing reacts to the mouse. Reduced motion: no arrival.

## Layout

- The photo is 600px tall at 1680 and grows with the text if a page gets more or longer points.
- Under 992px: one column, the photo last, as in Figma.
