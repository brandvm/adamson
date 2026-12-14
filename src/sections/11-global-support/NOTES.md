# 11 · Global support · "Worldwide support"

Figma: 463:1222 (1680 × 954, dark). Components: Section header · Center (491:1185), Map pin (489:368), Map label (489:353).

At most 954px tall on large screens, with the map up to 1661px wide, centred.

Layout: one 105 × 59.625 `--ad-layout` stage (the Figma frame) with everything placed in Figma px / 16. The map box ("World map · dots", 1494 × 685.7 at 74, 312.6) is a size container: dots, pins and labels are placed in `cqw` of it (`--x/--y/--lx/--ly` on each region, in % of the box), so the map scales as one piece.

## Motion

| # | What | Trigger | Timing / easing |
|---|---|---|---|
| 1 | Eyebrow, title, address rise 40px and fade in, 0.1s apart | once, section top at 75% of the screen | 1s `power3.out` |
| 2 | Ring (980px hairline) draws itself round from the top (`stroke-dashoffset` 1 → 0, `pathLength=1`) | same timeline, 0s | 2.4s `power2.inOut` |
| 3 | Dotted map spreads out from its centre: a soft-edged radial mask (`--r` 0% → 110%, 18% feather) | same, +0.2s | 2.4s `power2.out` |
| 4 | Pins drop 24px and fade in, AMER → EMEA → APAC, 0.18s apart | same, +0.8s | 0.9s `power3.out` |
| 5 | Labels slide 16px out from their pin (AMER from the right, the others from the left) and fade in, 0.18s apart | same, +1.1s | 0.8s `power3.out` |
| 6 | Pulse: two gold hairline rings spread from each pin (scale 0.3 → 1.6, opacity 0 → 0.55 → 0), out of step per pin | CSS, infinite | 3.6s `cubic-bezier(0.2, 0.7, 0.2, 1)`, second ring +1.8s, pins offset 0.6s |
| 7 | The dots round each pin glow gold, breathing (opacity 0.35 ↔ 0.75) | CSS, infinite | 5s ease-in-out alternate |
| 8 | Gold spotlight on the dots under the pointer (13em radial, trails the pointer) | pointer over the map (fine pointers only) | `gsap.quickTo` 0.6s `power3.out`; fades in/out 0.6s |
| 9 | Label hover/focus: border to gold (`--ad-action-secondary-border-hover`), area text to white, its pin lifts 6px | hover / focus | 0.3s / 0.5s `--ad-ease-out` |

Gold dots (7, 8) are gradients masked by the same dots SVG (`mask: url(world-dots.svg)`), so only the dots light up. The proof-of-concept's Chladni sand and SoundWaves were considered and not used: both are full-canvas WebGL hero effects that would fight the dotted map; the pin pulses carry the same "sound spreading out" idea at a fraction of the cost.

- **Under 992px**: heading in flow (title 40px), the map full-bleed at 130vw (clipped at the sides), pins on it with their pulses, and the three labels as a centred list below the map. No spotlight on touch. Ring 36em behind. No bottom fade (the dots SVG fades itself).
- **Reduced motion**: everything visible at once; no pulses, no breathing; the spotlight follows the pointer without easing.

## To confirm with the designer

- Labels are links (`href="#"`). The Figma annotation says the APAC label "Goes to google maps (get direction link) / Contact Us page": confirm targets for all three.
- Desc copy: Figma has a double space after "Headquarters"; built as a small gap (`.ad-global__hq`). Confirm whether "Headquarters" should be styled differently (e.g. eyebrow or white).

## Media (`media/11-global-support/`)

- `world-dots.svg`: Figma's "Dots · base" (2175 dots, grey #46494B fading to transparent at the bottom), re-encoded from 449KB of circle paths to 35KB (one path of round-capped dots, same positions and 3.35px radius, ~7KB gzipped).
- `pin.svg`: the Adamson triangle Logo mark (65 × 56, #8A6E4B).
- The ring and the divider dot are inline (SVG / CSS).
