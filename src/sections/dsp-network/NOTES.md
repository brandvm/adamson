# DSP and Network

Three figures and the back of a VGt with its connectors named, on Technology (Figma 1825:221839, phone 1894:78080). Text, pins and names are in `Section.astro`, the line drawing is `media/dsp-network/vgt-rear.svg`.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Text fades in, rising 24px | once, at 85% of the screen | 0.8s `power3.out`, 0.1s apart | Same arrival as the other sections |
| A line draws from each connector to its name | once, drawing top at 60% | 0.8s `power2.inOut` each, 0.25s apart; the name fades in at its end | Leads the eye from the plug to what it is |

The figures don't count up. Reduced motion: everything is there at once.

## Screens

- Under 1280px the drawing goes below the text.
- Under 600px a second, closer drawing is used, cropped to the connectors: in Figma's phone frame the names are 6px.

## Differences from Figma

- Phone: the three figures sit side by side; Figma has them stacked with stray lines in between.
- Labels under the figures are one step lighter, to be readable at 14px.
