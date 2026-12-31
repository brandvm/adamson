# Project cards

All projects on the Projects page, Figma 1156:12206 (phone 1894:32408). Content: `src/project-cards.ts`; photos (1008 × 568) in `media/project-cards/`. In WordPress: the case study posts, with an application, a date and the systems used.

Nine projects show first, Load more adds the rest. The filter stays in view while the cards scroll (Figma: "Filter · sticky on scroll"), under the header or at the top when the header is hidden.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Filter and cards fade in, rising 24px | each at 85% of the screen, once | 0.8s, 0.1s apart | Same arrival as the other sections |
| The new selection fades in | filter | 0.4s | The list changed |
| Added cards fade in, rising 24px | Load more | 0.8s, 0.1s apart | Shows which ones are new |
| Photo to 104%, title turns gold | hover | 0.8s / 0.2s | The whole card is a link |

Reduced motion: none of this.

## Phones and tablets

A row to swipe with all projects, so no Load more; the filter does not stick, the row is shorter than the screen.

## To confirm

- Rock Werchter 2025 is the template for all case studies: every card goes there.
- Stadiums & Arenas and Houses of Worship have no projects, so they say "No projects here yet".
- Republika tribute (behind Load more, named in Figma's layer only): no photo, exact date or systems. The photo is the one Figma's news card with this title has: a FletcherMachine.
