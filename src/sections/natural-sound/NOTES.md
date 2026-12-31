# Natural Sound

Stereo against object-based sound: a blurred and a sharp hall with a line to drag between them (Figma 942:15290, "Blur to clarity"). Texts are in `Section.astro`.

The line is an invisible range input over the whole picture. It sets `--pos` (0 to 100) and CSS does the rest. In the stereo half all sources sit in the two loudspeakers; in the other half each has its own place.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Heading fades in, rising 24px | 85% of the screen, once | 0.8s | Same arrival as the other sections |
| The line moves from the right edge to the middle | picture at 55% of the screen, once | 1.6s `power2.inOut` | Blur to clarity is the message, and it shows the line can move |
| The line follows the pointer | drag, tap, arrow keys (5%) | direct | Compare |

Reduced motion: starts in the middle, can still be dragged.

## Differences from Figma

- Both halves show the same photo in the same place, so the line uncovers the real hall. In Figma each half has its own copy.
- The objects stand a little further apart, on the orchestra stage.
- Phones: also one picture with a line. The phone frame stacks the halves, with the line and handle left over.
