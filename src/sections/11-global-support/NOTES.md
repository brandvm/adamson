# 11 · Global support

Figma 1907:28316 (1680 × 852, black). One section on seven pages, always right before Let's connect (before the footer on Contact).

| View | Pages | Title | EMEA pins |
|---|---|---|---|
| `world` | Home | Worldwide support | 2 |
| `regional` | Touring, Installed Sound, Performing Arts, Stadiums & Arenas, Houses of Worship | Regional support | 1 |
| `contact` | Contact | Worldwide support | 3 |

Everything on the map is placed in % of the map box (1494 × 685.7), so dots, ripple, pins and labels scale as one piece. Above 1680px the section stays 852px tall and the map grows to 1661px.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| The map spreads out from Port Perry: a soft-edged circle (`--r` −12% → 110%) | once, map top at 65% of the screen | 2.4s `sine.inOut` | Support goes out from headquarters to the world |
| Ripple: waves run out from headquarters through the map's own dots, across every continent. A dot swells (radius 3.35 → 5.5px) and turns gold as the wave passes, a little weaker further out | from the arrival on, while the map is on screen | a wave every 3.2s, 210px a second: Europe after 2s, Asia Pacific after 4s | Support leaving headquarters and reaching every region. Replaces Figma's three thin rings |
| Each pin, then its label (12px out from the pin), appears as the edge reaches it | same, by distance | 0.6s / 0.7s `power3.out` | Nearest first, Asia Pacific last |
| Title fades in, rising 24px | once, title top at 85% | 0.8s `power3.out` | |
| Label border turns gold, its text white, its pin lifts 6px | hover / focus | 0.3s / 0.5s | Shows which pin the label belongs to |

The ripple is a small canvas over the dots listed in `data-ripple` (their positions are read from `world-dots.svg` at build time). The first version also had a pointer spotlight, breathing glows and endless pulses on every pin; they said nothing about support, so they are gone.

## Smaller screens

- 992–1439px: the map keeps shrinking with the screen (the site's own scale stops at 1440px).
- 992–1199px: the headquarters label reads "Port Perry, Canada", the full text would run off the screen.
- Under 992px: title, map, then a list with one line per region. On phones the map is 145% of the screen, not Figma's 164%, because there the Asia Pacific pin is outside the screen.

## Reduced motion

Everything visible at once; the ripple stands still as three rings of lit dots.

## To confirm

- Links: headquarters opens directions in Google Maps (new tab); the regions go to the contact form. The Figma note says "google maps (get direction link) / Contact Us page" without saying which is for what.
- Home has two EMEA pins and Contact three, all with the same label. If these are offices, each label should name its city.
- The phone screens of the five application pages say "Worldwide support" with two EMEA pins, their desktop screens "Regional support" with one. Built like the desktop.

## Media (`media/11-global-support/`)

- `world-dots.svg`: Figma's "Dots · base", re-encoded from 449KB to 35KB.
- `pin.svg`: the Adamson triangle (65 × 56).
