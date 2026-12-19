---
name: audit-interaction
description: "Catch duplicate submissions, lost edits and controls that fail with a keyboard or touch. Use for an interaction audit without changing product code."
---

# Stress-test controls

Use for an interaction audit without changing product code. Identify the action, legitimate input methods and expected last intent. Use a disposable local fixture with stubbed responses. Never send real invitations, charge a card or trigger a destructive live action.

Run [events.js](scripts/events.js) as a function on the control's stable container in the browser. Save its return value and call stop() on that value after the run. It captures event types and element tags, not typed text. Compare the order with network requests and the confirmed result. Two browser events alone do not prove duplicate writes.

## Probe the seams
- Activate once with a pointer, then Space or Enter as appropriate. Try touch with no hover. Press down, move away, release. Is cancellation possible? Can a drag be completed another way?
- Type in a combobox through an input method editor. Confirm composition without selecting a result by mistake. Return old results after newer ones. Check the visible query, highlighted option and submitted ID agree.
- Submit, immediately submit again, edit during pending, then reject the first response. Check draft retention, focus, accessible feedback and number of writes. On unknown outcome check reconciliation before recommending retry.
- Open a nested overlay and dismiss the inner one. Check that only the intended layer closes, focus returns and the underlying page works after closing both. Repeat after the original trigger disappears.

Choose applicable paths. Report the shortest failing sequence, expected versus actual state, event or request evidence, severity by lost work and a targeted regression assertion. Separate untested device behavior from confirmed defects.

Read events and dropped from stop(). Node numbers identify distinct DOM nodes in this run. They cannot distinguish data records recycled into the same virtual row. Check submitted IDs separately. If the latest 500 events lost the start, record a shorter path.
