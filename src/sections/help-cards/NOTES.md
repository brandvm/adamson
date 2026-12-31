# Help cards

Three cards under the search on Support: Training & Education, Downloads, Services (Figma 1186:14145, phone 1894:79376). The content is in `Section.astro`; the photos are cropped to the cards' square, 1008px.

The login form on the third card is a drawing. The card opens today's service login on legacy.adamson.ai.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Cards fade in, rising 24px, left to right | once, at 85% of the screen | 0.8s, 0.1s apart | Same arrival as the other sections |
| Photo to 104%, arrow turns gold | hover | 0.8s / 0.3s | The whole card is a link |

Reduced motion: no fade, no zoom.

## Differences from Figma

- Cards have the thin border other dark cards have; Figma's dark photos have no visible edge on black.
- Phones: a row to swipe, text and a 48px arrow at the bottom. Figma's phone frame blows the arrow up over the whole card.
