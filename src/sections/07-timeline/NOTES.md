# 07 · Timeline

Figma: 463:969 ("08 Timeline", 1680 × 880). Dark section: black with a warm gold glow bottom right. Huge stacked years on the left (Display / Number XL, 300/236): the current milestone's year at the bottom in gold, the next year above it in grey (50%), the one after that above again, darker (40%), whole, and set 52px further right as in Figma. Milestone text, **View Full Story**, counter and arrows on the right.

Layout (tightened from Figma's 120px padding on the review page): 48px top and 96px bottom, a 736px stage in the 1544px container, positions taken from Figma (px / 16 → em).

## Motion

| # | What | Trigger | Timing / easing |
|---|---|---|---|
| 1 | **Step through milestones**: the arrows, a horizontal swipe (touch / pen, ≥ 40px and mostly sideways), or ← → while focus is in the section. It loops: after the last milestone comes the first. The arrows never disable | click / swipe / key | — |
| 2 | Year column: every year moves down one row (246px); the leaving year slides out through the bottom edge, the next comes down from the top. Each row's colour (gold / grey / dark) cross-fades as it changes row | step | translate 1s `cubic-bezier(0.65, 0, 0.35, 1)`; colour 0.8s ease (leaving year 0.5s) |
| 3 | Text: the old milestone fades and drifts up 8px; the new one rises 12px and fades in after it | step | out 0.35s ease; in 0.6s opacity / 0.9s `--ad-ease-out`, after 0.3s |
| 4 | Counter: the old number slides out 40% and fades, the new one slides in from the other side, in the direction of travel | step | 0.2s `power2.in` then 0.45s `power3.out` |
| 5 | Arrow hover: secondary-button hover (fill + border), the chevron nudges 2px in its direction | hover | 0.2s ease |
| 6 | Reveal: the years rise 80px and fade in one after another (bottom first), then label, text and controls rise 24px | once, stage top at 75% of the screen | 1.4s `power3.out`, 0.12s stagger; parts 1s `power3.out`, 0.1s stagger, from 0.35s |
| 7 | Parallax: from the point the section is centred (where it matches Figma) the year column drifts up 32px as it scrolls away. Up only, so 1984 is never clipped at the bottom | scroll, scrubbed | linear |

The milestones are repeated in the markup so there are always at least six rows; that is what lets it loop without a jump.

Implementation: `motion.js` sets `data-depth` (`now` / `next` / `far` / `past`) and `--d` (row) on each `.ad-tl__year`; CSS does the movement and colour (`translate` + opacity transitions). The scroll reveal moves the inner `.ad-tl__year-in` with GSAP so it doesn't fight the CSS `translate`. Without JS the first milestone shows as in Figma.

Accessibility: the big years are `aria-hidden`; each milestone's heading carries its year as screen-reader text. The text area is `aria-live="polite"`; hidden milestones are `inert`.

## Mobile (under 992px)

Stacked: label, the years in an 184px window with 96px numbers (the same row spacing ratio; two rows and the top of the third show), text (title 32px, body 16px), then button, counter and arrows on one row (wraps if needed). Swipe steps on the years or text. Checked at 390 × 844: no horizontal overflow.

## Reduced motion

No reveal or parallax; everything visible. Stepping still works and swaps instantly (no transitions, counter swaps in place).

## To confirm with the designer

- **Number of milestones**: Figma's counter reads "01 / 06", but only three years exist (1984, 2002, 2003) and only 1984 has text. The build uses the three, so the counter reads "/ 03"; add the other milestones to the `milestones` array in `Section.astro` (the counter updates itself).
- **2002 and 2003 text** is placeholder.
- **View Full Story** link: Figma's annotation says it may go to Wikipedia; the link needs confirming (`href="#"` for now). One button for every milestone, as designed.
- Figma sets the far year (2003) 52px right of the others; kept, and a year moving from the far row to the next row slides left into line. If that offset was a mistake, set `--far-x: 0` in `section.css`.

## Media (`media/07-timeline/`)

From Figma, SVG: `logo-mark.svg` (gold Adamson mark, 22 × 19), `icon-prev.svg`, `icon-next.svg` (14px chevrons). No images.
