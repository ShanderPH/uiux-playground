"use client";

import { Layers, Sparkles, Zap } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/motion/button/base";
import {
  CARD_TARGET_CLASS,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/motion/card";
import { Marquee } from "@/components/motion/marquee";
import { ShaderBackground } from "@/components/motion/shader-background";
import { TiltCard } from "@/components/motion/tilt-card";
import { Demo, PlaygroundSection } from "@/components/playground/demo";
import { cn } from "@/lib/utils";

const PLANS = [
  { id: "starter", name: "Starter", price: "R$ 0", desc: "Para protótipos rápidos." },
  { id: "pro", name: "Pro", price: "R$ 49", desc: "Para times de produto." },
];

function CardDemo() {
  const [selected, setSelected] = useState("pro");
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      {PLANS.map((plan) => (
        <Card
          key={plan.id}
          interactive
          selected={selected === plan.id}
          variant={plan.id === "pro" ? "outlined" : "muted"}
          size="compact"
        >
          <CardHeader>
            <CardTitle as="h4">
              <button
                type="button"
                aria-pressed={selected === plan.id}
                onClick={() => setSelected(plan.id)}
                className={cn(CARD_TARGET_CLASS, "rounded-2xl text-left focus-visible:outline-none")}
              >
                {plan.name}
              </button>
            </CardTitle>
            <CardDescription>{plan.desc}</CardDescription>
            <CardAction>
              {selected === plan.id && (
                <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-medium text-primary-foreground">
                  Selecionado
                </span>
              )}
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">
              {plan.price}
              <span className="text-sm font-normal text-muted-foreground">/mês</span>
            </p>
          </CardContent>
          <CardFooter>
            <span className="text-xs text-muted-foreground">Clique para selecionar</span>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}

function TiltDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <TiltCard className="w-64 rounded-2xl">
        <div className="grid gap-4 rounded-2xl border border-border bg-card p-6">
          <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Sparkles className="size-5" />
          </span>
          <div>
            <p className="font-semibold">Cartão com brilho</p>
            <p className="text-sm text-muted-foreground">Mova o cursor para inclinar em 3D.</p>
          </div>
          <Button size="sm" variant="secondary">
            Ação
          </Button>
        </div>
      </TiltCard>
      <TiltCard max={20} glare={false} className="w-48 rounded-2xl">
        <div className="grid aspect-[3/4] place-items-center rounded-2xl bg-gradient-to-br from-primary to-chart-3 p-6 text-primary-foreground">
          <p className="text-center font-semibold">max=20 · sem glare</p>
        </div>
      </TiltCard>
    </div>
  );
}

const TECH = ["Next.js 16", "React 19", "Tailwind v4", "Motion", "beUI", "TypeScript", "shadcn", "Lenis", "next-themes"];

function Badge({ label, icon }: { label: string; icon?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-sm whitespace-nowrap">
      {icon ? <Zap className="size-3.5 text-primary" /> : <Layers className="size-3.5 text-muted-foreground" />}
      {label}
    </span>
  );
}

function MarqueeDemo() {
  return (
    <div className="grid w-full gap-3 overflow-hidden">
      <Marquee fade pauseOnHover>
        {TECH.map((t) => (
          <Badge key={t} label={t} icon />
        ))}
      </Marquee>
      <Marquee fade direction="right" speed={40}>
        {TECH.map((t) => (
          <Badge key={t} label={t} />
        ))}
      </Marquee>
    </div>
  );
}

const SHADERS = [
  {
    id: "mesh",
    label: "Mesh",
    node: (
      <ShaderBackground
        variant="mesh-gradient"
        colors={["#f26b3a", "#14b8a6", "#8b5cf6", "#1e1b4b"]}
        distortion={0.8}
        swirl={0.4}
        speed={0.4}
      />
    ),
  },
  {
    id: "grain",
    label: "Grain",
    node: (
      <ShaderBackground
        variant="grain-gradient"
        colorBack="#14121f"
        colors={["#f26b3a", "#f5c26b", "#14b8a6"]}
        softness={0.6}
        intensity={0.4}
        noise={0.3}
        speed={0.6}
      />
    ),
  },
  {
    id: "dots",
    label: "Dot orbit",
    node: <ShaderBackground variant="dot-orbit" speed={0.8} />,
  },
] as const;

function ShaderDemo() {
  const [active, setActive] = useState<(typeof SHADERS)[number]["id"]>("mesh");
  const current = SHADERS.find((s) => s.id === active) ?? SHADERS[0];
  return (
    <div className="grid w-full gap-3">
      <div className="relative h-56 overflow-hidden rounded-xl border border-border">
        <div className="absolute inset-0">{current.node}</div>
        <div className="relative grid h-full place-items-center p-6">
          <p className="rounded-full bg-black/30 px-4 py-1.5 text-sm font-medium text-white backdrop-blur">
            {current.label}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Preset do shader">
        {SHADERS.map((s) => (
          <button
            key={s.id}
            type="button"
            role="radio"
            aria-checked={active === s.id}
            onClick={() => setActive(s.id)}
            className={cn(
              "press rounded-full border border-border px-3 py-1 text-xs",
              active === s.id ? "bg-primary text-primary-foreground" : "hover:bg-muted",
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SurfacesSection() {
  return (
    <PlaygroundSection id="surfaces">
      <Demo
        id="card"
        useCases={[
          "Cartão interativo responde a hover e foco",
          "Estado selecionado muda borda/destaque",
          "Variantes outlined x muted em tema claro e escuro",
          "Navegar com Tab: o contorno de foco aparece no cartão inteiro; Enter seleciona",
        ]}
      >
        <CardDemo />
      </Demo>
      <Demo
        id="tilt-card"
        useCases={[
          "Inclinação segue o cursor e volta ao centro ao sair",
          "Glare acompanha o ângulo",
          "Conteúdo interno (botão) continua clicável",
          "Reduced motion desativa a inclinação",
        ]}
      >
        <TiltDemo />
      </Demo>
      <Demo
        id="marquee"
        span
        useCases={[
          "Hover pausa a primeira faixa",
          "Faixas em direções opostas sem costura visível no loop",
          "Fade nas bordas em claro e escuro",
          "Reduced motion para a animação",
        ]}
      >
        <MarqueeDemo />
      </Demo>
      <Demo
        id="shader-background"
        span
        plain
        useCases={[
          "Alternar presets sem vazamento de WebGL (sem travar)",
          "Texto sobre o shader permanece legível",
          "Reduced motion congela o shader (speed 0)",
          "Redimensionar a janela mantém o canvas preenchido",
        ]}
      >
        <ShaderDemo />
      </Demo>
    </PlaygroundSection>
  );
}
