"use client";

import { MessagesSquare, Plus } from "lucide-react";
import { useId, useState } from "react";
import { Reveal } from "./reveal";

const items = [
  {
    q: "Por onde começo a estudar?",
    a: "Escolha a instituição e a data da sua prova. No Hub, confira as prioridades do dia e abra o primeiro bloco de questões ou revisões.",
  },
  {
    q: "Posso praticar só os temas em que mais erro?",
    a: "Sim. Consulte seu desempenho por tema e use os filtros de Questões para montar um bloco específico. Você também pode retomar os itens do caderno de erros.",
  },
  {
    q: "Como funciona a revisão espaçada?",
    a: "Na Maré, tente lembrar a resposta antes de virar o cartão. Ao avaliar o quanto se lembrou, você ajuda o MedLumen a definir quando aquele assunto deve aparecer novamente.",
  },
  {
    q: "O que o Lumio faz durante o estudo?",
    a: "O Lumio ajuda a quebrar revisões grandes em blocos viáveis, revisar o raciocínio de questões difíceis e planejar sua próxima sessão. Nesta prévia, as respostas são simuladas localmente.",
  },
  {
    q: "Como acompanho minha evolução?",
    a: "Em Métricas, acompanhe seus acertos e compare o desempenho por área. O Diário de bordo guarda o histórico das sessões para você consultar o que já estudou.",
  },
];

/** Thin-rule accordion (1 px dividers, 200 ms), one item open at a time. */
export function Faq() {
  const base = useId();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="duvidas" className="ml-section" aria-labelledby="duvidas-title" tabIndex={-1}>
      <div className="ml-container ml-faq-grid">
        <Reveal>
          <p className="ml-kicker ml-kicker-tide">
            <MessagesSquare aria-hidden="true" className="size-5" />
            Dúvidas
          </p>
          <h2 id="duvidas-title" className="ml-h2">
            Perguntas frequentes.
          </h2>
        </Reveal>
        <Reveal className="ml-faq" delay={60}>
          {items.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.q} className="ml-faq-item" data-open={expanded || undefined}>
                <h3 className="ml-faq-heading">
                  <button
                    type="button"
                    id={`${base}-q-${index}`}
                    aria-expanded={expanded}
                    aria-controls={`${base}-a-${index}`}
                    onClick={() => setOpen(expanded ? null : index)}
                    className="ml-faq-trigger"
                  >
                    <span>{item.q}</span>
                    <Plus aria-hidden="true" className="ml-faq-icon" />
                  </button>
                </h3>
                <div
                  id={`${base}-a-${index}`}
                  role="region"
                  aria-labelledby={`${base}-q-${index}`}
                  className="ml-faq-panel"
                  inert={!expanded}
                >
                  <div className="ml-faq-panel-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
