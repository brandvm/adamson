# 05 · Applications

Figma: 463:871 (cards: Card · TOURING 463:872, Card · INSTALL 463:882). Dark section, 120px top and bottom, two cards 765 + 763 × 770, 16px apart.

## Build

Each card is a link, four layers back to front:

1. **Photo** (`.ad-apps__bg`): a render of Figma's photo layer as it shows in the card, with its crop and **exposure filter** baked in (touring −0.24, install smoke −0.39). Fills the card.
2. **Word** (`.ad-apps__word`): TOURING / INSTALL at ~175px, cut by the card's top edge. As in Figma it's stacked copies: soft-light white (60% on Touring, 100% on Install), a 20% tinted normal layer, soft-light white again. Figma also puts a 64px **background blur** on the word; CSS can't blur behind glyphs, so a bottom "frost" layer fills each letter with a pre-blurred copy of the photo (`*-frost.webp`, 192px wide), positioned per letter by `motion.js` (`--fx` / `--fy`, recomputed on resize).
   Don't transform or fade the word's `<p>`: that makes it a stacking context, and then the soft-light layers stop blending with the photo. Animate the letters (`.ad-apps__ch`) instead.
3. **Cut-out** (`.ad-apps__fg`): the performer / the speaker stack, so the word sits behind them. Box 802.667px wide from the card's top-left (wider than the card, as in Figma).
4. **Shade**: Figma's bottom gradient (Touring 0 → 70% black, Install 0 → 50%), then the label (H4) and the 60px Arrow link.

All positions inside a card are Figma px × `--u` (one Figma px of that card, `100cqw / card width`; cards are inline-size containers), so a card scales as one picture at any width.

## Motion

| # | What | Trigger | Timing / easing |
|---|---|---|---|
| 1 | Card rises 60px and fades in; the second card follows the first by 0.15s (desktop only) | once, card top at 85% of the viewport | 1.2s `power3.out` |
| 2 | Photo settles from a 12% zoom; cut-out settles from 8% (from its bottom edge) at the same time, so the subject seems to land | with 1 | 1.8s / 1.6s `power3.out` |
| 3 | The word drops in letter by letter from above the card's top edge, behind the cut-out (all stacked layers in sync) | 0.35s into 1 | 1.1s `power4.out`, 0.05s stagger |
| 4 | Label row fades up 16px | 0.6s into 1 | 0.9s `power3.out` |
| 5 | Depth: the photo drifts −2% → +2% of its height while the card crosses the screen (zoomed 5% so its edges never show); the word and cut-out stay put | scroll, scrubbed | linear |
| 6 | Hover / focus: photo eases to 1.04, cut-out to 1.06 (from its base) so the subject steps forward; Arrow link takes its Figma Hover state (secondary-hover fill, gold border) and the arrow nudges 3px right | hover | 1.2s `cubic-bezier(0.2, 0.7, 0.2, 1)` (zoom), 0.3s (arrow colours), 0.5s (nudge) |

GSAP animates only the layer wrappers (`.ad-apps__bg`, `.ad-apps__fg`); the hover zoom is CSS `scale` on the `<img>` inside. Keep that split: GSAP sets an inline `scale: none` on elements it transforms, which would cancel a CSS `scale` there.

- **Under 992px** the cards stack, full width (max 640px), each at its Figma proportions (everything scales with the card). Label 24px, row 20px from the edges, arrow 44px. Same reveal, no stagger between cards.
- **Reduced motion**: no reveal, no parallax, no hover zoom or nudge; everything visible; the arrow still changes colour on hover. The frost still lines up (it isn't motion).

## To confirm with the designer

- **Touring label** is "Applications" in Figma, with an annotation "Applications → Touring". Kept "Applications"; likely should read "Touring".
- Install's annotation "Applications → Installed Sound": capitalisation ("Installed sound" in Figma).
- Both cards link to `#`.
- The word's colour is close but a little lighter than Figma's render (Figma's soft-light / background-blur maths differ slightly from the browser's). The values are Figma's; nudge the tint if it needs to match more closely.
- The depth parallax shows the photo 5% larger than in Figma, so its crop is slightly tighter.
- Install has a concert-hall photo (Image · install, 463:883) and two gradients under the smoke photo, fully covered in Figma, so they aren't built.

## Media (`media/05-applications/`)

- `touring-bg.webp`, `install-bg.webp`: Figma renders of the photo layers as they show in the card, 2× (1530 / 1526 × 1540), crop and exposure baked in.
- `touring-bg.webp` has no singer in it (Figma review page): she is only in the cut-out, so she doesn't show twice when the layers move apart.
- `touring-fg.webp`: cut-out from the full-res source (3036 × 3872), Figma's crop (rows 22.35%–97.6%) at 1606 × 1540, exposure −0.29 baked in (× 0.58).
- `install-fg.webp`: cut-out from the full-res source (2876 × 3872, no exposure filter), cropped below what can show, 1606px wide.
- `touring-frost.webp`, `install-frost.webp`: 192px blurred copies of the photos for the word's frost layer.
- `icon-arrow-right.svg`: Arrow link icon.
