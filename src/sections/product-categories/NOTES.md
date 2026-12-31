# Product categories

The four large cards on Products (Figma 796:8179, phone 1894:81419). Content: `src/product-categories.ts`, photos in `media/product-categories/`.

The big word is real text (Outfit) in soft light over the photo; on three cards the product, cut out, lies over it again (`<id>-front.webp`, same size and place as the photo). Don't put opacity, filter or transform on the word's wrapper, or it stops blending. The word is hidden from screen readers: the card's title says the same. The whole card is one link; the small labels go to the series or category in the list.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Heading and each card fade in, rising 24px | once, at 85% of the screen | 0.8s `power3.out` | Same arrival as the other sections |
| Button lightens | hover anywhere on the card | 0.2s | The whole card is a link |

No photo zoom here: the word sits between two layers of the same product. Reduced motion: no arrival.

## Phones

Under 768px the picture runs across the whole screen with the text below it, as in Figma. Under 992px one line ("6 series · 40 models") replaces the small labels.

## Differences from Figma

- Phones use the desktop descriptions; Figma has other, longer ones for Electronics and Immersive.
- The bottom of each photo is a little darker, so the text reads well over the products.
