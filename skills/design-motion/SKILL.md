---
name: design-motion
description: "Give a control immediate feedback and make transitions respond naturally when someone changes direction. Use for implementing motion on an existing interface."
---

# Design a transition

Use for implementing motion on an existing interface. Identify the trigger, what moves, what stays anchored and what a person must understand. Check the project's motion tokens, runtime and reduced-motion support first. Prefer no animation for repeated keyboard stepping or a change that should be instant.

## Connect the two states
Trace the trigger's location after collision handling. For a menu below a button, start near the top edge facing the trigger. Flip the origin when it opens above. For a disclosure that pushes other controls, decide whether the surrounding content must travel too. A transform alone leaves its layout slot unchanged. Use a reserved slot for swapping button labels.

Start a small popover around 160–200 ms with a quick departure and a soft landing. This is a trial value. Try a shorter exit and check ten repeated uses. Use steady movement for a scrubber while dragging, then settle after release. Avoid springs that carry text past its destination. Give a pending request immediate feedback without implying success.

## Keep ownership clear
Read [the reversible disclosure example](assets/disclosure.html) for a local toggle. State, focusability and pointer access change on intent. Let persistent elements transition from their current values. With unmounting, cancel stale cleanup when reopened and handle instant completion, interruption and navigation. Do not wait for animation completion to commit an action.

Test open → close → open before completion, pointer and keyboard, dismissal during a request and reduced motion. Remove nonessential travel in reduced mode while preserving feedback. Check focus, layout and settled state. Return the chosen timing, rejected alternative, implementation and tested interruption path.
