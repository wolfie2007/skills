# Stress-test controls

Recreate the sequence that makes a control submit twice, lose a draft or choose the wrong result.

## Try it

> Our invite picker sometimes selects the wrong person. Try fast typing, delayed replies and Enter while someone is still composing a name.

## What to look for

- Count requests after a double click to see whether the action ran twice.
- Return search results out of order and check which item Enter would select.
- Press Escape inside a nested menu and see whether the draft underneath stays open and focus returns.

## Check the answer

In a test picker, return the older results last. Compare the highlighted name with the submitted identifier after pressing Enter.

[Skill instructions](SKILL.md) · [events.js](scripts/events.js)
