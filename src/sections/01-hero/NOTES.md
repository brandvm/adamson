# 01 · Hero: VGx preloader + scroll video

Figma: [Home Preloader Sequence 783:7248](https://www.figma.com/design/Z9vjuAohqnHDLjOBc5ZQBb/Adamson?node-id=783-7248) (sequence) · [01 Hero 463:597](https://www.figma.com/design/Z9vjuAohqnHDLjOBc5ZQBb/Adamson?node-id=463-597) (hero content) · Status: in progress

Video master: `VGx Animation - 20260524 - Trim A.mp4` (3840×2160, 30fps, 444 frames). Face-on frame: **310 (10.33s)**: the driver has stopped turning and faces the camera, just before the second driver drops in (frame 321).

## Sequence

| # | What | Timing |
|---|---|---|
| 1 | **Version 1** (`data-preloader="logo"`): the Adamson logo draws itself (mark revealed bottom-right → top, then ADAMSON letter by letter), then holds | 1.6s + 0.35s |
| 2 | **Version 2** (`data-preloader="words"`): **PRECISION → IMPACT → ENGINEERED**, each the full width of the screen (Outfit 700). Each word **slams in**: it falls from 3.4–4.1× its size in 0.17s, speeding up, and stops dead. The landing squashes it, shakes the screen (0.33s), throws a gold flash (0.42s) and sends two gold copies of the word outwards (0.52s, 0.64s); then it creeps to 103% until the next word knocks it away. IMPACT hits hardest (`force` in motion.js: 1, 1.7, 1.25). Figma has the words small and still; changed on request, 2026-12-14 | 0.62s, 0.64s, 0.9s |
| 3 | The black panel slides up and off the screen, carrying the logo or word with it and uncovering the clip. It runs on the clip's own clock | 0.9s `cubic-bezier(0.76, 0, 0.24, 1)` |
| 4 | The clip starts with the slide and plays **frames 0 → 310 with a speed ramp** (baked into the file, 60fps, frames blended where it runs fast): the first 84% rushes by in 1.2s, then it winds down over 1.6s to about 0.4× as the driver settles face on. Scroll is locked | 2.8s |
| 5 | Over the end of the clip, on the clip's own clock: shade (1.7s), header (1.5s, down), headline lines (1.5s / 1.4s, rise from their masks), buttons (1.12s / 1s), artist strip (1s), ADAMSON wordmark (1.05s, fade + scale 1.06 → 1). All end on the last frame, ease `cubic-bezier(0.22, 0.61, 0.36, 1)` | last 1.7s |
| 6 | Scroll unlocks. Scrolling plays frames 310 → 443 (4.47s) over 1.2 screens of scroll, about two swipes (the section is 2.2 screens tall, sticky: `LENGTH` in Section.astro). The hero fades and lifts 3em over the first 55% of a screen; the wordmark is gone within the first 8% | scroll |

- The artist strip (Figma's Heard At) shows only artist names, as plain scrolling text fading out at both sides: no label, tours or venues, on request. One loop is 90s; hover pauses it.
- The ADAMSON wordmark sits at the **bottom**, just above the artist strip, and **behind the driver**: `.ad-hero__cover` is clipped by the driver's traced outline (a 96-point polygon, its lower half mirrored from the well-lit upper half, `driver-outline.json` from `scripts/trace-driver.mjs`), which motion.js animates over the clip's last 1.2s as the driver settles. Portrait screens need no clip: the wordmark is below the driver. Headline and the two buttons (Products → `#products`, the category slider pinned on Loudspeakers; Technology → `#technology`, the section; a 1.8s glide. Keep both ids: on `.ad-cats__slider` and on the Technology section) sit above it on the left. `--proof-h` in section.css is the artist strip's height: update it if that strip changes.
- **Panel** (`.ad-hero__frame`): rounded 20px corners under the header, 20px in from the sides (8px on phones), gold glow top left and grey top right. It fades in with the shade and fades out with the hero on scroll, leaving the video full screen.
- The two versions share all CSS and motion: only `data-preloader` and the markup inside `.ad-hero__preloader` differ.
- From page load to scrolling: about 4.8s in version 1 and 5s in version 2, once the clip has loaded (it was 8.9s).
- Steps 1–5 play **on every page load**, reloads included. Esc skips to the end. For review: `?skip` opens on the face-on frame with the hero in place.
- Never leaves the page locked: if the clip hasn't loaded 12s after the logo or last word, or nothing has played after 25s, it skips.

## Video files (`media/01-hero/vgx/`)

| Size | Intro | Scrub | Used when the video is drawn at… |
|---|---|---|---|
| 2160 (4K) | 8.3 MB, ramped | 12.9 MB | over 2560 device px wide (retina laptops, 4K screens) |
| 1440 | 4.6 MB, ramped | 8.9 MB | 1920–2560 device px |
| 1080 | 2.5 MB, ramped | 5.1 MB | up to 1920 device px (most phones) |

- Scrub files have a keyframe every 4 frames and no B-frames, so any frame shows at once. They're downloaded whole (fetched as a blob) before scrubbing starts; if that takes over 1.5s past the intro, the browser streams instead.
- The intro is ramped at full 4K and then scaled for each size. All files are H.264 High, BT.709 tagged, CRF 17–19 (scrub SSIM ≥ 0.997 against the master).
- Re-cut with `node scripts/encode-vgx.mjs <master>`, then `node scripts/trace-driver.mjs` (the ramp settings are at the top of that script).

## Scrub smoothing
The video time eases toward the scroll position (`1 − e^(−14·dt)` per frame) on top of Lenis smooth scroll, so fast scrolls don't jump frames.

## Reduced motion
No preloader and no scrubbing: the face-on poster with the hero, one screen tall. The artist strip stops.

## Elementor notes
- The three words use **Outfit 700**; the rest of the site uses 300, 400 and 500. Load all four weights.
- Keep the inline `<script>` at the top of the section: it runs before paint and decides between playing and skipping the intro (adds `ad-intro-play` / `ad-intro-skip` to `<html>`).
- The section needs the header's `.ad-header__bar` on the page: it is hidden during the intro and brought in with the hero.
- `data-video-base` must point at the uploaded video folder; `data-sizes` lists the files.
