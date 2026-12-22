"use client";

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Battery,
  Command,
  Hash,
  Moon,
  Music,
  Phone,
  Sun,
  Timer,
} from "lucide-react";
import { useTheme } from "next-themes";
import { type ReactNode, useMemo, useState } from "react";
import { toast } from "@/components/motion/animated-toast-stack";
import { type CommandItem, CommandPalette } from "@/components/motion/command-palette";
import { Drawer } from "@/components/motion/drawer";
import { DynamicIsland, DynamicIslandView } from "@/components/motion/dynamic-island";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/motion/tooltip";
import { Demo, PlaygroundSection } from "@/components/playground/demo";
import { SECTIONS } from "@/lib/playground/registry";
import { cn } from "@/lib/utils";

const BTN =
  "press inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const BTN_PRIMARY =
  "press inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/* ---------------------------------- Tooltip --------------------------------- */

const SIDES = [
  { side: "top", label: "Topo", icon: ArrowUp },
  { side: "right", label: "Direita", icon: ArrowRight },
  { side: "bottom", label: "Baixo", icon: ArrowDown },
  { side: "left", label: "Esquerda", icon: ArrowLeft },
] as const;

function TooltipDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        {SIDES.map(({ side, label, icon: Icon }) => (
          <Tooltip key={side}>
            <TooltipTrigger className={BTN}>
              <Icon className="size-4" />
              {label}
            </TooltipTrigger>
            <TooltipContent side={side} arrow>
              Tooltip à {label.toLowerCase()}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
      <Tooltip followCursor>
        <TooltipTrigger className="rounded-lg border border-dashed border-border px-6 py-4 text-xs text-muted-foreground">
          Passe o mouse aqui (segue o cursor)
        </TooltipTrigger>
        <TooltipContent>Seguindo o ponteiro</TooltipContent>
      </Tooltip>
    </div>
  );
}

/* ---------------------------------- Drawer ---------------------------------- */

function DrawerDemo() {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<"left" | "right">("right");
  const [name, setName] = useState("");

  const openFrom = (s: "left" | "right") => {
    setSide(s);
    setOpen(true);
  };

  return (
    <div className="flex flex-wrap justify-center gap-3">
      <button type="button" className={BTN} onClick={() => openFrom("left")}>
        <ArrowRight className="size-4" /> Abrir da esquerda
      </button>
      <button type="button" className={BTN_PRIMARY} onClick={() => openFrom("right")}>
        Abrir da direita <ArrowLeft className="size-4" />
      </button>
      <Drawer
        open={open}
        onOpenChange={setOpen}
        side={side}
        ariaLabel="Novo protótipo"
        className="flex w-[min(380px,90vw)] flex-col gap-5 p-6"
      >
        <div>
          <h3 className="text-lg font-semibold">Novo protótipo</h3>
          <p className="text-sm text-muted-foreground">Preencha e salve. Esc ou clique fora fecha.</p>
        </div>
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            setOpen(false);
            toast.success("Protótipo criado", { description: name || "Sem nome" });
            setName("");
          }}
        >
          <label className="flex flex-col gap-1.5 text-sm">
            Nome
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: Checkout v2"
              className="h-9 rounded-lg border border-input bg-background px-3 outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          <fieldset className="flex flex-col gap-2 text-sm">
            <legend className="mb-1.5">Plataforma</legend>
            {["Web", "Mobile", "Desktop"].map((p, i) => (
              <label key={p} className="flex items-center gap-2">
                <input type="radio" name="platform" defaultChecked={i === 0} className="accent-primary" />
                {p}
              </label>
            ))}
          </fieldset>
          <div className="mt-2 flex gap-2">
            <button type="button" className={cn(BTN, "flex-1")} onClick={() => setOpen(false)}>
              Cancelar
            </button>
            <button type="submit" className={cn(BTN_PRIMARY, "flex-1")}>
              Salvar
            </button>
          </div>
        </form>
      </Drawer>
    </div>
  );
}

/* ------------------------------ Command palette ----------------------------- */

function CommandPaletteDemo() {
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  const items = useMemo<CommandItem[]>(
    () => [
      ...SECTIONS.map((s) => ({
        id: `goto-${s.id}`,
        label: s.title,
        group: "Ir para seção",
        icon: Hash,
        keywords: s.demos.map((d) => d.name),
        onSelect: () => {
          document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
          history.replaceState(null, "", `#${s.id}`);
        },
      })),
      {
        id: "theme-light",
        label: "Tema claro",
        group: "Tema",
        icon: Sun,
        keywords: ["light", "claro"],
        onSelect: () => setTheme("light"),
      },
      {
        id: "theme-dark",
        label: "Tema escuro",
        group: "Tema",
        icon: Moon,
        keywords: ["dark", "escuro"],
        onSelect: () => setTheme("dark"),
      },
      {
        id: "theme-toggle",
        label: "Alternar tema",
        group: "Tema",
        icon: resolvedTheme === "dark" ? Sun : Moon,
        hint: "T",
        onSelect: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
    ],
    [resolvedTheme, setTheme],
  );

  return (
    <div className="flex flex-col items-center gap-3">
      <button type="button" className={BTN} onClick={() => setOpen(true)}>
        <Command className="size-4" /> Abrir paleta de comandos
        <kbd className="rounded border border-border bg-muted px-1.5 font-mono text-[11px] text-muted-foreground">
          ⌘K
        </kbd>
      </button>
      <p className="text-xs text-muted-foreground">Atalho global: ⌘K / Ctrl+K em qualquer lugar da página.</p>
      {/* The component registers the Cmd/Ctrl+K hotkey itself. */}
      <CommandPalette
        items={items}
        open={open}
        onOpenChange={setOpen}
        recent="playground-command-recent"
        labels={{
          placeholder: "Digite um comando ou busque…",
          empty: "Nenhum resultado.",
          close: "Fechar paleta de comandos",
          dialog: "Paleta de comandos",
          list: "Comandos",
          results: "Resultados",
          navigate: "Navegar",
          select: "Selecionar",
          dismiss: "Fechar",
          recent: "Recentes",
          clearRecent: "Limpar recentes",
        }}
      />
    </div>
  );
}

/* ----------------------------------- Toast ---------------------------------- */

function ToastDemo() {
  const fakeRequest = () =>
    new Promise<string>((resolve, reject) =>
      setTimeout(() => (Math.random() > 0.3 ? resolve("deploy-42") : reject(new Error("timeout"))), 1600),
    );

  const buttons: { label: string; run: () => void }[] = [
    { label: "Neutro", run: () => toast("Rascunho salvo") },
    {
      label: "Sucesso",
      run: () => toast.success("Componente aprovado", { description: "Marcado como verificado no checklist." }),
    },
    { label: "Erro", run: () => toast.error("Falha ao exportar", { description: "Tente novamente em instantes." }) },
    { label: "Info", run: () => toast.info("Nova versão do beUI disponível") },
    { label: "Aviso", run: () => toast.warning("Contraste abaixo de 4.5:1") },
    {
      label: "Loading",
      run: () => {
        const id = toast.loading("Sincronizando…");
        setTimeout(() => toast.success("Sincronizado", { id }), 2000);
      },
    },
    {
      label: "Promise",
      run: () => {
        toast.promise(fakeRequest, {
          loading: "Publicando protótipo…",
          success: (id) => `Publicado: ${id}`,
          error: "Falhou (30% de chance) — tente de novo",
        });
      },
    },
    {
      label: "Com ação",
      run: () =>
        toast("Item removido", {
          action: { label: "Desfazer", onClick: () => toast.success("Restaurado") },
        }),
    },
  ];

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {buttons.map((b) => (
          <button key={b.label} type="button" className={BTN} onClick={b.run}>
            {b.label}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => toast.dismiss()}
        className="text-xs text-muted-foreground underline hover:text-foreground"
      >
        Fechar todos
      </button>
    </div>
  );
}

/* ------------------------------- Dynamic island ----------------------------- */

const ISLAND_VIEWS: { id: string | null; label: string }[] = [
  { id: null, label: "Compacto" },
  { id: "call", label: "Chamada" },
  { id: "music", label: "Música" },
  { id: "timer", label: "Timer" },
];

function IslandRow({ icon, title, subtitle, tone }: { icon: ReactNode; title: string; subtitle: string; tone: string }) {
  return (
    <div className="flex min-w-64 items-center gap-3">
      <span className={cn("grid size-9 place-items-center rounded-full", tone)}>{icon}</span>
      <div className="flex-1 text-left">
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-xs opacity-60">{subtitle}</p>
      </div>
    </div>
  );
}

function DynamicIslandDemo() {
  const [index, setIndex] = useState(0);
  const view = ISLAND_VIEWS[index].id;

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="flex h-36 items-start justify-center">
        <DynamicIsland
          view={view}
          compact={
            <div className="flex h-[37px] w-[126px] items-center justify-between px-4">
              <span className="size-2 rounded-full bg-success" />
              <Battery className="size-4 opacity-70" />
            </div>
          }
        >
          <DynamicIslandView id="call">
            <IslandRow
              icon={<Phone className="size-4" />}
              title="Ana Souza"
              subtitle="Chamada recebida…"
              tone="bg-success text-background"
            />
          </DynamicIslandView>
          <DynamicIslandView id="music">
            <IslandRow
              icon={<Music className="size-4" />}
              title="Lo-fi para prototipar"
              subtitle="Tocando agora · 2:14"
              tone="bg-primary text-primary-foreground"
            />
          </DynamicIslandView>
          <DynamicIslandView id="timer">
            <IslandRow
              icon={<Timer className="size-4" />}
              title="04:59"
              subtitle="Pomodoro em andamento"
              tone="bg-warning text-background"
            />
          </DynamicIslandView>
        </DynamicIsland>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {ISLAND_VIEWS.map((v, i) => (
          <button
            key={v.label}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={cn(BTN, i === index && "border-primary/50 bg-primary/10 text-primary")}
          >
            {v.label}
          </button>
        ))}
        <button
          type="button"
          className={BTN_PRIMARY}
          onClick={() => setIndex((i) => (i + 1) % ISLAND_VIEWS.length)}
        >
          Próximo
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------- Section --------------------------------- */

export function OverlaysSection() {
  return (
    <PlaygroundSection id="overlays">
      <Demo
        id="tooltip"
        useCases={[
          "Hover e foco por teclado (Tab) abrem o tooltip",
          "Cada lado posiciona corretamente e faz flip sem espaço",
          "Esc fecha o tooltip aberto",
          "followCursor acompanha o ponteiro",
        ]}
      >
        <TooltipDemo />
      </Demo>
      <Demo
        id="drawer"
        useCases={[
          "Abrir pela esquerda e pela direita",
          "Esc, clique no backdrop e swipe fecham",
          "Foco fica preso dentro do drawer",
          "Submit fecha e dispara toast de sucesso",
        ]}
      >
        <DrawerDemo />
      </Demo>
      <Demo
        id="command-palette"
        useCases={[
          "⌘K / Ctrl+K abre de qualquer lugar",
          "↑ ↓ navegam, Enter executa, Esc fecha",
          "Buscar por nome de componente encontra a seção",
          "Comandos de tema alternam claro/escuro",
          "Comandos usados aparecem em Recentes",
        ]}
      >
        <CommandPaletteDemo />
      </Demo>
      <Demo
        id="toast"
        useCases={[
          "Disparar todos os status (neutro, sucesso, erro, info, aviso)",
          "Loading atualiza no mesmo toast por id",
          "Promise mostra loading → sucesso/erro",
          "Empilhamento, hover expande, swipe dispensa",
          "Ação 'Desfazer' fecha e executa callback",
        ]}
      >
        <ToastDemo />
      </Demo>
      <Demo
        id="dynamic-island"
        span
        useCases={[
          "Shell faz spring entre compacto e expandido",
          "Conteúdo troca com blur/scale entre estados",
          "Leitor de tela anuncia mudança (role=status)",
          "Reduced motion remove o spring",
        ]}
      >
        <DynamicIslandDemo />
      </Demo>
    </PlaygroundSection>
  );
}
