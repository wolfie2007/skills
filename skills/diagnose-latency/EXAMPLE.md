# Diagnose slow interactions

Find out why a click or keystroke takes so long to show a result.

## Try it

> Our search field falls behind when the list gets long. Compare typing with 100 and 10,000 records, then check that the results match the last query.

## What to look for

- Separate the wait before the browser handles your input from the time it spends updating the screen.
- Test whether the delay comes from work already in progress, the input handler or the time it takes to draw the result.
- Repeat the task with more data and check that the latest input still wins when you type quickly.

## Check the answer

Repeat the same query at both list sizes. Record when the typed character appears and when the matching results appear separately.

[Skill instructions](SKILL.md) · [events.js](scripts/events.js)
