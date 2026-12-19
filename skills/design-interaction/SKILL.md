---
name: design-interaction
description: "Define how a control responds to input, pending work, failure and recovery, then wire those states together. Use for the behavior of a control or small interaction rather than the route through an entire product."
---

# Design control behavior

Use for the behavior of a control or small interaction rather than the route through an entire product. Identify the object, source of truth, allowed input and evidence of completion. Read the existing component and service contract. For a local toggle skip the request machinery. For a remote action distinguish user intent from confirmed state.

Adapt [the editable save table](assets/save.csv). Replace the events with this control's inputs. Give each event an owner, visible response and next valid action. Derive a regression test from each expensive failure.

## Resolve competing input
- A save submitted with revision A must not clear edits made while A was in flight. Capture the submitted snapshot, keep the new draft and reconcile against the acknowledged version. Track by object as well as request. Ignore obsolete reads. For competing writes check ordering at the service, since cancelling a client request need not undo it.
- Guard duplicate submissions at the action boundary, including Enter and click. On a timeout with unknown outcome, check server state or reuse supported idempotency before offering another irreversible attempt. For cheap reversible choices, immediate optimistic feedback may work if rollback preserves newer intent.
- Prefer native elements and the component library's keyboard model. Avoid treating composition Enter as submission in a custom picker. Make hover content reachable by touch and focus. Keep the trigger in place across pending and success.

Implement only requested behavior. Test quick repetition, response inversion, route change, rejection, keyboard dismissal and recovery using fixtures. Return the transition that was hardest to get right, its test and any server guarantees still missing.
