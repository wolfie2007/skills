---
name: audit-color
description: "Measure real color pairs and catch states that disappear on another surface or in another theme. Use when reviewing color legibility, hierarchy and state meaning."
---

# Audit color and contrast

Use when reviewing color legibility, hierarchy and state meaning. Work read-only. Inventory the routes and themes in scope and build a matrix of foreground, immediate surface, component state and purpose. Test hover, pressed, focus, selected, disabled, placeholders and errors. Include charts and links in paragraphs.

## Measure
Use the browser inspector for final colors. For two opaque sRGB values run node scripts/contrast.mjs "#707070" "#FFFFFF" relative to this skill. [The calculator](scripts/contrast.mjs) prints the ratio and compares without rounding. It cannot resolve opacity, P3, gradients or images. Composite layers in paint order first or use a tool that resolves the rendered backdrop. Test the weakest area behind the text across crops. Avoid sampling antialiased glyph edges.

Apply [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) with its conditions. Normal text needs 4.5 to 1 at AA. Large text (18 pt regular or 14 pt bold and above) needs 3 to 1. Inactive controls and logos have exceptions. Required non-text visual information such as the only indication of selection generally needs 3 to 1 against adjacent colors. Do not grade decorative borders as controls.

## Find the reason
Check the status when hue is unavailable and watch what happens when focus and selection coincide. If a secondary label passes on white and fails in a tinted selected row, prefer a scoped text-on-selection token to darkening all muted text. Verify the proposal across every use of the changed role. Report exact pairs, state, threshold, source alias, consequence and retest. Separate color-only communication and visual hierarchy concerns from measured failures.

For a full matrix use node scripts/contrast.mjs pairs.csv with a plain unquoted CSV beginning theme,role,foreground,background,notes. Give each state its own row. Compare the same label (#707070) on white and #DCEAFF. Only the second falls below 4.5. On the selected surface retest #555555 before widening the change.
