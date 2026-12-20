# Audit design tokens

Trace a color, spacing or timing problem from the screen back to the value that controls it.

## Try it

> The selected row changes background in dark mode but its text stays dark. Trace both colors to their definitions and show how to check the fix in each theme.

## What to look for

- Find out why a label keeps its light theme color when the rest of the panel turns dark.
- Spot broken references and see which other values depend on them.
- Check whether two identical values serve different purposes before merging them into one token.

## Check the answer

Trace foreground and background separately. If both aliases resolve correctly, check whether the row inherits the intended theme.

[Skill instructions](SKILL.md) · [resolve.mjs](scripts/resolve.mjs) · [example.json](assets/example.json)
