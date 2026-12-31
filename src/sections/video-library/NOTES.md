# Video library

All 46 videos in four groups on the Videos page, Figma 1313:17621 (phone 1894:80545). Content: `src/video-library.ts`; pictures (1008px wide) in `media/video-library/`.

The filter by group and the search field in the hero (`search-hero`) work together; a group without a match disappears. Enter in the field moves to the results. In WordPress: a post per video, with a series and an episode number.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Heading, filter, cards fade in, rising 24px | each at 85% of the screen, once | 0.8s, 0.1s apart | Same arrival as the other sections |
| The new selection fades in | filter or search | 0.4s | The page changed, without 46 cards flying about |
| Picture to 104%, play button and border turn gold | hover | 0.8s / 0.3s | The whole card plays; same as `video-cards` |

Reduced motion: none of this, the selection changes at once.

## Differences from Figma

- Play button and card are the ones of `video-cards`: the two buttons Figma stacks (a white one and a glass one) are one.
- Tablets get the phone's rows to swipe.

## To confirm

Video addresses are missing (all go to `#`), and whether a video opens in a popup or on a page.
