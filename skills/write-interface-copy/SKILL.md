---
name: write-interface-copy
description: "Write labels, errors and confirmations that say what changes, what went wrong and what to do next. Use for drafting or revising UI strings."
---

# Write interface copy

Use for drafting or revising UI strings. Read the screen, adjacent steps, translation files and action handler. Verify what changes, who is affected, when it takes effect, whether recovery exists and what stays intact. If a key fact is missing, mark the dependency rather than inventing a promise.

## Write the decision first
Name the object in the heading and make the primary verb match the actual action. Removing access, leaving a team and deleting an account are different outcomes. For a dialog titled “Remove Maya from Studio?” a useful supporting line could say “Maya will lose access to 4 private projects” only if verified. Delete a line that simply tells the reader to confirm removal. Keep the cancel path unambiguous.

Use [the state sheet](assets/messages.csv) to draft the full exchange. Separate empty from filtered empty, denied permission from a connection failure, and accepted from completed. If an invitation is queued, do not call it delivered. If saving timed out and the outcome is unknown, explain how to check before asking for another attempt. A helpful error names the failed step and an action the person can take.

## Fit the real surface
Preserve locale keys, interpolation syntax, plural branches and product terminology. Use a sentence with named variables instead of gluing translated fragments together. Avoid sensitive details in public notifications. Check visible labels against accessible names and read the text alongside the actual button.

Return ready-to-use strings by state or a scoped locale diff when asked. Test zero, one, many, long names, narrow layouts and recovery. Highlight any factual dependency that blocks shipping.

In the sheet an empty action cell means no control. Check the membership API and an independent read in a fixture before saying access is unchanged. If a rejected request can still partially succeed, use the unknown branch. Verify whether account deletion is separate from membership before promising the account stays active.
