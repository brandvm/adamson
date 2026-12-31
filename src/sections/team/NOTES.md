# Adamson team

A row of people with arrows, on Company (Figma 1276:27650). Content: `src/team.ts`. There are no portraits yet: the initials show instead. Put photos (748 × 880) in `public/media/team/` and add `photo` to the person.

The row is a plain sideways scroller, the same as `product-slider`: arrows, swipe, trackpad, mouse drag, and the arrow keys when the row has focus.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Heading fades in, rising 24px | at 85% of the screen, once | 0.8s | Same arrival as the other sections |
| People arrive from the right (96px) | row at 85%, once | 0.9s, 0.08s apart | Shows that the row moves sideways |
| Row moves one person | arrows | 0.7s | |

Reduced motion: no arrival, the arrows jump.

## Differences from Figma

- Phones: the photo keeps its shape (in Figma it is 26px high).
