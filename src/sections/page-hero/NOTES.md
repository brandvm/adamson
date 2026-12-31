# Page hero · all inner pages with a picture

One section, three layouts: `photo`, `product`, `stage`. Content per page is in `src/heroes.ts`.

**The rule: at rest a hero stands still, unless movement explains the product.** Text and buttons are there from the first frame on every page; nothing waits for an animation, nothing loops.

| Pages | What moves | Why |
| --- | --- | --- |
| Every hero with a picture | Parallax: while the hero scrolls away, the picture moves 20% slower than the page (48px in all on phones where the product sits above the text). The big word behind a product lags a little more. Tied to the scroll, no easing of its own. | Depth: the panel reads as a window onto the venue or product, and the same behaviour ties all inner pages together. |
| E Series, VGt, XG8, FletcherMachine | The product stands in the dark and the light comes up on it, once: 1.6s after 0.3s, `cubic-bezier(.3,0,.2,1)`. Only opacity: the lit cut-out fades in over the unlit picture. | The product is what the page is about: the light leads the eye to it after the title. Same idea as the homepage intro. |
| FletcherMachine | Four sounds travel one lap around the machine, 4.5s, and stop where the design has them. | It is what the product does: placing sound around the audience. |
| All others | Nothing more | A photo or a category already says it. |

**Reduced motion** (system setting, or `?reduced`): everything in its final state at once.

**Behaviour**
- The light and the sounds are CSS; only the parallax uses `motion.js`. It drives one CSS variable, `--shift`, on `.ad-page-hero__media`.
- The text and the shade behind it don't move, so the words stay readable over the moving picture.
- On a laptop the photo and product panels shrink to the window's height, so the title and buttons always show.
- 991px and below: one column. Products are shown whole above the text instead of behind it; specs become a 2 × 2 grid.
- White pages (Loudspeakers, Electronics, E Series, VGt, XG8, Projects): the strip under the navbar has `data-theme="light"`, which turns the navbar's text dark.

**Different from Figma, on purpose**
- A soft shade behind the breadcrumb on photos: it was unreadable on the bright ones.
- Buttons are 44px high on phones (36 in Figma), to be tapped.

Big word: `word-<name>.svg` is the letters' outline used as a mask over four stacked layers (blur of what is behind, white soft-light, 20% grey, 40% white soft-light), as in Figma. The layers blend with the picture, so do not put `opacity`, `transform`, `filter` or `z-index` on `.ad-page-hero__word` itself.

## History & Patents

Figma 1164:12437 is an older, full-width hero with a big "40". Built in the panel that all other heroes have, with the same photo parallax. The number and the text stand still. The photo in Figma is only 800px wide: soft, but it sits under a dark shade.
