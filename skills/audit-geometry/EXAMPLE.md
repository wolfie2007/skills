# Audit shape and alignment

Pinpoint why an icon looks off-center, a corner feels uneven or a toolbar shifts when you select an item.

## Try it

> Our Play icon looks too far left and the next button moves when I select it. Check both at two screen densities and keep the button sizes intact.

## What to look for

- Compare the drawing inside an icon with the button around it before moving either one.
- Measure how far the label and neighboring controls move when a selected border appears.
- Find where a rounded frame cuts off the keyboard outline and check how much room the outline needs.

## Check the answer

Move just the triangle in a temporary preview. Its hit area should stay put. Then select the button and compare its neighbor’s position.

[Skill instructions](SKILL.md) · [boxes.js](scripts/boxes.js)
