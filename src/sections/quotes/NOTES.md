# Full-screen quotes

One section on three pages; the quotes are in `src/quotes.ts`.

| Page | Figma | Quotes |
|---|---|---|
| Touring and Festivals | 1907:106830 | 3 |
| Installed Sound | 1907:107765 | 3 (the same) |
| E Series | 1907:30899 | 1, no photo |

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Quote, bars, arrows fade in rising 24px | once, quote at 85% of the screen | 0.8s `power3.out`, 0.1s apart | Same arrival as the other sections |
| Old quote fades out (16px), next comes in from the side you are going to (24px) | arrows, ← → keys, sideways drag or swipe | 0.25s + 0.6s | The direction shows where you are in the row |
| The gold bar moves to the current quote | with the quote | 0.6s `--ad-ease-out` | Where you are |

No autoplay: people read at different speeds. The photo stands still, no parallax. A quick second click finishes the first change at once.

## Phones and tablets (under 992px)

512px tall or more, arrows under the bars. The bars share one line (in Figma the third wraps) and the quote is 32px, not 40, so the longest one fits. Reduced motion: the quote changes at once.

## To confirm

- Quotes 2 and 3 on Touring and Installed Sound: Figma has only the first. Kyle Hamilton and Chris Rabold come from the homepage design.
- Installed Sound has the same touring quotes; an installation quote would fit better.
- E Series: a photo (black in Figma) and two more quotes ("/ 03" in Figma). With one quote there are no bars or arrows, and without a photo the section is only as tall as the quote.

## Media (`media/quotes/`)

`rigging.webp`, 2400px.
