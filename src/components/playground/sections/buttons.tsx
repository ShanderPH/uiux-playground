"use client";

import { ArrowRight, Download, PartyPopper, Plus, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/motion/button/base";
import { MagneticButton } from "@/components/motion/button/magnetic";
import { type ButtonState, StatefulButton } from "@/components/motion/button/stateful";
import { confetti } from "@/components/motion/confetti";
import { CopyButton } from "@/components/motion/copy-button";
import { LikeButton } from "@/components/motion/like-button";
import { StarRating } from "@/components/motion/star-rating";
import { Demo, PlaygroundSection } from "@/components/playground/demo";

function StatefulDemo() {
  const [saveState, setSaveState] = useState<ButtonState>("idle");
  const [failState, setFailState] = useState<ButtonState>("idle");

  const run = (set: (s: ButtonState) => void, outcome: "success" | "error") => {
    set("loading");
    setTimeout(() => {
      set(outcome);
      setTimeout(() => set("idle"), 1800);
    }, 1400);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <StatefulButton
          state={saveState}
          onClick={() => saveState === "idle" && run(setSaveState, "success")}
          loadingText="Salvando"
          successText="Salvo"
          errorText="Tentar de novo"
        >
          Salvar alterações
        </StatefulButton>
        <StatefulButton
          variant="secondary"
          state={failState}
          onClick={() => failState === "idle" && run(setFailState, "error")}
          loadingText="Enviando"
          successText="Enviado"
          errorText="Falhou"
        >
          Simular erro
        </StatefulButton>
      </div>
      <p className="font-mono text-xs text-muted-foreground">
        estado: {saveState} · {failState}
      </p>
    </div>
  );
}

function MicroInteractionsDemo() {
  const [liked, setLiked] = useState(false);
  const [rating, setRating] = useState(3);
  const [copied, setCopied] = useState<string | null>(null);

  return (
    <div className="grid w-full max-w-sm gap-5">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm text-muted-foreground">Curtir</span>
        <LikeButton
          liked={liked}
          onLikedChange={setLiked}
          count={128}
          labels={{ like: "Curtir" }}
        />
      </div>
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm text-muted-foreground">Copiar comando</span>
        <div className="flex items-center gap-2 rounded-full border border-border bg-background py-1 pr-1 pl-3">
          <code className="font-mono text-xs">npx shadcn add @beui/copy-button</code>
          <CopyButton
            value="npx shadcn add @beui/copy-button"
            onCopy={(v) => setCopied(v)}
            labels={{ copy: "Copiar", copied: "Copiado" }}
          />
        </div>
      </div>
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm text-muted-foreground">Avaliação</span>
        <StarRating
          value={rating}
          onValueChange={setRating}
          labels={{ rating: "Avaliação", star: "{value} de {max} estrelas" }}
        />
      </div>
      <p className="font-mono text-xs text-muted-foreground">
        liked={String(liked)} · rating={rating} · copied={copied ? "sim" : "não"}
      </p>
    </div>
  );
}

function ConfettiDemo() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button ref={buttonRef} onClick={() => confetti({ origin: buttonRef.current ?? undefined })}>
        <PartyPopper className="size-4" /> Celebrar
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          confetti({
            origin: { x: window.innerWidth / 2, y: window.innerHeight / 3 },
            count: 200,
            spread: 120,
          })
        }
      >
        Explosão central
      </Button>
    </div>
  );
}

export function ButtonsSection() {
  return (
    <PlaygroundSection id="buttons">
      <Demo
        id="button-base"
        span
        useCases={[
          "Navegar com Tab e conferir o anel de foco (focus-visible) em cada variante",
          "Pressionar e segurar: feedback de escala ao clicar",
          "Botão desabilitado não reage a clique nem teclado",
          "Tamanhos sm / md / lg / icon alinhados na mesma linha",
          "Com prefers-reduced-motion ativo, a escala some e só a cor muda",
        ]}
      >
        <div className="flex flex-col items-center gap-5">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button variant="primary">Primário</Button>
            <Button variant="secondary">Secundário</Button>
            <Button variant="outline">Contorno</Button>
            <Button variant="ghost">Fantasma</Button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="sm">
              <Plus className="size-3.5" /> Pequeno
            </Button>
            <Button size="md">
              Médio <ArrowRight className="size-4" />
            </Button>
            <Button size="lg">
              <Download className="size-4" /> Grande
            </Button>
            <Button size="icon" variant="secondary" aria-label="Excluir">
              <Trash2 className="size-3.5" />
            </Button>
            <Button disabled>Desabilitado</Button>
          </div>
        </div>
      </Demo>

      <Demo
        id="button-magnetic"
        useCases={[
          "Aproximar o cursor: o botão é atraído suavemente",
          "Sair da área: retorno com mola, sem salto",
          "Em telas touch não deve haver atração",
          "Comparar strength baixa x alta",
        ]}
      >
        <div className="flex flex-wrap items-center justify-center gap-6">
          <MagneticButton>Atração padrão</MagneticButton>
          <MagneticButton variant="outline" strength={0.6}>
            Atração forte
          </MagneticButton>
        </div>
      </Demo>

      <Demo
        id="button-stateful"
        useCases={[
          "Fluxo idle → loading → success → idle",
          "Fluxo idle → loading → error → idle",
          "Largura anima sem quebrar o layout vizinho",
          "Leitor de tela anuncia mudança de estado",
        ]}
      >
        <StatefulDemo />
      </Demo>

      <Demo
        id="micro-interactions"
        useCases={[
          "Curtir/descurtir atualiza o contador (+1)",
          "Copiar alterna ícone para check e volta após timeout",
          "Estrelas: setas do teclado mudam a nota",
          "Hover nas estrelas pré-visualiza a nota",
        ]}
      >
        <MicroInteractionsDemo />
      </Demo>

      <Demo
        id="confetti"
        useCases={[
          "Confete sai da origem do botão clicado",
          "Cliques repetidos não travam a página",
          "Com reduced motion o efeito deve ser omitido ou reduzido",
          "Canvas não bloqueia cliques em outros elementos",
        ]}
      >
        <ConfettiDemo />
      </Demo>
    </PlaygroundSection>
  );
}
