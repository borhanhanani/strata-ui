# Decisions

Each entry gives the context, the options, the choice and the reason.

## 1. Colour strategy

**Context.** A dense product UI needs colour to carry meaning, so it cannot also be decoration.
**Options.** Several brand colours; one accent; monochrome.
**Choice.** A slightly cool graphite ramp, one deep teal accent, and green, amber, red and blue only for status.
**Why.** With a single accent, "teal" reliably means action or selection. Graphite with a little blue sits well next to teal in both themes. Teal is calm enough for large filled buttons and dark enough in light mode to pass contrast with white text.

## 2. Semantic tokens over raw values

**Context.** Components must work in two themes and survive a rebrand.
**Options.** Tailwind palette classes with `dark:` variants; CSS variables named by hue; CSS variables named by purpose.
**Choice.** Two layers in one file: primitive ramps, then purpose names (`--surface`, `--text-muted`, `--accent-fg`). Only purpose names reach Tailwind, and the default palette is switched off with `--color-*: initial`.
**Why.** A component written once is correct in both themes, and a wrong colour cannot be typed by accident. The docs colour page and the contrast tests both read `tokens.css`, so there is no second copy to drift.

Two border tokens exist on purpose: `--border` is decorative, while `--border-strong` outlines form controls and must reach 3:1.

## 3. Radix primitives vs building behaviour myself

**Context.** Dialogs, menus, selects and tabs have long keyboard and ARIA specifications.
**Options.** Write them; a fully styled library; headless primitives.
**Choice.** Radix primitives, styled with our tokens. Native elements where they are enough (input, textarea, table, button).
**Why.** Focus traps, typeahead and screen reader behaviour are where hand-built components usually fail. The design work stays ours.

One gap needed our own code: Radix returns focus to a `Dialog.Trigger`, but dialogs opened from state (the customer panel, the command menu) have none. `DialogContent` remembers the focused element and restores it.

## 4. Variants with cva

**Options.** Conditional strings; `cva`; CSS modules.
**Choice.** `class-variance-authority` plus a `cn` helper (`clsx` and `tailwind-merge`).
**Why.** Variants are a typed table that is easy to read in review, and `className` can still override for layout.
**Related.** There is no `asChild` on Button, to avoid another dependency. Links that look like buttons use `buttonVariants()`, which keeps them real links.

## 5. One app, not a monorepo

**Options.** Workspaces with a package for the UI; a single Next.js app.
**Choice.** One app. `src/ui` imports nothing from `docs` or `demo`.
**Why.** There is one consumer today. A monorepo adds build and release setup that shows nothing about the design. The folder boundary keeps extraction cheap. The one tie to Next is `next/link` in the sidebar.

## 6. Charts

**Options.** Hand-drawn SVG; a canvas library; Recharts.
**Choice.** Thin Recharts wrappers with one shared frame.
**Why.** SVG accepts `var(--chart-1)` directly, so charts follow the theme with no JavaScript. The frame requires a `summary`, renders a hidden data table and adds a legend from two series.
**Colours.** The accent teal is too muted to separate well as a data colour, so series have their own primitives, checked for colour-blind separation in both themes, and assigned in a fixed order. There is no dual-axis option.

## 7. Motion rules

Durations are 120, 200 and 320ms. Animate transform and opacity; colour may transition on hover. Exits are faster than entrances. Nothing is hidden until an animation runs. Overlays use CSS keyframes, which Radix waits for on close. `motion` is used only where an element must animate out of React: the bulk action bar and the motion example. Reduced motion shortens the duration tokens, and `MotionConfig` removes movement.

## 8. Forms

`Field` shares ids through context, so the label, hint and error connect without the caller passing ids. Errors appear after the first save attempt and then update while typing. Focus moves to the first invalid control. Validation is a pure function, separate from the form.

## 9. Data table

**Options.** A table library; a small one of our own.
**Choice.** Our own: sorting, selection and paging are about two hundred lines.
**Why.** No extra dependency, and every state is visible in one file. On narrow screens, less important columns are hidden and the rest scroll. Selection survives sorting, paging and filtering. "Select all" in the header covers the current page, with a separate button for all results.

## 10. Demo state

The open customer lives in the URL (`?customer=cus_002`), so the command menu can open it and it can be linked. Data comes from a seeded generator with invented names and `.example` addresses. Settings are not persisted.

## 11. Docs generated from a registry

Each component is one typed entry: preview, variants, snippet, props, guidance, keys and ARIA notes. Entries are grouped by area in `src/docs/registry`, and live examples are client components in `src/docs/demos`. A test renders every example. The cost: prop tables are written by hand and can fall behind the types.

## 12. Tool versions

TypeScript is pinned to 5.9 and ESLint to 9. TypeScript 7 is outside the range `typescript-eslint` supports, and some plugins in `eslint-config-next` do not yet accept ESLint 10. ESLint 9 prints a deprecation notice on install.

## 13. Contrast table

WCAG 2.2 AA: 4.5:1 for text, 3:1 for icons, control edges, focus outlines and chart marks. `src/lib/tokens.test.ts` checks all 46 pairs in both themes. Disabled controls are exempt under WCAG and are not listed.

| Foreground on background            | Needs | Light | Dark  |
| ----------------------------------- | ----- | ----- | ----- |
| `text` on `bg`                      | 4.5:1 | 17.41 | 16.54 |
| `text` on `bg-subtle`               | 4.5:1 | 16.38 | 15.87 |
| `text` on `surface`                 | 4.5:1 | 17.41 | 15.25 |
| `text` on `surface-raised`          | 4.5:1 | 17.41 | 13.96 |
| `text` on `surface-hover`           | 4.5:1 | 15.25 | 11.62 |
| `text` on `accent-subtle`           | 4.5:1 | 16.30 | 12.65 |
| `text-muted` on `bg`                | 4.5:1 | 6.96  | 7.33  |
| `text-muted` on `bg-subtle`         | 4.5:1 | 6.55  | 7.03  |
| `text-muted` on `surface`           | 4.5:1 | 6.96  | 6.76  |
| `text-muted` on `surface-raised`    | 4.5:1 | 6.96  | 6.19  |
| `text-muted` on `surface-hover`     | 4.5:1 | 6.10  | 5.15  |
| `text-muted` on `accent-subtle`     | 4.5:1 | 6.52  | 5.61  |
| `accent-fg` on `accent`             | 4.5:1 | 7.44  | 8.57  |
| `accent-fg` on `accent-hover`       | 4.5:1 | 9.71  | 11.22 |
| `accent-text` on `bg`               | 4.5:1 | 7.44  | 10.01 |
| `accent-text` on `bg-subtle`        | 4.5:1 | 7.00  | 9.60  |
| `accent-text` on `surface`          | 4.5:1 | 7.44  | 9.23  |
| `accent-text` on `surface-raised`   | 4.5:1 | 7.44  | 8.45  |
| `accent-text` on `accent-subtle`    | 4.5:1 | 6.97  | 7.66  |
| `success-text` on `success-subtle`  | 4.5:1 | 6.66  | 8.66  |
| `success-text` on `surface`         | 4.5:1 | 7.02  | 9.83  |
| `warning-text` on `warning-subtle`  | 4.5:1 | 6.43  | 9.64  |
| `warning-text` on `surface`         | 4.5:1 | 6.80  | 10.60 |
| `danger-text` on `danger-subtle`    | 4.5:1 | 6.78  | 8.43  |
| `danger-text` on `surface`          | 4.5:1 | 7.41  | 8.76  |
| `danger-text` on `surface-raised`   | 4.5:1 | 7.41  | 8.02  |
| `info-text` on `info-subtle`        | 4.5:1 | 7.15  | 8.33  |
| `info-text` on `surface`            | 4.5:1 | 7.78  | 9.36  |
| `danger-fg` on `danger`             | 4.5:1 | 5.67  | 8.43  |
| `danger-fg` on `danger-hover`       | 4.5:1 | 7.41  | 11.01 |
| `inverse-fg` on `inverse-bg`        | 4.5:1 | 16.38 | 15.25 |
| `border-strong` on `bg`             | 3:1   | 3.35  | 4.00  |
| `border-strong` on `surface`        | 3:1   | 3.35  | 3.69  |
| `border-strong` on `surface-raised` | 3:1   | 3.35  | 3.37  |
| `focus-ring` on `bg`                | 3:1   | 5.43  | 10.01 |
| `focus-ring` on `bg-subtle`         | 3:1   | 5.11  | 9.60  |
| `focus-ring` on `surface`           | 3:1   | 5.43  | 9.23  |
| `focus-ring` on `surface-raised`    | 3:1   | 5.43  | 8.45  |
| `success` on `surface`              | 3:1   | 5.04  | 9.83  |
| `warning` on `surface`              | 3:1   | 4.96  | 10.60 |
| `danger` on `surface`               | 3:1   | 5.67  | 8.76  |
| `info` on `surface`                 | 3:1   | 5.67  | 9.36  |
| `chart-1` on `surface`              | 3:1   | 4.25  | 5.49  |
| `chart-2` on `surface`              | 3:1   | 3.92  | 5.22  |
| `chart-3` on `surface`              | 3:1   | 5.21  | 5.05  |
| `chart-4` on `surface`              | 3:1   | 5.08  | 4.92  |
