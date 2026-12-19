---
name: audit-motion
description: "Test for jumps, late feedback and transitions that break when input arrives before the animation ends. Use for read-only motion review."
---

# Audit motion

Use for read-only motion review. Pick an actual interaction and define its correct settled state. Record screen, input, trigger, viewport, motion preference and hardware or emulation. Distinguish a late start from long travel and a stale finish.

Run [trace.js](scripts/trace.js) as a browser function on a stable ancestor just before triggering the interaction. Await the returned promise while a separate input drives the page. Inspect the timeline for new animation identities, repeated delays and overlaps. It samples CSS and Web Animations visible to getAnimations, not canvas or direct JavaScript updates. Its frame intervals include probe cost. Confirm suspected jank in a performance trace without the probe.

## Try to break the handoff
- Reverse near the start, halfway through and just before completion. Record whether a drawer snaps, ignores input or closes after reopening. Inspect key changes, queued timers and stale exit callbacks before recommending a different curve.
- Open near a screen edge so placement flips. Check origin and whether the trigger shifts under the pointer. Resize while open. Inspect surrounding content for a missing reserved slot.
- Tab and press Escape during exit. Confirm hidden items no longer receive focus or intercept hits. Repeat with reduced motion from a fresh load. An absent completion event must not leave the screen locked.
- On a busy page, distinguish paint, layout and scripting work in the trace. Try disabling a single effect temporarily. A slow network response is not evidence of a slow animation.

Return ranked reproductions with evidence, likely owning code, smallest correction and replay steps. Keep timing preferences separate from dropped input and misleading feedback.

Trigger markers record event handling inside the sampled subtree. Include the trigger in that root. The interval to the first active frame is an observation of animation startup, not a measurement of input latency or a paint timestamp.
