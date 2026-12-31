# Certification path

Three steps beside a drawn certificate, on Training & Education (Figma 1858:24614, phone 1894:33300). The texts are at the top of `Section.astro`. The certificate is HTML and CSS, sized from the picture's width (`--px` is one Figma px), so no image is needed.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Title, then the steps | fade in, rising 24px | once, each at 85% of the screen | 0.8s `power3.out`, 0.1s apart | Same arrival as the other sections |
| The back certificate, then the front one on top, the same way | with the steps | the same | The order of the path: Applied first, then Advanced |

Reduced motion: no arrival.

## Differences from Figma

- Phones: the certificate is under the steps. In Figma it is cut off at the right side.

## To confirm

- Step 3 says "Certificate of attendance", the drawing says "Certificate of completion".
