# System breakdown

Figma: 1159:12239 (The Barn, KluB C. and The Slope are hidden layers in it). Case study page. Black. Content: `src/case-study.ts`.

A tab per stage. Product names in the table and the list on the right lead to the product pages; only the VGt page exists, as the template. Figma draws the product list for Main Stage only; the other three are taken from their tables.

## Motion

| Trigger | What | How |
|---|---|---|
| Tab | The new stage fades in from the side of its tab | 24px, 0.35s, power2.out, as in Specifications |
| Scroll | Heading, tabs, table fade in | 24px, 0.8s, once at 85% |

Desktop: the section keeps the height of the longest stage, so the page does not jump. Arrow keys, Home and End move between the tabs.

## To confirm

- The Barn, front fills: "3 stacks of 3× CS10 (16 total)". 3 × 3 is 9.
