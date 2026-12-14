# 04 · Products in action

Figma, review page: 1342:1441 · 1342:20491 · 1342:20608 · 1342:21216 · 1342:21338 · 1342:21651 (slides 1–6). Dark, full-screen.

## Motion: autoplay slider

The section is one screen tall and scrolls with the page: nothing pins.

| # | What | Trigger / timing |
|---|---|---|
| 1 | The next venue's photo comes up over the last (0.9s) and grows from 100% to 108% (1.8s `power2.out`), where it rests. After the sixth comes the first again | every 6s |
| 2 | Title and product cards: the old ones clear in 0.25s; the new title rises in from 0.5s, then that venue's cards one after another (0.7s fade, 0.9s rise, 70ms apart, from 0.55s) | with 1 |
| 3 | Counter: the old number slides out 40% and fades (0.2s `power2.in`), the new one slides in from the other side (0.45s `power3.out`), the same as the Timeline | with 1 |
| 4 | Progress lines: the current line fills with gold over the 6s; the one before it fades out (0.5s) | with the clock |
| 5 | Arrows (they loop, so never disabled), ← → keys when the section has focus, and a sideways swipe on phones change the venue and restart the 6s | by hand |
| 6 | Autoplay waits while the section is less than 40% in view, the tab is in the background, a link or button has keyboard focus, or a finger is on the card row. Mouse hover does not pause it | |
| 7 | Product picture scales 1.05 on card hover | hover |

- **Each venue has its own products** (`slides` in Section.astro). The cards only link: **Explore Product** goes to the product page (`#product-page-…` placeholders for now).
- `STAY`, `FADE`, `GROW` and `REST` at the top of `motion.js` set the pace.
- Cards are 244 × 191px and never larger, so on iMacs they are 20% smaller than the rest of the layout. Glass as in Figma: black 4%, gold glow bottom right, background blur.
- Don't fade the card row as a whole, only the cards: an opacity on their parent switches off their background blur.
- Phones (under 992px): the same; the title wraps and each card row swipes sideways (208px cards).
- Reduced motion: no autoplay; the arrows switch the venue in place.
- There is no pause button, as requested. WCAG 2.2.2 asks for a way to stop content that moves on its own; the arrows and keyboard focus only hold it for a while.

## To confirm

- Slide titles: slides 3 and 4 say "Title for event". The review page repeats "David Guetta Concert" on slide 6, whose photo shows another show; it keeps "2025 FM Systems Oxford Stomp".
- The product page addresses (`href` in the `products` list).

## Media (`media/04-products-in-action/`)

- `slide-1…6.webp`: venue photos, up to 2560px wide, with Figma's exposure baked in.
- `product-*.webp` (cut-outs), `logo-*.webp|svg`, `logo-mark.svg` (the gold triangle for VGt / M Series), `icon-prev|next.svg`.
