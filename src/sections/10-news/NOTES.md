# News

One section on five pages; the articles and which page shows them are in `src/news.ts`. In WordPress: a Posts / Loop Grid of the latest three, by category, with this card as the loop item.

| Page | Figma | Title | Articles |
|---|---|---|---|
| Home | 1907:28310 | Making Waves | general |
| Company | 1907:116602 | Making Waves | general |
| Software | 1907:102341 | Software news, no eyebrow | software |
| ArrayIntelligence | 1907:102868 | Software news, no eyebrow | software |
| FletcherMachine | 1907:103984 | Immersive in action | immersive |

The whole card is one link (the title's, stretched over the card), so it is one tab stop and Read More is only drawn.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Header, then the cards left to right, fade in rising 24px | once, top at 85% of the screen | 0.8s `power3.out`, 0.1s apart | Newest first, in reading order |
| Photo pushes in to 104%, Read More gets its button hover and its arrow moves 4px | hover | 0.8s / 0.2s / 0.3s | Shows that the whole card is the link |

Removed from the first version: the photos settling from 115% while the cards rose 60px, and the gold avatar ring.

## Phones and tablets (under 992px)

A row to swipe (native scroll, snaps to a card), 300px cards on phones. Photos keep the 504 × 316 shape, as on the phone Home in Figma; the other phone pages there have an almost square photo.

## Reduced motion

No arrival, no zoom, no arrow move.

## To confirm

- News and the article template are not designed, so All News and the cards go nowhere yet (`#news`).
- All excerpts are the placeholder from Figma.
- Warsaw Theatre: Figma has Oct 15, 2026, the same date as the first card; Dec 8, 2025 is used, as in its case study.
- FletcherMachine: the middle card is empty on the Figma desktop page; "Spatial audio demo at ISE 2023" comes from the phone page. All three share one product photo.

## Media (`media/10-news/`)

Originals from Figma: the first three are portrait and cropped by the card; `software-firmware` and `d-block-europe` are 768px wide, `arrayintelligence-1-4-1` 800px, a little soft on very large screens.
