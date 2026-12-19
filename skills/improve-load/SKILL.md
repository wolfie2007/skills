---
name: improve-load
description: "Find what delays the first useful screen and verify a targeted fix with repeatable measurements. Use for optimizing a page load."
---

# Speed up the first view

Use for optimizing a page load. Identify the first useful task and a visible landmark. Establish a baseline on the same production build, device, network profile, viewport, cache state and content. Separate cold from repeat loads. Record redirects, server response, resource timing, final LCP element and layout shifts. Field data and a lab run answer different questions.

## Test one cause at a time
If the largest visible element is an image, split the time into server response, time until the request starts, download and waiting to render. A 100KB image discovered after hydration may benefit more from earlier discovery than compression. Check the actual responsive candidate. Avoid lazy-loading a confirmed above-fold hero. Only preload when the resource would otherwise be late, and verify there is one matching request with no new contention.

For text, inspect the rendered face, requested subsets and weight files, fallback metrics and render-blocking CSS. Block the font locally to isolate its effect. Preserve required glyphs and test wrapping through swap. If the HTML itself is late, separate connection and server work before changing components. If painting waits on client work, try serving usable markup earlier.

## Verify the change
Apply the smallest authorized fix. Alternate baseline and candidate runs. Feed the same metric and unit into [compare.mjs](scripts/compare.mjs) with node scripts/compare.mjs 2200,2400,2100 1950,2000,1980. This sample gives medians of 2200 and 1980 ms. Report the individual runs and range. Treat a change buried in run variance as inconclusive. Confirm the same landmark, reserved space, first action, keyboard path and image quality. Revert ineffective experiments within your own patch. Never claim a field percentile from lab medians.

## Measure the usable action
In an isolated run, start at navigation. At a chosen offset try the first real action once with trusted browser input. Record when the result becomes visible with performance.now() in the same document, or a trace across navigation. For a pricing toggle verify the actual annual amount and selected period. Use a fresh load for each earlier or later attempt. Note auto-waiting, actual dispatch and response separately.

Illustrative trace in ms, with identical content and device settings. Baseline paints the heading at 2200 and accepts a click at 2500 with the price updated at 2550. Candidate paints at 1980 but ignores a click at 2500. A fresh attempt at 2900 succeeds at 2960. Report the regression despite faster paint. Check hydration and handler attachment before shipping. This brackets readiness rather than measuring its exact instant.
