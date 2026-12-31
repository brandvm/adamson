# Product card slider

One section on eight pages; what each shows is in `src/product-sliders.ts`.

| Page | Figma | Title | Cards |
|---|---|---|---|
| E Series (black) | 1907:30874 | Powered by | 4, with a note under each |
| VGt | 1907:64890 | Related products | 3, no arrows: they all fit |
| XG8 | 1907:100694 | Related products | 3, no arrows |
| Touring and Festivals | 1907:106675 | Series used in touring | 4 |
| Installed Sound | 1907:107625 | Built for installation | 4 |
| Performing Arts | 1907:108512 | The Warsaw Theatre system | 5 |
| Stadiums & Arenas | 1907:109410 | Systems for arenas | 4 |
| Houses of Worship | 1907:110315 | Built for installation | 4 |

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Cards arrive from the right, 96px, one after another | once, row top at 85% of the screen | 0.9s `power3.out`, 0.08s apart | Shows which way the row moves |
| Header fades in, rising 24px | once, header top at 85% | 0.8s `power3.out` | |
| Row moves one card | arrow, or letting go of a mouse drag | 0.7s `power3.out` | Quick clicks add up |
| Arrow dims to 35% | at that end of the row | 0.2s | Says there is no more |
| Product grows to 1.04 | card hover or keyboard focus | 0.8s `--ad-ease-out` | The whole card is a link |

No autoplay and no loop: people compare the figures on these cards, so the row only moves when they move it.

The row is a normal sideways scroller with scroll snap. Swipe, trackpad and keyboard work without the script.

## Phones and tablets (under 992px)

Header stacks, 300px cards, swipe or arrows. The cards are 320px tall instead of Figma's 420px: at 420px the picture has to be cut so much that most products lose their sides.

## Reduced motion

No arrival, no zoom; the arrows jump.

## To confirm

- Links: only VGt and XG8 have a page here (the templates), so the other loudspeakers and amplifiers lead to those. E-Rack leads to Electronics until it is decided whether racks get pages.
- Houses of Worship: the text names IS7, IS118 and E218, the cards show IS5c, IS7p, IS10 and IS118.
- Touring: the title says "Series" and the text names E-Series and S-Series, the cards are four Vergence Group products.
- XG8 reads "8 channels / 16000 W" on Installed Sound and "8 channels · 2RU / 16,000 W" elsewhere; the second is used.

## Media (`media/product-cards/`)

One 1008 × 840 picture per product, with Figma's crop, exposure and gold glow baked in. `e-rack.webp` comes from a small photo (800px) and is soft: a larger one is needed.
