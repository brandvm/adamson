# 13 · Footer

Figma: 486:399 (component "Footer" 486:398; parts: Footer / Link column 486:338, Social button 486:316, Input / Email + button 482:23). Root is `<footer class="ad-footer" data-section="13-footer">`. Dark (black, 1px `--ad-border` line on top), 1680 × 477 at the frame.

Layout: 80px top padding + 36px row padding; top row is brand (340px: logo 113px, address) · three link columns 64px apart · newsletter + socials (344px), spread with `space-between`; 80px below, the legal row (Body/XS, muted); 40px bottom padding.

## Motion

| # | What | Trigger | Timing / easing |
|---|---|---|---|
| 1 | Brand, the three link columns, the newsletter block and the legal row rise 24px and fade in, 0.08s apart | once, footer top at 90% of the viewport | 1s `power3.out` (GSAP) |
| 1b | Logo "volume up" intro (ported from the POC's `AdamsonLogo`): the striped mark is uncovered by a triangle growing from its bottom-right corner (stripes appear right to left like a volume ramp), then ADAMSON slides in letter by letter, each inside its own clip, timed so the N lands as the mark finishes | 0.15s after #1 starts (JS adds `.is-played`) | mark 1.6s; letters 0.9s each, 0.04s apart; `cubic-bezier(0.64, 0.05, 0, 1)` (CSS keyframes) |
| 2 | Links (columns, phone, legal): text brightens to white and a 1px underline draws in from the left | hover / focus-visible | colour 0.2s ease, underline 0.4s `--ad-ease-out` (CSS) |
| 3 | Social buttons: fill → `--ad-action-secondary-hover`, border → gold 40%; icon scales to 1.08 | hover | 0.2s ease / 0.4s `--ad-ease-out` (CSS) |
| 4 | Email field: border brightens on hover, turns gold 40% while focused. Subscribe uses `.ad-btn--contrast` hover | hover / focus | 0.2s (CSS) |

No large wordmark in the design, so the POC's frosted `Wordmark` was not used; the logo intro is the footer's one signature moment.

## Mobile (< 992px)

Single column: logo (88px) + address, the three link columns side by side, newsletter (full width, max 480px), socials, then copyright above the legal links (they wrap; each separator stays with the link before it). 56px top / 32px bottom padding. Checked at 390px: no horizontal overflow.

## Reduced motion

No reveal and no logo intro (everything visible at once); hover transitions are instant. Without JS the logo is simply shown (the hidden start state is only set by motion.js).

## To confirm

- Newsletter form is markup only (`action="#"`); hook it up to the real provider (Elementor Form / Mailchimp) in the build.
- Legal row: Figma lists Instagram · LinkedIn · Facebook · **Vimeo**, while the social buttons are LinkedIn · Instagram · Facebook · **YouTube**. Confirm which video channel.
- All links are `#`; phone links to `tel:+19059820520`.

## Media

- Logo: inline SVG in Section.astro (viewBox 600×580; mark + 7 letter paths from the POC's `AdamsonLogo.astro`), fill `#ac885d` sampled from the Figma logo image (the same PNG as `media/shared/logo-mark.png`). 113px wide in a 113px square box, as the Figma image. The POC used a darker gold (#816d4d); confirm which is the brand value.
- `media/13-footer/icon-linkedin.svg`, `icon-instagram.svg`, `icon-facebook.svg`, `icon-youtube.svg` (20px, white, from Figma).

## Site credit

"Website by: Brand Vision" sits after the copyright in the legal row (under it on phones). Brand Vision links to https://www.brandvm.com in a new tab (`target="_blank" rel="noopener"`; screen readers hear "opens in a new tab"). Not in Figma.
