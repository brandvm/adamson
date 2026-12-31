# Category cards

One section on two pages, Applications (Touring, Installed sound) and Installed Sound (Performing Arts, Stadiums & Arenas, Houses of Worship); the cards are in `src/category-cards.ts`, the photos and the words' outlines in `media/category-cards/`. Figma: 1271:25653 and 1271:25721 (phones 1907:106455, 1907:107996).

## The big word

Four layers cut out with the word's outline (SVG mask): the photo blurred behind it, white in soft light, brown at 20%, white in soft light again. Nothing around them may have opacity, transform, filter or z-index, or they stop blending with the photo. The word is decoration: the same name follows as the card's title.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Heading and each card fade in rising 24px | once, at 85% of the screen | 0.8s `power3.out` | Arrives as it is reached |
| Photo grows to 104%, the word stays | hover | 0.8s | The whole card is a link |

Reduced motion: no arrival, no zoom.

## Phones

Under 768px the word sits whole near the top and the text goes above the button. The photos are the desktop ones: Figma's phone cards still show the Touring room on Installed sound and on Stadiums & Arenas.
