# 02 · Product categories

Figma: 712:7946 (Loudspeakers), 712:8109 (Electronics), 712:8165 (Software), 712:8200 (Immersive).
Ported from the POC study brandvm.github.io/adamson-poc/category-scroll.

Four full-screen categories, all driven by the scroll position (no timeline), scrolling up in
front of a pinned sentence (Figma 632:5193, as in the POC's home-stack study):
"Adamson designs and builds loudspeakers, electronics, software and immersive audio."

## Motion

| # | What | Trigger / timing |
|---|---|---|
| 0 | **Sentence**: scrolls up with the page, then sticks in the middle of the screen (`top: 50vh − its height / 2`, measured) behind the categories for the whole section. It fades out as the last category starts to leave (its bottom edge from 98% to 75% of the screen), so the section ends on the last picture | scroll |
| 1 | Each category is a sticky panel inside a slot `100vh + hold` tall (hold = 110vh desktop, 80vh under 992px), in front of the sentence. The first starts just below the screen when the sentence sticks; then 70vh gaps (60vh on phones) let the sentence show on its own between categories | scroll |
| 2 | **Drum** on the way in and out. With `d` = 1 just below the screen, 0 pinned, −1 gone off the top and `t = smoothstep(abs(d))`: scale `1 − 0.28·t`, `rotateX(±14°·t)` (tilting away above, toward below), `translateZ(−6em·t)` under `perspective(150em)`, corners `1.25em` (full by 25% of the way). The pictures inside scale up by `0.3 ×` what the panel lost, so they read as zooming in. Phones use 60% of the effect | scroll |
| 3 | **Soft landing**: over the last 0.6 screen of the way in, the panel's position eases (`2u² − u³`) so it stops at rest, not dead | scroll |
| 4 | **Landed** (`.is-on`, within 6% of a screen of pinned, and the next picture not yet rising): shades fade in (0.8s); the big category word fades in letter by letter (0.9s each, 55ms apart, starting at 0.3s); title, text, meta, buttons and each series card rise 1.25em and fade in (0.7s fade, 0.9s rise `--ad-ease-out`, 70ms apart, starting at 0.1s) | landing |
| 5 | **Leaving**: everything clears in 0.25s as soon as the next picture starts rising | scroll |
| 6 | **Tabs** are sticky over all four. The active tab is the one whose slot holds the middle of the screen; its 2px line fills from 0 to 1 until the next takes over. The tabs fade in with the first picture and out with the last. While the site header is showing (scrolling up), they slide down under it (6em, 4.5em on phones) | scroll |
| 7 | Clicking a tab or a category word in the sentence scrolls to that category (Lenis, 1.4s). Tabbing into a card in a hidden category scrolls it in | click / focus |
| 8 | **Sentence, scrolled state**: the word of the category that's coming in turns gold (`--ad-gold`) and the rest dims to 24% (0.35s). It lights up while that category is still up to 0.35 screen below the fold (the first one: once it reaches the bottom edge), and only while the sentence is pinned | scroll |
| 9 | **Sentence, hover/focus** (only before the first category comes up; after that the words aren't hoverable, clickable or focusable): same look for the hovered word (hover wins over the scrolled state), plus its product tiles (80 × 52, 12px corners) rise 0.75em and scale up from 0.85 (0.5s, 45ms apart) around it and bob 6px on a 5s loop. Tiles are hidden on phones | hover / focus |

- The category word sits between the background photo and the product cut-out with `mix-blend-mode: soft-light` at 70% opacity. The blend needs the photo as a sibling: don't wrap the word or the pictures in anything that makes a new stacking group.
- Mobile (< 992px): sentence words 30px / pills 28px, no hover tiles; pictures 165% wide, faded top and bottom; copy stacks; the series cards become a horizontal swipe strip (12em cards, snap).
- Reduced motion: no drum or soft landing (panels just pin and scroll); all content shows without transitions.
- Without Lenis the section redraws on `scroll` (once per frame); with Lenis it redraws on Lenis's own scroll event, in the same frame.

## Media (`media/02-categories/`)

From the Figma frames' source images, re-encoded as WebP (`cwebp -q 82–86 -sharp_yuv`, alpha kept): backgrounds and product cut-outs up to 2560px wide, card pictures up to 1200px. The Electronics product (1400px) and some card pictures are as large as Figma has them.

- The last category stays pinned longer than the others (`--hold` 180vh, 130vh on phones, vs 110vh / 80vh), so it has room before it leaves and the sentence fades.
- The last category leaves flat with the page (no lag, shrink, tilt or corners), since nothing comes after it to cover the exit; it never overlaps the next section.
