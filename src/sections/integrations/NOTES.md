# Integrations

The twelve systems that connect to the FletcherMachine, drawn as a circuit (Figma 1305:34066). Names, places and lines are at the top of `Section.astro`; the number under the logo is counted from the list. The logo comes from `media/page-hero/`.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Heading and circuit fade in, rising 24px | each at 85% of the screen, once | 0.8s | Same arrival as the other sections |
| A gold signal runs from every system to the machine | circuit at 60% of the screen, once | 0.8 to 1.5s, 0.15s apart | They all feed into one machine |
| The line lights up and one signal runs | mouse on a system | 0.3s, about 1s | Shows which line belongs to it |

Figma draws the signals ("Packet") standing on the lines. They run once instead of forever, so the text stays readable. Reduced motion: no signals, the line still lights up.

## Differences from Figma

- Under 1200px the circuit would be too small to read: the machine with the systems as a list below. In the phone frame the parts lie over each other.
