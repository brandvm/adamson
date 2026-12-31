# Case study hero

Figma: 1271:26750, and 1271:26684 for the same hero after scrolling. Case study page.

Breadcrumb and Back to Projects, tag and date, title, one line, photo. The next section starts at the photo's bottom edge.

## Motion

| Trigger | What | How |
|---|---|---|
| Scroll | The photo leans back at first and stands up straight | rotateX 20° → 0 and scale 0.78 → 1 around its top edge, tied to the scroll, straight once its top is 22% from the top of the window |
| Scroll | The picture drifts inside its frame | 7% of its height, tied to the scroll |

Why: Figma draws both states. It turns the festival stage towards the reader as they reach it. Reduced motion: straight and still.

Phone: title 52px, square photo, no Back button (the breadcrumb has the same link).
