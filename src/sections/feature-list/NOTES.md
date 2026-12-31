# Feature list

A numbered list of features, one open at a time, with a picture that stays in view. On ArrayIntelligence ("Workflow", Figma 966:16152) and FletcherMachine (1866:24664, open states 1868:24611). Texts: `src/feature-lists.ts`.

A feature without a text is a plain line. As soon as it has a text it becomes a button that opens.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Header, list, picture fade in, rising 24px | each at 85% of the screen, once | 0.8s, 0.1s apart | Same arrival as the other sections |
| The open feature closes while the clicked one opens; its name grows from 24 to 32px | click | 0.45s | Keeps your place in the list |
| Gold line draws under the open feature | click | 0.5s | Marks the open one |
| Picture stays 112px from the top | scroll, from 992px | CSS sticky | Layer name in Figma: "(sticky)" |

Nothing opens by itself. Reduced motion: opens at once, no arrival.

## Differences from Figma

- The gold line looks like a timer in Figma (180 of 644px). There is no autoplay, so it only marks the open feature.
- Closed features are in the secondary grey at full strength; at 60% as in Figma they are too light to read.
- Phones: the number stands before the name instead of above it, which makes the list much shorter. The big gold and grey block in the phone frame is a stretched progress line and is left out.
