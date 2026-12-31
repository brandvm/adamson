# Overview

One section on six pages; the texts are in `src/overviews.ts`.

| Page | Figma | Facts |
|---|---|---|
| Performing Arts | 1907:108463 | 2 |
| Stadiums & Arenas | 1907:109331 | 2 |
| Houses of Worship | 1907:110268 | 2 (XX) |
| Company | 1907:116289 | 2 |
| Manufacturing & Innovation | 1907:117621 | 2 and a button |
| Careers | 1907:118270 | 1 |

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Photo, statement, facts, button fade in rising 24px | once, top at 85% of the screen | 0.8s `power3.out`, 0.1s apart | Same arrival as the other sections, in reading order |
| Hover the photo or caption: photo to 104%, plus turns 45° | CSS hover | 0.8s / 0.4s `--ad-ease-out` | Shows it is a link (the turn is a Figma note) |
| Click the photo or caption: smooth scroll to the next section | click | 1.4s (Lenis) | Figma note: no popup, no expand |

The facts don't count up, like the numbers on a photo.

## Phones and tablets (under 992px)

One column: small heading, photo, statement, facts (stacked under 600px). Reduced motion: no arrival, no hover movement, the link jumps.

## Different from Figma

- Photos on the three application pages: Figma shows the Performing Arts photo on all of them; its note asks for the next section's photo, so each page has its own.
- Labels are `--ad-text-secondary`, not the lighter grey: 14px text at 3:1 is too faint.
- Phones: 16px between the small heading and the photo; Figma has 0.

## To confirm

- XX: seats at GBI Aruna and Grace City Church.
- Manufacturing button: goes nowhere yet (`#news`): News and the article are not designed.

## Media (`media/overview/`)

780px wide. The three application photos come from `media/numbers/`; `team` is used by Company and Careers.
