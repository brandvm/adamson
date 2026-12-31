# 04 · Products in action

Figma: 1817:29580 · 470:1209 · 470:1327 · 470:1445 · 470:1563 (five shows). Dark, full-screen.

## Motion: autoplay slider

The section is one screen tall and scrolls with the page: nothing pins.

| # | What | Trigger / timing |
|---|---|---|
| 1 | The next venue's photo comes up over the last (0.9s) and grows from 100% to 108% (1.8s `power2.out`), where it rests. After the fifth comes the first again | every 6s |
| 2 | Title and product cards: the old ones clear in 0.25s; the new title rises in from 0.5s, then that venue's cards one after another (0.7s fade, 0.9s rise, 70ms apart, from 0.55s) | with 1 |
| 3 | Counter: the old number slides out 40% and fades (0.2s `power2.in`), the new one slides in from the other side (0.45s `power3.out`), the same as the Timeline | with 1 |
| 4 | Progress lines: the current line fills with gold over the 6s; the one before it fades out (0.5s) | with the clock |
| 5 | Arrows (they loop, so never disabled), ← → keys when the section has focus, and a sideways swipe on phones change the venue and restart the 6s | by hand |
| 6 | Autoplay waits while the section is less than 40% in view, the tab is in the background, a link or button has keyboard focus, or a finger is on the card row. Mouse hover does not pause it | |
| 7 | Product picture scales 1.05 on card hover | hover |

- **Each show has its own list of products** (`slides` in Section.astro); for now all six on each, as in Figma. The cards only link: **Explore Product** goes to the product page (products without a page yet go to their list).
- `STAY`, `FADE`, `GROW` and `REST` at the top of `motion.js` set the pace.
- Cards are 244 × 191px and never larger, so on iMacs they are 20% smaller than the rest of the layout. Glass as in Figma: black 4%, gold glow bottom right, background blur.
- Don't fade the card row as a whole, only the cards: an opacity on their parent switches off their background blur.
- Phones (under 992px): the same; the title wraps and each card row swipes sideways (208px cards).
- Reduced motion: no autoplay; the arrows switch the venue in place.
- There is no pause button, as requested. WCAG 2.2.2 asks for a way to stop content that moves on its own; the arrows and keyboard focus only hold it for a while.

## To confirm

- Photos and titles: the "Doja Cat — Dallas, Texas" photo shows a covered stadium with Japanese advertising, and "Linkin Park — Toronto, Canada" a small ornate hall. "Limp Bizkit — London, Canada": Ontario or England?
- Which products each show used: Figma has the same six on every one.
- The product page addresses (`href` in the `products` list).

## Media (`media/04-products-in-action/`)

- `slide-2…6.webp`: show photos, up to 2560px wide, with Figma's exposure baked in.
- `product-*.webp` (cut-outs), `logo-*.webp|svg`, `logo-mark.svg` (the gold triangle for M Series), `icon-prev|next.svg`.
