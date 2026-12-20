# Design a transition

Choose what should move, how quickly it should respond and when an instant change works better.

## Try it

> Our filter menu can open above or below its button. Design the transition and show how to test a quick reversal with a mouse and keyboard.

## What to look for

- Keep a menu attached to its button, even when it opens above it.
- Plan what happens if someone opens a drawer again while it’s closing.
- Give people the same feedback with reduced motion and keep keyboard selection in step with repeated presses.

## Check the answer

Open the menu above the button. Its bottom edge should stay near the trigger. Close and reopen it quickly to catch an old close callback hiding the new menu.

[Skill instructions](SKILL.md) · [disclosure.html](assets/disclosure.html)
