"use client";

import { Minus, Plus, RotateCcw, Shuffle } from "lucide-react";
import { useState } from "react";
import { AnimatedNumber } from "@/components/motion/animated-number";
import { NumberTicker } from "@/components/motion/number-ticker";
import { TextReveal } from "@/components/motion/text-reveal";
import { TextScramble } from "@/components/motion/text-scramble";
import { TextShimmer } from "@/components/motion/text-shimmer";
import { Demo, PlaygroundSection } from "@/components/playground/demo";
import { cn } from "@/lib/utils";

const BTN =
  "press inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function ShimmerDemo() {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <TextShimmer as="h3" className="text-3xl font-semibold">
        Gerando protótipo…
      </TextShimmer>
      <TextShimmer duration={1.2} className="text-sm">
        Pensando rápido (duration 1.2s)
      </TextShimmer>
      <TextShimmer duration={5} className="font-mono text-xs">
        carregando dependências · lento (5s)
      </TextShimmer>
    </div>
  );
}

function RevealDemo() {
  const [run, setRun] = useState(0);
  const [split, setSplit] = useState<"word" | "char">("word");
  return (
    <div className="flex w-full flex-col items-center gap-5 text-center">
      <div key={`${run}-${split}`} className="space-y-2">
        <TextReveal
          as="h3"
          split={split}
          text={["Interfaces que", "respondem ao toque."]}
          className="text-3xl font-semibold"
          stagger={split === "char" ? 0.025 : 0.09}
          whileInView={false}
        />
        <TextReveal
          text="Texto secundário com atraso e menos blur."
          delay={0.5}
          blur={2}
          className="text-sm text-muted-foreground"
          whileInView={false}
        />
      </div>
      <div className="flex gap-2">
        {(["word", "char"] as const).map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={split === s}
            onClick={() => setSplit(s)}
            className={cn(BTN, split === s && "border-primary/50 bg-primary/10 text-primary")}
          >
            {s === "word" ? "Por palavra" : "Por caractere"}
          </button>
        ))}
        <button type="button" className={BTN} onClick={() => setRun((r) => r + 1)}>
          <RotateCcw className="size-3.5" /> Repetir
        </button>
      </div>
    </div>
  );
}

const SCRAMBLE_WORDS = ["Prototipar", "Validar", "Iterar", "Publicar", "beUI Playground"];

function ScrambleDemo() {
  const [i, setI] = useState(0);
  return (
    <div className="flex flex-col items-center gap-5">
      <TextScramble
        text={SCRAMBLE_WORDS[i]}
        className="font-mono text-3xl font-semibold tracking-tight"
      />
      <TextScramble
        text={`status: ${["idle", "building", "testing", "ready", "shipped"][i]}`}
        glyphs="01"
        duration={600}
        className="font-mono text-xs text-muted-foreground"
      />
      <button type="button" className={BTN} onClick={() => setI((n) => (n + 1) % SCRAMBLE_WORDS.length)}>
        <Shuffle className="size-3.5" /> Embaralhar
      </button>
    </div>
  );
}

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const pct = new Intl.NumberFormat("pt-BR", { style: "percent", maximumFractionDigits: 1 });

function NumbersDemo() {
  const [revenue, setRevenue] = useState(12480);
  const [count, setCount] = useState(42);
  const [rate, setRate] = useState(0.873);

  const randomize = () => {
    setRevenue(Math.round(Math.random() * 90000 + 1000));
    setCount(Math.round(Math.random() * 999));
    setRate(Math.random());
  };

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-background/60 p-3">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Receita (AnimatedNumber)</p>
          <AnimatedNumber value={revenue} format={(n) => brl.format(n)} className="text-xl font-semibold" />
        </div>
        <div className="rounded-lg border border-border bg-background/60 p-3">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Usuários (Ticker)</p>
          <NumberTicker value={count} pad={3} className="text-xl font-semibold" />
        </div>
        <div className="rounded-lg border border-border bg-background/60 p-3">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Conversão (Ticker)</p>
          <NumberTicker value={rate * 100} decimals={1} suffix="%" className="text-xl font-semibold" />
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {brl.format(revenue)}, {count} usuários, {pct.format(rate)}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          className={BTN}
          aria-label="Diminuir"
          onClick={() => {
            setCount((c) => Math.max(0, c - 1));
            setRevenue((r) => Math.max(0, r - 500));
          }}
        >
          <Minus className="size-3.5" />
        </button>
        <button
          type="button"
          className={BTN}
          aria-label="Aumentar"
          onClick={() => {
            setCount((c) => c + 1);
            setRevenue((r) => r + 500);
          }}
        >
          <Plus className="size-3.5" />
        </button>
        <button type="button" className={BTN} onClick={randomize}>
          <Shuffle className="size-3.5" /> Aleatório
        </button>
      </div>
    </div>
  );
}

export function TypographySection() {
  return (
    <PlaygroundSection id="typography">
      <Demo
        id="text-shimmer"
        useCases={[
          "Brilho percorre o texto em loop",
          "Durações diferentes (1.2s, 2.5s, 5s)",
          "Legível em claro e escuro",
          "Reduced motion para a animação",
        ]}
      >
        <ShimmerDemo />
      </Demo>
      <Demo
        id="text-reveal"
        useCases={[
          "Revelação por palavra e por caractere",
          "Botão Repetir reinicia a animação",
          "Linhas múltiplas via array de strings",
          "Delay e blur customizados na segunda linha",
        ]}
      >
        <RevealDemo />
      </Demo>
      <Demo
        id="text-scramble"
        useCases={[
          "Embaralhar troca o texto com glifos aleatórios",
          "Glifos customizados (\"01\") na linha de status",
          "Largura não 'pula' durante a animação",
          "Reduced motion troca o texto direto",
        ]}
      >
        <ScrambleDemo />
      </Demo>
      <Demo
        id="numbers"
        useCases={[
          "+/− animam a partir do valor anterior",
          "Aleatório testa saltos grandes",
          "Formatação BRL e percentual com decimais",
          "Padding de dígitos (pad=3) no ticker",
          "Números tabulares não deslocam o layout",
        ]}
      >
        <NumbersDemo />
      </Demo>
    </PlaygroundSection>
  );
}
