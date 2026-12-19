---
name: audit-layout
description: "Find exactly where a layout breaks, including split views, long labels and sticky controls. Use to review layout across a page or route set without editing."
---

# Audit responsive layouts

Use to review layout across a page or route set without editing. Inventory entry points, shared shells, sticky regions, hidden navigation and states reached after input. Record the tested routes and content. If only screenshots exist, describe visible collisions and avoid guessing breakpoint values.

Start narrow, mid-size and wide. Resize continuously around each grid change and sidebar toggle. Bracket a failure and narrow the interval until you can report a failing width and a nearby working width. Reopen popovers and drawers after resizing. A wide monitor with a narrow pane is a separate case.

Evaluate [overflow.js](scripts/overflow.js) as a browser function with no arguments or a component root. Trace candidates from the clipped child to the first container that constrains it. Ignore deliberate carousels, closed offscreen layers and scrollable data tables if every action is reachable. For flex and grid, temporarily relax the intrinsic minimum before blaming the gap. Check that this does not merely clip the value. Avoid hiding page overflow as a fix.

Exercise a long translation, unbroken identifier, loaded and missing media, empty results, zoom and text enlargement. Tab to the final field with sticky controls present. Check the virtual keyboard on a device if available and distinguish emulation. Inspect visible collisions even when scroll width is clean.

Return each distinct cause once with route, state, viewport and container dimensions, reproduction, affected task, source and smallest repair. For an approved fix retest on both sides of the boundary and its other consumers.

For a two-line label inside a fixed-height row, inspect y and the reported clipping ancestors. Temporarily remove the row height, rerun and check its neighbors. A normal vertical scroll container can also appear here. Confirm that content cannot be reached before reporting a defect.
