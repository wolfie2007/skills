# Audit color and contrast

Find the moment a label, border or focus ring becomes hard to see, even when it looks fine at first.

## Try it

> The price fades when I select a delivery option. Check the label and keyboard outline in both themes. Can we fix the selected row without changing every price?

## What to look for

- Check the same control at rest, on hover, while pressed and when someone tabs to it.
- See how a transparent layer changes the contrast of the text inside it.
- Compare the original colors with a small fix and see which states still need a check on screen.

## Check the answer

Keep the price text the same and select the row. Compare the contrast against both backgrounds before changing a shared text color.

[Skill instructions](SKILL.md) · [contrast.mjs](scripts/contrast.mjs)
