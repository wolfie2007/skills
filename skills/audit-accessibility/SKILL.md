---
name: audit-accessibility
description: "Review complete tasks for keyboard barriers, missing names, hidden focus and feedback people can miss. Use for a task-based accessibility review."
---

# Audit accessibility

Use for a task-based accessibility review. Work read-only unless fixes are requested. Select the routes and states, target standard and supported environments. Start with keyboard alone before scanning. Record the actual browser, zoom, assistive technology and device. Do not claim conformance from a scan or simulated screen reader.

Run [focus-log.js](scripts/focus-log.js) as a function in the page. Keep its return value, navigate, then call stop() on it. Use the log to retrace stops and check suspect rectangles visually. It cannot establish accessible names, visibility behind overlays or screen reader announcements. Repeat per frame or route as needed.

## Complete a task
- Tab forward and backward, use the appropriate activation and arrow keys and dismiss overlays. Inspect the ring under sticky headers, offscreen drawers and loading states. A modal keeping focus inside can be correct if users can exit.
- Inspect names, roles, values and state in the accessibility tree. Compare the accessible name with the visible label. Check icon buttons in context and repeated rows. Confirm landmarks and headings lead to the main task.
- Trigger validation and a successful async update. Check instructions survive typing, errors identify the field and corrective action, and feedback is available without moving focus unnecessarily. Verify actual announcements with assistive technology where available.
- Review text enlargement, reflow at 320 CSS pixels, color-independent cues, motion preference and non-drag operation. Consider exceptions for inherently two-dimensional content. Test pointer targets including spacing before reporting size failures.

Use project scanners when available and manually reproduce findings. Return blockers first with route, steps, observed behavior, impact, source, proposed fix and retest. Link verified WCAG criteria only where applicable. Mark suspected and untested cases.

Check final foreground/background pairs on every theme. At WCAG AA use 4.5 to 1 for regular text, 3 to 1 for large text and 3 to 1 against adjacent colors for required visual information identifying controls and states. Check applicable exceptions, including inactive controls. Measure placeholders too. Distinguish browser chrome focus from focus escaping to the background. The logger keeps the latest 250 events and reports dropped count. Check window blur against a recording.

Coordinates are snapshots at focusin. In WebKit a button may appear offscreen in the log before automatic scrolling brings it into view. Wait for scrolling to settle, inspect document.activeElement.getBoundingClientRect() again and check occlusion visually. Only report a persistent problem.
