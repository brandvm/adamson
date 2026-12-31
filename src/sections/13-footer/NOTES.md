# 13 · Footer

Figma: "Footer · V2" 1604:537 (1680 × 664), phone 1775:26690 (390 × 935). Same footer on every page. Root is `<footer class="ad-footer" data-section="13-footer">`.

Rows, 64px apart: brand (logo 88px, headquarters, socials) and five link columns 64px apart · newsletter under a thin line · legal row with the language switcher. Links go where the navbar's menus go.

## Motion

The footer is on every page and people come to it for a link, so it stands still. One brand moment:

| What | Trigger | Timing | Why |
|---|---|---|---|
| Logo "volume up": the stripes appear right to left like a volume ramp, then ADAMSON slides in letter by letter | Logo comes into view, **once per visit** (sessionStorage) | mark 1.6s; letters 0.9s, 0.04s apart; `cubic-bezier(0.64, 0.05, 0, 1)` | Says what Adamson does at the page's sign-off; once, so it never gets in the way |
| Links: white text and an underline from the left | hover, keyboard focus | 0.2s / 0.4s | Shows what you're on |
| Social buttons and email field: border and fill | hover, focus | 0.2s | Same |
| Phone accordion | tap a title | 0.3s | Shows where the links came from |

Removed from the first version: the blocks rising and fading in on scroll, and the social icons growing.

## 991px and below

One column. The link columns fold into an accordion with Products open; each opens on its own. Without JavaScript all lists are open.

## Reduced motion

No logo intro, and every change is instant.

## Newsletter

Markup and a sent state only: **nothing is sent**. Connect it to the real provider (Elementor Form, Mailchimp…) and show the thank-you text on success. The provider is still to be confirmed.

## Not in Figma

- "Website by: Brand Vision", after the copyright. Opens https://www.brandvm.com in a new tab.
- The thank-you message, and the open language list (it opens upwards).

## To confirm

- History & Patents and Privacy have no page yet (`#`). Service login goes to today's address.
- The language list doesn't switch yet.
- Logo gold: #ac885d, sampled from the logo in Figma. It is lighter than `--ad-gold`, and the proof of concept used #816d4d. Confirm the brand value.

## Media

Logo is inline SVG in Section.astro. `media/13-footer/icon-*.svg` (20px, white), chevron from `media/shared/`.
