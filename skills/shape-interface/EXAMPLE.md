# Choose corner radii

Choose how round each part of a component should be so the space between curved edges stays even.

## Try it

> Our asset card has a 2px border, 6px of padding and a photo inside a second frame. Choose the corners for both sizes and leave room for keyboard focus.

## What to look for

- Start with the outside frame or work back from a photo that already has a fixed crop.
- Follow the border and padding through each layer to see how much to subtract at each corner.
- Check the compact version, where the browser can make a corner smaller than the value you set.

## Check the answer

The first curved edge sits 8px inside the card. For matching circular corners, a 20px outer radius gives 12px at that edge. Measure the second frame separately.

[Skill instructions](SKILL.md) · [radius.mjs](scripts/radius.mjs)
