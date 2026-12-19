---
name: design-color-roles
description: "Turn a brand color into usable surfaces, text, actions and feedback for every supported theme. Use to establish or extend a product palette."
---

# Build a color palette

Use to establish or extend a product palette. Inspect existing primitives, semantic tokens, illustration colors and real component states. Identify fixed brand values and themes. Keep their jobs distinct. Do not introduce a second theme or migrate token formats without a request.

## Build the smallest useful set
Start with a page, a raised surface and readable text. Add muted text against both surfaces. Then choose the primary action and its foreground together. On a bright yellow fill try dark lettering before darkening the brand. A yellow logo can stay unchanged even if a yellow link needs a different shade. If there is no brand, choose a neutral base and a single accent from the product context. Introduce status colors only for actual messages.

Use [the pairing sheet](assets/pairs.csv) for each theme. Replace the example hex values and add rows wherever the same token sits on a different surface. Map pairs to existing aliases. Reuse equal values where sensible but keep independent roles when they can diverge, such as destructive actions and overdue labels.

## Test a small slice
Compose a selected row with a link, a focused action, a disabled action and an inline error. Can someone tell selection from hover after the cursor leaves? Keep a second cue such as a check or underline. Test adjacent fill, border and ring in both themes, including translucent layers. Measure final composites using the project's contrast checker. For WCAG AA start with 4.5 to 1 for normal text and 3 to 1 for required control boundaries. Check exceptions before applying either. In dark mode retest elevation and shadows rather than inverting light colors.

Return a role-to-value map, measured foreground/background pairs and a before/after of the hardest component where possible. State which tokens remain fixed and where a new alias is needed. Only implement the requested scope.

## Run the example
Use node scripts/contrast.mjs assets/pairs.csv from this folder. The [checker](scripts/contrast.mjs) accepts unquoted CSV and opaque six-digit sRGB values. Keep the headers. Inspect the selected-before and selected-after rows. On #DCEAFF, #707070 gives about 4.07 to 1. #555555 gives about 6.13. A check still conveys selection without hue. The focus examples assume an offset ring against the named page or raised background. Check the actual adjacent colors if the ring touches the button.
