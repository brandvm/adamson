# 01 · Hero: VGx preloader + scroll video

Figma: [Home Preloader Sequence 783:7248](https://www.figma.com/design/Z9vjuAohqnHDLjOBc5ZQBb/Adamson?node-id=783-7248) (sequence) · [01 Hero 463:597](https://www.figma.com/design/Z9vjuAohqnHDLjOBc5ZQBb/Adamson?node-id=463-597) (hero content) · Status: in progress

Video master: `VGx Animation - 20260524 - Trim A.mp4` (3840×2160, 30fps, 444 frames). Face-on frame: **310 (10.33s)**: the driver has stopped turning and faces the camera, just before the second driver drops in (frame 321).

## Sequence

| # | What | Timing |
|---|---|---|
| 1 | Logo intro (mark revealed bottom-right → top, then ADAMSON letter by letter) | 1.95s |
| 2 | Words **PRECISION → IMPACT → ENGINEERED**. Each lands at 1.7× size with letters spread 0.3em, snapping to size in 350ms `cubic-bezier(0.16, 1, 0.3, 1)`; the previous word fades and shrinks to 0.94 in 150ms | 420ms apart; ENGINEERED holds 1s |
| 3 | A gold line draws out from the left (260ms), then ENGINEERED unzips left → right: a horn-shaped opening with a gold rim and glow travels across, the clip playing inside it | 1.5s `cubic-bezier(0.55, 0.05, 0.3, 1)` |
| 4 | Intro clip plays **frames 0 → 310 at normal speed** (10.37s). Scroll is locked | 10.37s |
| 5 | Over the end of the clip, on the clip's own clock: shade (1.7s), header (1.5s, down), headline lines (1.5s / 1.4s, rise from their masks), text (1.25s), buttons (1.12s / 1s), Heard At (1s), ADAMSON wordmark (1.05s, fade + scale 1.06 → 1). All end on the last frame, ease `cubic-bezier(0.22, 0.61, 0.36, 1)` | last 1.7s |
| 6 | Scroll unlocks. Scrolling plays frames 310 → 443 (4.47s) across the section's height (4 screens, sticky). The hero fades and lifts 3em over the first 55% of a screen; the wordmark is gone within the first 8% | scroll |

- The wordmark sits **behind** the driver: it is clipped by the driver's traced outline, which follows the driver over the last 1.47s of the clip (`driver-outline.json`). Not on portrait phones, where the video isn't a full-screen cover.
- Steps 1–5 play once per browser tab (sessionStorage `adamson-intro`). After that the page opens on the face-on frame with the hero in place. **Skip** (or Esc) jumps there; **Replay intro** plays it again.
- Never leaves the page locked: if the clip hasn't loaded 12s after ENGINEERED, or nothing has played after 25s, it skips.

## Video files (`media/01-hero/vgx/`)

| Size | Intro | Scrub | Used when the video is drawn at… |
|---|---|---|---|
| 2160 (4K) | 7.3 MB, the master's own frames (no re-encode) | 12.9 MB | over 2560 device px wide (retina laptops, 4K screens) |
| 1440 | 6.0 MB | 8.9 MB | 1920–2560 device px |
| 1080 | 3.2 MB | 5.1 MB | up to 1920 device px (most phones) |

- Scrub files have a keyframe every 4 frames and no B-frames, so any frame shows at once. They're downloaded whole (fetched as a blob) before scrubbing starts; if that takes over 1.5s past the intro, the browser streams instead.
- All files are H.264 High, BT.709 tagged, quality CRF 18–19 (SSIM ≥ 0.997 against the master).
- Re-cut with `node scripts/encode-vgx.mjs <master>` then `node scripts/trace-driver.mjs`.

## Scrub smoothing
The video time eases toward the scroll position (`1 − e^(−14·dt)` per frame) on top of Lenis smooth scroll, so fast scrolls don't jump frames.

## Reduced motion
No preloader and no scrubbing: the face-on poster with the hero, one screen tall. The Heard At marquee stops.

## Elementor notes
- Keep the inline `<script>` at the top of the section: it runs before paint and decides between playing and skipping the intro (adds `ad-intro-play` / `ad-intro-skip` to `<html>`).
- The section needs the header's `.ad-header__bar` on the page: it is hidden during the intro and brought in with the hero.
- `data-video-base` must point at the uploaded video folder; `data-sizes` lists the files.
