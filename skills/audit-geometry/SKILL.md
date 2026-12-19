---
name: audit-geometry
description: "Catch uneven corners, off-center icons and hit areas that look larger than they are. Use for a read-only geometry pass."
---

# Audit shape and alignment

Use for a read-only geometry pass. Compare repeated controls on the same screen before proposing a global radius or alignment rule.

Run [boxes.js](scripts/boxes.js) in the browser as a function on a real component root, such as document.querySelector("article"). It returns rendered border boxes and computed corner strings. Use DOM order to locate the elements. Measurements include transforms while computed radii can be percentages or scaled down at paint time. Inspect transformed or clipped cases visually.

- For concentric circular corners subtract the measured outer-to-inner edge gap from the outer radius, clamped to zero. Check both axes and each edge. A mismatch matters when a stripe visibly pinches or flares. Independent controls, asymmetry and different curve families can be intentional.
- For a lopsided icon, compare its viewBox, actual path bounds and surrounding button box. A centered triangular play glyph can still look left-heavy. Try moving the glyph alone in a temporary preview, then check its mirrored version and neighboring icons at 1× and 2×. Never move the hit target to compensate.
- Tab into adjacent controls. Look for rings cut by a rounded ancestor. Probe near the visual edge with elementFromPoint and check which action receives the hit, including padding and overlays. A 16px drawing can have a generous button. Assess small targets against spacing and applicable exceptions before flagging.
- Zoom and compare opposite edges. Distinguish raster rounding at a single zoom from a persistent offset. Look for a border added only on selection that displaces content.

Report selector, state, expected geometry, observed gap or visual evidence, owning token or SVG and one minimal correction. Keep optical suggestions separate from broken hit areas.

The probe returns parent gaps in top, right, bottom, left order and center offset in x, y. For an icon with 8px left and 12px right gaps expect −2px on x. Inspect both SVG and path. Retest the path after a temporary 2px adjustment and leave the button box untouched.
