---
name: audit-typography
description: "Find clipped text, missing weights, weak hierarchy and inconsistent styles across a page or an entire interface. Use for a read-only review of typography across rendered pages."
---

# Audit typography

Use for a read-only review of typography across rendered pages. Inventory routes, templates and states in scope, including the footer, popovers, validation, dense tables and content loaded after scroll. On a large site identify sampled templates and omitted routes. For source-only access give code evidence and list unconfirmed visual risks separately.

## Collect evidence
Evaluate [inventory.js](scripts/inventory.js) as a function in the page after fonts settle. Call it with no arguments or a specific DOM subtree. Repeat at desktop, the narrowest supported width and the first width where wrapping changes. Group by job and component, then resolve each outlier back to the winning declaration or token. The script sees computed families, not actual glyph selection. Inspect rendered fonts per script and the network for failed requests, synthesized weights and unnecessary faces. Check iframes and shadow roots separately.

## Read it in use
- Follow the main task with the heading hidden. If supporting metadata pulls focus from the price, compare weight and spacing before enlarging everything. Distinguish an intentional display style from an accidental one-off.
- Replace the shortest plausible label with a real long translation in a disposable fixture. Check the last characters, including the file extension, focus outline and descenders. Intentional truncation with an accessible full value can be correct.
- Change values repeatedly in totals and timers. Compare neighboring positions before prescribing tabular figures. Check line wrapping at 200% text and block the primary font in a local run. Watch actions shift while the fallback swaps.
- Compare headings by role across routes. Check heading semantics separately. A small section heading can still need a high semantic level.

Return ranked issues with route, state, selector, width, intended role, observed effect, source and smallest fix. Include an exact retest for each. Consolidate repeated causes and keep optional taste changes separate. Do not edit without a repair request.

Use the returned locator on the same DOM snapshot. Placeholder styles are separate rows. If a 36px title sits inside a 22px clipping ancestor, the title itself may show zero excess. Inspect ancestors, temporarily allow the parent to grow and recheck both lines. Scroll containers can be intentional.
