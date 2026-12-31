# 07 · Timeline

On the Company page only; the homepage no longer has it (Figma, December 2026).

Figma: 463:969 ("08 Timeline", 1680 × 880). Dark section: black with a warm gold glow bottom right. Huge stacked years on the left (Display / Number XL, 300/236): the current milestone's year in the middle in gold, the next above it (52px further right, as Figma's top row) and the last below it, both in grey (50%). Figma has the current year at the bottom; moved to the middle on request, 2026-12-14. Milestone text, **View Full Story**, counter and arrows on the right.

Layout: a 736px stage in the 1544px container, centred on the screen while pinned; positions taken from Figma (px / 16 → em). On screens lower than 832px everything scales down to fit (12.5px base at the least).

## Motion

| # | What | Trigger | Timing / easing |
|---|---|---|---|
| 1 | **Scroll through milestones**: the section pins (`.ad-tl__pin`, sticky) and each milestone takes 70vh of scroll (`--per`); after the last one the page moves on. The section's height follows the number of milestones (`--count`). After a fast scroll the rows follow one by one, 0.35s apart | scroll | stepped |
| 1b | **By hand**: arrows, a horizontal swipe (touch / pen, ≥ 40px and mostly sideways), or ← → while focus is in the section. They stop at the first and last milestone, where that arrow dims. The scroll position moves along, unseen | click / swipe / key | — |
| 2 | Year column: every year moves down one row (246px): the next comes into the middle and turns gold, the last one goes to the bottom row and turns grey, and the one there leaves through the bottom edge | step | translate 1s `cubic-bezier(0.65, 0, 0.35, 1)`; colour 0.8s ease (leaving year 0.5s) |
| 3 | Text: the old milestone fades and drifts up 8px; the new one rises 12px and fades in after it | step | out 0.35s ease; in 0.6s opacity / 0.9s `--ad-ease-out`, after 0.3s |
| 4 | Counter: the old number slides out 40% and fades, the new one slides in from the other side, in the direction of travel | step | 0.2s `power2.in` then 0.45s `power3.out` |
| 5 | Arrow hover: secondary-button hover (fill + border), the chevron nudges 2px in its direction | hover | 0.2s ease |
| 6 | Reveal: the years rise 80px and fade in one after another (bottom first), then label, text and controls rise 24px | once, section top at 60% of the screen | 1.4s `power3.out`, 0.12s stagger; parts 1s `power3.out`, 0.1s stagger, from 0.35s |

It doesn't loop: on the first milestone the row below is empty, on the last the row above is.

Implementation: `motion.js` sets `data-depth` (`now` / `next` / `past`, or `off` / `gone` while out of sight) and `--d` (row) on each `.ad-tl__year`; CSS does the movement and colour (`translate` + opacity transitions). The scroll reveal moves the inner `.ad-tl__year-in` with GSAP so it doesn't fight the CSS `translate`. Without JS the first milestone shows as in Figma.

Accessibility: the big years are `aria-hidden`; each milestone's heading carries its year as screen-reader text. The text area is `aria-live="polite"`; hidden milestones are `inert`.

## Mobile (under 992px)

Stacked: label, the years in an 184px window with 96px numbers (the same row spacing ratio; two rows and the top of the third show), text (title 32px, body 16px), then button, counter and arrows on one row (wraps if needed). Swipe steps on the years or text. Checked at 390 × 844: no horizontal overflow.

On a phone on its side (under 580px high) it doesn't pin; the arrows and swipes step.

No parent of the section may have `overflow: hidden`, or it stops pinning.

## Reduced motion

No reveal; everything visible. Stepping still works and swaps instantly (no transitions, counter swaps in place).

## To confirm with the designer

- **Number of milestones**: Figma's counter reads "01 / 06", but only three years exist (1984, 2002, 2003) and only 1984 has text. The build uses the three, so the counter reads "/ 03"; add the other milestones to the `milestones` array in `Section.astro` (the counter updates itself).
- **2002 and 2003 text** is placeholder.
- **View Full Story** link: Figma's annotation says it may go to Wikipedia; the link needs confirming (`href="#"` for now). One button for every milestone, as designed.
- Figma sets the top year 52px right of the others; kept, and a year moving from the top row to the middle slides left into line. If that offset was a mistake, set `--far-x: 0` in `section.css`.

## Media (`media/07-timeline/`)

From Figma, SVG: `logo-mark.svg` (gold Adamson mark, 22 × 19), `icon-prev.svg`, `icon-next.svg` (14px chevrons). No images.
