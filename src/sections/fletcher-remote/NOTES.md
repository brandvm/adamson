# FletcherMachine Remote

A screenshot of the control software with three numbered callouts (Figma 1170:13719). The callouts are at the top of `Section.astro`, placed in % of the picture.

The button goes to the downloads on the same page (`#downloads`).

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Header and picture fade in, rising 24px | each at 85% of the screen, once | 0.8s | Same arrival as the other sections |
| Callouts 1, 2, 3: marker, line to the text, text | picture at 55% of the screen, once | 0.4 to 0.6s, 0.3s apart | Points at each part of the software in turn |
| Markers pulse | after they appear | 1.4s, twice | Figma layer name "markers pulse"; stops, so it doesn't distract from reading |

Reduced motion: everything is there from the start, no pulse.

## Differences from Figma

- Phones and tablets: numbers on the picture, texts as a list below. The phone frame has no picture at all.
- The lines are a little brighter than in Figma (30 instead of 16% white).
