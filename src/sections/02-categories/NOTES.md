# 02 · Product categories

Figma: 712:7946 (Loudspeakers), 712:8109 (Electronics), 712:8165 (Software), 712:8200 (Immersive).
The first category's way in is ported from the POC study brandvm.github.io/adamson-poc/category-scroll.

1. The sentence (Figma 632:5193): "Adamson designs and builds loudspeakers, electronics, software and immersive audio."
2. The slider: four full-screen categories. It rises over the sentence, pins, and the scroll goes through the slides. After the last one the page moves on.

## Motion (desktop, 992px and up)

| # | What | Trigger / timing |
|---|---|---|
| 1 | **Sentence** scrolls up with the page, then sticks in the middle of the screen (`top: 50vh − its height / 2`, measured) until the slider has covered it. It has 50vh of scroll on its own (`--rest`) | scroll |
| 2 | **Sentence, hover/focus**: the other words dim to 24%, the word turns gold (`--ad-gold`, 0.35s) and its product tiles (80 × 52, 12px corners) rise 0.75em and scale up from 0.85 (0.5s, 45ms apart) around it, bobbing 6px on a 5s loop. Works until the slider covers the sentence | hover / focus |
| 3 | **Way in**: the slider rises on a drum curve. With `d` = 1 just below the screen, 0 pinned and `t = smoothstep(d)`: scale `1 − 0.28·t`, `rotateX(14°·t)`, `translateZ(−6em·t)` under `perspective(150em)`, corners `1.25em`. Over the last 0.6 screen it eases to a stop (`2u² − u³`) | scroll |
| 4 | **Pinned**: the stage is sticky inside `.ad-cats__slider` (500vh: four screens of scroll). Each slide takes 1/4.45 of that, about 90vh; the last stays 45% longer (`ROOM`) | scroll |
| 5 | **Slide change**: when the scroll reaches the next slide's part, it wipes in from the right (from the left going back) over 1.1s, `power3.inOut`. Its picture moves 70% against the wipe so it looks fixed, and the old slide drifts 14% the other way. A wipe always finishes; after fast scrolling or clicking it then goes straight to the latest slide | scroll, timed |
| 6 | **Copy**: once a slide is in place, shades fade in (0.8s); the big word fades in letter by letter (0.9s each, 55ms apart, from 0.3s); title, text, meta, buttons and cards rise 1.25em and fade in (0.7s fade, 0.9s rise `--ad-ease-out`, 70ms apart, from 0.1s). It clears in 0.25s when the slide leaves | slide in place |
| 7 | **Tabs**: the active tab's 2px line fills with the scroll through its slide. While the site header shows (scrolling up), they slide down under it | scroll |
| 8 | Clicking a **tab** goes straight to that slide, past the ones between (the scroll position jumps along, unseen while pinned). Clicking a **word** in the sentence scrolls to the slider (1.4s) with that slide ready | click |

## Phones and tablets (under 992px)

No pinning, tabs or hover tiles; the page scrolls normally. The sentence, then four cards under each other: picture (background, word and product), copy and buttons, and a strip of small product cards that swipes sideways (12em cards, scroll snap). Each card's copy comes in once, when its top passes 75% of the screen. Tapping a word in the sentence scrolls to its card.

## Notes

- The category word sits between the background photo and the product cut-out with `mix-blend-mode: soft-light` at 70% opacity. The blend needs the photo as a sibling: don't wrap the word or the pictures in anything that makes a new stacking group.
- Product cards are 82.5% of their Figma size on desktop (client comment: 15–20% smaller). `--card` in section.css is the one number to change.
- Keep the id `products` on `.ad-cats__slider`: the hero's Products button goes there.
- No parent of the section may have `overflow: hidden`, or the sticky parts stop pinning.
- Reduced motion: no drum or wipe, slides switch at once and all content shows.

## Media (`media/02-categories/`)

From the Figma frames' source images, re-encoded as WebP (`cwebp -q 82–86 -sharp_yuv`, alpha kept): backgrounds and product cut-outs up to 2560px wide, card pictures up to 1200px. The Electronics product (1400px) and some card pictures are as large as Figma has them.
