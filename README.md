# Skills for interface design

24 independent [Agent Skills](https://agentskills.io/) by [Waqas](https://github.com/wolfie2007). Choose the decision you need help with or review an existing interface. Each folder includes instructions, a starting request and a tool or working example you can use locally.

## Install

From your project, use the [Skills CLI](https://github.com/vercel-labs/skills) to install one skill.

```sh
npx skills add wolfie2007/skills --skill choose-typography
```

To browse all 24, run `npx skills add wolfie2007/skills --list`. For manual installation, copy an entire folder under [skills](skills) into your agent’s skills directory. Keep the scripts and assets beside SKILL.md.

## Find a skill

Each folder includes an EXAMPLE.md with a request to try and a way to check the answer. Use sample data for actions that send messages, change access or move money.

| Subject            | Design or improve                                                | Review or diagnose                                              |
| ------------------ | ---------------------------------------------------------------- | --------------------------------------------------------------- |
| Typography         | [Choose a type system](skills/choose-typography/SKILL.md) · [Example](skills/choose-typography/EXAMPLE.md)        | [Audit typography](skills/audit-typography/SKILL.md) · [Example](skills/audit-typography/EXAMPLE.md)            |
| Color              | [Build a color palette](skills/design-color-roles/SKILL.md) · [Example](skills/design-color-roles/EXAMPLE.md)      | [Audit color and contrast](skills/audit-color/SKILL.md) · [Example](skills/audit-color/EXAMPLE.md)         |
| Geometry           | [Choose corner radii](skills/shape-interface/SKILL.md) · [Example](skills/shape-interface/EXAMPLE.md)           | [Audit shape and alignment](skills/audit-geometry/SKILL.md) · [Example](skills/audit-geometry/EXAMPLE.md)     |
| Layout             | [Plan a responsive layout](skills/plan-layout/SKILL.md) · [Example](skills/plan-layout/EXAMPLE.md)          | [Audit responsive layouts](skills/audit-layout/SKILL.md) · [Example](skills/audit-layout/EXAMPLE.md)        |
| Motion             | [Design a transition](skills/design-motion/SKILL.md) · [Example](skills/design-motion/EXAMPLE.md)             | [Audit motion](skills/audit-motion/SKILL.md) · [Example](skills/audit-motion/EXAMPLE.md)                    |
| Interaction Design | [Design control behavior](skills/design-interaction/SKILL.md) · [Example](skills/design-interaction/EXAMPLE.md)    | [Stress-test controls](skills/audit-interaction/SKILL.md) · [Example](skills/audit-interaction/EXAMPLE.md)       |
| User Experience    | [Design a user flow](skills/design-user-flow/SKILL.md) · [Example](skills/design-user-flow/EXAMPLE.md)           | [Audit a user journey](skills/audit-user-flow/SKILL.md) · [Example](skills/audit-user-flow/EXAMPLE.md)         |
| Accessibility      | [Plan keyboard and focus behavior](skills/design-focus/SKILL.md) · [Example](skills/design-focus/EXAMPLE.md) | [Audit accessibility](skills/audit-accessibility/SKILL.md) · [Example](skills/audit-accessibility/EXAMPLE.md)      |
| Design Systems     | [Extract a shared component](skills/extract-component/SKILL.md) · [Example](skills/extract-component/EXAMPLE.md)  | [Audit design tokens](skills/audit-tokens/SKILL.md) · [Example](skills/audit-tokens/EXAMPLE.md)             |
| Interface Writing  | [Write interface copy](skills/write-interface-copy/SKILL.md) · [Example](skills/write-interface-copy/EXAMPLE.md)     | [Audit interface copy](skills/audit-interface-copy/SKILL.md) · [Example](skills/audit-interface-copy/EXAMPLE.md)    |
| Performance        | [Speed up the first view](skills/improve-load/SKILL.md) · [Example](skills/improve-load/EXAMPLE.md)          | [Diagnose slow interactions](skills/diagnose-latency/SKILL.md) · [Example](skills/diagnose-latency/EXAMPLE.md)  |
| Designing with AI  | [Write an interface brief](skills/brief-interface/SKILL.md) · [Example](skills/brief-interface/EXAMPLE.md)      | [Verify an AI-built interface](skills/verify-agent-ui/SKILL.md) · [Example](skills/verify-agent-ui/EXAMPLE.md) |

## Try a pair

> Use $choose-typography to compare our current typeface with a second option on the pricing page. Keep the brand face for the headline. Check the longest plan name, yearly amount and translated checkout button.

> Use $audit-typography to review the result across the page and billing dialog. Test narrow screens and a failed font load. Show me the affected selector and the smallest fix for each confirmed issue. Leave the code unchanged.

## Tools

- Open HTML specimens locally. Use the CSV and text files as starting points with test data.
- Run `.mjs` tools with Node.js from the skill directory. See the specific skill for arguments. No package installation is needed.
- Browser probes are JavaScript function expressions. Review the source first. Evaluate the file contents in a trusted local test page, then call the resulting function with the arguments in the skill. For example, paste the contents of `audit-typography/scripts/inventory.js` into DevTools, then run `$_(document.body)` in Chromium. Work on test data and keep any collected identifiers or page text private. Call `stop()` on recording handles when finished.

Run `node --test tests/*.test.mjs` from this repository to check the packages and calculators. Browser review still needs a rendered interface.

## Influences

[Interfaces](https://interfaces.dev/skills), [Emil Kowalski](https://github.com/emilkowalski/skills), [Brad Frost](https://github.com/bradfrost/skills), [Impeccable](https://github.com/pbakaus/impeccable) and [Addy Osmani](https://github.com/addyosmani/agent-skills) informed the focus on small tasks, real examples and verifiable outcomes. The instructions and tools here are original.

[MIT license](LICENSE)
