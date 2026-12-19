---
name: audit-tokens
description: "Trace broken aliases, theme mismatches and repeated overrides back to the component that owns them. Use to review token usage and design system drift."
---

# Audit design tokens

Use to review token usage and design system drift. Read the source of truth, build transforms and runtime cascade. Identify generated files before suggesting changes. Trace one visible failure from consumer to semantic alias to primitive in each theme and compare the computed style with the expected resolution.

## Verify the graph
For plain whole-token references in the form {color.blue}, run node scripts/resolve.mjs assets/example.json relative to this folder. [Resolver](scripts/resolve.mjs) reads nested $value or value leaves. [Fixture](assets/example.json) includes a valid chain, a cycle and a missing target. Expect a nonzero exit for unresolved references. Pass one merged theme at a time. Exclude composite values, extensions, JSON pointers, CSS var() fallback chains and mode inheritance from conclusions here. Use the project's compiler and browser for those.

## Separate causes
- When the graph resolves but a selected row loses its highlight, inspect theme scope, portal placement and specificity. An overlay mounted outside the theme can miss the correct role even with a perfect graph.
- Search for inline overrides and repeated literals. Compare intent before merging equal values. A border and disabled label may coincide only in one theme. Look for aliases pointing at the right hue but the wrong job.
- Before proposing a token rename find downstream packages, documented public names and indirect uses. A repository search alone cannot prove a public token is unused.

Deliver a ranked list with paths, consumers, state, theme, observed value, intended job and safe migration. For a broken shared alias, propose a compatible alias first, test dependent components and remove the old name only after callers migrate. Do not modify generated output during the audit.

The resolver rejects literal key names containing dots, even in isolation. Supply nested groups instead. A dot separates path segments inside an alias.
