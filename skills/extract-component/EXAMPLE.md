# Extract a shared component

Decide which parts of a repeated interface belong together and which should stay with each screen.

## Try it

> Our file rows open links and our alert rows turn settings on or off. Show how to share the layout while keeping both controls easy to use by keyboard.

## What to look for

- Find repeated layouts and see where similar rows behave differently.
- Compare the code each screen would use, including the case that’s hardest to fit.
- Try the change on one screen first. Check keyboard controls, focus and tracking before moving the rest.

## Check the answer

Tab to each row. The file should still be a link and the setting should expose its checked state. Look for extra tab stops introduced by the wrapper.

[Skill instructions](SKILL.md) · [consumers.csv](assets/consumers.csv)
