---
name: audit-user-flow
description: "Find where people lose their place, repeat work or leave without knowing whether a task succeeded. Use for a read-only walkthrough of an end-to-end task."
---

# Audit a user journey

Use for a read-only walkthrough of an end-to-end task. Establish the person, permissions, goal and proof of success before opening the product. Choose a realistic instruction without revealing the route, such as “Your accountant needs proof of last month’s payment.” Use a safe local account and stop before irreversible live work.

Fill [the journey log](assets/walkthrough.csv) with actual observations. Walk once from a normal entry and again from a deep link or returning session. Record the label you followed, what you expected, what happened, data retained and what you had to remember. Treat this as an expert walkthrough. A personal detour is not a measured user failure rate.

## Look beyond the happy path
- Back out of a detail view. Check filter chips, query, pagination, scroll and selected row. Close a settings panel. Can you still tell which choices affect the result?
- Correct one early input near the end. Check whether valid later work survives. If a dependency became invalid, is the reason visible?
- Interrupt near commitment in a fixture. Simulate expired access, empty results or partial completion. Can the person tell what went through and safely resume?
- Verify the outcome independently. For a receipt, open the actual local file and compare period, amount and account. A download toast alone is weak evidence.

Rank by blocked goal, risk, recoverability and repeated effort. Keep a deliberate confirmation if it prevents a costly mistake. For each finding provide the observed path, smallest change and a neutral retest task. Distinguish product gaps from wording issues and hypotheses needing real users.
