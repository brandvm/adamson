# Open positions

The open roles on Careers, with a filter by team and a search (Figma 1825:216714). Content: `src/jobs.ts`. In WordPress, make each role a post with a team, location and type; the numbers in the filters are counted from the list.

The whole row is one link and opens the role in a new tab. Search looks at the title, team and location. Filter and search work together.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Heading, filters, list fade in, rising 24px | each at 85% of the screen, once | 0.8s, 0.1s apart | Same arrival as the other sections |
| Roles that don't match close, the rest move up | filter or search | 0.45s (fade 0.3s) | Shows that the list got shorter, instead of a jump |
| Role title turns gold | hover | 0.2s | Shows the row is a link |

Reduced motion: no fades, the list changes at once.

## Differences from Figma

- The "Lorem ipsum" description is left out until there is text.
- Phones: no column names, and team, location and type on one line. In Figma they are stacked with an empty gap above the search.
