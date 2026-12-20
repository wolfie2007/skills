# Audit motion

Find out why a panel jumps, flickers or disappears after you’ve already opened it again.

## Try it

> Our drawer sometimes disappears after I reopen it. Trace the close and reopen sequence, check reduced motion and show me how to reproduce the failure.

## What to look for

- Trace what happens when you reverse an action near the start, middle and end of a transition.
- Check which effects still run with reduced motion, including animations on small details inside a control.
- Get a short sequence that reproduces the problem and a way to check the fix, including where keyboard focus lands.

## Check the answer

Reopen just before the exit finishes. After the original close time passes, check that the drawer still accepts keyboard input.

[Skill instructions](SKILL.md) · [trace.js](scripts/trace.js)
