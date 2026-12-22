<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project: UI/UX Playground

Frontend playground for testing beUI components, prototypes and theming.

Stack: Next.js 16.5.3 (App Router, Turbopack, `cacheComponents`), React 19.3, Tailwind CSS v4, shadcn CLI (`base-nova`), beUI (copy-paste source via shadcn registry), `motion` (import from `motion/react`), `next-themes`, `lucide-react`.

### Commands

```bash
npm run dev         # local dev server
npm run typecheck   # tsc --noEmit
npm run lint        # eslint
npm run check       # typecheck + lint
npm run build       # production build
npx shadcn add @beui/<slug>   # add a beUI component (registry in components.json)
```

### Layout

- `src/components/motion/**`, `src/lib/{ease,i18n,sound,...}.ts` - beUI source installed by the shadcn CLI. Treat as vendored: prefer re-installing (`npx shadcn add @beui/<slug> -o`) over hand edits; if you must patch, note it in the commit.
- `src/components/ui/**` - shadcn primitives.
- `src/components/playground/**` - playground shell (`demo.tsx`: `PlaygroundSection`, `Demo`, `CheckControl`; `sections/*.tsx`: one file per section).
- `src/lib/playground/registry.ts` - single source of truth for sections and demos. Every `<Demo id>` must exist there.
- `src/lib/playground/checks.ts` - pass/fail status per demo, persisted in localStorage.
- `src/lib/playground/presets.ts` - palette (`data-palette`) and radius (`data-radius`) presets on `<html>`.
- `src/app/globals.css` - "Ember" palette. Tokens are shadcn semantic tokens + beUI extras (`border-strong`, `success`, `warning`, `neon`, `glass-*`). Hue is driven by `--brand-h`, `--brand-c`, `--accent-h`.

### Adding a component to the test check

1. `npx shadcn add @beui/<slug>` (list: `https://beui.dev/r`, docs: `https://beui.dev/r/<slug>.md`, or the `beui` MCP server in `.mcp.json`).
2. Add a `DemoEntry` to the right section in `src/lib/playground/registry.ts`.
3. Render `<Demo id="..." useCases={[...]}>` in the section file.

### Conventions

- Only semantic color tokens (`bg-primary`, `text-muted-foreground`, `border-border`); never raw hex in components.
- Motion: follow https://beui.dev/docs/motion-patterns - `useReducedMotion()`, easing tokens from `@/lib/ease`, UI transitions under 300ms.
- Dark mode is class-based (`.dark` on `<html>`, via next-themes `attribute="class"`).
- UI copy in PT-BR.
