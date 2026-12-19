---
name: extract-component
description: "Turn repeated UI into a reusable component without forcing different behaviors into one API. Use when repeated interface code needs a reusable boundary."
---

# Extract a shared component

Use when repeated interface code needs a reusable boundary. Locate the closest library primitive and two real consumers, including one awkward case. Compare roles, keyboard contract, state ownership, density, responsive behavior, composition and themes. For a single speculative use prefer a local composition until a second consumer clarifies the boundary.

Adapt [the consumer map](assets/consumers.csv). Highlight differences that move independently. Two similar rows may be a link and a checkbox. Share the layout shell if useful and keep native behaviors at the leaves. Do not create a clickable wrapper around a nested action.

## Design from the call site
Write the before and proposed usage for each consumer. Prefer a named variant for a finite visual intention, a slot for arbitrary content and a separate component for a different interaction contract. For an inline notice, tone controls appearance. It must not silently imply role=alert for an old billing warning on every render. Announce only the relevant change. Avoid growing flags that allow impossible states.

Trace spacing, type and color to semantic tokens. Keep layout owned by the parent and focus behavior owned by the interactive primitive. Preserve the existing public export, refs, analytics, localization and test hooks where relied on. If a breaking change is necessary, provide a compatibility path and list consumers.

Migrate one requested example, compare both states with long text and keyboard input, then test the exceptional consumer before widening rollout. Return the smallest API, what stays local, a usage example, regression coverage and rollback step. If asked only for a proposal stop at the diff plan.

## A worked boundary
Before, Billing renders <BillingNotice warning text={balance} href={billingUrl} />. Upload renders <UploadToast file={file} onOpen={onOpen} />.

After, Billing renders <Notice tone="warning">{balance} <a href={billingUrl}>Manage billing</a></Notice>. Upload keeps an initially empty status region mounted and fills it on completion, for example <div role="status">{done && <Notice tone="success">{file.name} uploaded</Notice>}</div>. Keep the Open file button beside that region, bound to the upload owner's onOpen. Preserve dismissal and timeout ownership in Upload. Compare a fresh billing mount with a completed upload. Only the latter should announce new status.
