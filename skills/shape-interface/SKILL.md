---
name: shape-interface
description: "Set corners for cards, controls and nested surfaces using the actual gaps between their edges. Use to choose shapes and implement radius tokens on a component family."
---

# Choose corner radii

Use to choose shapes and implement radius tokens on a component family. Start with the existing visual language and smallest recurring control. Compare sharp and circular corners at the same scale. Try a continuous curve only if the target renderer supports it and a circular fallback still looks deliberate. Preserve pills for genuinely capsule-like controls. A badge and a card need not share the same numeric radius.

## Fit nested corners
Read border-box dimensions at the final size. For parallel, circular corners with a uniform inset, use inner radius = max(0, outer radius − edge-to-edge inset). Include the outer border and padding. With an outer radius of 20, a 1px border and 7px padding, try 12. If the inner image radius is fixed instead, add the inset to get the parent. Run node scripts/radius.mjs 20 1 7 with CSS pixel numbers from this skill. [Calculator](scripts/radius.mjs).

If top and side gaps differ, the centers cannot both align with a single circular value. Check whether the gutters should match first. Otherwise compare a deliberate optical adjustment. Avoid applying the equation to independent buttons floating in a card, squircles, percentage corners or partially flush imagery. Check whether the browser reduces oversized radii on short edges.

## Apply and verify
Name tokens for stable component roles. Keep a derived inset near the parent instead of proliferating one-off tokens. Test the smallest and largest instances, clipped image, focus ring and selected border at normal scale and zoom. Clipping artwork must not cut off the keyboard ring. Return the values, measured insets and exceptions with one concrete nesting example.

For equal circular corners supply optional border-box width and height. With 48 1 7 120 40, the 40px height limits the outer curve to 20px. The matching inner radius is 12px. A zero inner radius means there is no inner arc to align. Mixed radii require the [CSS overlap algorithm](https://www.w3.org/TR/css-backgrounds-3/#corner-overlap).
