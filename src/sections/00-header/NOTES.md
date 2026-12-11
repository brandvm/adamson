# 00 · Header

Figma: [486:219](https://www.figma.com/design/Z9vjuAohqnHDLjOBc5ZQBb/Adamson?node-id=486-219) · Status: in progress (ported from adamson-poc, awaiting review)

## Layout
- Fixed to the top, 96px tall at 1680 (6em), 72px below 992px.
- Logo left, nav centred, language / login / Contact Us right. Below 992px: logo and Contact Us only (mobile menu still to design).

## Motion
| What | Trigger | Animation |
|---|---|---|
| Glass background | Page scrolled more than 40px | Background `#0000003d` + 32px backdrop blur + subtle bottom border fade in, 0.6s ease |
| Hide | Scrolling down, more than 200px from the top | Slides up out of view (translateY −100%), 0.6s `cubic-bezier(0.2, 0.7, 0.2, 1)` |
| Show | Any scroll up | Slides back in, same timing |
| Link hover | Hover | Text to gold-light `#ab9981`, 0.2s |

## Reduced motion
Same behaviour (it is a state change, not decoration).

## Elementor notes
Build as the theme header (Elementor Theme Builder → Header) with the "sticky" off: the classes `is-scrolled` / `is-hidden` are toggled by `motion.js` on the header element.
