# Product list

The product tiles on Loudspeakers (Figma 1725:23975), Electronics (1078:12943) and E Series (977:9408); phones 1894:38320, 1894:39784, 1894:40422. One section, content in `src/product-list.ts`, photos in `media/product-list/`. In WordPress make each product a post with a series, a type, a frequency range and a peak level; the counts are made from the list.

The whole tile is the link. On E Series there is one group and no filter bar.

## Filters

- Buttons (series or category), type and search work together. The choice is in the address (`?group=cs-series&type=Subwoofer&q=10`), so a filtered list can be linked to. `#cs-series` scrolls to a series.
- Only a series chosen: its normal layout. Type or search used: all matches in equal tiles without gaps; photos and the drawing go.
- The bar sticks to the top (CSS `position: sticky`), and moves under the header when the header is showing. Up to 1199px it is two rows and only the buttons stick.
- Filtering from further down puts the page back to the start of the list, so the results are always right under the bar.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Heading, bar and each group fade in, rising 24px | each at 85% of the screen, once | 0.8s, 0.1s apart | Same arrival as the other sections |
| Large tile stays on screen | scroll, only in series with more than two rows beside it | with the scroll (CSS sticky) | Named "Featured · sticky" in Figma; fills the empty column |
| List fades in | filter or search | 0.3s | Shows that the list changed |
| Photo grows to 104% | hover | 0.8s | The whole tile is a link |

Reduced motion: no fades, no zoom; filters and the sticky parts work the same.

## Phones and tablets

Up to 1199px two columns, the large tile across both. Under 768px each group is a row to swipe with 300 × 324 tiles (Figma does this on Loudspeakers; its Electronics page stacks all 16 tiles). E Series is stacked.

## Differences from Figma

- "Application: All" is a type filter (Line Source, Point Source, Subwoofer, Stage Monitor): no product in Figma has an application. Left out on Electronics, where almost every type has one product.
- M15 says Line Source in Figma; the other monitors, and an older frame, say Stage Monitor. Used Stage Monitor.
- MetLife Stadium: Figma stretches a 640 × 256 photo. The sharper photo that lies under it in Figma is used.
- The filter bar on scroll keeps its buttons; the older frame with drop-downs (819:5458, 819:5585) was used for behaviour only.
- Large tiles on Electronics and E Series also show the type and series on top, like on Loudspeakers.

## Images

56 files, 2 MB together, 25 to 100 KB each, all `loading="lazy"`.
