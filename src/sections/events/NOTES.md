# Events

Cards for courses, webinars, trade shows and demos, with a filter, on Training & Education (Figma 1675:23064, phone 1894:33365). Content: `src/events.ts`. In WordPress, make each event a post with a kind, place and date.

The whole card is one link. The filters work like those of Open positions.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Heading, filters and cards | fade in, rising 24px | once, each at 85% of the screen | 0.8s `power3.out`, 0.1s apart | Same arrival as the other sections |
| Cards fade out, the matching ones fade in, the list glides to its new height | filter | 0.2s out, 0.3s in, height 0.45s `power2.inOut` | Shows that the list changed; the page below doesn't jump |
| Title turns gold, border darkens | hover | 0.2s | Shows the card is a link |

Reduced motion: no fades, the list changes at once.

## Differences from Figma

- Phones: one column, not a sideways slider, so the filter result is visible at once. Two columns under 1240px.
- Years and "Past events archive" are `--ad-text-secondary`, darker than in Figma.

## To confirm

- The three dated events are from 2018.
- Links: Register, CITT Expo-Scène, the listening demo and Past events archive go nowhere yet (`#`). Integrated Systems Europe opens iseurope.org, the Figma note asks to confirm it.
