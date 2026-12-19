---
name: design-user-flow
description: "Map a task from the first decision to a confirmed result, including detours, return visits and recovery. Use when a task crosses screens, roles or sessions."
---

# Design a user flow

Use when a task crosses screens, roles or sessions. Name who starts it, what they know, what they need to decide and what proves completion. Inspect the current product, permissions and service constraints. Do not invent analytics, user research or a backend capability. State assumptions that would change the route.

## Follow one real object
Start at the likely entry point, including a deep link. Sketch the shortest safe path. For each stop ask which decision needs this screen and what the user would otherwise have to remember. Prefill known facts when safe. Keep a review step where it prevents a costly error. Show consequences before commitment, including audience, cost or access.

Copy [the route worksheet](assets/route.csv) and replace the sample invitation with the actual task. Mark where data lives, which changes are durable and what Back should restore. A folder breadcrumb takes someone to a parent. Back from a filtered list should restore that list with the same filters and position. Preserve safe draft data across recoverable failures, respecting session and privacy constraints.

Compare an alternate path at the decision with the most uncertainty. For invitations, a single email field is faster for one guest but painful for twenty. A batch review earns its space when people need to check roles or duplicates. Return per-item results so retry does not resend successes.

Walk a first visit, correction, partial completion and interrupted return in a local prototype or route map. Deliver the chosen flow, exact primary actions, durable success evidence, recovery points and one realistic task to test without naming the intended menu. Implement only when asked.
