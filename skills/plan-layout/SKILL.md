---
name: plan-layout
description: "Choose reading order, spacing and breakpoints around the content each screen needs to fit. Use for creating a layout or adapting one to smaller containers."
---

# Plan a responsive layout

Use for creating a layout or adapting one to smaller containers. Identify the first task, the context needed to do it, secondary actions and content that may collapse. Start with a logical reading and keyboard order. Sketch the narrow version in that order before deciding which parts can sit side by side.

Measure a real long title, actions with translated labels, gutters and the minimum useful width of the work area. Run [fit.mjs](scripts/fit.mjs) with the available width inside the container borders, padding per side, gap and each column minimum in CSS pixels, for example node scripts/fit.mjs 900 24 16 220 440 180. Use the result as a candidate boundary. Check both sides with actual content. Intrinsic sizes, scrollbar width and zoom can change the answer.

- Keep label-to-field spacing tighter than field-to-field spacing. Align visible edges, including toolbars and empty states. When cards gain lines, anchor actions deliberately instead of setting a fixed text height.
- For a split inbox, collapse the detail pane into a separate view when a usable message no longer fits. Preserve the selection and list scroll on return. For a comparison table, contained horizontal scrolling can preserve relationships better than a pile of cards.
- Prefer a container boundary when the same module lives in a sidebar and the main column. Reserve space for media and loading content. Keep sticky actions clear of the last field and keyboard.

Return layout rules by available width, what moves or disappears and how people recover it. Implement within the project's primitives if requested. Verify narrow, intermediate, wide and 200% text, one long item, many items and the empty state.

Measure a pane by reducing its width until a required label becomes ambiguous or the last action collides. Restore the smallest width that still works with the long sample and include padding and borders. The inbox example needs 920px. Compare 919 and 920. Measure both outside gutters from the container edges to the first and last columns. A shrinking end gutter can hide the failure even when there is no scrollbar.
