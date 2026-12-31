# 02 · Product categories

Figma: 712:7946 (Loudspeakers), 712:8109 (Electronics), 712:8165 (Software), 712:8200 (Immersive).
The first category's way in is ported from the POC study brandvm.github.io/adamson-poc/category-scroll.

A slider of four full-screen categories, straight after the hero: it rises, pins, and the scroll goes through the slides. After the last one the page moves on.
(An intro sentence with hoverable words came before it until 2026-12-14; it is in the git history, PR #28.)

## Motion (desktop, 992px and up)

| # | What | Trigger / timing |
|---|---|---|
| 1 | **Way in**: the slider rises on a drum curve. With `d` = 1 just below the screen, 0 pinned and `t = smoothstep(d)`: scale `1 − 0.28·t`, `rotateX(14°·t)`, `translateZ(−6em·t)` under `perspective(150em)`, corners `1.25em`. Over the last 0.6 screen it eases to a stop (`2u² − u³`) | scroll |
| 2 | **Pinned**: the stage is sticky inside `.ad-cats__slider` (412vh: about three screens of scroll). Each slide takes 1/4.45 of that, about 70vh, so a normal scroll moves one slide; the last stays 45% longer (`ROOM`) | scroll |
| 3 | **Slide change**: when the scroll reaches the next slide's part, the old picture goes dark (0.55s) while the new one comes up (0.9s, from 0.2s in), growing from 95% to full size (1.2s `power2.out`). A change always finishes; after fast scrolling or clicking it then goes straight to the latest slide | scroll, timed |
| 4 | **Copy**: the old word, text and cards clear in 0.25s. From 0.5s in, the big word sharpens out of a blur letter by letter (0.9s each, 55ms apart); title, text, meta, buttons and cards rise 1.25em and fade in (0.7s fade, 0.9s rise `--ad-ease-out`, 70ms apart) | slide change |
| 5 | **Tabs**: the active tab's 1px line fills with the scroll through its slide. While the site header shows (scrolling up), they slide down under it | scroll |
| 6 | Clicking a **tab** goes straight to that slide, past the ones between (the scroll position jumps along, unseen while pinned). | click |

## Size of the product and the word

The product is sized so that all of it is on screen and the word stays readable, at any screen size. Section.astro gives each product's visible edges inside its picture (`pic.x`, `pic.y`), the widest it may get (`max`, % of the screen) and how much of the letters' height it may cover (`cover`: 20%, the laptop 40%). section.css works out the rest: the product starts at the word and ends `--low` above the bottom of the screen. On short screens the word gets smaller too (24vh at most). With a new picture, measure its edges again and change those numbers.

## Phones and tablets (under 992px)

No pinning or tabs; the page scrolls normally. Four cards under each other: picture (background, word and product), copy and buttons, and a strip of small product cards that swipes sideways (12em cards, scroll snap). Each card's copy comes in once, when its top passes 75% of the screen.

## Notes

- The category word sits between the background photo and the product cut-out with `mix-blend-mode: soft-light` at 95% opacity. The blend needs the photo as a sibling: don't wrap the word or the pictures in anything that makes a new stacking group.
- Product cards are 82.5% of their Figma size on desktop (client comment: 15–20% smaller). `--card` in section.css is the one number to change.
- Keep the id `products` on `.ad-cats__slider`: the hero's Products button goes there.
- No parent of the section may have `overflow: hidden`, or the sticky parts stop pinning.
- Reduced motion: no drum or cross-fade, slides switch at once and all content shows.

## Media (`media/02-categories/`)

From the Figma frames' source images, re-encoded as WebP (`cwebp -q 82–86 -sharp_yuv`, alpha kept): backgrounds and product cut-outs up to 2560px wide, card pictures up to 1200px. The three photo backgrounds are extended past their edges (30% each side, 15% top and bottom) so they fill the screen behind a smaller product. The Electronics product (1400px) and some card pictures are as large as Figma has them.

## To confirm

- Software shows three cards (Fletcher Remote is new; the full name is FletcherMachine Remote) while its tab and text still say "2 tools · both free", as in Figma.
- Loudspeaker Modules: no picture and "XX models" in Figma.
- All six series go to the E Series page, the one template so far.
