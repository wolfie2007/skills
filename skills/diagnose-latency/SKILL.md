---
name: diagnose-latency
description: "Separate input delay, expensive handlers and delayed painting from time spent waiting for a response. Use for diagnosing a slow click, key or tap."
---

# Diagnose slow interactions

Use for diagnosing a slow click, key or tap. Keep the code unchanged during diagnosis. Record the exact gesture, data size, environment and what counts as first feedback versus completion. A spinner can paint promptly while the result takes seconds. Measure both boundaries.

Run [events.js](scripts/events.js) as a function on the page before reproducing. Keep the handle, then call stop() after painting. It reports supported Event Timing entries over the requested threshold with approximate phases. No entries may mean short events, unsupported APIs or a continuous gesture. Use a browser trace for scrolling and dragging. Do not sum overlapping entries or label a sample as field INP.

## Trace one slow event
Group by nonzero interaction ID and inspect the complete group in timestamp order against the main thread and screenshots. Several entries can end at the same paint. For example, if pointerdown and click both take 88 ms but click spends 85 ms in a handler, the apparent presentation interval on pointerdown may contain that click handler. Compare start, processingStart, processingEnd and paint estimates across all entries with trace tasks. Do not blame rendering from the first entry or sum tied durations. Keep zero-ID events separate.

For a slow filter, consider these causes.
- Delay before the handler starts points to earlier tasks. Look for unrelated hydration, analytics or a previous input still rendering.
- Time inside handlers may include synchronous layout after DOM writes, repeated sorting or rebuilding every row. Compare short and long lists. Try a temporary local substitution to isolate one cause.
- Time from handler end to the next paint can include other work, style, layout and paint. Check invalidation scope, large shadows and expensive selectors before prescribing a rewrite. Rounded event duration makes this an estimate.

Return event, trace evidence, phase, competing explanation and the smallest experiment that would distinguish them. If fixing is requested, give immediate feedback while deferring only nonessential work. Check final-result latency, stale responses, focus and keyboard input after the change.
