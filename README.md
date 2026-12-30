# Strata UI

A small design system for B2B SaaS, with accessible React components, documentation and a product screen built only from them.

Run it locally in two commands (see Run locally below).

## The problem

Product teams rarely set out to build an inconsistent interface. It happens one screen at a time: a second shade of gray, a slightly different button, a modal that forgets focus, a table with its own idea of an empty state. Each is small. Together they slow every new feature, make dark mode a rewrite and leave keyboard users behind.

A system fixes this by making the consistent choice the easy one. Colors have names that say what they are for, behavior such as focus and error wiring lives inside components, and a screen is assembled rather than redrawn.

## What's inside

- **Tokens** ([src/styles/tokens.css](src/styles/tokens.css)): a cool graphite ramp, one deep teal accent, status colors, seven type sizes, a 4px spacing grid, radius, elevation and motion, in light and dark.
- **Components** ([src/ui](src/ui)): buttons, form controls, overlays, menus, tabs, toasts, a data table, filter bar, command menu, stat card, three charts and an app shell.
- **Docs** (`/docs`): foundations pages and one page per component with live preview, usage, props, guidance and keyboard notes, generated from a typed registry.
- **Demo** (`/demo`): "Ledgerly", a made-up subscription billing product with an overview, about 120 customers and a settings form. All names and figures are generated from a fixed seed.

## Design decisions

- **Components only see semantic tokens.** Tailwind's default palette is removed, so `bg-red-500` does not exist. A rebrand or a new theme changes one file.
- **One accent.** Teal means "you can act on this" or "this is selected". Status colors are kept for status, so they stay meaningful.
- **Contrast is a test, not a promise.** Every documented pairing is checked in both themes on each run.
- **Radix for behavior, own code for appearance.** Focus management and ARIA patterns are easy to get subtly wrong.
- **Loading buttons stay focusable.** They use `aria-disabled` instead of `disabled`, so keyboard users are not thrown to the top of the page mid-save.
- **Charts carry their own text.** Each one requires a summary and renders a hidden data table; series colors were checked for color-blind separation.
- **Motion explains, then gets out of the way.** Short, transform and opacity, removed under "reduce motion".

The longer reasoning, with the options that were rejected, is in [DECISIONS.md](DECISIONS.md).

## Accessibility

Built in: keyboard operation for every component, one visible focus style, focus trapping and return in dialogs, `aria-describedby` wiring for hints and errors, a skip link, `aria-sort` on tables, trends written in words, and reduced-motion support. Touch screens get targets of at least 44px on buttons and inputs.

Verified by automated tests: color contrast for the listed pairs, Field error wiring, dialog focus behavior, button states, table sorting and selection, and the command menu shortcut.

Not yet done: a manual audit with screen readers (NVDA, VoiceOver) and an automated axe scan.

## How I build

I design every screen and system decision myself and build with AI coding tools (Claude Code), reviewing and testing every change.

## Tech stack

Next.js (App Router), TypeScript (strict), Tailwind CSS v4, Radix UI, class-variance-authority, cmdk, Recharts, Motion, next-themes, Lucide icons, Geist. Vitest and Testing Library, ESLint and Prettier.

## Project structure

```
src/
  app/        routes: landing, /docs, /demo
  ui/         the components, exported from ui/index.ts
  styles/     tokens.css and the Tailwind theme wiring
  docs/       component registry, live examples, docs layout
  demo/       Ledgerly screens and seeded data
  lib/        class names, contrast math, token parser
docs/         README images
```

To document a new component, add one entry to a file in [src/docs/registry](src/docs/registry). Its page, navigation link and table of contents are generated.

## Run locally

Needs Node 22.12 or newer. The first build downloads the Geist fonts, so it needs a network connection.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Testing

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

CI runs all four on every push and pull request ([.github/workflows/ci.yml](.github/workflows/ci.yml)).

## Roadmap

- Screen reader audit and an axe check in CI
- Visual regression tests for both themes
- Card layout for the data table on very narrow screens
- Combobox, date picker and pagination as separate components
- Publish the components as a package

## License

[MIT](LICENSE)
