# Design control behavior

Decide how a control should respond when someone acts twice, changes their mind or loses their connection.

## Try it

> Let people keep typing while a document saves. Show what happens if they switch documents, lose the connection or try to save again.

## What to look for

- Spell out what changes immediately and what needs confirmation from the server.
- Keep a newer edit safe when the previous save finishes, even after someone switches documents.
- Turn each risky sequence into a test that checks the result people see and the data the app sends.

## Check the answer

Start saving document A, switch to B and edit it. Complete A’s save. B should still show its own unsaved changes.

[Skill instructions](SKILL.md) · [save.csv](assets/save.csv)
