# How it works

Four steps that explain what the software does, on ArrayIntelligence (Figma 898:7194) and FletcherMachine (942:15348). Texts: `src/how-it-works.ts`. Two drawings: `Venue.astro` (SVG, a venue from the side) and `Hall.astro` (sound objects on a photo).

The section has one attribute, `data-step` (0 to 3). Everything in the drawings is CSS that reacts to it, so in WordPress only the attribute has to change.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| The steps play once, first to last, then stop | the section reaches half the screen | 4.5s each | Tells the story in order; Figma's recordings do the same |
| Room Design: the walls draw themselves. Objects: the four sources appear one by one | step | 2s / 0.35s apart | "Draw the venue", "Place every source" |
| White line in the tab fills | while a step plays | 4.5s linear | Shows how long the step lasts |
| Room Design → Simulation: array, then coverage spreads from it | step | 1.6s | Sound leaves the array and reaches the balcony |
| Control: cable runs from the amplifiers to the array, cabinets light up one by one | step | 1s, then 0.07s apart | "Deploy" |
| Metering: level per cabinet moves, then rests | step | about 4s | "Monitor live" |
| Frontal → Immersive: objects move out into the room, all speaker layers light up | step | 1.2s | The difference between the two modes |
| Spaces: two rings leave each object | step | 2.4s, twice | A reverb tail |

A tab (click, or arrow keys) stops the playing and shows that step. The round button pauses, continues, or plays again. Off screen the timer waits.

Reduced motion: no playing, no button; the tabs switch at once, starting on the step Figma shows.

## Differences from Figma

- Both frames are at 20% opacity in Figma, probably parked. Built at full strength.
- Figma shows one step of each. The other three are drawn after the tab texts and the screen recordings next to the frames.
- ArrayIntelligence is one flat picture in Figma. Here the walls and cabinets are vector, only the coverage is an image.
- Phones: tabs without the hints, drawing cropped to the room, speaker layers under the objects (Figma has no phone version).
