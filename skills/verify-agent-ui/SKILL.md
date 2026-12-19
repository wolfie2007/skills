---
name: verify-agent-ui
description: "Test whether generated UI really works by changing inputs, checking saved results and finding simulated success. Use for independent acceptance testing of an agent-generated interface."
---

# Verify an AI-built interface

Use for independent acceptance testing of an agent-generated interface. Review the original user goal, scope and diff before reading the agent's success summary. Identify the expected source of truth. Use safe fixtures and isolated storage. Do not run unreviewed project scripts, upload private data or trigger external effects. Respect a request for a visual prototype. Mark integration as outside that scope.

## Try a different answer
Write a concrete expected result before running. Follow an action from the visible control through handler, payload, response and final artifact. Check for optimistic UI that never reconciles, sample data shadowing the real path, unconditional success timers and tests that check their own mocks.

Run the [acceptance matrix](assets/cases.csv) locally. For downloads, compare the actual opened document against the expected record, not just the filename. Reverse the list, add a similar title and select by identity. For edits, reopen from a fresh session or independent read. A refresh alone can reuse cached state. Simulate a rejection and delayed response, then change selection. Check the previous response cannot overwrite the new one.

Check narrow and wide layouts, keyboard completion and an existing adjacent workflow. Inspect unrelated changes to shared styles, tests or dependencies. If an assertion passes even when the output is deliberately wrong in a disposable fixture, improve the test before relying on it.

Return accepted, failed or unverified for each requirement, with reproduction and direct evidence. Keep code intact unless asked to fix it. For a defect provide the smallest discriminating regression test. State exactly what the fixture can prove and what still depends on a real service.
