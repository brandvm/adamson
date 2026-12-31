# Wave shaping

Full-width photo on Technology (Figma 1109:11416, phone 1894:77990) with sound fronts on two seating zones. The photo is `media/wave-shaping/hall.webp`; the fronts are an SVG in `Section.astro`.

Photo and SVG have the same proportions and the same crop (`object-fit: cover` from the left = `preserveAspectRatio="xMinYMid slice"`). Change one and you must change the other, or the lines leave the seats. With another photo the two zones, the loudspeaker shapes that cover them and the starting points have to be drawn again.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Three fronts per zone leave the arrays and stop on the seats, the farthest first | once, section top at 45% of the screen | 3.2s `power2.out` each, 0.6s apart | Each starts as three faint lines out of step that fall into one bright front: controlled summation. They stay inside the seats: coverage |
| Title and text fade in, rising 24px | once, at 85% | 0.8s `power3.out` | Same arrival as the other sections |

It plays once and then stands still, as in Figma: a loop behind text would be restless. The photo doesn't move.

Reduced motion: the finished picture.

## Phones

Under 768px the section is 560px tall; the fronts are faint behind the text. In Figma the phone frame is 360px, with the desktop waves cut off and the text over them.
