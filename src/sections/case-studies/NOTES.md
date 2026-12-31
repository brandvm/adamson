# Case study slider

One section on six pages; the case studies and which page shows them are in `src/case-studies.ts`.

| Page | Figma | Title | Version |
|---|---|---|---|
| Projects | 1907:111070 | Featured case studies | white, Read case study button |
| Installed Sound | 1907:107725 | Featured projects | white, centred title, Read case study button |
| Touring and Festivals | 1907:106699 | Touring projects | black, All Projects button |
| Performing Arts | 1907:108544 | Featured venues | black, All Projects button |
| Stadiums & Arenas | 1907:109493 | Featured installations | black, All Projects button |
| Houses of Worship | 1907:110346 | Featured installations | black, All Projects button |

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| The next photo is uncovered over the last from the side you are going to; both pictures shift 14% with it | arrow, ← → keys, swipe, or mouse drag on the photo | 0.9s `power3.inOut` | Shows the direction, like turning a page |
| The old text leaves (16px), the new comes in from the same side (24px), tag → title → text → facts, 0.06s apart | same | 0.25s, then 0.6s `power3.out` from 0.35s | Photo first, then the story |
| Counter: old number out, new one in | same | 0.2s / 0.45s | Same as Products in action |
| Arrow dims to 35% | first / last case study | 0.2s | Says there is no more |
| Header, then card fade in, rising 24px | once, top at 85% of the screen | 0.8s `power3.out` | |

No autoplay, there is text to read; the big numbers don't count up. A quick second click finishes the first change at once. All texts are stacked, so the card is as tall as the longest and doesn't jump; the facts stay on the same line.

With one case study there is no counter and no arrows.

## Phones and tablets (under 992px)

Photo above the text, 3:2, so the whole picture shows (Figma: 348 × 524, which cuts away more than half of it), and the facts two by two instead of four rows. The section is over a third shorter than in Figma (986px instead of 1585px on Stadiums & Arenas).

## Reduced motion

The case study changes in place.

## To confirm

- Figma only has the first case study of each page, though the counters say 3 (2 on Performing Arts). Filled with the four that are designed, where they fit: Projects 3, Houses of Worship 1, the others 2.
- Read case study: there is no case study page design. On Installed Sound it goes to Projects, on Projects nowhere yet. The four black versions have no button to the case study at all.
- GBI Aruna's photo is only 800px wide and soft on large screens.

## Media (`media/case-studies/`)

The original photos, up to 1756px wide.
