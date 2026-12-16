# CLAUDE.md

Fiona Veseli's portfolio, live at https://fionaveseli.com: one page with a draggable, filterable bento grid of small interactive tiles. Projects and roles open in sheets.

## Rules

- Never add Claude/AI attribution to commits or PRs (no `Co-Authored-By`, no "Generated with").
- Ask Fiona before making design, structure or content decisions.
- Keep changes focused; don't refactor things she didn't ask for.

## Stack

Next.js 16 (App Router, typed routes), React 19, TypeScript (strict), Tailwind CSS v4, Motion. npm, Node >= 20.9 (`.nvmrc`: 20.19.4).

## Commands

- `npm install`, then `npm run dev`: http://localhost:3000 (`/kit` previews tokens and UI components, dev only)
- `npm run build` / `npm run start`: production build / serve it
- `npm run check`: typecheck, lint, format check and build; run before committing
- `npm run format`: Prettier, also sorts Tailwind classes

There is no test suite.

## Structure

```
src/app                layout, page, metadata routes, globals.css (design tokens), kit/
src/components/ui      shared pieces: Tile, TileLabel, Pill, Sheet, InfoRow
src/components/grid    grid, filters, layout and drag hooks
src/components/tiles   one folder per tile, plus registry.tsx (grid id -> tile)
src/components/cursor  custom cursor
src/content            all copy and data: projects, experience, stack, tiles, grid order, site
src/assets             images, one folder per project
src/lib                pure functions and helpers
src/types              shared types
```

- New project: add it to `src/content/projects.ts`; place its slug in `src/content/grid.ts`, or it goes last.
- New tile: add a folder in `tiles/`, then register its id in `registry.tsx` and `src/content/grid.ts`.

## Conventions

- Design tokens live in `globals.css`; use their utilities (`bg-tile`, `p-tile`) instead of raw values in components. Exceptions: tile artwork sized in `cqh`/`cqw` (every tile is a size container), and per-project or per-tile colours (`tone`) in `src/content`.
- User-facing text goes in `src/content`, not in components.
- Server components by default; `"use client"` only where interaction needs it.
- Logic goes in hooks (`useX.ts`) or `src/lib`, not in markup.
- Named exports, except where Next.js needs a default. Components in PascalCase files.
- Import with `@/` across folders, `./` within one. Join classes with `cn()`.
- Content is `readonly`, typed with `as const` / `satisfies`.
- Short `/** */` comments on exports, in plain English.
- Keep accessibility in place: aria labels, `motion-reduce:` variants, `min-h-11` touch targets.
- On draggable tiles, controls get `data-nodrag`; `data-cur` sets the custom cursor's label.
