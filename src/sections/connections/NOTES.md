# Connections

The rear panel of an electronics product with numbered connections (Figma 1170:13663, phone 1895:62768). Electronics only, on XG8. Content: `src/connections.ts`; each number has its place on the picture in %.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Heading, panel, texts fade in, rising 24px | each at 85% of the screen, once | 0.8s, 0.1s apart | Same arrival as the other sections |
| Number and its text light up together, the other numbers dim | mouse on either one | 0.2s | Finds the connector that belongs to a text, and back |

The lighting up is an addition; everything can be read without it (touch and keyboard don't have it). Reduced motion: no arrival, no fades.

## Differences from Figma

- Phones: the panel is wider than the screen and swipes sideways. In Figma it is cut off and the numbers float beside it in the wrong order.
- The small numbers 01 to 05 use the lighter gold, to be readable on black.
