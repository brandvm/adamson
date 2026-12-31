# File library

Downloads, Figma 1314:17568 (phone 1894:79949). Content: `src/file-library.ts` (files, product families with their models, file types).

- Products, file types and the search field in the hero (`search-hero`) work together. Files about a whole family show for each of its models, files about all products show for every product.
- A link can open the page filtered: `support/downloads?product=e-series` or `?product=vgt`. Meant for "All downloads" on the series and product pages.
- Enter in the hero's field moves to the results. Chosen files stay chosen when the filters change.
- To build: the files themselves (every Download goes to `#`), and Download selected, which should pack the chosen files in one ZIP. In the prototype it does nothing.

## Motion

| What | Trigger | Timing | Why |
|---|---|---|---|
| Filters, title, list fade in, rising 24px | each at 85% of the screen, once | 0.8s, 0.1s apart | Same arrival as the other sections |
| Files that don't match close, the rest move up | filter or search | 0.45s (fade 0.3s) | Shows that the list got shorter, instead of a jump |
| A family opens to its models | its arrow, or choosing the family | 0.35s | Shows where the models belong |
| List fades in again | sort | 0.4s | The order changed |

On large screens the filters stay in view while the list scrolls. Reduced motion: no movement, everything changes at once.

## Differences from Figma

- Opens on all files, nothing chosen. Figma shows the state with E15 chosen; that finds the same nine files plus the EASE data.
- 22 files instead of 9: every file named elsewhere in the Figma file was added, so the other filters have something to show.
- Phones: the filters are behind a button, else they push the files 700px down. Figma's stretched checkboxes and separate column names are left out.
