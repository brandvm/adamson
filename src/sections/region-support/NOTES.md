# Regional support

A card for each region and three other ways to get help. The same section on Support (Figma 1856:24532, phone 1894:79525) and Contact (1856:24639, phone 1894:37500). The regions are in `src/region-support.ts`; the three other ways are in `Section.astro`.

The Contact buttons open an e-mail, as noted in Figma. Request a demo goes to the form on Contact.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Heading and cards fade in, rising 24px | each at 85% of the screen, once | 0.8s, 0.1s apart | Same arrival as the other sections |
| Links turn gold | hover | 0.2s | Shows they are links |

Reduced motion: no fade.

## Phones and tablets

The regions are a row to swipe, the other ways are stacked, as in Figma.

## To confirm

- `[TBC]`: the managers and phone numbers of EMEA and APAC. AMER's manager is only "Lee".
- Find a partner has no address yet (`#`). Service login opens today's page on legacy.adamson.ai.
