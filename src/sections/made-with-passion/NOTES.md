# Manufactured with passion

The words with a round photo between them, on Manufacturing (Figma 1305:35757, called "Featured videos (dark)"). The photo's layer is named "circle → full-bleed": that is the motion below.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Words fade in, rising 24px | section at 50% of the screen, once | 0.8s, 0.1s apart | Same arrival as the other sections |
| The round photo opens to the full screen behind the words and darkens by 60% | scroll; the section holds (sticky) for one screen of scroll: it opens over the first 80%, then rests | tied to the scroll | From the words to the material itself |

How it opens: `motion.js` adds `.is-open`, which makes the photo as large as the stage. A round `clip-path: inset()` opens while the photo scales up to its full size. No parent may have `overflow: hidden`, or it stops holding.

991px and below, and reduced motion: nothing holds or opens; the photo stays round (word, photo, words under each other on small screens).

## Differences from Figma

- The small text is lighter, so it can be read over the photo.
- Phones: the photo is between the words, not over them.
- Two hidden video cards in the Figma layer are left out.
