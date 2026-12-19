---
name: design-focus
description: "Give dialogs, menus and dynamic screens a clear keyboard path, including where focus goes after an item vanishes. Use for implementing keyboard behavior and focus recovery."
---

# Plan keyboard and focus behavior

Use for implementing keyboard behavior and focus recovery. Check the existing component library before adding handlers. Identify whether this is navigation, a disclosure, an application menu or a modal. A list of ordinary links often needs a disclosure with normal Tab order. An ARIA menu needs the matching composite keyboard model. Prefer a native button over emulating activation.

## Decide every landing point
Use [the focus route table](assets/focus.csv) to trace opening, Tab, Shift+Tab, dismissal, success and failure. Keep DOM order logical and avoid positive tabindex. For a modal, name it from its visible heading, move focus inside, contain traversal, make background content inert and provide a visible way out. Use existing primitives or native showModal where available. A disclosure should not trap focus.

For a long modal, focus a title with tabindex="-1" to keep the beginning visible. For a risky action consider the least destructive choice first. After closing, restore the trigger if still useful. If deletion removed it, choose the next row's equivalent action, previous row or empty-state action. Wait for the target to mount before moving focus. Check that library restoration does not steal it back.

Keep focus visible against both themes and clear of sticky footers. When a form fails, associate errors with fields and give a useful starting point such as the first invalid field or linked summary. Announce background status without moving the cursor away from ongoing work.

Test keyboard alone in both directions, Escape on the top layer, nested overlays, validation, deletion of the last item and route changes. Inspect the accessibility tree. Report which screen reader checks actually ran and any platform-specific gaps.

With a native dialog, the browser may visit its own chrome before the next page stop. Verify the background stays inert. Avoid adding a second focus trap to force an immediate wrap.
