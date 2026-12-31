# Transducers

Three cards on Technology (Figma 1867:24617, phone 1894:77930): a drawing, a label, a name and a sentence. The text is in `Section.astro`, the two drawings (transparent) in `media/transducers/`. The M140 graphic is HTML: the band's place is worked out from the frequencies, so it stays right if they change.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Header, then each card fades in, rising 24px | once, at 85% of the screen | 0.8s `power3.out`, 0.1s apart | Same arrival as the other sections |
| M140 band grows from 300 Hz to 4 kHz | once, when 60% of that drawing is on screen | 1.4s `power2.inOut`, after 0.4s | Shows which part of the range the driver covers |

Reduced motion: everything is there at once. The voice line inside the band doesn't keep moving: a loop would pull the eye from the text.

## Phones and tablets (under 992px)

The header stacks and the cards (300px) swipe sideways, all the same height.

## Differences from Figma

- Frequency labels are 12px instead of 7px, to be readable.
- The empty space above the title (a hidden label, 40px) is left out.
- Phone: Figma's third card is 662px tall because the graphic broke; here it is the same height as the others.
