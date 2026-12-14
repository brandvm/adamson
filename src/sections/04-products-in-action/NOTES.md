# 04 · Products in action

Figma: 463:767 (slide 1) and the slide frames 470:779 · 470:1209 · 470:1327 · 470:1445 · 470:1563 (slides 2–6). Dark, full-screen.

## Motion: autoplay slider

The section is one screen tall and scrolls with the page: nothing pins.

| # | What | Trigger / timing |
|---|---|---|
| 1 | The next venue wipes in from the right, and after the sixth comes the first again, still moving forward | every 6s; the wipe takes 1.4s `power3.inOut` |
| 2 | Fixed-background look with parallax: each photo is counter-moved by 82% of its frame's offset, so it barely moves (18% of the frame's travel) while the frame edge wipes across it, revealing the next venue over the last | with the wipe |
| 3 | Title: the outgoing title slides 3em left and fades, gone before the next is fully in (in within 0.15 of a slide, out by 0.45) | with the wipe |
| 4 | Progress lines: the current line fills with gold over the 6s; the one before it fades out (0.5s). The counter (`01 / 06`) changes as the wipe starts | with the clock |
| 5 | Arrows (they loop, so never disabled), ← → keys when the section has focus, and a sideways swipe on phones change the venue and restart the 6s | by hand |
| 6 | Autoplay waits while the section is less than 40% in view, the tab is in the background, the visitor has pressed pause, a card or button has keyboard focus, or a finger is on the card row. Mouse hover does not pause it. It carries on from where it stopped | |
| 7 | Product cards, eyebrow, counter and arrows stay put: the six cards are the same on every slide in Figma. Product picture scales 1.05 on card hover | hover |

- `STAY`, `MOVE` and `FIX` at the top of `motion.js` set the pace.
- Phones (under 992px): the same; the title wraps, the cards become a swipeable row (208px cards).
- Reduced motion: no autoplay; the arrows switch the venue in place.
- Product cards: lighter glass than Figma, at Brand Vision's request (white 7% tint, the blurred photo behind at 1.6× brightness, and the bottom shade at 70% black instead of 80%).
- Pause / play button, between the arrows (**not in Figma**; WCAG 2.2.2 asks for a visible way to stop content that moves on its own). Paused stays paused until play is pressed; the arrows still work, and the current line shows whole. Hidden with reduced motion, where nothing autoplays.

## To confirm

- The look of the pause / play button, which is not in Figma: it reuses the arrow button's style.

Slide titles are as in Figma, including the placeholders: slides 2 and 3 both say "Cardi B Concert in 2026 de la Maison" and slide 4 says "Title for event". "Explore Product" links go to the product template page (`#` for now).

## Media (`media/04-products-in-action/`)

- `slide-1…6.webp`: venue photos. Slides 1–2 are 2240px wide; **slides 3–6 are only 1024px in Figma** and look soft on large screens. Ask for full-size originals.
- `product-*.webp` (cut-outs), `logo-*.webp|svg`, `logo-mark.svg` (the gold triangle for VGt / M Series), `icon-prev|next.svg`.
