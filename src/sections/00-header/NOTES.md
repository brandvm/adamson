# 00 · Header

Figma: [486:219](https://www.figma.com/design/Z9vjuAohqnHDLjOBc5ZQBb/Adamson?node-id=486-219), drop-downs and phone menus beside it · Status: built, awaiting review

## Layout
- Fixed to the top, 96px tall at 1680 (6em), 48px side margins; 64px below 992px.
- Logo left, nav centred, language / Login / Contact Us right.
- Drop-downs sit 8px under the bar, centred on the page: 1304px (Products), 1284px (Technology, Applications, Company), 900px (Support).
- Below 992px: logo, search and menu button (Figma variant A). The menu fills the screen: main list → section → product category.
- All menus come from the one `menu` list at the top of `Section.astro`.

## Motion
The menu is a tool, so movement only answers "what opened?" and "where am I?". Nothing staggers, bounces or loops.

| What | Trigger | Animation | Why |
|---|---|---|---|
| Glass background | Page scrolled more than 40px | Fades in, 0.6s; white glass and dark text over light sections | Keeps the links readable |
| White bar stays white | A drop-down opens over a light page, not yet scrolled | Only the drop-down is black; once scrolled the bar turns black with it | The bar does not flash from white to black on hover |
| Hide / show | Scroll down past 200px / any scroll up | Slides out / in, 0.6s `cubic-bezier(0.2, 0.7, 0.2, 1)` | Gives the page the room, back on demand |
| Panel opens | Hover for 0.1s, tap, or the chevron button | Fades in 0.2s while dropping 8px, 0.3s; chevron turns; bar goes black | Ties the panel to the bar it came from |
| Page dims and blurs | A drop-down or search is open | A 60% black layer fades over the page while it blurs to 12px, 0.4s, and out when it closes; the bar and panel stay clear; it holds still while moving between entries | Puts the attention on the menu and separates it from dark pages |
| Moving to another entry | Hover the next one | The panel resizes to the new content, 0.4s; old content fades out and new content fades in with a 32px slide, following the direction you moved along the bar | It is one menu, not five, and you see which way you went |
| Search | Click the icon; type | Same panel, resized to the field and its links; it grows and shrinks with the results, 0.4s | Search is part of the menu, not a separate place |
| Product category | Loudspeakers is open from the start; hover or focus another row | Other rows dim, its series and featured product fade in, 0.2s | Shows which list you are looking at |
| Panel closes | 0.25s after leaving, scroll down, Escape, click outside | Reverse of opening | A slip of the mouse doesn't lose the menu |
| Phone menu | Menu button | Fades in 0.2s, the three lines become a cross | |
| Phone screens | Tap a row / Back | New screen slides in from the right, back slides from the left, 0.35s | Direction tells you how deep you are |

While a category is open, moving right towards its list doesn't switch category when the pointer crosses another row.

## Moving fast between menus
The surface and the content edge read one animated size (`--mega-w`, `--mega-h`, registered with `@property`), and a menu that is still closing counts as the one you came from. Keep both: separate timers for size and clipping drift apart when someone changes direction quickly.

## Keyboard and touch
- Search: the cursor starts in the field, arrow keys move through the results, Enter opens the first one, Escape closes.
- The name is a link to the page; the chevron next to it is a button that opens the menu. Tab goes row → its series → its product → next row. Escape closes and returns to the chevron.
- Touch on wide screens: first tap opens, second tap follows the link. Same for the product categories.
- Phone menu: the page behind can't scroll or take focus. Escape goes back one screen, then closes.

## Reduced motion
Same behaviour, no transitions: panels and screens appear at once.

## Not in Figma, please confirm
- **Technology** has a menu but no chevron in Figma; one was added so it matches the others.
- **Search** isn't designed in Figma. It opens in the menu panel (a full screen on phones) with quick links, then results grouped by section, five at most in each. It searches the page names and extra words listed in `Section.astro`.
- **Language** list (English / Français) is a simple list in the menu style.
- **Login** and **Service login** go to today's login page. **History & Patents** has no page yet (`#`).
- All six series open the one series template (E Series). Electronics sub-links and Blueprint AV™ open their parent page. The project cards open Projects.
- Products opens with Loudspeakers selected (asked for in review); Figma's default has nothing selected.
- The VGt / XG8 / ArrayIntelligence logos are lined up with the text; in Figma they sit about 10px in.

## Elementor notes
Search: keep the look, but feed it from WordPress (a REST search on `/wp-json/wp/v2/search`), so new products and pages are found without editing the header. Whether it should also search inside downloads needs a decision.

Build as the theme header (Elementor Theme Builder → Header) with "sticky" off, best as one HTML widget with `markup.html`: the drop-downs depend on this exact structure. The classes `is-scrolled`, `is-hidden`, `is-light`, `is-open` and `is-phone-open` are toggled by `motion.js`.
