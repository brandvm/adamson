# 04 · Products in action

Figma: 463:767 (slide 1) and the slide frames 470:779 · 470:1209 · 470:1327 · 470:1445 · 470:1563 (slides 2–6). Dark, full-screen.

## Motion: horizontal scroll

| # | What | Trigger / timing |
|---|---|---|
| 1 | The section pins for one screen plus 90vh per slide (75vh on phones). Vertical scroll moves the six venue photos sideways, one screen each | scroll |
| 2 | Each slide **settles**: the first and last 12% of its stretch hold still, the move between is eased (smoothstep), so every venue rests in full view | scroll |
| 3 | Fixed-background look with parallax: each photo is counter-moved by 82% of its frame's offset, so it barely moves (18% of the frame's travel) while the frame edge wipes across it, revealing the next venue over the last | scroll |
| 4 | Title: the venue title fades and slides 3em with the photos; the outgoing one is gone before the next is fully in (in within 0.15 of a slide, out by 0.45) | scroll |
| 5 | Counter (`01 / 06`) and progress lines: the gold line cross-fades from segment to segment with the scroll; the counter changes at the half-way point | scroll |
| 6 | Arrows scroll the page to the previous / next venue (1.2s Lenis), landing in the middle of its hold. Disabled (40%) on the first / last | click |
| 7 | Product cards, eyebrow, counter and arrows stay put: the six cards are the same on every slide in Figma. Product picture scales 1.05 on card hover | hover |

- Phones (under 992px): same horizontal scroll; the title wraps, the cards become a swipeable row (208px cards).
- Reduced motion: no pinning; the arrows switch the venue in place.

## Content to confirm

Slide titles are as in Figma, including the placeholders: slides 2 and 3 both say "Cardi B Concert in 2026 de la Maison" and slide 4 says "Title for event". "Explore Product" links go to the product template page (`#` for now).

## Media (`media/04-products-in-action/`)

- `slide-1…6.webp`: venue photos. Slides 1–2 are 2240px wide; **slides 3–6 are only 1024px in Figma** and look soft on large screens. Ask for full-size originals.
- `product-*.webp` (cut-outs), `logo-*.webp|svg`, `logo-mark.svg` (the gold triangle for VGt / M Series), `icon-prev|next.svg`.
