# UI/UX Playground

Playground de frontend para testar componentes personalizados, protótipos e configurações de tema, construído sobre **beUI**.

| Stack | Versão |
| --- | --- |
| Next.js | 16.5.3 (App Router, Turbopack) |
| React | 19.3 |
| Tailwind CSS | 4 |
| beUI | registry shadcn (`@beui/*`) |
| Motion | `motion/react` |

## Começar

```bash
npm install
npm run dev
```

Abra http://localhost:3000. A página inicial é o **Component Test Check**: cada componente aparece num card com casos de uso para testar e botões ✓ / ✗ para registrar o resultado (salvo no `localStorage`). A barra lateral mostra o progresso por seção.

## Seções

Theming (theme toggle, paletas, raio, tokens) · Parallax & Scroll · Buttons & Micro-interactions · Forms & Inputs · Navigation · Overlays & Feedback · Text & Numbers · Surfaces.

## Adicionar componentes beUI

```bash
npx shadcn add @beui/<slug>
```

Lista de slugs: https://beui.dev/r · Docs por componente: https://beui.dev/r/<slug>.md · MCP: já configurado em `.mcp.json`.

Depois registre o demo em `src/lib/playground/registry.ts` e renderize um `<Demo id="...">` na seção correspondente. Detalhes em [AGENTS.md](AGENTS.md).

## Tema

Paleta **Ember** (papel quente + tinta índigo, primária coral, acento teal) em `src/app/globals.css`. Presets de acento (`ember`, `lagoon`, `orchid`, `citrus`) e raio (`sharp`, `default`, `round`) são aplicados via `data-palette` / `data-radius` no `<html>`.
