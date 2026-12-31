# Page hero · all inner pages with a picture

One section, three layouts: `photo`, `product`, `stage`. Content per page is in `src/heroes.ts`.

**The rule: a hero stands still unless movement explains the product.** Text and buttons are there from the first frame on every page; nothing waits for an animation, nothing moves on scroll, nothing loops.

| Pages | What moves | Why |
| --- | --- | --- |
| E Series, VGt, XG8, FletcherMachine | The product stands in the dark and the light comes up on it, once: 1.6s after 0.3s, `cubic-bezier(.3,0,.2,1)`. Only opacity: the lit cut-out fades in over the unlit picture. | The product is what the page is about: the light leads the eye to it after the title. Same idea as the homepage intro. |
| FletcherMachine | Four sounds travel one lap around the machine, 4.5s, and stop where the design has them. | It is what the product does: placing sound around the audience. |
| All others | Nothing | A photo or a category already says it. |

**Reduced motion** (system setting, or `?reduced`): everything in its final state at once.

**Behaviour**
- CSS only, no script.
- On a laptop the photo and product panels shrink to the window's height, so the title and buttons always show.
- 991px and below: one column. Products are shown whole above the text instead of behind it; specs become a 2 × 2 grid.
- White pages (Loudspeakers, Electronics, E Series, VGt, XG8, Projects): the strip under the navbar has `data-theme="light"`, which turns the navbar's text dark.

**Different from Figma, on purpose**
- A soft shade behind the breadcrumb on photos: it was unreadable on the bright ones.
- Buttons are 44px high on phones (36 in Figma), to be tapped.
