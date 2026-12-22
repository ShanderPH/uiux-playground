"use client";

import { ArrowDown, Check, Layers, Palette, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/motion/button/base";
import { Magnetic } from "@/components/motion/magnetic";
import { Parallax } from "@/components/motion/parallax";
import { ShaderBackground } from "@/components/motion/shader-background";
import { TextReveal } from "@/components/motion/text-reveal";
import { EASE_OUT } from "@/lib/ease";
import { ALL_DEMOS, SECTIONS } from "@/lib/playground/registry";

/**
 * WebGL shaders only parse hex/rgb strings, while the palette is authored in
 * oklch with nested var(). Paint each token on a 1px canvas to get sRGB back,
 * and re-resolve whenever the theme class or palette attribute changes.
 */
function resolveCssColors(vars: string[]): string[] {
  const probe = document.createElement("span");
  probe.style.display = "none";
  document.body.appendChild(probe);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const out = vars.map((v) => {
    probe.style.color = `var(${v})`;
    const computed = getComputedStyle(probe).color;
    if (!ctx) return computed;
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#000";
    ctx.fillStyle = computed;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    return `rgb(${r}, ${g}, ${b})`;
  });
  probe.remove();
  return out;
}

const SHADER_VARS = ["--background", "--primary", "--chart-2", "--chart-3"];

function useThemeColors(vars: string[]) {
  const [colors, setColors] = useState<string[] | null>(null);
  const key = vars.join("|");
  useEffect(() => {
    const list = key.split("|");
    const update = () => setColors(resolveCssColors(list));
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-palette", "style"],
    });
    return () => observer.disconnect();
  }, [key]);
  return colors;
}

const fadeUp = (delay: number, reduce: boolean | null) => ({
  initial: reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(8px)" },
  animate: reduce ? { opacity: 1 } : { opacity: 1, transform: "translateY(0px)" },
  transition: { duration: 0.5, ease: EASE_OUT, delay },
});

export function Hero() {
  const reduce = useReducedMotion();
  const colors = useThemeColors(SHADER_VARS);
  const componentCount = new Set(ALL_DEMOS.map((d) => d.slug).filter(Boolean)).size;

  const stats = [
    { value: SECTIONS.length, label: "seções" },
    { value: ALL_DEMOS.length, label: "casos de teste" },
    { value: componentCount, label: "componentes beUI" },
  ];

  return (
    <section className="relative isolate flex min-h-[88vh] items-center overflow-hidden border-b border-border">
      {/* Shader backdrop, tinted from palette tokens */}
      <div aria-hidden className="absolute inset-0 -z-20">
        {colors && (
          <ShaderBackground
            variant="mesh-gradient"
            colors={colors}
            distortion={0.8}
            swirl={0.35}
            speed={0.25}
            className="opacity-60 dark:opacity-45"
          />
        )}
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background/30 via-background/60 to-background"
      />
      <div aria-hidden className="bg-grid mask-radial-fade absolute inset-0 -z-10 opacity-40" />

      {/* Parallax decorative layers (desktop only) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
        <Parallax speed={-0.5} className="absolute top-[14%] left-[6%]">
          <div className="size-40 rounded-full bg-primary/25 blur-3xl" />
        </Parallax>
        <Parallax speed={-0.3} className="absolute right-[8%] bottom-[12%]">
          <div className="size-56 rounded-full bg-chart-2/25 blur-3xl" />
        </Parallax>

        <Parallax speed={0.45} className="absolute top-[22%] right-[9%]">
          <div className="glass flex w-52 items-center gap-3 rounded-2xl p-3 rotate-3">
            <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Palette className="size-4" />
            </span>
            <div className="space-y-1.5">
              <div className="h-2 w-24 rounded-full bg-foreground/70" />
              <div className="h-2 w-16 rounded-full bg-muted-foreground/40" />
            </div>
          </div>
        </Parallax>
        <Parallax speed={0.25} className="absolute right-[30%] bottom-[10%]">
          <div className="glass flex w-48 flex-col gap-2 rounded-2xl p-3 -rotate-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-foreground/80">Aprovado</span>
              <span className="grid size-5 place-items-center rounded-full bg-success/20 text-success">
                <Check className="size-3" />
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-muted">
              <div className="h-full w-2/3 rounded-full bg-primary" />
            </div>
          </div>
        </Parallax>
        <Parallax speed={0.6} className="absolute top-[62%] right-[22%]">
          <div className="glass flex items-center gap-1.5 rounded-full px-3 py-1.5 rotate-[-4deg]">
            <span className="size-2.5 rounded-full bg-primary" />
            <span className="size-2.5 rounded-full bg-chart-2" />
            <span className="size-2.5 rounded-full bg-chart-3" />
            <span className="size-2.5 rounded-full bg-chart-4" />
          </div>
        </Parallax>
        <Parallax speed={0.15} className="absolute top-[12%] left-[30%]">
          <div className="glass grid size-12 place-items-center rounded-xl rotate-12 text-primary">
            <Layers className="size-5" />
          </div>
        </Parallax>
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 py-24 md:px-6">
        <div className="max-w-3xl space-y-8">
          <motion.p
            {...fadeUp(0, reduce)}
            className="glass-thin inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs text-muted-foreground"
          >
            <Sparkles className="size-3.5 text-primary" />
            Component Test Check · beUI
          </motion.p>

          <TextReveal
            as="h1"
            text={["Playground de", "componentes"]}
            className="text-5xl leading-[1.02] font-semibold md:text-7xl"
            stagger={0.08}
          />

          <motion.p {...fadeUp(0.35, reduce)} className="max-w-xl text-lg text-muted-foreground">
            Teste componentes, temas e padrões de motion em um só lugar. Marque cada caso de uso como
            aprovado ou com problema e acompanhe o progresso na barra lateral.
          </motion.p>

          <motion.div {...fadeUp(0.5, reduce)} className="flex flex-wrap items-center gap-4">
            <Magnetic strength={0.3}>
              <ButtonLink href="#theming" size="lg" className="gap-2 rounded-full px-6">
                Começar os testes
                <ArrowDown className="size-4" />
              </ButtonLink>
            </Magnetic>
            <ButtonLink href="#scroll" variant="outline" size="lg" className="rounded-full px-6">
              Ver parallax
            </ButtonLink>
          </motion.div>

          <motion.dl {...fadeUp(0.65, reduce)} className="flex flex-wrap gap-8 pt-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-[family-name:var(--font-display)] text-3xl font-semibold tabular-nums">
                  {s.value}
                </dd>
                <dd className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
