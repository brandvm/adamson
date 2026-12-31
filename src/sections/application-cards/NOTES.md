# Applications cards

One section on three pages; the texts are in `src/application-cards.ts`, the photos in `media/application-cards/`. Figma: Performing Arts 1907:108538, Stadiums & Arenas 1907:109463, Houses of Worship 1907:110340 (phones 1907:108999, 1907:109964, 1907:110782). The homepage's Touring / Install cards are a different section (`05-applications`).

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Heading, then the three cards fade in rising 24px | once, at 85% of the screen | 0.8s `power3.out`, 0.1s apart | Read left to right |

The numbers don't count up (one is a year), the same as in the numbers section. The cards are not links in Figma, so nothing reacts to the mouse. Reduced motion: no arrival.

## Phones and tablets

- Under 768px: a row to swipe, 300px cards. In Figma's phone cards the photo and the shade don't reach the edges of the card (252 of 300px); here they fill it.
- 768 to 991px: all three side by side.
