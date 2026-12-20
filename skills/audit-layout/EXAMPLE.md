# Audit responsive layouts

Find the screen widths where a label gets cut off, two buttons overlap or a fixed bar hides an action.

## Try it

> Check the order editor with the filters open. On a small laptop the Save button disappears behind the footer. Find the affected widths and tell me how to verify the fix.

## What to look for

- Try narrow, medium and wide layouts, then resize around the points where columns change or a sidebar opens.
- Compare a width that fails with a nearby width that works. Trace the clipped element back to the container limiting its size.
- Get a focused fix and a way to check it. The audit leaves your files untouched.

## Check the answer

Keep the filters open at both widths. Tab to Save and check that the footer leaves the focused button visible, even when the page has no horizontal scrollbar.

[Skill instructions](SKILL.md) · [overflow.js](scripts/overflow.js)
