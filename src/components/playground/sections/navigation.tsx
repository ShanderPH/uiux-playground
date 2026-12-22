"use client";

import {
  BarChart3,
  Bell,
  Folder,
  Home,
  LayoutGrid,
  Mail,
  Search,
  Settings,
  User,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { BouncyAccordion } from "@/components/motion/bouncy-accordion";
import { Dock, DockItem, DockSeparator } from "@/components/motion/dock";
import { MorphingTabs, type MorphingTabsItem } from "@/components/motion/morphing-tabs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/motion/tabs";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/motion/tooltip";
import { Demo, PlaygroundSection } from "@/components/playground/demo";
import { cn } from "@/lib/utils";

type TabsVariant = "pill" | "underline" | "segment";
const TAB_VARIANTS: TabsVariant[] = ["pill", "underline", "segment"];

function TabsDemo() {
  const [variant, setVariant] = useState<TabsVariant>("pill");
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex gap-1 self-center rounded-lg border border-border bg-muted/50 p-0.5 text-xs">
        {TAB_VARIANTS.map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setVariant(v)}
            aria-pressed={variant === v}
            className={cn(
              "rounded-md px-2.5 py-1 capitalize text-muted-foreground",
              variant === v && "bg-card text-foreground shadow-sm",
            )}
          >
            {v}
          </button>
        ))}
      </div>
      <Tabs key={variant} defaultValue="overview" variant={variant} className="w-full">
        <TabsList>
          <TabsTrigger value="overview" icon={<LayoutGrid className="size-4" />}>
            Visão geral
          </TabsTrigger>
          <TabsTrigger value="analytics" icon={<BarChart3 className="size-4" />}>
            Métricas
          </TabsTrigger>
          <TabsTrigger value="settings" icon={<Settings className="size-4" />}>
            Ajustes
          </TabsTrigger>
        </TabsList>
        <div className="mt-4 rounded-lg border border-border bg-background/60 p-4 text-sm">
          <TabsContent value="overview">
            <p className="font-medium">Resumo do projeto</p>
            <p className="text-muted-foreground">12 componentes testados, 3 pendentes de revisão.</p>
          </TabsContent>
          <TabsContent value="analytics">
            <p className="font-medium">Métricas da semana</p>
            <p className="text-muted-foreground">Tempo médio de interação: 1,8s · Taxa de sucesso: 94%.</p>
          </TabsContent>
          <TabsContent value="settings">
            <p className="font-medium">Preferências</p>
            <p className="text-muted-foreground">Ajuste notificações, idioma e acessibilidade.</p>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}

const MORPH_ITEMS: MorphingTabsItem[] = [
  {
    id: "inbox",
    label: "Caixa de entrada",
    icon: <Mail className="size-4" />,
    content: <p className="text-sm text-muted-foreground">8 mensagens não lidas.</p>,
  },
  {
    id: "files",
    label: "Arquivos",
    icon: <Folder className="size-4" />,
    content: <p className="text-sm text-muted-foreground">Protótipos, assets e exports recentes.</p>,
  },
  {
    id: "alerts",
    label: "Alertas",
    icon: <Bell className="size-4" />,
    content: <p className="text-sm text-muted-foreground">Nenhum alerta crítico hoje.</p>,
  },
];

function MorphingTabsDemo() {
  const [items, setItems] = useState(MORPH_ITEMS);
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <MorphingTabs
        items={items}
        defaultValue="inbox"
        ariaLabel="Painéis"
        onClose={(id) => setItems((prev) => prev.filter((i) => i.id !== id))}
        onOrderChange={(ids) =>
          setItems((prev) => ids.map((id) => prev.find((i) => i.id === id)).filter((i): i is MorphingTabsItem => !!i))
        }
        labels={{ label: "Abas", close: "Fechar {label}" }}
      />
      {items.length < MORPH_ITEMS.length && (
        <button
          type="button"
          onClick={() => setItems(MORPH_ITEMS)}
          className="text-xs text-muted-foreground underline hover:text-foreground"
        >
          Restaurar abas
        </button>
      )}
    </div>
  );
}

const DOCK_ITEMS = [
  { id: "home", label: "Início", icon: Home },
  { id: "search", label: "Buscar", icon: Search },
  { id: "mail", label: "Mensagens", icon: Mail },
  { id: "files", label: "Arquivos", icon: Folder },
] as const;

function DockButton({
  label,
  active,
  onSelect,
  children,
}: {
  label: string;
  active: boolean;
  onSelect: () => void;
  children: ReactNode;
}) {
  // DockItem without onClick renders a div; the tooltip trigger is the real button,
  // so we avoid nesting a <button> inside another <button>.
  return (
    <DockItem active={active}>
      <Tooltip asLabel>
        <TooltipTrigger
          onClick={onSelect}
          aria-pressed={active}
          className="grid size-full place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {children}
        </TooltipTrigger>
        <TooltipContent side="top" arrow>
          {label}
        </TooltipContent>
      </Tooltip>
    </DockItem>
  );
}

function DockDemo() {
  const [active, setActive] = useState<string>("home");
  return (
    <div className="flex flex-col items-center gap-4">
      <Dock>
        {DOCK_ITEMS.map(({ id, label, icon: Icon }) => (
          <DockButton key={id} label={label} active={active === id} onSelect={() => setActive(id)}>
            <Icon className="size-5" />
          </DockButton>
        ))}
        <DockSeparator />
        <DockButton label="Perfil" active={active === "profile"} onSelect={() => setActive("profile")}>
          <User className="size-5" />
        </DockButton>
      </Dock>
      <p className="text-xs text-muted-foreground">
        Ativo: <span className="font-mono text-foreground">{active}</span>
      </p>
    </div>
  );
}

const FAQ = [
  {
    id: "what",
    title: "O que é este playground?",
    description: "Um ambiente para testar componentes beUI, prototipar telas e validar temas antes de usar em produção.",
  },
  {
    id: "install",
    title: "Como adiciono um novo componente?",
    description: "Rode npx shadcn add @beui/<slug>. O código-fonte vai para src/components/motion e pode ser editado livremente.",
  },
  {
    id: "theme",
    title: "Posso trocar a paleta de cores?",
    description: "Sim. Use o laboratório de Theming para alternar paletas, raio e modo claro/escuro em tempo real.",
  },
  {
    id: "a11y",
    title: "Os componentes respeitam acessibilidade?",
    description: "Eles seguem prefers-reduced-motion, navegação por teclado e atributos ARIA. Marque aqui o que falhar.",
  },
  { id: "disabled", title: "Item desabilitado (teste)", description: "Não deve abrir.", disabled: true },
];

export function NavigationSection() {
  return (
    <PlaygroundSection id="navigation">
      <Demo
        id="tabs"
        useCases={[
          "Alternar variantes pill / underline / segment",
          "Setas ← → movem o foco entre abas",
          "Indicador desliza entre abas com spring",
          "Painel correto aparece para cada aba",
        ]}
      >
        <TabsDemo />
      </Demo>
      <Demo
        id="morphing-tabs"
        useCases={[
          "Arrastar abas para reordenar",
          "Fechar uma aba pelo botão ×",
          "Conteúdo faz morph ao trocar de aba",
          "Restaurar abas após fechar",
        ]}
      >
        <MorphingTabsDemo />
      </Demo>
      <Demo
        id="dock"
        useCases={[
          "Hover mostra tooltip com o rótulo",
          "Pill de destaque segue o item ativo",
          "Tab + Enter ativam itens pelo teclado",
          "Separador divide grupos visualmente",
        ]}
      >
        <DockDemo />
      </Demo>
      <Demo
        id="accordion"
        useCases={[
          "Abrir um item fecha o anterior",
          "Clicar no item aberto o recolhe",
          "Item desabilitado não abre",
          "Animação com bounce (reduzida com prefers-reduced-motion)",
        ]}
      >
        <BouncyAccordion items={FAQ} defaultValue="what" className="w-full max-w-md" />
      </Demo>
    </PlaygroundSection>
  );
}
