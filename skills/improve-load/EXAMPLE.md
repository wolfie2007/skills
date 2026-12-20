# Speed up the first view

Find out where people spend the most time waiting for the page to become useful.

## Try it

> Our main image finishes downloading in under a second but stays hidden for two more. Find what’s holding it back and suggest one change to test.

## What to look for

- See how much time passes before the browser requests the main image, downloads it and shows it.
- Check whether a banner or a late font moves the button someone is about to press.
- Compare repeated visits under the same conditions and see how much the results vary.

## Check the answer

Compare the end of the image request with the first frame that shows it. If the gap remains, test what is keeping the element hidden.

[Skill instructions](SKILL.md) · [compare.mjs](scripts/compare.mjs)
