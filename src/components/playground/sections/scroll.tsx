"use client";

import { RotateCcw } from "lucide-react";
import { useScroll } from "motion/react";
import { useRef, useState } from "react";
import { Button } from "@/components/motion/button/base";
import { Parallax } from "@/components/motion/parallax";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { Demo, PlaygroundSection } from "@/components/playground/demo";

const LAYERS = [
  { speed: -0.4, label: "-0.4 fundo", className: "left-[8%] top-[18%] size-24 bg-chart-3/30" },
  { speed: -0.15, label: "-0.15", className: "right-[12%] top-[10%] size-16 bg-chart-2/40" },
  { speed: 0.2, label: "0.2", className: "left-[38%] top-[40%] size-20 bg-primary/40" },
  { speed: 0.5, label: "0.5 frente", className: "right-[20%] bottom-[12%] size-14 bg-primary" },
];

function ParallaxLayers() {
  return (
    <div className="w-full space-y-4">
      <div className="relative h-64 overflow-hidden rounded-xl border border-border bg-background">
        {LAYERS.map((l) => (
          <Parallax key={l.label} speed={l.speed} className={`absolute ${l.className} rounded-2xl`}>
            <div className="grid h-full w-full place-items-center">
              <span className="rounded bg-background/80 px-1.5 py-0.5 font-mono text-[10px] text-foreground">
                {l.label}
              </span>
            </div>
          </Parallax>
        ))}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background to-transparent p-4">
          <p className="font-mono text-xs text-muted-foreground">axis=&quot;y&quot; · role a página</p>
        </div>
      </div>
      <div className="relative h-20 overflow-hidden rounded-xl border border-border bg-background">
        <Parallax axis="x" speed={0.6} className="absolute inset-y-0 left-1/4 flex items-center">
          <div className="flex gap-2">
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className="h-8 w-14 rounded-md bg-primary/20 ring-1 ring-primary/30" />
            ))}
          </div>
        </Parallax>
        <Parallax axis="x" speed={-0.6} spring={false} className="absolute bottom-1 left-1/3">
          <span className="font-mono text-[10px] text-muted-foreground">axis=&quot;x&quot; · spring=false</span>
        </Parallax>
      </div>
    </div>
  );
}

function ParallaxContainer() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className="relative h-72 w-full overflow-y-auto rounded-xl border border-border bg-background"
    >
      <div className="relative h-[900px]">
        <p className="sticky top-0 z-10 bg-background/80 px-4 py-2 font-mono text-xs text-muted-foreground backdrop-blur">
          Role dentro deste container ↓
        </p>
        {[0, 1, 2].map((i) => (
          <div key={i} className="relative mx-4 mt-24 h-40">
            <Parallax container={ref} speed={-0.4} className="absolute inset-0">
              <div className="h-full rounded-xl bg-gradient-to-br from-chart-2/30 to-chart-3/30" />
            </Parallax>
            <Parallax container={ref} speed={0.35} className="absolute top-6 left-6">
              <div className="glass rounded-lg px-4 py-3">
                <p className="text-sm font-semibold">Camada {i + 1}</p>
                <p className="text-xs text-muted-foreground">speed 0.35 vs -0.4</p>
              </div>
            </Parallax>
          </div>
        ))}
      </div>
    </div>
  );
}

const REVEAL_ITEMS = [
  { title: "Fade + blur", props: {} },
  { title: "y = 40", props: { y: 40 } },
  { title: "Sem blur", props: { blur: 0 } },
  { title: "Lento (1.2s)", props: { duration: 1.2 } },
  { title: "Delay 0.3s", props: { delay: 0.3 } },
  { title: "amount = all", props: { amount: "all" as const } },
];

function ScrollRevealDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  return (
    <div className="w-full space-y-3">
      <div
        ref={ref}
        key={run}
        className="h-72 w-full space-y-4 overflow-y-auto rounded-xl border border-border bg-background p-4"
      >
        <p className="font-mono text-xs text-muted-foreground">Role para revelar ↓</p>
        <div className="h-48" />
        {REVEAL_ITEMS.map((item) => (
          <ScrollReveal key={item.title} root={ref} {...item.props}>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="text-xs text-muted-foreground">ScrollReveal com root contido</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
      <Button size="sm" variant="outline" className="gap-1.5" onClick={() => setRun((n) => n + 1)}>
        <RotateCcw className="size-3.5" /> Reiniciar
      </Button>
    </div>
  );
}

function ScrollProgressDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: ref });
  return (
    <div className="flex w-full items-start gap-4">
      <div className="relative h-72 flex-1 overflow-hidden rounded-xl border border-border bg-background">
        <ScrollProgress progress={scrollYProgress} fixed={false} height={3} />
        <div ref={ref} className="h-full overflow-y-auto p-4">
          {Array.from({ length: 14 }, (_, i) => (
            <p key={i} className="mb-3 text-sm text-muted-foreground">
              <span className="font-mono text-xs text-primary">§{i + 1}</span> Conteúdo longo para testar o
              indicador de progresso vinculado a um container rolável, e não à janela.
            </p>
          ))}
        </div>
      </div>
      <div className="flex flex-col items-center gap-2">
        <ScrollProgress variant="circle" progress={scrollYProgress} size={56} thickness={4} />
        <span className="font-mono text-[10px] text-muted-foreground">circle</span>
      </div>
    </div>
  );
}

export function ScrollSection() {
  return (
    <PlaygroundSection id="scroll">
      <Demo
        id="parallax-layers"
        span
        useCases={[
          "Rolar a página e comparar velocidades negativas e positivas",
          "Eixo x deslizando lateralmente",
          "spring=false: deslocamento sem suavização",
          "prefers-reduced-motion ativo: camadas ficam estáticas",
        ]}
      >
        <ParallaxLayers />
      </Demo>
      <Demo
        id="parallax-container"
        useCases={[
          "Parallax ligado a container rolável (prop container)",
          "Rolar a página não deve mover as camadas",
          "Rolagem por touch/trackpad",
        ]}
      >
        <ParallaxContainer />
      </Demo>
      <Demo
        id="scroll-reveal"
        useCases={[
          "Itens revelam ao entrar no container",
          "Comparar y, blur, duration, delay e amount",
          "Reiniciar e rolar rápido",
          "Reduced motion: apenas fade",
        ]}
      >
        <ScrollRevealDemo />
      </Demo>
      <Demo
        id="scroll-progress"
        span
        useCases={[
          "Barra e anel acompanham o scroll do container",
          "Spring suaviza o valor (desligado em reduced motion)",
          "Chegar ao fim: 100% preenchido",
        ]}
      >
        <ScrollProgressDemo />
      </Demo>
    </PlaygroundSection>
  );
}
