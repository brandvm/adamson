# Video cards

One white section on four pages; the videos and which page shows them are in `src/videos.ts`. The homepage has its own dark version, `09-videos`.

| Page | Figma | Title | Button |
|---|---|---|---|
| Touring and Festivals | 1907:106850 | Behind the Curtain | View More Videos → Videos |
| ArrayIntelligence | 1907:102829 | Tutorials | Training & Education → Training |
| Training & Education | 1907:112490 | Training videos | All videos → Videos |
| Company | 1907:116563 | Culture and Media | View more videos → Videos |

The whole card is one link (the title's, stretched over the card), so it is one tab stop.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Header, then the cards left to right, fade in rising 24px | once, top at 85% of the screen | 0.8s `power3.out`, 0.1s apart | Reading order, same as News |
| Picture pushes in to 104%, play button and border turn gold | hover | 0.8s / 0.3s | Shows that the whole card plays |

## Phones and tablets (under 992px)

A row to swipe (native scroll, snaps to a card), 300px cards on phones. Pictures stay 16:9, as on the phone Home in Figma; the other phone pages there crop them to 300 × 240, which cuts the titles printed in the pictures. Figma has no space left of the text there; 16px is used.

## Reduced motion

No arrival, no zoom.

## To confirm

- Popup player or article page? No video addresses yet, so every card goes to the Videos page.
- The play button is a darker glass than in Figma: a white triangle on clear glass can't be seen on the white Blueprint AV pictures.
- ArrayIntelligence: all three episodes have the picture of episode 1.
- Training: the text speaks of the ArrayIntelligence series, but the three videos are Blueprint AV tutorials.

## Media (`media/09-videos/`, shared with the homepage)

Up to 1280px wide in Figma; `making-milan` is 800px.
