"use client";

import { Bell, Search } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/motion/button/base";
import { type RectStart, ThemeToggle, type ThemeVariant } from "@/components/motion/theme-toggle";
import { Demo, PlaygroundSection } from "@/components/playground/demo";
import { PALETTES, RADII, usePalette, useRadius } from "@/lib/playground/presets";
import { cn } from "@/lib/utils";

const VARIANTS: { variant: ThemeVariant; start: RectStart; label: string }[] = [
  { variant: "rectangle", start: "bottom-up", label: "rectangle · bottom-up" },
  { variant: "rectangle", start: "top-left", label: "rectangle · top-left" },
  { variant: "circle", start: "center", label: "circle · center" },
  { variant: "circle", start: "bottom-right", label: "circle · bottom-right" },
  { variant: "circle-blur", start: "top-right", label: "circle-blur · top-right" },
  { variant: "blinds", start: "center", label: "blinds" },
];

const noopSubscribe = () => () => {};

function ThemeReadout() {
  const { theme, resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  return (
    <p className="font-mono text-xs text-muted-foreground">
      theme: <span className="text-foreground">{mounted ? theme : "…"}</span> · resolved:{" "}
      <span className="text-foreground">{mounted ? resolvedTheme : "…"}</span>
    </p>
  );
}

function ThemeToggleDemo() {
  const { setTheme } = useTheme();
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3">
        {VARIANTS.map((v) => (
          <div
            key={v.label}
            className="flex flex-col items-center gap-2 rounded-lg border border-border bg-background/70 p-3"
          >
            <ThemeToggle
              variant={v.variant}
              start={v.start}
              className="press size-10 rounded-full border border-border bg-card hover:bg-muted"
              iconClassName="size-4"
            />
            <span className="text-center font-mono text-[10px] text-muted-foreground">{v.label}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {(["light", "dark", "system"] as const).map((t) => (
          <Button key={t} size="sm" variant="outline" onClick={() => setTheme(t)}>
            {t}
          </Button>
        ))}
      </div>
      <ThemeReadout />
    </div>
  );
}

function PaletteLab() {
  const [palette, setPalette] = usePalette();
  const [radius, setRadius] = useRadius();

  return (
    <div className="grid w-full gap-6 md:grid-cols-[1fr_1.2fr]">
      <div className="space-y-5">
        <fieldset className="space-y-2">
          <legend className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Paleta</legend>
          <div className="grid grid-cols-2 gap-2">
            {PALETTES.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={palette === p.id}
                onClick={() => setPalette(p.id)}
                className={cn(
                  "press flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm hover:bg-muted",
                  palette === p.id && "border-primary ring-2 ring-ring",
                )}
              >
                <span className="size-4 rounded-full" style={{ background: p.swatch }} />
                {p.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="space-y-2">
          <legend className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Raio</legend>
          <div className="flex rounded-lg border border-border bg-background p-1">
            {RADII.map((r) => (
              <button
                key={r.id}
                type="button"
                aria-pressed={radius === r.id}
                onClick={() => setRadius(r.id)}
                className={cn(
                  "flex-1 rounded-md px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors",
                  radius === r.id && "bg-primary text-primary-foreground",
                )}
              >
                {r.label}
              </button>
            ))}
          </div>
        </fieldset>
        <p className="font-mono text-[11px] text-muted-foreground">
          data-palette=&quot;{palette}&quot; · data-radius=&quot;{radius}&quot;
        </p>
      </div>

      {/* Preview composition */}
      <div className="space-y-3 rounded-xl border border-border bg-background p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold">Notificações</p>
            <p className="text-xs text-muted-foreground">Pré-visualização ao vivo</p>
          </div>
          <span className="grid size-8 place-items-center rounded-lg bg-accent text-accent-foreground">
            <Bell className="size-4" />
          </span>
        </div>
        <label className="flex items-center gap-2 rounded-lg border border-input bg-card px-3 py-2 text-sm focus-within:ring-2 focus-within:ring-ring">
          <Search className="size-4 text-muted-foreground" />
          <input
            placeholder="Buscar componentes…"
            className="w-full bg-transparent outline-none placeholder:text-muted-foreground"
          />
        </label>
        <div className="rounded-lg border border-border bg-card p-3">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Cobertura</span>
            <span className="font-mono text-primary">72%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full w-[72%] rounded-full bg-primary" />
          </div>
        </div>
        <div className="flex gap-2">
          <Button size="sm" className="flex-1 rounded-lg">
            Salvar
          </Button>
          <Button size="sm" variant="secondary" className="flex-1 rounded-lg">
            Cancelar
          </Button>
        </div>
      </div>
    </div>
  );
}

const TOKENS = [
  "background",
  "foreground",
  "card",
  "primary",
  "secondary",
  "muted",
  "accent",
  "border",
  "success",
  "warning",
  "destructive",
  "neon",
  "chart-1",
  "chart-2",
  "chart-3",
  "chart-4",
  "chart-5",
];

function TokensDemo() {
  return (
    <div className="w-full space-y-6">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
        {TOKENS.map((t) => (
          <div key={t} className="space-y-1.5">
            <div
              className="aspect-square rounded-lg border border-border shadow-sm"
              style={{ background: `var(--${t})` }}
            />
            <p className="truncate font-mono text-[10px] text-muted-foreground">--{t}</p>
          </div>
        ))}
      </div>
      <div className="relative overflow-hidden rounded-xl border border-border p-6">
        <div aria-hidden className="absolute inset-0 flex items-center justify-around">
          <div className="size-24 rounded-full bg-primary blur-xl" />
          <div className="size-20 rounded-full bg-chart-2 blur-lg" />
          <div className="size-28 rounded-full bg-chart-3 blur-xl" />
        </div>
        <div className="relative grid gap-3 sm:grid-cols-3">
          {(["glass", "glass-strong", "glass-thin"] as const).map((g) => (
            <div key={g} className={cn(g, "rounded-lg p-4 text-center font-mono text-xs")}>
              .{g}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ThemingSection() {
  return (
    <PlaygroundSection id="theming">
      <Demo
        id="theme-toggle"
        span
        useCases={[
          "Alternar cada variante e observar a view transition",
          "Testar com prefers-reduced-motion ativo (troca instantânea)",
          "Selecionar 'system' e mudar o tema do SO",
          "Recarregar a página: tema persiste sem flash",
          "Navegador sem View Transitions (Firefox antigo)",
        ]}
      >
        <ThemeToggleDemo />
      </Demo>
      <Demo
        id="palette-lab"
        span
        useCases={[
          "Trocar paleta e conferir botão, input e barra",
          "Combinar paleta com modo escuro",
          "Recarregar: paleta e raio persistem sem flash",
          "Verificar contraste do texto sobre primary",
        ]}
      >
        <PaletteLab />
      </Demo>
      <Demo
        id="tokens"
        span
        useCases={[
          "Conferir tokens em light e dark",
          "Swatches acompanham a troca de paleta",
          "Glass legível sobre fundo colorido",
        ]}
      >
        <TokensDemo />
      </Demo>
    </PlaygroundSection>
  );
}
